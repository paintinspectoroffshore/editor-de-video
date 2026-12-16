// Peças genéricas reaproveitáveis (sem mundo): mão, braço, engrenagem
import { THREE, V, cor, malha, mesmo, capsula, perfil } from './motor.js';
const PI = Math.PI;
// mão: dorso modelado + 4 dedos com 3 falanges + polegar com unha. dob = [dobra de cada dedo]; dedos para -y, dorso para +z
export function mao(p, e = 1, dob = [.3, .3, .35, .4], abre = .08, pol = .5) {
  const G = new THREE.Group(), L = [], un = cor('#c99a80', { quina: 0 }), pal = malha(new THREE.LatheGeometry([[0, -.2], [.05, -.195], [.082, -.17], [.088, -.11], [.072, -.04], [.052, .02], [.046, .1], [0, .1]].map(v => new THREE.Vector2(...v)), 28), p); pal.scale.z = .5; L.push(pal);
  for (let i = 0; i < 4; i++) { const t = [.95, 1.08, 1, .8][i], r = [.0205, .0215, .0205, .018][i]; let q = V(-.062 + i * .0412, -.155 - [0, .018, .012, -.008][i], 0), ang = dob[i] * .5; const lado = (i - 1.5) * abre; for (let k = 0; k < 3; k++) { const c = [.082, .052, .04][k] * t, d = V(Math.sin(lado) * c, -Math.cos(ang) * c, -Math.sin(ang) * c), n = q.clone().add(d); L.push(capsula(q.toArray(), n.toArray(), r * (1 - k * .07), p, r * (.93 - k * .1))); q = n; ang += dob[i]; } }
  const a = [.055, -.05, -.01], b = [.055 + .085 * Math.sin(pol + .3), -.05 - .085 * Math.cos(pol), -.025], c = [b[0] + .06 * Math.sin(pol), b[1] - .06 * Math.cos(pol), -.04]; L.push(capsula(a, b, .033, p, .024), capsula(b, c, .024, p, .018));
  G.add(...L); mesmo(...L); const u = malha(new THREE.SphereGeometry(.014, 12, 8), un, [c[0] * .98, c[1] + .002, c[2] + .014]); u.scale.set(.9, 1.3, .5); G.add(u); G.userData.id = L[0].userData.id; G.scale.setScalar(e); return G; }
// braço + mão sem emenda: a mão nasce no punho, na direção do antebraço
export function braco(a, b, r, p, r2, gira, o) { const G = new THREE.Group(), c = capsula(a, b, r, p, r2), m = mao(p, r2 / .046, ...o); m.position.set(...b); m.quaternion.setFromUnitVectors(V(0, -1, 0), V(...b).sub(V(...a)).normalize()); m.rotateY(gira); c.userData.id = m.userData.id; G.add(c, m); return G; }
// engrenagem com dentes e furos (eixo em x)
export function engren(r, n, dente, larg, m, nf, rf, df) { const P = []; for (let i = 0; i < n; i++) for (const [a, q] of [[0, r - dente], [.28, r], [.55, r], [.8, r - dente]]) { const t = (i + a) / n * PI * 2; P.push([Math.cos(t) * q, Math.sin(t) * q]); } const o = perfil(P, larg, m, Array.from({ length: nf }, (_, i) => [Math.cos(i / nf * PI * 2 + .3) * df, Math.sin(i / nf * PI * 2 + .3) * df, rf])); o.rotation.y = PI / 2; return o; }
