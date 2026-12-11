// Estrada synthwave em wireframe neon: grade magenta correndo até um sol listrado, montanhas de linhas nos lados,
// palmeiras em silhueta e uma fita cassete de arestas neon que sobe do horizonte e gira. Título cromado anos 80.
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto, texCanvas } from './lib.js';

const E = await criar({ dur: 9, fps: 24, fov: 40, sub: 10, bloom: 1.25, expo: 1.0, vig: 0.42, env: 0.2, contraste: 0.2 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#ff4fa3'], [0.18, '#7a1f8f'], [0.5, '#24083f'], [1, '#07020f']], 0.5, 0.58, 0.9);
const VEL = 9; // unidades por segundo que a grade corre

// ---------- chão: malha deslocada no shader (vale plano no meio, montanhas nos lados) + grade com antisserrilhado ----------
const GLSL_RUIDO = `
  float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float rn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h2(i), h2(i + vec2(1,0)), f.x), mix(h2(i + vec2(0,1)), h2(i + vec2(1,1)), f.x), f.y); }
  float relevo(vec2 p){ float m = smoothstep(5.0, 16.0, abs(p.x)); float n = rn(p * 0.16) * 0.65 + rn(p * 0.37) * 0.35; return m * pow(n, 1.6) * 13.0; }`;
const chaoMat = new THREE.ShaderMaterial({ extensions: { derivatives: true }, uniforms: { off: { value: 0 }, brilho: { value: 1 } },
  vertexShader: GLSL_RUIDO + `uniform float off; varying vec2 vG; varying float vH, vD;
    void main(){ vec3 p = position; vec2 g = vec2(p.x, p.z - off); p.y = relevo(g); vG = g; vH = p.y; vec4 mv = modelViewMatrix * vec4(p, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: `uniform float brilho; varying vec2 vG; varying float vH, vD;
    float linha(vec2 c, float esp){ vec2 g = abs(fract(c - 0.5) - 0.5) / fwidth(c); return 1.0 - min(min(g.x, g.y) / esp, 1.0); }
    void main(){
      float l = linha(vG / 2.0, 1.3);
      float estrada = 1.0 - step(4.2, abs(vG.x));
      float faixa = (1.0 - smoothstep(0.08, 0.14, abs(vG.x))) * step(0.5, fract(vG.y / 6.0)) * estrada;
      float bordaE = (1.0 - smoothstep(0.05, 0.12, abs(abs(vG.x) - 4.2)));
      vec3 corL = mix(vec3(1.0, 0.18, 0.75), vec3(0.2, 0.9, 1.0), smoothstep(2.0, 11.0, vH));
      vec3 c = vec3(0.025, 0.0, 0.05) + corL * l * 2.2 * brilho + vec3(1.0, 0.8, 0.35) * faixa * 2.5 + vec3(0.25, 0.95, 1.0) * bordaE * 3.0;
      float nevoa = smoothstep(25.0, 105.0, vD);
      c = mix(c, vec3(0.55, 0.08, 0.45), nevoa * 0.85);
      gl_FragColor = vec4(c, 1.0); }` });
const chaoG = new THREE.PlaneGeometry(90, 130, 180, 260); chaoG.rotateX(-Math.PI / 2); chaoG.translate(0, 0, -55);
scene.add(new THREE.Mesh(chaoG, chaoMat));

// ---------- sol listrado (shader) + halo ----------
const solMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform float t; varying vec2 vUv; void main(){ vec2 p = vUv - 0.5; float r = length(p); if (r > 0.5) discard;
    float y = vUv.y; vec3 c = mix(vec3(1.0, 0.12, 0.55), vec3(1.0, 0.85, 0.25), smoothstep(0.1, 0.85, y)) * 2.4;
    float faixa = 0.0; if (y < 0.55) { float k = (0.55 - y) / 0.55; float per = fract(y * 11.0 + t * 0.5); faixa = step(per, 0.18 + k * 0.55); }
    if (faixa > 0.5) discard; float aa = smoothstep(0.5, 0.49, r); gl_FragColor = vec4(c, aa); }` });
const sol = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), solMat); sol.position.set(0, 11, -108); scene.add(sol);
const halo = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, map: texCanvas(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,90,170,0.55)'); g.addColorStop(0.4, 'rgba(255,60,150,0.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }) }));
halo.position.set(0, 11, -110); scene.add(halo);
// estrelas
const rr = sem(31); const est = []; for (let i = 0; i < 700; i++) est.push((rr() - 0.5) * 260, 14 + rr() * 70, -100 - rr() * 20);
const estG = new THREE.BufferGeometry(); estG.setAttribute('position', new THREE.Float32BufferAttribute(est, 3));
scene.add(new THREE.Points(estG, new THREE.PointsMaterial({ color: new THREE.Color(1.6, 1.4, 2.0), size: 0.35, transparent: true, opacity: 0.8 })));

