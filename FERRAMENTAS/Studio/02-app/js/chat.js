/* Chat: conversa com o Claude Code (claude -p), no jeito do Claude Code: ferramentas em linhas compactas,
   markdown seguro (tudo escapado, sem innerHTML), "/" abre skills, conversa contínua guardada no navegador. */
(function () {
  'use strict';
  const { h } = XG;
  const K_SESSAO = 'xgo.chat.sessao', K_HIST = 'xgo.chat.hist', K_MODELO = 'xgo.chat.modelo';
  const MAX_MSG = 50;
  const FIM = /conclu|pronto|erro|falh|parad|cancel|finaliz|feito|encerr|aguard|interromp/i;
  const SEM_LOGIN = /not logged in|please run \/login|\/login|invalid api key|n[ãa]o est[áa] (logado|conectado)|unauthorized|authentication/i;
  const MODELOS = [['sonnet', 'Sonnet'], ['opus', 'Opus'], ['haiku', 'Haiku']];
  const SUGESTOES = [
    ['film', 'Crie um Reel no padrão 01 sobre…'],
    ['palette', 'Qual estilo do Atlas serve para…'],
    ['folder', 'Liste meus projetos em andamento'],
    ['eye', 'Copie o estilo deste vídeo: '],
  ];
  const LOCAIS = [
    { nome: 'nova', titulo: 'Nova conversa', descricao: 'Apaga a conversa daqui e começa do zero.', local: true },
    { nome: 'limpar', titulo: 'Limpar', descricao: 'Mesmo que /nova: limpa a conversa.', local: true },
    { nome: 'ajuda', titulo: 'Ajuda', descricao: 'Mostra o que dá para fazer neste chat.', local: true },
  ];
  const AJUDA = 'Este chat conversa com o **Claude Code** do projeto.\n\n- Escreva e aperte **Enter** para enviar (**Shift+Enter** quebra a linha).\n- Digite **/** para ver as habilidades e escolher uma.\n- **↑** com a caixa vazia traz a sua última mensagem.\n- **Esc** para o que o Claude está fazendo.\n- Clipe ou arrastar e soltar anexa um arquivo.\n- **/nova** começa uma conversa nova.';

  /* ---------- markdown seguro (só DOM, nada de innerHTML) ---------- */
  const TOK = /(`[^`\n]+`)|(\*\*[^*\n]+\*\*)|(\[[^\]\n]+\]\(https?:\/\/[^\s)]+\))|(\*[^*\s][^*\n]*\*)|(https?:\/\/[^\s<)]+)/g;
  function inline(txt, pai) {
    let ult = 0, m;
    TOK.lastIndex = 0;
    while ((m = TOK.exec(txt))) {
      if (m.index > ult) pai.appendChild(document.createTextNode(txt.slice(ult, m.index)));
      const s = m[0];
      if (m[1]) pai.appendChild(h('code', { class: 'cc-cod' }, s.slice(1, -1)));
      else if (m[2]) { const b = h('strong'); inline(s.slice(2, -2), b); pai.appendChild(b); }
      else if (m[3]) {
        const i = s.indexOf('](');
        const a = h('a', { href: s.slice(i + 2, -1), target: '_blank', rel: 'noopener noreferrer' }); inline(s.slice(1, i), a); pai.appendChild(a);
      } else if (m[4]) { const e = h('em'); inline(s.slice(1, -1), e); pai.appendChild(e); }
      else pai.appendChild(h('a', { href: s, target: '_blank', rel: 'noopener noreferrer' }, s));
      ult = m.index + s.length;
    }
    if (ult < txt.length) pai.appendChild(document.createTextNode(txt.slice(ult)));
  }
  function md(texto) {
    const raiz = h('div', { class: 'cc-md' });
    const L = String(texto || '').replace(/\r/g, '').split('\n');
    const ESP = /^(```|\s*[-*•]\s+|\s*\d+[.)]\s+|#{1,4}\s)/;
    let i = 0;
    while (i < L.length) {
      const l = L[i];
      if (/^\s*```/.test(l)) {
        const lang = l.replace(/^\s*```/, '').trim(), cod = []; i++;
        while (i < L.length && !/^\s*```/.test(L[i])) cod.push(L[i++]);
        i++;
        const pre = h('pre', { class: 'cc-bloco' }, h('code', null, cod.join('\n')));
        if (lang) pre.setAttribute('data-lang', lang);
        raiz.appendChild(pre);
      } else if (/^\s*[-*•]\s+/.test(l) || /^\s*\d+[.)]\s+/.test(l)) {
        const ord = /^\s*\d+[.)]\s+/.test(l);
        const re = ord ? /^\s*\d+[.)]\s+/ : /^\s*[-*•]\s+/;
        const lista = h(ord ? 'ol' : 'ul', { class: 'cc-lista' });
        while (i < L.length && re.test(L[i])) { const li = h('li'); inline(L[i].replace(re, ''), li); lista.appendChild(li); i++; }
        raiz.appendChild(lista);
      } else if (/^#{1,4}\s/.test(l)) {
        const t = h('div', { class: 'cc-tit', role: 'heading', 'aria-level': '4' }); inline(l.replace(/^#{1,4}\s+/, ''), t); raiz.appendChild(t); i++;
      } else if (!l.trim()) i++;
      else {
        const p = h('p'); const ls = [];
        while (i < L.length && L[i].trim() && !(ls.length && ESP.test(L[i]))) ls.push(L[i++]);
        ls.forEach((x, k) => { if (k) p.appendChild(h('br')); inline(x, p); });
        raiz.appendChild(p);
      }
    }
    return raiz;
  }

  /* ---------- log do pedido -> blocos ---------- */
  function parse(log) {
    const linhas = XG.logTexto(log).replace(/\r/g, '').split('\n');
    const blocos = []; let cur = null, rodape = '', resultado = null, modeloReal = null;
    for (const l of linhas) {
      if (l.startsWith('💬')) { cur = { t: 'txt', v: l.replace(/^💬\s?/, '') }; blocos.push(cur); }
      else if (l.startsWith('🔧')) {
        const r = l.replace(/^🔧\s*/, ''), i = r.indexOf(':');
        blocos.push({ t: 'tool', nome: (i > 0 ? r.slice(0, i) : r).trim(), arg: i > 0 ? r.slice(i + 1).trim() : '' }); cur = null;
      } else if (l.startsWith('⚠️') || l.startsWith('⚠')) { blocos.push({ t: 'err', v: XG.pt(l.replace(/^⚠️?\s*/, '')) }); cur = null; }
      else if (l.startsWith('✅')) { rodape = l.replace(/^✅\s*/, ''); cur = null; }
      else if (/^RESULTADO:/.test(l)) { resultado = { t: 'res', v: l.replace(/^RESULTADO:\s?/, '') }; cur = resultado; }
      else if (/^▶/.test(l)) { const mm = /modelo\s+(\S+)/.exec(l); if (mm) modeloReal = mm[1]; cur = null; }
      else if (/^⏳/.test(l)) cur = null;
      else if (cur) cur.v += '\n' + l;
    }
    if (resultado) {
      const ult = [...blocos].reverse().find((b) => b.t === 'txt');
      if (resultado.v.trim() && !(ult && ult.v.trim() === resultado.v.trim())) blocos.push(resultado);
    }
    blocos.forEach((b) => { if ((b.t === 'txt' || b.t === 'res') && SEM_LOGIN.test(b.v) && b.v.length < 160) { b.t = 'err'; } });
    return { blocos, rodape, modelo: modeloReal };
  }
  function rodapeBonito(r) {
    const m = /fim \((\w+)\)\s*·\s*([\d.,]+)\s*s\s*·\s*custo US\$\s*([\d.,]+)/.exec(r || '');
    if (!m) return r || '';
    return (m[1] === 'success' ? 'Concluído' : 'Terminou (' + m[1] + ')') + ' · ' + m[2].replace('.', ',') + ' s · US$ ' + m[3].replace('.', ',');
  }

  // Abre a Conversa acompanhando um pedido (Atlas, Studio…): o dono vê o Claude trabalhar e responde ali mesmo.
  XG.abrirConversa = function (pedido, op) {
    XG.chatInjetar = Object.assign({ pedido }, op || {});
    if (location.hash === '#chat') window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = '#chat';
  };

  XG.telas.chat = {
    render(host) {
      let hist = []; try { hist = JSON.parse(localStorage.getItem(K_HIST) || '[]'); } catch (e) { hist = []; }
      hist = hist.filter((m) => m && (m.papel === 'u' || m.papel === 'a'));
      hist.forEach((m) => { // histórico do formato antigo
        if (m.papel === 'a' && !m.blocos) m.blocos = m.texto ? [{ t: 'txt', v: m.texto }] : [];
      });
      let skills = XG._skillsChat || null, modelo = localStorage.getItem(K_MODELO) || 'sonnet';
      let menu = [], menuSel = 0, menuAberto = false, rodando = null; // rodando = mensagem em andamento
      const vivo = () => host.isConnected;
      const salvar = () => {
        try { localStorage.setItem(K_HIST, JSON.stringify(hist.slice(-MAX_MSG).map((m) => ({ papel: m.papel, texto: m.texto, blocos: m.blocos, status: m.status, pedido: m.pedido, rodape: m.rodape, local: m.local, cartao: m.cartao })))); } catch (e) { /* cheio */ }
      };

      /* ----- estrutura ----- */
      const faixa = h('div', { class: 'cc-faixa', role: 'status', hidden: true },
        h('span', null, 'Claude Code desconectado'),
        h('button', { class: 'cc-btn-faixa', type: 'button', onclick: () => XG.conectarClaude && XG.conectarClaude() }, 'Conectar'));
      const col = h('div', { class: 'cc-col' });
      const conv = h('div', { class: 'cc-scroll', role: 'log', 'aria-live': 'polite', 'aria-label': 'Conversa com o Claude Code' }, col);
      const campo = h('textarea', { class: 'chat-campo cc-campo', rows: 1, placeholder: 'Escreva sua mensagem… ( / para habilidades )', 'aria-label': 'Mensagem para o Claude Code' });
      const seletor = h('select', { class: 'cc-modelo', 'aria-label': 'Modelo', title: 'Modelo do Claude' }, MODELOS.map(([v, n]) => h('option', { value: v }, n)));
      seletor.value = MODELOS.some((x) => x[0] === modelo) ? modelo : 'sonnet';
      seletor.addEventListener('change', () => { modelo = seletor.value; localStorage.setItem(K_MODELO, modelo); });
      const arquivo = h('input', { type: 'file', hidden: true });
      const anexar = h('button', { class: 'cc-ib', type: 'button', title: 'Anexar arquivo', 'aria-label': 'Anexar arquivo', onclick: () => arquivo.click() }, XG.ico('clip', 18));
      const btnEnviar = h('button', { class: 'cc-enviar', type: 'button', title: 'Enviar (Enter)', 'aria-label': 'Enviar' }, XG.ico('up', 18));
      const lista = h('div', { class: 'cc-menu', role: 'listbox', 'aria-label': 'Comandos e habilidades', hidden: true });
      const nova = h('button', { class: 'cc-nova', type: 'button', onclick: () => novaConversa(true) }, XG.ico('plus', 14), ' Nova conversa');
      const info = h('span', { class: 'cc-info' });
      const caixa = h('div', { class: 'cc-caixa' }, lista, campo,
        h('div', { class: 'cc-barra' }, anexar, seletor, h('span', { class: 'cc-dica' }, 'Enter envia · Shift+Enter quebra linha'), btnEnviar));
      const ent = h('div', { class: 'cc-ent' }, caixa);
      const raiz = h('div', { class: 'cc' }, faixa, h('div', { class: 'cc-topo' }, h('span', { class: 'cc-t' }, XG.ico('chat', 16), ' Conversa'), info, nova), conv, ent, arquivo);
      host.appendChild(raiz);

      function faixaLogin() { faixa.hidden = XG._claudeLogado !== false; }
      function ajustar() { campo.style.height = 'auto'; campo.style.height = Math.min(campo.scrollHeight, 200) + 'px'; }
      function rolar(forcar) {
        const perto = conv.scrollHeight - conv.scrollTop - conv.clientHeight < 120;
        if (forcar || perto) conv.scrollTop = conv.scrollHeight;
      }
      function estadoBotao() {
        XG.limpar(btnEnviar);
        if (rodando) { btnEnviar.appendChild(XG.ico('stop', 16)); btnEnviar.title = 'Parar (Esc)'; btnEnviar.setAttribute('aria-label', 'Parar'); btnEnviar.classList.add('parar'); }
        else { btnEnviar.appendChild(XG.ico('up', 18)); btnEnviar.title = 'Enviar (Enter)'; btnEnviar.setAttribute('aria-label', 'Enviar'); btnEnviar.classList.remove('parar'); }
        info.textContent = localStorage.getItem(K_SESSAO) ? 'conversa contínua' : '';
      }

      /* ----- blocos da resposta ----- */
      function elTool(b, est, aberto, onTog) {
        const ic = est === 'run' ? h('span', { class: 'cc-gira', 'aria-hidden': 'true' }) : est === 'err' ? XG.ico('x', 14) : XG.ico('check', 14);
        const argCurto = b.arg.length > 90 ? b.arg.slice(0, 88) + '…' : b.arg;
        const cab = h('button', { class: 'cc-tool-cab', type: 'button', 'aria-expanded': aberto ? 'true' : 'false', title: 'Mostrar/ocultar detalhes' },
          h('span', { class: 'cc-pt' }, '●'), h('span', { class: 'cc-tn' }, b.nome), h('span', { class: 'cc-ta' }, '(' + argCurto + ')'), h('span', { class: 'cc-ts' }, ic));
        cab.addEventListener('click', onTog);
        return h('div', { class: 'cc-tool ' + est }, cab, aberto ? h('pre', { class: 'cc-tool-det' }, b.nome + '\n' + (b.arg || '(sem argumento)')) : null);
      }
      function elBloco(b, est, aberto, onTog, m) {
        if (b.t === 'txt' || b.t === 'res') return h('div', { class: 'cc-txt' }, md(b.v));
        if (b.t === 'tool') return elTool(b, est, aberto, onTog);
        const login = SEM_LOGIN.test(b.v);
        return h('div', { class: 'cc-err', role: 'alert' }, XG.ico('info', 14), h('span', null, login ? 'O Claude Code não está conectado neste computador.' : b.v),
          login ? h('button', { class: 'cc-btn-faixa', type: 'button', onclick: () => XG.conectarClaude && XG.conectarClaude() }, 'Conectar') : null);
      }
      function estadoTool(blocos, i, ativo) {
        if (i === blocos.length - 1 && ativo) return 'run';
        const n = blocos[i + 1];
        return n && n.t === 'err' ? 'err' : 'ok';
      }
      // desenha só o que mudou
      function atualizar(m) {
        const c = m._c; if (!c) return;
        const ativo = m === rodando;
        const bl = m.blocos.slice();
        if (m.status && /erro|falh/i.test(m.status) && !bl.some((b) => b.t === 'err') && m.erro) bl.push({ t: 'err', v: m.erro });
        bl.forEach((b, i) => {
          const est = b.t === 'tool' ? estadoTool(bl, i, ativo) : '';
          const ab = !!(m._ab && m._ab[i]);
          const sig = b.t + '|' + est + '|' + ab + '|' + (b.v || '') + '|' + (b.arg || '');
          if (c.sig[i] === sig) return;
          const el = elBloco(b, est, ab, () => { m._ab = m._ab || {}; m._ab[i] = !m._ab[i]; c.sig[i] = null; atualizar(m); }, m);
          if (c.els[i]) c.corpo.replaceChild(el, c.els[i]); else c.corpo.insertBefore(el, c.pens);
          c.els[i] = el; c.sig[i] = sig;
        });
        while (c.els.length > bl.length) { const e = c.els.pop(); c.sig.pop(); e.remove(); }
        const seg = Math.max(0, Math.round((Date.now() - (m._ini || Date.now())) / 1000));
        c.pens.hidden = !ativo;
        c.pensT.textContent = (bl.length && bl[bl.length - 1].t === 'tool' ? 'Trabalhando…' : 'Pensando…') + ' ' + seg + ' s · Esc para parar';
        c.rod.textContent = !ativo && m.rodape ? rodapeBonito(m.rodape) : '';
        c.rod.hidden = ativo || !m.rodape;
        c.copiar.hidden = !bl.some((b) => b.t === 'txt' || b.t === 'res');
        if (m.status && !ativo && /parad|cancel/i.test(m.status)) c.rod.textContent = 'Parado' + (m.rodape ? ' · ' + rodapeBonito(m.rodape) : ''), c.rod.hidden = false;
      }
      function elMsg(m) {
        if (m.papel === 'u') return h('div', { class: 'cc-u' }, h('div', { class: 'cc-u-b' }, m.texto));
        if (m.cartao) return elCartao(m);
        const corpo = h('div', { class: 'cc-corpo' });
        const pensT = h('span');
        const pens = h('div', { class: 'cc-pens', hidden: true }, h('span', { class: 'cc-estrela', 'aria-hidden': 'true' }, '✻'), pensT);
        const rod = h('div', { class: 'cc-rod', hidden: true });
        const copiar = h('button', { class: 'cc-copiar', type: 'button', title: 'Copiar resposta', 'aria-label': 'Copiar resposta', hidden: true, onclick: () => {
          XG.copiar(m.blocos.filter((b) => b.t === 'txt' || b.t === 'res').map((b) => b.v).join('\n\n')).then(() => XG.toast('Resposta copiada.')); } }, XG.ico('copy', 15));
        corpo.append(pens);
        const el = h('div', { class: 'cc-a' }, h('span', { class: 'cc-marca', 'aria-hidden': 'true' }, '●'), h('div', { class: 'cc-a-in' }, corpo, rod), copiar);
        m._c = { corpo, pens, pensT, rod, copiar, els: [], sig: [] };
        m._el = el;
        return el;
      }
      // Cartão do pedido: quem está trabalhando, com que modelo e skill, status ao vivo e botões.
      function elCartao(m) {
        const c = m.cartao;
        const st = h('span', { class: 'badge-st ' + XG.statusClasse(c.status) }, c.status || 'enviando…');
        const lin = (k, v) => (v ? h('div', { class: 'cc-card-l' }, h('span', null, k), h('b', null, v)) : null);
        const term = h('button', { class: 'btn-mini', type: 'button', title: 'Abre uma janela do Claude Code continuando esta mesma sessão' }, XG.ico('chat', 12), ' Abrir no Claude Code (terminal)');
        term.addEventListener('click', async () => {
          try { await XG.post('/api/pedidos/' + encodeURIComponent(c.pedido) + '/terminal'); XG.toast('Janela do Claude Code aberta com esta sessão.', 'ok'); }
          catch (e) { XG.toast(e.message, 'erro', 7000); }
        });
        const pasta = c.pasta ? h('button', { class: 'btn-mini roxo', type: 'button', onclick: () => XG.post('/api/abrir', { caminho: c.pasta }).catch((e) => XG.toast(e.message, 'erro')) }, XG.ico('folder', 12), ' Abrir pasta') : null;
        const el = h('div', { class: 'cc-card' },
          h('div', { class: 'cc-card-t' }, h('span', { class: 'cc-estrela', 'aria-hidden': 'true' }, '✻'), h('b', null, c.titulo || 'Pedido'), st),
          h('div', { class: 'cc-card-g' }, lin('Quem faz', 'Claude Code (em segundo plano, neste PC)'), lin('Modelo', c.modelo), lin('Skill', c.skill),
            lin('Estilo', c.estilo), lin('Pedido', c.pedido), lin('Sessão', c.sessao ? c.sessao.slice(0, 8) : 'iniciando…'), lin('Pasta', c.pasta)),
          h('div', { class: 'cc-card-d' }, 'Abaixo você vê cada passo ao vivo. Quando ele parar para aprovar, responda na caixa (ex.: "ok") e ele continua na mesma sessão.'),
          h('div', { class: 'cc-card-b' }, term, pasta));
        m._el = el;
        return el;
      }
      function vazio() {
        const chips = SUGESTOES.map(([ic, t]) => h('button', { class: 'cc-chip', type: 'button', onclick: () => { campo.value = t; ajustar(); campo.focus(); campo.setSelectionRange(t.length, t.length); } }, XG.ico(ic, 15), h('span', null, t)));
        return h('div', { class: 'cc-vazio' }, h('div', { class: 'cc-logo', 'aria-hidden': 'true' }, '✻'), h('h2', null, 'Como posso ajudar?'),
          h('p', null, 'Peça um Reel, escolha um estilo, consulte projetos. Digite / para usar uma habilidade.'), h('div', { class: 'cc-chips' }, chips));
      }
      function pintar() {
        XG.limpar(col);
        if (!hist.length) { col.appendChild(vazio()); estadoBotao(); return; }
        hist.forEach((m) => { col.appendChild(elMsg(m)); if (m.papel === 'a') atualizar(m); });
        estadoBotao(); rolar(true);
      }

      /* ----- pedidos ----- */
      const tokens = (XG._chatTok = XG._chatTok || {});
      function seguir(m) {
        const tok = (tokens[m.pedido] = (tokens[m.pedido] || 0) + 1);
        rodando = m; m._ini = m._ini || Date.now(); estadoBotao(); atualizar(m);
        (async function ciclo() {
          if (!vivo() || tokens[m.pedido] !== tok) return;
          let fim = false;
          try {
            const p = await XG.get('/api/pedidos/' + encodeURIComponent(m.pedido));
            const r = parse(p.log);
            const novo = JSON.stringify(r.blocos) !== JSON.stringify(m.blocos) || m.status !== p.status;
            m.blocos = r.blocos; m.rodape = r.rodape; m.status = p.status;
            if (m.card && m.card.cartao) {
              const c = m.card.cartao, antes = JSON.stringify(c);
              Object.assign(c, { pedido: p.id || c.pedido, status: p.status, sessao: p.sessao || c.sessao, pasta: p.pasta || c.pasta, modelo: r.modelo || c.modelo });
              if (JSON.stringify(c) !== antes && m.card._el && m.card._el.isConnected) { const novoEl = elCartao(m.card); m.card._el.replaceWith(novoEl); }
            }
            if (p.sessao) localStorage.setItem(K_SESSAO, p.sessao);
            fim = FIM.test(p.status || '') && !/rodando|fila/i.test(p.status || '');
            if (fim) {
              const res = (p.resultado || p.resumo || '').toString();
              if (/erro|falh/i.test(p.status) && !m.blocos.some((b) => b.t === 'err')) m.erro = res || 'Algo deu errado.';
              if (!m.blocos.length && res) m.blocos = [{ t: /erro|falh/i.test(p.status) ? 'err' : 'txt', v: res }];
              if (SEM_LOGIN.test(res + ' ' + XG.logTexto(p.log))) { XG._claudeLogado = false; faixaLogin(); if (!m.blocos.some((b) => b.t === 'err')) m.blocos.push({ t: 'err', v: 'Not logged in' }); }
              m.pedido = null; if (rodando === m) rodando = null; salvar();
            }
            if (novo || fim) { const perto = conv.scrollHeight - conv.scrollTop - conv.clientHeight < 120; atualizar(m); if (perto) rolar(true); }
            else atualizar(m);
          } catch (e) {
            m.erro = e.message; m.blocos = m.blocos.concat([{ t: 'err', v: e.message }]); m.pedido = null; fim = true; if (rodando === m) rodando = null; salvar(); atualizar(m);
          }
          if (fim) { estadoBotao(); salvar(); return; }
          setTimeout(ciclo, 700);
        })();
      }
      async function parar() {
        if (!rodando || !rodando.pedido) return;
        try { await XG.post('/api/pedidos/' + encodeURIComponent(rodando.pedido) + '/parar'); XG.toast('Pedido parado.'); } catch (e) { XG.toast(e.message, 'erro'); }
      }
      function novaConversa(pergunta) {
        if (pergunta && hist.length && !confirm('Começar uma conversa nova? A atual some daqui.')) return;
        if (rodando) { parar(); rodando = null; }
        hist = []; localStorage.removeItem(K_SESSAO); salvar(); pintar(); campo.focus();
      }
      function comandoLocal(t) {
        const c = t.toLowerCase();
        if (c === '/nova' || c === '/limpar') { novaConversa(false); return true; }
        if (c === '/ajuda') {
          hist.push({ papel: 'u', texto: '/ajuda' }, { papel: 'a', blocos: [{ t: 'txt', v: AJUDA }], status: 'concluído', local: true });
          salvar(); pintar(); return true;
        }
        return false;
      }
      async function mandar() {
        const t = campo.value.trim(); if (!t || rodando) return;
        fechar(); campo.value = ''; ajustar();
        if (comandoLocal(t)) return;
        hist.push({ papel: 'u', texto: t });
        const m = { papel: 'a', blocos: [], status: 'enviando…', _ini: Date.now() };
        const ultCartao = [...hist].reverse().find((x) => x.cartao);
        if (ultCartao) m.card = ultCartao; // resposta ao pedido do Studio: o cartão acompanha a continuação
        hist.push(m); rodando = m; pintar(); rolar(true);
        try {
          const r = await XG.post('/api/chat', { mensagem: t, modelo: seletor.value, sessao: localStorage.getItem(K_SESSAO) || undefined });
          if (r.sessao) localStorage.setItem(K_SESSAO, r.sessao);
          m.pedido = XG.idPedido(r); salvar(); seguir(m);
        } catch (e) {
          m.status = 'erro'; m.blocos = [{ t: 'err', v: e.message }]; rodando = null; salvar(); atualizar(m); estadoBotao();
        }
        campo.focus();
      }

      /* ----- menu de "/" ----- */
      async function carregarSkills() {
        if (skills) return;
        try {
          const r = await XG.get('/api/skills');
          skills = Array.isArray(r) ? r : (r && (r.skills || r.itens || r.lista)) || [];
        } catch (e) { skills = []; }
        XG._skillsChat = skills;
        if (menuAberto) atualizarMenu();
      }
      function fechar() { menuAberto = false; lista.hidden = true; campo.removeAttribute('aria-activedescendant'); }
      function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
      function atualizarMenu() {
        const m = /^\/(\S*)$/.exec(campo.value);
        if (!m) { fechar(); return; }
        const q = norm(m[1]);
        const todos = LOCAIS.concat((skills || []).map((s) => ({ nome: s.nome, titulo: s.titulo || s.nome, descricao: s.descricao || '' })));
        menu = todos.filter((s) => !q || norm(s.nome).includes(q) || norm(s.titulo).includes(q) || norm(s.descricao).includes(q))
          .sort((a, b) => (norm(b.nome).startsWith(q) ? 1 : 0) - (norm(a.nome).startsWith(q) ? 1 : 0)).slice(0, 30);
        menuAberto = true; if (menuSel >= menu.length) menuSel = 0;
        XG.limpar(lista);
        if (!menu.length) lista.appendChild(h('div', { class: 'cc-menu-vazio' }, skills ? 'Nenhuma skill com esse nome.' : 'Carregando skills…'));
        menu.forEach((s, i) => lista.appendChild(h('div', { class: 'cc-mi' + (i === menuSel ? ' sel' : ''), role: 'option', id: 'cc-mi-' + i, 'aria-selected': i === menuSel ? 'true' : 'false',
          onmousedown: (e) => { e.preventDefault(); escolher(i); }, onmousemove: () => { if (menuSel !== i) { menuSel = i; atualizarMenu(); } } },
        h('span', { class: 'cc-mn' }, '/' + s.nome), h('span', { class: 'cc-md-d' }, (s.local ? '' : s.titulo && s.titulo !== s.nome ? s.titulo + ' — ' : '') + s.descricao))));
        lista.hidden = false;
        campo.setAttribute('aria-activedescendant', 'cc-mi-' + menuSel);
        const sel = lista.querySelector('.sel'); if (sel) sel.scrollIntoView({ block: 'nearest' });
      }
      function escolher(i) {
        const s = menu[i]; if (!s) return;
        campo.value = '/' + s.nome + (s.local ? '' : ' '); ajustar(); campo.focus(); fechar();
        if (s.local) mandar();
      }

      /* ----- anexos ----- */
      async function anexarArquivo(f) {
        if (!f) return;
        try {
          XG.toast('Enviando ' + f.name + '…', '', 2000);
          const d = await XG.enviarArquivo(f);
          campo.value += (campo.value && !/\s$/.test(campo.value) ? '\n' : '') + 'Anexo: ' + d.caminho + '\n'; ajustar(); campo.focus();
        } catch (e) { XG.toast(e.message, 'erro'); }
      }
      arquivo.addEventListener('change', () => { const f = arquivo.files[0]; arquivo.value = ''; anexarArquivo(f); });
      ['dragenter', 'dragover'].forEach((ev) => raiz.addEventListener(ev, (e) => { if (e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files')) { e.preventDefault(); raiz.classList.add('solta'); } }));
      raiz.addEventListener('dragleave', (e) => { if (!raiz.contains(e.relatedTarget)) raiz.classList.remove('solta'); });
      raiz.addEventListener('drop', (e) => { e.preventDefault(); raiz.classList.remove('solta'); [...(e.dataTransfer.files || [])].forEach(anexarArquivo); });

      /* ----- teclado ----- */
      campo.addEventListener('input', () => { ajustar(); menuSel = 0; if (/^\/\S*$/.test(campo.value)) { atualizarMenu(); carregarSkills(); } else fechar(); });
      campo.addEventListener('blur', () => setTimeout(fechar, 120));
      campo.addEventListener('keydown', (e) => {
        if (menuAberto && menu.length) {
          if (e.key === 'ArrowDown') { e.preventDefault(); menuSel = (menuSel + 1) % menu.length; atualizarMenu(); return; }
          if (e.key === 'ArrowUp') { e.preventDefault(); menuSel = (menuSel - 1 + menu.length) % menu.length; atualizarMenu(); return; }
          if (e.key === 'Enter' || e.key === 'Tab') { if (!e.shiftKey) { e.preventDefault(); escolher(menuSel); return; } }
        }
        if (e.key === 'Escape' && menuAberto) { e.preventDefault(); fechar(); return; }
        if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); mandar(); return; }
        if (e.key === 'ArrowUp' && !campo.value) {
          const u = [...hist].reverse().find((m) => m.papel === 'u' && m.texto !== '/ajuda');
          if (u) { e.preventDefault(); campo.value = u.texto; ajustar(); campo.setSelectionRange(u.texto.length, u.texto.length); }
        }
      });
      const esc = (e) => { if (!vivo()) { document.removeEventListener('keydown', esc); return; } if (e.key === 'Escape' && rodando && !menuAberto) { e.preventDefault(); parar(); } };
      document.addEventListener('keydown', esc);
      btnEnviar.addEventListener('click', () => (rodando ? parar() : mandar()));

      /* ----- início ----- */
      faixaLogin();
      if (XG.chatInjetar) {
        const j = XG.chatInjetar; XG.chatInjetar = null;
        const card = { papel: 'a', cartao: { pedido: j.pedido, titulo: j.titulo, modelo: j.modelo, skill: j.skill, estilo: j.estilo, status: 'enviando…' } };
        hist.push({ papel: 'u', texto: j.texto || j.titulo || 'Pedido do Studio' }, card);
        const m = { papel: 'a', blocos: [], status: 'enviando…', pedido: j.pedido, _ini: Date.now() };
        hist.push(m); salvar();
      }
      pintar();
      // liga cada resposta em andamento ao cartão logo acima dela
      let cartaoAtual = null;
      hist.forEach((m) => { if (m.cartao) cartaoAtual = m; else if (m.papel === 'a' && cartaoAtual) m.card = cartaoAtual; });
      // cartões salvos: busca o status atual do pedido (pode ter mudado com a tela fechada)
      hist.filter((m) => m.cartao && m.cartao.pedido).forEach(async (m) => {
        try {
          const p = await XG.get('/api/pedidos/' + encodeURIComponent(m.cartao.pedido));
          Object.assign(m.cartao, { status: p.status || m.cartao.status, pasta: p.pasta || m.cartao.pasta, sessao: p.sessao || m.cartao.sessao });
          if (m._el && m._el.isConnected) m._el.replaceWith(elCartao(m));
          salvar();
        } catch (e) { /* pedido apagado */ }
      });
      hist.filter((m) => m.papel === 'a' && m.pedido).forEach((m) => { seguir(m); });
      if (XG.chatPre) { campo.value = XG.chatPre; XG.chatPre = null; ajustar(); if (/^\/\S*$/.test(campo.value)) { atualizarMenu(); carregarSkills(); } }
      if (XG.chatPre === null || XG.focarChat) { campo.focus(); XG.focarChat = false; }
      if (!XG.chatPre && !XG.focarChat) campo.focus();
      carregarSkills();
    },
  };
})();
