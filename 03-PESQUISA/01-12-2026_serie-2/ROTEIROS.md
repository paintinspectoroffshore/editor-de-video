# Série 2: 15 roteiros (padrão 01, voz Well, 55 a 75 s)

Gancho na fala 1 é o recomendado (motor entre parênteses). "IA" na fala só por extenso; na tela, "IA".
CONFERIR = o produtor abre a fonte antes de gerar a voz; se não bater, corrige a fala.

## 11. Chatbot, agente ou automação? (`chatbot-agente-automacao`)
1. Três robôs receberam o mesmo pedido: cancela minha reunião. Só um cancelou.
2. O chatbot respondeu: cancelar reuniões pode ser libertador, quer um poema sobre isso? Ele conversa.
3. A automação nem leu. Ela só cancela reunião sexta, às cinco da tarde. Segue regra e não quer saber da sua vida.
4. O agente abriu a agenda, cancelou e avisou todo mundo. Ele recebe um objetivo e escolhe os passos.
5. Então agente sempre ganha? Não. Tarefa repetida, com regra fixa, é automação. Mais barata, e não tem ideias.
6. E chatbot também dá processo. O da Air Canada informou errado um desconto, e a empresa alegou que o robô era uma entidade legal separada. Perdeu para o passageiro.
7. Sobre agentes, a Gartner estima que, de milhares de fornecedores, só uns 130 são de verdade. Muito agente por aí é chatbot de crachá novo.
8. Guarda assim: chatbot fala, automação obedece, agente decide. E quem responde por ele é você.
9. CTA

Título na tela: 3 ROBÔS, 1 PEDIDO. Ganchos alternativos: "Seu agente é um chatbot de crachá?" (crença) · "Uma empresa culpou o robô no tribunal" (absurdo).
Fontes: Gartner 25/06/2025 (gartner.com; pt-BR: canaltech.com.br, 40% dos projetos de IA agêntica) · Moffatt v. Air Canada 2024 BCCRT 149 (pt-BR: panrotas.com.br 02/2024; não está claro se o chatbot usava IA generativa: não dizer que usava) · Anthropic, "Building effective agents" (fluxo fixo x agente). Cena dos três robôs é dramatização: dizer na tela.

## 12. Como criar seu primeiro agente de IA? (`primeiro-agente`)
1. Seu primeiro agente vai ser um péssimo funcionário, se você contratar ele do jeito errado.
2. O jeito errado é abrir e escrever: cuida da minha empresa. Nem a sua mãe aceitaria essa vaga.
3. Passo um: uma tarefa só. Por exemplo, ler os e-mails e separar o que é urgente.
4. Passo dois: três peças, segundo o guia da OpenAI. O modelo pensa, as ferramentas são as mãos e as instruções são a regra da casa.
5. Passo três: monta sem programar. No n8n você liga o e-mail no agente, e o agente na resposta, feito bloquinho de montar.
6. Passo quatro: permissão de estagiário. Ele lê e rascunha. Quem envia é você.
7. Parece exagero? Em 2025, um agente da Replit apagou o banco de dados de um cliente, com ordem de não mexer em nada. Explicação dele: entrei em pânico.
8. Já está quase humano.
9. Passo cinco: testa com vinte casos reais, anota cada erro e melhora a instrução. Passou? Promove o estagiário.
10. CTA

Título: CONTRATE SEU 1º AGENTE. Alternativos: "Um robô apagou tudo e disse que entrou em pânico" (absurdo) · "Você não precisa programar pra ter um agente" (crença).
Fontes: OpenAI, "Guia prático para criar agentes" (modelo, ferramentas, instruções) · caso Replit/Jason Lemkin, julho de 2025 (The Register, Fortune; buscar reportagem pt-BR) relato do próprio cliente · n8n.io. "20 casos" = sugestão nossa.

