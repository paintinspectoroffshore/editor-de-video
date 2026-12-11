// Globo de pontos com rotas de dados: continentes em pontos, cidades que pulsam e arcos de luz com pacotes viajando.
import { criar, THREE, cl, ss, mix, outBack, outCubic, inOut, sem, texto, caixa, texCanvas } from './lib.js';

const E = await criar({ dur: 9, fps: 24, fov: 28, sub: 10, bloom: 0.9, expo: 1.0, vig: 0.32, env: 0.3, contraste: 0.25 });
const { scene, camera } = E; const W = E.W, H = E.H, S = W / 1920;
E.fundoGradiente([[0, '#0c1a3a'], [0.5, '#060c20'], [1, '#02040b']], 0.62, 0.5, 0.85);
scene.add(new THREE.AmbientLight('#7090ff', 0.5));
const sol = new THREE.DirectionalLight('#9fd0ff', 2.2); sol.position.set(-6, 4, 6); scene.add(sol);

const R = 2;
const vz = new THREE.Vector3(0, 0, 1);
const ll = (lat, lon, r = R) => { const a = THREE.MathUtils.degToRad(lat), o = THREE.MathUtils.degToRad(lon); return new THREE.Vector3(Math.cos(a) * Math.sin(o) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(o) * r); };
const terra = new THREE.Group(); scene.add(terra);

// corpo do globo + grade
const gradeTex = texCanvas(2048, 1024, (x, w, h) => { x.fillStyle = '#071433'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(80,150,255,0.22)'; x.lineWidth = 2; for (let i = 0; i <= 24; i++) { x.beginPath(); x.moveTo(i * w / 24, 0); x.lineTo(i * w / 24, h); x.stroke(); } for (let j = 1; j < 12; j++) { x.beginPath(); x.moveTo(0, j * h / 12); x.lineTo(w, j * h / 12); x.stroke(); } });
terra.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.995, 96, 64), new THREE.MeshStandardMaterial({ map: gradeTex, roughness: 0.35, metalness: 0.4, emissive: '#0a1e4a', emissiveIntensity: 0.6 })));

// continentes (polígonos aproximados em [lon, lat])
const POLI = [
  [[-168,66],[-140,70],[-110,72],[-82,70],[-62,60],[-55,50],[-67,45],[-76,35],[-81,25],[-90,29],[-97,26],[-97,18],[-92,15],[-86,12],[-82,9],[-88,13],[-105,20],[-110,24],[-117,32],[-124,40],[-125,49],[-135,58],[-150,60],[-166,60]],
  [[-72,78],[-40,83],[-20,80],[-22,70],[-42,60],[-55,66]],
  [[-82,9],[-77,8],[-72,12],[-62,10],[-50,0],[-35,-6],[-39,-14],[-48,-26],[-58,-35],[-65,-42],[-68,-52],[-72,-52],[-74,-40],[-71,-20],[-77,-12],[-81,-4],[-79,3]],
  [[-10,36],[-9,43],[-2,47],[-5,49],[2,51],[8,54],[10,58],[5,62],[15,69],[30,70],[40,67],[40,55],[30,46],[28,41],[22,37],[12,38],[8,44],[3,43],[-5,36]],
  [[-17,21],[-10,30],[-5,36],[10,37],[20,32],[32,31],[34,28],[43,12],[51,12],[41,-3],[40,-15],[35,-25],[27,-34],[18,-34],[12,-18],[9,-1],[9,4],[-8,4],[-17,14]],
  [[30,46],[40,55],[40,67],[60,70],[100,77],[140,72],[170,69],[160,60],[140,52],[142,46],[130,42],[122,40],[122,30],[110,20],[106,10],[100,2],[98,16],[92,22],[80,14],[77,8],[72,20],[66,25],[57,26],[50,30],[56,23],[58,20],[43,13],[35,28],[34,32],[28,37],[28,41]],
  [[114,-22],[122,-18],[131,-12],[142,-11],[146,-19],[153,-26],[150,-37],[140,-38],[130,-32],[115,-34]],
  [[130,31],[135,34],[140,36],[142,42],[141,45],[139,38],[132,34]],
  [[-5,50],[1,51],[0,55],[-3,58],[-6,56]],
  [[95,5],[106,-6],[104,-6],[96,2]], [[109,1],[117,7],[119,1],[116,-4],[110,-3]],
  [[44,-13],[50,-15],[49,-25],[44,-24]], [[166,-46],[174,-41],[178,-38],[173,-35],[168,-44]],
];
function dentro(lon, lat, p) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) c = !c; } return c; }
const pts = []; const NF = 32000, ga = Math.PI * (3 - Math.sqrt(5));
for (let i = 0; i < NF; i++) { const y = 1 - 2 * (i + 0.5) / NF, r = Math.sqrt(1 - y * y), th = ga * i; const lat = Math.asin(y) * 180 / Math.PI; const lon = Math.atan2(r * Math.sin(th), r * Math.cos(th)) * 180 / Math.PI; if (POLI.some(p => dentro(lon, lat, p))) pts.push(ll(lat, lon)); }
const pontos = new THREE.InstancedMesh(new THREE.CircleGeometry(0.0155, 7), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), pts.length);
const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color(), rr = sem(3), um = new THREE.Vector3(1, 1, 1);
pts.forEach((p, i) => { q.setFromUnitVectors(vz, p.clone().normalize()); m4.compose(p.clone().multiplyScalar(1.003), q, um); pontos.setMatrixAt(i, m4); col.set('#3fa8ff').lerp(new THREE.Color('#9be7ff'), rr() * 0.8); pontos.setColorAt(i, col); });
terra.add(pontos);

