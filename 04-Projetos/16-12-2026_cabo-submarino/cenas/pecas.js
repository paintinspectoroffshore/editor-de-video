// Peças do mundo "cabo submarino" usadas em mais de uma cena
export default K => {
  const { THREE, mat, mundo, sinal } = K, P = {};
  P.celular = (linhas, { recebido = false } = {}) => {
    const g = new THREE.Group(), f = new THREE.Shape(), w = .56, h = 1.16, r = .13;
    f.moveTo(-w + r, -h); f.lineTo(w - r, -h); f.quadraticCurveTo(w, -h, w, -h + r); f.lineTo(w, h - r); f.quadraticCurveTo(w, h, w - r, h); f.lineTo(-w + r, h); f.quadraticCurveTo(-w, h, -w, h - r); f.lineTo(-w, -h + r); f.quadraticCurveTo(-w, -h, -w + r, -h);
    g.add(mundo.malha(new THREE.ExtrudeGeometry(f, { depth: .09, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 4, curveSegments: 12 }), mat.metal(0x9aa0a8, .28), [0, 0, -.06]));
    const tx = mat.desenhada(512, 1060, (c, W, H) => {
      c.fillStyle = '#10161d'; c.fillRect(0, 0, W, H); c.fillStyle = '#222c37'; c.fillRect(0, 0, W, 150); c.fillStyle = '#56616d'; c.beginPath(); c.arc(70, 92, 34, 0, 7); c.fill();
      c.fillStyle = '#e8edf2'; c.font = '600 38px Inter'; c.fillText(recebido ? 'Filho' : 'Mãe', 124, 92); c.fillStyle = '#8b96a1'; c.font = '400 26px Inter'; c.fillText('online', 124, 128);
      const b = (s, x, y, w, cor, t) => { c.fillStyle = cor; c.beginPath(); c.roundRect(x, y, w, 96, 26); c.fill(); c.fillStyle = t || '#dfe6ec'; c.font = '600 35px Inter'; c.fillText(s, x + 28, y + 60); };
      b('Avisa quando chegar', recebido ? 72 : 24, 240, 410, '#2c3946'); linhas.forEach((s, i) => b(s, recebido ? 24 : 148, 380 + i * 120, 340, '#E6EBEF', '#10161c')); c.fillStyle = '#1a222b'; c.beginPath(); c.roundRect(30, 940, 452, 76, 38); c.fill();
    });
    const s = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 2.2), new THREE.MeshBasicMaterial({ map: tx, color: 0xffffff })); s.position.z = .062; g.add(s); g.userData.tela = s; return g;
  };
  P.preto = () => mat.borracha(0x1b1e22, { roughness: .42 });
  P.areia = (o = {}) => mundo.terreno({ w: 34, d: 34, altura: .55, escala: .35, cor: 0x3f4543, ...o });
  P.neve = (o = {}) => mundo.particulas({ n: 420, caixa: [10, 8, 9], cor: 0x9fb4c4, tam: 3.2, deriva: [.06, -.05, .02], a: .55, ...o });
  P.pedras = (n, area, altura, s = 3) => {
    const g = new THREE.Group(), r = K.acaso(s), m = mat.fosco(0x343a3b, .95, { relevo: 2 });
    for (let i = 0; i < n; i++) {
      const q = new THREE.SphereGeometry(.1 + r() ** 3 * .6, 36, 24), p = q.attributes.position;
      for (let k = 0; k < p.count; k++) { const f = .7 + .6 * K.fbm(p.getX(k) * 4 + i, p.getY(k) * 4, p.getZ(k) * 4, 3); p.setXYZ(k, p.getX(k) * f, p.getY(k) * f * .65, p.getZ(k) * f); }
      q.computeVertexNormals(); const x = (r() - .5) * area[0], z = (r() - .5) * area[1] + (area[2] || 0); g.add(mundo.malha(q, m, [x, altura(x, z), z], [0, r() * 6, 0]));
    }
    return g;
  };
  // superfície do mar em movimento
  P.mar = (w = 26, d = 18, n = 110, y = 0) => {
    const q = new THREE.PlaneGeometry(w, d, n, n); q.rotateX(-Math.PI / 2); const b = q.attributes.position.array.slice(), m = new THREE.Mesh(q, new THREE.MeshStandardMaterial({ color: 0x0b1216, roughness: .22, metalness: .35, envMapIntensity: .9, side: 2 })); m.position.y = y; m.receiveShadow = true;
    m.altura = (x, z, t) => .11 * Math.sin(x * 1.5 + t * 1.3) + .09 * Math.sin(z * 2.1 - t * 1.1 + x * .6) + .16 * (K.fbm(x * 1.1 + t * .35, z * 1.1, t * .3, 3) - .5);
    m.estado = t => { const a = q.attributes.position; for (let i = 0; i < a.count; i++) a.setY(i, m.altura(b[i * 3], b[i * 3 + 2], t)); a.needsUpdate = true; q.computeVertexNormals(); }; return m;
  };
  // esvazia um grupo refeito a cada quadro (cabo que se mexe)
  P.esvazia = (g, fixo) => { while (g.children.length) { const o = g.children[0]; g.remove(o); o.geometry.dispose(); if (o.material !== fixo) o.material.dispose(); } };
  P.ponto = (tam = .9) => sinal.brilho(K.T.cor.sinal, tam); return P;
};
