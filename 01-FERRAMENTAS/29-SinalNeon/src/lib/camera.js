import * as THREE from 'three';
import { mix, ease, prog } from './tempo.js';
const R = Math.PI / 180;
// Câmera orbital: {alvo: [x, y, z], dist, az, el, rola, fov}
export function aplicar(cam, { alvo = [0, 0, 0], dist = 10, az = 0, el = 10, rola = 0, fov = 32 }) {
  cam.position.set(alvo[0] + dist * Math.sin(az * R) * Math.cos(el * R), alvo[1] + dist * Math.sin(el * R), alvo[2] + dist * Math.cos(az * R) * Math.cos(el * R));
  cam.up.set(0, 1, 0); cam.lookAt(...alvo); cam.rotateZ(rola * R); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
}
// Presets do CAMERA_PRESETS.json em sequência sobre uma base: comPreset(CAM, base, [[0, .5, 'empurra'], [.5, 3, 'deriva']], t)
export function comPreset(presets, base, seq, t) {
  let d = 1, az = 0, el = 0;
  seq.forEach(([t0, dur, nome], i) => { if (i && t < t0) return; const P = presets[nome], p = ease[P.ease](prog(t, t0, dur)), v = k => mix(P[k][0], P[k][1], p); d *= v('d') / (i ? P.d[0] : 1); az += v('az') - (i ? P.az[0] : 0); el += v('el') - (i ? P.el[0] : 0); });
  return { ...base, fov: base.fov ?? presets.fov, dist: base.dist * d, az: (base.az || 0) + az, el: (base.el || 0) + el };
}
export const nova = (w = 1080, h = 1920) => new THREE.PerspectiveCamera(32, w / h, .05, 400);
