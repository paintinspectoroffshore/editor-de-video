# Cartum3D: 3D de cartum com traço de nanquim (three.js)
Look da ref. bru3D (escada rolante). Modelo: `04-Projetos/16-12-2026_copia-super-agi/` (`cena.js`, `detalhes.js`, `quadros.js`).
- Projeto = `quadros.js` que exporta `(M) => ({dur, tempos, quadro(t)})`. Peças prontas em `motor.js` (caixa, cil, viga, capsula, tubo, muitos, pintada).
- Quadros: `node render.mjs <projeto> quadros [t…]` (~1 s cada). Vídeo: `… video saida.mp4 --fps=30` (~0,28 s por quadro na GTX 750: 40 s de vídeo ≈ 6 min).
- Luz e acabamento prontos no motor: sombra de contato (AO), céu mais claro que o chão, filete de luz na borda, brilho de metal (`cor(hex, {brilho: 1})`), traço de espessura variável, faixas de sombra de janela (`FACHO.value.w`), clima por cena (`quadro(..., {tom, fundo, rastro, pinta})`).
- Peças sem mundo em `pecas.js`: `mao`, `braco`, `engren`. Filme completo com câmera que viaja entre bancadas, voz, sons e textos: `04-Projetos/16-12-2026_corda-262/` (`quadros.js` = direção, `bancadas*.js` = cenas, `montar.py audio|final`). Reaproveite a estrutura, nunca as peças da oficina.
- No 9:16 o meio quadro vale só 0,21 x distância da câmera (fov 42): objeto a 6 m aparece inteiro só até x = ±1,3.
- **Série "Por dentro" (modelo padrão de explicação):** `04-Projetos/16-12-2026_agente-por-dentro/`. Objeto aberto em corte, cada peça riscada a lápis e depois pintada: `desenha(grupo, t0, traço, pintura)` e `d.em(t)` a cada quadro. Traço fino `.82`; objetos dentro do corpo com `receiveShadow = false`. Som: `montar.py` + `sons.py`. Tema novo = corpo, órgãos e cenário novos.
- **Estilo 02 (kit pronto):** `engenharia.js` + `modelo02/` + `engenharia02.py novo <slug>`.
- **Modo técnico:** `tecnico()` antes das peças liga hachura, sombra contínua e hierarquia de linha (skill `corte-engenharia`, modelo `04-Projetos/16-12-2026_data-center-em-corte/`). Sem ele = cartum (skill `cartum-por-dentro`).
- Copiar referência: `refinar.py ciclo <slug>` (render + medida + 1 folha). Câmera: `camera.py pontos.json`, nunca no chute.
