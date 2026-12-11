/* Conexões: botão "Conectar com o Claude" (login no navegador + MCP xgo-studio) e o resto das ferramentas */
(function () {
  'use strict';
  const { h } = XG;

  /* Atalho usado pelo cartão do assistente no menu: vai a Conexões e já dispara o login */
  XG.conectarClaude = () => { sessionStorage.setItem('xgo.conectar', '1'); location.hash = '#conexoes'; if (location.hash === '#conexoes') window.dispatchEvent(new HashChangeEvent('hashchange')); };

  function painelClaude(host) {
    const st = h('div', { class: 'cc-status' }, 'Verificando a conexão…');
    const btn = h('button', { class: 'btn-roxo cc-btn', type: 'button' }, 'Conectar com o Claude');
    const passos = h('div', { class: 'cc-passos' });
    const mcp = h('div', { class: 'cc-mcp' });
    const caixa = h('section', { class: 'cartao-flat cx' },
      h('div', { class: 'cx-topo' }, h('span', { class: 'cc-orbe' }),
        h('div', null, h('h2', null, 'Claude Code'), h('p', null, 'Um clique: o navegador abre na sua conta do Claude, você entra, e o Studio e o MCP xgo-studio ficam ligados ao Claude Code deste PC.')),
        btn),
      st, passos, mcp);
    host.appendChild(caixa);
    let timer = null, vivo = true;

    function pintar(c) {
      XG.limpar(passos);
      if (c.logado) {
        XG._claudeLogado = true;
        st.className = 'cc-status ok';
        st.textContent = '● Conectado' + (c.plano ? ' · plano ' + c.plano : '') + (c.metodo ? ' · ' + c.metodo : '');
        btn.textContent = 'Testar conexão'; btn.disabled = false;
        return true;
      }
      st.className = 'cc-status off';
      if (c.login_em_andamento) {
        st.textContent = '● Aguardando você entrar no navegador…';
        btn.textContent = 'Abrindo…'; btn.disabled = true;
        passos.appendChild(h('p', null, 'O navegador abriu a página de login do Claude. Entre com a sua conta e autorize o Claude Code.'));
        if (c.url) passos.appendChild(h('p', null, 'Não abriu? ', h('a', { href: c.url, target: '_blank', rel: 'noopener' }, 'Abrir a página de login')));
        if (c.pede_codigo) {
          const inp = h('input', { type: 'text', placeholder: 'Se a página mostrar um código, cole aqui', autocomplete: 'off', spellcheck: 'false' });
          const ok = h('button', { class: 'btn-fantasma', type: 'button', onclick: async () => {
            if (!inp.value.trim()) return;
            ok.disabled = true;
            try { pintar(await XG.post('/api/claude/codigo', { codigo: inp.value.trim() })); inp.value = ''; } catch (e) { XG.toast(e.message, 'erro', 7000); }
            ok.disabled = false;
          } }, 'Enviar código');
          passos.appendChild(h('div', { class: 'cc-codigo' }, inp, ok));
        }
      } else {
        st.textContent = c.erro ? '● ' + c.erro : '● Desconectado: o Claude Code deste PC ainda não entrou na sua conta.';
        btn.textContent = 'Conectar com o Claude'; btn.disabled = false;
      }
      return false;
    }

    async function testarMcp() {
      XG.limpar(mcp); mcp.appendChild(h('p', { class: 'muted' }, 'Testando o MCP xgo-studio…'));
      try {
        const r = await XG.post('/api/claude/mcp', {});
        XG.limpar(mcp);
        mcp.appendChild(h('p', { class: r.ok ? 'cc-ok' : 'cc-erro' }, r.ok ? `● MCP xgo-studio respondendo · ${r.ferramentas.length} ferramentas` : '● MCP sem resposta: ' + (r.erro || '')));
        if (r.ok) mcp.appendChild(h('div', { class: 'cc-ferr' }, r.ferramentas.map((f) => h('code', null, f))));
      } catch (e) { XG.limpar(mcp); mcp.appendChild(XG.erro(e)); }
    }

    async function acompanhar() {
      clearTimeout(timer);
      if (!vivo || !document.body.contains(caixa)) return;
      try {
        const c = await XG.get('/api/claude/conexao');
        if (pintar(c)) { testarMcp(); return; }
        if (c.login_em_andamento) timer = setTimeout(acompanhar, 2000);
      } catch (e) { st.textContent = '● ' + e.message; }
    }

    btn.onclick = async () => {
      if (XG._claudeLogado) { testarMcp(); return; }
      btn.disabled = true; btn.textContent = 'Abrindo o navegador…';
      try { pintar(await XG.post('/api/claude/conectar', {})); } catch (e) { XG.toast(e.message, 'erro', 8000); btn.disabled = false; }
      acompanhar();
    };
    acompanhar();
    if (sessionStorage.getItem('xgo.conectar')) { sessionStorage.removeItem('xgo.conectar'); setTimeout(() => btn.click(), 300); }
    return () => { vivo = false; clearTimeout(timer); };
  }

  XG.telas.conexoes = {
    render(host) {
      host.appendChild(XG.titulo('Conexões', 'O que está ligado e o que falta. Nenhuma chave aparece aqui: só se ela existe ou não.'));
      painelClaude(host);
      const contasG = h('div', { class: 'grade-conx' }, XG.vazio('Carregando…'));
      const fixasG = h('div', { class: 'grade-conx fixas' });
      host.append(
        h('div', { class: 'conx-sec' }, h('h2', null, '🔑 Contas e logins'), h('small', null, 'Você pode trocar: clique no card para entrar, colar uma chave nova ou testar.')), contasG,
        h('div', { class: 'conx-sec' }, h('h2', null, '🧱 Ferramentas fixas do sistema'), h('small', null, 'Programas e motores do projeto. Não dependem de conta; se faltar, o instalador resolve.')), fixasG);

      const card = (c, aoClicar, fixa) => h(aoClicar ? 'button' : 'article', { type: aoClicar ? 'button' : null, class: 'cartao-flat conx ' + (c.ok ? 'ok' : 'pend') + (aoClicar ? ' clicavel' : '') + (fixa ? ' fixa' : ''), onclick: aoClicar || null },
        h('span', { class: 'conx-ico' }, XG.ico(c.ok ? 'check' : 'info', 16)),
        h('div', null, h('strong', null, c.nome), h('small', null, c.tipo || ''), h('p', null, c.detalhe || ''), c.acao ? h('p', { class: 'conx-acao' }, c.acao) : null),
        h('span', { class: 'badge-st ' + (c.ok ? 'st-ok' : 'st-andamento') }, fixa ? (c.ok ? 'ok' : 'falta') : c.ok ? 'conectado' : 'configurar'));

      async function carregar() {
        try {
          const [l, contas, redes] = await Promise.all([XG.get('/api/conexoes'), XG.get('/api/contas'), XG.get('/api/redes').catch(() => ({ redes: {} }))]);
          XG.limpar(contasG); XG.limpar(fixasG);
          const porId = Object.fromEntries(l.map((c) => [c.id, c]));
          // contas que mudam com login/chave
          const cl = porId.claude;
          if (cl) contasG.appendChild(card({ ...cl, tipo: 'login da conta Anthropic' }, () => XG.conectarClaude()));
          [['elevenlabs', 'voz'], ['instagram', 'publicação e números'], ['hermes', 'fila e agendamento'], ['composio', 'ponte para as redes'], ['telegram', 'opcional']].forEach(([id, tipo]) => {
            const ct = contas[id]; if (!ct) return;
            contasG.appendChild(card({ nome: ct.nome, tipo, ok: ct.configurado, detalhe: ct.configurado ? 'configurado (a chave não é mostrada)' : ct.parcial ? 'faltam campos' : 'sem chave' },
              () => abrirConta(id, ct)));
          });
          Object.entries((redes && redes.redes) || {}).forEach(([id, r]) => {
            contasG.appendChild(card({ nome: r.nome || id, tipo: 'login oficial via Composio', ok: r.status === 'conectado', detalhe: r.status === 'conectado' ? 'conectado' + (r.numero != null ? ' · ' + XG.num(r.numero) + ' ' + (r.rotulo || 'seguidores') : '') : 'Status: ' + (r.status || 'desligado') },
              () => XG.vincularRede(id, null, carregar)));
          });
          // ferramentas fixas
          l.filter((c) => c.id !== 'claude' && c.tipo !== 'chave').forEach((c) => fixasG.appendChild(card(c, null, true)));
        } catch (e) { XG.limpar(contasG); contasG.appendChild(XG.erro(e)); }
      }

      function abrirConta(id, ct) {
        const entradas = {};
        const m = h('div', { class: 'modal', onclick: (e) => { if (e.target === m) fechar(); } });
        const res = h('p', { class: 'nota conta-res', 'aria-live': 'polite' });
        const salvar = h('button', { type: 'submit', class: 'btn-roxo' }, 'Salvar e testar');
        const form = h('form', { class: 'modal-caixa conta-form', role: 'dialog', 'aria-label': 'Configurar ' + ct.nome, autocomplete: 'off', onsubmit: async (e) => {
          e.preventDefault();
          const valores = {}; Object.entries(entradas).forEach(([k, i]) => { if (i.value.trim()) valores[k] = i.value.trim(); });
          if (!Object.keys(valores).length) { res.textContent = 'Preencha pelo menos um campo.'; return; }
          salvar.disabled = true; res.textContent = 'Salvando e testando…';
          try {
            const r = await XG.post('/api/contas/' + id + '/salvar', { valores });
            Object.values(entradas).forEach((i) => { i.value = ''; });
            res.textContent = r.teste; XG.toast(ct.nome + ': salvo.', 'ok'); carregar();
          } catch (err) { res.textContent = '✗ ' + err.message; }
          salvar.disabled = false;
        } },
          h('h3', null, ct.nome),
          h('p', { class: 'nota' }, ct.ajuda),
          h('p', { class: 'nota' }, '🔒 Grava direto em ', h('code', null, ct.arquivo), '. O valor nunca volta para a tela; a versão anterior fica em .anterior.'),
          ct.campos.map((c) => {
            const i = h('input', { type: c.secreto ? 'password' : 'text', autocomplete: 'off', spellcheck: 'false', placeholder: c.preenchido ? '•••• preenchido — deixe vazio para manter' : 'vazio' });
            entradas[c.nome] = i;
            return h('label', { class: 'campo' }, h('span', null, (c.preenchido ? '✓ ' : '○ ') + c.rotulo), i);
          }),
          res,
          h('div', { class: 'cfg-linha' }, salvar,
            ct.link ? h('a', { class: 'btn-fantasma', href: ct.link, target: '_blank', rel: 'noopener' }, 'Abrir o site para pegar a chave ↗') : null,
            h('button', { type: 'button', class: 'btn-fantasma', onclick: () => fechar() }, 'Fechar')));
        m.appendChild(form); document.body.appendChild(m);
        const sair = (e) => { if (e.type === 'hashchange' || e.key === 'Escape') fechar(); };
        function fechar() { m.remove(); removeEventListener('hashchange', sair); removeEventListener('keydown', sair); }
        addEventListener('hashchange', sair); addEventListener('keydown', sair);
        const prim = form.querySelector('input'); if (prim) prim.focus();
      }

      carregar();
    },
  };
})();
