/* Configurações: perfil (somente leitura), motor e modelo padrão, abrir navegador ao iniciar */
(function () {
  'use strict';
  const { h } = XG;

  XG.telas.config = {
    async render(host) {
      host.appendChild(XG.titulo('Configurações', 'Perfil da marca e padrões do estúdio.'));
      const corpo = h('div'); host.appendChild(corpo); corpo.appendChild(XG.vazio('Carregando…'));
      let est = null, cfg;
      try { cfg = await XG.get('/api/config'); } catch (e) { XG.limpar(corpo); corpo.appendChild(XG.erro(e)); return; }
      try { est = await XG.estado(); } catch (e) { /* perfil fica vazio */ }
      XG.limpar(corpo);

      const m = (est && est.marca) || {};
      const linha = (r, v) => h('div', { class: 'perfil-linha' }, h('span', null, r), h('strong', null, v || '—'));
      corpo.appendChild(h('section', { class: 'cartao-flat' }, h('h2', null, 'Perfil (somente leitura)'),
        linha('Marca', m.nome), linha('Perfil', m.perfil), linha('Dono', m.dono), linha('Loja', m.loja)));

      const motor = h('select', { 'aria-label': 'Motor padrão' }, h('option', { value: 'fundo' }, 'Claude Code · em segundo plano'), h('option', { value: 'janela' }, 'Claude Code · abrir janela'), h('option', { value: 'fila' }, 'Fila do MCP'));
      const modelo = h('select', { 'aria-label': 'Modelo padrão' }, h('option', { value: 'padrao' }, 'Padrão'), h('option', { value: 'sonnet' }, 'Sonnet'), h('option', { value: 'opus' }, 'Opus'), h('option', { value: 'haiku' }, 'Haiku'));
      const nav = h('input', { type: 'checkbox', role: 'switch' });
      motor.value = cfg.motor || 'fundo'; modelo.value = cfg.modelo || 'padrao'; nav.checked = !!cfg.abrir_navegador;
      const salvar = h('button', { class: 'btn-roxo', type: 'button', onclick: async () => {
        try {
          const novo = Object.assign({}, cfg, { motor: motor.value, modelo: modelo.value, abrir_navegador: nav.checked });
          await XG.post('/api/config', novo); XG.cfg = novo; cfg = novo;
          XG.toast('Configurações salvas.', 'ok');
        } catch (e) { XG.toast(e.message, 'erro', 8000); }
      } }, 'Salvar');
      corpo.appendChild(h('section', { class: 'cartao-flat' }, h('h2', null, 'Padrões'),
        h('label', { class: 'campo largo' }, h('span', null, 'Motor padrão'), motor),
        h('label', { class: 'campo largo' }, h('span', null, 'Modelo padrão'), modelo),
        h('label', { class: 'chave linha' }, nav, h('span', { class: 'trilho' }), 'Abrir o navegador ao iniciar o Studio'),
        cfg.porta ? h('p', { class: 'nota' }, 'Porta do servidor: ' + cfg.porta + ' (muda só no arquivo de configuração e exige reiniciar).') : null,
        salvar));
    },
  };
})();
