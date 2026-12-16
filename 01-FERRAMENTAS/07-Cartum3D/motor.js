// CARTUM 3D: cor chapada em tons + sombra colorida + traço de nanquim por profundidade, quina e objeto (estilo da ref. bru3D).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE };
export const V = (x, y, z) => new THREE.Vector3(x, y, z), mix = (a, b, k) => a + (b - a) * k, lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const suave = k => { k = lim(k); return k * k * (3 - 2 * k); };
export const acaso = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const TEC = { value: 0 }; // 1 = desenho de engenharia (hachura fina presa à peça, traço com hierarquia). Ligue com tecnico() antes de criar as peças
export function tecnico() { TEC.value = 1; const n = 64, d = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { const v = 255 * Math.pow(i / (n - 1), .8); d.set([v, v, v, 255], i * 4); } rampa.image = { data: d, width: n, height: 1 }; rampa.minFilter = rampa.magFilter = THREE.LinearFilter; rampa.needsUpdate = true; }
const rampa = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255, 90, 90, 90, 255, 200, 200, 200, 255, 255, 255, 255, 255]), 4, 1);
rampa.minFilter = rampa.magFilter = THREE.NearestFilter; rampa.needsUpdate = true;
let nId = 1;
export const FACHO = { value: new THREE.Vector4(.6, .5, .8, 0) }; // faixas de sombra de caixilho: direção xz por altura, inclinação, força

