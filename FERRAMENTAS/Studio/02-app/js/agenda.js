/* Agenda: fila do Hermes em cartões (capa, nome, status, horário e onde publica), com editar horário, modo e legenda.
   Nada sai sozinho: agendar é uma ação sua (com confirmação), igual ao "ok" no app do Hermes. */
(function () {
  'use strict';
  const { h } = XG;

  const ST = { aguardando: 'Aguardando seu ok', agendado: 'Agendado', publicando: 'Publicando', publicado: 'Publicado', ajustar: 'Pedido de ajuste',
    erro: 'Erro', incerto: 'Conferir no Instagram', recebendo: 'Recebendo', descartado: 'Descartado' };
  const paraInput = (ts) => { if (!ts) return ''; const d = new Date(ts * 1000); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };

  // Fontes da agenda: o app do Hermes (fila remota) ou a agenda própria do Studio (API oficial do Instagram).
  const FONTES = {
    hermes: { nome: 'Hermes', fila: '/api/hermes/fila', acao: '/api/hermes/acao', sub: 'A fila do Hermes: o app avisa, você dá o ok e ele publica.' },
    instagram: { nome: 'Instagram direto', fila: '/api/agenda-ig/fila', acao: '/api/agenda-ig/acao', sub: 'Agenda do próprio Studio: publica pela API oficial do Instagram, sem o Hermes. O Claude conectado também gere esta fila (MCP).' },
  };

  function cartao(it, modos, recarregar, fonte) {
    fonte = fonte || FONTES.hermes;
    const capa = it.capa || it.capa_local;
    const aberto = it.status === 'aguardando' || it.status === 'agendado' || (fonte !== FONTES.hermes && it.status === 'erro');
    const quando = h('input', { type: 'datetime-local', value: paraInput(it.status === 'agendado' ? it.publish_ts : it.sugestao_ts), 'aria-label': 'Data e hora da postagem' });
    const modo = h('select', { 'aria-label': 'Onde publicar' });
    const lista = it.tipo === 'reel' ? Object.entries(modos || {}) : it.tipo === 'foto' ? [['normal', 'Foto no feed'], ['so_story', 'Só story']] : [];
    lista.forEach(([k, v]) => modo.appendChild(h('option', { value: k, selected: k === it.modo_id ? '' : null }, v)));
    const story = h('input', { type: 'checkbox', checked: it.story_junto ? '' : null, disabled: it.tem_story ? null : '' });
    const aviso = h('p', { class: 'hf-aviso' });

    async function acao(acao, extra, pergunta) {
      if (pergunta && !confirm(pergunta)) return;
      aviso.textContent = 'Enviando ao ' + fonte.nome + '…';
      try {
        const r = await XG.post(fonte.acao, { acao, id: it.id, ...extra });
        if (!r.ok) throw new Error(r.erro || (fonte.nome + ' recusou'));
        if (acao === 'plano') { aviso.textContent = '✓ Dá para agendar: publica em ' + r.publica_em + ' · ' + ((modos || {})[r.modo] || r.modo || ''); return; }
        XG.toast('Agenda (' + fonte.nome + ') atualizada.'); recarregar(true);
      } catch (e) { aviso.textContent = '✗ ' + e.message; }
    }
    const dados = () => ({ quando: quando.value, modo: lista.length ? modo.value : '', story: it.tem_story ? story.checked : undefined });

    const legendaTa = h('textarea', { rows: 5, hidden: true }, it.legenda || '');
    const salvarLeg = h('button', { type: 'button', class: 'btn-mini roxo', hidden: true, onclick: () => acao('legenda', { legenda: legendaTa.value }) }, 'Salvar legenda');

    return h('article', { class: 'hf-card st-' + it.status },
      h('div', { class: 'hf-capa' }, capa ? h('img', { src: XG.midia(capa), alt: 'Capa de ' + it.titulo, loading: 'lazy' }) : h('span', null, it.tipo === 'carrossel' ? '▦' : '▶'),
        h('span', { class: 'hf-id' }, '#' + it.id), it.duracao_s ? h('span', { class: 'hf-dur' }, it.duracao_s + ' s') : null),
      h('div', { class: 'hf-corpo' },
        h('div', { class: 'hf-topo' }, h('strong', null, it.titulo), h('span', { class: 'hf-st' }, ST[it.status] || it.status)),
        h('small', { class: 'hf-meta' }, [it.tipo, it.modo, it.publica_em ? 'publica ' + it.publica_em : it.horario_sugerido ? 'sugerido ' + it.horario_sugerido : '', it.story_em ? 'story ' + it.story_em : ''].filter(Boolean).join(' · ')),
        it.pedido ? h('p', { class: 'hf-pedido' }, 'Ajuste pedido: ' + it.pedido) : null,
        it.erro ? h('p', { class: 'hf-erro' }, it.erro) : null,
        (it.avisos || []).length ? h('p', { class: 'hf-erro' }, '⚠ ' + it.avisos.join(' · ')) : null,
        it.link ? h('a', { href: it.link, target: '_blank', rel: 'noopener', class: 'hf-link' }, 'Ver no Instagram ↗') : null,
        aberto ? h('div', { class: 'hf-edit' },
          h('label', null, h('span', null, 'Quando'), quando),
          lista.length ? h('label', null, h('span', null, 'Onde'), modo) : null,
          it.tem_story ? h('label', { class: 'hf-chk' }, story, h('span', null, 'Story junto')) : null) : null,
        aberto ? h('div', { class: 'hf-acoes' },
          h('button', { type: 'button', class: 'btn-mini', onclick: () => acao('plano', dados()) }, XG.ico('check', 12), ' Conferir'),
          h('button', { type: 'button', class: 'btn-mini roxo', onclick: () => acao('agendar', dados(),
            `Agendar "${it.titulo}" para ${quando.value ? new Date(quando.value).toLocaleString('pt-BR') : 'AGORA'}?\nIsso é o seu ok: ${fonte === FONTES.hermes ? 'o Hermes publica' : 'o Studio publica no Instagram (precisa estar ligado)'} nesse horário.`) },
            it.status === 'agendado' ? 'Mudar horário' : 'Agendar'),
          it.status === 'agendado' ? h('button', { type: 'button', class: 'btn-mini', onclick: () => acao('desagendar', {}, 'Tirar do agendamento (volta a aguardar)?') }, 'Desagendar') : null,
          h('button', { type: 'button', class: 'btn-mini', onclick: () => { legendaTa.hidden = !legendaTa.hidden; salvarLeg.hidden = legendaTa.hidden; } }, XG.ico('text', 12), ' Legenda'),
          h('button', { type: 'button', class: 'btn-mini perigo', onclick: () => acao('descartar', {}, `Descartar "${it.titulo}" da fila? Ele não será publicado.`) }, XG.ico('trash', 12), ' Descartar')) : null,
        legendaTa, salvarLeg, aviso));
  }

  XG.telas.agenda = {
    render(host) {
      const pub = (XG.cfg && XG.cfg.publicador) || 'ambos';
      const fontes = pub === 'hermes' ? ['hermes'] : pub === 'instagram' ? ['instagram'] : ['hermes', 'instagram'];
      let fonteId = localStorage.getItem('xgo.agenda.fonte');
      if (!fontes.includes(fonteId)) fonteId = fontes[0];
      const sub = h('p');
      host.appendChild(h('div', { class: 'tela-titulo' }, h('h1', null, 'Agenda'), sub));
      const abas = h('div', { class: 'hf-vistas hf-fontes', role: 'tablist', 'aria-label': 'Onde publicar' });
      fontes.forEach((f) => abas.appendChild(h('button', { type: 'button', role: 'tab', class: 'btn-mini hf-vista' + (f === fonteId ? ' sel' : ''), 'aria-selected': String(f === fonteId),
        onclick: () => { fonteId = f; localStorage.setItem('xgo.agenda.fonte', f); abas.querySelectorAll('button').forEach((b, i) => { const s2 = fontes[i] === f; b.classList.toggle('sel', s2); b.setAttribute('aria-selected', String(s2)); }); carregar(true); } },
        XG.ico(f === 'hermes' ? 'send' : 'play', 12), ' ' + FONTES[f].nome)));
      const tudo = h('input', { type: 'checkbox' });
      const atualizar = h('button', { type: 'button', class: 'btn-mini', onclick: () => carregar(true) }, XG.ico('refresh', 12), ' Atualizar');
      const adicionar = h('button', { type: 'button', class: 'btn-mini roxo', hidden: true, onclick: () => escolher() }, XG.ico('plus', 12), ' Adicionar vídeo pronto');
      let vista = localStorage.getItem('xgo.agenda.vista') || 'cards';
      const grade = h('div', { class: 'hf-grade' + (vista === 'lista' ? ' lista' : '') }, XG.vazio('Consultando a agenda…'));
      const faixa = h('div', { class: 'hf-faixa', hidden: true });
      const seletor = h('div', { class: 'hf-prontos', hidden: true });
      const botaoVista = (v, ico, rot) => h('button', { type: 'button', class: 'btn-mini hf-vista' + (vista === v ? ' sel' : ''), 'aria-pressed': String(vista === v), title: rot,
        onclick: (e) => { vista = v; localStorage.setItem('xgo.agenda.vista', v); grade.classList.toggle('lista', v === 'lista');
          e.currentTarget.parentElement.querySelectorAll('.hf-vista').forEach((b) => { const s2 = b === e.currentTarget; b.classList.toggle('sel', s2); b.setAttribute('aria-pressed', String(s2)); }); } },
        XG.ico(ico, 12), ' ' + rot);
      host.appendChild(h('div', { class: 'hf-barra' }, fontes.length > 1 ? abas : null, h('label', { class: 'hf-chk' }, tudo, h('span', null, 'Mostrar publicados e descartados')), h('span', { class: 'esp' }),
        adicionar, h('div', { class: 'hf-vistas', role: 'group', 'aria-label': 'Modo de exibição' }, botaoVista('cards', 'grid', 'Cards'), botaoVista('lista', 'list', 'Lista')), atualizar));
      host.appendChild(faixa);
      host.appendChild(seletor);
      host.appendChild(grade);
      tudo.onchange = () => carregar(true);

      async function escolher() {
        seletor.hidden = !seletor.hidden;
        if (seletor.hidden) return;
        XG.limpar(seletor); seletor.appendChild(XG.vazio('Procurando vídeos e carrosséis prontos…'));
        try {
          const l = await XG.get('/api/agenda-ig/prontos');
          XG.limpar(seletor);
          seletor.appendChild(h('div', { class: 'hf-prontos-t' }, h('b', null, 'Escolha o que entra na agenda'), ' — entra como "Aguardando seu ok"; nada é publicado até você clicar em Agendar.'));
          const g = h('div', { class: 'hf-prontos-g' });
          l.forEach((p) => g.appendChild(h('button', { type: 'button', class: 'hf-pronto', disabled: p.na_agenda ? '' : null, title: p.nome,
            onclick: async () => {
              try {
                const r = await XG.post('/api/agenda-ig/acao', { acao: 'adicionar', arquivo: p.arquivo });
                if (!r.ok) throw new Error(r.erro || 'não deu para adicionar');
                XG.toast('Na agenda: ' + p.slug + (r.avisos && r.avisos.length ? ' (⚠ ' + r.avisos.join(' · ') + ')' : ''), r.avisos && r.avisos.length ? 'erro' : 'ok', 6000);
                seletor.hidden = true; carregar(true);
              } catch (e) { XG.toast(e.message, 'erro', 6000); }
            } },
            p.capa ? h('img', { src: XG.midia(p.capa), alt: '', loading: 'lazy' }) : h('span', { class: 'hf-pronto-sem' }, '▶'),
            h('span', { class: 'hf-pronto-n' }, (p.tipo === 'carrossel' ? '▦ ' : '') + p.slug),
            h('small', null, p.na_agenda ? 'já na agenda' : p.legenda ? 'com legenda' : 'sem legenda'))));
          seletor.appendChild(g);
        } catch (e) { XG.limpar(seletor); seletor.appendChild(XG.erro(e)); }
      }

      async function carregar(forcar) {
        const fonte = FONTES[fonteId];
        sub.textContent = fonte.sub;
        adicionar.hidden = fonteId !== 'instagram';
        if (fonteId !== 'instagram') seletor.hidden = true;
        faixa.hidden = fonteId !== 'instagram';
        atualizar.disabled = true;
        if (fonteId === 'instagram') {
          XG.limpar(faixa); faixa.appendChild(h('span', null, 'Conferindo a conta do Instagram…'));
          XG.get('/api/agenda-ig/conta').then((c) => { XG.limpar(faixa); faixa.className = 'hf-faixa ' + (c.ok ? 'ok' : 'erro');
            faixa.appendChild(h('span', null, (c.ok ? '● Conectado ' + (c.conta || '') : '● ' + (c.erro || 'Instagram sem conexão')) + ' · O Studio publica sozinho no horário, mas só enquanto estiver ligado.')); })
            .catch(() => {});
        }
        try {
          const r = await XG.get(fonte.fila + '?tudo=' + (tudo.checked ? 1 : 0) + (forcar && fonteId === 'hermes' ? '&forcar=1' : ''));
          if (FONTES[fonteId] !== fonte) return;
          XG.limpar(grade);
          if (!r.ok) { grade.appendChild(XG.erro(new Error(r.erro || fonte.nome + ' sem resposta'))); return; }
          const l = (r.fila || []).slice().reverse();
          if (!l.length) { grade.appendChild(XG.vazio(fonteId === 'instagram' ? 'Agenda vazia. Clique em "Adicionar vídeo pronto".' : 'A fila está vazia.')); return; }
          l.forEach((it) => grade.appendChild(cartao(it, r.modos, carregar, fonte)));
        } catch (e) { XG.limpar(grade); grade.appendChild(XG.erro(e)); }
        finally { atualizar.disabled = false; }
      }
      carregar();
    },
  };
})();
