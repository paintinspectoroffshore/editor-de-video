// Cena: memória RAM (pente, mesa de trabalho, potinhos que vazam, capacidades, encaixe).
export default async function montar(A) {
  const { THREE, RoundedBoxGeometry, mergeGeometries, scene, camera, cue, C, mix, ss, seg, outBack, outCubic, inOut, mulberry32, canvasTex, naTela, escreve, entra, cartao, rotulo, INI, FIM, ULT, W, H, k } = A;
  const rr = mulberry32(31), aux = new THREE.Object3D();
  const std = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.32, metalness: 0.4, clearcoat: 0.6, ...o });
  const luz = (c, f = 2.2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(f) });
  const mm = (geo, mat, x, y, z, pai) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; pai.add(m); return m; };
  const caixa = (w, h, d, r = 0.04) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
  const em = (x, y, z, w, h, d) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);

  // ---- textura de placa (trilhas, vias, serigrafia)
  const pcbTex = (w, h, base, fio, titulo) => canvasTex(w, h, (x) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < w * h / 160; i++) { x.fillStyle = `rgba(${rr() < 0.5 ? '90,200,190' : '0,0,0'},${0.04 + rr() * 0.09})`; x.fillRect(rr() * w, rr() * h, 3, 3); }
    x.lineWidth = 3; x.strokeStyle = fio;
    for (let i = 0; i < w * h / 4200; i++) { const px = rr() * w, py = rr() * h, a = 30 + rr() * 160, b = 20 + rr() * 80, s = rr() < 0.5 ? 1 : -1; for (let j = 0; j < 3; j++) { x.beginPath(); if (rr() < 0.5) { x.moveTo(px, py + j * 9); x.lineTo(px + a, py + j * 9); x.lineTo(px + a + b, py + j * 9 + s * b); } else { x.moveTo(px + j * 9, py); x.lineTo(px + j * 9, py + a); x.lineTo(px + j * 9 + s * b, py + a + b); } x.stroke(); } }
    for (let i = 0; i < w * h / 2600; i++) { x.fillStyle = '#d0a850'; x.beginPath(); x.arc(rr() * w, rr() * h, 3 + rr() * 3, 0, 7); x.fill(); }
    x.fillStyle = 'rgba(230,242,246,0.8)'; x.font = '700 22px Inter'; for (let i = 0; i < w * h / 22000; i++) x.fillText('CRLU'[i % 4] + (rr() * 900 | 0), rr() * (w - 60), 20 + rr() * (h - 30));
    x.font = '900 44px Inter'; x.fillText(titulo, 40, h - 30);
  }, { repetir: false });
  const chipTex = canvasTex(384, 512, (x, w, h) => { x.fillStyle = '#13171f'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(255,255,255,${rr() * 0.05})`; x.fillRect(rr() * w, rr() * h, 2, 2); } x.fillStyle = '#b9c4d2'; x.textAlign = 'center'; x.font = '900 84px Inter'; x.fillText('DRAM', w / 2, 240); x.font = '700 46px Inter'; x.fillText('DDR5 · 2 GB', w / 2, 310); x.beginPath(); x.arc(44, 44, 14, 0, 7); x.fill(); }, { repetir: false });

  const ouro = std('#c99a3c', { roughness: 0.42, metalness: 1, clearcoat: 0 }), prata = std('#cdd5de', { metalness: 1, roughness: 0.3 }), preto = std('#10141a', { metalness: 0.2 });
  const placaRam = std('#ffffff', { map: pcbTex(2048, 512, '#0c4a3c', 'rgba(70,180,150,0.55)', 'X-GO · DDR5 · 16 GB · 6000'), roughness: 0.42, metalness: 0.2 });
  const chipMat = std('#ffffff', { map: chipTex, metalness: 0.2 });
  const casco = std('#2a3342', { metalness: 0.9, roughness: 0.34 });
  // geometrias repetidas fundidas: um pente custa 6 desenhos, não 150
  const dedos = mergeGeometries(Array.from({ length: 62 }, (_, i) => { const x = -6.1 + i * 0.2; return Math.abs(x - 0.55) < 0.32 ? null : em(x, -1.5, 0.085, 0.12, 0.42, 0.02); }).filter(Boolean));
  const miudos = mergeGeometries(Array.from({ length: 70 }, () => em(-6.2 + rr() * 12.4, rr() < 0.5 ? -1.05 + rr() * 0.12 : 1.12 + rr() * 0.2, 0.12, 0.16, 0.09, 0.08)));
  const forma = new THREE.Shape(); const L = 6.5; forma.moveTo(-L, -1.75); forma.lineTo(0.38, -1.75); forma.lineTo(0.38, -1.45); forma.lineTo(0.72, -1.45); forma.lineTo(0.72, -1.75); forma.lineTo(L, -1.75); forma.lineTo(L, 1.6); forma.lineTo(-L, 1.6); forma.closePath();
  const pcbGeo = new THREE.ExtrudeGeometry(forma, { depth: 0.14, bevelEnabled: false }).translate(0, 0, -0.07);
  { const p = pcbGeo.attributes.position, uv = pcbGeo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + L) / (2 * L), (p.getY(i) + 1.75) / 3.35); }
  const tampaForma = new THREE.Shape(); tampaForma.moveTo(-6.3, -0.95); tampaForma.lineTo(-5.4, -1.15); tampaForma.lineTo(5.4, -1.15); tampaForma.lineTo(6.3, -0.95); tampaForma.lineTo(6.3, 1.5); tampaForma.lineTo(2.4, 1.5); tampaForma.lineTo(1.8, 1.15); tampaForma.lineTo(-1.8, 1.15); tampaForma.lineTo(-2.4, 1.5); tampaForma.lineTo(-6.3, 1.5); tampaForma.closePath();
  const tampaGeo = new THREE.ExtrudeGeometry(tampaForma, { depth: 0.18, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 });
  const rotTex = canvasTex(1024, 192, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '900 118px Inter'; x.fillText('X-GO  DDR5', w / 2, 138); }, { repetir: false });
  function pente() {
    const g = new THREE.Group();
    mm(pcbGeo, placaRam, 0, 0, 0, g); mm(dedos, ouro, 0, 0, 0, g); mm(miudos, std('#a9815a'), 0, 0, 0, g);
    for (let i = 0; i < 8; i++) { const x = -5.45 + i * 1.5 + (i > 3 ? 0.4 : 0); mm(caixa(1.15, 1.7, 0.2), [preto, preto, preto, preto, chipMat, preto], x, 0.02, 0.17, g); }
    const tampa = new THREE.Group(); g.add(tampa);
    mm(tampaGeo, casco, 0, 0, 0.3, tampa);
    const nome = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.0), new THREE.MeshBasicMaterial({ map: rotTex, transparent: true })); nome.position.set(0, 0.05, 0.56); tampa.add(nome);
    mm(em(-3.9, 0, 0, 3.0, 0.09, 0.03), luz('#35e0ff'), 0, -0.75, 0.56, tampa); mm(em(3.9, 0, 0, 3.0, 0.09, 0.03), luz('#ff4fd0'), 0, -0.75, 0.56, tampa);
    ['#35e0ff', '#5fb4ff', '#8a6bff', '#c75cff', '#ff4fd0', '#ff6a9a', '#ffc23d'].forEach((c, i) => mm(caixa(1.74, 0.34, 0.42, 0.14), luz(c, 1.8), -5.25 + i * 1.75, 1.78, 0.1, g));
    g.userData = { tampa, abre: v => { tampa.position.set(0, v * 2.9, v * 1.6); } };
    return g;
  }

  // ---- cena 0/6/7: pente herói; cena 4: pilhas 8/16/32
  const heroi = pente(); scene.add(heroi); heroi.scale.setScalar(0.66);
  const par = pente(); scene.add(par); par.scale.setScalar(0.66);
  const caps = [1, 2, 4].map((n, i) => { const g = new THREE.Group(); for (let j = 0; j < n; j++) { const p = pente(); p.scale.setScalar(0.42); p.position.set(j * 0.12, 0, (j - (n - 1) / 2) * 0.55); g.add(p); } g.position.set(-0.9, [9.0, 5.8, 2.6][i], 0); g.rotation.y = 0.45; scene.add(g); return g; });

  // ---- cena 1: armário (SSD), mesa (RAM), processador
  const fluxo = new THREE.Group(); scene.add(fluxo);
  const ssd = new THREE.Group(); ssd.position.set(0, 8.9, 0); fluxo.add(ssd);
  mm(caixa(5.2, 1.7, 0.35, 0.16), std('#1a2130', { metalness: 0.8 }), 0, 0, 0, ssd);
  const ssdTex = canvasTex(1024, 320, (x, w, h) => { x.fillStyle = '#1a2130'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffc23d'; x.fillRect(40, 40, 18, 240); x.fillStyle = '#fff'; x.font = '900 120px Inter'; x.fillText('SSD NVMe', 100, 160); x.font = '700 60px Inter'; x.fillStyle = '#9fb4c8'; x.fillText('1 TB · o armário', 100, 250); }, { repetir: false });
  mm(new THREE.PlaneGeometry(4.9, 1.5), std('#ffffff', { map: ssdTex }), 0, 0, 0.19, ssd);
  const mesaRam = pente(); mesaRam.scale.setScalar(0.5); mesaRam.position.set(0, 5.0, 0); fluxo.add(mesaRam);
  const cpu = new THREE.Group(); cpu.position.set(0, 1.1, 0); cpu.rotation.x = 1.15; fluxo.add(cpu);
  mm(caixa(3.0, 0.2, 3.0), std('#1f5a3c'), 0, 0, 0, cpu);
  const cpuTex = canvasTex(512, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#dfe6ee'); g.addColorStop(0.5, '#939eab'); g.addColorStop(1, '#c3ccd6'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#222b38'; x.textAlign = 'center'; x.font = '900 150px Inter'; x.fillText('CPU', w / 2, 300); }, { repetir: false });
  mm(caixa(2.4, 0.28, 2.4), [prata, prata, std('#aab4c0', { map: cpuTex, metalness: 0.35, roughness: 0.5 }), prata, prata, prata], 0, 0.22, 0, cpu);
  const dado = new THREE.BoxGeometry(0.2, 0.2, 0.2);
  const lentos = new THREE.InstancedMesh(dado, luz('#ffc23d', 2.4), 8), rapidos = new THREE.InstancedMesh(dado, luz('#35e0ff', 2.4), 60); fluxo.add(lentos, rapidos);

  // ---- cenas 2/3: potinhos de energia (capacitores)
  const celulas = new THREE.Group(); celulas.position.set(0, 5.6, 0); celulas.scale.setScalar(0.86); scene.add(celulas);
  const COL = 6, LIN = 8, N = COL * LIN, BIT = Array.from({ length: N }, () => rr() < 0.58 ? 1 : 0), POS = BIT.map((_, i) => [((i % COL) - (COL - 1) / 2) * 1.22, ((LIN - 1) / 2 - (i / COL | 0)) * 1.06]);
  const vidro = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.42, 0.9, 24, 1, true), new THREE.MeshPhysicalMaterial({ color: '#9fdcff', transparent: true, opacity: 0.09, roughness: 0.08, metalness: 0.2, side: THREE.DoubleSide, depthWrite: false }), N);
  const aro = new THREE.InstancedMesh(new THREE.TorusGeometry(0.43, 0.035, 8, 28), prata, N);
  const fundo = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.46, 0.46, 0.1, 24), std('#1b2635', { metalness: 0.9 }), N);
  const liq = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.37, 0.37, 1, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color('#2fd8ff').multiplyScalar(1.1) }), N);
  celulas.add(vidro, aro, fundo, liq);
  POS.forEach(([x, y], i) => { const poe = (m, yy, rx = 0) => { aux.position.set(x, y + yy, 0); aux.rotation.set(rx, 0, 0); aux.scale.setScalar(1); aux.updateMatrix(); m.setMatrixAt(i, aux.matrix); }; poe(vidro, 0); poe(aro, 0.45, Math.PI / 2); poe(fundo, -0.48); });
  const onda = mm(new THREE.BoxGeometry(8.2, 0.07, 0.07), luz('#7dff6a', 3.5), 0, 0, 0.6, celulas);
  const nivel = (i, t) => { // cena 3: esvazia e a varredura recarrega
    if (!BIT[i]) return 0.06; if (t < INI[3]) return 1;
    const t0 = cue(3, 'recarrega') - 0.3; if (t < t0) return mix(1, 0.3, ss(t, INI[3] + 0.2, t0));
    const fase = ((t - t0) / 1.3) % 1, lin = (i / COL | 0) / LIN; return fase >= lin ? 1 - 0.6 * (fase - lin) : 0.4 + 0.3 * (lin - fase);
  };

  // ---- cena 5: placa-mãe com encaixes
  const mae = new THREE.Group(); mae.position.set(0, 3.0, 0); scene.add(mae);
  const maeMat = std('#ffffff', { map: pcbTex(1600, 1200, '#0a2a3a', 'rgba(60,150,180,0.5)', 'X-GO · PLACA-MÃE'), roughness: 0.45 });
  mm(new THREE.BoxGeometry(16, 0.25, 9), [preto, preto, maeMat, preto, preto, preto], 0, -0.3, 0, mae);
  for (const z of [-1.6, 0, 1.6]) { mm(caixa(13.6, 0.4, 0.55, 0.08), std(z === 0 ? '#2a3342' : '#14181f'), 0, 0.0, z, mae); for (const s of [-1, 1]) mm(caixa(0.45, 0.9, 0.65, 0.1), std('#3a4556'), s * 7.0, 0.3, z, mae); }
  for (let i = 0; i < 14; i++) mm(new THREE.CylinderGeometry(0.28, 0.28, 0.6, 20), prata, -6.5 + i, 0.1, -3.6, mae);
  const encaixa = pente(); mae.add(encaixa);

  const cams = [
    [C(38, 14, 36, 0, 5.2, 0), C(20, 8, 30, 0, 5.2, 0)],
    [C(-8, 6, 35, 0, 5.6, 0), C(8, 8, 32, 0, 5.4, 0)],
    [C(-24, 16, 33, 0, 5.3, 0), C(-6, 10, 30, 0, 5.3, 0)],
    [C(-6, 10, 30, 0, 5.3, 0), C(20, 12, 31, 0, 5.3, 0)],
    [C(-6, 14, 34, 0, 5.2, 0), C(8, 12, 32, 0, 5.2, 0)],
    [C(52, 36, 52, 0, 3.8, 0), C(36, 28, 45, 0, 3.8, 0)],
    [C(-34, 12, 34, 0, 5.0, 0), C(-18, 8, 31, 0, 5.0, 0)],
    [C(42, 16, 38, 0, 4.6, 0), C(26, 12, 34, 0, 4.6, 0)],
  ];

  function estado(t, i) {
    const espera = i === 4 ? 1 - ss(t, cue(4, 'oito') - 0.5, cue(4, 'oito') - 0.25) : 0;
    heroi.visible = i === 0 || i === 6 || i === ULT || espera > 0; par.visible = i === 6 || i === ULT;
    fluxo.visible = i === 1; celulas.visible = i === 2 || i === 3; mae.visible = i === 5; caps.forEach(g => { g.visible = i === 4; });
    if (heroi.visible) {
      const y = 5.2 + 0.18 * Math.sin(t * 1.4);
      heroi.position.set(0, i === 6 ? y + 1.3 : i === ULT ? 5.6 : y, i === 6 ? -1 : 0);
      par.position.set(0.3, i === ULT ? 2.6 : y - 2.6, i === ULT ? 1.4 : 1.2);
      heroi.rotation.set(0, 0.08 * Math.sin(t * 0.8), i === 0 ? 0.12 : 0.03);
      par.rotation.copy(heroi.rotation);
      const a = i === 0 ? ss(t, cue(0, 'essa') - 0.4, cue(0, 'essa') + 0.6) : 0;
      heroi.userData.abre(a); par.userData.abre(0);
    }
    heroi.scale.setScalar(0.66 * (i === 4 ? Math.max(0.001, espera * outBack(seg(t, INI[4], 0.5), 1.4)) : 1));
    if (i === 1) {
      const a = cue(1, 'mesa'), b = cue(1, 'armario');
      mesaRam.rotation.set(0, 0.22 * Math.sin(t * 0.9), 0); mesaRam.scale.setScalar(0.5 * (1 + 0.12 * ss(t, a - 0.2, a + 0.2) * (1 - ss(t, b - 0.4, b))));
      ssd.scale.setScalar(1 + 0.12 * ss(t, b - 0.2, b + 0.2)); ssd.rotation.y = -0.2 + 0.1 * Math.sin(t);
      for (let n = 0; n < 8; n++) { const f = (t * 0.35 + n / 8) % 1; aux.position.set(-1.6 + (n % 3) * 1.6, mix(7.9, 6.1, f), 0.3); aux.rotation.set(t, t * 2, 0); aux.scale.setScalar(1.3); aux.updateMatrix(); lentos.setMatrixAt(n, aux.matrix); }
      for (let n = 0; n < 60; n++) { const f = (t * 1.6 + n / 60 * 3) % 1; aux.position.set(-2 + (n % 9) * 0.5, mix(4.0, 2.0, f), 0.3 + (n % 3) * 0.2); aux.rotation.set(0, 0, 0); aux.scale.setScalar(0.75); aux.updateMatrix(); rapidos.setMatrixAt(n, aux.matrix); }
      lentos.instanceMatrix.needsUpdate = rapidos.instanceMatrix.needsUpdate = true;
    }
    if (celulas.visible) {
      for (let n = 0; n < N; n++) { const [x, y] = POS[n], enche = i === 2 ? outCubic(seg(t, INI[2] + 0.3 + n * 0.012, 0.5)) : 1, v = Math.max(0.02, nivel(n, t) * 0.82 * enche); aux.position.set(x, y - 0.43 + v / 2, 0); aux.rotation.set(0, 0, 0); aux.scale.set(1, v, 1); aux.updateMatrix(); liq.setMatrixAt(n, aux.matrix); }
      liq.instanceMatrix.needsUpdate = true;
      const t0 = cue(3, 'recarrega') - 0.3; onda.visible = i === 3 && t >= t0; onda.position.y = 4.4 - (((t - t0) / 1.3) % 1) * 8.8;
    }
    if (i === 4) { const q = [cue(4, 'oito'), cue(4, 'dezesseis'), cue(4, 'trinta')]; caps.forEach((g, j) => { const e = outBack(seg(t, q[j] - 0.3, 0.55), 1.5); g.scale.setScalar(Math.max(e, 0.001)); g.visible = e > 0; g.rotation.y = 0.45 + 0.12 * Math.sin(t * 1.1 + j); }); }
    if (i === 5) { const c = cue(5, 'ddr'), e = inOut(seg(t, c - 0.9, 1.0)); encaixa.scale.setScalar(0.98); encaixa.position.set(0, mix(6.5, 1.68, e) - 0.25 * A.baque(t, c + 0.1, 1, 6, 9), 0); encaixa.userData.abre(0); }
  }

  const M = 540;
  function sobre(ctx, t, i) {
    if (i === 0) {
      const apaga = cue(0, 'esquece');
      entra(ctx, t, 0.1, () => { escreve(ctx, 'DESLIGOU?', M, 280, 130, '#fff'); });
      entra(ctx, t, apaga, () => escreve(ctx, 'APAGOU TUDO.', M, 410, 120, '#ff4fd0'));
      if (t > apaga + 0.3) { const a = 0.55 * ss(t, apaga + 0.3, apaga + 0.5) * (1 - ss(t, FIM(0) - 0.35, FIM(0) - 0.1)); const g = ctx.createLinearGradient(0, 480 * k, 0, 1420 * k); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.2, `rgba(0,0,0,${a})`); g.addColorStop(0.8, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 480 * k, W, 940 * k); }
    }
    if (i === 1) {
      entra(ctx, t, cue(1, 'memoria'), () => { escreve(ctx, 'MEMÓRIA RAM', M, 260, 110, '#35e0ff'); escreve(ctx, 'a mesa de trabalho do processador', M, 330, 38, '#fff', 700); });
      entra(ctx, t, cue(1, 'armario'), () => { cartao(ctx, 40, 700, 250, 90, '#ffc23d'); escreve(ctx, 'ARMÁRIO', 165, 760, 40, '#ffc23d'); });
      entra(ctx, t, cue(1, 'mesa'), () => { cartao(ctx, 40, 920, 250, 90, '#35e0ff'); escreve(ctx, 'MESA', 165, 980, 40, '#35e0ff'); });
      entra(ctx, t, cue(1, 'lento'), () => { cartao(ctx, 90, 1270, 900, 150, '#7dff6a'); ctx.textAlign = 'left'; [['RAM DDR5-6000', 96, '#35e0ff', 1325], ['SSD PCIe 5.0', 14, '#ffc23d', 1388]].forEach(([n, v, c, y]) => { const f = outCubic(seg(t, cue(1, 'lento'), 0.8)); ctx.font = `700 ${30 * k}px Inter`; ctx.fillStyle = '#fff'; ctx.fillText(n, 120 * k, y * k); ctx.fillStyle = c; ctx.fillRect(400 * k, (y - 28) * k, 400 * f * v / 96 * k, 32 * k); ctx.fillText(v + ' GB/s', (415 + 400 * f * v / 96) * k, y * k); }); });
    }
    if (i === 2) {
      entra(ctx, t, INI[2] + 0.1, () => { escreve(ctx, 'BILHÕES DE', M, 270, 92); escreve(ctx, 'POTINHOS DE ENERGIA', M, 360, 70, '#35e0ff'); });
      for (const [p, txt, sub, x, c] of [['cheio', 'CHEIO = 1', 'com carga', 290, '#35e0ff'], ['vazio', 'VAZIO = 0', 'sem carga', 790, '#9fb4c8']]) entra(ctx, t, cue(2, p), () => { cartao(ctx, x - 220, 1270, 440, 130, c); escreve(ctx, txt, x, 1335, 60, c); escreve(ctx, sub, x, 1382, 30, '#fff', 700); });
    }
    if (i === 3) {
      entra(ctx, t, cue(3, 'vazam'), () => escreve(ctx, 'ELES VAZAM', M, 290, 110, '#ffc23d'), cue(3, 'recarrega'));
      entra(ctx, t, cue(3, 'recarrega'), () => { escreve(ctx, 'RECARGA', M, 250, 100, '#7dff6a'); escreve(ctx, '15+ vezes por segundo', M, 345, 62); escreve(ctx, 'DDR4: a cada 64 ms', M, 410, 32, '#a9c8d8', 700); });
    }
    if (i === 4) {
      entra(ctx, t, INI[4] + 0.1, () => escreve(ctx, 'QUANTA RAM?', M, 270, 104));
      [['oito', '8 GB', 'o mínimo', '#ffc23d', 9.0], ['dezesseis', '16 GB', 'o padrão', '#35e0ff', 5.8], ['trinta', '32 GB', 'jogar e editar', '#7dff6a', 2.6]].forEach(([p, gb, sub, c, y]) => entra(ctx, t, cue(4, p), () => { const q = naTela(camera, W, H, [0, y, 0]), py = q.y / k + 52; cartao(ctx, 140, py, 800, 100, c); ctx.textAlign = 'left'; ctx.fillStyle = c; ctx.font = `900 ${62 * k}px Inter`; ctx.fillText(gb, 175 * k, (py + 72) * k); ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.font = `700 ${40 * k}px Inter`; ctx.fillText(sub, 905 * k, (py + 66) * k); }));
    }
    if (i === 5) {
      entra(ctx, t, INI[5] + 0.1, () => { escreve(ctx, 'QUEM DECIDE:', M, 260, 70, '#a9c8d8'); escreve(ctx, 'A PLACA-MÃE', M, 350, 104); }, cue(5, 'mire') - 0.1);
      entra(ctx, t, cue(5, 'ddr'), () => { cartao(ctx, 100, 420, 420, 90, '#9fb4c8'); escreve(ctx, 'DDR4', 310, 483, 52); cartao(ctx, 560, 420, 420, 90, '#35e0ff'); escreve(ctx, 'DDR5', 770, 483, 52, '#35e0ff'); }, cue(5, 'mire') - 0.1);
      entra(ctx, t, cue(5, 'mire'), () => { escreve(ctx, 'PONTO IDEAL', M, 220, 60, '#a9c8d8'); escreve(ctx, 'DDR5-6000', M, 350, 130, '#35e0ff'); escreve(ctx, 'CL30 · kit 2 × 16 GB', M, 440, 56, '#ffe14a'); });
    }
    if (i === 6) {
      entra(ctx, t, INI[6] + 0.1, () => { escreve(ctx, 'NÃO COMPRE', M, 260, 100); escreve(ctx, 'O QUE NÃO USA', M, 365, 88, '#ffe14a'); });
      entra(ctx, t, cue(6, 'cara'), () => escreve(ctx, 'memória está cara em 2026', M, 450, 48, '#ff8ad9', 700));
    }
  }
  return { cams, estado, sobre, legendaY: i => i === 1 || i === 2 ? 1540 : i === 4 ? 1590 : 1500, veu: i => i === 1 ? 460 : 600 };
}
