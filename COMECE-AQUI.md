# Comece aqui

Estúdio de vídeo por conversa: você diz o tema, escolhe o visual, e o agente (Claude Code, Codex ou outro) escreve, monta, renderiza e deixa o post pronto para o Instagram.

## Para quem vai usar (Windows 10 ou 11)
1. Extraia o `.zip` numa pasta de caminho curto, por exemplo `C:\XGO-STUDIO`.
2. Clique com o botão direito em `instalar.ps1` › **Executar com o PowerShell**. Ele baixa o que falta (Python, Node, FFmpeg e as bibliotecas). Se instalar algum programa novo, feche e rode de novo.
3. Abra **`INICIAR STUDIO.cmd`**. O painel abre em `http://127.0.0.1:4340`.
4. **Configurações › Sua marca:** nome, perfil, loja e frase final. Entram em todo pedido.
5. **Conexões:** conecte o Claude Code (obrigatório). ElevenLabs e Instagram são opcionais: sem a ElevenLabs a voz é a grátis; sem o Instagram você posta à mão. Cada conta tem **Testar**, **Trocar** e **Desconectar**.
6. **Criar › Temas de vídeo:** escolha um visual, escreva o tema e envie. O campo começa vazio e limpa depois de cada envio.

O Instagram precisa ser conta Profissional, ligada a uma página do Facebook. A **Agenda** publica direto pela API oficial. O PC precisa estar ligado no horário; a janela pode ficar fechada.

## Para o agente (qualquer um)
Leia nesta ordem: `AGENTS.md` → `CLAUDE.md` → `.claude/skills/fluxo-trabalho/SKILL.md` → a skill do card escolhido. As skills são arquivos de texto: sem suporte a skills, leia o `SKILL.md` e siga.

**Regra que não muda:** a referência empresta só o visual (traço, cor, câmera, ritmo). Cenário, objetos, personagens e história nascem do roteiro.

### Vídeo com um visual do catálogo
```
python 00-Sistema/01-Bin/mundos.py <CARD>              # o que o card empresta, o que é proibido repetir e os 9 passos
python 00-Sistema/01-Bin/design_check.py novo <slug>   # cria o DESIGN.md
python 00-Sistema/01-Bin/design_check.py <slug>        # só renderiza depois de passar
```
O comando de cada motor está em `01-Ferramentas/30-Studio/04-estilos/motores.json` (tecnologia, modelo de código, comandos e validação). Manual: `01-Ferramentas/30-Studio/05-docs/00-MANUAL-DO-AGENTE.md`.

### Refazer um vídeo de referência
```
python 00-Sistema/01-Bin/referencia.py baixar <link> <NOME>    # ficha: formato, quadros por segundo, duração, áudio
python 00-Sistema/01-Bin/referencia.py mapa <NOME>             # planos, cortes, batida e um quadro de cada cena
python 00-Sistema/01-Bin/refinar.py iniciar <slug> <link ou arquivo.mp4>
python 00-Sistema/01-Bin/refinar.py rodada <slug> "o que mudou" # referência × gerado × diferença, com nota; repita
python 00-Sistema/01-Bin/refinar.py fechar <slug>               # trava: só fecha sem desvio que dê para corrigir
```
Método: `.claude/skills/copiar-referencia/SKILL.md` (medir) e `.claude/skills/refinar-copia/SKILL.md` (aproximar). Motor: motion em código → `copiar-motion`; cena 3D → `motion-3d-por-referencia`; filmagem real → `copiar-referencia`. Só diga que ficou igual com a medição na mão.

### Entregar
`python 00-Sistema/01-Bin/enviar.py reel <slug>` confere tudo e põe o post na fila do dono. Sem Hermes neste PC, vai para a Agenda do Studio como "aguardando": **só o dono agenda**.

## Segurança
Chaves ficam só em `00-Sistema/08-Segredos/`. Nunca mostre, copie para o chat nem envie essa pasta a ninguém.

## Licenças
Cada motor de terceiros tem o seu `LICENSE` em `01-Ferramentas/<motor>/`. O Remotion é grátis para pessoas e empresas pequenas; empresa maior precisa da licença deles (remotion.dev/license).