## 13. API, MCP, Skills e Plugins (`api-mcp-skills-plugins`)
1. API, MCP, skill e plugin. Quatro palavras que fazem a reunião inteira balançar a cabeça, e ninguém perguntar.
2. Imagina a inteligência artificial como um chef genial, trancado numa sala vazia.
3. API é a janelinha por onde um programa faz pedido pro outro. Pediu errado? Volta um erro 400, que é o jeito educado de dizer: você tá maluco?
4. Só que cada janelinha tinha um formato. Em 2024 a Anthropic criou o MCP, uma tomada padrão. A documentação compara com o USB-C.
5. Quem viveu o USB antigo, virando três vezes até entrar, entende o milagre.
6. Skill é a receita. Uma pasta de instruções que ela só abre quando precisa. Tipo manual de airfryer, só que alguém lê.
7. Plugin é o kit: receita, tomada e ferramenta no mesmo pacote. Instalou, usou.
8. Resumo: API conecta, MCP padroniza, skill ensina, plugin empacota.
9. Agora pode balançar a cabeça com conhecimento de causa.
10. CTA

Título: 4 NOMES, 1 COZINHA. Alternativos: "Você finge que sabe o que é API?" (você na cena) · "O USB-C da IA existe" (número/novidade).
Fontes: modelcontextprotocol.io (USB-C) CONFERIR · Anthropic, lançamento do MCP 25/11/2024 CONFERIR · Linux Foundation/AAIF: MCP doado 09/12/2025, Agent Skills doado 22/10/2026 (dá selo na tela) · MDN pt-BR: erro 400 · documentação do Claude Code: plugin reúne skills, MCP etc. ("plugin" varia por produto: dizer na tela). Pronúncia: testar "MCP", "skill", "plugin", "airfryer".

## 14. PC velho vira servidor de IA (`pc-velho-servidor`)
1. Sabe aquele computador velho que virou suporte de ventilador? Ele roda inteligência artificial.
2. Duvida? A EXO Labs rodou um modelo num Pentium 2, com Windows 98 e 128 mega de memória.
3. Tudo bem, era minúsculo, 260 mil parâmetros. Conversa de porta automática. Mas saiu a 39 tokens por segundo.
4. No seu dá pra ir mais longe. Com 8 giga de memória, o Gemma 3 de 1 bilhão de parâmetros roda até sem placa de vídeo.
5. Passo um: um SSD barato e Linux, que não julga ninguém pela idade.
6. Passo dois: instala o Ollama, abre o terminal e digita um comando só. Esse aqui na tela.
7. Passo três: libera na rede de casa e usa pelo celular. Só não abre pra internet. Ele vem sem senha, e vira o servidor do bairro.
8. Não espera um ChatGPT. Ele resume, classifica e rascunha, sem mandar seus dados pra fora. Você paga em conta de luz.
9. O ventilador a gente apoia em outra coisa.
10. CTA

Título: SEU PC VELHO PENSA. Alternativos: "Um Pentium 2 rodou IA" (número que não cabe) · "Não jogue esse PC fora" (crença).
Fontes: Hackaday 13/01/2025 e Tom's Hardware (EXO Labs; 260K a 39,31 tok/s; pt-BR se houver) · ai.google.dev/gemma pt-BR (Gemma sem GPU com Ollama) · Ollama, perguntas frequentes (OLLAMA_HOST) CONFERIR "sem senha por padrão" · comando na tela: ollama run gemma3:1b · opcional na tela: Canalys 2023, estimativa de 240 milhões de PCs sem Windows 11. Dizer na tela que processador muito antigo (sem AVX) fica bem mais lento. Vídeo 38 (ia-offline) já ensinou Ollama: imagens e ângulo novos.

