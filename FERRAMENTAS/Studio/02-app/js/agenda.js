/* Agenda: fila do Hermes em cartões (capa, nome, status, horário e onde publica), com editar horário, modo e legenda.
   Nada sai sozinho: agendar é uma ação sua (com confirmação), igual ao "ok" no app do Hermes. */
(function () {
  'use strict';
  const { h } = XG;

  const ST = { aguardando: 'Aguardando seu ok', agendado: 'Agendado', publicando: 'Publicando', publicado: 'Publicado', ajustar: 'Pedido de ajuste',
    erro: 'Erro', incerto: 'Conferir no Instagram', recebendo: 'Recebendo', descartado: 'Descartado' };
  const paraInput = (ts) => { if (!ts) return ''; const d = new Date(ts * 1000); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };

  function cartao(it, modos, recarregar) {
    const capa = it.capa || it.capa_local;
    const aberto = it.status === 'aguardando' || it.status === 'agendado';
    const quando = h('input', { type: 'datetime-local', value: paraInput(it.status === 'agendado' ? it.publish_ts : it.sugestao_ts), 'aria-label': 'Data e hora da postagem' });
    const modo = h('select', { 'aria-label': 'Onde publicar' });
    const lista = it.tipo === 'reel' ? Object.entries(modos || {}) : it.tipo === 'foto' ? [['normal', 'Foto no feed'], ['so_story', 'Só story']] : [];
    lista.forEach(([k, v]) => modo.appendChild(h('option', { value: k, selected: k === it.modo_id ? '' : null }, v)));
    const story = h('input', { type: 'checkbox', checked: it.story_junto ? '' : null, disabled: it.tem_story ? null : '' });
    const aviso = h('p', { class: 'hf-aviso' });

    async function acao(acao, extra, pergunta) {
      if (pergunta && !confirm(pergunta)) return;
      aviso.textContent = 'Enviando ao Hermes…';
      try {
        const r = await XG.post('/api/hermes/acao', { acao, id: it.id, ...extra });
        if (!r.ok) throw new Error(r.erro || 'o Hermes recusou');
        if (acao === 'plano') { aviso.textContent = '✓ Dá para agendar: publica em ' + r.publica_em + ' · ' + ((modos || {})[r.modo] || r.modo || ''); return; }
        XG.toast('Fila do Hermes atualizada.'); recarregar(true);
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
        it.link ? h('a', { href: it.link, target: '_blank', rel: 'noopener', class: 'hf-link' }, 'Ver no Instagram ↗') : null,
        aberto ? h('div', { class: 'hf-edit' },
          h('label', null, h('span', null, 'Quando'), quando),
          lista.length ? h('label', null, h('span', null, 'Onde'), modo) : null,
          it.tem_story ? h('label', { class: 'hf-chk' }, story, h('span', null, 'Story junto')) : null) : null,
        aberto ? h('div', { class: 'hf-acoes' },
          h('button', { type: 'button', class: 'btn-mini', onclick: () => acao('plano', dados()) }, XG.ico('check', 12), ' Conferir'),
          h('button', { type: 'button', class: 'btn-mini roxo', onclick: () => acao('agendar', dados(),
            `Agendar "${it.titulo}" para ${quando.value ? new Date(quando.value).toLocaleString('pt-BR') : 'AGORA'}?\nIsso é o seu ok: o Hermes publica nesse horário.`) },
            it.status === 'agendado' ? 'Mudar horário' : 'Agendar'),
          it.status === 'agendado' ? h('button', { type: 'button', class: 'btn-mini', onclick: () => acao('desagendar', {}, 'Tirar do agendamento (volta a aguardar)?') }, 'Desagendar') : null,
          h('button', { type: 'button', class: 'btn-mini', onclick: () => { legendaTa.hidden = !legendaTa.hidden; salvarLeg.hidden = legendaTa.hidden; } }, XG.ico('text', 12), ' Legenda'),
          h('button', { type: 'button', class: 'btn-mini perigo', onclick: () => acao('descartar', {}, `Descartar "${it.titulo}" da fila? Ele não será publicado.`) }, XG.ico('trash', 12), ' Descartar')) : null,
        legendaTa, salvarLeg, aviso));
  }

  XG.telas.agenda = {
    render(host) {
      host.appendChild(XG.titulo('Agenda', 'A fila do Hermes: o que espera o seu ok e o que já está agendado. Edite horário, onde publica e a legenda.'));
      const tudo = h('input', { type: 'checkbox' });
      const atualizar = h('button', { type: 'button', class: 'btn-mini', onclick: () => carregar(true) }, XG.ico('refresh', 12), ' Atualizar');
      let vista = localStorage.getItem('xgo.agenda.vista') || 'cards';
      const grade = h('div', { class: 'hf-grade' + (vista === 'lista' ? ' lista' : '') }, XG.vazio('Consultando a fila do Hermes…'));
      const botaoVista = (v, ico, rot) => h('button', { type: 'button', class: 'btn-mini hf-vista' + (vista === v ? ' sel' : ''), 'aria-pressed': String(vista === v), title: rot,
        onclick: (e) => { vista = v; localStorage.setItem('xgo.agenda.vista', v); grade.classList.toggle('lista', v === 'lista');
          e.currentTarget.parentElement.querySelectorAll('.hf-vista').forEach((b) => { const s2 = b === e.currentTarget; b.classList.toggle('sel', s2); b.setAttribute('aria-pressed', String(s2)); }); } },
        XG.ico(ico, 12), ' ' + rot);
      host.appendChild(h('div', { class: 'hf-barra' }, h('label', { class: 'hf-chk' }, tudo, h('span', null, 'Mostrar publicados e descartados')), h('span', { class: 'esp' }),
        h('div', { class: 'hf-vistas', role: 'group', 'aria-label': 'Modo de exibição' }, botaoVista('cards', 'grid', 'Cards'), botaoVista('lista', 'list', 'Lista')), atualizar));
      host.appendChild(grade);
      tudo.onchange = () => carregar(true);

      async function carregar(forcar) {
        atualizar.disabled = true;
        try {
          const r = await XG.get('/api/hermes/fila?tudo=' + (tudo.checked ? 1 : 0) + (forcar ? '&forcar=1' : ''));
          XG.limpar(grade);
          if (!r.ok) { grade.appendChild(XG.erro(new Error(r.erro || 'Hermes sem resposta'))); return; }
          const l = (r.fila || []).slice().reverse();
          if (!l.length) { grade.appendChild(XG.vazio('A fila está vazia.')); return; }
          l.forEach((it) => grade.appendChild(cartao(it, r.modos, carregar)));
        } catch (e) { XG.limpar(grade); grade.appendChild(XG.erro(e)); }
        atualizar.disabled = false;
      }
      carregar();
    },
  };
})();
