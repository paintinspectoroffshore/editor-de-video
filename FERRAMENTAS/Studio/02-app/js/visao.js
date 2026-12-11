/* Visão geral: herói de configuração, uso dos assistentes, audiência e contagens (só dados reais) */
(function () {
  'use strict';
  const { h } = XG;

  XG.telas.visao = {
    render(host) {
      let modo = localStorage.getItem('xgo.uso.modo') || 'orbe', detalhes = false, eleven = null, tentativas = 0;

      /* --- herói --- */
      host.appendChild(h('section', { class: 'hero-casa' },
        h('div', { class: 'hero-casa-txt' },
          h('small', null, 'COMECE PELO SEU MUNDO'), h('h1', null, 'Configure seu X-GO Studio.'),
          h('ol', { class: 'hero-passos' },
            h('li', null, h('i', null, '1'), h('a', { href: '#config' }, 'Seu perfil')),
            h('li', null, h('i', null, '2'), h('a', { href: '#conexoes' }, 'Suas conexões'))),
          h('a', { class: 'btn-roxo', href: '#config' }, 'Deixe do seu jeito'))));

      /* --- uso --- */
      const usoCorpo = h('div', { class: 'uso-grade' });
      const bOrbe = h('button', { type: 'button', onclick: () => trocar('orbe') }, 'Orbe');
      const bBarra = h('button', { type: 'button', onclick: () => trocar('barra') }, 'Barra');
      const bDet = h('button', { class: 'link', type: 'button', onclick: () => { detalhes = !detalhes; bDet.textContent = detalhes ? 'Ocultar detalhes' : 'Detalhes'; pintar(); } }, 'Detalhes');
      const bRec = h('button', { class: 'ib', type: 'button', 'aria-label': 'Recarregar', title: 'Recarregar', onclick: () => carregar(true) }, XG.ico('refresh', 15));
      function trocar(m) { modo = m; localStorage.setItem('xgo.uso.modo', m); pintar(); }
      host.appendChild(h('section', { class: 'cartao-flat' },
        h('div', { class: 'sec-topo' }, h('small', null, 'USO DOS ASSISTENTES'), h('span', { class: 'esp' }), h('div', { class: 'alterna' }, bOrbe, bBarra), bDet, bRec),
        usoCorpo));

      /* --- audiência --- */
      const audGrade = h('div', { class: 'grade-aud' });
      host.appendChild(h('section', { class: 'bloco' }, h('h2', { class: 'sec' }, 'Sua audiência.'), audGrade));
      const contas = h('div', { class: 'contagens' });
      host.appendChild(contas);

      let est = null;

      function orbe(icone, numero, tamanho) {
        return h('div', { class: 'orbe' }, h('div', { class: 'orbe-esfera' }, XG.ico(icone, 26)), h('div', { class: 'orbe-num' }, numero));
      }
      function cartaoUso(nome, icone, principal, legenda, mono, extra) {
        const sem = principal == null;
        const corpo = modo === 'orbe'
          ? orbe(icone, sem ? '—' : principal)
          : h('div', { class: 'barra-uso' }, h('div', { class: 'barra-num' }, sem ? '—' : principal), h('div', { class: 'barra-trilho' }, h('i', { style: { width: sem ? '0%' : (extra && extra.pct != null ? extra.pct + '%' : '100%') } })));
        return h('div', { class: 'uso-item modo-' + modo }, h('div', { class: 'uso-nome' }, nome), corpo,
          h('div', { class: 'uso-leg' }, sem ? 'sem dado' : legenda), mono ? h('div', { class: 'uso-mono' }, mono) : null, extra && extra.no ? extra.no : null);
      }

      function pintarUso() {
        XG.limpar(usoCorpo);
        const uso = (est && est.uso) || {};
        bOrbe.className = modo === 'orbe' ? 'ativa' : ''; bBarra.className = modo === 'barra' ? 'ativa' : '';

        // Claude Code
        const c = uso.claude;
        if (c && c.calculando) {
          usoCorpo.appendChild(cartaoUso('Claude Code', 'sparkle', null, '', null, { no: h('div', { class: 'uso-leg' }, 'calculando…') }));
        } else if (c) {
          const mono = [c.sessoes_7d != null ? c.sessoes_7d + ' sessões' : '', c.tokens_saida_7d != null ? 'tokens de saída ' + XG.num(c.tokens_saida_7d) : '', c.ultima ? 'última: ' + XG.data(c.ultima) : ''].filter(Boolean).join(' · ');
          usoCorpo.appendChild(cartaoUso('Claude Code', 'sparkle', c.mensagens_7d != null ? XG.num(c.mensagens_7d) : null, 'mensagens · últimos 7 dias', mono,
            { no: c.fonte ? h('div', { class: 'uso-fonte' }, 'fonte: ' + c.fonte) : h('div', { class: 'uso-fonte' }, 'fonte: registros locais do Claude Code') }));
        } else usoCorpo.appendChild(cartaoUso('Claude Code', 'sparkle', null, ''));

        // ElevenLabs
        const e = eleven || uso.eleven;
        if (e && e.restam != null) {
          const pct = e.limite ? Math.max(0, Math.min(100, Math.round((e.restam / e.limite) * 100))) : null;
          usoCorpo.appendChild(cartaoUso('ElevenLabs', 'mic', XG.num(e.restam), 'créditos · renova ' + (e.renova || e.quando || 'sem data'),
            detalhes ? [e.plano ? 'plano ' + e.plano : '', e.usados != null ? 'usados ' + XG.num(e.usados) : '', e.limite != null ? 'limite ' + XG.num(e.limite) : ''].filter(Boolean).join(' · ') : null, { pct }));
        } else {
          const btn = h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: async () => {
            btn.disabled = true; btn.textContent = 'Consultando…';
            try { const r = await XG.post('/api/uso/eleven'); eleven = r.eleven || r.uso || r; if (eleven.restam == null) { XG.toast('O servidor não devolveu o saldo.', 'erro'); eleven = null; } pintarUso(); }
            catch (err) { XG.toast(err.message, 'erro', 8000); btn.disabled = false; btn.textContent = 'Consultar saldo'; }
          } }, 'Consultar saldo');
          usoCorpo.appendChild(cartaoUso('ElevenLabs', 'mic', null, '', null, { no: btn }));
        }

        // Codex
        usoCorpo.appendChild(cartaoUso('Codex', 'grid', uso.codex ? (uso.codex.mensagens_7d != null ? XG.num(uso.codex.mensagens_7d) : null) : null, 'mensagens · últimos 7 dias'));
      }

      function pintarAud() {
        XG.limpar(audGrade);
        const l = (est && est.audiencia) || [];
        if (!l.length) { audGrade.appendChild(XG.vazio('Sem redes configuradas.')); return; }
        l.forEach((a) => {
          const corpo = [];
          if (a.vinculado) {
            const d = a.dados || {};
            if (d.seguidores != null) corpo.push(h('div', { class: 'aud-num' }, XG.num(d.seguidores)), h('small', null, 'seguidores'));
            else if (a.dados && Object.keys(d).length) Object.keys(d).slice(0, 4).forEach((k) => corpo.push(h('small', { class: 'aud-kv' }, k + ': ' + d[k])));
            else corpo.push(h('small', null, 'Vinculado. Ainda sem números.'));
            if (/instagram/i.test(a.rede)) {
              const b = h('button', { class: 'btn-fantasma pequeno', type: 'button', onclick: async () => {
                b.disabled = true; b.textContent = 'Atualizando…';
                try { await XG.post('/api/audiencia/instagram'); await carregar(true); XG.toast('Instagram atualizado.', 'ok'); }
                catch (err) { XG.toast(err.message, 'erro', 8000); b.disabled = false; b.textContent = 'Atualizar'; }
              } }, 'Atualizar');
              corpo.push(b);
            }
          } else corpo.push(h('small', null, 'Ainda sem números'), h('a', { class: 'btn-fantasma pequeno', href: '#conexoes' }, 'Vincular perfil'));
          audGrade.appendChild(h('article', { class: 'cartao-flat aud' }, h('div', { class: 'aud-nome' }, h('span', { class: 'aud-letra' }, (a.nome || a.rede || '?')[0].toUpperCase()), h('strong', null, a.nome || a.rede)), corpo));
        });
      }

      function pintarContas() {
        XG.limpar(contas);
        const c = (est && est.contagens) || {};
        [['projetos', 'projetos'], ['prontos', 'vídeos prontos'], ['carrosseis', 'carrosséis'], ['estilos', 'estilos'], ['atlas', 'motions 3D']].forEach(([k, r]) => {
          if (c[k] != null) contas.appendChild(h('div', { class: 'conta' }, h('strong', null, XG.num(c[k])), h('span', null, r)));
        });
      }
      function pintar() { pintarUso(); pintarAud(); pintarContas(); }

      async function carregar(forcar) {
        try { est = await XG.estado(forcar); pintar(); } catch (e) { XG.limpar(usoCorpo); usoCorpo.appendChild(XG.erro(e)); return; }
        // o servidor pode estar "calculando" o uso do Claude nos primeiros segundos
        if (est.uso && est.uso.claude && est.uso.claude.calculando && tentativas++ < 24) {
          setTimeout(() => { if (host.isConnected) carregar(true); }, 5000);
        }
      }
      usoCorpo.appendChild(XG.vazio('Carregando…'));
      carregar(true);
    },
  };
})();
