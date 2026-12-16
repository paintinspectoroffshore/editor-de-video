// O SINAL: tudo que é verde no estilo. Anéis, trem de pulsos, fio com luz correndo, nuvem de pontos, brilho.
import * as THREE from 'three';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';
import { acaso, lim } from '../lib/tempo.js';
const ADD = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }, C = c => new THREE.Color(c), V = x => ({ value: x });
const VERDE = '#C9F24D';

// anel de espessura constante na tela (traço + halo), em px do quadro 1080
export function anel(cor = VERDE, { px = 2.1, halo = 6 } = {}) {
  const m = new THREE.ShaderMaterial({ ...ADD, side: 2, uniforms: { uR: V(.5), uA: V(1), uPx: V(px), uH: V(halo), uCor: V(C(cor)), uArco: V(new THREE.Vector2(-9, 9)), uEsc: V(1) },
    vertexShader: 'varying vec2 p;uniform float uR;void main(){p=position.xy*(uR*1.3+.02);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.);}',
    fragmentShader: `varying vec2 p;uniform float uR,uA,uPx,uH,uEsc;uniform vec3 uCor;uniform vec2 uArco;
      void main(){float r=length(p),w=length(vec2(dFdx(r),dFdy(r)))+1e-6,d=abs(r-uR)/w/uEsc,a=atan(p.y,p.x);
      float arco=smoothstep(uArco.x,uArco.x+.25,a)*(1.-smoothstep(uArco.y-.25,uArco.y,a)),n=1.-smoothstep(uPx-.8,uPx+.8,d),h=exp(-d/uH)*.3;
      gl_FragColor=vec4(mix(uCor,vec3(.86,1.,.5),n*.35)*(n+h)*uA*arco,1.);}` });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); o.frustumCulled = false; o.userData.u = m.uniforms; return o;
}

// trem de pulsos: anéis nascem no emissor e avançam (eixo z local). estado(t) é puro
export function pulsos({ n = 4, periodo = .375, vida = 1.1, r0 = .1, r1 = 4, avanco = 0, cor = VERDE, px = 2.4, eco = true } = {}) {
  const g = new THREE.Group(), A = []; for (let i = 0; i < n; i++) { const a = anel(cor, { px }), e = anel(cor, { px: .9, halo: 3 }); g.add(a, e); A.push([a, e]); }
  g.estado = (t, forca = 1) => { const k0 = Math.floor(t / periodo); A.forEach(([a, e], i) => {
    const k = k0 - i, p = (t - k * periodo) / vida, on = k >= 0 && p >= 0 && p < 1 && forca > 0; a.visible = on; e.visible = on && eco; if (!on) return;
    const r = r0 + (r1 - r0) * p, f = (1 - p) ** .8 * lim(p * 14) * forca;
    a.userData.u.uR.value = r; a.userData.u.uA.value = f; a.position.z = avanco * p; e.userData.u.uR.value = r * .9; e.userData.u.uA.value = f * .28; e.position.z = avanco * p * .86; }); };
  return g;
}

