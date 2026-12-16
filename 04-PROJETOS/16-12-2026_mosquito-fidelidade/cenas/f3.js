// REF 9,9 s · número gigante sobre a página real da OMS, mosquito cheio de sangue na quina
import { mosquito, por } from './mosquito.js';
export default async K => {
  const { E, H, mix, prog } = K, m = mosquito(K, { sangue: 1, esc: .7 }), oms = await K.imagem('assets/oms.jpg'), X = 90, Y0 = 652, W = 902, A = 730, tN = K.t('seiscentas') - .1;
  const c = document.createElement('canvas'); c.width = W * 1.5; c.height = A * 1.5; const q = c.getContext('2d'); q.scale(1.5, 1.5); q.fillStyle = '#fff'; q.fillRect(0, 0, W, A); q.fillStyle = '#e9ebee'; q.fillRect(0, 0, W, 60);
  q.strokeStyle = '#5c6268'; q.lineWidth = 3; q.beginPath(); q.moveTo(36, 22); q.lineTo(27, 31); q.lineTo(36, 40); q.moveTo(70, 22); q.lineTo(79, 31); q.lineTo(70, 40); q.stroke(); q.beginPath(); q.arc(118, 31, 9, .6, 6); q.stroke(); q.fillStyle = '#fff'; q.beginPath(); q.roundRect(160, 11, 700, 40, 20); q.fill(); q.strokeRect(180, 30, 13, 11); q.beginPath(); q.arc(186.5, 29, 5, Math.PI, 0); q.stroke(); q.fillStyle = '#2b3036'; q.font = '500 23px Inter'; q.fillText('who.int/news-room/fact-sheets/detail/malaria', 206, 39);
  q.drawImage(oms, 24, 60, W - 48, (W - 48) * oms.height / oms.width);
  return {
    poeira: .8,
    palco(g, t, p) {
      let G = g.createRadialGradient(330, 600, 0, 330, 600, 620); G.addColorStop(0, 'rgba(70,56,40,.6)'); G.addColorStop(1, 'rgba(10,8,6,0)'); g.fillStyle = G; g.fillRect(0, 300, 1080, 1000);
      const s = E(t, 0, .5), esc = prog(t, tN - .35, .35), y = mix(Y0 + 820, Y0, s), z = mix(1, 1.018, p); g.save(); g.translate(540, 1010); g.scale(z, z); g.translate(-540, -1010);
      g.save(); g.shadowColor = '#000'; g.shadowBlur = 50; g.beginPath(); g.roundRect(X, y, W, A, 26); g.fillStyle = '#000'; g.fill(); g.restore();
      g.save(); g.beginPath(); g.roundRect(X, y, W, A, 26); g.clip(); if (s < .95) g.filter = `blur(${(1 - s) * 18}px)`; g.drawImage(c, X, y, W, A); g.filter = 'none'; g.fillStyle = `rgba(1,1,2,${mix(.12, .856, esc)})`; g.fillRect(X, y, W, A); g.fillStyle = `rgba(0,0,0,${.30 * esc})`; g.fillRect(X + 24, y + 60, W - 48, 381); g.fillStyle = `rgba(255,255,255,${.012 * esc})`; g.fillRect(X, y, W, 60); g.restore();
      g.strokeStyle = 'rgba(255,255,255,.10)'; g.lineWidth = 2; g.beginPath(); g.roundRect(X, y, W, A, 26); g.stroke();
      const v = E(t, .35, .55), bx = mix(1300, 866, v), by = mix(330, 566, v) - (1 - v) * Math.sin(t * 9) * 20; por(g, m, bx, by, 302, { rot: mix(.3, .02, v), luz: 1.12 }); g.restore();
    },
    hud(g, t) { if (t < tN) return; const [v, vel] = H.contar(t, tN, 0, 634000, .95); H.contador(g, v, vel, 540, 1058, { tam: 227, a: prog(t, tN, .08) }); },
    ponto: () => [866, 566],
  };
};
