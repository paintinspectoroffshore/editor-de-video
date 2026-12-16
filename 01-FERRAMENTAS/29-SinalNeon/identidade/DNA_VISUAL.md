# DNA VISUAL · estilo 116 SINAL NEON

Medido em um Reel de 123,4 s (1080×1920, 60 q/s, 37 cenas). Números de produção: `STYLE_TOKENS`, `CAMERA_PRESETS`, `ANIMATION_PRESETS`, `AUDIO_DNA` e `RENDER_CONFIG` (.json, nesta pasta). Mudou o número lá, mudou em todo vídeo.

## 1. A ideia em uma frase
Documentário escuro em que **uma única cor, o verde-limão, desenha o que o olho não vê** (som, luz, dado, calor, campo). O resto do mundo é real, escuro e quase sem cor.

## 2. Cor
| Papel | Cor | Regra |
|---|---|---|
| Fundo | `#000000` | preto puro; ~70% dos pontos do quadro ficam abaixo de 10/255 |
| Sinal | `#C9F24D`, núcleo `#DAFF6A`, halo oliva `#6E931C` | **só** o fenômeno invisível do tema; nunca enfeite, nunca texto comum |
| Seleção | `#2A78F0` | **só** a caixa da palavra-chave na legenda |
| Texto | branco; já dito `#6B6B6B` | sem outra cor |
| Objeto real | cinza, grafite, metal | escuro; no máximo 1 cor quente por cena, vinda do próprio objeto |
| Calor (magma) | roxo → laranja → creme | única peça multicolor: mapa de calor/espectro |

Luz média do quadro 8–50 (alvo 15–30).

## 3. Quadro
- Palco com fade: preto até y 470, cheio em 600, começa a morrer em 1500, preto em 1860. **Nunca aparece borda de imagem.**
- Grade de 60 px quase invisível (2,6% de branco) no quadro todo.
- Legenda em cima (linhas de base 383 e 466), nota de fonte embaixo à esquerda (x 67, y 1552).
- Um assunto por quadro, centrado em y ≈ 900–1100.

## 4. Tipografia
- **Legenda:** Figtree 73 px. Palavra atual em negrito branco, as já ditas em peso 300 cinza. Até 5 palavras, 2 linhas. A linha recentraliza a cada palavra.
- **Palavra-chave:** caixa azul de seleção com 2 alças redondas. Alças surgem 3 quadros depois da palavra, as linhas correm do meio para as pontas, tudo pronto em 11 quadros. Uma por frase, no máximo.
- **Rótulo:** Inter 700, 35 px, caixa alta, espaçamento 0,1. Fio branco de 2 px nasce no objeto e corre até o texto.
- **Número:** Inter 700 gigante, unidade na metade do tamanho, rolo com borrão vertical que freia em ~1,1 s.

## 5. Matéria e luz
- Objeto real: PBR com desgaste fino, luz principal dura de cima, contraluz fria neutra, quase sem preenchimento, reflexos em faixas.
- Sinal: traço fino com núcleo claro e halo curto, sempre aditivo. Formas: anel, trem de pulsos, fio com luz correndo, nuvem de pontos, onda, frentes ")))".
- **Nuvem de pontos:** silhueta reforçada nas quinas; ponto tocado pela onda pisca branco (0,14 s) e esfria para verde (0,45 s).
- Poeira de lente: ~90 pontos miúdos + 16 bolhas fora de foco.

## 6. Movimento e câmera
- Chicote curto (≤ 0,55 s) seguido de repouso com deriva. Nunca parada, nunca zoom longo e linear.
- Pulso do sinal: um anel a cada 0,375 s, constante, como metrônomo do vídeo.
- Evento novo a cada ~0,8 s; cena média 3,3 s; só ~1 corte seco por minuto.
- **Transições:** `viagem` (vertical, o preto é o corredor) · `lado` · `mergulho` (entra no objeto) · `ponto` (tudo apaga, sobra 1 ponto verde que vira o próximo assunto) · `escuro` · `morfose`.

## 7. Peças que se repetem
Varredura que revela o mundo em pontos · cartão de documento que escurece atrás do número · medidor em rosca · coroa de traços (tempo/ciclo) · comparação de ondas · corte/macro · raio-x · mira de 4 cantos · cota · tela de celular.

## 8. Som
Só voz, seca, mono, sem trilha e sem efeitos. Silêncio limpo nas pausas. A imagem responde à palavra em 0–0,12 s.

## 9. Comportamento (o que prende)
1. Abre já com o sinal pulsando e um número ou contradição.
2. Cada frase vira **uma prova visível**: mede, abre, compara ou revela.
3. O mesmo sinal atravessa o vídeo inteiro mudando de forma.
4. Toda afirmação com número leva fonte pequena na tela; desenho leva "Ilustração".

## 10. O que descaracteriza (proibido)
Segundo neon · verde em texto, ícone ou fundo · fundo cinza ou degradê · borda de vídeo aparecendo · legenda em caixa colorida cheia · emoji · trilha alta · objeto flat/vetorial · cena sem o sinal por mais de ~6 s · copiar os objetos da referência para outro tema.

## 11. Divergências assumidas em relação à referência
- Sem emoji antes da palavra-chave (regra da casa).
- Objetos são 3D em código, não foto/IA: o acabamento de bicho e pessoa fica abaixo; máquina, produto, mapa e natureza funcionam bem.
- Volume −14 LUFS , igual à referência (medido: −14,2).
