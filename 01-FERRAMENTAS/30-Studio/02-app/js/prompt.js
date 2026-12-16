/* Caixa de prompt compartilhada (Studio, Reels, Carrosséis): lacunas [EM COLCHETES], Tab, anexos, motor, modelo, envio */
(function () {
  'use strict';
  const { h } = XG;
  const RE = /\[[^\]\n]*\]/g;
  const PH = 'Descreva a ideia. Arraste um logo, uma imagem, um vídeo ou um link.';
  const PH_REF = 'Diga o seu tema: o que entra no lugar do exemplo (o estúdio pergunta o que faltar)';

  // op: {aba, placeholder, texto, duracao(bool), compacta(bool), titulo, onChange, aoEnviar}
  XG.caixaPrompt = function (op) {
    op = op || {};
    const c = XG.cfg || {};
    const st = { ref: null, modoRef: false, anexos: [], duracao: (XG.cfg && +XG.cfg.duracao_padrao) || 15, aprimorar: !!(XG.cfg && XG.cfg.aprimorar_padrao), motor: c.motor || 'fundo', modelo: c.modelo || 'padrao' };

    const fundo = h('div', { class: 'ed-fundo', 'aria-hidden': 'true' });
    const ta = h('textarea', { class: 'ed-texto', rows: 3, spellcheck: 'false', 'aria-label': 'Pedido', placeholder: op.placeholder || PH });
    const ed = h('div', { class: 'ed' }, fundo, ta);
    const chipHost = h('div', { class: 'chip-host' });
    const anexosHost = h('div', { class: 'anexos' });
    const aviso = h('div', { class: 'lacunas', hidden: true });
    const linkPerg = h('button', { class: 'link', type: 'button', hidden: true }, 'Prefiro só dizer o tema: o estúdio pergunta e preenche');
    const prog = h('div', { class: 'progresso', hidden: true });

    /* --- realce das lacunas --- */
    function pintar() {
      const t = ta.value;
      XG.limpar(fundo);
      let ult = 0, m, n = 0;
      RE.lastIndex = 0;
      while ((m = RE.exec(t))) {
        fundo.appendChild(document.createTextNode(t.slice(ult, m.index)));
        fundo.appendChild(h('mark', null, m[0]));
        ult = m.index + m[0].length; n++;
      }
      fundo.appendChild(document.createTextNode(t.slice(ult) + '\n'));
      ta.style.height = 'auto';
      const alt = Math.min(Math.max(ta.scrollHeight, op.compacta ? 70 : 110), op.compacta ? 220 : 340) + 'px';
      ta.style.height = alt; ed.style.height = alt;
      fundo.scrollTop = ta.scrollTop;
      aviso.hidden = n === 0;
      aviso.textContent = 'Faltam ' + n + ' lacuna' + (n === 1 ? '' : 's') + ' entre colchetes · Tab pula para a próxima · o que ficar sem preencher, o estúdio pergunta';
      btnEnviar.disabled = !t.trim();
      if (op.onChange) op.onChange(api);
    }
    ta.addEventListener('input', pintar);
    ta.addEventListener('scroll', () => { fundo.scrollTop = ta.scrollTop; });
    ta.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || e.shiftKey) return;
      const t = ta.value, achados = [];
      let m; RE.lastIndex = 0;
      while ((m = RE.exec(t))) achados.push([m.index, m.index + m[0].length]);
      if (!achados.length) return; // sem lacuna: Tab normal
      e.preventDefault();
      const prox = achados.find((a) => a[0] > ta.selectionStart) || achados[0];
      ta.setSelectionRange(prox[0], prox[1]);
    });

    /* --- chip da referência --- */
    function pintarChip() {
      XG.limpar(chipHost);
      ta.placeholder = st.modoRef ? PH_REF : (op.placeholder || PH);
      linkPerg.hidden = !(st.ref && st.ref.prompts && st.ref.prompts.perguntas);
      if (!st.ref) return;
      const r = st.ref;
      const sub = ['Referência ' + (r.selo || ''), r.familia].filter(Boolean).join(' · ');
      const mini = r.poster
        ? h('img', { src: XG.midia(r.poster), alt: '', loading: 'lazy' })
        : h('span', { class: 'mini-sigla' }, (r.nome || '?').slice(0, 2));
      chipHost.appendChild(h('div', { class: 'chip-ref' }, mini,
        h('div', { class: 'chip-txt' }, h('strong', null, r.nome), h('small', null, sub.trim())),
        h('button', { class: 'chip-x', type: 'button', 'aria-label': 'Remover referência', onclick: () => api.definirRef(null) }, XG.ico('x', 12))));
    }

    /* --- anexos --- */
    const arq = h('input', { type: 'file', multiple: true, hidden: true });
    function pintarAnexos() {
      XG.limpar(anexosHost);
      st.anexos.forEach((nome) => anexosHost.appendChild(h('span', { class: 'chip-anexo' }, XG.ico('clip', 12), nome,
        h('button', { type: 'button', 'aria-label': 'Remover anexo ' + nome, onclick: () => {
          st.anexos = st.anexos.filter((x) => x !== nome);
          ta.value = ta.value.replace('\nAnexo: ' + nome, '').replace('Anexo: ' + nome, '');
          pintarAnexos(); pintar();
        } }, XG.ico('x', 10)))));
    }
    async function anexar(files) {
      for (const f of Array.from(files)) {
        if (st.anexos.includes(f.name)) continue;
        st.anexos.push(f.name); pintarAnexos();
        try {
          const r = await XG.enviarArquivo(f);
          ta.value += (ta.value && !/\n$/.test(ta.value) ? '\n' : '') + 'Anexo: ' + r.caminho;
          XG.toast('Anexo salvo em ' + r.caminho);
        } catch (e) {
          st.anexos = st.anexos.filter((x) => x !== f.name); pintarAnexos();
          XG.toast('Não salvei ' + f.name + ': ' + e.message, 'erro', 7000);
        }
        pintar();
      }
    }
    arq.addEventListener('change', () => { anexar(arq.files); arq.value = ''; });
    ed.addEventListener('dragover', (e) => { e.preventDefault(); ed.classList.add('arrasto'); });
    ed.addEventListener('dragleave', () => ed.classList.remove('arrasto'));
    ed.addEventListener('drop', (e) => {
      ed.classList.remove('arrasto');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); anexar(e.dataTransfer.files); }
    });

    /* --- rodapé --- */
    const dTxt = h('span', { class: 'dur-txt' }, st.duracao + 's');
    const dur = h('input', { type: 'range', min: 5, max: 90, value: st.duracao, 'aria-label': 'Duração em segundos', oninput: () => { st.duracao = +dur.value; dTxt.textContent = dur.value + 's'; } });
    const aprim = h('input', { type: 'checkbox', role: 'switch', 'aria-label': 'Aprimorar', onchange: () => { st.aprimorar = aprim.checked; } });
    const selMotor = h('select', { 'aria-label': 'Motor', onchange: () => { st.motor = selMotor.value; } },
      h('option', { value: 'fundo' }, 'Claude Code · em segundo plano'),
      h('option', { value: 'janela' }, 'Claude Code · abrir janela'),
      h('option', { value: 'fila' }, 'Fila do MCP'));
    selMotor.value = st.motor;
    const selModelo = h('select', { 'aria-label': 'Modelo', onchange: () => { st.modelo = selModelo.value; } },
      h('option', { value: 'padrao' }, 'Modelo padrão'), h('option', { value: 'sonnet' }, 'Sonnet'),
      h('option', { value: 'opus' }, 'Opus'), h('option', { value: 'haiku' }, 'Haiku'));
    selModelo.value = st.modelo;
    const btnCopiar = h('button', { class: 'btn-fantasma', type: 'button', onclick: async () => { await XG.copiar(montar()); XG.toast('Prompt copiado.'); } }, XG.ico('copy', 14), ' Copiar');
    const btnEnviar = h('button', { class: 'btn-roxo', type: 'button', disabled: true, onclick: enviar }, 'Enviar ao estúdio');

    const rodape = h('div', { class: 'ed-rodape' },
      h('button', { class: 'btn-icone', type: 'button', 'aria-label': 'Anexar arquivo', title: 'Anexar arquivo', onclick: () => arq.click() }, XG.ico('plus', 16)),
      op.duracao === false ? null : h('label', { class: 'dur' }, 'Duração', dur, dTxt),
      h('label', { class: 'chave' }, aprim, h('span', { class: 'trilho' }), 'Aprimorar'),
      h('span', { class: 'dica', tabindex: 0, 'data-dica': 'Aprimorar: o Claude melhora o seu pedido antes de produzir. Duração: tempo-alvo do vídeo, vai junto no prompt.' }, XG.ico('info', 14)),
      h('span', { class: 'esp' }),
      h('span', { class: 'sel-pilula' }, h('i', { class: 'ponto-ok' }), selMotor),
      h('span', { class: 'sel-pilula' }, selModelo),
      btnCopiar, btnEnviar);

    // Monta o texto final: prompt + extras (nada disso aparece na caixa).
    function montar() {
      let t = ta.value.trim();
      if (st.ref && !t.includes(st.ref.nome)) t += '\n\nEstilo de referência: ' + st.ref.nome + ' (id ' + st.ref.id + ').';
      if (op.duracao !== false) t += '\n\nDuração alvo: ' + st.duracao + ' s.';
      if (st.aprimorar) t += '\n\nAntes de produzir, melhore este pedido (ideia, roteiro, ritmo e clareza) e só então execute.';
      return t;
    }
    async function enviar() {
      const texto = ta.value.trim();
      if (!texto) return;
      if (XG.cfg && XG.cfg.confirmar_envio && !confirm('Enviar este pedido ao Claude Code?')) return;
      btnEnviar.disabled = true; btnEnviar.textContent = 'Enviando…';
      try {
        const corpo = {
          aba: op.aba || 'motion', prompt: montar(), motor: st.motor, modelo: st.modelo,
          titulo: (op.titulo && op.titulo()) || texto.replace(/\s+/g, ' ').slice(0, 60),
        };
        if (st.ref) corpo.estilo_id = st.ref.id;
        const r = await XG.post('/api/enviar', corpo);
        ta.value = ''; ta.dispatchEvent(new Event('input', { bubbles: true }));  // enviou: o campo volta vazio
        const id = XG.idPedido(r);
        const pd = (r && r.pedido) || r || {};
        if (id != null && st.motor === 'fundo' && XG.abrirConversa) {
          XG.toast('Pedido enviado. Abrindo a Conversa para você acompanhar ao vivo.', 'ok', 4000);
          if (op.aoEnviar) op.aoEnviar(r);
          btnEnviar.textContent = 'Enviar ao estúdio'; btnEnviar.disabled = false;
          XG.abrirConversa(id, { titulo: corpo.titulo, texto: texto, modelo: pd.modelo || st.modelo, skill: pd.skill || (st.ref && st.ref.skill) || 'o Claude escolhe', estilo: st.ref ? st.ref.id + ' · ' + st.ref.nome : null });
          return;
        }
        prog.hidden = false;
        if (id != null) XG.acompanhar(id, prog); else prog.textContent = 'Pedido enviado.';
        XG.toast('Pedido enviado ao estúdio.');
        if (op.aoEnviar) op.aoEnviar(r);
      } catch (e) {
        XG.toast(e.message, 'erro', 8000);
      }
      btnEnviar.textContent = 'Enviar ao estúdio';
      btnEnviar.disabled = !ta.value.trim();
    }

    linkPerg.addEventListener('click', () => { ta.value = st.ref.prompts.perguntas; pintar(); ta.focus(); });

    const el = h('div', { class: 'caixa-prompt' }, chipHost, ed, anexosHost, aviso, linkPerg, rodape, arq, prog);

    const api = {
      el,
      texto: () => ta.value,
      ref: () => st.ref,
      anexos: () => st.anexos.slice(),
      definirTexto(t) { ta.value = t || ''; pintar(); },
      focar() { ta.focus(); },
      // modo: 'perguntas' | 'prompt' | 'referencia' (só chip, caixa vazia)
      definirRef(r, modo) {
        st.ref = r; st.modoRef = !!r && modo === 'referencia';
        pintarChip();
        if (op.onChange) op.onChange(api);
      },
    };
    pintar(); pintarChip();
    if (op.texto) api.definirTexto(op.texto);
    return api;
  };
})();
