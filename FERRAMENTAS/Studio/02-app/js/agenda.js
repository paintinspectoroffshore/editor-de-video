/* Agenda: fila do Hermes (somente leitura) */
(function () {
  'use strict';
  const { h } = XG;

  XG.telas.agenda = {
    render(host) {
      host.appendChild(XG.titulo('Agenda', 'Posts prontos esperando o seu ok no app do Hermes, e o que já está agendado.'));
      const saida = h('pre', { class: 'log grande', hidden: true });
      const btn = h('button', { class: 'btn-roxo', type: 'button', onclick: async () => {
        btn.disabled = true; btn.textContent = 'Consultando…'; saida.hidden = false; saida.textContent = 'Consultando a fila…';
        try {
          const r = await XG.post('/api/agenda');
          const t = r.saida != null ? r.saida : r.texto != null ? r.texto : r.log != null ? XG.logTexto(r.log) : JSON.stringify(r, null, 2);
          saida.textContent = String(t).trim() || '(a fila está vazia)';
        } catch (e) { saida.textContent = e.message; }
        btn.disabled = false; btn.textContent = 'Ver fila do Hermes';
      } }, 'Ver fila do Hermes');
      host.appendChild(h('section', { class: 'cartao-flat' }, h('p', null, 'A consulta só lê a fila (enviar.py status). Nada é publicado: a publicação só acontece quando você aprova no app do Hermes.'), btn, saida));
    },
  };
})();