// ---------- palmeiras em silhueta com borda neon (cartões que correm com a grade) ----------
const palmaTex = texCanvas(512, 1024, (x, w, h) => {
  const tronco = (lw, cor) => { x.strokeStyle = cor; x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); x.moveTo(w * 0.5, h); x.bezierCurveTo(w * 0.46, h * 0.7, w * 0.62, h * 0.45, w * 0.56, h * 0.3); x.stroke(); };
  const folhas = (lw, cor) => { x.strokeStyle = cor; x.lineWidth = lw; for (let i = 0; i < 9; i++) { const a = -Math.PI + i / 8 * Math.PI * 1.05 - 0.05; x.beginPath(); x.moveTo(w * 0.56, h * 0.3); x.quadraticCurveTo(w * 0.56 + Math.cos(a) * 160, h * 0.3 + Math.sin(a) * 120 - 40, w * 0.56 + Math.cos(a) * 240, h * 0.3 + Math.sin(a) * 60 + 90); x.stroke(); } };
  tronco(46, '#ff3fb0'); folhas(30, '#ff3fb0'); tronco(34, '#0b0215'); folhas(20, '#0b0215');
});
const palmMat = new THREE.MeshBasicMaterial({ map: palmaTex, transparent: true, depthWrite: false, color: new THREE.Color(1.6, 1.6, 1.6) });
const palmas = [];
for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(5, 10), palmMat); const lado = i % 2 ? 1 : -1; m.userData = { x: lado * (6.2 + rr() * 1.5), z0: -i * 9 - rr() * 3, s: 0.85 + rr() * 0.4 }; m.scale.setScalar(m.userData.s); scene.add(m); palmas.push(m); }

// ---------- fita cassete: corpo escuro + arestas neon (EdgesGeometry) ----------
const fita = new THREE.Group(); scene.add(fita);
const neon = (cor) => new THREE.LineBasicMaterial({ color: cor });
const arestas = (geo, cor) => new THREE.LineSegments(new THREE.EdgesGeometry(geo, 20), neon(cor));
const CIANO = new THREE.Color(0.25, 2.6, 3.2), ROSA = new THREE.Color(3.2, 0.4, 2.0), OURO = new THREE.Color(3.0, 2.0, 0.5);
const corpoG = new THREE.BoxGeometry(6.4, 4.0, 0.7);
fita.add(new THREE.Mesh(corpoG, new THREE.MeshBasicMaterial({ color: '#0d0420' })), arestas(corpoG, CIANO));
const etiqueta = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.15), new THREE.MeshBasicMaterial({ transparent: true, map: texCanvas(1080, 230, (x, w, h) => {
  x.strokeStyle = '#ff5cc8'; x.lineWidth = 6; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = '#ff5cc8'; x.font = '900 92px Inter'; x.textAlign = 'center'; x.fillText('X-GO · LADO A', w / 2, 140);
  x.fillStyle = '#5ff2ff'; x.font = '700 40px Inter'; x.fillText('MIXTAPE DO FUTURO', w / 2, 200);
}) })); etiqueta.material.color = new THREE.Color(1.8, 1.8, 1.8); etiqueta.position.set(0, 1.05, 0.36); fita.add(etiqueta);
const verso = etiqueta.clone(); verso.rotation.y = Math.PI; verso.position.z = -0.36; fita.add(verso); // lado B: a fita gira 360° no fim
const janelaG = new THREE.BoxGeometry(3.6, 1.3, 0.05); const janela = arestas(janelaG, ROSA); janela.position.set(0, -0.45, 0.36); fita.add(janela);
const carreteis = [-1.15, 1.15].map(x => { const g = new THREE.Group(); const cg = new THREE.CylinderGeometry(0.48, 0.48, 0.12, 12); cg.rotateX(Math.PI / 2); g.add(arestas(cg, OURO));
  for (let k = 0; k < 6; k++) { const d = new THREE.BoxGeometry(0.06, 0.3, 0.04); const m = arestas(d, OURO); m.position.set(Math.cos(k / 6 * 6.283) * 0.22, Math.sin(k / 6 * 6.283) * 0.22, 0); m.rotation.z = k / 6 * 6.283 + Math.PI / 2; g.add(m); }
  g.position.set(x, -0.45, 0.4); fita.add(g); return g; });
const baseG = new THREE.BoxGeometry(4.2, 0.7, 0.72); const baseF = arestas(baseG, CIANO); baseF.position.set(0, -1.65, 0.02); fita.add(baseF);
for (const x of [-2.9, 2.9]) { const f = arestas(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 10).rotateX(Math.PI / 2), ROSA); f.position.set(x, 1.65, 0.36); fita.add(f); }

