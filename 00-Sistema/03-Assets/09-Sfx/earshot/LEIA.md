# SFX earshot (04/12/2026)

Origem: [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) (6,4 mil estrelas, MIT). O som é gerado por código a partir de gravações de domínio público e é de uso livre, sem crédito obrigatório.
Instalado com `pip install "earshot @ git+https://github.com/Leonxlnx/earshot"` (CPU, sem modelo).
Som novo: `earshot make "descrição em inglês" -o nome.wav` nesta pasta. Kit de cinema: `earshot make --set film -o . --format wav`.

Uso no `montar.py`: `q.som(t, "earshot/nome.wav", vol, dur=s)`. O `dur` padrão é 1,5 s e o mixer faz fade de 0,15 s no corte. Volume: **0,08 a 0,20** (regra do dono, 04/12/2026: efeitos leves que não quebram a fluidez; sons de −14 a −23 LUFS). Trilha de fundo continua como está (`volumeTrilha` .05), suave e baixa.

| som | dur | quando usar |
|---|---|---|
| `riser.wav` | 1,5 | sobe até o corte do título ou da revelação: comece 1,5 s antes |
| `swell.wav` | 1,2 | crescendo curto antes de um número grande |
| `sting.wav` | 0,8 | revelação ou `q.revela` |
| `boom_grave.wav` | 0,4 | queda grave no 1º quadro do gancho e em número assustador |
| `hit.wav` · `impact.wav` | 0,5 | carimbo, foto que bate, título pesado |
| `whoosh.wav` · `whoosh_soft.wav` | 0,3–0,4 | troca de câmera ou de cena |
| `slide.wav` · `papel.wav` | 0,3–1,1 | print, impresso ou papel entrando |
| `camera.wav` · `shutter.wav` | 0,4 | foto real ou polaroid aparecendo |
| `type.wav` · `maquina_escrever.wav` | 0,3–2,3 | texto digitado (`vel` alto) |
| `tick.wav` · `click.wav` · `relogio.wav` | ≤0,5 | etiqueta, contagem, prazo |
| `glitch.wav` · `estatica.wav` | 0,3 / 12 (loop) | IA, tela, erro digital (use `dur` 0,6–1,5 na estática) |
| `zap.wav` · `scanner.wav` · `servo.wav` | 0,5–2,2 | ciborgue, implante, robô, varredura |
| `batimento.wav` | 3,5 | tensão, vida ou morte, bebê, coração |
| `alarme.wav` · `geiger.wav` | 0,5 / 1,9 | risco, radiação, alerta |
| `explosao.wav` · `trovao.wav` | 4,3 / 7 | bomba, asteroide, catástrofe (`dur` 2–3) |
| `drop.wav` · `pop.wav` · `glint.wav` · `success.wav` · `logo.wav` | ≤0,5 | toques de acabamento, cartão de seguir |

Regras (curadas do GFXER/sfx-library e de `02-Referencias/01-Docs/02-Roteiro-e-Conteudo/TRILHA.md`): 1 som por evento visual, nunca dois do mesmo tipo empilhados; o impacto cai **no quadro** em que o item bate (som 1–2 quadros antes do pico visual); riser termina no corte; no máximo 1 som grande (boom, explosão, sting) a cada ~8 s; voz sempre acima (o SFX não passa de vol 0,20; som grande no máx. 0,20 e `dur` curto).
