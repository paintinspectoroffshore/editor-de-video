/* Configurações: aparência (cor, fundo, densidade), produção (motor, modelo, formato, duração), avisos e sistema.
   Tudo aplica na hora (prévia ao vivo) e só grava ao clicar em Salvar. */
(function () {
  'use strict';
  const { h } = XG;

  const sel = (rot, opcoes, valor) => {
    const s = h('select', { 'aria-label': rot });
    opcoes.forEach(([v, t]) => s.appendChild(h('option', { value: v }, t)));
    s.value = valor;
    return s;
  };
  const chave = (txt, valor, dica) => {
    const c = h('input', { type: 'checkbox', role: 'switch' }); c.checked = !!valor;
    return { el: h('label', { class: 'chave linha' }, c, h('span', { class: 'trilho' }), h('span', null, txt, dica ? h('small', { class: 'cfg-dica' }, dica) : null)), c };
  };
  const campo = (rot, el, dica) => h('label', { class: 'campo largo' }, h('span', null, rot), el, dica ? h('small', { class: 'cfg-dica' }, dica) : null);

  XG.telas.config = {
    async render(host) {
      host.appendChild(XG.titulo('Configurações', 'Deixe o Studio com a sua cara. As mudanças aparecem na hora; clique em Salvar para manter.'));
      const corpo = h('div', { class: 'cfg-grade' }); host.appendChild(corpo); corpo.appendChild(XG.vazio('Carregando…'));
      let est = null, cfg;
      try { cfg = await XG.get('/api/config'); } catch (e) { XG.limpar(corpo); corpo.appendChild(XG.erro(e)); return; }
      try { est = await XG.estado(); } catch (e) { /* perfil fica vazio */ }
      XG.limpar(corpo);

      // --- Aparência
      // seletor de cor: bolinhas prontas + "qualquer cor" (conta-gotas)
      const vals = { cor: cfg.cor || 'ciano', cor2: cfg.cor2 || 'azul', cor_cc: cfg.cor_cc || 'ambar', banner1: cfg.banner1 || '#0e3a4a', banner2: cfg.banner2 || '#102a5c' };
      const hexDe = (v) => (XG.CORES[v] ? XG.CORES[v][0] : v);
      function seletorCor(chaveCor, rot) {
        const box = h('div', { class: 'cfg-cores', role: 'radiogroup', 'aria-label': rot });
        const pintar = () => {
          XG.limpar(box);
          Object.entries(XG.CORES).forEach(([k, v]) => box.appendChild(h('button', { type: 'button', role: 'radio', 'aria-checked': k === vals[chaveCor] ? 'true' : 'false', 'aria-label': k, title: k,
            class: 'cfg-cor' + (k === vals[chaveCor] ? ' ativa' : ''), style: { background: v[0] }, onclick: () => { vals[chaveCor] = k; pintar(); previa(); } })));
          const livre = h('input', { type: 'color', class: 'cfg-cor-livre', title: 'Qualquer cor', 'aria-label': rot + ': qualquer cor', value: hexDe(vals[chaveCor]) });
          livre.oninput = () => { vals[chaveCor] = livre.value; previa(); };
          livre.onchange = pintar;
          box.appendChild(livre);
        };
        pintar();
        return box;
      }
      const cores = seletorCor('cor', 'Cor principal (botões, abas, esferas)');
      const tema = sel('Tema', [['escuro', 'Escuro (padrão)'], ['ios', 'Liquid Glass claro (iPhone)'], ['vidro', 'Vidro líquido escuro'], ['claro', 'Claro'], ['preto', 'Preto total'], ['grafite', 'Grafite']], cfg.tema || 'escuro');
      const dens = sel('Densidade', [['normal', 'Confortável'], ['compacta', 'Compacta (cabe mais na tela)']], cfg.densidade || 'normal');
      const inicial = sel('Tela inicial', [['home', 'Visão geral'], ['studio/atlas', 'Studio › Atlas 3D'], ['studio/piloto', 'Studio › Piloto'], ['chat', 'Conversa'], ['reels', 'Reels'], ['inbox', 'Caixa de entrada'], ['agenda', 'Agenda']], cfg.aba_inicial || 'home');
      const orbe = sel('Uso dos assistentes', [['orbe', 'Esferas'], ['barra', 'Barras']], localStorage.getItem('xgo.uso.modo') || cfg.orbe_estilo || 'orbe');
      const auto = chave('Vídeos tocam sozinhos na galeria', cfg.autoplay !== false, 'Desligue para economizar internet e memória.');
      const valid = chave('Galeria só com estilos validados', cfg.so_validados !== false, 'Mostra só estilo com vídeo real ou validado (Opuscar: guia, pôster, motor e reserva conferidos).');
      [tema, dens].forEach((s) => s.addEventListener('change', previa));
      function previa() { XG.aplicarCfg({ ...cfg, ...vals, tema: tema.value, densidade: dens.value }); }

      // --- Produção
      const publicador = sel('Agenda publica por', [['ambos', 'Hermes e Instagram direto (as duas abas)'], ['hermes', 'Só Hermes'], ['instagram', 'Só Instagram direto (API oficial)']], cfg.publicador || 'ambos');
      const motor = sel('Motor padrão', [['fundo', 'Claude Code · em segundo plano'], ['janela', 'Claude Code · abrir janela'], ['fila', 'Fila do MCP (uma sessão pega)'], ['codex', 'Codex (janela)']], cfg.motor || 'fundo');
      const modelo = sel('Modelo padrão', [['padrao', 'Padrão do Claude Code'], ['sonnet', 'Sonnet (rápido e bom)'], ['opus', 'Opus (máxima qualidade)'], ['haiku', 'Haiku (barato)']], cfg.modelo || 'sonnet');
      const formato = sel('Formato padrão', [['9:16', 'Vertical 9:16 (Reels)'], ['4:5', 'Carrossel 4:5'], ['16:9', 'Horizontal 16:9 (YouTube)']], cfg.formato_padrao || '9:16');
      const dur = h('input', { type: 'range', min: 5, max: 90, value: cfg.duracao_padrao || 45, 'aria-label': 'Duração padrão' });
      const durTxt = h('strong', { class: 'cfg-dur' }, dur.value + ' s'); dur.oninput = () => { durTxt.textContent = dur.value + ' s'; };
      const aprim = chave('Aprimorar o pedido antes de produzir', cfg.aprimorar_padrao, 'O Claude melhora ideia, roteiro e ritmo antes de executar.');
      const conf = chave('Confirmar antes de enviar ao Claude', cfg.confirmar_envio, 'Evita envio sem querer.');

      // --- Avisos
      const som = chave('Tocar um som quando um pedido terminar', cfg.som_fim !== false);
      const aviso = chave('Notificação do Windows quando terminar', cfg.aviso_fim !== false);
      const permitir = h('button', { type: 'button', class: 'btn-mini', onclick: async () => {
        if (!('Notification' in window)) { XG.toast('Este navegador não tem notificações.', 'erro'); return; }
        const r = await Notification.requestPermission(); XG.toast(r === 'granted' ? 'Notificações liberadas.' : 'Notificações bloqueadas no navegador.', r === 'granted' ? 'ok' : 'erro');
      } }, 'Liberar notificações');
      const testar = h('button', { type: 'button', class: 'btn-mini', onclick: () => XG.avisarFim({ status: 'teste', titulo: 'Aviso de teste' }) }, 'Testar aviso');

      // --- Sistema
      const nav = chave('Abrir o navegador ao iniciar o Studio', cfg.abrir_navegador);
      const quente = chave('Deixar o Claude aquecido (pedido começa uns segundos antes)', !!cfg.aquecer_claude, 'Desligado = Studio leve: não fica um processo do Claude gastando memória e CPU o tempo todo. Vale ao religar o Studio.');
      const desligar = h('button', { type: 'button', class: 'btn-mini perigo', onclick: async () => {
        if (!confirm('Desligar o Studio agora? Para abrir de novo, use INICIAR.cmd.')) return;
        try { await XG.post('/api/desligar'); document.body.innerHTML = '<p style="padding:40px;font-family:sans-serif;color:#ccc">Studio desligado. Abra de novo pelo INICIAR.cmd.</p>'; } catch (e) { XG.toast(e.message, 'erro'); }
      } }, XG.ico('stop', 12), ' Desligar o Studio');

      const salvar = h('button', { class: 'btn-roxo cfg-salvar', type: 'button', onclick: async () => {
        const novo = Object.assign({}, cfg, {
          ...vals, tema: tema.value, densidade: dens.value, aba_inicial: inicial.value, autoplay: auto.c.checked, so_validados: valid.c.checked, orbe_estilo: orbe.value,
          motor: motor.value, publicador: publicador.value, modelo: modelo.value, formato_padrao: formato.value, duracao_padrao: +dur.value, aprimorar_padrao: aprim.c.checked, confirmar_envio: conf.c.checked,
          som_fim: som.c.checked, aviso_fim: aviso.c.checked, abrir_navegador: nav.c.checked, aquecer_claude: quente.c.checked,
        });
        try {
          await XG.post('/api/config', novo); XG.cfg = cfg = novo; XG.aplicarCfg(novo);
          localStorage.setItem('xgo.uso.modo', orbe.value);
          XG.toast('Configurações salvas.', 'ok');
        } catch (e) { XG.toast(e.message, 'erro', 8000); }
      } }, 'Salvar');

      const m = (est && est.marca) || {};
      const linha = (r, v) => h('div', { class: 'perfil-linha' }, h('span', null, r), h('strong', null, v || '—'));
      corpo.append(h('div', { class: 'cfg-cards' },
        h('section', { class: 'cartao-flat' }, h('h2', null, '🎨 Aparência'), h('div', { class: 'campo largo' }, h('span', null, 'Cor principal'), cores),
          h('div', { class: 'campo largo' }, h('span', null, 'Cor secundária (degradês, selos)'), seletorCor('cor2', 'Cor secundária')),
          h('div', { class: 'campo largo' }, h('span', null, 'Botão Claude Code (menu lateral)'), seletorCor('cor_cc', 'Cor do botão Claude Code')),
          h('div', { class: 'campo largo' }, h('span', null, 'Faixa de boas-vindas: cor 1 e cor 2'), seletorCor('banner1', 'Faixa cor 1'), seletorCor('banner2', 'Faixa cor 2')),
          campo('Tema', tema), campo('Densidade', dens)),
        h('section', { class: 'cartao-flat' }, h('h2', null, '🖥️ Painel'), campo('Tela inicial ao abrir', inicial), campo('Uso dos assistentes', orbe), auto.el, valid.el),
        h('section', { class: 'cartao-flat' }, h('h2', null, '🎬 Produção'), campo('Motor padrão', motor, 'Como o pedido chega ao Claude Code.'), campo('Agenda publica por', publicador, 'Hermes (app do Hermes) e/ou a agenda do Studio pela API oficial do Instagram.'), campo('Modelo padrão', modelo),
          campo('Formato padrão', formato), h('div', { class: 'campo largo' }, h('span', null, 'Duração padrão dos vídeos'), h('div', { class: 'cfg-linha' }, dur, durTxt)), aprim.el, conf.el),
        h('section', { class: 'cartao-flat' }, h('h2', null, '🔔 Avisos'), som.el, aviso.el, h('div', { class: 'cfg-linha' }, permitir, testar)),
        h('section', { class: 'cartao-flat' }, h('h2', null, '⚙️ Sistema'), nav.el, quente.el,
          cfg.porta ? h('p', { class: 'nota' }, 'Porta do servidor: ' + cfg.porta + ' · roda sem janela (log em 08-dados/logs/servidor.log).') : null, desligar),
        h('section', { class: 'cartao-flat' }, h('h2', null, '👤 Perfil (somente leitura)'), linha('Marca', m.nome), linha('Perfil', m.perfil), linha('Dono', m.dono), linha('Loja', m.loja))),
        h('div', { class: 'cfg-barra' }, salvar));
      const sis = h('div', { class: 'cfg-sis' }); corpo.appendChild(sis); XG.painelSistema(sis, { titulo: '📊 Estado do sistema' });
    },
  };
})();
