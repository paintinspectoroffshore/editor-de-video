---
name: corte-engenharia
description: ESTILO 02 CORTE DE ENGENHARIA (aprovado pelo dono como "perfeito", 16/12/2026; antigo 118). Reel 9:16 em desenho técnico 3D feito em código - máquina aberta em corte, vista explodida, engrenagens, placas, motores, traço fino com hachura, linhas de chamada, cotas, margem de prancha e trilha eletrônica séria. Use para explicar como algo funciona por dentro (data center, chip, motor, aparelho, infraestrutura) ou quando pedirem "estilo 02", "padrão 02", "estilo engenharia", "por dentro", "em corte", "vista explodida", "desenho técnico", "igual ao do data center".
---
# Estilo 02 · Corte de engenharia
**Vídeo-modelo:** `06-Videos-Prontos/222-data-center-em-corte.mp4` (39 s). **Código dele:** `04-Projetos/16-12-2026_data-center-em-corte/` (`maquinas.js` = peças, `quadros.js` = direção). **Kit pronto:** `01-Ferramentas/07-Cartum3D/engenharia.js` (materiais, peças, textos 2D, câmera, laço do filme). Nada de imagem, modelo 3D baixado ou IA de imagem: tudo é geometria em three.js.

## 0. Comandos
```
python 00-Sistema/01-Bin/engenharia02.py novo <slug>       # pasta de partida que já roda
python 00-Sistema/01-Bin/engenharia02.py voz <slug>        # voz Well + filme.json (segundo de cada palavra)
python 00-Sistema/01-Bin/engenharia02.py prancha <slug> [segundos…]
python 00-Sistema/01-Bin/engenharia02.py rascunho <slug>   # filme inteiro pequeno, ~15 s
python 00-Sistema/01-Bin/engenharia02.py final <slug>      # 1080p + som (~6 min para 40 s; rode em segundo plano)
python 00-Sistema/01-Bin/enviar.py reel <slug>             # só com o OK do dono
```
O `final` recusa sem `DESIGN.md` completo e prancha conferida. **Empresta-se o LOOK; as máquinas nascem do tema.** Proibido reusar galpão, armário, chip, torre ou taxímetro do modelo, salvo se o roteiro falar deles.

## 1. Roteiro (8 falas, ~130 palavras = 40 s)
Cada fala entra uma camada mais fundo: conjunto → prédio/caixa → módulo → peça → o problema da peça → por que importa → limite e pergunta → CTA. Duas fontes por número. Humor seco na imagem (taxímetro de IA, casinha ao lado do paredão), nunca na forma infantil.

## 2. Modelar as peças (`maquinas.js`)
Unidade livre, peça inteira com 4 a 7 de altura, pousada em y = 0. Cada função devolve `{ G, ...partes que mexem }`. Ordem: **volume grande → corte → miolo → miudeza**.

| Quero | Uso |
|---|---|
| Chapa, gabinete, placa | `caixa(l,a,p, T.aco, [x,y,z])` |
| Eixo, tubo reto, rolamento | `cil(raio, altura, T.acoE)` |
| Cano, mangueira, fio | `tubo([[x,y,z]…], raio, T.fria)` |
| Caixa aberta em corte | `cofre(l,a,p, parede, material)` |
| Motor, bomba, tanque em corte | `casca([[raio,y]… perfil fechado da parede], material)` |
| Engrenagem | `dente(raio, dentes, largura, T.latao)` |
| Bobina | `bobina(raio, altura, voltas, fio, T.cobre)` |
| Ventilador | `ventoinha(raio)` + `anel(raio, espessura, material)` |
| Centenas de grades, parafusos, luzes | `blocos(material, [[x,y,z,l,a,p]…])`, `pinos(material, [[x,y,z,raio,compr]…], 'z')` |
| Componentes de placa eletrônica | `miudos(l, p, y, quantos, semente, áreas livres)` |
| Letreiro ou mostrador na peça | `placa(l, a, (g, larg, alt) => …)` |

- **Corte:** toda face serrada recebe `T.corte` (vermelho-óxido), sem exceção. É o que faz o olho entender "isto foi aberto".
- **Cor por função:** aço e grafite = estrutura; cobre = calor/eletricidade; latão = mecânica; azul = frio; vermelho = quente; amarelo = força; verde-escuro = placa.
- **Detalhe:** 200 a 2.000 miudezas por cena, sempre com `blocos`/`pinos` (uma chamada só, render rápido). Repetição alinhada parece engenharia; peça solta parece brinquedo.
- **Proibido:** rosto, mascote, canto muito redondo, cor de brinquedo, emoji.

