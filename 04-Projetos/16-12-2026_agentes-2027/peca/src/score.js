  // TRILHA — agentes em 2027: pad calmo por ato, um pluck em cada corte, blips nas quedas e nos números.
  const T = TIMELINE, C0 = T0;
  to = 'm';
  const ACORDES = [['D3', 'A3', 'E4'], ['A2', 'E3', 'Cs4'], ['B2', 'Fs3', 'D4'], ['G2', 'D3', 'B3']];
  C0.forEach((t, i) => pad(t, TF(i) + 0.05, ACORDES[i % 4], 0.028, { type: 'triangle', cut: 1300, att: 0.3, rel: 0.3, send: 0.5 }));
  C0.forEach((t, i) => { if (i) pluck(t, nz(['A4', 'E4', 'Fs4', 'D4'][i % 4]), 0.12, (i % 2 ? 0.15 : -0.15), 0.6, 2200, 0.3); });
  to = 's';
  C0.forEach((t) => { for (let k = 0; k < 3; k++) blip(t + 0.1 + k * 0.08, 900 + k * 120, 700, 0.025, 0.03); });
  [VW(0, 'agentes'), VW(1, 'cinquenta'), VW(2, 'quatrocentos'), VW(3, 'cinco'), VW(5, 'quarenta'), VW(6, 'setenta'), VW(8, 'confere')].forEach((t) => blip(t, 1400, 2200, 0.06, 0.035));
  noiseHit(VW(4, 'apagou'), 0.5, 'bandpass', 700, 1.2, 0.04, 0, 0.2, 1800);
  sweep(T0[8] - 0.45, T0[8], 0.01, 500, 2400, 0);