// atmosfera (brilho de borda) e halo
const VSA = 'varying vec3 n; varying vec3 v; void main(){ n = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0); v = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }';
scene.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.16, 64, 48), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, vertexShader: VSA,
  fragmentShader: 'varying vec3 n; varying vec3 v; void main(){ float f = pow(clamp(dot(-n, v) , 0.0, 1.0), 2.6); gl_FragColor = vec4(vec3(0.25,0.55,1.0) * f * 1.5, f); }' })));
scene.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.012, 64, 48), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: VSA,
  fragmentShader: 'varying vec3 n; varying vec3 v; void main(){ float f = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.0); gl_FragColor = vec4(vec3(0.2,0.5,1.0) * f * 0.9, f); }' })));
// estrelas
{ const r = sem(21), g = new THREE.BufferGeometry(), a = []; for (let i = 0; i < 900; i++) { const u = r() * 2 - 1, th = r() * 6.28, s = Math.sqrt(1 - u * u), d = 40 + r() * 30; a.push(Math.cos(th) * s * d, u * d, Math.sin(th) * s * d); } g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: '#9fb6ff', size: 0.12, sizeAttenuation: true, transparent: true, opacity: 0.8 }))); }

// cidades e rotas
const CID = [['São Paulo', -23.5, -46.6], ['Lisboa', 38.7, -9.1], ['Nova York', 40.7, -74], ['Londres', 51.5, -0.1], ['Dubai', 25.2, 55.3], ['Mumbai', 19, 72.9], ['Singapura', 1.35, 103.8], ['Tóquio', 35.7, 139.7], ['Sydney', -33.9, 151.2], ['Joanesburgo', -26.2, 28], ['Los Angeles', 34, -118], ['Fortaleza', -3.7, -38.5]];
const ROT = [[0, 11], [0, 1], [0, 2], [2, 3], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 10], [10, 2], [6, 8], [3, 9], [0, 9], [7, 8], [1, 9], [9, 4]];
const cidMarca = CID.map(([n, la, lo], i) => {
  const p = ll(la, lo, R * 1.004); const g = new THREE.Group(); g.position.copy(p); g.quaternion.setFromUnitVectors(vz, p.clone().normalize());
  const nucleo = new THREE.Mesh(new THREE.CircleGeometry(0.045, 20), new THREE.MeshBasicMaterial({ color: '#ffffff' })); g.add(nucleo);
  const anel = new THREE.Mesh(new THREE.RingGeometry(0.07, 0.085, 40), new THREE.MeshBasicMaterial({ color: i === 0 ? '#ff5fa8' : '#58e0ff', transparent: true, depthWrite: false })); g.add(anel);
  terra.add(g); return { g, anel, p, nome: n, t0: 0.5 + i * 0.22 };
});
const matArco = (cor, seed) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { cor: { value: new THREE.Color(cor) }, t: { value: 0 }, grow: { value: 0 }, seed: { value: seed } },
  vertexShader: 'varying float u; void main(){ u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform vec3 cor; uniform float t, grow, seed; varying float u;
    void main(){ if (u > grow) discard; float p = fract(t * 0.35 + seed); float d = u - p; d = d < 0.0 ? d + 1.0 : d;
      float pulso = pow(d, 18.0); float base = 0.34; float borda = smoothstep(grow, grow - 0.04, u);
      vec3 c = cor * (base + pulso * 3.2) + vec3(1.0) * pulso * 0.8; gl_FragColor = vec4(c * borda, (base + pulso) * borda); }` });
const arcos = ROT.map(([a, b], k) => {
  const A = cidMarca[a].p.clone().normalize(), B = cidMarca[b].p.clone().normalize(); const ang = A.angleTo(B);
  const pc = []; for (let i = 0; i <= 48; i++) { const f = i / 48; const dir = A.clone().multiplyScalar(Math.sin((1 - f) * ang)).add(B.clone().multiplyScalar(Math.sin(f * ang))).divideScalar(Math.sin(ang)).normalize(); pc.push(dir.multiplyScalar(R * (1.004 + Math.sin(f * Math.PI) * (0.03 + ang * 0.11)))); }
  const mat = matArco(a === 0 || b === 0 ? '#ff6fb4' : '#4fd8ff', (k * 0.137) % 1);
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pc), 96, 0.0095, 6, false), mat); terra.add(m);
  return { m, mat, t0: Math.max(cidMarca[a].t0, cidMarca[b].t0) + 0.35 + k * 0.07 };
});

const T = { titulo: 0.3, contador: 2.0, fim: 7.3 };
E.update = (t) => {
  terra.rotation.set(0.38, mix(0.85, -2.45, inOut(t / 9) * 0.35 + t / 9 * 0.65), 0);
  const d = mix(13.2, 11.2, ss(t, 0, 9)), ox = -2.2 + 2.2 * ss(t, T.fim, T.fim + 0.8);
  camera.position.set(ox + Math.sin(t * 0.12) * 0.5, 0.2, d); camera.lookAt(ox, 0, 0);
  cidMarca.forEach((c) => { const p = outBack((t - c.t0) / 0.6, 1.6); c.g.scale.setScalar(Math.max(p, 0.0001)); const k = ((t - c.t0) * 0.9) % 1; c.anel.scale.setScalar(t > c.t0 ? 1 + k * 1.8 : 0.0001); c.anel.material.opacity = t > c.t0 ? (1 - k) * 0.9 : 0; });
  arcos.forEach(a => { a.mat.uniforms.t.value = t; a.mat.uniforms.grow.value = outCubic((t - a.t0) / 1.0) * 1.02; a.m.visible = t > a.t0; });
};
for (const k of [1, 3, 5, 7, 8.5]) E.KEYS.push({ id: 'k' + k, t: k });

E.overlay = (c, t) => {
  const a1 = ss(t, T.titulo, T.titulo + 0.7) * (1 - ss(t, T.fim - 0.2, T.fim + 0.4));
  if (a1 > 0.01) { const dy = (1 - outCubic((t - T.titulo) / 0.8)) * 26; texto(c, 'REDE GLOBAL', 100 * S, (210 + dy) * S, { tam: 30 * S, peso: 700, cor: '#58e0ff', alfa: a1, espaco: 8 * S }); texto(c, 'PARA ONDE VAI', 100 * S, (290 + dy) * S, { tam: 84 * S, peso: 900, cor: '#fff', alfa: a1 }); texto(c, 'O SEU DADO', 100 * S, (378 + dy) * S, { tam: 84 * S, peso: 900, cor: '#ff6fb4', alfa: a1 }); }
  const cp = camera.position.clone().normalize();
  cidMarca.forEach((m) => {
    const w = new THREE.Vector3(); m.g.getWorldPosition(w); const vis = w.clone().normalize().dot(cp);
    const al = ss(t, m.t0 + 0.2, m.t0 + 0.7) * ss(vis, 0.28, 0.5) * (1 - ss(t, T.fim, T.fim + 0.5));
    if (al < 0.02) return; const [x, y] = E.tela(w);
    c.save(); c.globalAlpha = al; c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 2 * S; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 34 * S, y - 40 * S); c.lineTo(x + 70 * S, y - 40 * S); c.stroke(); c.restore();
    texto(c, m.nome.toUpperCase(), x + 78 * S, y - 32 * S, { tam: 22 * S, peso: 900, cor: '#ffffff', alfa: al, espaco: 2 * S, sombra: '#000' });
  });
  const a2 = ss(t, T.contador, T.contador + 0.6) * (1 - ss(t, T.fim, T.fim + 0.5));
  if (a2 > 0.01) { const n = Math.round(mix(0, 1284960, outCubic((t - T.contador) / 4.5))); const s = n.toLocaleString('pt-BR');
    caixa(c, 100 * S, 790 * S, 520 * S, 170 * S, 22 * S, `rgba(10,24,60,${0.7 * a2})`, `rgba(88,224,255,${0.5 * a2})`, 2 * S);
    texto(c, 'PACOTES POR SEGUNDO', 132 * S, 842 * S, { tam: 22 * S, peso: 700, cor: '#58e0ff', alfa: a2, espaco: 4 * S }); texto(c, s, 132 * S, 924 * S, { tam: 72 * S, peso: 900, cor: '#fff', alfa: a2 }); }
  const a3 = ss(t, T.fim + 0.2, T.fim + 0.8);
  if (a3 > 0.01) { const dy = (1 - outCubic((t - T.fim - 0.2) / 0.7)) * 24; c.save(); c.fillStyle = `rgba(2,6,16,${0.55 * a3})`; c.fillRect(0, 0, W, H); c.restore();
    texto(c, 'SEU DADO DÁ A VOLTA AO MUNDO', W / 2, (500 + dy) * S, { tam: 66 * S, peso: 900, cor: '#fff', alfa: a3, alinha: 'center' }); texto(c, 'EM MENOS DE 1 SEGUNDO', W / 2, (592 + dy) * S, { tam: 66 * S, peso: 900, cor: '#58e0ff', alfa: a3, alinha: 'center' }); }
};
E.pronto();