// fio de sinal: tubo com trecho visível [uDe, uAte] e pulso(s) correndo (uPos 0..1, uRep repetições)
export function fio(pontos, { raio = .02, cor = VERDE, seg = 200, base = 1, fechado = false, lados = 8 } = {}) {
  const c = pontos.getPointAt ? pontos : new THREE.CatmullRomCurve3(pontos.map(p => p.isVector3 ? p : new THREE.Vector3(...p)), fechado);
  const m = new THREE.ShaderMaterial({ ...ADD, uniforms: { uDe: V(0), uAte: V(1), uA: V(1), uCor: V(C(cor)), uBase: V(base), uPos: V(-1), uLarg: V(.05), uRep: V(1), uGanho: V(2), uPerto: V(0) },
    vertexShader: 'varying vec2 u;varying vec3 n,v;varying float z;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: `varying vec2 u;varying vec3 n,v;varying float z;uniform float uDe,uAte,uA,uBase,uPos,uLarg,uRep,uGanho,uPerto;uniform vec3 uCor;
      void main(){if(u.x<uDe||u.x>uAte)discard;float d=uPos<-.5?9.:abs(fract(u.x*uRep-uPos+.5)-.5)/uLarg,p=exp(-d*d),c=pow(abs(dot(normalize(n),normalize(v))),.6);
      gl_FragColor=vec4(mix(uCor,vec3(.93,1.,.72),p*.7)*(uBase+p*uGanho)*(.45+.55*c)*uA*(uPerto>0.?smoothstep(uPerto*.25,uPerto,z):1.),1.);}` });
  const o = new THREE.Mesh(new THREE.TubeGeometry(c, seg, raio, lados, fechado), m); o.userData = { u: m.uniforms, curva: c }; o.frustumCulled = false; return o;
}

// NUVEM DE PONTOS. uFrente = raio da varredura desde uOrigem: ponto tocado pisca branco e esfria para verde.
// uMonta 0..1 reúne os pontos (uEspalha = quão longe nascem, uQueda = vetor de onde vêm / para onde caem)
export function nuvem(pos, { cor = '#A8D633', tam = 2.4, semente = 3, quadrado = false } = {}) {
  const n = pos.length / 3, r = acaso(semente), s = new Float32Array(n * 4), g = new THREE.BufferGeometry(); for (let i = 0; i < n * 4; i++) s[i] = r();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 4));
  const m = new THREE.ShaderMaterial({ ...ADD, uniforms: { uT: V(0), uFrente: V(1e3), uOrigem: V(new THREE.Vector3()), uMonta: V(1), uEspalha: V(2), uQueda: V(new THREE.Vector3()), uTam: V(tam), uA: V(1), uCor: V(C(cor)), uTremor: V(.012), uEsc: V(1), uBranco: V(0), uCauda: V(.55), uRef: V(12) },
    vertexShader: `attribute vec4 s;uniform float uT,uFrente,uMonta,uEspalha,uTam,uTremor,uEsc,uBranco,uCauda,uRef;uniform vec3 uOrigem,uQueda;varying float a,b;
      void main(){vec3 p=position;float e=uFrente-distance(position,uOrigem)-s.x*.18,m=smoothstep(s.y*.45,s.y*.45+.55,uMonta),k=(1.-m)*(1.-m);
      p+=(s.xyz-.5)*uEspalha*k+uQueda*k*(.35+s.w)+uTremor*vec3(sin(uT*3.+s.x*40.),cos(uT*2.6+s.y*40.),sin(uT*2.2+s.z*40.));
      b=max(uBranco,exp(-max(e,0.)/uCauda))*step(0.,e);a=step(0.,e)*(.35+.65*s.z)*mix(m,1.,.25);vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;
      gl_PointSize=uTam*uEsc*(.55+.8*s.w+b*.5)*clamp(uRef/-q.z,.35,2.6);}`,
    fragmentShader: `varying float a,b;uniform vec3 uCor;uniform float uA;void main(){${quadrado ? '' : 'vec2 c=gl_PointCoord-.5;if(dot(c,c)>.25)discard;'}gl_FragColor=vec4(mix(uCor,vec3(.95,1.,.82),b)*(.75+b*.9)*a*uA,1.);}` });
  const o = new THREE.Points(g, m); o.userData.u = m.uniforms; o.frustumCulled = false; return o;
}

// n pontos na superfície das malhas (matriz aplicada); arestasPct vai para as quinas, que é o que faz ler a forma
export function amostrar(malhas, n, { semente = 5, arestasPct = .45, ang = 24 } = {}) {
  const r = acaso(semente), out = [], v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), pares = [];
  for (const o of [].concat(malhas)) { o.updateWorldMatrix(true, true); o.traverse(m => { if (m.isMesh) { const t = new THREE.Box3().setFromObject(m).getSize(new THREE.Vector3()); pares.push([m, t.x * t.y + t.y * t.z + t.x * t.z + .02]); } }); }
  const tot = pares.reduce((s, p) => s + p[1], 0);
  for (const [m, w] of pares) {
    const k = Math.ceil(n * w / tot), ke = Math.floor(k * arestasPct), S = new MeshSurfaceSampler(new THREE.Mesh(m.geometry.index ? m.geometry.toNonIndexed() : m.geometry)); S.setRandomGenerator(r); S.build();
    for (let i = 0; i < k - ke; i++) { S.sample(v); v.applyMatrix4(m.matrixWorld); out.push(v.x, v.y, v.z); }
    const e = new THREE.EdgesGeometry(m.geometry, ang).attributes.position, ne = e.count / 2, ac = []; let L = 0; if (!ne) continue;
    for (let i = 0; i < ne; i++) { a.fromBufferAttribute(e, i * 2); b.fromBufferAttribute(e, i * 2 + 1); L += a.distanceTo(b); ac.push(L); }
    for (let i = 0; i < ke; i++) { const x = r() * L; let lo = 0, hi = ne - 1; while (lo < hi) { const mi = (lo + hi) >> 1; if (ac[mi] < x) lo = mi + 1; else hi = mi; } a.fromBufferAttribute(e, lo * 2); b.fromBufferAttribute(e, lo * 2 + 1); v.lerpVectors(a, b, r()).applyMatrix4(m.matrixWorld); out.push(v.x, v.y, v.z); }
  }
  return new Float32Array(out);
}
export function gerar(n, f, semente = 9) { const r = acaso(semente), o = new Float32Array(n * 3); for (let i = 0; i < n; i++) o.set(f(i, n, r), i * 3); return o; }

// brilho redondo sempre de frente (emissor aceso, ponto de sinal, repetidor)
export function brilho(cor = VERDE, tam = 1) {
  const m = new THREE.ShaderMaterial({ ...ADD, depthTest: false, uniforms: { uA: V(1), uCor: V(C(cor)), uN: V(1) },
    vertexShader: 'varying vec2 p;void main(){p=uv-.5;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);c.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*c;}',
    fragmentShader: 'varying vec2 p;uniform float uA,uN;uniform vec3 uCor;void main(){float d=length(p)*2.,n=exp(-d*d*90.)*uN,h=pow(max(0.,1.-d),2.6);gl_FragColor=vec4((uCor*h*.34+vec3(.95,1.,.8)*n)*uA,1.);}' });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(tam, tam), m); o.userData.u = m.uniforms; o.frustumCulled = false; return o;
}