## 3. Linhas e hachura (automáticas com o kit)
- `engenharia.js` já liga `tecnico()`: contorno externo grosso, quina interna fina, traço que afina com a distância (`traco: .95`).
- A linha nasce de três diferenças entre pixels vizinhos: peça, profundidade e ângulo da face. Duas peças coladas sem linha entre elas: `mesmo(a, b)`.
- Hachura a 45 graus presa à peça, com espaçamento quase fixo na tela; cruza nas áreas mais escuras. Não desenhe à mão.

## 4. Luz e sombra
- Um sol por cena (`sol: [-7, 12, 8]`, vindo do lado da câmera) com sombra projetada suave, mais sombra de contato nos encaixes.
- Vire o sol de lado entre uma cena e outra. Peça escura some: clareie o material, não a luz.

## 5. Climas (`clima`)
`papel` → `frio` → `grafite` → `brasa` → `planta` (azul com traço branco) → `quente` → `tarde` → `noite`. Use 5 ou mais. `vira: { clima: 'brasa', t }` muda a cor na palavra certa.

## 6. Movimento
| Movimento | Como |
|---|---|
| Peça se desenha: linha de cima para baixo, depois a cor | `desenho: [[grupo, atraso], …]` (traço .85 s, pintura .6 s) |
| Vista explodida | `y = base + folga * solta((x - t) / 1.3)`, camadas na ordem de montagem |
| Gaveta, tampa, laje | `solta(k)`: sai rápido, chega freando |
| Engrenagens | `b.rotation.z = -a * dentesA / dentesB`; distância entre centros = soma dos raios; mesmo `2r/n` |
| Rotor e ventilador | giro constante, 6 a 10 rad/s |
| Água e corrente | setas ou blocos andando com `(x * vel + i / n) % 1` |
| Mostrador, barra | número ou largura ligados ao tempo da palavra |

Sempre há algo girando ou correndo. Cada ação começa na palavra dela: `W(fala, 'palavra')`, adiantada 0,1 a 0,4 s.

## 7. Câmera
- `cam: k => pol(distância, giro, altura, alvo)`, lente 30. Uma volta lenta (0,3 a 0,6 rad) com leve aproximação. Nunca parada.
- **Mergulho automático:** nos 0,3 s finais ela acelera para dentro da peça e a próxima cena chega freando. Aponte o alvo para o que vem depois. `semMergulho: true` quando há título no fim.
- No vertical cabe pouco: largura visível ≈ 0,30 × distância. Peça de 4 de largura pede 15 ou mais.

## 8. Textos 2D (`textos: d => …`, tela 1080 × 1920, Bahnschrift)
- Margem com réguas e "DETALHE n · NOME": automática. Legenda falada em y 1372: automática.
- `d.tit` título curto no alto (até 16 letras) · `d.sub` uma linha · `d.cha(mundo(peça, x, y, z), X, Y, 'nome', t, 1 ou -1)` linha de chamada presa à peça, 3 a 5 por cena, entrando com 0,12 s entre elas · `d.cot` cota · `d.barras` comparação com fonte · `d.carimbo` assinatura final.
- Nome na margem (X 90 à esquerda, 985 à direita), nunca sobre outro texto nem em cima da legenda (y 1290 a 1400). Tudo em PT-BR.

## 9. Som (`montar.py`)
`clima: tecnico`: subgrave, pulso eletrônico, cordas graves e metal; a trilha é única por projeto e baixa sozinha sob a voz. Um efeito por acontecimento visível, das famílias `maquina`, `impacto`, `impacto-seco`, `toque`, `mecanica` e `passagem`. Edite só o bloco "EDITE AQUI". Sem marimba, xilofone, flauta, tuba ou whoosh de corte.

## 10. Conferir antes de entregar
- [ ] Sem ler nada, cada quadro mostra a função da fala.
- [ ] Toda peça aberta tem face vermelha; todo número dito aparece.
- [ ] Engrenagem engrena de verdade; nada flutua sem querer; nada corta na borda.
- [ ] Textos não se encostam; título legível em todos os climas.
- [ ] Nenhum trecho parado por mais de 2 s, inclusive o final.
- [ ] Mosaico do rascunho visto inteiro antes do 1080p; final em −14 LUFS e ouvido com fone.

**Erros já pagos:** porta cobrindo a cena (gire até sair); mergulho sobre título (use `semMergulho`); nuvem e armário sozinhos parecem vazios (dê função às peças); calor mostrado só no fim (adiante a cor); Bash recusa arquivo enorme (use Write).

Opção leve e divertida: skill `cartum-por-dentro` (119). Tema "por dentro" sem estilo dito: ofereça 02 (recomendado) ou 119.
