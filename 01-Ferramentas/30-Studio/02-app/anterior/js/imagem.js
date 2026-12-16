/* Studio › Imagem: editor de capa em canvas (camadas de texto, imagem e linha) */
(function () {
  'use strict';
  const { h } = XG;
  const FORMATOS = { reel: ['Reel 1080×1920', 1080, 1920], carrossel: ['Carrossel 1080×1350', 1080, 1350], youtube: ['YouTube 1920×1080', 1920, 1080], quadrado: ['Quadrado 1080×1080', 1080, 1080] };
  const imgs = {}; // chave -> HTMLImageElement (compartilhado entre desfazer/refazer)

  XG.telas.imagem = {
    render(host) {
      let W = 1080, H = 1920, fundoCor = '#111018', zoom = 0.3, seq = 1, sel = null, titulo = 'Sem título';
      let camadas = [];
      const hist = [], refaz = [];

      const canvas = h('canvas', { class: 'ed-canvas', tabindex: 0, 'aria-label': 'Tela de edição' });
      const ctx = canvas.getContext('2d');
      const salvoEl = h('span', { class: 'salvo' }, 'Salvo');
      const tituloIn = h('input', { class: 'img-titulo', value: titulo, 'aria-label': 'Título', oninput: () => { titulo = tituloIn.value; marcar(); } });
      const lista = h('div', { class: 'camadas-lista' });
      const props = h('div', { class: 'props' });
      const rotTela = h('span', null);

      /* --- estado/histórico --- */
      const foto = () => JSON.stringify({ W, H, fundoCor, camadas: camadas.map((c) => Object.assign({}, c, { img: undefined })) });
      function aplicarFoto(s) {
        const o = JSON.parse(s);
        W = o.W; H = o.H; fundoCor = o.fundoCor;
        camadas = o.camadas.map((c) => Object.assign(c, c.imgKey ? { img: imgs[c.imgKey] } : {}));
        if (!camadas.some((c) => c.id === sel)) sel = null;
        ajustarTela(); pintarPaineis(); desenhar(true);
      }
      function confirmar() { hist.push(foto()); if (hist.length > 60) hist.shift(); refaz.length = 0; marcar(); }
      function marcar() { salvoEl.textContent = 'Alterado'; salvoEl.classList.add('sujo'); }
      function desfazer() { if (hist.length < 2) return; refaz.push(hist.pop()); aplicarFoto(hist[hist.length - 1]); marcar(); }
      function refazer() { if (!refaz.length) return; const s = refaz.pop(); hist.push(s); aplicarFoto(s); marcar(); }

      /* --- desenho --- */
      function medir(c) {
        ctx.font = c.peso + ' ' + c.tam + 'px Inter, "Segoe UI", sans-serif';
        const ls = String(c.txt).split('\n');
        c.w = Math.max(20, ...ls.map((l) => ctx.measureText(l).width));
        c.h = ls.length * c.tam * 1.2;
      }
      function desenhar(com) {
        canvas.width = W; canvas.height = H;
        canvas.style.width = Math.round(W * zoom) + 'px'; canvas.style.height = Math.round(H * zoom) + 'px';
        ctx.fillStyle = fundoCor; ctx.fillRect(0, 0, W, H);
        for (const c of camadas) {
          if (!c.visivel) continue;
          if (c.tipo === 'texto') {
            medir(c);
            ctx.font = c.peso + ' ' + c.tam + 'px Inter, "Segoe UI", sans-serif';
            ctx.fillStyle = c.cor; ctx.textBaseline = 'top';
            String(c.txt).split('\n').forEach((l, i) => ctx.fillText(l, c.x, c.y + i * c.tam * 1.2));
          } else if (c.tipo === 'imagem' && c.img) ctx.drawImage(c.img, c.x, c.y, c.w, c.h);
          else if (c.tipo === 'linha') { ctx.fillStyle = c.cor; ctx.fillRect(c.x, c.y, c.w, c.h); }
        }
        const s = camadas.find((c) => c.id === sel);
        if (com && s && s.visivel) {
          const k = 1 / zoom;
          ctx.strokeStyle = '#8b5cf6'; ctx.lineWidth = 2 * k; ctx.strokeRect(s.x, s.y, s.w, s.h);
          ctx.fillStyle = '#fff';
          alcas(s).forEach(([x, y]) => { ctx.fillRect(x - 5 * k, y - 5 * k, 10 * k, 10 * k); ctx.strokeRect(x - 5 * k, y - 5 * k, 10 * k, 10 * k); });
        }
      }
      const alcas = (c) => [[c.x, c.y], [c.x + c.w, c.y], [c.x, c.y + c.h], [c.x + c.w, c.y + c.h]];

      /* --- ponteiro: selecionar, mover, redimensionar --- */
      let arrasto = null;
      const pos = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * (W / r.width), (e.clientY - r.top) * (H / r.height)]; };
      canvas.addEventListener('pointerdown', (e) => {
        const [x, y] = pos(e), k = 12 / zoom;
        const s = camadas.find((c) => c.id === sel);
        if (s && s.visivel && !s.travado) {
          const i = alcas(s).findIndex(([ax, ay]) => Math.abs(ax - x) < k && Math.abs(ay - y) < k);
          if (i >= 0) { arrasto = { modo: 'redim', i, c: s, o: Object.assign({}, s), x, y }; canvas.setPointerCapture(e.pointerId); return; }
        }
        const alvo = camadas.slice().reverse().find((c) => c.visivel && x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h);
        sel = alvo ? alvo.id : null;
        if (alvo && !alvo.travado) { arrasto = { modo: 'mover', c: alvo, o: Object.assign({}, alvo), x, y }; canvas.setPointerCapture(e.pointerId); }
        pintarPaineis(); desenhar(true);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!arrasto) return;
        const [x, y] = pos(e), dx = x - arrasto.x, dy = y - arrasto.y, c = arrasto.c, o = arrasto.o;
        if (arrasto.modo === 'mover') { c.x = o.x + dx; c.y = o.y + dy; }
        else {
          // alça i: 0 sup-esq, 1 sup-dir, 2 inf-esq, 3 inf-dir (canto oposto fica fixo)
          const dir = arrasto.i % 2 === 1, baixo = arrasto.i >= 2;
          let nw = Math.max(10, o.w + (dir ? dx : -dx));
          if (c.tipo === 'texto' || c.tipo === 'imagem') {
            const f = nw / o.w; const nh = o.h * f;
            if (c.tipo === 'texto') c.tam = Math.max(8, o.tam * f);
            c.w = nw; c.h = nh;
            c.x = dir ? o.x : o.x + o.w - nw; c.y = baixo ? o.y : o.y + o.h - nh;
          } else {
            const nh = Math.max(2, o.h + (baixo ? dy : -dy));
            c.w = nw; c.h = nh; c.x = dir ? o.x : o.x + o.w - nw; c.y = baixo ? o.y : o.y + o.h - nh;
          }
        }
        desenhar(true);
      });
      const soltar = () => { if (arrasto) { arrasto = null; pintarPaineis(); confirmar(); } };
      canvas.addEventListener('pointerup', soltar); canvas.addEventListener('pointercancel', soltar);

      /* --- camadas --- */
      function nova(c) { c.id = seq++; c.visivel = true; c.travado = false; camadas.push(c); sel = c.id; pintarPaineis(); desenhar(true); confirmar(); }
      function addTexto() { nova({ tipo: 'texto', nome: 'Texto', txt: 'Seu texto aqui', x: W * 0.1, y: H * 0.4, tam: Math.round(W / 10), cor: '#ffffff', peso: 800, w: 100, h: 100 }); }
      function addLinha() { nova({ tipo: 'linha', nome: 'Linha', x: W * 0.1, y: H * 0.5, w: W * 0.8, h: 8, cor: getComputedStyle(document.documentElement).getPropertyValue('--roxo').trim() || '#06b6d4' }); }
      const arqImg = h('input', { type: 'file', accept: 'image/*', hidden: true });
      arqImg.addEventListener('change', () => {
        const f = arqImg.files[0]; arqImg.value = '';
        if (!f) return;
        const rd = new FileReader();
        rd.onload = () => {
          const im = new Image();
          im.onload = () => {
            const key = 'i' + Date.now() + seq; imgs[key] = im;
            const esc = Math.min(1, (W * 0.8) / im.width, (H * 0.8) / im.height);
            nova({ tipo: 'imagem', nome: f.name, imgKey: key, img: im, x: W * 0.1, y: H * 0.1, w: im.width * esc, h: im.height * esc });
          };
          im.onerror = () => XG.toast('Não consegui abrir essa imagem.', 'erro');
          im.src = rd.result;
        };
        rd.readAsDataURL(f);
      });
      const mover = (c, d) => { const i = camadas.indexOf(c), j = i + d; if (j < 0 || j >= camadas.length) return; camadas.splice(i, 1); camadas.splice(j, 0, c); pintarPaineis(); desenhar(true); confirmar(); };

      function pintarLista() {
        XG.limpar(lista);
        if (!camadas.length) { lista.appendChild(h('div', { class: 'estado-vazio' }, 'Sem camadas. Adicione texto, imagem ou linha.')); return; }
        camadas.slice().reverse().forEach((c) => {
          const ib = (ic, rot, fn) => h('button', { class: 'ib', type: 'button', title: rot, 'aria-label': rot, onclick: (e) => { e.stopPropagation(); fn(); } }, XG.ico(ic, 14));
          lista.appendChild(h('div', { class: 'camada' + (c.id === sel ? ' sel' : ''), onclick: () => { sel = c.id; pintarPaineis(); desenhar(true); } },
            h('span', { class: 'cam-nome' }, c.tipo === 'texto' ? (c.txt || 'Texto').slice(0, 22) : c.nome),
            ib(c.visivel ? 'eye' : 'eyeoff', c.visivel ? 'Ocultar' : 'Mostrar', () => { c.visivel = !c.visivel; pintarPaineis(); desenhar(true); confirmar(); }),
            ib(c.travado ? 'lock' : 'unlock', c.travado ? 'Destravar' : 'Travar', () => { c.travado = !c.travado; pintarPaineis(); confirmar(); }),
            ib('up', 'Subir', () => mover(c, 1)), ib('down', 'Descer', () => mover(c, -1)),
            ib('trash', 'Apagar', () => { camadas = camadas.filter((x) => x !== c); if (sel === c.id) sel = null; pintarPaineis(); desenhar(true); confirmar(); })));
        });
      }
      function campo(rot, el) { return h('label', { class: 'campo' }, h('span', null, rot), el); }
      function pintarProps() {
        XG.limpar(props);
        const c = camadas.find((x) => x.id === sel);
        if (!c) { props.appendChild(h('div', { class: 'estado-vazio' }, 'Selecione uma camada para editar.')); return; }
        const mudar = (fn) => () => { fn(); desenhar(true); };
        const fim = () => { pintarLista(); confirmar(); };
        if (c.tipo === 'texto') {
          const t = h('textarea', { rows: 3, value: c.txt, oninput: mudar(() => { c.txt = t.value; }), onchange: fim });
          const tam = h('input', { type: 'number', min: 8, max: 600, value: Math.round(c.tam), oninput: mudar(() => { c.tam = +tam.value || 8; }), onchange: fim });
          const cor = h('input', { type: 'color', value: c.cor, oninput: mudar(() => { c.cor = cor.value; }), onchange: fim });
          const peso = h('select', { onchange: () => { c.peso = +peso.value; desenhar(true); fim(); } }, h('option', { value: 400 }, 'Normal'), h('option', { value: 600 }, 'Semi-negrito'), h('option', { value: 800 }, 'Negrito'));
          peso.value = String(c.peso);
          props.append(campo('Conteúdo', t), campo('Tamanho', tam), campo('Cor', cor), campo('Peso', peso));
        } else if (c.tipo === 'linha') {
          const cor = h('input', { type: 'color', value: c.cor, oninput: mudar(() => { c.cor = cor.value; }), onchange: fim });
          const esp = h('input', { type: 'number', min: 1, max: 400, value: Math.round(c.h), oninput: mudar(() => { c.h = +esp.value || 1; }), onchange: fim });
          props.append(campo('Cor', cor), campo('Espessura', esp));
        } else props.appendChild(h('div', { class: 'estado-vazio' }, 'Arraste a imagem no quadro e use as alças dos cantos para redimensionar.'));
      }
      function pintarPaineis() { pintarLista(); pintarProps(); }

      /* --- tela --- */
      function ajustarTela() { rotTela.textContent = 'Tela · ' + W + ' × ' + H; wIn.value = W; hIn.value = H; fundoIn.value = fundoCor; }
      const selFmt = h('select', { 'aria-label': 'Formato', onchange: () => {
        const f = FORMATOS[selFmt.value]; if (!f) return; W = f[1]; H = f[2]; ajustarTela(); ajustarZoom(); desenhar(true); confirmar();
      } }, Object.keys(FORMATOS).map((k) => h('option', { value: k }, FORMATOS[k][0])), h('option', { value: 'custom' }, 'Personalizado'));
      const wIn = h('input', { type: 'number', min: 100, max: 4000, value: W, onchange: () => { W = +wIn.value || W; selFmt.value = 'custom'; ajustarZoom(); desenhar(true); confirmar(); } });
      const hIn = h('input', { type: 'number', min: 100, max: 4000, value: H, onchange: () => { H = +hIn.value || H; selFmt.value = 'custom'; ajustarZoom(); desenhar(true); confirmar(); } });
      const fundoIn = h('input', { type: 'color', value: fundoCor, oninput: () => { fundoCor = fundoIn.value; desenhar(true); }, onchange: confirmar });
      const areaTela = h('div', { class: 'area-tela' }, canvas);
      function ajustarZoom() { zoom = Math.min(0.8, Math.max(0.1, Math.min(560 / H, 620 / W))); zoomTxt.textContent = Math.round(zoom * 100) + '%'; }
      const zoomTxt = h('span', null, '30%');
      const bz = (ic, d) => h('button', { class: 'ib', type: 'button', 'aria-label': d > 0 ? 'Aproximar' : 'Afastar', onclick: () => { zoom = Math.min(1.5, Math.max(0.05, zoom * (d > 0 ? 1.25 : 0.8))); zoomTxt.textContent = Math.round(zoom * 100) + '%'; desenhar(true); } }, XG.ico(ic, 14));

      /* --- baixar / salvar --- */
      function png() { desenhar(false); const d = canvas.toDataURL('image/png'); desenhar(true); return d; }
      const nomeArq = () => (titulo || 'imagem').trim().replace(/[^\w\-]+/g, '-').replace(/^-+|-+$/g, '') || 'imagem';
      function baixar() { const a = h('a', { href: png(), download: nomeArq() + '.png' }); document.body.appendChild(a); a.click(); a.remove(); }
      async function salvarBib() {
        try {
          const r = await XG.post('/api/imagem', { nome: nomeArq(), png: png() });
          salvoEl.textContent = 'Salvo'; salvoEl.classList.remove('sujo');
          XG.toast('Salvo na biblioteca' + (r && r.nome ? ': ' + r.nome : '.'), 'ok');
        } catch (e) { XG.toast(e.message, 'erro', 8000); }
      }

      /* --- Criar com IA: pedido ao Claude Code ou Codex, com referências; resultado cai na biblioteca --- */
      function addImgUrl(url, nome) {
        const im = new Image();
        im.onload = () => {
          const key = 'i' + Date.now() + seq; imgs[key] = im;
          const esc = Math.min(1, W / im.width, H / im.height);
          nova({ tipo: 'imagem', nome, imgKey: key, img: im, x: (W - im.width * esc) / 2, y: (H - im.height * esc) / 2, w: im.width * esc, h: im.height * esc });
        };
        im.onerror = () => XG.toast('Não consegui abrir essa imagem.', 'erro');
        im.src = url;
      }
      const TIPOS = { capa: 'capa de Reel (9:16) com título grande', thumb: 'thumbnail de YouTube (16:9) chamativa', slide: 'slide de carrossel (4:5)',
        obj3d: 'objeto 3D realista renderizado no Motor3D (skill objeto-3d-realista, PNG com fundo transparente)', recorte: 'foto real recortada com sombra (fotos.py + recortar.py)', livre: 'imagem livre' };
      const iaTipo = h('select', { 'aria-label': 'Tipo de imagem' }, h('option', { value: 'capa' }, 'Capa de Reel'), h('option', { value: 'thumb' }, 'Thumbnail YouTube'),
        h('option', { value: 'slide' }, 'Slide de carrossel'), h('option', { value: 'obj3d' }, 'Objeto 3D'), h('option', { value: 'recorte' }, 'Foto recortada'), h('option', { value: 'livre' }, 'Livre'));
      const iaTxt = h('textarea', { rows: 3, placeholder: 'Descreva a imagem. Ex.: capa "O app grátis que ninguém te contou", celular na mão, fundo amarelo', 'aria-label': 'Descrição da imagem' });
      const iaMotor = h('select', { 'aria-label': 'Quem cria' }, h('option', { value: 'fundo' }, 'Claude Code'), h('option', { value: 'janela' }, 'Claude Code (janela)'), h('option', { value: 'codex' }, 'Codex'));
      const iaTela = h('input', { type: 'checkbox' });
      const refs = []; // {nome, caminho}
      const refsBox = h('div', { class: 'ia-refs' });
      const pintarRefs = () => { XG.limpar(refsBox); refs.forEach((r, i) => refsBox.appendChild(h('span', { class: 'chip-anexo' }, r.nome, h('button', { type: 'button', 'aria-label': 'Tirar ' + r.nome, onclick: () => { refs.splice(i, 1); pintarRefs(); } }, '×')))); };
      const arqRef = h('input', { type: 'file', accept: 'image/*,video/*', multiple: true, hidden: true });
      arqRef.addEventListener('change', async () => {
        for (const f of Array.from(arqRef.files)) { try { const r = await XG.enviarArquivo(f); refs.push({ nome: f.name, caminho: r.caminho }); } catch (e) { XG.toast(e.message, 'erro'); } }
        arqRef.value = ''; pintarRefs();
      });
      const iaSaida = h('div', { class: 'progresso', hidden: true });
      async function gerarIA() {
        const desc = iaTxt.value.trim();
        if (!desc) { XG.toast('Descreva a imagem primeiro.', 'erro'); iaTxt.focus(); return; }
        const nome = nomeArq() + '-ia-' + Date.now().toString(36);
        let refTela = '';
        if (iaTela.checked && camadas.length) {
          try { const r = await XG.post('/api/imagem', { nome: nomeArq() + '-ref', png: png() }); refTela = (r && r.caminho) || ('01-Ferramentas/30-Studio/08-dados/biblioteca/' + ((r && r.nome) || nomeArq() + '-ref.png')); } catch (e) { /* segue sem */ }
        }
        const lr = refs.map((r) => '- ' + r.caminho).concat(refTela ? ['- ' + refTela + ' (rascunho atual do editor: siga a composição)'] : []);
        const prompt = 'Crie uma imagem: ' + TIPOS[iaTipo.value] + '.\n\nDescrição: ' + desc + '\n\nTamanho: ' + W + '×' + H + ' px.' +
          (lr.length ? '\nReferências (olhe antes de começar):\n' + lr.join('\n') : '') +
          '\n\nUse as ferramentas do projeto (HTML + captura, Remotion still, Motor3D, fotos.py/recortar.py, memes.py); textos na tela em PT-BR; nada de IA paga sem meu OK.' +
          '\nSalve o resultado final em PNG em 01-Ferramentas/30-Studio/08-dados/biblioteca/' + nome + '.png (ele aparece no Studio em "Suas imagens").';
        try {
          const id = await XG.enviarPedido('imagem', prompt, { motor: iaMotor.value, titulo: 'Imagem: ' + desc.slice(0, 50) });
          iaSaida.hidden = false; XG.limpar(iaSaida);
          if (iaMotor.value === 'codex' || iaMotor.value === 'janela') iaSaida.appendChild(h('p', { class: 'nota' }, 'Aberto numa janela. Quando terminar, clique em Atualizar em "Suas imagens".'));
          else if (id != null) XG.acompanhar(id, iaSaida);
          XG.toast('Pedido de imagem enviado.', 'ok');
        } catch (e) { XG.toast(e.message, 'erro', 8000); }
      }
      const galeria = h('div', { class: 'ia-galeria' });
      async function carregarGaleria() {
        XG.limpar(galeria); galeria.appendChild(h('small', { class: 'nota' }, 'Carregando…'));
        try {
          const b = await XG.get('/api/biblioteca'); XG.limpar(galeria);
          if (!b.imagens || !b.imagens.length) { galeria.appendChild(h('small', { class: 'nota' }, 'Nenhuma imagem ainda.')); return; }
          b.imagens.slice(0, 24).forEach((im) => galeria.appendChild(h('div', { class: 'ia-mini' },
            h('img', { src: XG.midia(im.url), alt: im.nome, loading: 'lazy', title: 'Usar na tela', onclick: () => addImgUrl(XG.midia(im.url), im.nome) }),
            h('button', { type: 'button', class: 'ia-ref-btn', title: 'Usar como referência', 'aria-label': 'Usar ' + im.nome + ' como referência',
              onclick: () => { refs.push({ nome: im.nome, caminho: '01-Ferramentas/30-Studio/08-dados/biblioteca/' + im.nome }); pintarRefs(); XG.toast('Referência adicionada.'); } }, '＋ref'))));
        } catch (e) { XG.limpar(galeria); galeria.appendChild(XG.erro(e)); }
      }
      carregarGaleria();
      const blocoIA = h('div', { class: 'ia-bloco' },
        h('h3', null, '✨ CRIAR COM IA'), iaTipo, iaTxt,
        h('div', { class: 'duas' }, h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: () => arqRef.click() }, XG.ico('image', 14), ' Referência'), iaMotor),
        h('label', { class: 'ia-tela' }, iaTela, ' Usar o que está na tela como rascunho'), refsBox, arqRef,
        h('button', { class: 'btn-roxo', type: 'button', onclick: gerarIA }, 'Gerar imagem'), iaSaida,
        h('div', { class: 'ia-gal-topo' }, h('h3', null, 'SUAS IMAGENS'), h('button', { class: 'btn-mini', type: 'button', onclick: carregarGaleria }, 'Atualizar')), galeria);

      const barra = h('div', { class: 'img-barra' },
        h('a', { class: 'btn-fantasma pequeno', href: '#studio/motion' }, XG.ico('back', 14), ' Imagem'),
        tituloIn, salvoEl, h('span', { class: 'esp' }),
        h('button', { class: 'ib', type: 'button', 'aria-label': 'Desfazer', title: 'Desfazer', onclick: desfazer }, XG.ico('undo', 16)),
        h('button', { class: 'ib', type: 'button', 'aria-label': 'Refazer', title: 'Refazer', onclick: refazer }, XG.ico('redo', 16)),
        h('button', { class: 'btn-fantasma', type: 'button', onclick: baixar }, XG.ico('download', 14), ' Baixar PNG'),
        h('button', { class: 'btn-roxo', type: 'button', onclick: salvarBib }, 'Salvar na biblioteca'));

      const painel = h('aside', { class: 'img-painel' }, blocoIA,
        h('h3', null, 'CAMADAS'),
        h('div', { class: 'add-camadas' },
          h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: addTexto }, XG.ico('text', 14), ' Texto'),
          h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: () => arqImg.click() }, XG.ico('image', 14), ' Imagem'),
          h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: addLinha }, XG.ico('line', 14), ' Linha')),
        lista, h('h3', null, 'PROPRIEDADES'), props,
        h('h3', null, 'TELA'), campo('Formato', selFmt),
        h('div', { class: 'duas' }, campo('Largura', wIn), campo('Altura', hIn)), campo('Fundo', fundoIn), arqImg);

      host.appendChild(h('div', { class: 'editor-img' }, barra,
        h('div', { class: 'img-corpo' },
          h('div', { class: 'img-centro' },
            h('div', { class: 'img-info' }, rotTela, h('span', { class: 'esp' }), bz('down', -1), zoomTxt, bz('up', 1)),
            areaTela),
          painel)));
      ajustarTela(); ajustarZoom(); pintarPaineis(); desenhar(true); hist.push(foto());
      salvoEl.textContent = 'Salvo';
    },
  };
})();
