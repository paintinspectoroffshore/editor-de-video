// Peças neutras de palco (não são o mundo do tema): piso quadriculado, terreno, partículas no volume, tubo.
import * as THREE from 'three';
import { acaso, fbm } from '../lib/tempo.js';
import { textura } from '../lib/material.js';
export function piso({ tam = 40, cor = 0x1a1c1f, passo = 1, rough = .6 } = {}) {
  const t = textura('piso', 512, (u, v) => .5 + .2 * fbm(u * 30, v * 30, 2, 4) + (Math.min(u, v) < .008 ? .5 : 0), { rep: [tam / passo, tam / passo], cor: true });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(tam, tam), new THREE.MeshStandardMaterial({ color: cor, map: t, roughness: rough, metalness: 0, envMapIntensity: .08 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m;
}
export function terreno({ w = 30, d = 30, n = 160, altura = 1, escala = .25, cor = 0x3a3f3c, f, rough = .95 } = {}) {
  const g = new THREE.PlaneGeometry(w, d, n, n); g.rotateX(-Math.PI / 2); const p = g.attributes.position, h = f || ((x, z) => (fbm(x * escala + 9, z * escala + 4, 0, 5) - .5) * 2 * altura);
  for (let i = 0; i < p.count; i++) p.setY(i, h(p.getX(i), p.getZ(i))); g.computeVertexNormals();
  const a = (u, v) => .4 + .42 * fbm(u * 60, v * 60, 5, 4) + .18 * fbm(u * 8, v * 8, 2, 3), o = { rep: [w / 5, d / 5] };
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: cor, map: textura('areia', 512, a, { ...o, cor: true }), bumpMap: textura('areia', 512, a, o), bumpScale: 2.5, roughness: rough, envMapIntensity: .25 })); m.receiveShadow = true; m.altura = h; return m;
}
// pó no volume do mundo: dá escala e profundidade quando a câmera anda
export function particulas({ n = 260, caixa = [8, 8, 8], cor = 0xaab6c4, tam = 3, semente = 4, deriva = [.05, .03, 0], a = .5 } = {}) {
  const r = acaso(semente), p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) p[i * 3 + k] = (r() - .5) * caixa[k]; s[i] = r(); }
  const g = new THREE.BufferGeometry(), V = x => ({ value: x }); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: V(0), uCor: V(new THREE.Color(cor)), uTam: V(tam), uEsc: V(1), uA: V(a), uD: V(new THREE.Vector3(...deriva)), uB: V(new THREE.Vector3(...caixa)) },
    vertexShader: 'attribute float s;uniform float uT,uTam,uEsc;uniform vec3 uD,uB;varying float a;void main(){vec3 p=position+uD*uT*(.5+s);p=mod(p+uB*.5,uB)-uB*.5;p.x+=sin(uT*.7+s*30.)*.05;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;a=.25+.75*s*s;gl_PointSize=uTam*uEsc*(.4+s*s*1.6)*clamp(9./-q.z,.3,5.);}',
    fragmentShader: 'varying float a;uniform vec3 uCor;uniform float uA;void main(){gl_FragColor=vec4(uCor*a*uA*smoothstep(.5,.2,length(gl_PointCoord-.5)),1.);}' });
  const o = new THREE.Points(g, m); o.userData.u = m.uniforms; o.frustumCulled = false; return o;
}
export const curva = pts => new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
export const tubo = (pts, r, mat, seg = 120, lados = 16) => { const c = pts.getPointAt ? pts : curva(pts), m = new THREE.Mesh(new THREE.TubeGeometry(c, seg, r, lados), mat); m.castShadow = m.receiveShadow = true; m.userData.curva = c; return m; };
export const sombrear = o => { o.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return o; };
export const malha = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0]) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot); m.castShadow = m.receiveShadow = true; return m; };
