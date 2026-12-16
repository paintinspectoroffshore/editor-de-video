# CopiaMotion (estilo 115)

Copia vídeo de motion graphics de referência em código, medindo quadro a quadro. Comando: `00-Sistema/01-Bin/copiamotion.py`. Método: skill `copiar-motion`. DNA: `02-Referencias/02-Catalogo/04-Motion-Graphics/115_copia-motion-diagrama-tecnico/DNA.md`.

| Pasta | O que é |
|---|---|
| `motor/index.html` | página com as camadas `fundo · cena · ui · vin · cap` e as fontes (Inter, JetBrains Mono, Instrument Serif) |
| `motor/render.mjs` | render determinístico (`window.seek(t)`) → quadros JPG ou MP4 no fps pedido |
| `motor/comum.js` | `prog`, `ease`, `lerp`, `chave` (pontos-chave de câmera), `legenda`, `grupos` |
| `motor/kit.js` | peças do estilo (fundos, cronômetro, rótulo, painéis de dados, pilha isométrica, caixa, fichas, painel de decisão) |
| `exemplos/ref2/` | cópia validada da ref. 2: A dedo/tecla (70), B artigo (89), C pilha (81), D tema novo (Face ID) + `ref.mp4` |

Cenas de um projeto ficam em `04-Projetos/<data_slug>/` (`<CENA>.js`, `cenas.json`, `som.json`, `dissecar/`, `saida/`). Temporários: `.tmp/` (fora do git).