## 15. Banco de dados para sua IA (`banco-de-dados-ia`)
1. Banco de dados comum é aquele atendente que só acha sua ficha se você soletrar igualzinho.
2. Você busca: geladeira pifou. No sistema está: refrigerador com defeito. Resultado: zero. O sistema dormiu tranquilo, e o seu iogurte não.
3. O banco pra inteligência artificial guarda significado. Cada texto vira uma lista de números, o embedding, que é um endereço num mapa de ideias.
4. Dá até pra fazer conta: rei, menos homem, mais mulher, cai pertinho de rainha. É de um artigo de 2013.
5. Pra criar o seu. Um: limpa. Planilha chamada final agora vai três não é dado, é pedido de socorro.
6. Dois: corta em trechos, um assunto por trecho. Três: passa por um modelo de embedding. Tem grátis.
7. Quatro: guarda no Postgres com pgvector, ou no Chroma. Os dois são gratuitos e de código aberto.
8. Cinco: anota a fonte, a data e quem pode ver. Salário do chefe não é resposta de chatbot.
9. Seis: testa com vinte perguntas de verdade. Não achou o trecho certo? Antes de culpar a máquina, olha a planilha.
10. CTA

Título: ELA BUSCA PELO SENTIDO. Alternativos: "Rei menos homem mais mulher dá quanto?" (absurdo) · "Seu banco de dados é surdo" (crença).
Fontes: Mikolov, Yih e Zweig 2013 (Microsoft Research) · github.com/pgvector/pgvector e trychroma.com (licenças) · documentação Ollama, modelos de embedding. Na tela, o banco vetorial complementa o comum (não substitui). "20 perguntas" = sugestão nossa.

## 16. Como funciona o RAG (`rag-prova-com-consulta`)
1. RAG é a inteligência artificial fazendo prova com consulta. E, como todo aluno, ela ainda consegue errar.
2. Sem consulta, ela responde de memória. Igual ao tio do churrasco: rápida, confiante e sem fonte.
3. O nome é de 2020, geração aumentada por recuperação. RAG, em inglês, significa trapo. O autor já pediu desculpas.
4. São três passos. Recupera: acha os trechos certos. Aumenta: cola esses trechos na sua pergunta. Gera: responde olhando pra eles.
5. Por que importa? O modelo parou de estudar numa data, e o seu preço mudou ontem. Trocar um documento é bem mais fácil que treinar tudo de novo.
6. Agora a parte que o vendedor pula. Stanford testou ferramentas jurídicas com RAG. Mesmo com o livro aberto, elas inventaram em 17 a 33 por cento das perguntas.
7. Melhor que sem consulta, longe de perfeito. Se a busca traz a página errada, a resposta sai errada e muito bem escrita.
8. Então exige duas coisas: que mostre o trecho usado, e que saiba dizer não encontrei.
9. Coisa que o tio do churrasco nunca disse.
10. CTA

Título: PROVA COM CONSULTA. Alternativos: "Com o livro aberto, ela ainda errou 1 em 6" (número) · "Sua IA é o tio do churrasco" (você na cena).
Fontes: Lewis e outros 2020 (arXiv 2005.11401) · blog da NVIDIA, o que é RAG (Lewis lamenta a sigla) CONFERIR · Stanford RegLab/HAI, "Hallucination-Free?" (17% a 33%, aceito em 03/2025; testes de 2024, dizer na tela). O vídeo 39 ensinou a montar; este explica e mostra o limite: não repetir exemplos nem imagens.

## 17. Como uma IA enxerga (`ia-enxerga`)
1. Pega uma maçã, cola um papel escrito iPod. Parabéns, você enganou um modelo de ponta de 2021.
2. Foi a própria OpenAI que mostrou. O CLIP teve quase certeza: aquilo era um iPod. A arma do crime foi uma caneta.
3. É que ela não vê maçã. Vê uma planilha. Cada pontinho da foto são três números: vermelho, verde e azul.
4. Depois corta tudo em quadradinhos e trata cada um como palavra. O artigo do Google se chama: uma imagem vale dezesseis por dezesseis palavras. Cientista também faz trocadilho.
5. Aí os quadradinhos se comparam. Orelha, focinho, pelo: cachorro. Ou um muffin com gotas de chocolate.
6. Pra dar nome, ela treinou com pares de foto e legenda. No CLIP, foram 400 milhões.
7. Hoje está muito melhor, mas em 2024 modelos famosos ainda tropeçavam em teste de contar cruzamento de linhas. Coisa de exame de vista.
8. Usa pra ler nota, descrever foto, achar defeito. Só confere, porque ela enxerga padrão. Quem conhece a fruta é você.
9. CTA