// cor: hex do quadro já iluminado · op: opacidade · tex: textura · liso: sem luz (céu, letreiro) · mancha: aquarela · quina 0: só silhueta
export function cor(hex, { tex = null, op = 1, liso = false, dois = false, mancha = 1, quina = 1, brilho = 0 } = {}) {
  const b = { color: hex, map: tex, transparent: op < 1, opacity: op, side: dois ? 2 : 0, depthWrite: op >= 1 };
  const m = liso ? new THREE.MeshBasicMaterial(b) : new THREE.MeshToonMaterial({ ...b, gradientMap: rampa });
  if (tex && tex.userData.alfa) m.alphaTest = .5;
  m.onBeforeCompile = s => {
    s.uniforms.uId = { value: 0 }; s.uniforms.uM = { value: mancha * .05 }; s.uniforms.uQ = { value: quina }; s.uniforms.uB = { value: brilho }; s.uniforms.uF = FACHO; s.uniforms.uT = TEC; s.uniforms.uD = { value: new THREE.Vector4(9, 9, 0, 1) }; m.userData.s = s;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMun; varying vec3 vNor; varying float vInst; varying vec3 vLo; varying vec3 vNl;').replace('#include <project_vertex>', `#include <project_vertex>
      vec4 mP = vec4(transformed, 1.); vec3 nO = normal; vInst = 0.;
      #ifdef USE_INSTANCING
        mP = instanceMatrix * mP; nO = mat3(instanceMatrix) * nO; vInst = float(gl_InstanceID);
      #endif
      vLo = mP.xyz; vNl = nO; vMun = (modelMatrix * mP).xyz; vNor = normalize(normalMatrix * nO);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      layout(location = 1) out highp vec4 gInfo; varying vec3 vMun; varying vec3 vNor; varying float vInst; varying vec3 vLo; varying vec3 vNl; uniform float uT; uniform float uId, uM, uQ, uB; uniform vec4 uF, uD;
      float hh(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float nn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
      vec3 base0 = gl_FragColor.rgb; float clr = clamp(dot(gl_FragColor.rgb, vec3(.33)) / max(.004, dot(diffuseColor.rgb, vec3(.33))), 0., 1.2); float mn = nn(vMun * 1.3) * .5 + nn(vMun * 3.1) * .3 + nn(vMun * 9.) * .2; gl_FragColor.rgb *= 1. + (mn - .5) * 2. * uM; vec3 nv = normalize(vNor);
      ${liso ? '' : `vec3 wn = (vec4(nv, 0.) * viewMatrix).xyz; float ceu = wn.y * .5 + .5; gl_FragColor.rgb *= mix(vec3(.885, .895, .92), vec3(1.025, 1.015, .99), ceu);
      vec3 ol = normalize(vViewPosition); float fr = 1. - max(dot(nv, ol), 0.); gl_FragColor.rgb += gl_FragColor.rgb * smoothstep(.62, .8, fr) * step(.15, wn.y) * .10;
      vec3 sol = normalize((viewMatrix * vec4(.45, .75, .5, 0.)).xyz); float es = pow(max(dot(nv, normalize(sol + ol)), 0.), 60.); gl_FragColor.rgb += uB * (smoothstep(.35, .5, es) * .55 + smoothstep(.02, .6, es) * .12);
      if (uF.w > 0.) { vec2 fp = vMun.xz - vMun.y * uF.xy; float q = dot(fp, normalize(vec2(uF.z, 1.))); float fx = smoothstep(.0, .07, abs(fract(q * .42 + .1 * nn(vMun * .4)) - .5) - .34) + .6 * smoothstep(.0, .05, abs(fract(q * .17 + dot(fp, vec2(.11, .0))) - .5) - .42); gl_FragColor.rgb *= 1. - uF.w * clamp(fx, 0., 1.); }`} // desenho passo a passo: uD.x = traço (a caneta desce a peça), uD.y = pintura (hachura que fecha), uD.zw = topo e base
      if (uD.x < 1.5 || uD.y < 1.5) { float sd = (uD.w - vMun.y) / max(.01, uD.w - uD.z) * .82 + .18 * nn(vMun * 2.2); if (sd > uD.x) discard; float kp = (uD.y - sd) * 5., ha = fract((gl_FragCoord.x * .62 + gl_FragCoord.y) * .045 + nn(vMun * 3.) * .6); float pt = kp >= 1. ? 1. : kp <= 0. ? 0. : step(ha, kp); vec3 pp = vec3(.93, .885, .78) * (.9 + .1 * clamp(nv.y * .5 + nv.z * .5 + .3, 0., 1.)); gl_FragColor.rgb = mix(pp, gl_FragColor.rgb, pt); }
      ${liso || op < 1 ? '' : `if (uT > .5) { // hachura: linhas a 45 graus na face da peça, espaçamento quase fixo na tela
        vec3 an = abs(vNl); vec2 hp = an.z > an.x && an.z > an.y ? vLo.xy : an.x > an.y ? vLo.zy : vLo.xz; float h1 = (hp.x + hp.y) * .7071, h2 = (hp.x - hp.y) * .7071, es2 = max(length(vec2(dFdx(h1), dFdy(h1))), 1e-6) * 15., lv = log2(es2), fl = floor(lv), mi = fract(lv), p0 = exp2(fl), so = 1. - smoothstep(.60, .93, clr);
        float pa1 = abs(fract(h1 / p0) - .5) * 2., pa2 = abs(fract(h1 / (p0 * 2.)) - .5) * 2., pb = abs(fract(h2 / (p0 * 2.)) - .5) * 2., w = .10 + .20 * so, f1 = es2 / p0 / 15. * 2.4;
        float L1 = mix(1. - smoothstep(w, w + f1, pa1), 1. - smoothstep(w * .5, w * .5 + f1 * .5, pa2), smoothstep(.5, 1., mi)), L2 = (1. - smoothstep(w * .5, w * .5 + f1 * .5, pb));
        gl_FragColor.rgb *= 1. - .40 * L1 * smoothstep(.18, .42, so) - .28 * L2 * smoothstep(.72, .95, so); }`}
      gInfo = vec4(nv.xy * uQ, fract((uId + vInst * 7.) * .61803), ${op < 1 ? '0.' : '1.'});`);
  };
  m.customProgramCacheKey = () => 'c' + (op < 1) + liso; return m;
}
function marca(o, id = nId++) { o.userData.id = id; o.onBeforeRender = (r, s, c, g, m) => { const k = m.userData.s; if (k) { k.uniforms.uId.value = o.userData.id; const d = o.userData.des; d ? k.uniforms.uD.value.set(d.l - (o.userData.vez || 0), d.c - (o.userData.vez || 0) * .4, d.y0, d.y1) : k.uniforms.uD.value.set(9, 9, 0, 1); m.uniformsNeedUpdate = true; } }; }
export function malha(geo, m, pos, rot) { const o = new THREE.Mesh(geo, m); if (pos) o.position.set(...pos); if (rot) o.rotation.set(...rot); o.castShadow = m.opacity >= 1 && !m.isMeshBasicMaterial; o.receiveShadow = !m.isMeshBasicMaterial; marca(o); return o; }
// peça que se desenha: traço entre t0 e t0+a, pintura logo depois. Chame d.em(t) a cada quadro
export function desenha(G, t0, a = 1, b = .7, espera = .55) {
  G.updateWorldMatrix(true, true); const cx = new THREE.Box3().setFromObject(G), d = { l: 0, c: 0, y0: cx.min.y, y1: cx.max.y, t0, a, b, cx }, L = []; G.traverse(o => { if (o.isMesh) L.push(o); });
  L.forEach((o, i) => { o.userData.des = d; o.userData.vez = i / L.length * .7; o.userData.somb = o.castShadow; });
  d.em = t => { d.l = .22 + lim((t - t0) / a) * 1.55; d.c = lim((t - t0 - a * espera) / b) * 1.35; if (d.c >= 1.35) d.l = d.c = 9; G.visible = t > t0; L.forEach(o => { o.castShadow = o.userData.somb && d.c > .7; }); }; return d;
}
export const mesmo = (...L) => { L.forEach(o => { o.userData.id = L[0].userData.id; }); return L; }; // sem traço entre as peças
export const caixa = (w, h, d, m, pos, rot) => malha(new THREE.BoxGeometry(w, h, d), m, pos, rot);
export const macia = (w, h, d, r, m, pos, rot) => malha(new RoundedBoxGeometry(w, h, d, 4, r), m, pos, rot);
export const cil = (r, h, m, pos, rot, n = 28, r2 = r) => malha(new THREE.CylinderGeometry(r2, r, h, n), m, pos, rot);
export function viga(a, b, e, m, e2 = e) { const A = V(...a), B = V(...b), L = A.distanceTo(B), o = caixa(e, e2, L, m); o.position.copy(A).lerp(B, .5); o.lookAt(B); return o; }
export function capsula(a, b, r, m, r2 = r) {
  const A = V(...a), B = V(...b), L = A.distanceTo(B), p = []; for (let i = 0; i <= 8; i++) { const q = i / 8 * Math.PI / 2; p.push(new THREE.Vector2(r * Math.sin(q), -r * Math.cos(q))); } for (let i = 0; i <= 8; i++) { const q = i / 8 * Math.PI / 2; p.push(new THREE.Vector2(r2 * Math.cos(q), L + r2 * Math.sin(q))); }
  const o = malha(new THREE.LatheGeometry(p, 24), m); o.position.copy(A); o.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()); return o;
}
export const tubo = (P, r, m, seg = 80, lados = 10) => malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p => V(...p))), seg, r, lados), m);
export function perfil(pts, larg, m, furos = []) { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); for (const [x, y, r] of furos) { const h = new THREE.Path(); h.absarc(x, y, r, 0, 6.2832, true); s.holes.push(h); } const g = new THREE.ExtrudeGeometry(s, { depth: larg, bevelEnabled: false, curveSegments: 20 }); g.translate(0, 0, -larg / 2); return malha(g, m); }
export function muitos(geo, m, L, f) { const o = new THREE.InstancedMesh(geo, m, L.length), q = new THREE.Object3D(); L.forEach((x, i) => { q.position.set(0, 0, 0); q.rotation.set(0, 0, 0); q.scale.set(1, 1, 1); f(q, x, i); q.updateMatrix(); o.setMatrixAt(i, q.matrix); }); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; marca(o); nId += 300; return o; }
// faixa contínua de seção retangular por uma lista de pontos
export function faixa(P, w, h, m) {
  const n = P.length - 1, pos = [], idx = [];
  P.forEach((q, i) => { const T = V(...P[Math.min(n, i + 1)]).sub(V(...P[Math.max(0, i - 1)])).normalize(), X = V(1, 0, 0), N = V().crossVectors(X, T).normalize(); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) pos.push(q[0] + u * w / 2, q[1] + N.y * v * h / 2, q[2] + N.z * v * h / 2); if (i) for (let j = 0; j < 4; j++) { const c = (i - 1) * 4, d = (j + 1) % 4; idx.push(c + j, c + d, c + 4 + j, c + d, c + 4 + d, c + 4 + j); } });
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g = g.toNonIndexed(); g.computeVertexNormals(); return malha(g, m);
}
export function pintada(w, h, f, { alfa = false, repete = false } = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.userData.alfa = alfa; if (repete) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }

const FS = `
varying vec2 u; uniform sampler2D c, g, z, ao; uniform vec2 px, nf; uniform float e, esc, grossura, oc, tec; uniform vec3 tinta, noite, tom;
float h2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
float iz(vec2 p){ float d = texture2D(z, p).r; return (nf.y - d * (nf.y - nf.x)) / (nf.x * nf.y); }
float borda(vec2 p, float r){ float fi = mix(.85, .42, tec), fs = mix(.92, .74, tec);
  vec4 G = texture2D(g, p); float q = iz(p), m = 0.; vec3 N = vec3(G.xy, sqrt(max(0., 1. - dot(G.xy, G.xy))));
  for (int i = 0; i < 4; i++) {
    vec2 o = (i == 0 ? vec2(1, 0) : i == 1 ? vec2(0, 1) : i == 2 ? vec2(.7, .7) : vec2(.7, -.7)) * px * r;
    for (int k = 0; k < 2; k++) { vec4 A = texture2D(g, k == 0 ? p + o : p - o); if (abs(A.z - G.z) > .0015) m = 1.; vec4 I = texture2D(g, k == 0 ? p + o * fi : p - o * fi); vec3 M = vec3(I.xy, sqrt(max(0., 1. - dot(I.xy, I.xy)))); if (dot(M, N) < .83) m = max(m, fs); }
    float l = iz(p + o * .6) + iz(p - o * .6) - 2. * q; if (abs(l) / q > .05) m = 1.;
  }
  return m;
}
void main(){
  vec3 cc = vec3(0.); float t = 0., mao = .78 + .5 * n2(u * vec2(22., 39.));
  for (int i = 0; i < 4; i++) { vec2 p = u + (vec2(float(i & 1), float(i >> 1)) - .5) * px; cc += texture2D(c, p).rgb; float d = 1. / iz(p); t += borda(p, 2.6 * mao * e * grossura * mix(1., .62, smoothstep(7., 24., d))); }
  cc *= .25; t *= .25; float o = 0., ow = 0., zc = 1. / iz(u); for (int i = -2; i < 3; i++) for (int j = -2; j < 3; j++) { vec2 p = u + vec2(float(i), float(j)) * px * 2.; float w = step(abs(1. / iz(p) - zc), .04 * zc) + .001; o += texture2D(ao, p).r * w; ow += w; } o /= ow;
  float ex = smoothstep(.05, .75, o) * oc; cc *= mix(vec3(1.), vec3(.50, .49, .60), ex);
  float lu = dot(cc, vec3(.3, .59, .11)); cc = mix(vec3(lu), cc, 1.02); cc *= mix(vec3(.985, .99, 1.02), vec3(1.015, 1.005, .985), smoothstep(.05, .7, lu));
  if (tec > .5) { cc = mix(vec3(dot(cc, vec3(.3, .59, .11))), cc, .96); } float pa = n2(u * vec2(540., 960.)) * .6 + n2(u * vec2(180., 320.)) * .4; cc *= 1. + (pa - .5) * .035; vec2 vg = u - .5; cc *= 1. - .08 * smoothstep(.25, .75, dot(vg, vg) * 2.);
  cc = mix(cc, cc * noite * 1.5, esc); cc *= tom; cc = mix(cc, tinta, t * .96); gl_FragColor = vec4(cc, 1.);
  #include <colorspace_fragment>
}`;
const AO = `
varying vec2 u; uniform sampler2D g, z; uniform vec2 nf, tn; uniform float raio, H;
float zv(vec2 p){ float d = textureLod(z, p, 0.).r; return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); }
vec3 P(vec2 p){ float v = zv(p); return vec3((p * 2. - 1.) * tn * v, -v); }
void main(){
  vec3 p = P(u); if (-p.z > nf.y * .9) { gl_FragColor = vec4(0.); return; }
  vec3 n = cross(dFdx(p), dFdy(p)); n = normalize(n); vec2 G = texture2D(g, u).xy; if (dot(G, G) > .001) n = vec3(G, sqrt(max(0., 1. - dot(G, G))));
  float R = raio * clamp(-p.z * .16, .35, 1.6), rp = min(R / (-p.z * tn.y * 2.), .12), a0 = mod(floor(gl_FragCoord.x) * 5. + floor(gl_FragCoord.y) * 11., 25.) / 25. * 6.2832, s = 0.;
  for (int i = 0; i < 18; i++) { float k = (float(i) + .5) / 18., a = a0 + float(i) * 2.39996; vec2 q = u + vec2(cos(a) * tn.y / tn.x, sin(a)) * rp * k; vec3 v = P(q) - p; float d2 = dot(v, v), f = max(0., 1. - d2 / (R * R)); s += f * max(0., dot(v, n) / sqrt(d2 + 1e-6) - .12); }
  gl_FragColor = vec4(clamp(s / 18. * 3.2, 0., 1.));
}`;
export class Motor {
  constructor(W, H) {
    this.W = W; this.H = H; const tela = document.getElementById('tela'), r = this.r = new THREE.WebGLRenderer({ canvas: tela, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NoToneMapping;
    const A = this.alvo = new THREE.WebGLRenderTarget(W * 2, H * 2, { count: 2, type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(W * 2, H * 2, THREE.UnsignedIntType) }); A.textures[1].minFilter = A.textures[1].magFilter = THREE.NearestFilter;
    this.pos = new THREE.ShaderMaterial({ uniforms: { c: { value: A.textures[0] }, g: { value: A.textures[1] }, z: { value: A.depthTexture }, px: { value: new THREE.Vector2(.5 / W, .5 / H) }, nf: { value: new THREE.Vector2() }, e: { value: W / 1080 }, tinta: { value: new THREE.Color('#15161c') }, esc: { value: 0 }, noite: { value: new THREE.Color('#7377a0') }, grossura: { value: 1 }, ao: { value: null }, oc: { value: 1 }, tec: TEC, tom: { value: new THREE.Color(1, 1, 1) } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: FS, depthTest: false });
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.pos); q.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(q); this.cam = new THREE.PerspectiveCamera(42, W / H, .05, 80);
    this.ba = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false }); this.pos.uniforms.ao.value = this.ba.texture;
    this.pa = new THREE.ShaderMaterial({ uniforms: { g: { value: A.textures[1] }, z: { value: A.depthTexture }, nf: this.pos.uniforms.nf, tn: { value: new THREE.Vector2() }, raio: { value: .55 }, H: { value: H } }, vertexShader: this.pos.vertexShader, fragmentShader: AO, depthTest: false }); this.q = q;
    this.d = document.createElement('canvas'); this.d.width = W; this.d.height = H;
  }
  luz(cena, { de = [9, 16, 12], para = [0, 2, 0], area = 14, sombra = .66, tam = 4096 } = {}) {
    const s = new THREE.DirectionalLight(0xfffaf0, (1 - sombra) * Math.PI); s.position.set(...de); s.target.position.set(...para); s.castShadow = true; s.shadow.mapSize.set(tam, tam);
    Object.assign(s.shadow.camera, { left: -area, right: area, top: area, bottom: -area, near: 1, far: 60 }); s.shadow.bias = -.0006; s.shadow.normalBias = .025; cena.add(s, s.target, new THREE.AmbientLight(0xf7f5fa, sombra * Math.PI)); return s;
  }
  // posição + guinada + inclinação (o que o ajuste de câmera devolve)
  mira(p, yaw, pit, fov, giro = 0) { this.olha(p, [p[0] + Math.sin(yaw) * Math.cos(pit), p[1] + Math.sin(pit), p[2] - Math.cos(yaw) * Math.cos(pit)], fov, giro); }
  olha(de, para, fov = 42, giro = 0) { const c = this.cam; c.fov = fov; c.position.set(...de); c.up.set(0, 1, 0); c.lookAt(...para); c.rotateZ(giro); c.updateProjectionMatrix(); }
  quadro(cena, legenda, { esc = 0, termo = null, traco = 1, fundo = 0xdfedf8, tom = null, rastro = 0, pinta = null } = {}) { tom ? this.pos.uniforms.tom.value.copy(tom) : this.pos.uniforms.tom.value.setRGB(1, 1, 1); this.pos.uniforms.grossura.value = traco;
    const { r, cam } = this, u = this.pos.uniforms; u.nf.value.set(cam.near, cam.far); u.esc.value = esc; r.setRenderTarget(this.alvo); r.setClearColor(fundo, 1); r.clear(); r.render(cena, cam); const ty = Math.tan(cam.fov * Math.PI / 360); this.pa.uniforms.tn.value.set(ty * cam.aspect, ty); this.q.material = this.pa; r.setRenderTarget(this.ba); r.render(this.qs, cam); this.q.material = this.pos; r.setRenderTarget(null); r.render(this.qs, cam);
    const g = this.d.getContext('2d'), k = this.W / 1080; g.drawImage(r.domElement, 0, 0); if (Math.abs(rastro) > 2) for (let i = 1; i < 9; i++) { g.globalAlpha = 1 / (i + 1); g.drawImage(r.domElement, rastro * k * (i / 8 - .5), 0); } g.globalAlpha = 1; g.save(); g.scale(k, k); g.textAlign = 'center'; g.lineJoin = 'round';
    const txt = (s, y, t, c, e) => { g.font = `700 ${t}px Poppins`; g.lineWidth = e; g.strokeStyle = '#17181d'; g.strokeText(s, 540, y); g.fillStyle = c; g.fillText(s, 540, y); };
    if (pinta) pinta(g, txt); if (legenda) txt(legenda, 1342, 80, '#fff', 13); if (termo) txt(termo.t, termo.y || 1020, 108, termo.c, 14); g.restore(); return this.d;
  }
}
