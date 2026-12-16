/* Visão geral: herói de configuração, uso dos assistentes, audiência e contagens (só dados reais) */
(function () {
  'use strict';
  const { h } = XG;

  /* Vincular YouTube/LinkedIn/TikTok pelo Composio.
     Fluxo rápido: sem chave → 1 janela só (cola a chave → salva → já abre o login oficial da rede).
     A aba do login é aberta no clique (antes de qualquer espera) para o navegador não bloquear. */
  const NOMES = { youtube: 'YouTube', linkedin: 'LinkedIn', tiktok: 'TikTok' };
  const LINK_CHAVE = 'https://dashboard.composio.dev/';

  function abaVazia() {
    const w = window.open('about:blank', '_blank');
    if (w) { try { w.opener = null; w.document.title = 'Abrindo o login…'; w.document.body.innerHTML = '<p style="font:16px sans-serif;padding:40px">Abrindo o login oficial…</p>'; } catch (e) { /* ok */ } }
    return w;
  }

  function acompanhar(rede, aoFim) {
    XG.toast('Entre na sua conta na aba que abriu. Eu aviso quando conectar.', 'ok', 8000);
    let n = 0;
    const ver = async () => {
      try { const a = await XG.post('/api/redes/' + rede + '/atualizar'); if (a.status === 'conectado') { XG.toast((a.nome || NOMES[rede]) + ' conectado!', 'ok'); if (aoFim) aoFim(); return; } } catch (e) { /* ainda não */ }
      if (++n < 45) setTimeout(ver, 4000);
    };
    setTimeout(ver, 5000);
  }

  async function pedirLogin(rede, aba, aoFim) {
    const r = await XG.post('/api/redes/' + rede + '/vincular');
    if (r.url) {
      if (aba && !aba.closed) aba.location.href = r.url; else window.open(r.url, '_blank', 'noopener');
      acompanhar(rede, aoFim);
    } else if (aba && !aba.closed) aba.close();
    return r;
  }

  function guiaRede(rede, r, aoFim) {
    const nome = NOMES[rede] || rede;
    const tiktokApp = rede === 'tiktok' && r.precisa_app;
    const m = h('div', { class: 'modal', onclick: (e) => { if (e.target === m) fechar(); } });
    const sair = (e) => { if (e.type === 'hashchange' || e.key === 'Escape') fechar(); };
    function fechar() { m.remove(); removeEventListener('hashchange', sair); removeEventListener('keydown', sair); }
    let corpo;
    if (r.precisa_chave) {
      const chave = h('input', { type: 'password', autocomplete: 'off', spellcheck: 'false', placeholder: 'cole aqui a API key (começa com ak_)' });
      const res = h('p', { class: 'nota conta-res', 'aria-live': 'polite' });
      const ir = h('button', { type: 'submit', class: 'btn-roxo' }, 'Salvar e entrar no ' + nome);
      corpo = h('form', { class: 'modal-caixa guia-rede conta-form', role: 'dialog', 'aria-label': 'Conectar ' + nome, autocomplete: 'off', onsubmit: async (e) => {
        e.preventDefault();
        const v = chave.value.trim();
        if (!v) { res.textContent = 'Cole a chave primeiro.'; chave.focus(); return; }
        const aba = abaVazia();
        ir.disabled = true; res.textContent = 'Salvando e conferindo a chave…';
        try {
          const s = await XG.post('/api/contas/composio/salvar', { valores: { chave: v } });
          chave.value = '';
          if (!/^✓/.test(s.teste || '')) { res.textContent = s.teste || 'A chave não passou no teste.'; if (aba) aba.close(); ir.disabled = false; return; }
          res.textContent = '✓ Chave certa. Abrindo o login do ' + nome + '…';
          const v2 = await pedirLogin(rede, aba, aoFim);
          if (v2.url) { fechar(); return; }
          res.textContent = v2.guia || 'O Composio não devolveu o link de login.';
        } catch (err) { res.textContent = '✗ ' + err.message; if (aba) aba.close(); }
        ir.disabled = false;
      } },
        h('h3', null, 'Conectar ' + nome),
        h('p', { class: 'nota' }, 'O login oficial do YouTube, LinkedIn e TikTok passa pelo Composio. Só na primeira vez:'),
        h('ol', null,
          h('li', null, 'Clique em ', h('a', { href: LINK_CHAVE, target: '_blank', rel: 'noopener' }, 'Pegar a chave ↗'), ', abra o seu projeto › Settings › API Keys e copie a chave.'),
          h('li', null, 'Cole abaixo e clique no botão: eu salvo, confiro e já abro a tela de login do ' + nome + ' (Google/LinkedIn), onde você só escolhe a conta.')),
        h('label', { class: 'campo' }, h('span', null, 'API key do Composio'), chave),
        h('p', { class: 'nota' }, '🔒 Vai direto para 00-Sistema/08-Segredos/composio.key. O valor nunca volta para a tela.'),
        res,
        h('div', { class: 'cfg-linha' }, ir, h('button', { type: 'button', class: 'btn-fantasma', onclick: () => fechar() }, 'Fechar')));
      setTimeout(() => chave.focus(), 50);
    } else {
      corpo = h('div', { class: 'modal-caixa guia-rede', role: 'dialog', 'aria-label': 'Vincular ' + nome },
        h('h3', null, 'Vincular ' + nome),
        h('p', { class: 'nota' }, 'Falta configurar:'),
        h('ol', null, h('li', null, r.guia)),
        h('div', { class: 'cfg-linha' },
          h('a', { class: 'btn-roxo', href: tiktokApp ? 'https://developers.tiktok.com' : LINK_CHAVE, target: '_blank', rel: 'noopener' }, tiktokApp ? 'Abrir TikTok Developers ↗' : 'Abrir o Composio ↗'),
          h('button', { class: 'btn-fantasma', type: 'button', onclick: () => fechar() }, 'Fechar')));
    }
    m.appendChild(corpo); document.body.appendChild(m);
    addEventListener('hashchange', sair); addEventListener('keydown', sair);
  }
  XG.guiaRede = guiaRede;

  XG.vincularRede = async function (rede, btn, aoFim) {
    const txt = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Abrindo…'; }
    let aba = null;
    try {
      const st = await XG.get('/api/redes');
      const r0 = st.redes[rede];
      if (r0 && r0.status === 'conectado') { await XG.post('/api/redes/' + rede + '/atualizar'); XG.toast(r0.nome + ' atualizado.', 'ok'); if (aoFim) aoFim(); return; }
      if (!st.chave) { guiaRede(rede, { precisa_chave: true }, aoFim); return; }
      aba = abaVazia();
      const r = await pedirLogin(rede, aba, aoFim);
      if (r.precisa_chave || r.precisa_app) guiaRede(rede, r, aoFim);
    } catch (e) { if (aba && !aba.closed) aba.close(); XG.toast(e.message, 'erro', 10000); }
    finally { if (btn) { btn.disabled = false; btn.textContent = txt; } }
  };

  XG.telas.visao = {
    render(host) {
      let modo = localStorage.getItem('xgo.uso.modo') || 'orbe', detalhes = false, eleven = null, tentativas = 0;

      /* --- herói --- */
      host.appendChild(h('section', { class: 'hero-casa' },
        h('div', { class: 'hero-casa-txt' },
          h('small', null, 'COMECE PELO SEU MUNDO'), h('h1', null, 'Configure seu X-GO Studio.'),
          h('ol', { class: 'hero-passos' },
            h('li', null, h('i', null, '1'), h('a', { href: '#config' }, 'Seu perfil')),
            h('li', null, h('i', null, '2'), h('a', { href: '#conexoes' }, 'Suas conexões'))),
          h('a', { class: 'btn-roxo', href: '#config' }, 'Deixe do seu jeito'))));

      /* --- uso --- */
      const usoCorpo = h('div', { class: 'uso-grade' });
      const bOrbe = h('button', { type: 'button', onclick: () => trocar('orbe') }, 'Orbe');
      const bBarra = h('button', { type: 'button', onclick: () => trocar('barra') }, 'Barra');
      const bDet = h('button', { class: 'link', type: 'button', onclick: () => { detalhes = !detalhes; bDet.textContent = detalhes ? 'Ocultar detalhes' : 'Detalhes'; pintar(); } }, 'Detalhes');
      const bRec = h('button', { class: 'ib', type: 'button', 'aria-label': 'Recarregar', title: 'Recarregar', onclick: () => carregar(true) }, XG.ico('refresh', 15));
      function trocar(m) { modo = m; localStorage.setItem('xgo.uso.modo', m); pintar(); }
      host.appendChild(h('section', { class: 'cartao-flat' },
        h('div', { class: 'sec-topo' }, h('small', null, 'USO DOS ASSISTENTES'), h('span', { class: 'esp' }), h('div', { class: 'alterna' }, bOrbe, bBarra), bDet, bRec),
        usoCorpo));

      /* --- audiência --- */
      const audGrade = h('div', { class: 'grade-aud' });
      host.appendChild(h('section', { class: 'bloco' }, h('h2', { class: 'sec' }, 'Sua audiência.'), audGrade));
      const contas = h('div', { class: 'contagens' });
      host.appendChild(contas);
      XG.painelSistema(host, { titulo: 'Seu sistema.' });

      let est = null;

      // Cada esfera leva ao login/painel do serviço (Claude Code abre o login do próprio Studio).
      const ALVO = {
        'Claude Code': { dica: 'Conectar / ver uso do Claude', ir: () => (XG._claudeLogado === false ? XG.conectarClaude() : window.open('https://claude.ai/settings/usage', '_blank', 'noopener')) },
        ElevenLabs: { dica: 'Abrir a conta da ElevenLabs', ir: () => window.open('https://elevenlabs.io/app/subscription', '_blank', 'noopener') },
        Codex: { dica: 'Entrar no Codex (ChatGPT)', ir: () => window.open('https://chatgpt.com/codex', '_blank', 'noopener') },
      };
      function orbe(icone, numero, nome) {
        const a = ALVO[nome];
        return h(a ? 'button' : 'div', { class: 'orbe' + (a ? ' clicavel' : ''), type: a ? 'button' : null, title: a ? a.dica : null, 'aria-label': a ? a.dica : null, onclick: a ? a.ir : null },
          h('div', { class: 'orbe-esfera' }, XG.ico(icone, 26)), h('div', { class: 'orbe-num' }, numero));
      }
      function cartaoUso(nome, icone, principal, legenda, mono, extra) {
        const sem = principal == null;
        const corpo = modo === 'orbe'
          ? orbe(icone, sem ? '—' : principal, nome)
          : h('div', { class: 'barra-uso' }, h('div', { class: 'barra-num' }, sem ? '—' : principal), h('div', { class: 'barra-trilho' }, h('i', { style: { width: sem ? '0%' : (extra && extra.pct != null ? extra.pct + '%' : '100%') } })));
        return h('div', { class: 'uso-item modo-' + modo }, h('div', { class: 'uso-nome' }, nome), corpo,
          h('div', { class: 'uso-leg' }, sem ? 'sem dado' : legenda), mono ? h('div', { class: 'uso-mono' }, mono) : null, extra && extra.no ? extra.no : null);
      }

      function pintarUso() {
        XG.limpar(usoCorpo);
        const uso = (est && est.uso) || {};
        bOrbe.className = modo === 'orbe' ? 'ativa' : ''; bBarra.className = modo === 'barra' ? 'ativa' : '';

        // Claude Code
        const c = uso.claude;
        if (c && c.calculando) {
          usoCorpo.appendChild(cartaoUso('Claude Code', 'sparkle', null, '', null, { no: h('div', { class: 'uso-leg' }, 'calculando…') }));
        } else if (c) {
          const mono = [c.sessoes_7d != null ? c.sessoes_7d + ' sessões' : '', c.tokens_saida_7d != null ? 'tokens de saída ' + XG.num(c.tokens_saida_7d) : '', c.ultima ? 'última: ' + XG.data(c.ultima) : ''].filter(Boolean).join(' · ');
          usoCorpo.appendChild(cartaoUso('Claude Code', 'sparkle', c.mensagens_7d != null ? XG.num(c.mensagens_7d) : null, 'mensagens · últimos 7 dias', mono,
            { no: c.fonte ? h('div', { class: 'uso-fonte' }, 'fonte: ' + c.fonte) : h('div', { class: 'uso-fonte' }, 'fonte: registros locais do Claude Code') }));
        } else usoCorpo.appendChild(cartaoUso('Claude Code', 'sparkle', null, ''));

        // ElevenLabs
        const e = eleven || uso.eleven;
        if (e && e.restam != null) {
          const pct = e.limite ? Math.max(0, Math.min(100, Math.round((e.restam / e.limite) * 100))) : null;
          usoCorpo.appendChild(cartaoUso('ElevenLabs', 'mic', XG.num(e.restam), 'créditos · renova ' + (e.renova || 'sem data') + (e.quando ? ' · lido ' + e.quando.slice(11, 16) : ''),
            detalhes ? [e.plano ? 'plano ' + XG.planoPt(e.plano) : '', e.usados != null ? 'usados ' + XG.num(e.usados) : '', e.limite != null ? 'limite ' + XG.num(e.limite) : ''].filter(Boolean).join(' · ') : null, { pct }));
        } else {
          const btn = h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: async () => {
            btn.disabled = true; btn.textContent = 'Consultando…';
            try { const r = await XG.post('/api/uso/eleven'); eleven = r.eleven || r.uso || r; if (eleven.restam == null) { XG.toast('O servidor não devolveu o saldo.', 'erro'); eleven = null; } pintarUso(); }
            catch (err) { XG.toast(err.message, 'erro', 8000); btn.disabled = false; btn.textContent = 'Consultar saldo'; }
          } }, 'Consultar saldo');
          usoCorpo.appendChild(cartaoUso('ElevenLabs', 'mic', null, '', null, { no: btn }));
        }

        // Codex
        usoCorpo.appendChild(cartaoUso('Codex', 'grid', uso.codex ? (uso.codex.mensagens_7d != null ? XG.num(uso.codex.mensagens_7d) : null) : null, 'mensagens · últimos 7 dias'));
      }

      function pintarAud() {
        XG.limpar(audGrade);
        const l = (est && est.audiencia) || [];
        if (!l.length) { audGrade.appendChild(XG.vazio('Sem redes configuradas.')); return; }
        l.forEach((a) => {
          const corpo = [];
          if (a.vinculado) {
            const d = a.dados || {};
            if (d.seguidores != null) corpo.push(h('div', { class: 'aud-num' }, XG.num(d.seguidores)), h('small', null, 'seguidores'));
            else if (a.dados && Object.keys(d).length) Object.keys(d).slice(0, 4).forEach((k) => corpo.push(h('small', { class: 'aud-kv' }, k + ': ' + d[k])));
            else corpo.push(h('small', null, 'Vinculado. Ainda sem números.'));
            if (/instagram/i.test(a.rede)) {
              const b = h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: async () => {
                b.disabled = true; b.textContent = 'Atualizando…';
                try { await XG.post('/api/audiencia/instagram'); await carregar(true); XG.toast('Instagram atualizado.', 'ok'); }
                catch (err) { XG.toast(err.message, 'erro', 8000); b.disabled = false; b.textContent = 'Atualizar'; }
              } }, 'Atualizar');
              corpo.push(b);
            }
          } else {
            const rd = redes && redes.redes && redes.redes[a.rede];
            if (rd && rd.numero != null) corpo.push(h('div', { class: 'aud-num' }, XG.num(rd.numero)), h('small', null, rd.rotulo || 'seguidores'));
            else corpo.push(h('small', null, rd && rd.status !== 'desligado' ? 'Status: ' + rd.status : 'Ainda sem números'));
            if (rd) {
              const b = h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: () => XG.vincularRede(a.rede, b, () => carregarRedes()) },
                rd.status === 'conectado' ? 'Atualizar' : 'Vincular perfil');
              corpo.push(b);
            }
          }
          audGrade.appendChild(h('article', { class: 'cartao-flat aud' }, h('div', { class: 'aud-nome' }, h('span', { class: 'aud-letra' }, (a.nome || a.rede || '?')[0].toUpperCase()), h('strong', null, a.nome || a.rede)), corpo));
        });
      }

      function pintarContas() {
        XG.limpar(contas);
        const c = (est && est.contagens) || {};
        [['projetos', 'projetos'], ['prontos', 'vídeos prontos'], ['carrosseis', 'carrosséis'], ['estilos', 'estilos'], ['atlas', 'motions 3D']].forEach(([k, r]) => {
          if (c[k] != null) contas.appendChild(h('div', { class: 'conta' }, h('strong', null, XG.num(c[k])), h('span', null, r)));
        });
      }
      function pintar() { pintarUso(); pintarAud(); pintarContas(); }
      let redes = null;
      async function carregarRedes() { try { redes = await XG.get('/api/redes'); pintarAud(); } catch (e) { /* sem redes */ } }
      carregarRedes();

      async function carregar(forcar) {
        try { est = await XG.estado(forcar); pintar(); } catch (e) { XG.limpar(usoCorpo); usoCorpo.appendChild(XG.erro(e)); return; }
        // o servidor pode estar "calculando" o uso do Claude nos primeiros segundos
        if (est.uso && est.uso.claude && est.uso.claude.calculando && tentativas++ < 24) {
          setTimeout(() => { if (host.isConnected) carregar(true); }, 5000);
        }
        renovarEleven(forcar);
      }
      // Regra 11/12/2026: saldo da ElevenLabs nunca fica velho. Cache com mais de 10 min (ou botão Recarregar)
      // busca o saldo de novo em segundo plano (GET de assinatura, não gasta crédito).
      let renovandoEleven = false;
      async function renovarEleven(forcar) {
        const e = eleven || (est && est.uso && est.uso.eleven);
        const idade = e && e.quando ? (Date.now() - new Date(e.quando).getTime()) / 60000 : Infinity;
        if (renovandoEleven || (!forcar && idade < 10) || (forcar && idade < 1)) return;
        renovandoEleven = true;
        try { const r = await XG.post('/api/uso/eleven'); const d = r.eleven || r.uso || r; if (d && d.restam != null) { eleven = d; if (host.isConnected) pintarUso(); } }
        catch (err) { /* sem chave ou sem rede: fica o último valor */ }
        finally { renovandoEleven = false; }
      }
      usoCorpo.appendChild(XG.vazio('Carregando…'));
      carregar(true);
    },
  };
})();
