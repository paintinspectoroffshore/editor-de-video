/* Visão geral: aplicativos com símbolo, vitrine de temas, funções por título, vídeos recentes e sistema (só dados reais) */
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

      /* --- abertura: os números do estúdio --- */
      const contas = h('div', { class: 'contagens' });
      host.appendChild(h('header', { class: 'casa-topo' }, h('h1', null, 'Visão geral'), contas));

      /* --- aplicativos: assistentes e redes, cada um com o seu símbolo --- */
      const usoCorpo = h('div', { class: 'uso-grade' }), audGrade = h('div', { class: 'grade-aud' });
      const bOrbe = h('button', { type: 'button', onclick: () => trocar('orbe') }, 'Números');
      const bBarra = h('button', { type: 'button', onclick: () => trocar('barra') }, 'Barras');
      const bDet = h('button', { class: 'link', type: 'button', onclick: () => { detalhes = !detalhes; bDet.textContent = detalhes ? 'Ocultar detalhes' : 'Detalhes'; pintar(); } }, 'Detalhes');
      const bRec = h('button', { class: 'ib', type: 'button', 'aria-label': 'Recarregar', title: 'Recarregar', onclick: () => carregar(true) }, XG.ico('refresh', 15));
      function trocar(m) { modo = m; localStorage.setItem('xgo.uso.modo', m); pintar(); }
      host.appendChild(h('section', { class: 'secao' },
        h('div', { class: 'sec-topo' }, h('h2', { class: 'sec' }, 'Seus aplicativos'), h('span', { class: 'esp' }), h('div', { class: 'alterna' }, bOrbe, bBarra), bDet, bRec),
        h('h3', { class: 'secao-sub' }, 'Assistentes'), usoCorpo, h('h3', { class: 'secao-sub' }, 'Redes sociais'), audGrade));

      /* --- vitrine e funções --- */
      const temas = h('div'), recentes = h('div');
      host.appendChild(temas);
      host.appendChild(h('section', { class: 'secao' }, h('div', { class: 'sec-topo' }, h('h2', { class: 'sec' }, 'O que você quer fazer?')),
        h('div', { class: 'funcoes' }, XG.MAPA.flatMap((ar) => ar.grupos.map(([tit, desc, telas]) => h('div', { class: 'funcao-grupo' }, h('h3', null, tit), h('p', null, desc),
          telas.filter((t) => t[0] !== 'home').map(([rota, nome, faz, ico]) => h('a', { class: 'funcao', href: '#' + rota }, XG.func(ico, ar.id), h('span', null, h('b', null, nome), h('small', null, faz))))))))));
      host.appendChild(recentes);
      host.appendChild(h('section', { class: 'hero-casa' }, h('h2', null, 'Deixe o Studio do seu jeito'), h('p', null, 'Tema, cores, tela inicial e contas.'), h('a', { class: 'btn-fantasma', href: '#config' }, 'Seu perfil'), h('a', { class: 'btn-fantasma', href: '#conexoes' }, 'Suas conexões')));
      XG.get('/api/estilos?grupo=3d').then((l) => { temas.replaceWith(XG.fila('Temas de vídeo · Motions 3D', l.slice().sort((x, y) => x.numero - y.numero).map((it) => XG.cartaz({ nome: it.nome, sub: it.estilo || it.familia, poster: XG.capa(it.poster), video: XG.midia(it.video),
        aoClicar: () => { try { sessionStorage.setItem('atlas-escolhido', it.id); } catch (e) { /* ok */ } location.hash = '#studio/atlas'; } })), { extra: h('a', { class: 'link', href: '#studio/atlas' }, 'Ver todos os modelos') })); }).catch(() => temas.remove());
      XG.get('/api/biblioteca').then((b) => { const v = (b.videos || []).slice(0, 14); if (!v.length) return recentes.remove(); recentes.replaceWith(XG.fila('Últimos vídeos prontos', v.map((x) => { const nome = x.nome.replace(/^\d+-/, '').replace(/\.mp4$/, '').replace(/-/g, ' ');
        return XG.cartaz({ nome: nome.charAt(0).toUpperCase() + nome.slice(1), sub: XG.data ? String(XG.data(x.data)).split(',')[0] : '', poster: XG.midia(x.poster) || XG.miniatura(x.url), video: XG.midia(x.url), aoClicar: () => XG.tocar(XG.midia(x.url), nome) }); }), { alta: true, extra: h('a', { class: 'link', href: '#biblioteca' }, 'Abrir a Biblioteca') })); }).catch(() => recentes.remove());
      XG.painelSistema(host, { titulo: 'Seu sistema' });

      let est = null;

      // Cada esfera leva ao login/painel do serviço (Claude Code abre o login do próprio Studio).
      const ALVO = {
        'Claude Code': { dica: 'Conectar / ver uso do Claude', ir: () => (XG._claudeLogado === false ? XG.conectarClaude() : window.open('https://claude.ai/settings/usage', '_blank', 'noopener')) },
        ElevenLabs: { dica: 'Abrir a conta da ElevenLabs', ir: () => window.open('https://elevenlabs.io/app/subscription', '_blank', 'noopener') },
        Codex: { dica: 'Entrar no Codex (ChatGPT)', ir: () => window.open('https://chatgpt.com/codex', '_blank', 'noopener') },
      };
      const MARCA = { 'Claude Code': 'claude', ElevenLabs: 'elevenlabs', Codex: 'codex' };
      function cartaoUso(nome, principal, legenda, mono, extra) {
        const semDado = principal == null, a = ALVO[nome], pct = extra && extra.pct;
        return h('article', { class: 'modulo' + (semDado ? ' desligado' : '') },
          h('button', { class: 'modulo-tecla', type: 'button', title: a.dica, 'aria-label': a.dica, onclick: a.ir }, XG.app(MARCA[nome], { tam: 64 })),
          h('div', null, h('div', { class: 'modulo-nome' }, nome), h('div', { class: 'modulo-num' }, semDado ? 'Sem dados' : principal),
            modo === 'barra' && pct != null ? h('div', { class: 'barra-trilho', role: 'img', 'aria-label': pct + '% restante' }, h('i', { style: { width: pct + '%' } })) : null,
            h('div', { class: 'modulo-leg' }, semDado ? (extra && extra.aviso) || 'Clique no símbolo para entrar' : legenda), extra && extra.no ? extra.no : null),
          detalhes && mono ? h('div', { class: 'modulo-mais' }, mono) : null);
      }

      function pintarUso() {
        XG.limpar(usoCorpo);
        const uso = (est && est.uso) || {};
        bOrbe.className = modo === 'orbe' ? 'ativa' : ''; bBarra.className = modo === 'barra' ? 'ativa' : '';

        // Claude Code
        const c = uso.claude;
        if (c && c.calculando) {
          usoCorpo.appendChild(cartaoUso('Claude Code', null, '', null, { aviso: 'calculando…' }));
        } else if (c) {
          const mono = [c.sessoes_7d != null ? c.sessoes_7d + ' sessões' : '', c.tokens_saida_7d != null ? 'tokens de saída ' + XG.num(c.tokens_saida_7d) : '', c.ultima ? 'última: ' + XG.data(c.ultima) : ''].filter(Boolean).join(' · ');
          usoCorpo.appendChild(cartaoUso('Claude Code', c.mensagens_7d != null ? XG.num(c.mensagens_7d) : null, 'mensagens · últimos 7 dias', mono + ' · fonte: ' + (c.fonte || 'registros locais do Claude Code')));
        } else usoCorpo.appendChild(cartaoUso('Claude Code', null, ''));

        // ElevenLabs
        const e = eleven || uso.eleven;
        if (e && e.restam != null) {
          const pct = e.limite ? Math.max(0, Math.min(100, Math.round((e.restam / e.limite) * 100))) : null;
          usoCorpo.appendChild(cartaoUso('ElevenLabs', XG.num(e.restam), 'créditos · renova ' + (e.renova || 'sem data') + (e.quando ? ' · lido ' + e.quando.slice(11, 16) : ''),
            [e.plano ? 'plano ' + XG.planoPt(e.plano) : '', e.usados != null ? 'usados ' + XG.num(e.usados) : '', e.limite != null ? 'limite ' + XG.num(e.limite) : ''].filter(Boolean).join(' · '), { pct }));
        } else {
          const btn = h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: async () => {
            btn.disabled = true; btn.textContent = 'Consultando…';
            try { const r = await XG.post('/api/uso/eleven'); eleven = r.eleven || r.uso || r; if (eleven.restam == null) { XG.toast(eleven.msg || "O servidor não devolveu o saldo.", eleven.sem_chave ? "ok" : "erro"); eleven = null; } pintarUso(); }
            catch (err) { XG.toast(err.message, 'erro', 8000); btn.disabled = false; btn.textContent = 'Consultar saldo'; }
          } }, 'Consultar saldo');
          usoCorpo.appendChild(cartaoUso('ElevenLabs', null, '', null, { no: btn, aviso: 'Saldo ainda não lido' }));
        }

        // Codex
        usoCorpo.appendChild(cartaoUso('Codex', uso.codex ? (uso.codex.mensagens_7d != null ? XG.num(uso.codex.mensagens_7d) : null) : null, 'mensagens · últimos 7 dias'));
      }

      function pintarAud() {
        XG.limpar(audGrade);
        const l = (est && est.audiencia) || [];
        if (!l.length) { audGrade.appendChild(XG.vazio('Sem redes configuradas.')); return; }
        l.forEach((a) => {
          const corpo = [];
          if (a.vinculado) {
            const d = a.dados || {};
            if (d.seguidores != null) corpo.push(h('div', { class: 'modulo-num' }, XG.num(d.seguidores)), h('div', { class: 'modulo-leg' }, 'seguidores'));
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
            if (rd && rd.numero != null) corpo.push(h('div', { class: 'modulo-num' }, XG.num(rd.numero)), h('div', { class: 'modulo-leg' }, rd.rotulo || 'seguidores'));
            else corpo.push(h('div', { class: 'modulo-leg' }, rd && rd.status !== 'desligado' ? 'Status: ' + rd.status : 'Ainda sem números'));
            if (rd) {
              const b = h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: () => XG.vincularRede(a.rede, b, () => carregarRedes()) },
                rd.status === 'conectado' ? 'Atualizar' : 'Vincular perfil');
              corpo.push(b);
            }
          }
          audGrade.appendChild(h('article', { class: 'modulo' }, XG.app(a.rede, { tam: 56 }) || XG.func('plug', 'acompanhar'), h('div', null, h('div', { class: 'modulo-nome' }, a.nome || a.rede), corpo)));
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
