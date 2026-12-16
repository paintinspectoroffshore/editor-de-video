// REF 5,8 s · "É o mosquito.": Anopheles pousado na pele, luz de cima, rótulo
import { mosquito, por } from './mosquito.js';
export default async K => {
  const { mix, E, H, prog, acaso, lim } = K, m = mosquito(K, {}), pele = await K.imagem('assets/pele.jpg');
  const R = 2050, cy = x => 1172 + R - Math.sqrt(R * R - (x - 520) ** 2), r = acaso(6);
  const pelos = Array.from({ length: 120 }, () => ({ x: r() * 1180 - 50, d: r() * 46, L: 34 + r() * 52, a: -1.15 + r() * .5, w: .9 + r() * 1.1, f: r() * 7 }));
  // pele: a textura acompanha a curva do braço e vai até a borda de baixo + sombra do mosquito + borda iluminada
  const c = document.createElement('canvas'); c.width = 1400; c.height = 1000; const q = c.getContext('2d');
  q.save(); q.beginPath(); q.moveTo(0, 1000); for (let x = 0; x <= 1400; x += 10) q.lineTo(x, cy(x - 160) - 1140); q.lineTo(1400, 1000); q.clip();
  for (let x = 0; x < 1400; x += 2) q.drawImage(pele, x + 60, 0, 2.5, 900, x, cy(x - 160) - 1140, 2.5, 900);
  q.filter = 'blur(13px)'; q.fillStyle = 'rgba(24,3,0,.3)'; for (const [x, y, w, h] of [[720, 130, 330, 24], [268, 92, 46, 12], [800, 62, 60, 13], [1112, 96, 62, 13]]) { q.beginPath(); q.ellipse(x, y, w, h, 0, 0, 7); q.fill(); } q.filter = 'none';
  q.restore(); q.strokeStyle = 'rgba(255,206,182,.8)'; q.lineWidth = 3; q.filter = 'blur(1px)'; q.beginPath(); for (let x = 0; x <= 1400; x += 10) q.lineTo(x, cy(x - 160) - 1139); q.stroke(); q.filter = 'none';
  const tR = K.t('mosquito') - .16;
  return {
    poeira: .45, baseCheia: 1, grade: .15,
    palco(g, t, p, dur) {
      const z = mix(1.03, 1.0, p), e = E(t, 0, .45), pouso = mix(-70, 0, e);
      g.save(); g.translate(540, 1150); g.scale(z, z); g.translate(-540 + mix(8, -8, p), -1150);
      let G = g.createRadialGradient(250, 560, 0, 250, 560, 900); G.addColorStop(0, 'rgba(62,48,34,.62)'); G.addColorStop(1, 'rgba(10,8,6,0)'); g.fillStyle = G; g.fillRect(-100, 300, 1300, 1000);
      G = g.createRadialGradient(950, 800, 0, 950, 800, 420); G.addColorStop(0, 'rgba(16,26,40,.6)'); G.addColorStop(1, 'rgba(10,14,20,0)'); g.fillStyle = G; g.fillRect(300, 300, 900, 1000);
      const fio = k => { for (const h of pelos) if ((h.d > 18) === k) { const x = h.x, y = cy(x) + (k ? h.d * .6 : -1), a = h.a + Math.sin(t * 1.4 + h.f) * .04; g.strokeStyle = k ? 'rgba(120,74,60,.5)' : 'rgba(196,158,138,.5)'; g.lineWidth = h.w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * h.L * .3, y + Math.sin(a) * h.L * .9, x + h.L * .62, y + Math.sin(a) * h.L * .94); g.stroke(); } };
      fio(false); g.drawImage(c, -160, 1140); fio(true);
      por(g, m, 537, 905 + pouso, 1080, { rot: mix(-.05, 0, e) + Math.sin(t * 2.1) * .0025, luz: 1.08 });
      g.restore();
    },
    hud(g, t) { H.rotulo(g, 'ANOPHELES', [358, 832], 130, 655, t, tR, 1e3, { tam: 38 }); },
    ponto: () => [328, 1010],
  };
};