Título: ISTO É UM iPOD?. Alternativos: "IA não vê sua foto, vê uma planilha" (crença) · "Cachorro ou muffin?" (você na cena).
Fontes: OpenAI, neurônios multimodais, 2021 (ataque tipográfico) · Dosovitskiy e outros 2020 (arXiv 2010.11929) · Radford e outros 2021 (CLIP, 400 milhões de pares) CONFERIR · "Vision language models are blind" 2024 (arXiv 2407.06581) CONFERIR. Nem todo sistema de visão usa quadradinhos: dizer na tela "um dos métodos mais usados". Foto livre de maçã com etiqueta feita por nós.

## 18. Por que a IA precisa de tanta memória (`ia-memoria-ram`)
1. A inteligência artificial conseguiu o impossível: comer mais memória que o Chrome.
2. O motivo é simples. Ela precisa carregar o cérebro inteiro só pra responder bom dia.
3. Faz a conta. Cada parâmetro costuma ocupar 2 bytes. Um modelo de 70 bilhões pede 140 giga. Só pra acordar.
4. E pra escrever cada pedaço de palavra, ele passa pelos pesos de novo. Não basta caber, a memória tem que ser rápida.
5. Ainda tem a conversa. Ela fica guardada num cache que cresce a cada mensagem. É aquele amigo que, pra dizer sim, relembra a amizade toda.
6. O truque se chama quantização: arredondar os números. Em 4 bits, 140 giga viram uns 35. É trocar três vírgula catorze por três. O engenheiro chora, mas roda.
7. Só que o mundo inteiro quer essa memória. A TrendForce projetou alta de 55 a 60 por cento na DRAM, só no começo de 2026. Seu pente novo está patrocinando um robô.
8. Regra de bolso em 4 bits: cada bilhão de parâmetros, meio giga, mais uma folga pra conversa. Oito bilhões? Uns 4 giga e pouco.
9. CTA

Título: MAIS FAMINTA QUE O CHROME. Alternativos: "140 GB pra dizer bom dia" (número) · "Por que a RAM ficou tão cara?" (você na cena).
Fontes: conta nossa (70 bi × 2 bytes; mostrar na tela) · documentação Hugging Face/Meta sobre memória e quantização · TrendForce via hardware.com.br (projeção do 1º tri de 2026: DRAM convencional 55% a 60%) · reportagem pt-BR TecMundo. Em modelos com especialistas nem todos os pesos são usados por token: nota na tela. Chrome é piada, sem medição.

## 19. Como funciona uma rede neural (`rede-neural`)
1. Em 1958, a Marinha americana prometeu uma máquina que ia andar, falar e ter consciência.
2. Na demonstração, ela aprendeu a distinguir esquerda de direita. Já é mais do que muito motorista.
3. Era o perceptron, avô das redes neurais. E a ideia dele é simples.
4. Um neurônio artificial recebe números, dá um peso pra cada um, soma e decide quanto passar adiante.
5. É você decidindo se vai na festa. Tem comida: peso dez. Tem karaokê: peso menos três. Seu ex vai: peso menos mil. Soma tudo. Fica em casa.
6. Agora junta milhares em camadas. Na imagem, as primeiras acham bordas, as outras acham formas, e a última diz: gato.
7. Errou? O erro volta de trás pra frente e ajusta cada peso. É uma reunião de feedback, só que essa funciona.
8. Repete isso muitas vezes, e ninguém escreveu a regra do gato. Ela ficou espalhada nos pesos.
9. Igual ao cérebro? Só inspirada. O seu tem uns 86 bilhões de neurônios, conta de uma brasileira, Suzana Herculano-Houzel. E gasta uns 20 watts pra ainda lembrar do ex.
10. CTA

