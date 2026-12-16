# Adaptação X-GO (leia antes do SKILL.md neste projeto)

Esta skill é o `criador-de-carrosseis-simples` (github.com/Felpborges/criador-de-carrosseis-simples, baixado em 11/12/2026) mais a aula **"Carrossel Viral Animado"** (Notion, `aula/AULA-CARROSSEL-VIVO.md`, texto integral, com as 10 capas em `aula/capas/`). O método é o do autor, sem cortes. Aqui só muda o que o Windows e o projeto X-GO exigem.

## 1. Comandos no Windows (testados em 11/12/2026)
| Mac (no SKILL.md) | Aqui |
|---|---|
| `python3 …` | `python -X utf8 …` |
| `python3 scripts/novo-projeto.py <pasta>` | `python -X utf8 .claude/skills/criador-de-carrosseis/scripts/novo-projeto.py 05-Carrosseis/DD-MM-AAAA_slug --marca .claude/skills/criador-de-carrosseis/assets/templates/MARCA-XGO.md` |
| `zsh scripts/vivo.sh` | `python scripts/vivo.py [all\|02,03]` |
| (não existe) | `python scripts/entregar.py` → `slides/*.jpg` e `paginas/paginaNN.mp4` no formato do `enviar.py` |
| `swift scripts/ocr.swift` | não há no Windows: o `periciar.py` segue sem as caixas de OCR (avisa) |

- **Playwright:** `01-Ferramentas/06-CarrosselVivo/node_modules` (playwright 1.57). O `novo-projeto.py` liga por junção (`mklink /J`), sem admin. O Chrome sem janela é o `chromium_headless_shell-1234` em `%LOCALAPPDATA%\ms-playwright` (troque com a variável `CHROME_HEADLESS`).
- **Pasta do projeto:** sempre `05-Carrosseis/DD-MM-AAAA_slug/` (regra do projeto). Tudo do carrossel fica dentro dela.
- **Prova (11/12/2026, pasta de teste já apagada):** o teste passou com quadro 0 = PNG (0 px), loop sem emenda (0 px) e som contínuo, 1080×1350, 30 fps, H.264 + AAC.

## 2. Imagens (no lugar do Higgsfield, que não está ligado aqui)
Ordem de escolha. Diga no BRIEF qual rota usou.
1. **Fotos livres:** `python 00-Sistema/01-Bin/fotos.py buscar/baixar` + `recortar.py` (recorte com fundo removido). Não repete fotos já usadas. Créditos ficam em `creditos-fotos.json`, nunca na legenda.
2. **Objeto/produto 3D:** Motor3D (skill `objeto-3d-realista`): `render.mjs peca --alfa` dá o PNG transparente em 4 vistas. Para girar e explodir no carrossel vivo, carregue a peça em three.js dentro do HTML do slide, com rotação e explosão como função pura de `t` (o mesmo contrato do `seek(t)`).
3. **Rosto do dono:** só com fotos reais que ele colocar em `assets/identidade/` do projeto. Nunca invente o rosto dele.
4. **fal.ai** (skill `fal-ai-media`), se estiver configurado: mostre a lista e o custo antes de gerar. Nunca peça texto na imagem.
5. **Sem imagem:** capa tipográfica sobre marinho com linho (padrão-base) ou interface/ilustração em HTML/SVG.

## 3. Regras do projeto que valem por cima da skill
- **Duas aprovações antes de publicar:** BRIEF com copy (o "roteiro") e folha de contato (a "prévia"). A terceira é o `ok` no app do Hermes. Pedido do Studio que diz "segue direto" pula só as paradas internas, nunca a publicação.
- **Marca:** `assets/templates/MARCA-XGO.md` (@well.free, X-GO Store). O @ só no rodapé em mono, nunca dentro da arte.
- **CTA:** palavra-chave do tema ("comenta PASTA") com entregável nomeado. O `enviar.py` já liga "comentou X → link no Direct" (precisa de `link.txt` na pasta; sem link, pergunte ao dono).
- **Legenda:** até 600 caracteres, até 5 hashtags, sem fontes e sem créditos (o `entregar.py` confere).
- **Tudo em PT-BR na tela.**
- **Publicar:** `python scripts/entregar.py` e depois `python 00-Sistema/01-Bin/enviar.py carrossel <slug>` (aceita 2 a 10 itens; com `paginas/*.mp4` publica o carrossel vivo).
- **Proibido** (aula + projeto): neon, ciano, texto em degradê, tudo entrando com fade, explosão genérica de partículas, texto nos cantos do contador (superior direito) e do som (inferior direito), margem de 72 px.

## 4. Os modelos no Studio (Carrosséis › Modelos, C37 a C45)
Cada modelo é um degrau da aula com o prompt dela, já com [COLCHETES] para o tema. A capa de referência de cada um está em `aula/capas/`.

| Id | Modelo | Nível da aula | Prompt de origem |
|---|---|---|---|
| C37 | Editorial "5 erros" (padrão-base estático) | 04 · a skill | nível 4 (`aula/capas/04-cinco-erros-skill.jpg`, acervo 101) |
| C38 | Layouts de capa (capa foto + 8 cartões + CTA) | 05 · layouts pra roubar | nível 5 layouts (acervo 102) |
| C39 | Interface SaaS viva (Orbit) | 02 · Orbit | nível 2 Orbit (acervo 103) |
| C40 | Tipográfico vivo com carimbo (Hogwarts já tinha IA) | 02 · CLAUDE.md | nível 2 + STORYBOARD de exemplo |
| C41 | Marca desenhada em código, linha de montagem (Forno Rubro) | 02 · Forno Rubro | nível 2 Forno Rubro |
| C42 | Produto real, contêiner que nunca corta (Notion) | 03 · referência site | nível 3 Notion |
| C43 | Referência de design (doodle) | 03 · referência desenho | nível 3 doodle |
| C44 | Produto premium com 3D (NOX) | 05 · NOX | nível 5 NOX, imagens pelo Motor3D |
| C45 | Cinematográfico com personagens (A magia chegou) | 05 · magia | nível 5 magia, imagens pela rota 2.1/2.4 |

Para recriar um modelo **igual** ao exemplo: abra a capa em `aula/capas/`, o prompt integral na seção do nível em `aula/AULA-CARROSSEL-VIVO.md`, e (C37–C39) os slides do acervo em `assets/acervo/todos/` (101 = 5 erros, 102 = layouts de capa, 103 = Orbit), com as lições em `assets/acervo/licoes.md`. O teste de aceite é pôr o nosso slide ao lado do exemplo da mesma posição (`python scripts/folha.py --lado <pasta>`).
