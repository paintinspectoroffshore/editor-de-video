// =====================================================================
//  ERAS E CÂMERAS — agentes em 2027. Corte seco na fala (sem ponte); cada cena aproxima devagar (≤ 4%).
// =====================================================================
const ERA_BG = NOMES.map(() => PAL.paper);
function pieceCam(era, t) { const z = era <= 1 ? 1.1 : 1.035, p = era === 1 ? [470, 1040] : [480, 1000]; return push(t, T0[era] + 0.4, TF(era), { z, p, to: p }); }
const BRIDGES = [];
