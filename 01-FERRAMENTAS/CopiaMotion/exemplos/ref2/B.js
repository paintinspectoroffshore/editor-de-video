// Cópia da ref. 2, 12,6–15,4 s: artigo claro (contador, etiqueta Jev, gráfico de pontos que vira Figura 2, grades, barra do navegador).
import { $, clamp, lerp, ease, suave, prog, rnd, legenda, grupos } from '/m/comum.js';

const INI = 12.6;
const LEG = grupos([
  [12.5, 13.5, ['A@12.58 *blogger@12.66', 'worked@13.15 out@13.4']],
  [13.5, 14.4, ['how@13.5 Jev@13.8 is@14.08 built@14.18']],
  [14.4, 16, ['and@14.42 *posted@14.82', 'it@15.1 online,@15.26']],
]);
// pontos do gráfico: q em 0..1500, ms em 0..1200
const PTS = Array.from({ length: 110 }, (_, i) => {
  const q = Math.pow(rnd(i + 1), .9) * 1500, base = 60 + q * .3 + Math.pow(q / 1500, 3) * 260;
  const out = rnd(i + 7) > .9 ? rnd(i + 9) * 600 : 0;
  return { q, ms: Math.min(1180, base + (rnd(i + 3) - .4) * 160 + out), t0: 12.95 + rnd(i + 11) * 1.0 };
});
const X = (q) => 440 + q / 1500 * 420, Y = (ms) => 1518 - ms / 1200 * 386;

function grafico(t, op) {
  if (op <= 0) return '';
  let s = '';
  [1200, 1000, 800, 600, 400, 200, 0].forEach((v) => { const y = Y(v); s += `<line x1="440" x2="900" y1="${y}" y2="${y}" stroke="#e3dfd6" stroke-width="2"/><text x="415" y="${y + 10}" text-anchor="end" font-family="MO" font-size="30" fill="#6a6a70">${v}</text>`; });
  [[0, '0'], [500, '500'], [1000, '1,000'], [1500, '1,500']].forEach(([q, l]) => { s += `<text x="${X(q)}" y="1560" text-anchor="middle" font-family="MO" font-size="30" fill="#6a6a70">${l}</text>`; });
  s += `<text x="425" y="1110" font-family="MO" font-size="30" letter-spacing="3" fill="#55555a">SERVER TIME (MS)</text><text x="713" y="1602" text-anchor="middle" font-family="MO" font-size="30" letter-spacing="5" fill="#55555a">QUESTIONS</text>`;
  PTS.forEach((p) => {
    const k = prog(t, p.t0, .35); if (k <= 0) return;
    const e = ease(k), x = X(p.q), y = lerp(Y(p.ms) - 520, Y(p.ms), e);
    if (k < 1) s += `<line x1="${x}" x2="${x}" y1="${y - 90 * (1 - e)}" y2="${y}" stroke="#b9b6b0" stroke-width="1.5" opacity="${1 - e}"/>`;
    s += `<g transform="translate(${x} ${y})" stroke="#8b8b90" stroke-width="2.4"><line x1="-7" y1="-7" x2="7" y2="7"/><line x1="7" y1="-7" x2="-7" y2="7"/></g>`;
  });
  const m = prog(t, 13.95, .3);
  if (m > 0) {
    const med = [[0, 70], [200, 110], [400, 150], [600, 210], [800, 300], [1000, 420], [1200, 500], [1350, 430], [1500, 610]];
    const d = med.map(([q, v], i) => `${i ? 'L' : 'M'}${X(q)} ${Y(v)}`).join(' ');
    s += `<path d="${d}" stroke="#7b6aa8" stroke-width="4" fill="none" stroke-dasharray="900" stroke-dashoffset="${900 * (1 - m)}"/>${med.map(([q, v]) => `<circle cx="${X(q)}" cy="${Y(v)}" r="5" fill="#7b6aa8" opacity="${m}"/>`).join('')}
    <text x="905" y="${Y(610) - 22}" font-family="MO" font-size="30" fill="#8f7fbd" opacity="${m}">median</text><text x="905" y="${Y(610) + 16}" font-family="MO" font-size="30" fill="#8f7fbd" opacity="${m}">610 ms</text>
    <text x="384" y="1660" font-family="IN" font-weight="500" font-size="31" fill="#9a9aa0" opacity="${m}">× Grey crosses are individual requests</text>`;
  }
  return `<g opacity="${op}">${s}</g>`;
}
function grade(cols, rows, w, h, gap, cores, seed, op) {
  let s = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = r * cols + c; s += `<i style="position:absolute;left:${c * (w + gap)}px;top:${r * (h + gap)}px;width:${w}px;height:${h}px;background:${cores[Math.floor(rnd(seed + i) * cores.length)]};opacity:${clamp(op * 3 - rnd(seed + i * 3) * 2)}"></i>`; }
  return s;
}

