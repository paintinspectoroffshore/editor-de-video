/* Chat: conversa com o Claude Code (claude -p, sessão contínua guardada no navegador) */
(function () {
  'use strict';
  const { h } = XG;
  const K_SESSAO = 'xgo.chat.sessao', K_HIST = 'xgo.chat.hist';

  XG.telas.chat = {
    render(host) {
      host.appendChild(XG.titulo('Chat', 'Converse com o Claude Code do projeto. A conversa continua entre uma mensagem e outra.'));
      let hist = []; try { hist = JSON.parse(localStorage.getItem(K_HIST) || '[]'); } catch (e) { hist = []; }
      const conv = h('div', { class: 'chat-conv', 'aria-live': 'polite' });
      const campo = h('textarea', { class: 'chat-campo', rows: 2, placeholder: 'Escreva sua mensagem… (Enter envia, Shift+Enter quebra a linha)', 'aria-label': 'Mensagem' });
      const enviar = h('button', { class: 'btn-roxo', type: 'button' }, 'Enviar');
      const nova = h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: () => { if (confirm('Começar uma conversa nova? A atual some daqui.')) { hist = []; localStorage.removeItem(K_SESSAO); salvar(); pintar(); } } }, 'Nova conversa');
      host.append(h('div', { class: 'chat-wrap' }, h('div', { class: 'chat-topo' }, nova), conv, h('div', { class: 'chat-entrada' }, campo, enviar)));

      const salvar = () => { try { localStorage.setItem(K_HIST, JSON.stringify(hist.slice(-40))); } catch (e) { /* cheio */ } };
      function bolha(m) {
        return h('div', { class: 'bolha ' + (m.papel === 'u' ? 'eu' : 'ia') }, h('div', { class: 'bolha-txt' }, m.texto || (m.pedido ? 'Pensando…' : '')),
          m.papel === 'a' && m.status ? XG.badge(m.status) : null);
      }
      function pintar() {
        XG.limpar(conv);
        if (!hist.length) conv.appendChild(XG.vazio('Sem mensagens. Pergunte algo ou use uma skill com /nome.'));
        hist.forEach((m) => conv.appendChild(bolha(m)));
        conv.scrollTop = conv.scrollHeight;
      }
      function seguir(m) {
        const FIM = /conclu|pronto|erro|falh|parad|cancel|finaliz|feito|encerr|aguard|interromp/i;
        (async function ciclo() {
          if (!host.isConnected) return;
          try {
            const p = await XG.get('/api/pedidos/' + encodeURIComponent(m.pedido));
            m.status = p.status; m.texto = XG.logTexto(p.log) || m.texto; salvar(); pintar();
            if (FIM.test(p.status || '')) { m.pedido = null; salvar(); pintar(); return; }
          } catch (e) { m.texto = e.message; m.pedido = null; salvar(); pintar(); return; }
          setTimeout(ciclo, 2000);
        })();
      }
      async function mandar() {
        const t = campo.value.trim(); if (!t) return;
        campo.value = ''; enviar.disabled = true;
        hist.push({ papel: 'u', texto: t });
        const m = { papel: 'a', texto: '', status: 'enviando…' }; hist.push(m); pintar();
        try {
          const r = await XG.post('/api/chat', { mensagem: t, sessao: localStorage.getItem(K_SESSAO) || undefined });
          if (r.sessao) localStorage.setItem(K_SESSAO, r.sessao);
          m.pedido = XG.idPedido(r); salvar(); seguir(m);
        } catch (e) { m.texto = e.message; m.status = 'erro'; }
        salvar(); pintar(); enviar.disabled = false; campo.focus();
      }
      enviar.addEventListener('click', mandar);
      campo.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); mandar(); } });
      pintar();
      hist.filter((m) => m.papel === 'a' && m.pedido).forEach(seguir); // retoma pedidos em andamento
      if (XG.chatPre) { campo.value = XG.chatPre; XG.chatPre = null; }
      if (XG.chatPre === null || XG.focarChat) { campo.focus(); XG.focarChat = false; }
    },
  };
})();
