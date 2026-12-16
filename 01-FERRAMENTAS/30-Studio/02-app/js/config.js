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
      const vals = {}; ['carta_cor', 'carta_cor2', 'carta_cc', 'carta_banner1', 'carta_banner2'].forEach((k) => { vals[k] = cfg[k] || 'padrao'; });

      const hexDe = (v) => (XG.CORES[v] ? XG.CORES[v][0] : /^#/.test(v) ? v : '#b0136b');
      function seletorCor(chaveCor, rot) {
        const box = h('div', { class: 'cfg-cores', role: 'radiogroup', 'aria-label': rot });
        const pintar = () => {
          XG.limpar(box);
          const ehPadrao = vals[chaveCor] === 'padrao';
          box.appendChild(h('button', { type: 'button', role: 'radio', 'aria-checked': ehPadrao ? 'true' : 'false', class: 'cfg-padrao' + (ehPadrao ? ' ativa' : ''), title: 'Cor original do tema', onclick: () => { vals[chaveCor] = 'padrao'; pintar(); previa(); } }, 'Original'));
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
      const cores = seletorCor('carta_cor', 'Cor principal (botões e marcações)');
      // amostra de cada tema: fundo, cartão e cor principal (mesmos valores de temas.css)
      const AMOSTRA = { cinema: ['#0c0d11', '#1d2028', '#e0304a'], grafite: ['#161b22', '#28313c', '#ffcb45'], noite: ['#0b1226', '#1a2546', '#4f7dff'], preto: ['#000000', '#15171a', '#4fe0b0'], claro: ['#eceff4', '#fbfcfe', '#c81f3b'], sistema: ['linear-gradient(100deg, #0c0d11 50%, #eceff4 50%)', '#5b6270', '#e0304a'] };
      const tema = { value: XG.TEMAS[cfg.carta_tema] ? cfg.carta_tema : 'cinema' };
      const temas = h('div', { class: 'cfg-temas', role: 'group', 'aria-label': 'Tema' }, Object.entries(XG.TEMAS).map(([id, nome]) => {
        const [fundo, cartao, cor] = AMOSTRA[id];
        return h('button', { type: 'button', 'data-tema-id': id, 'aria-pressed': String(tema.value === id), onclick: () => { tema.value = id; temas.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.temaId === id))); previa(); } },
          h('span', { class: 'cfg-amostra', style: { background: fundo }, 'aria-hidden': 'true' }, h('i', { style: { background: cartao } }), h('i', { style: { background: cor } })), h('span', null, nome));
      }));
      const dens = sel('Densidade', [['normal', 'Confortável'], ['compacta', 'Compacta (cabe mais na tela)']], cfg.densidade || 'normal');
      const inicial = sel('Tela inicial', [['home', 'Visão geral'], ['studio/atlas', 'Temas de vídeo'], ['studio/piloto', 'Piloto'], ['chat', 'Conversa'], ['reels', 'Reels'], ['inbox', 'Caixa de entrada'], ['agenda', 'Agenda']], cfg.aba_inicial || 'home');
      const orbe = sel('Uso dos assistentes', [['orbe', 'Números'], ['barra', 'Barras']], localStorage.getItem('xgo.uso.modo') || cfg.orbe_estilo || 'orbe');
      const auto = chave('Vídeos tocam sozinhos na galeria', cfg.autoplay !== false, 'Desligue para economizar internet e memória.');
      const valid = chave('Galeria só com estilos validados', cfg.so_validados !== false, 'Mostra só estilo com vídeo real ou validado (Opuscar: guia, pôster, motor e reserva conferidos).');
      dens.addEventListener('change', previa);
      function previa() { XG.aplicarCfg({ ...cfg, ...vals, carta_tema: tema.value, densidade: dens.value }); }

      // --- Produção
      const publicador = sel('Agenda publica por', [['instagram', 'Direto no Instagram (recomendado)'], ['ambos', 'Instagram direto e Hermes'], ['hermes', 'Só Hermes']], cfg.publicador || 'instagram');
      const modoPadrao = sel('Como publicar o Reel', [['normal', 'Reel normal'], ['teste', 'Reel de teste (só não seguidores)'], ['sem_feed', 'Só na aba Reels']], cfg.modo_padrao || 'normal');
      const ligarWin = chave('Iniciar o Studio junto com o Windows (a agenda publica sem abrir o painel)', cfg.ligar_windows);
      const M = [['marca_nome', 'Nome do painel', 'X-GO Studio'], ['marca_dono', 'Seu nome', 'quem assina os vídeos'], ['marca_perfil', 'Perfil do Instagram', '@seuperfil'], ['marca_loja', 'Loja ou site', 'https://'], ['marca_cta', 'Frase final dos vídeos', 'Me segue para ver mais']].map(([k, rot, dica]) => { const i = h('input', { type: 'text', value: cfg[k] || '', placeholder: dica, maxlength: 200 }); i.value = cfg[k] || ''; return [k, rot, i]; });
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
          ...vals, carta_tema: tema.value, densidade: dens.value, aba_inicial: inicial.value, autoplay: auto.c.checked, so_validados: valid.c.checked, orbe_estilo: orbe.value,
          motor: motor.value, publicador: publicador.value, modo_padrao: modoPadrao.value, ligar_windows: ligarWin.c.checked, ...Object.fromEntries(M.map(([k, , i]) => [k, i.value.trim()])), modelo: modelo.value, formato_padrao: formato.value, duracao_padrao: +dur.value, aprimorar_padrao: aprim.c.checked, confirmar_envio: conf.c.checked,
          som_fim: som.c.checked, aviso_fim: aviso.c.checked, abrir_navegador: nav.c.checked, aquecer_claude: quente.c.checked,
        });
        try {
          await XG.post('/api/config', novo); XG.cfg = cfg = novo; XG.aplicarCfg(novo);
          localStorage.setItem('xgo.uso.modo', orbe.value);
          XG.toast('Configurações salvas.', 'ok');
        } catch (e) { XG.toast(e.message, 'erro', 8000); }
      } }, 'Salvar');

      corpo.append(h('div', { class: 'cfg-cards' },
        h('section', { class: 'cartao-flat' }, h('h2', null, 'Aparência'), h('div', { class: 'campo largo' }, h('span', null, 'Tema'), temas), h('div', { class: 'campo largo' }, h('span', null, 'Cor principal'), cores),
          h('div', { class: 'campo largo' }, h('span', null, 'Cor secundária (selos e gráficos)'), seletorCor('carta_cor2', 'Cor secundária')),
          h('div', { class: 'campo largo' }, h('span', null, 'Botão Claude Code (barra do topo)'), seletorCor('carta_cc', 'Cor do botão Claude Code')),
          h('div', { class: 'campo largo' }, h('span', null, 'Quadro de configuração da Visão geral: fundo e borda'), seletorCor('carta_banner1', 'Faixa cor 1'), seletorCor('carta_banner2', 'Faixa cor 2')),
          campo('Densidade', dens),
          h('div', { class: 'cfg-volta' }, h('button', { type: 'button', class: 'btn-fantasma', onclick: () => { localStorage.setItem('xgo.layout', 'anterior'); location.href = 'anterior/index.html#config'; } }, 'Usar o layout anterior'), h('small', { class: 'cfg-dica' }, 'O painel antigo está guardado inteiro. Para voltar a este, clique em “Layout novo” no topo dele.'))),
        h('section', { class: 'cartao-flat' }, h('h2', null, 'Painel'), campo('Tela inicial ao abrir', inicial), campo('Uso dos assistentes', orbe), auto.el, valid.el),
        h('section', { class: 'cartao-flat' }, h('h2', null, 'Produção'), campo('Motor padrão', motor, 'Como o pedido chega ao Claude Code.'), campo('Agenda publica por', publicador, 'O Hermes é opcional.'), campo('Modo padrão do Reel', modoPadrao), campo('Modelo padrão', modelo),
          campo('Formato padrão', formato), h('div', { class: 'campo largo' }, h('span', null, 'Duração padrão dos vídeos'), h('div', { class: 'cfg-linha' }, dur, durTxt)), aprim.el, conf.el),
        h('section', { class: 'cartao-flat' }, h('h2', null, 'Avisos'), som.el, aviso.el, h('div', { class: 'cfg-linha' }, permitir, testar)),
        h('section', { class: 'cartao-flat' }, h('h2', null, 'Sistema'), nav.el, ligarWin.el, quente.el,
          cfg.porta ? h('p', { class: 'nota' }, 'Porta do servidor: ' + cfg.porta + ' · roda sem janela (log em 08-dados/logs/servidor.log).') : null, desligar),
        h('section', { class: 'cartao-flat' }, h('h2', null, 'Sua marca'), h('p', { class: 'cfg-dica' }, 'Entra em todo pedido: roteiro, legenda e frase final saem com o seu nome.'), M.map(([, rot, i]) => campo(rot, i)))),
        h('div', { class: 'cfg-barra' }, salvar));
      const sis = h('div', { class: 'cfg-sis' }); corpo.appendChild(sis); XG.painelSistema(sis, { titulo: 'Estado do sistema' });
    },
  };
})();
