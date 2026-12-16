import * as THREE from 'three';
import { fbm } from './tempo.js';
const cache = new Map();
// textura procedural em canvas: f(u, v) -> 0..1 (cinza) ou [r, g, b]
export function textura(nome, n, f, { rep = [1, 1], cor = false } = {}) {
  if (!cache.has(nome)) {
    const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), d = g.createImageData(n, n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = f(x / n, y / n), i = (y * n + x) * 4, a = Array.isArray(v) ? v : [v, v, v]; for (let k = 0; k < 3; k++) d.data[i + k] = Math.max(0, Math.min(255, a[k] * 255)); d.data[i + 3] = 255; }
    g.putImageData(d, 0, 0); cache.set(nome, c);
  }
  const t = new THREE.CanvasTexture(cache.get(nome)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 8; if (cor) t.colorSpace = THREE.SRGBColorSpace; return t;
}
// textura desenhada (rótulo, tela, placa): d(g, w, h)
export function desenhada(w, h, d) { const c = document.createElement('canvas'); c.width = w; c.height = h; d(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const gasto = rep => textura('gasto', 256, (u, v) => .45 + .75 * fbm(u * 14, v * 14, 3, 5), { rep });
const poro = rep => textura('poro', 256, (u, v) => fbm(u * 40, v * 40, 7, 3) * .6 + .4 * fbm(u * 8, v * 8, 1, 3), { rep });
export const metal = (cor = 0x8c95a3, rough = .4, { rep = [2, 2], ...o } = {}) => new THREE.MeshStandardMaterial({ color: cor, metalness: 1, roughness: rough, roughnessMap: gasto(rep), bumpMap: poro(rep), bumpScale: .25, envMapIntensity: 1.1, ...o });
export const fosco = (cor = 0x23282f, rough = .8, { rep = [3, 3], relevo = .6, ...o } = {}) => new THREE.MeshStandardMaterial({ color: cor, metalness: .05, roughness: rough, bumpMap: poro(rep), bumpScale: relevo, envMapIntensity: .5, ...o });
export const borracha = (cor = 0x101215, o = {}) => fosco(cor, .5, { relevo: .3, envMapIntensity: .9, ...o });
export const vidro = (cor = 0xbfd6e8, op = .16, o = {}) => new THREE.MeshPhysicalMaterial({ color: cor, transparent: true, opacity: op, roughness: .06, metalness: 0, clearcoat: 1, envMapIntensity: 1.6, depthWrite: false, side: 2, ...o });
export const neon = (cor = '#C9F24D', i = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(i), transparent: true });
// raio-x: só as bordas acendem (o objeto real vira "eco" ou vidro)
export function raiox(cor = '#C9F24D', forca = 1, { pot = 2.6, fundo = .03 } = {}) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: 2, uniforms: { uCor: { value: new THREE.Color(cor) }, uF: { value: forca }, uP: { value: pot }, uB: { value: fundo } },
    vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying vec3 n,v;uniform vec3 uCor;uniform float uF,uP,uB;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),uP);gl_FragColor=vec4(uCor*uF*(f+uB),1.);}' });
}
export const arestas = (geo, cor = '#C9F24D', op = .9, ang = 25) => new THREE.LineSegments(new THREE.EdgesGeometry(geo, ang), new THREE.LineBasicMaterial({ color: cor, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false }));