window.seek = (tt) => {
  const t = tt + INI;
  // fundo escuro com meio-tom magenta (denso perto do papel)
  $('fundo').innerHTML = `<div style="position:absolute;inset:0;background:#0d0a0f"></div><div style="position:absolute;left:0;top:260px;width:1080px;height:290px;background:radial-gradient(circle,#8a2a66 2.2px,transparent 2.8px) 0 0/9px 9px;-webkit-mask:linear-gradient(transparent,rgba(0,0,0,.35) 40%,#000)"></div>`;
  const conta = Math.round(10000 * Math.pow(prog(t, 12.75, 1.2), .82));
  const curto = Math.round(1500 * prog(t, 13.32, .85));
  const oTop = 1 - prog(t, 14.68, .2);            // contador + etiqueta saem quando entra o navegador
  const oG = prog(t, 12.95, .2) * (1 - prog(t, 14.12, .22));
  const fig = prog(t, 14.12, .3);                  // gráfico vira miniatura
  const sh = prog(t, 14.25, .3);                   // "The shared state"
  const urlTxt = 'archerhume.com/posts/jev', url = urlTxt.slice(0, Math.floor(clamp((t - 14.78) * 45, 0, urlTxt.length)));
  const nav = prog(t, 14.72, .25);
  const verde = prog(t, 14.4, .12) * (1 - prog(t, 14.62, .12));
  let html = `<div style="position:absolute;left:0;top:540px;width:1080px;height:1400px;background:#f6f3ee;color:#1b1b1e;overflow:hidden">
   <div style="position:absolute;left:0;top:0;width:1080px;height:73px;background:#ece8e2;opacity:${nav};transform:translateY(${(1 - nav) * -30}px);border-bottom:1.5px solid #ddd8cf">
    <i style="position:absolute;left:86px;top:27px;width:19px;height:19px;border-radius:50%;background:#ff5f57"></i><i style="position:absolute;left:115px;top:27px;width:19px;height:19px;border-radius:50%;background:#febc2e"></i><i style="position:absolute;left:144px;top:27px;width:19px;height:19px;border-radius:50%;background:#28c840"></i>
    <div style="position:absolute;left:190px;top:14px;width:805px;height:46px;border-radius:11px;background:#fff;font:500 31px IN;color:#222;padding:6px 18px">🔒 ${url}<span style="display:inline-block;width:2px;height:30px;background:#222;vertical-align:-5px;opacity:${Math.floor(t * 3) % 2}"></span></div></div>
   <div style="position:absolute;left:91px;top:100px;opacity:${nav};font:700 36px IN"><span style="color:#2f7cf6">◢</span> archerhume</div>
   <div style="position:absolute;right:62px;top:104px;opacity:${nav};font:500 33px IN;color:#333;word-spacing:30px">Home <u style="text-underline-offset:10px">Posts</u> About</div>
   <div style="position:absolute;left:91px;top:12px;opacity:${oTop * prog(t, 12.75, .1)};font:500 76px MO;letter-spacing:-1px">${conta.toLocaleString('en-US')}</div>
   <div style="position:absolute;left:93px;top:98px;opacity:${oTop * prog(t, 12.75, .1)};font:500 32px MO;color:#77777d">API calls</div>
   <div style="position:absolute;left:91px;top:151px;width:340px;height:16px;opacity:${oTop * prog(t, 12.8, .1) * (1 - prog(t, 13.7, .2))};background:repeating-linear-gradient(90deg,#3a3a3f 0 3px,#9c9ca1 3px 5px,#5d5d62 5px 9px,#c9c9cc 9px 11px)"></div>
   <div style="position:absolute;left:432px;top:6px;width:572px;height:162px;opacity:${oTop};transform:translateY(${(1 - ease(prog(t, 12.6, .25))) * -60}px);box-shadow:8px 10px 0 rgba(0,0,0,.18),0 12px 30px rgba(0,0,0,.25);border-left:3px solid #2a1824;border-bottom:3px solid #2a1824">
    <div style="height:57px;background:#1e1b22;font:500 30px MO;color:#fff;padding:8px 18px">api.typesafe.ai<span style="color:#e86ab4">/v1/systemone</span></div>
    <div style="height:105px;background:radial-gradient(circle,rgba(70,0,40,.35) 1.6px,transparent 2.1px) 0 0/8px 8px,linear-gradient(#ea5daa,#dd4c9e);position:relative"><b style="position:absolute;left:18px;top:14px;font:800 66px IT;color:#1a0b14;letter-spacing:-2px">Jev</b><span style="position:absolute;right:20px;bottom:16px;font:500 30px MO;color:#1a0b14">closed weights</span></div></div>
   <div style="position:absolute;left:91px;top:182px;font:400 80px SE;letter-spacing:-.5px;white-space:nowrap">Jev’s Architecture Unmasked</div>
   <div style="position:absolute;left:91px;top:280px;width:900px;font:500 33px/45px IN;color:#3c3c40">I probed Jev with 10,000 API calls to work out<br><span style="text-decoration:${t > 14.45 ? 'underline' : 'none'};text-underline-offset:7px;text-decoration-thickness:3px">roughly</span> how it’s built, and why most of the grifter<br>takes on X are completely wrong.</div>
   <div style="position:absolute;left:91px;top:438px;font:500 30px MO;color:#55555a;display:flex;gap:18px;align-items:center"><span style="border:2px solid #b9b4aa;border-radius:22px;padding:2px 16px;letter-spacing:4px">ESSAY</span>${t > 14.85 ? '17 September 2026 <span style="color:#aaa">·</span> ' : ''}28 min read</div>
   <div style="position:absolute;left:60px;top:500px;width:960px;height:2px;background:#ddd8cf"></div>
   <div style="opacity:${oG};position:absolute;left:0;top:0">
    <div style="position:absolute;left:91px;top:510px;font:400 46px SE;color:#7b6aa8;white-space:nowrap">More questions</div>
    <div style="position:absolute;left:91px;top:566px;font:500 31px IN;color:#66666b">short state</div>
    <div style="position:absolute;left:91px;top:612px;font:700 66px IN">${curto.toLocaleString('en-US')}</div>
    <div style="position:absolute;left:91px;top:690px;font:500 31px/42px IN;color:#66666b">questions in<br>one request</div></div>`;
  // Figura 2 e estado compartilhado
  if (fig > 0) {
    html += `<div style="position:absolute;left:80px;top:518px;width:262px;height:228px;background:#fff;border-radius:6px;box-shadow:0 6px 18px rgba(0,0,0,.15);opacity:${fig};transform:scale(${lerp(1.6, 1, ease(fig))});transform-origin:100% 0">
      <svg width="262" height="228" viewBox="380 1080 560 560">${grafico(15, 1)}</svg></div>
     <div style="position:absolute;left:91px;top:768px;opacity:${prog(t, 14.2, .2)};font:500 31px/42px IN;color:#3c3c40"><b style="color:#1b1b1e">Figure 2.</b><br><b style="color:#1b1b1e">1,500 questions</b><br>still return in a<br>few hundred<br>milliseconds.</div>
     <svg style="position:absolute;left:0;top:0" width="1080" height="1400"><path d="M342 640 C370 640 375 690 398 690" stroke="#c9c5bd" stroke-width="2" fill="none" opacity="${fig}"/></svg>`;
  }
  if (sh > 0) {
    const g3 = prog(t, 14.45, .3), lab = prog(t, 14.6, .2), pr = prog(t, 14.7, .3);
    html += `<div style="position:absolute;left:398px;top:518px;width:600px;text-align:center;opacity:${sh}">
      <div style="font:500 30px MO;letter-spacing:8px;color:#55555a">THE SHARED STATE</div>
      <div style="font:400 40px/42px SE;margin-top:8px">My payouts have <span style="background:rgba(120,190,150,${.55 * verde})">failed three times.</span><br>The bank says <span style="background:rgba(120,190,150,${.55 * verde})">everything is fine.</span></div></div>
     <div style="position:absolute;left:398px;top:662px;width:600px;height:130px">${grade(12, 4, 45, 26, 5, ['#a9d0b9', '#6fb08c', '#3f8a67', '#d3e7da', '#8cc2a3'], 3, sh)}</div>
     <svg style="position:absolute;left:0;top:0" width="1080" height="1400" opacity="${g3}">${[455, 520, 680, 735, 880, 950].map((x, i) => `<path d="M${x} 792 C${x} 812 ${[490, 490, 690, 690, 900, 900][i]} 812 ${[490, 490, 690, 690, 900, 900][i]} 830" stroke="#9a968e" stroke-width="1.6" fill="none"/>`).join('')}</svg>
     <div style="position:absolute;left:398px;top:832px;width:185px;height:50px">${grade(8, 3, 19, 13, 4, ['#c7b7de', '#a58dcb', '#8c73b8', '#e0d6ee'], 40, g3)}</div>
     <div style="position:absolute;left:598px;top:832px;width:185px;height:50px">${grade(8, 3, 19, 13, 4, ['#e2b9a4', '#cc8a6a', '#b86a4a', '#f0d5c6'], 70, g3)}</div>
     <div style="position:absolute;left:808px;top:832px;width:185px;height:50px">${grade(8, 3, 19, 13, 4, ['#bac8e0', '#8fa3c9', '#6f86b5', '#dbe3f0'], 99, g3)}</div>
     <div style="position:absolute;left:398px;top:893px;width:600px;display:flex;justify-content:space-between;font:400 34px SE;opacity:${lab}"><span style="color:#7d63b0">Which team?</span><span style="color:#b5603f">Escalate?</span><span style="color:#5872a8">How urgent?</span></div>
     <div style="position:absolute;left:398px;top:960px;width:600px;text-align:center;font:500 30px MO;letter-spacing:3px;color:#77777d;opacity:${pr}">Probability readout</div>
     <div style="position:absolute;left:398px;top:1012px;width:600px;opacity:${pr}">${[[0, '#7d63b0', [.85, .04, .3]], [210, '#b5603f', [.45, .8, .04]], [410, '#5872a8', [.2, .04, .75]]].map(([x, c, v]) => v.map((k, j) => `<i style="position:absolute;left:${x}px;top:${j * 34}px;width:180px;height:6px;background:#e4e0d8"></i><i style="position:absolute;left:${x}px;top:${j * 34}px;width:${180 * k * pr}px;height:6px;background:${c}"></i>`).join('')).join('')}</div>
     <div style="position:absolute;left:330px;top:1180px;width:700px;font:500 31px/42px IN;color:#55555a;opacity:${prog(t, 14.72, .25)}">Fig 3. Proposed decision-model representation. The message is encoded into the green grid. Each coloured grid builds in parallel.</div>`;
  }
  html += `</div><svg style="position:absolute;left:0;top:540px" width="1080" height="1400" viewBox="0 540 1080 1400">${grafico(t, oG * (1 - fig))}</svg>`;
  $('cena').innerHTML = html;
  $('vin').style.background = '';
  legenda(t, LEG);
};
