// Biblioteca comum dos motions 19+ do atlas: estúdio, subquadros acumulados (antisserrilhado + desfoque de movimento),
// brilho (bloom), tom neutro, vinheta, grão e camada 2D de textos. Tudo é função do tempo: renderAt(t).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export { THREE };
export const cl = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
export const ss = (x, a, b) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mix = (a, b, t) => a + (b - a) * t;
export const outCubic = t => 1 - Math.pow(1 - cl(t), 3);
export const inCubic = t => Math.pow(cl(t), 3);
export const inOut = t => { t = cl(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const outBack = (t, c = 1.2) => { t = cl(t); const u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export const outElastic = t => { t = cl(t); return t === 0 || t === 1 ? t : Math.pow(2, -9 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1; };
export function sem(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };

export const FONTE = '"Inter", "Segoe UI", Arial, sans-serif';

export async function criar(cfg) {
  const qs = new URLSearchParams(location.search);
  const W = cfg.W || 1920, H = cfg.H || 1080;
  const FPS = cfg.fps || 24, DUR = cfg.dur;
  const SUB = qs.get('q') === 'rascunho' ? 3 : (cfg.sub || 12);
  const OBT = cfg.obturador ?? 0.5;
  await Promise.all(['700', '900'].map(w => document.fonts.load(`${w} 40px Inter`)));

  const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.autoClear = true;
  renderer.domElement.style.display = 'none';
  document.body.appendChild(renderer.domElement);
  const tela2d = document.createElement('canvas'); tela2d.width = W; tela2d.height = H;
  document.body.appendChild(tela2d);
  const ctx = tela2d.getContext('2d');

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = cfg.env ?? 0.9;
  const camera = new THREE.PerspectiveCamera(cfg.fov || 30, W / H, 0.1, 200);

  const E = { THREE, scene, camera, renderer, W, H, FPS, DUR, ctx, update: () => {}, overlay: () => {}, KEYS: [] };

  // gradiente de fundo em espaço de tela
  E.fundoGradiente = (stops, cx = 0.5, cy = 0.45, raio = 0.75) => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * H / W);
    const x = c.getContext('2d'); const g = x.createRadialGradient(c.width * cx, c.height * cy, 0, c.width * cx, c.height * cy, c.width * raio);
    stops.forEach(([p, col]) => g.addColorStop(p, col)); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t;
  };
  E.luzChave = (cor, inten, pos, area = 6, sombra = 4096) => {
    const l = new THREE.DirectionalLight(cor, inten); l.position.copy(pos); l.castShadow = true; l.shadow.mapSize.set(sombra, sombra);
    Object.assign(l.shadow.camera, { left: -area, right: area, top: area, bottom: -area, near: 0.5, far: 60 });
    l.shadow.bias = -0.0004; l.shadow.normalBias = 0.02; l.shadow.radius = 3; scene.add(l, l.target); return l;
  };

  // ---------- pós: soma de subquadros + brilho + tom ----------
  const rtCena = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
  const rtSoma = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, depthBuffer: false });
  const mk = (d) => [0, 1].map(() => new THREE.WebGLRenderTarget(Math.round(W / d), Math.round(H / d), { type: THREE.HalfFloatType, depthBuffer: false }));
  const mip4 = mk(4), mip10 = mk(10);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  const camQ = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const cenaQ = new THREE.Scene(); cenaQ.add(quad);
  const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  const base = { vertexShader: VS, depthTest: false, depthWrite: false };
  const mSoma = new THREE.ShaderMaterial({ ...base, uniforms: { tx: { value: rtCena.texture }, peso: { value: 1 } },
    fragmentShader: 'uniform sampler2D tx; uniform float peso; varying vec2 vUv; void main(){ vec3 c = texture2D(tx, vUv).rgb; if (any(isnan(c)) || any(isinf(c))) c = vec3(0.0); gl_FragColor = vec4(min(c, vec3(40.0)) * peso, 1.0); }',
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
  const mBright = new THREE.ShaderMaterial({ ...base, uniforms: { tx: { value: rtSoma.texture }, lim: { value: 0.9 }, st: { value: new THREE.Vector2(1 / W, 1 / H) } },
    fragmentShader: `uniform sampler2D tx; uniform float lim; uniform vec2 st; varying vec2 vUv;
      vec3 f(vec2 o){ vec3 c = texture2D(tx, vUv + o * st).rgb; float l = max(c.r, max(c.g, c.b)); return c * smoothstep(lim, lim + 0.9, l); }
      void main(){ vec3 s = vec3(0.0); for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) s += f(vec2(float(i), float(j))); gl_FragColor = vec4(s / 25.0, 1.0); }` });
  const mBlur = new THREE.ShaderMaterial({ ...base, uniforms: { tx: { value: null }, dir: { value: new THREE.Vector2() } },
    fragmentShader: `uniform sampler2D tx; uniform vec2 dir; varying vec2 vUv; void main(){
      vec3 s = texture2D(tx, vUv).rgb * 0.2270270270;
      s += (texture2D(tx, vUv + dir * 1.3846153846).rgb + texture2D(tx, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
      s += (texture2D(tx, vUv + dir * 3.2307692308).rgb + texture2D(tx, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
      gl_FragColor = vec4(s, 1.0); }` });
  const mFinal = new THREE.ShaderMaterial({ ...base,
    uniforms: { tx: { value: rtSoma.texture }, b1: { value: mip4[0].texture }, b2: { value: mip10[0].texture }, bloom: { value: cfg.bloom || 0 }, semente: { value: 0 }, expo: { value: cfg.expo || 1 }, vig: { value: cfg.vig ?? 0.16 }, cont: { value: cfg.contraste ?? 0.18 }, aberr: { value: cfg.aberracao || 0 } },
    fragmentShader: `uniform sampler2D tx, b1, b2; uniform float bloom, semente, expo, vig, cont, aberr; varying vec2 vUv;
      vec3 neutro(vec3 c){ float x = min(c.r, min(c.g, c.b)); float o = x < 0.08 ? x - 6.25 * x * x : 0.04; c -= o;
        float p = max(c.r, max(c.g, c.b)); if (p < 0.76) return c; float d = 0.24; float np = 1.0 - d * d / (p + d - 0.76); c *= np / p;
        float g = 1.0 - 1.0 / (0.15 * (p - np) + 1.0); return mix(c, vec3(np), g); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + semente) * 43758.5453); }
      void main(){
        vec2 uv = vUv; vec2 q = uv - 0.5;
        vec3 c = texture2D(tx, uv).rgb;
        if (aberr > 0.0) { c.r = texture2D(tx, uv + q * aberr).r; c.b = texture2D(tx, uv - q * aberr).b; }
        c += (texture2D(b1, uv).rgb * 0.7 + texture2D(b2, uv).rgb * 1.1) * bloom;
        c = neutro(c * expo);
        c = mix(c, c * c * (3.0 - 2.0 * c), cont);
        q.x *= 1.25; c *= 1.0 - vig * smoothstep(0.4, 0.95, length(q));
        c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
        c += (h(gl_FragCoord.xy) - 0.5) * 0.012;
        gl_FragColor = vec4(c, 1.0); }` });
  const passe = (mat, alvo) => { quad.material = mat; renderer.setRenderTarget(alvo); renderer.render(cenaQ, camQ); };

  E.renderAt = (t) => {
    renderer.setRenderTarget(rtSoma); renderer.setClearColor(0x000000, 1); renderer.clear();
    for (let s = 0; s < SUB; s++) {
      const tt = t + ((s + 0.5) / SUB - 0.5) * OBT / FPS;
      E.update(tt, E);
      scene.updateMatrixWorld(true); camera.updateMatrixWorld(true);
      const jx = (halton(s + 1, 2) - 0.5), jy = (halton(s + 1, 3) - 0.5);
      camera.setViewOffset(W, H, jx, jy, W, H); camera.updateProjectionMatrix();
      renderer.setRenderTarget(rtCena); renderer.render(scene, camera);
      mSoma.uniforms.peso.value = 1 / SUB;
      renderer.autoClear = false; passe(mSoma, rtSoma); renderer.autoClear = true;
    }
    camera.clearViewOffset(); camera.updateProjectionMatrix();
    E.update(t, E); scene.updateMatrixWorld(true); camera.updateMatrixWorld(true);
    if (cfg.bloom) {
      for (const [mp, k] of [[mip4, 1], [mip10, 2]]) {
        mBright.uniforms.st.value.set(k * 2.2 / W, k * 2.2 / H); passe(mBright, mp[0]);
        for (let i = 0; i < 3; i++) {
          mBlur.uniforms.tx.value = mp[0].texture; mBlur.uniforms.dir.value.set(1 / mp[0].width, 0); passe(mBlur, mp[1]);
          mBlur.uniforms.tx.value = mp[1].texture; mBlur.uniforms.dir.value.set(0, 1 / mp[0].height); passe(mBlur, mp[0]);
        }
      }
    }
    mFinal.uniforms.semente.value = (t * 31.7) % 7;
    passe(mFinal, null);
    ctx.drawImage(renderer.domElement, 0, 0);
    E.overlay(ctx, t, E);
  };
  E.grab = (q = 0.95) => tela2d.toDataURL('image/jpeg', q).split(',')[1];
  const v = new THREE.Vector3();
  E.tela = (p) => { v.copy(p).project(camera); return [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H, v.z]; };
  E.pronto = () => {
    window.DURATION = DUR; window.FPS = FPS; window.W = W; window.H = H; window.KEYS = E.KEYS;
    window.renderAt = E.renderAt; window.grab = E.grab;
    window.gpuInfo = renderer.getContext().getParameter(renderer.getContext().getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL || 7937);
    E.renderAt(0); window.ready = true;
  };
  return E;
}

// ---------- utilidades de texto 2D e materiais ----------
export function texto(ctx, s, x, y, { tam = 48, peso = 700, cor = '#fff', alinha = 'left', alfa = 1, espaco = 0, sombra = null } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.font = `${peso} ${tam}px ${FONTE}`; ctx.textAlign = alinha; ctx.textBaseline = 'alphabetic';
  try { ctx.letterSpacing = espaco + 'px'; } catch (e) {}
  if (sombra) { ctx.shadowColor = sombra; ctx.shadowBlur = tam * 0.3; }
  ctx.fillStyle = cor; ctx.fillText(s, x, y); ctx.restore();
}
export function caixa(ctx, x, y, w, h, r, fill, stroke, lw = 2) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
export function texCanvas(w, h, fn, rep = false) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
export function roughNoise(w = 512, rep = true, grao = 0.5) {
  return texCanvas(w, w, (x) => { const d = x.createImageData(w, w); for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (Math.random() - 0.5) * 255 * grao; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); }, rep);
}
