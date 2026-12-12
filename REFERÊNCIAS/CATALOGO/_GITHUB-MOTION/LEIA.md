# Motion do GitHub: Animate (AN-*) e Claude Motion (CM-*)

Leva de 11/12/2026. Demos em `demos/<ID>.mp4` + pôster `<ID>.jpg` (mp4 fora do git; regravar pelos comandos abaixo).

## Animate (cth9191/animate, MIT) · AN-01 a AN-07
- Skill `animate` em `.claude/skills/animate` (cópia do repo; licença `LICENSE-animate.txt`).
- Demos em PT-BR: `FERRAMENTAS/Animate/demos/<estilo>/` (piece.json + src/). Ordem: 01 cut-paper · 02 crosshatch · 03 riso · 04 sketchbook · 05 math · 06 pixel · 07 isometric.
- Playwright: o export usa o calço `FERRAMENTAS/Animate/pw-shim` (playwright do CarrosselVivo + o Chromium headless já baixado). `github_motion.py an-render` já aplica.
- Novo vídeo: `python 00-SISTEMA/bin/github_motion.py an-novo <slug> AN-NN` → skill animate → `an-render <slug>`.

## Claude Motion (whaleyxbt/claude-motion, MIT) · CM-01 a CM-03
- Toolkit em `FERRAMENTAS/ClaudeMotion` (npm install já feito; node_modules/out fora do git). Skills `cm-*`.
- CM-01 = `npm run build` (EffortVideo, Remotion, som sintetizado). CM-02 = `node sims/capture.mjs crawlers`, CM-03 = `node sims/capture.mjs engine` (textos do motor traduzidos; marca d'água do autor removida). Navegador: `CHROMIUM=<chrome-headless-shell.exe>`.
- Sim "dossier" ficou de fora (monta ficha de uma pessoa a partir do usuário: tema de exposição de dados).
