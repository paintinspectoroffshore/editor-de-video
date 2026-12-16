# Referência: o painel do vídeo (8:00–9:50)

Fonte: YouTube `kqB_IFcQfAg` (Felipe Borges, "O Claude AGORA Cria MOTIONS GRAPHICS 3D"). Só estudo: copiamos funções e layout, não nome, marca nem logos.
Quadros em `../06-referencia-video/` (4 folhas de 16 quadros, 1 a cada 2 s, e 6 telas em tamanho grande).

## Telas vistas
| Tempo | Tela | O que tem | No nosso Studio |
|---|---|---|---|
| 8:00 | Visão geral | cartão "configure seu mundo" (perfil, conexões), orbes de uso dos assistentes (% da janela de 7 dias, renovação), cartões de audiência (YouTube, Instagram, TikTok, LinkedIn) com "vincular" | Visão geral com dados reais locais; sem fonte = "sem dado" |
| 8:10 | Studio › Motion | título "Motion em infinitos estilos" com gradiente, estrelas caindo, caixa de prompt (anexo, duração, Aprimorar, pasta, motor + modelo, "Enviar ao estúdio"), passos 1-2-3, "Modelar uma referência" | igual; motor = Claude Code (`claude -p`), fila MCP ou copiar |
| 8:25 | Galeria Estilos | abas Estilos · 3D · Inspiração · Meus motions · Extensões; filtro de família; busca; cartão com vídeo, nome, selo, número, família · duração | estilos do projeto (01, 102, 103, C01…) + atlas 3D + catálogo |
| 8:40 | Galeria 3D | texto explicativo, faixa "Tem a sua própria referência?", cartões 3D | atlas 3D da skill `motion-3d-por-referencia` |
| 8:55 | Hover do cartão | "Referência + perguntas", "Referência + prompt", "Usar como referência" com dica | iguais |
| 9:00 | Prompt montado | chip da referência, texto com lacunas `[ENTRE COLCHETES]` realçadas, Tab pula lacuna, "Prefiro só dizer o tema" | igual |
| 9:35 | Carrosséis | abas Criar · Projetos · Modelos · Layouts · Inspirações · Mídias · Kits de marca; lista de projetos; páginas em vídeo 4:5; caixa de ajuste com motor/modelo/esforço | carrossel C01 animado (`produzir.py carrossel-animado`) |
| 9:40 | Reels | "Novo reel" (arrastar vídeo), "Seus reels" com etapa e status, etapas 01 Vídeo → 09 Entrega, escolha de estilo de edição | estilos de Reel do projeto + projetos reais em `04-PROJETOS/` |
| 9:50 | Studio › Imagem | editor com camadas (texto, imagem, linha), tamanho da tela, Baixar PNG, Salvar na biblioteca | editor de capa/imagem simples em canvas |

## Efeitos
- Fundo quase preto com névoa roxa no topo; cartões com borda fina e brilho roxo.
- Estrelas/partículas caindo no herói do Studio; título com gradiente rosa→roxo.
- Item ativo do menu com fundo âmbar escuro; traço colorido curto antes de cada item.
- Cartões tocam o vídeo ao passar o mouse; botões de ação aparecem por cima.
- Lacunas do prompt realçadas em roxo; Tab seleciona a próxima.