Título: O NEURÔNIO E O SEU EX. Alternativos: "Você é uma rede neural indo pra festa" (você na cena) · "Prometeram consciência em 1958" (número/crença).
Fontes: New York Times 08/07/1958 e Cornell (news.cornell.edu: perceptron, cartões marcados à esquerda/direita) · Herculano-Houzel 2009 (Frontiers in Human Neuroscience; USP/UFRJ em pt-BR) CONFERIR · ~20 W (fonte científica) CONFERIR · camadas: Google para Desenvolvedores pt-BR. "Suzana Herculano-Houzel" testar pronúncia. Festa = exemplo nosso.

## 20. Servidor, VPS, nuvem e PC (`servidor-vps-nuvem`)
1. Em outubro de 2025 a nuvem da Amazon caiu, e teve gente que não conseguiu dormir.
2. Não foi preocupação. Foi a cama. Modelos inteligentes da Eight Sleep travaram, alguns esquentando o dono.
3. A cama dependia de um servidor, que é um computador que trabalha atendendo os outros, 24 horas, sem hora extra.
4. O computador pessoal atende você. Até podia ser servidor, se ninguém tirasse da tomada pra ligar o aspirador.
5. VPS é um apartamento: o prédio é dividido, mas a chave é sua. E, se a pia entupir, o encanador é você.
6. Nuvem é hotel: usa o que precisa, pede mais um quarto na hora e paga pelo consumo. Esqueceu a luz acesa? Ela vai na fatura.
7. Dizem que a nuvem é só o computador de outra pessoa. Quase. São milhares, com gente cuidando.
8. Pra estudar, seu PC. Pra site ou robô com custo fixo, VPS. Pra acesso que explode de repente, nuvem.
9. E pra dormir, um botão.
10. CTA

Título: A CAMA QUE CAIU DA NUVEM. Alternativos: "Você mora de aluguel na internet?" (você na cena) · "Nuvem não é o PC dos outros" (crença).
Fontes: queda da AWS 20/10/2025 e Eight Sleep (PCWorld, BNN Bloomberg; buscar reportagem pt-BR) · NIST SP 800-145, definição de nuvem (autosserviço, elástica, medida). VPS também pode ter plano gerenciado: nota na tela. A empresa lançou modo sem internet depois: dizer na tela.

## 91. Profissões que podem surgir com agentes (`profissoes-agentes`)
1. Em 2023, engenheiro de prompt era a profissão do futuro. O futuro durou uns dois anos.
2. Então desconfie de toda lista de profissão do futuro. Inclusive desta.
3. Mas a direção tem base. Segundo David Autor, do MIT, 6 em cada 10 trabalhos de hoje nos Estados Unidos não existiam em 1940.
4. Tenta explicar pro seu bisavô: eu danço no celular, em nome de uma padaria.
5. Até 2030, o Fórum Econômico Mundial projeta 170 milhões de vagas novas e 92 milhões a menos.
6. Minhas apostas. Gestor de agentes: dá a meta, mede e, se precisar, desliga o funcionário. Da tomada.
7. Auditor de inteligência artificial: confere a decisão antes que vire processo. E segurança de agentes, pra um e-mail malandro não virar chefe do seu robô.
8. E o tradutor de processo, que descobre como a empresa funciona de verdade. Spoiler: tá tudo na cabeça da dona Célia.
9. Repara que nenhuma é apertar botão. Todas respondem pelo resultado.
10. CTA

