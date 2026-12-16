/* Conexões: cada conta com Testar, Trocar e Desconectar. "Conectado" = o serviço respondeu no último teste (01-servidor/contas.py). */
(function () {
  'use strict';
  const { h } = XG;

  /* Atalho do botão do topo: vai a Conexões e já abre o login do Claude */
  XG.conectarClaude = () => { sessionStorage.setItem('xgo.conectar', '1'); if (location.hash === '#conexoes') window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = '#conexoes'; };

  const SELO = { conectado: ['st-ok', 'conectado'], testar: ['st-andamento', 'falta testar'], erro: ['st-erro', 'com erro'], desligado: ['st-off', 'desligado'], instalar: ['st-off', 'não instalado'] };
  const VELHO = 15 * 60;  // s: acima disso, a tela confere de novo sozinha
  const haQuanto = (ts) => { const m = Math.round((Date.now() / 1000 - ts) / 60); return m < 1 ? 'agora' : m < 60 ? 'há ' + m + ' min' : m < 1440 ? 'há ' + Math.round(m / 60) + ' h' : 'há ' + Math.round(m / 1440) + ' d'; };

  function janela(titulo, rotulo) {
    const antes = document.activeElement;
    const caixa = h('div', { class: 'modal-caixa conta-form', role: 'dialog', 'aria-modal': 'true', 'aria-label': rotulo || titulo }, h('h3', null, titulo));
    const m = h('div', { class: 'modal', onclick: (e) => { if (e.target === m) fechar(); } }, caixa);
    const sair = (e) => { if (e.type === 'hashchange' || e.key === 'Escape') fechar(); };
    let aoFechar = null;
    function fechar() { if (!m.isConnected) return; m.remove(); removeEventListener('hashchange', sair); removeEventListener('keydown', sair); if (antes && antes.isConnected) antes.focus(); if (aoFechar) aoFechar(); }
    addEventListener('hashchange', sair); addEventListener('keydown', sair);
    document.body.appendChild(m);
    return { caixa, fechar, aoFechar: (f) => { aoFechar = f; }, aberta: () => m.isConnected };
  }

  XG.telas.conexoes = {
    render(host) {
      const bTodas = h('button', { type: 'button', class: 'btn-fantasma', onclick: () => testarTodas() }, XG.ico('refresh', 15), 'Testar todas');
      const contasG = h('div', { class: 'grade-contas' }, XG.vazio('Carregando…')), fixasG = h('div', { class: 'grade-conx fixas' });
      const resumo = h('p', { class: 'contas-resumo', 'aria-live': 'polite' });
      host.append(h('header', { class: 'tela-titulo com-acao' }, h('div', null, h('h1', null, 'Conexões'), resumo), bTodas),
        h('div', { class: 'conx-sec' }, h('h2', null, 'Contas e logins'), h('small', null, 'As chaves ficam só neste PC e nunca aparecem na tela.')), contasG,
        h('div', { class: 'conx-sec' }, h('h2', null, 'Ferramentas fixas do sistema'), h('small', null, 'Programas do projeto. Se faltar algum, rode o instalador.')), fixasG);

      let contas = {}; const ocupado = {};

      function pintar() {
        const l = Object.values(contas), on = l.filter((c) => c.status === 'conectado').length;
        resumo.textContent = on + ' de ' + l.length + ' conectadas. Só o Claude Code é obrigatório; o resto você liga se quiser usar.';
        XG.limpar(contasG).append(...l.map(cartao));
      }

      function cartao(c) {
        const [cls, rot] = SELO[c.status] || SELO.desligado, tem = c.status === 'conectado' || c.status === 'erro' || c.status === 'testar', oc = ocupado[c.id];
        const b = (txt, fn, k, dica) => h('button', { type: 'button', class: 'btn-mini' + (k ? ' ' + k : ''), disabled: oc ? '' : null, title: dica || null, 'aria-label': txt + ': ' + c.nome, onclick: fn }, txt);
        const detalhe = oc || (c.teste ? c.teste.msg : c.precisa && !tem ? 'Conecte o Composio antes' : c.faz);
        return h('article', { class: 'conta-card ' + c.status, 'data-conta': c.id },
          h('div', { class: 'conta-topo' }, XG.app(c.id, { tam: 46, parado: c.status !== 'conectado' }), h('div', null, h('strong', null, c.nome), h('span', { class: 'badge-st ' + cls }, oc ? 'testando' : rot))),
          h('p', { class: 'conta-msg' + (c.status === 'erro' && !oc ? ' erro' : ''), title: detalhe }, detalhe),
          h('small', null, c.teste && !oc ? [c.conta, 'testado ' + haQuanto(c.teste.ts)].filter(Boolean).join(' · ') : ''),
          h('div', { class: 'conta-acoes' }, tem
            ? [b('Testar', () => testar(c.id, true), 'roxo', 'Fala com o serviço agora'), b('Trocar', () => trocar(c), '', 'Entrar com outra conta'), b('Desconectar', () => desconectar(c), 'perigo')]
            : [b(c.status === 'instalar' ? 'Como instalar' : 'Conectar', () => conectar(c), 'roxo'), c.religar ? b('Religar anterior', () => religar(c), '', 'Volta a conta que você desconectou') : null]));
      }

      const guardar = (r) => { if (r && r.estado) contas[r.estado.id] = r.estado; };
      async function com(id, txt, fn) {
        ocupado[id] = txt; pintar();
        try { const r = await fn(); guardar(r); return r; } catch (e) { XG.toast(contas[id].nome + ': ' + e.message, 'erro', 8000); return null; } finally { delete ocupado[id]; if (host.isConnected) pintar(); }
      }
      async function testar(id, mensagem) {
        const r = await com(id, mensagem ? 'Enviando o teste…' : 'Conferindo…', () => XG.post('/api/contas/' + id + '/testar', { mensagem }));
        if (r && mensagem) XG.toast(contas[id].nome + ': ' + r.msg, r.ok ? 'ok' : 'erro', 7000);
        return r;
      }
      async function testarTodas() {
        bTodas.disabled = true;
        const ids = Object.values(contas).filter((c) => !['desligado', 'instalar'].includes(c.status)).map((c) => c.id);
        await Promise.all(ids.map((id) => com(id, 'Enviando o teste…', () => XG.post('/api/contas/' + id + '/testar', { mensagem: true }))));
        const on = ids.filter((id) => contas[id].status === 'conectado').length;
        XG.toast(ids.length ? on + ' de ' + ids.length + ' responderam.' : 'Nenhuma conta conectada ainda.', on === ids.length && on ? 'ok' : 'erro', 5000);
        bTodas.disabled = false;
      }

      async function desconectar(c) {
        const aviso = c.login ? '\n\nIsso sai da conta em todo este PC, não só no Studio. Vídeos em produção param.' : c.rede ? '\n\nO acesso é removido também no Composio.' : '\n\nA chave fica guardada neste PC: dá para religar depois.';
        if (!confirm('Desconectar ' + c.nome + '?' + aviso)) return false;
        const r = await com(c.id, 'Desconectando…', () => XG.post('/api/contas/' + c.id + '/desconectar', {}));
        if (r) XG.toast(c.nome + ' desconectado.', 'ok');
        if (c.id === 'claude' && r) XG._claudeLogado = false;
        return !!r;
      }
      async function religar(c) { const r = await com(c.id, 'Religando…', () => XG.post('/api/contas/' + c.id + '/religar', {})); if (r) XG.toast(c.nome + ' religado.', 'ok'); }
      async function trocar(c) { if (c.login || c.rede) { if (await desconectar(c)) conectar(contas[c.id]); } else formulario(c); }
      function conectar(c) {
        if (c.login) entrar(c);
        else if (c.rede) { if (c.precisa) { XG.toast('O ' + c.nome + ' entra pelo Composio. Conecte o Composio primeiro.', 'erro', 6000); formulario(contas.composio); } else XG.vincularRede(c.id, null, carregar); }
        else formulario(c);
      }

      /* login no navegador: Claude Code e Codex */
      async function entrar(c) {
        const j = janela('Entrar no ' + c.nome), corpo = h('div', { class: 'conta-corpo', 'aria-live': 'polite' }, 'Abrindo o navegador…');
        j.caixa.append(corpo, h('div', { class: 'cfg-linha' }, h('button', { type: 'button', class: 'btn-fantasma', onclick: j.fechar }, 'Fechar')));
        let timer = null, campo = null; j.aoFechar(() => { clearTimeout(timer); carregar(); });
        const pronto = () => { j.fechar(); XG._claudeLogado = c.id === 'claude' ? true : XG._claudeLogado; XG.toast(c.nome + ' conectado.', 'ok'); testar(c.id, false); const s = document.querySelector('.ass-status'); if (c.id === 'claude' && s) { s.textContent = 'conectado'; s.className = 'ass-status on'; } };
        function passos(r) {
          if (r.instalar) { XG.limpar(corpo).append(h('p', null, 'O ' + c.nome + ' ainda não está neste PC. Abra o terminal, cole o comando e volte aqui:'), h('code', { class: 'conta-cmd' }, r.instalar), h('button', { type: 'button', class: 'btn-mini roxo', onclick: () => XG.copiar(r.instalar).then(() => XG.toast('Comando copiado.', 'ok')) }, 'Copiar comando')); return; }
          if (campo && campo.value) return;  // não apaga o código que a pessoa está colando
          XG.limpar(corpo).append(h('p', null, 'O navegador abriu a página de login. Entre com a conta que quer usar e autorize. Esta janela fecha sozinha.'));
          if (r.url) corpo.append(h('p', null, 'Não abriu? ', h('a', { href: r.url, target: '_blank', rel: 'noopener' }, 'Abrir a página de login')));
          if (r.pede_codigo) {
            campo = h('input', { type: 'text', autocomplete: 'off', spellcheck: 'false', placeholder: 'Cole aqui o código, se a página mostrar um', 'aria-label': 'Código de login' });
            corpo.append(h('form', { class: 'cc-codigo', onsubmit: async (e) => { e.preventDefault(); const v = campo.value.trim(); if (!v) return; campo.value = ''; try { const s = await XG.post('/api/claude/codigo', { codigo: v }); if (s.logado) pronto(); } catch (x) { XG.toast(x.message, 'erro', 7000); } } }, campo, h('button', { class: 'btn-fantasma', type: 'submit' }, 'Enviar código')));
          }
        }
        async function acompanhar() {
          if (!j.aberta()) return;
          try {
            if (c.id === 'claude') { const s = await XG.get('/api/claude/conexao'); if (s.logado) return pronto(); passos(s); if (!s.login_em_andamento) { XG.limpar(corpo).append(h('p', null, 'O login foi encerrado sem concluir. Feche e clique em Conectar de novo.')); return; } }
            else { const t = await XG.post('/api/contas/codex/testar', { mensagem: false }); if (t.ok) return pronto(); }
          } catch (e) { /* servidor ocupado: tenta de novo */ }
          timer = setTimeout(acompanhar, 2500);
        }
        try { const r = await XG.post('/api/contas/' + c.id + '/entrar', {}); if (r.logado) return pronto(); passos(r); if (!r.instalar) timer = setTimeout(acompanhar, 2500); } catch (e) { corpo.textContent = e.message; }
      }

      /* contas por chave */
      function formulario(c) {
        const entradas = {}, res = h('p', { class: 'nota conta-res', 'aria-live': 'polite' }), j = janela(c.configurado ? 'Trocar a conta: ' + c.nome : 'Conectar: ' + c.nome);
        const salvar = h('button', { type: 'submit', class: 'btn-roxo' }, 'Salvar e testar');
        const form = h('form', { autocomplete: 'off', class: 'conta-corpo', onsubmit: async (e) => {
          e.preventDefault();
          const valores = {}; Object.entries(entradas).forEach(([k, i]) => { if (i.value.trim()) valores[k] = i.value.trim(); });
          if (!Object.keys(valores).length) { res.textContent = 'Preencha pelo menos um campo.'; return; }
          salvar.disabled = true; res.textContent = 'Salvando e testando…';
          try { const r = await XG.post('/api/contas/' + c.id + '/salvar', { valores }); Object.values(entradas).forEach((i) => { i.value = ''; }); guardar(r); pintar(); res.textContent = r.teste; if (r.teste_ok) { XG.toast(c.nome + ' conectado.', 'ok'); setTimeout(j.fechar, 1200); } } catch (err) { res.textContent = '✗ ' + err.message; }
          salvar.disabled = false;
        } }, h('p', { class: 'nota' }, c.ajuda),
          c.campos.map((f) => { const i = entradas[f.nome] = h('input', { type: f.secreto ? 'password' : 'text', autocomplete: 'off', spellcheck: 'false', placeholder: f.preenchido ? 'preenchido (vazio mantém)' : f.obrigatorio ? 'obrigatório' : 'opcional' }); return h('label', { class: 'campo' }, h('span', null, f.rotulo), i); }),
          res, h('div', { class: 'cfg-linha' }, salvar, c.link ? h('a', { class: 'btn-fantasma', href: c.link, target: '_blank', rel: 'noopener' }, 'Pegar a chave') : null, h('button', { type: 'button', class: 'btn-fantasma', onclick: j.fechar }, 'Fechar')));
        j.caixa.append(form); form.querySelector('input').focus();
      }

      async function carregar() {
        try {
          const [cs, l] = await Promise.all([XG.get('/api/contas'), XG.get('/api/conexoes')]);
          if (!host.isConnected) return;
          contas = cs; pintar();
          XG.limpar(fixasG).append(...l.filter((c) => c.id !== 'claude' && c.tipo !== 'chave').map((c) => h('article', { class: 'cartao-flat conx fixa ' + (c.ok ? 'ok' : 'pend'), title: c.ok ? c.detalhe : c.acao }, h('span', { class: 'conx-ico' }, XG.ico(c.ok ? 'check' : 'info', 16)), h('div', null, h('strong', null, c.nome)), h('span', { class: 'badge-st ' + (c.ok ? 'st-ok' : 'st-andamento') }, c.ok ? 'ok' : 'falta'))));
        } catch (e) { XG.limpar(contasG).append(XG.erro(e)); }
      }
      carregar().then(() => {
        // conferência silenciosa: só lê, não envia mensagem nem gasta crédito
        Object.values(contas).forEach((c) => { if (!c.rede && (c.configurado || (c.login && c.status === 'conectado')) && (!c.teste || Date.now() / 1000 - c.teste.ts > VELHO)) testar(c.id, false); });
        if (sessionStorage.getItem('xgo.conectar')) { sessionStorage.removeItem('xgo.conectar'); if (contas.claude && contas.claude.status !== 'conectado') entrar(contas.claude); }
      });
    },
  };
})();