// ---------- linha do tempo ----------
const T = { titulo: 0.5, fita: [2.2, 4.4], fim: 6.9 };
E.update = (t) => {
  const off = t * VEL; chaoMat.uniforms.off.value = off; solMat.uniforms.t.value = t;
  chaoMat.uniforms.brilho.value = 1 + 0.35 * ss(t, T.fim, T.fim + 0.3) * (1 - ss(t, T.fim + 0.3, 8.5));
  palmas.forEach(p => { const u = p.userData; let z = ((u.z0 + off) % 126 + 126) % 126; z = -z + 8; p.position.set(u.x, 4.6 * u.s, z); p.lookAt(camera.position.x, p.position.y, camera.position.z); });
  const kf = outCubic((t - T.fita[0]) / (T.fita[1] - T.fita[0]));
  fita.position.set(Math.sin(t * 0.7) * 0.25, mix(-6, 4.3, kf) + Math.sin(t * 1.6) * 0.12, mix(-46, -8.5, kf));
  fita.rotation.set(mix(0.5, 0.06, kf) + Math.sin(t * 0.9) * 0.04, mix(-2.6, 0, kf) + Math.sin(t * 0.6) * 0.18 + Math.PI * 2 * inOut((t - T.fim) / 1.2), Math.sin(t * 0.8) * 0.06);
  fita.visible = t > T.fita[0] - 0.05;
  carreteis.forEach(c => c.rotation.z = -t * 4);
  camera.position.set(Math.sin(t * 0.55) * 0.7, 2.1 + Math.sin(t * 0.9) * 0.08 + 0.9 * ss(t, T.fim, 9), 8);
  camera.lookAt(Math.sin(t * 0.55) * 0.3, mix(4.2, 4.6, ss(t, T.fim, 9)), -30); camera.rotateZ(Math.sin(t * 0.55) * -0.025);
};
for (const k of [0.8, 2.0, 3.2, 4.8, 6.4, 8.4]) E.KEYS.push({ id: 'k' + k, t: k });

// título cromado anos 80 (2D): degradê céu/horizonte/chão, contorno branco, palavra rosa inclinada
function cromado(c, s, x, y, tam, alfa) {
  c.save(); c.globalAlpha = alfa; c.font = `900 ${tam}px Inter`; c.textAlign = 'center';
  try { c.letterSpacing = (tam * 0.04) + 'px'; } catch (e) {}
  const g = c.createLinearGradient(0, y - tam * 0.8, 0, y + tam * 0.05);
  g.addColorStop(0, '#f2fbff'); g.addColorStop(0.45, '#6fc4ff'); g.addColorStop(0.5, '#1a0a3a'); g.addColorStop(0.56, '#ff7fd2'); g.addColorStop(1, '#fff1fb');
  c.shadowColor = 'rgba(255,60,170,0.9)'; c.shadowBlur = tam * 0.35; c.fillStyle = g; c.fillText(s, x, y);
  c.shadowBlur = 0; c.lineWidth = Math.max(2, tam * 0.025); c.strokeStyle = 'rgba(255,255,255,0.85)'; c.strokeText(s, x, y); c.restore();
}
function neonTxt(c, s, x, y, tam, alfa, cor = '#ff4fb8') {
  c.save(); c.globalAlpha = alfa; c.translate(x, y); c.transform(1, 0, -0.22, 1, 0, 0); c.rotate(-0.06);
  c.font = `900 ${tam}px Inter`; c.textAlign = 'center'; c.shadowColor = cor; c.shadowBlur = tam * 0.5; c.fillStyle = '#ffe6f6'; c.fillText(s, 0, 0); c.shadowBlur = tam * 0.15; c.fillText(s, 0, 0); c.restore();
}
E.overlay = (c, t) => {
  const a1 = ss(t, T.titulo, T.titulo + 0.5) * (1 - ss(t, T.fita[0] + 0.3, T.fita[0] + 0.8));
  if (a1 > 0.01) { const k = outBack((t - T.titulo) / 0.7, 1.4); cromado(c, 'DE VOLTA PARA', W / 2, 330 * S, 120 * S * k, a1); neonTxt(c, '1986', W / 2 + 120 * S, 460 * S, 150 * S * k, a1 * ss(t, T.titulo + 0.35, T.titulo + 0.6)); }
  const a2 = ss(t, T.fita[1] - 0.4, T.fita[1] + 0.2) * (1 - ss(t, T.fim - 0.3, T.fim));
  if (a2 > 0.01) { texto(c, 'ANTES DO STREAMING', W / 2, 990 * S, { tam: 44 * S, peso: 900, cor: '#5ff2ff', alfa: a2, alinha: 'center', espaco: 6 * S, sombra: '#1fd0ff' }); texto(c, 'a música vinha numa fita de 90 minutos', W / 2, 1040 * S, { tam: 30 * S, peso: 700, cor: '#ffd6f2', alfa: a2, alinha: 'center' }); }
  const a3 = ss(t, T.fim + 0.3, T.fim + 0.8);
  if (a3 > 0.01) { const k = outBack((t - T.fim - 0.3) / 0.6, 1.3); cromado(c, 'TODA TECNOLOGIA', W / 2, 905 * S, 92 * S * k, a3); neonTxt(c, 'já foi o futuro', W / 2 + 60 * S, 1010 * S, 84 * S * k, a3, '#29e6ff'); }
};
E.pronto();
