// Partículas que se reúnem num logotipo: 72 mil pontos na GPU, alvos amostrados de um texto desenhado em canvas.
import { criar, THREE, cl, ss, mix, outCubic, sem, texto, FONTE } from './lib.js';

const E = await criar({ dur: 8, fps: 24, fov: 30, sub: 12, bloom: 1.0, expo: 1.0, vig: 0.35, env: 0.1, contraste: 0.2 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#0b1230'], [0.5, '#050918'], [1, '#010208']], 0.5, 0.5, 0.8);
const LOGO = 'X-GO';

// alvos: pixels do texto
const cv = document.createElement('canvas'); cv.width = 1500; cv.height = 460; const x = cv.getContext('2d');
x.fillStyle = '#fff'; x.font = `900 400px ${FONTE}`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.letterSpacing = '-8px'; x.fillText(LOGO, cv.width / 2, 372);
const dados = x.getImageData(0, 0, cv.width, cv.height).data; const cand = [];
for (let py = 0; py < cv.height; py += 2) for (let px = 0; px < cv.width; px += 2) if (dados[(py * cv.width + px) * 4 + 3] > 128) cand.push([px, py]);
const N = 72000, N_LOGO = Math.floor(N * 0.84), r = sem(17);
const pos0 = new Float32Array(N * 3), pos1 = new Float32Array(N * 3), rnd = new Float32Array(N * 4), cor = new Float32Array(N * 3);
const A = new THREE.Color('#38e1ff'), B = new THREE.Color('#8f6bff'), C = new THREE.Color('#ff4fa3'), c3 = new THREE.Color(), BR = new THREE.Color('#ffffff');
const ESC = 15 / cv.width;
for (let i = 0; i < N; i++) {
  const logo = i < N_LOGO;
  if (logo) { const [px, py] = cand[Math.floor(r() * cand.length)]; pos1.set([(px - cv.width / 2 + (r() - 0.5) * 2) * ESC, (cv.height / 2 - py + (r() - 0.5) * 2) * ESC + 0.1, (r() - 0.5) * 0.34], i * 3); }
  else { const a = r() * 6.28, e = r() * 2 - 1, d = 4 + r() * 18; pos1.set([Math.cos(a) * Math.sqrt(1 - e * e) * d * 1.4, e * d * 0.8, Math.sin(a) * Math.sqrt(1 - e * e) * d - 2], i * 3); }
  const a = r() * 6.28, e = r() * 2 - 1, d = 7 + r() * 16;
  pos0.set([Math.cos(a) * Math.sqrt(1 - e * e) * d * 1.5, e * d * 0.9, Math.sin(a) * Math.sqrt(1 - e * e) * d - 4], i * 3);
  rnd.set([logo ? 0.001 + r() : 0, r(), 0.5 + r() * r() * 1.6, r() * 6.28], i * 4);
  const f = logo ? (pos1[i * 3] / 15 + 0.5) : r(); if (f < 0.5) c3.copy(A).lerp(B, f * 2); else c3.copy(B).lerp(C, (f - 0.5) * 2); c3.lerp(BR, logo ? 0.08 : 0.4);
  cor.set([c3.r, c3.g, c3.b], i * 3);
}
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(pos0, 3)); geo.setAttribute('aTarget', new THREE.BufferAttribute(pos1, 3));
geo.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 4)); geo.setAttribute('aCol', new THREE.BufferAttribute(cor, 3));
const mat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uT: { value: 0 }, uPx: { value: H / 1080 }, uOnda: { value: 99 }, uVarre: { value: -20 } },
  vertexShader: `
    attribute vec3 aTarget; attribute vec4 aRnd; attribute vec3 aCol; uniform float uT, uPx, uOnda, uVarre; varying vec3 vC; varying float vA;
    void main(){
      float logo = step(0.0001, aRnd.x);
      float d = 0.9 + aRnd.x * 2.1; float p = clamp((uT - d) / 1.9, 0.0, 1.0); float e = p * p * (3.0 - 2.0 * p);
      float ang = (1.0 - e) * aRnd.y * 4.5 * logo;
      vec3 q = mix(position, aTarget, e);
      float cs = cos(ang), sn = sin(ang); q.xz = mat2(cs, -sn, sn, cs) * q.xz;
      q += vec3(sin(uT * 0.7 + aRnd.w), cos(uT * 0.6 + aRnd.w * 1.7), sin(uT * 0.5 + aRnd.w * 2.3)) * (0.22 * (1.0 - e) + 0.02 * e);
      float dist = length(aTarget.xy);
      float onda = exp(-pow((dist - (uT - uOnda) * 8.0) * 0.8, 2.0)) * step(0.0, uT - uOnda);
      q.z += onda * (0.9 + aRnd.y); q.xy *= 1.0 + onda * 0.04;
      float varre = exp(-pow((aTarget.x - uVarre) * 0.8, 2.0)) * e * logo;
      vec4 mv = modelViewMatrix * vec4(q, 1.0); gl_Position = projectionMatrix * mv;
      float sz = aRnd.z * (1.0 + onda * 1.4 + varre * 1.0); gl_PointSize = sz * uPx * (11.0 / -mv.z) * 5.2;
      vC = aCol * (1.0 + onda * 1.6) + vec3(1.0) * (varre * 0.9 + onda * 0.4);
      vA = (0.5 + 0.5 * aRnd.y) * (0.55 + 0.45 * e) * (1.0 - 0.35 * (1.0 - logo));
    }`,
  fragmentShader: `varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); a *= a; gl_FragColor = vec4(vC * a * vA * 6.5, a * vA); }`,
});
const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);

