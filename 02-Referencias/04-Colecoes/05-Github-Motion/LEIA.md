# Motion do GitHub: Animate (AN-*), Claude Motion (CM-*), Claude Video (CV-*), Animation Styles (AS-*), Style Motion (SM-*)

Leva de 11/12/2026. Demos em `demos/<ID>.mp4` + pôster `<ID>.jpg` (mp4 fora do git; regravar pelos comandos abaixo).

## Animate (cth9191/animate, MIT) · AN-01 a AN-07
- Skill `animate` em `.claude/skills/animate` (cópia do repo; licença `LICENSE-animate.txt`).
- Demos em PT-BR: `01-Ferramentas/02-Animate/demos/<estilo>/` (piece.json + src/). Ordem: 01 cut-paper · 02 crosshatch · 03 riso · 04 sketchbook · 05 math · 06 pixel · 07 isometric.
- Playwright: o export usa o calço `01-Ferramentas/02-Animate/pw-shim` (playwright do CarrosselVivo + o Chromium headless já baixado). `github_motion.py an-render` já aplica.
- Novo vídeo: `python 00-Sistema/01-Bin/github_motion.py an-novo <slug> AN-NN` → skill animate → `an-render <slug>`.

## Claude Motion (whaleyxbt/claude-motion, MIT) · CM-01 a CM-03
- Toolkit em `01-Ferramentas/09-ClaudeMotion` (npm install já feito; node_modules/out fora do git). Skills `cm-*`.
- CM-01 = `npm run build` (EffortVideo, Remotion, som sintetizado). CM-02 = `node sims/capture.mjs crawlers`, CM-03 = `node sims/capture.mjs engine` (textos do motor traduzidos; marca d'água do autor removida). Navegador: `CHROMIUM=<chrome-headless-shell.exe>`.
- Sim "dossier" ficou de fora (monta ficha de uma pessoa a partir do usuário: tema de exposição de dados).

## Claude Video (Felpborges/claude-video, MIT) · CV-01 a CV-15 (leva 13/12/2026)
- Motor e fichas em `01-Ferramentas/10-ClaudeVideo` (`estilos/<pasta>/ESTILO.md` = perícia; `projeto/` = peça HTML+GSAP). Skill `claude-video` (adaptação X-GO no topo). Demos = vídeos da galeria original.
- 01 app-de-design · 02 app-de-motion · 03 aviao-em-codigo · 04 barco-e-montanha · 05 diagrama-azul-marinho · 06 dirigivel-a-lapis · 07 documento-vira-video · 08 editor-ia · 09 festival-da-lua · 10 giz-de-cera · 11 interface-escura-3d · 12 livro-pop-up · 13 porto-de-nova-york · 14 sessao-na-mesa · 15 showreel.
- Fora (já existem): cartaz-gritado (MF-11), cartaz-risografia (112/AN-03), folha-de-projeto (106), grafico-de-jornal (111), poster-suico (104), rabisco-de-caneta (AN-04).
- `github_motion.py cv-novo <slug> CV-NN` → `cv-render <slug> [high]` (npx hyperframes@0.8.181; testado: CV-05 12 s 1920×1080).

## Animation Styles (deenukhan/animation-styles, MIT) · AS-NN (leva 13/12/2026)
- Projeto Remotion em `01-Ferramentas/03-AnimationStyles` (npm install feito; `scripts/render.mjs` com aspas no binário por causa do espaço na pasta). Skill `animation-styles`. Demos = `media/videos` originais (720×900, 5 s).
- Cards: 02 09 10 13 16 22 24 25 27 28 31 33 34 35 39 51 57 58 59 70 80 81 84 85 87 89.
- Fora (já existem): 01 (padrão 01), 05/08 (AN-04), 06 (106), 11 (MF-05), 17 (OM-FLAT), 21 (MF-02), 23 (MF-06/102), 29 (MF-12), 52 (AN-05), 62 (MF-01), 64 (MF-03/AN-06), 71 (MF-14).
- `github_motion.py as-novo <slug> AS-NN` (filme/ com node_modules em junção) → `as-render <slug> [--frames|--final]` (testado: AS-85 em ~1 min).

## Style Motion (ArtimindStudio/claude-style-motion-skill, MIT) · SM-01
- `01-Ferramentas/31-StyleMotion/style-motion/` (script `style_motion.py`, template Remotion). Precisa `FAL_KEY` (pago) e OK de custo. Estilos do repo = colagem vintage (já temos 102). Demo SM-01 = exemplo tulip-mania.

## Leva 3 (14/12/2026): explicação técnica, desmontagem, documentário, filme
- Código no git do projeto em `01-Ferramentas/17-Mechanism|Machine|TrueStoryVideo|CinematicFilm|DocumentaryCollage|Decoder` (sem `.git`, sem `.mp4`/`.gif` do repo original); folha de 6 frames de cada modelo em `frames/<ID>.jpg` (MS e CF: zoom no pôster, o repo não traz vídeo); skills `mechanism`, `machine`, `true-story-video`, `cinematic-film`, `documentary-collage-motion` (adaptação X-GO no topo).
- MC-01–13 = gifs `docs/media/*.gif` do mechanism (k20a, switch, lock, hub, enigma, mos6502, rtx4090, rubik, phones, s25-vs-s26, react, winrar, rar5) em mp4. TS-01–05 = `examples/*/film.mp4` (logbook em inglês; dart, death-valley, parkes, viking-1021 em mandarim). DE-01 = `engine-explode.gif`.
- MS-01–04 e CF-01–03 só têm pôster no repo (prévia parada, `previa_imgs`); o filme sai na hora. DC-01: demo própria de 13 s feita em 16/12/2026 (Santos Dumont, Look B). Fotos do Wikimedia Commons: voo do 14-bis (Cliché Rol, CC BY-SA 4.0), retrato (Nadar, domínio público), outro retrato (restauração de Wilfredor, domínio público) e Paris em 1900 (domínio público).
- Novo vídeo: `python 00-Sistema/01-Bin/github_motion.py gh-novo <slug> <ID>` (copia o exemplo do card para `peca/`).
