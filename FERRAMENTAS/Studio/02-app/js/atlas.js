/* Atlas 3D: os motions aprovados da skill motion-3d-por-referencia, a referência nº 1 do Studio.
   Igual à página do Atlas (tema, vídeo em laço, "Usar este estilo" copia o comando) e mais: envia direto ao Claude. */
(function () {
  'use strict';
  const { h } = XG;
  const CHAVE_TEMA = 'atlas-tema';
  // Altura (em %) do ponto principal de cada demo Opuscar 9:16 recortada no quadro 16:9 do card; sem entrada = meio.
  const FOCO_OP = { countdown: '62%', 'pictogram-motion': '70%', 'assembly-line-diagram': '50%', 'dark-keynote': '24%', 'hologram-hud': '42%', spreadsheet: '22%' };

  function cartao(it, ctx) {
    const num = String(it.numero).padStart(2, '0');
    const video = h('video', { muted: true, loop: true, playsinline: true, preload: 'none', poster: XG.midia(it.poster) || null, 'aria-label': 'Vídeo: ' + it.nome });
    video.muted = true;
    video.dataset.src = XG.midia(it.video) || '';
    // clique no vídeo = abre ampliado (o laço do card continua)
    video.addEventListener('click', () => { if (it.video) XG.tocar(it.video, it.nome + (it.estilo ? ' · ' + it.estilo : ''), false, true); });
    const res = String(it.formato_txt || '').split(',')[0];
    const copiar = h('button', { type: 'button', class: 'btn-fantasma', title: 'Copia o comando para colar no Claude Code' }, XG.ico('copy', 14), ' Copiar');
    const enviar = h('button', { type: 'button', class: 'btn-roxo', title: 'Manda o pedido direto ao Claude Code' }, 'Usar este estilo');
    const editar = h('button', { type: 'button', class: 'btn-fantasma', title: 'Abre o prompt completo na caixa de cima para ajustar' }, XG.ico('text', 14));
    editar.setAttribute('aria-label', 'Personalizar o prompt');
    copiar.onclick = () => ctx.copiar(it);
    enviar.onclick = () => ctx.enviar(it, enviar);
    editar.onclick = () => ctx.personalizar(it);
    const card = h('article', { class: 'atlas-card' },
      h('div', { class: 'atlas-midia', title: 'Clique para ampliar' }, video, h('span', { class: 'atlas-num' }, num), h('span', { class: 'atlas-zoom', 'aria-hidden': 'true' }, XG.ico('expand', 14) || '⤢')),
      h('div', { class: 'atlas-corpo' },
        h('h3', null, it.nome),
        h('p', { class: 'atlas-estilo' }, it.estilo || it.familia),
        h('p', { class: 'atlas-meta' }, [it.tipo, XG.dur(it.duracao_s), res].filter(Boolean).join(' · ')),
        h('p', { class: 'atlas-resumo', title: it.descricao }, it.resumo),
        it.bom_curto ? h('p', { class: 'atlas-bom', title: it.bom_para }, h('b', null, 'Bom para: '), it.bom_curto) : null),
      h('div', { class: 'atlas-acoes' }, enviar, copiar, editar));
    return { card, video };
  }

  XG.telas.atlas = {
    render(host) {
      const tema = h('input', { id: 'atlas-tema', type: 'text', autocomplete: 'off', placeholder: 'ex.: o que tem dentro de uma garrafa térmica, 8 s, vertical' });
      tema.value = localStorage.getItem(CHAVE_TEMA) || '';
      tema.oninput = () => localStorage.setItem(CHAVE_TEMA, tema.value);
      host.appendChild(h('div', { class: 'atlas-topo' },
        h('h1', null, 'Atlas de ', h('span', { class: 'atlas-marca' }, 'motions 3D')),
        h('label', { class: 'atlas-tema', for: 'atlas-tema' }, h('span', null, 'Seu tema'), tema)));
      host.appendChild(h('p', { class: 'atlas-sub' },
        'Motions feitos só com código (three.js), aprovados na skill Motion 3D por referência. Escolha um: ',
        h('b', null, 'Usar este estilo'), ' manda ao Claude, ', h('b', null, 'Copiar'), ' leva o comando para colar no Claude Code. Do exemplo ficam técnica, edição e ritmo; tema, textos, duração e formato são seus.'));

      const caixaHost = h('div', { class: 'atlas-caixa', hidden: true });
      host.appendChild(caixaHost);
      let caixa = null;
      // Exemplos Opuscar (estilos de filme 9:16 com vídeo de demo): aparecem aqui sozinhos quando a demo fica pronta.
      const grade = h('div', { class: 'atlas-grade' }, XG.vazio('Carregando o Atlas…'));
      host.appendChild(grade);

      const comando = (it) => it.cola + (tema.value.trim() || '');
      const ctx = {
        async copiar(it) {
          const t = comando(it);
          await XG.copiar(t);
          XG.toast('Copiado. Cole no Claude' + (tema.value.trim() ? '' : ' e complete com o seu tema') + ': ' + t, 'ok', 6000);
        },
        async enviar(it, btn) {
          const t = tema.value.trim();
          if (!t) { tema.focus(); XG.toast('Escreva o seu tema no campo do topo e clique de novo.', 'erro', 5000); return; }
          btn.disabled = true; btn.textContent = 'Enviando…';
          try {
            const e = await XG.get('/api/estilo/' + it.id);
            const prompt = e.prompts.prompt.replace('[DIGA O SEU TEMA EM 1 FRASE]', t);
            const c = XG.cfg || {};
            const titulo = 'Atlas ' + it.numero + ' · ' + it.nome + ' · ' + t.slice(0, 50);
            const r = await XG.post('/api/enviar', { aba: 'atlas', prompt, estilo_id: it.id, titulo, motor: 'fundo', modelo: c.modelo || 'sonnet' });
            const id = XG.idPedido(r);
            const p = (r && r.pedido) || r || {};
            if (id != null && XG.abrirConversa) {
              XG.toast('Pedido enviado. Abrindo a Conversa para você acompanhar o Claude ao vivo.', 'ok', 4000);
              XG.abrirConversa(id, { titulo, texto: 'Usar o estilo Atlas ' + it.numero + ' (' + it.nome + ') com o tema: ' + t, modelo: p.modelo || c.modelo || 'sonnet', skill: p.skill || 'motion-3d-por-referencia', estilo: it.id + ' · ' + it.nome });
              return;
            }
            XG.toast('Pedido enviado ao Claude. Acompanhe na Caixa de entrada.', 'ok', 5000);
          } catch (err) { XG.toast(err.message, 'erro', 8000); }
          btn.disabled = false; btn.textContent = 'Usar este estilo';
        },
        async personalizar(it) {
          try {
            const e = await XG.get('/api/estilo/' + it.id);
            let txt = e.prompts.prompt;
            if (tema.value.trim()) txt = txt.replace('[DIGA O SEU TEMA EM 1 FRASE]', tema.value.trim());
            XG.limpar(caixaHost); caixaHost.hidden = false;
            caixa = XG.caixaPrompt({ aba: 'atlas', texto: txt, duracao: false, titulo: () => 'Atlas ' + it.numero + ' · ' + it.nome });
            caixaHost.appendChild(h('div', { class: 'atlas-caixa-tit' }, h('b', null, String(it.numero).padStart(2, '0') + ' · ' + it.nome), ' — troque o que está entre colchetes (Tab pula) e envie.'));
            caixaHost.appendChild(caixa.el);
            caixaHost.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } catch (err) { XG.toast(err.message, 'erro', 6000); }
        },
      };

      // Vídeos em laço só enquanto visíveis (leve: nada baixa antes de aparecer na tela).
      const obs = 'IntersectionObserver' in window ? new IntersectionObserver((ents) => ents.forEach((en) => {
        const v = en.target;
        if (en.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; if (!v.dataset.pausado && !(XG.cfg && XG.cfg.autoplay === false)) v.play().catch(() => {}); }
        else v.pause();
      }), { rootMargin: '120px' }) : null;

      // card Opuscar no MESMO formato do Atlas (cartao), com ações próprias (prompt do estilo de filme)
      const opPrompt = async (it) => (await XG.get('/api/estilo/' + it.id)).prompts.prompt.replace('[TEMA]', '[TEMA DO VÍDEO]');
      const ehMF = (it) => String(it.id).startsWith('MF-');  // MotionForge (GitHub): mesma grade, logo depois dos Opuscar
      const ehDemo = (i) => (i.selo === 'Opuscar' || ehMF(i)) && i.video;
      const ehCar = (it) => /^C\d/.test(String(it.id)) && /GitHub/.test(it.familia || '');  // carrosséis vivos C46–C67
      const opCtx = {
        async copiar(it) {
          let t = await opPrompt(it); if (tema.value.trim()) t = t.replace('[TEMA DO VÍDEO]', tema.value.trim());
          await XG.copiar(t); XG.toast('Copiado. Cole no Claude Code' + (tema.value.trim() ? '.' : ' e troque [TEMA DO VÍDEO] pelo seu tema.'), 'ok', 5000);
        },
        async enviar(it, btn) {
          const t = tema.value.trim();
          if (!t) { tema.focus(); XG.toast('Escreva o seu tema no campo do topo e clique de novo.', 'erro', 5000); return; }
          btn.disabled = true; btn.textContent = 'Enviando…';
          try {
            const prompt = (await opPrompt(it)).replace('[TEMA DO VÍDEO]', t);
            const c = XG.cfg || {};
            const titulo = it.id + ' · ' + it.nome + ' · ' + t.slice(0, 50);
            const r = await XG.post('/api/enviar', { aba: ehCar(it) ? 'carrossel' : 'reels', prompt, estilo_id: it.id, titulo, motor: 'fundo', modelo: c.modelo || 'sonnet' });
            const id = XG.idPedido(r);
            if (id != null && XG.abrirConversa) { XG.abrirConversa(id, { titulo, texto: (ehCar(it) ? 'Carrossel vivo ' : 'Reel no estilo ') + it.nome + ': ' + t, modelo: c.modelo || 'sonnet', skill: ehCar(it) ? 'criador-de-carrosseis' : ehMF(it) ? 'motionforge' : 'opuscar', estilo: it.id + ' · ' + it.nome }); return; }
            XG.toast('Pedido enviado ao Claude. Acompanhe na Caixa de entrada.', 'ok', 5000);
          } catch (err) { XG.toast(err.message, 'erro', 8000); }
          btn.disabled = false; btn.textContent = 'Usar este estilo';
        },
        async personalizar(it) {
          try {
            let txt = await opPrompt(it); if (tema.value.trim()) txt = txt.replace('[TEMA DO VÍDEO]', tema.value.trim());
            XG.limpar(caixaHost); caixaHost.hidden = false;
            caixa = XG.caixaPrompt({ aba: ehCar(it) ? 'carrossel' : 'reels', texto: txt, duracao: false, titulo: () => it.id + ' · ' + it.nome });
            caixaHost.appendChild(h('div', { class: 'atlas-caixa-tit' }, h('b', null, it.id + ' · ' + it.nome), ' — troque o que está entre colchetes (Tab pula) e envie.'));
            caixaHost.appendChild(caixa.el);
            caixaHost.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } catch (err) { XG.toast(err.message, 'erro', 6000); }
        },
      };
      const opCard = (it) => {
        const mf = ehMF(it);
        const { card, video } = cartao({ id: it.id, numero: it.id, nome: it.nome, estilo: mf ? 'Estilo MotionForge (GitHub) · ' + it.id : 'Estilo de filme Opuscar · ' + it.familia, tipo: 'Reel',
          duracao_s: mf ? 4.5 : 10, formato_txt: '1080×1920', resumo: mf ? it.descricao : 'Estilo de filme Opuscar `' + it.slug_opuscar + '`. Vídeo de exemplo feito no Remotion.',
          descricao: it.descricao, bom_curto: it.bom_para, bom_para: it.bom_para, video: it.video, poster: it.poster }, opCtx);
        card.classList.add('op-vert');
        video.style.objectPosition = '50% ' + (FOCO_OP[it.slug_opuscar] || '50%');
        if (obs) obs.observe(video);
        return card;
      };
      // carrossel vivo no MESMO cartão: a mídia é a cena animada do modelo (4:5); clique abre a prévia com som
      const carCard = (it) => {
        const { card } = cartao({ id: it.id, numero: it.id, nome: it.nome, estilo: 'Carrossel vivo (GitHub) · ' + it.id, tipo: 'Carrossel', duracao_s: null,
          formato_txt: '1080×1350 · 6 slides', resumo: it.descricao, descricao: it.descricao, bom_curto: it.bom_para, bom_para: it.bom_para }, opCtx);
        card.classList.add('op-vert', 'car-vivo');
        const m = card.querySelector('.atlas-midia');
        m.querySelector('video').replaceWith(XG.cenasCarrossel.capa(it.id));
        m.title = 'Clique para ver a prévia animada';
        m.onclick = () => XG.previaCarrossel && XG.previaCarrossel(it, () => opCtx.personalizar(it));
        return card;
      };
      const pintarCar = () => XG.get('/api/estilos?grupo=estilos&todos=1').then((l) => {
        if (!grade.isConnected || !XG.cenasCarrossel) return;
        grade.querySelectorAll('.car-vivo').forEach((c) => c.remove());
        l.filter((it) => ehCar(it) && XG.cenasCarrossel.tem(it.id)).sort((a, b) => String(a.id).localeCompare(String(b.id))).forEach((it) => grade.appendChild(carCard(it)));
      }).catch(() => {});
      // Opuscar com vídeo entram na MESMA grade, logo depois do último motion do Atlas (sem coluna vazia).
      const pintarOp = () => XG.get('/api/estilos?grupo=estilos').then((l) => {
        if (!grade.isConnected) return 0;
        const ops = l.filter(ehDemo).sort((a, b) => (ehMF(a) - ehMF(b)) || (ehMF(a) ? String(a.id).localeCompare(String(b.id)) : a.numero - b.numero));
        grade.querySelectorAll('.op-vert').forEach((c) => c.remove());
        ops.forEach((it) => grade.appendChild(opCard(it)));
        pintarCar();
        return ops.length;
      }).catch(() => 0);
      let nOp = 0;
      const tOp = setInterval(() => {
        if (!grade.isConnected) { clearInterval(tOp); return; }
        if (document.hidden) return;
        XG.get('/api/estilos?grupo=estilos').then((l) => { const n = l.filter(ehDemo).length; if (n !== nOp) pintarOp().then((k) => { nOp = k; }); }).catch(() => {});
      }, 45000);

      XG.get('/api/estilos?grupo=3d').then((l) => {
        XG.limpar(grade);
        if (!l.length) { grade.appendChild(XG.vazio('O Atlas não foi encontrado em .claude/skills/motion-3d-por-referencia/atlas.')); return; }
        l.sort((a, b) => a.numero - b.numero).forEach((it) => {
          const { card, video } = cartao(it, ctx);
          grade.appendChild(card);
          if (obs) obs.observe(video);
        });
        pintarOp().then((k) => { nOp = k; });
      }).catch((e) => { XG.limpar(grade); grade.appendChild(XG.erro(e)); });
    },
  };
})();
