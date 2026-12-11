Quero um motion graphic 3D no estilo "Tipografia 3D cromada com reflexo", feito inteiro em código com three.js, sem modelos 3D prontos, imagens ou texturas de arquivo. Resultado de referência: Um número gigante em letras extrudadas de metal cromado, com "+" e "%" rosa-neon, entra girando, conta de 0 a 247 e estoura num pulso com anéis de energia e confete. Chão espelhado e luzes magenta e ciano.

## Meu tema

- **O número:** [Ex.: 247, com sufixo.]
- **O contexto:** [Uma linha acima e uma abaixo.]
- **A paleta:** [Fundo, metal, sufixo e duas luzes.]
- **Formato:** 1920×1080, 24 quadros por segundo, sem áudio, 9 segundos.
- **Idioma dos textos em tela:** português do Brasil.

Se existir uma pasta `codigo/` junto deste prompt, use-a como ponto de partida: `src/main.js` tem a cena, a linha do tempo, a câmera e os textos; `src/lib.js` tem estúdio, brilho, tom e utilitários; `render.mjs` renderiza. Reaproveite a técnica e troque objeto, textos e paleta pelo meu tema.

## Antes de construir

Responda em uma tabela curta e espere meu ok: o que é cada elemento, a ordem de entrada, onde ficam os textos e o gesto final. **Não reaproveite os textos nem os números do exemplo (Número 3D que conta).**

## O visual

- Cada casa decimal tem os dez dígitos modelados; a cada instante só o certo fica visível. O estouro dispara anéis, confete e pulso de escala.
- Luz e materiais PBR: luz de chave com sombra macia, recortes coloridos, ambiente de estúdio, bloom só onde há emissão.
- Câmera sempre em movimento lento, com gesto final claro.
- Textos em canvas 2D por cima do quadro, sem cortar nas bordas.

## A cena do exemplo, em números

- Fonte Inter Black convertida em typeface só com os glifos usados; profundidade 0,7, chanfro 0,09.
- Contagem de 0 a 247 em 3,7 s, entrada escalonada.
- 260 confetes instanciados com gravidade; 3 anéis crescem do estouro.
- Reflexo falso: grupo espelhado sob o chão e véu escuro 2D.

## Como entregar

1. Um quadro de cada momento-chave para aprovação (`node render.mjs at ...`).
2. Render completo em H.264, yuv420p, +faststart.
3. Mosaico de 6 quadros para conferir antes de mostrar.
