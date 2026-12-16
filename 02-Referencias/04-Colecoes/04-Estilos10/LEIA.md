# Estilos 105–114: um motor, dez direções de arte

Composição Remotion `Estilos10` (`01-Ferramentas/27-Remotion/src/estilos10/`, um arquivo por estilo) + construtor `00-Sistema/01-Bin/estilos10.py`.
O mesmo roteiro (falas com o tempo de cada palavra da voz) vira qualquer um dos 10 visuais: trocar de estilo = trocar 1 número no `montar.py`.
Demos de validação (mesma voz do vídeo "buraco negro", 23,6 s, sem gastar ElevenLabs): `demos/105.mp4` … `demos/114.mp4`.

## Produção (mesma voz e mesmas fotos do padrão 01)
```
python 00-Sistema/01-Bin/estilos10.py novo <slug> <id>     # 105..114
# ROTEIRO.md (falas "N. texto", igual ao padrão 01) e fotos em assets/fotos (fotos.py / recortar.py)
python 00-Sistema/01-Bin/padrao01.py voz <slug>
python 00-Sistema/01-Bin/estilos10.py previa <slug>       # mosaico: 1 quadro no meio de cada fala
python 00-Sistema/01-Bin/estilos10.py entrega <slug>      # render + checagem + ritmo + Hermes
```
`montar.py`: `s = E10(__file__, "108", tema="Buraco negro")` → `s.fala(n, tipo, **campos)` → `s.salvar()`.

| Tipo | Campos | O que vira |
|---|---|---|
| `titulo` | `foto`, `destaque` | abertura (gancho) |
| `frase` | `foto`, `destaque`, `rotulo` | fala comum (padrão das falas sem `s.fala`) |
| `compara` | `a`, `b`, `rotulo`, `rotulo2`, `foto`, `fotoB` | lado A × lado B |
| `numero` | `num`, `num2`, `rotulo`, `rotulo2` | número gigante / linha do tempo / KPI |
| `pergunta` | `destaque` | fecho com pergunta (enquete no 114) |
| `cta` | — | Well Machado + Seguir (última fala, automático) |
Comuns: `fonte` (aparece na tela), `reacao` (só 114: resposta do público em bolha verde).

## Os 10 estilos e as referências usadas (pesquisa de 11/12/2026, fontes abertas e conferidas)
| # | Estilo | Assinatura | Referência externa |
|---|---|---|---|
| 105 | Tipografia cinética | preto, Inter Tight 800, palavra sobe por máscara no tempo da voz, destaque em degradê | Remotion "popping word captions"; reactvideoeditor/remotion-templates (MIT) |
| 106 | Blueprint técnico | malha azul, traço que se desenha, cota com seta e medida, carimbo da folha | kit tech-blueprint (@wrongstack); chrislemke/website_designs (MIT) |
| 107 | Terminal CRT | VT323 verde, prompt, digitação, scanlines, cintilação, destaque invertido | Swordfish90/cool-retro-term (só parâmetros); chrislemke Terminal |
| 108 | Jornal impresso | cabeçalho gótico + data, manchete Playfair, meio-tom, jornal girando na abertura | kit newspaper-print; chrislemke Editorial (MIT) |
| 109 | Neo-brutalismo | borda 7 px, sombra dura 16 px, cores chapadas, cartão que "afunda" | ekmas/neobrutalism-components (MIT, 5,7k ★); neobrutalism.dev |
| 110 | Interface SaaS (vidro) | vidro 14 % + blur 40 px, semáforo macOS, notificação, KPI, cursor que clica | chrislemke Glassmorphism (MIT) |
| 111 | Infográfico de dados | papel #FFF1E5, título serifado, gráfico real em toda cena, fonte no pé | Financial-Times/ftplottools (cores); chrislemke Data Viz |
| 112 | Risografia | 2 tintas (#0078BF + #FF48B0), multiply, registro desalinhado, 12 qps | anfederico/risoinks; antiboredom/p5.riso |
| 113 | Mapa de metrô | linha só 90°/45°, estação por fala, trem + câmera, placa preta | Vignelli (NY Transit Museum); regras de Harry Beck |
| 114 | Conversa de chat | WhatsApp escuro (#0B141A/#202C33/#005C4B), digitando…, enquete, reação | tokens públicos do tema escuro do WhatsApp |
Código: nada copiado. Só regras de design (cores, medidas, movimento) e ideias; licenças GPL/fechadas (cool-retro-term, owid-grapher) usadas só como estudo.

## Regras (todas)
- Todo número dito aparece na tela; `fonte` em toda fala com fato. Tudo em PT-BR.
- Fala sem foto fica só com tipografia: escolha foto quando o tema tiver imagem boa (fotos recortadas `.png` funcionam melhor).
- 1 destaque (2 no máximo) por fala; palavra igual à falada (com pontuação, ex.: `"nada."`).
- Gancho forte, CTA no fim e humor seguem a FOLHA-DE-ESTILO (o motor não substitui o roteiro).
- Mudou um estilo? Rode `python 00-Sistema/01-Bin/estilos10.py demo <id>` (mosaico em `demos/_MOSAICO_<id>.jpg`) e `--video` para atualizar o demo do Studio.