const T = { onda: 4.4, tag: 5.0 };
E.update = (t) => {
  mat.uniforms.uT.value = t; mat.uniforms.uOnda.value = T.onda; mat.uniforms.uVarre.value = mix(-9, 9, cl((t - 3.4) / 1.0));
  const e = ss(t, 3.2, 4.4);
  const az = mix(0.5, 0, ss(t, 0.5, 4.2)) + Math.sin(t * 0.5) * 0.06 * e, el = mix(0.2, 0.0, ss(t, 0.5, 4.2));
  const d = mix(28, 19.5, ss(t, 0.4, 4.4)) - 1.0 * ss(t, 4.6, 8);
  camera.position.set(d * Math.sin(az) * Math.cos(el), 0.2 + d * Math.sin(el), d * Math.cos(az) * Math.cos(el)); camera.lookAt(0, 0.2, 0);
};
for (const k of [0.8, 1.8, 2.8, 3.8, 4.8, 7.2]) E.KEYS.push({ id: 'k' + k, t: k });

E.overlay = (c, t) => {
  const a = ss(t, T.tag, T.tag + 0.7);
  if (a > 0.01) { const dy = (1 - outCubic((t - T.tag) / 0.8)) * 20; texto(c, 'PROJETOS DO GITHUB', W / 2, (800 + dy) * S, { tam: 46 * S, peso: 900, cor: '#fff', alfa: a, alinha: 'center', espaco: 6 * S }); texto(c, 'EM POUCOS CLIQUES', W / 2, (864 + dy) * S, { tam: 46 * S, peso: 900, cor: '#38e1ff', alfa: a, alinha: 'center', espaco: 6 * S }); c.fillStyle = `rgba(143,107,255,${a * 0.8})`; c.fillRect(W / 2 - 60 * S * a, 905 * S, 120 * S * a, 4 * S); }
  const b = ss(t, 0.3, 0.9) * (1 - ss(t, 2.2, 2.8)); texto(c, 'O QUE VIRA ISSO?', W / 2, 160 * S, { tam: 34 * S, peso: 700, cor: '#9fb3e8', alfa: b, alinha: 'center', espaco: 10 * S });
};
E.pronto();