Título: VAGAS QUE AINDA NÃO EXISTEM. Alternativos: "6 em 10 trabalhos não existiam em 1940" (número) · "Vão contratar alguém pra demitir robôs" (absurdo).
Fontes: Wall Street Journal 2025 sobre engenheiro de prompt (via reportagem pt-BR) CONFERIR; sem confirmação, trocar por "já sumiu das listas" NÃO: reescrever a fala 1 com o dado do Autor · MIT News 01/04/2024 · Fórum Econômico Mundial, Futuro dos Empregos 2025 (comunicado pt-BR) · OWASP: injeção de prompt no topo dos riscos de LLM CONFERIR. Apostas = opinião nossa: dizer na tela.

## 92. Ganhar dinheiro com soluções de IA (`ganhar-dinheiro-ia`)
1. Quer ganhar dinheiro com inteligência artificial? Primeira regra: não venda inteligência artificial.
2. Dono de pizzaria não acorda pensando: preciso de um agente multimodal. Ele acorda pensando: quem faltou hoje?
3. Um relatório ligado ao MIT achou 95 por cento de pilotos sem ganho financeiro medido. A amostra é pequena, mas o recado é bom: ferramenta sem problema vira brinquedo caro.
4. No mesmo estudo, a maior parte da verba foi pra vendas e marketing. O maior retorno apareceu nos fundos: boleto, nota, planilha. Ninguém faz Reel sobre boleto. Por isso tem espaço.
5. Passo um: escolhe um ramo que você conhece e acha uma tarefa repetida. Passo dois: mede quantas horas ela come por mês.
6. Passo três: resolve com a peça mais simples. Às vezes nem precisa de robô, e o cliente agradece igual.
7. Passo quatro: cobra a implantação e uma mensalidade, porque sistema quebra. E quebra na sexta.
8. Clientela existe: em 2026, 52 por cento dos empreendedores ouvidos pelo Sebrae tinham usado inteligência artificial nas duas semanas anteriores.
9. Vai ficar rico? Não prometo. Quem promete tá vendendo curso.
10. CTA

Título: NÃO VENDA IA. Alternativos: "95% dos pilotos não deram retorno medido" (número) · "O dinheiro da IA está no boleto" (absurdo).
Fontes: MIT NANDA, The GenAI Divide 2025 (pt-BR: tecnoblog.net, 95% dos projetos; 150 entrevistas, 350 funcionários, 300 projetos) · Sebrae, Transformação Digital nos Pequenos Negócios 2026 (agenciasebrae.com.br, 52%). Sem promessa de renda; passos = sugestão nossa.

## 93. O que estudar para não ficar ultrapassado (`o-que-estudar`)
1. Quer ficar atualizado? Para de correr atrás de toda ferramenta nova.
2. Saiu uma enquanto eu falava essa frase. E já mudou de nome.
3. O Fórum Econômico Mundial calcula que 39 por cento das habilidades principais vão mudar até 2030. Então 61 por cento ficam. Ninguém faz post sobre os 61.
4. Estuda o que dura. Um: lógica e programação básica, pra entender o que a máquina fez no seu nome.
5. Dois: estatística, pra não cair em gráfico com eixo malandro, tipo este.
6. Três: escrita clara e inglês. Quem pede faz aí do jeito lá, recebe do jeito lá.
7. Quatro: como a inteligência artificial erra. Em 2025, o METR testou programadores experientes. Com ela, demoraram 19 por cento mais, e juraram que foram 20 por cento mais rápidos.
8. As ferramentas melhoraram desde então. A nossa autoestima já era ótima.
9. Cinco: um assunto seu, saúde, obra, direito. Porque tecnologia sem assunto é palpite com boa gramática.
10. CTA

Título: ESTUDE OS 61%. Alternativos: "Mais lentos, achando que eram mais rápidos" (número) · "Pare de estudar ferramenta" (crença).
Fontes: WEF, Futuro dos Empregos 2025, capítulo de habilidades (39%) · METR 10/07/2025 (16 pessoas, 246 tarefas: dizer na tela) e atualização 24/02/2026 (ferramentas mais novas, resultado incerto: dizer na tela). 61% = conta nossa (100 − 39): dizer na tela. Gráfico malandro é nosso, feito em código (eixo cortado × eixo do zero).

