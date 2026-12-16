/* Painel do sistema (Visão geral e Configurações): ambiente, último vídeo + ritmo, fila do Hermes, voz e créditos,
   chaves (só sim/não), ferramentas, disco, git e estilos validados com prova em vídeo. Só lê: nada aqui publica ou gasta. */
(function () {
  'use strict';
  const { h } = XG;

  const bloco = (titulo, ico, ...filhos) => h('article', { class: 'sis-card' }, h('div', { class: 'sis-tit' }, XG.ico(ico, 15), h('strong', null, titulo)), ...filhos);
  const kv = (k, v, cls) => h('div', { class: 'sis-kv ' + (cls || '') }, h('span', null, k), h('b', null, v == null || v === '' ? '—' : String(v)));
  const ponto = (ok, aviso) => h('i', { class: 'sis-ponto ' + (ok ? 'ok' : aviso ? 'av' : 'er') });

  XG.painelSistema = function (host, op) {
    op = op || {};
    const grade = h('div', { class: 'sis-grade' }, XG.vazio('Lendo o sistema…'));
    const forcar = h('button', { type: 'button', class: 'btn-mini', onclick: () => carregar(true) }, XG.ico('refresh', 12), ' Atualizar');
    host.appendChild(h('section', { class: 'sis' }, h('div', { class: 'sis-cab' }, h('h2', null, op.titulo || 'Sistema'), h('span', { class: 'esp' }), forcar), grade));

    function pintar(s) {
      XG.limpar(grade);
      // Ambiente (verificar.py)
      const amb = s.ambiente || {}, itens = amb.itens || [];
      const nOk = itens.filter((i) => i.ok).length;
      const lista = h('div', { class: 'sis-lista', hidden: true }, itens.map((i) => h('div', { class: 'sis-item' }, ponto(i.ok, i.aviso), h('span', null, i.nome), h('small', null, i.acao || i.detalhe))));
      grade.appendChild(bloco('Ambiente', 'check',
        h('div', { class: 'sis-grande ' + (amb.pronto ? 'ok' : 'av') }, amb.resultado || '—'),
        h('small', { class: 'sis-sub' }, nOk + ' de ' + itens.length + ' itens ok · verificar.py'),
        h('button', { type: 'button', class: 'btn-link', onclick: () => { lista.hidden = !lista.hidden; } }, 'ver itens'), lista));

      // Último vídeo + ritmo
      const u = s.ultimo;
      if (u) {
        const ritmo = h('pre', { class: 'sis-ritmo', hidden: !u.ritmo }, u.ritmo ? u.ritmo.linhas.join('\n') : '');
        const medir = h('button', { type: 'button', class: 'btn-mini', onclick: async () => {
          medir.disabled = true; medir.textContent = 'Medindo… (até 1 min)';
          try { const r = await XG.post('/api/sistema/ritmo'); ritmo.hidden = false; ritmo.textContent = r.linhas.join('\n'); } catch (e) { XG.toast(e.message, 'erro'); }
          medir.disabled = false; medir.textContent = 'Medir ritmo de novo';
        } }, u.ritmo ? 'Medir ritmo de novo' : 'Medir ritmo');
        const vid = h('video', { src: XG.midia(u.video), poster: XG.midia(u.poster), muted: true, loop: true, playsinline: true, preload: 'none', class: 'sis-video',
          onmouseenter: (e) => e.target.play().catch(() => {}), onmouseleave: (e) => e.target.pause() });
        grade.appendChild(bloco('Último vídeo entregue', 'film', h('div', { class: 'sis-ultimo' }, vid,
          h('div', null, h('b', null, u.nome), h('small', null, [XG.data(u.quando), u.mb + ' MB', u.publicado ? 'publicado' : 'pronto'].join(' · ')), medir)), ritmo));
      }

      // Fila do Hermes
      const hm = s.hermes || {};
      grade.appendChild(bloco('Fila do Hermes', 'calendar',
        !hm.configurado ? h('small', null, 'Hermes não configurado.') : !hm.lido ? h('small', { class: 'sis-sub' }, 'Consultando a fila… clique em Atualizar em alguns segundos.') :
          h('div', { class: 'sis-nums' }, h('div', null, h('b', null, hm.aguardando), h('small', null, 'esperam seu ok')), h('div', null, h('b', null, hm.agendados), h('small', null, 'agendados')),
            h('div', { class: hm.erros ? 'er' : '' }, h('b', null, hm.erros), h('small', null, 'com erro'))),
        (hm.proximos || []).length ? h('div', { class: 'sis-prox' }, hm.proximos.map((p) => h('div', null, p.capa ? h('img', { src: p.capa, alt: '' }) : null, h('span', null, p.titulo), h('small', null, p.quando)))) : null,
        h('a', { class: 'btn-link', href: '#agenda' }, 'abrir a Agenda →')));

      // Voz e créditos
      const v = s.voz || {}, e = s.eleven || {};
      grade.appendChild(bloco('Voz e créditos', 'mic', kv('Voz padrão', v.nome), kv('Modelo', v.modelo), kv('Ritmo da fala', v.tempo ? v.tempo + ' · CTA ' + v.final : null),
        kv('ElevenLabs', e.restam != null ? XG.num(e.restam) + ' créditos' : 'sem dado'), kv('Renova', e.renova), kv('Plano', XG.planoPt(e.plano))));

      // Chaves (só existe / não existe)
      grade.appendChild(bloco('Chaves', 'lock', h('small', { class: 'sis-sub' }, 'Só mostra se existe; o valor nunca aparece.'),
        (s.chaves || []).map((c) => h('div', { class: 'sis-item' }, ponto(c.ok, !c.ok), h('span', null, c.nome), h('small', null, c.ok ? 'configurada' : 'falta')))));

      // Ferramentas, disco e git
      const d = s.disco || {}, g = s.git || {};
      grade.appendChild(bloco('Máquina e projeto', 'sliders',
        h('div', { class: 'sis-disco' }, h('i', { style: { width: (d.pct_usado || 0) + '%' } })), h('small', { class: 'sis-sub' }, 'Disco: ' + (d.livre_gb ?? '—') + ' GB livres de ' + (d.total_gb ?? '—') + ' GB'),
        kv('Blender', s.blender || 'não achado'), kv('Cache 3D (obj3d)', s.cache_3d_mb != null ? s.cache_3d_mb + ' MB' : null), kv('Cache total', s.cache_mb != null ? s.cache_mb + ' MB' : null),
        kv('Git', g.ramo ? g.ramo + ' · ' + g.alterados + ' alterações' : null), kv('Pedidos', (s.pedidos || {}).abertos + ' abertos de ' + (s.pedidos || {}).total)));

      // Estilos validados (com vídeo real)
      const pv = Object.entries(s.provas || {}).sort((a, b) => b[1] - a[1]);
      grade.appendChild(bloco('Estilos validados', 'sparkle', h('small', { class: 'sis-sub' }, 'Vídeos finais reais por estilo (só estes aparecem na galeria).'),
        h('div', { class: 'sis-chips' }, pv.map(([k, n]) => h('a', { class: 'sis-chip', href: '#studio/video' }, k, h('b', null, n))))));
    }

    async function carregar(f) {
      forcar.disabled = true;
      try { pintar(await XG.get('/api/sistema' + (f ? '?forcar=1' : ''))); } catch (e) { XG.limpar(grade); grade.appendChild(XG.erro(e)); }
      forcar.disabled = false;
    }
    carregar();
  };
})();
