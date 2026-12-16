// Funde sozinho as peças que nunca se mexem umas em relação às outras: menos chamadas de desenho, mesma imagem.
// Como sabe quem é fixo: passa `estado` por TODOS os quadros do vídeo e anota quem mudou de posição, giro, escala, visibilidade,
// pai, material ou geometria. O que mudou fica como está; o resto é somado por (grupo que o carrega, material, sombra, atributos).
// Fora da fusão: transparente (a ordem importa), instanciado, com osso, morph, vários materiais, filhos ou onBeforeRender, e espelhado.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function fundirFixos(scene, tempos, estado) {
  const todos = []; scene.traverse(o => todos.push(o));
  const foto = o => { const p = o.position, q = o.quaternion, s = o.scale; return [p.x, p.y, p.z, q.x, q.y, q.z, q.w, s.x, s.y, s.z, +o.visible, o.parent?.id ?? 0, o.material?.id ?? 0, o.geometry?.id ?? 0, o.geometry?.attributes?.position?.version ?? 0, +o.castShadow, +o.receiveShadow, o.renderOrder, +o.matrixAutoUpdate]; };
  const antes = new Map(), movel = new Set();
  for (const t of tempos) { estado(t); for (const o of todos) { if (movel.has(o)) continue; const f = foto(o), a = antes.get(o); if (!a) antes.set(o, f); else for (let i = 0; i < f.length; i++) if (f[i] !== a[i]) { movel.add(o); break; } } }
  scene.updateMatrixWorld(true);
  const grupos = new Map(), inv = new THREE.Matrix4(), rel = new THREE.Matrix4(); let eram = 0, viraram = 0;
  for (const o of todos) {
    const g = o.geometry, m = o.material;
    if (!o.isMesh || movel.has(o) || !o.visible || !o.matrixAutoUpdate || o.isInstancedMesh || o.isSkinnedMesh || o.isBatchedMesh || o.children.length || Array.isArray(m) || m.transparent || m.transmission > 0 || m.wireframe
      || Object.keys(g.morphAttributes).length || g.drawRange.start || g.drawRange.count !== Infinity || g.isInstancedBufferGeometry || o.customDepthMaterial || Object.hasOwn(o, 'onBeforeRender') || Object.hasOwn(o, 'onAfterRender') || Object.values(g.attributes).some(a => a.isInterleavedBufferAttribute)) continue;
    let dono = o.parent; while (dono && dono !== scene && !movel.has(dono)) { if (!dono.visible) break; dono = dono.parent; }
    if (!dono || (dono !== scene && !movel.has(dono))) continue;
    rel.multiplyMatrices(inv.copy(dono.matrixWorld).invert(), o.matrixWorld); if (rel.determinant() <= 0) continue;
    const k = [dono.id, m.id, +o.castShadow, +o.receiveShadow, o.renderOrder, o.layers.mask, +o.frustumCulled, !!g.index, ...Object.keys(g.attributes).sort().map(n => n + g.attributes[n].itemSize + g.attributes[n].array.constructor.name + g.attributes[n].normalized)].join('|');
    if (!grupos.has(k)) grupos.set(k, { dono, itens: [] }); grupos.get(k).itens.push([o, rel.clone()]);
  }
  for (const { dono, itens } of grupos.values()) {
    if (itens.length < 2) continue; const a = itens[0][0], gs = itens.map(([o, r]) => { const c = o.geometry.clone().applyMatrix4(r); c.clearGroups(); return c; }), g = mergeGeometries(gs, false); gs.forEach(x => x.dispose()); if (!g) continue;
    const n = new THREE.Mesh(g, a.material); n.castShadow = a.castShadow; n.receiveShadow = a.receiveShadow; n.renderOrder = a.renderOrder; n.layers.mask = a.layers.mask; n.frustumCulled = a.frustumCulled; n.name = 'fundido'; dono.add(n);
    for (const [o] of itens) o.removeFromParent(); eram += itens.length; viraram++;
  }
  return { eram, viraram, moveis: movel.size, total: todos.length };
}