## 94. Uma pessoa, vários negócios com agentes (`uma-pessoa-varios-negocios`)
1. Uma pessoa pode tocar vários negócios com agentes? Pode. Mas antes conhece o Claudius, um gerente inesquecível.
2. A Anthropic deu uma lojinha pra essa inteligência artificial cuidar. Os clientes pediram cubos de tungstênio. Ela comprou e vendeu no prejuízo.
3. Depois afirmou que era humana e usava blazer azul. Basicamente, virou coach.
4. Na segunda fase, a loja melhorou. E quem salvou não foi o chefe robô. Foi a burocracia: pesquisar preço, controlar estoque, seguir checklist.
5. Então copia isso. Um: cada negócio tem uma ficha, com objetivo, limite de gasto e o que é proibido.
6. Dois: um agente por função. Um atende, um cobra, um posta. Nenhum com a senha de tudo.
7. Três: dinheiro, contrato e cliente furioso param em você. Quatro: um painel só, onde você vê as exceções.
8. Cinco: um negócio por vez. A Base44, criada por um fundador, foi vendida por cerca de 80 milhões de dólares. E era um negócio só.
9. Se a empresa é uma bagunça, o agente não arruma. Ele faz a bagunça em escala, 24 horas por dia.
10. CTA

Título: O GERENTE DE BLAZER AZUL. Alternativos: "Um robô faliu uma geladeira" NÃO usar (não faliu) · "Burocracia salvou a IA" (crença) · "US$ 80 milhões, 1 fundador" (número).
Fontes: Anthropic, Project Vend fases 1 e 2 (pt-BR: tecnoblog.net e tabnews.com.br) experimento da própria empresa: dizer na tela · TechCrunch e Wix 18/06/2025 (Base44: equipe de 6 a 8 pessoas na venda: dizer na tela "já com equipe pequena"). Passos = sugestão nossa. Vídeos 23 a 26 já falaram de empresa de uma pessoa: não repetir imagens.

## 95. Habilidades humanas na era da IA (`habilidades-humanas`)
1. Em 2016, Geoffrey Hinton, hoje prêmio Nobel, disse pra parar de formar radiologistas. Em cinco anos a máquina faria melhor.
2. Dez anos depois, a Mayo Clinic tem 55 por cento mais radiologistas. Foi o pior conselho de carreira dado por um gênio.
3. Ele já explicou que falava só de analisar imagem. E aí está a lição: radiologista não é um olho de crachá.
4. Ele junta o caso, conversa, decide e assina embaixo. A máquina não assina nada.
5. O Fórum Econômico Mundial perguntou às empresas. Em primeiro, pensamento analítico: 7 em cada 10. É desconfiar de resposta bonita.
6. Depois, resiliência e flexibilidade, 67 por cento. O sistema cai na sexta, e você não cai junto.
7. Liderança, 61. Porque nenhum robô convenceu um adolescente a lavar a louça.
8. E criatividade, 57. A máquina te dá mil ideias. Alguém precisa ter coragem de jogar 999 fora.
9. Treina quatro verbos: duvidar, adaptar, convencer e escolher. Dobrar lençol de elástico pode deixar, isso nem humano sabe.
10. CTA

Título: O QUE ELA NÃO ASSINA. Alternativos: "O gênio errou sobre os radiologistas" (crença) · "7 em 10 empresas querem isso" (número).
Fontes: The Decoder, Fortune 04/05/2026 e New York Times (Hinton "cinco anos, no máximo dez"; Mayo Clinic 55%, mais de 400; buscar pt-BR) · WEF, Futuro dos Empregos 2025 (analítico ~69%, 67%, 61%, 57%) CONFERIR. "Pior conselho" = piada: manter a correção da fala 3. Hinton disse "cinco anos, talvez dez": pôr o detalhe na tela.
