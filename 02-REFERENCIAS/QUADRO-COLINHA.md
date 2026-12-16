# Colinha do padrão 01 (props dos itens: não leia o .tsx)

Modelo vivo: **`00-SISTEMA/templates/padrao01_montar.py`** (copiado pelo `padrao01.py novo`; DNA do vídeo 01 `04-PROJETOS/09-12-2026_blockchain-caderno/montar.py` (`06-VIDEOS-PRONTOS/123-blockchain-caderno.mp4`); seta fina + câmera contínua + câmera ponte, 09/12/2026). Câmera: `q.deslize(t, r, c, d, de=(dx, dy, z), ate=(dx, dy, z))`, `q.cam(..., e="lin")`, `q.cam(..., liso=True)`. Anterior: `04-PROJETOS/06-12-2026_muse-criador/montar.py` (vídeo 89).

| Item | Chamada | Notas |
|---|---|---|
| fio que sai do ponto preto, vermelho puxa até o objeto e vira seta + câmera ponte (padrão 09/12/2026) | `Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6)` (desligar: `chega_seta=False`) + `tema=True` em título/foto/meme | modelo `04-PROJETOS/09-12-2026_boas-ideias/montar.py` |
| desenho técnico fino | `q.traco("bloco"\|"caderno"\|"elos"\|"elo_quebrado"\|"digital"\|"cadeado", t, x, y, w, lw=3)` | novos em `tracos.ts` |
| seta de fluxo | `q.seta(t, [[x,y],...])` (= `q.lin(..., cor=R, lw=7, d=.35, seta=True)`) | `setaIni=True` = ponta dupla; `dash=True` = projeção tracejada |
| ✔ marcado | `q.ok(t, x, y, esc=1.0)` | ✔ vermelho à caneta + tique (checklist) |
| cota | `q.add("cota", t, x, y, x2=, y2=, ext=30, cor="azul")` | seta dupla medindo + linhas de chamada |
| elipse | `q.add("elipse", t, x, y, rx=, ry=, cor="vermelho", lw=7, d=.4)` | x,y = centro |
| **círculo no número** (12/12, regra do dono) | `q.num("223 mi", t, x, y, tam=140, cor=R, circ=t_circ)` | mede a fonte e envolve o número centrado; **nunca** `elipse` à mão sobre número |
| **traço fino padrão** (12/12, regra do dono) | `q.traco(nome, t, x, y, 300, lw=3)` sem `cor=` | 1+ por cena; jesus/fé: livro_aberto pergaminho pomba lamparina ovelha bacia_jarro mascara olho pao_peixe coracao_chip; novo desenho → `finos_N.ts` |
| obj3d (12/12) | `q.obj(...)` | tela com folga 1,6× (não corta), sombra no quadro + `el` 32° = profundidade |
| caixa | `q.add("caixa", t, x, y, w=, h=, lw=, cor=, hach=)` | x,y = canto de cima à esquerda |
| xis | `q.add("xis", t, x, y, s=130)` | descartado |
| cartão | `q.add("cartao", t, x, y, w=, pad=26, tam=34, titulo=, ct="vermelho", linhas=[...], rot=)` | 2 ímãs; ~200 px de altura com 2 linhas |
| ímã / régua | `q.add("ima", t, x, y, s=56)` · `q.add("regua", t, x, y, w=)` | |
| print | `q.imp("p_x.jpg", t, x, y, w)` | papel com ímã |
| carimbo | `q.car("TXT", t, x, y, tam=70, rot=-6)` | vermelho, com som |
| balão | `q.balao("txt", t, x, y)` | |
| traço | `q.traco(nome, t, x, y, w, lw=4)` | lampada servidor chip bandeira globo cerebro pessoa multidao calendario grafico engrenagem brilho relogio dinheiro cifrao seta |
| conversa | `q.conversa("Nome", [("ele","txt",t),...], t, x, y, 520)` | máx. 4 mensagens |

## Dado animado (todo número falado aparece na tela)
Amostra: `CATALOGO/_FRAMES/M-quadro-dados.jpg`. Use quando a fala compara ou destaca número; a fonte continua na tela (`q.tag`).

| Para | Chamada | Notas |
|---|---|---|
| comparar números | `q.barras([("rótulo", 12, "grafite", p(3,"doze")), ("outro", 91, "vermelho", p(3,"noventa"))], t, x, y, w=900, suf=" min")` | (x, y) = centro do **topo**; cada barra cresce e conta no seu tempo; cor `azul` (padrão), `vermelho`, `grafite`; `pre=`, `suf=`, `casas=`, `tam=46`; altura = `tam*2.85` por barra; 2–4 barras, rótulo curto |
| grifar na frase | `q.marca("12 milhões", t, x, y, antes="são ", depois=" de usuários", em=p(3,"milhões"), tam=70)` | `modo="marca"` (padrão) · `"circulo"` · `"sublinha"`; `cor=` vermelho/azul; (x, y) como `q.txt`; 1 linha só |
| grifar no print | `q.grifo(t, x0, y, w, h=46, cor="vermelho")` | marca-texto translúcido em cima de `q.imp`; (x0, y) = começo e meio da linha; ajuste olhando o mosaico |

## Objeto 3D (11/12/2026)
`q.obj("cavalo", t, x, y, 380, tema=True)`: objeto 3D com traço, recebe o fio-seta. 52 receitas e regras: BIBLIOTECA 103 §17. Um objeto por vez, nunca repetido.

## Ritmo (evita 2º render)
- O `ritmo.py` mede energia de pixels: traço fino, seta e caixinha **não** contam; carimbo e câmera contam muito (o `ritmo previsto` do montar.py faz a mesma conta). Em fala de lista (16–20 s típico), ponha punch-in (`q.cam(..., 1.15, dx=±200, d=.25)`) + som `tick`/`hit`.
- Gancho (vídeo 01, 09/12/2026): câmera contínua `q.deslize(0, 0, 0, 3.5)` + carimbo em 0,7 s + balão "salva esse vídeo!". Sem punch-in.
- Legenda ≤ 600 caracteres: o `padrao01.py entrega` agora confere ANTES do render.

## Recriar Reel de referência (link do dono)
`yt-dlp -o .tmp-agente/ref/ref.%(ext)s <url>` → `ffmpeg -i ref.mp4 -ac 1 -ar 16000 a.wav` → transcrever o **.wav em numpy** (o .mp4 direto quebra no PyAV: `metadata_errors`) → mosaico `fps=1/2.5,scale=240:-1,tile=6x4`. Mesmo roteiro, melhorado; o que não tiver fonte vira "pedido sugerido"/"comparação nossa" na tela.
