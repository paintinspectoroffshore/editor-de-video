# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_rag-prova-com-consulta/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)

# 0 gancho: prova com consulta
x, y = q.cel(0, 0); t = 0
q.txt("prova com\n*CONSULTA*", -2, x, y - 575, tam=110)
q.imp("i_maq.jpg", -1, x - 130, y - 40, 600, rot=-2, ima="#1f4fc4", leg="aluno: a inteligência artificial", tl=36)
q.foto("coruja", .3, x + 325, y + 40, 390, rot=3)
q.imp("i_aluno.jpg", p(0, "aluno", d=-.2), x - 250, y + 425, 450, rot=3)
q.add("cartao", p(0, "consegue", d=-.3), x + 265, y + 330, w=440, pad=28, tam=44, titulo="nota final", ct=R, rot=-2, linhas=["livro: aberto", "nota: não é 10"])
q.car("AINDA ERRA", p(0, "errar", d=-.2), x + 210, y + 530, tam=70, rot=-6)
q.cam(0, 0, 0, 1.06, dy=-80, rot=-1); q.cam(p(0, "aluno", d=-.3), 0, 0, 1.06, d=.9, dy=140, rot=.6)

# 1 tio do churrasco
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("sem consulta: *memória*", t + .05, x, y - 565, tam=80, vel=40)
q.imp("i_chef.jpg", t + .35, x - 230, y - 120, 520, rot=-3, ima="#d9321f", leg="o especialista", tl=40)
q.balao("confia,\neu li isso", p(1, "churrasco", d=-.2), x + 300, y - 285, tam=58, rabo="20%")
q.imp("i_pav.jpg", p(1, "confiante", d=-.2), x + 300, y + 10, 420, rot=3, leg="nível de confiança", tl=34, ima="#1f4fc4")
q.imp("i_grill.jpg", p(1, "rápida", d=-.1), x + 270, y + 375, 440, rot=-2)
q.gif("155_dor_senhor_dois_joinhas", p(1, "rápida", d=-.2), x - 260, y + 415, 390)
q.car("FONTE: NENHUMA", p(1, "fonte", d=-.15), x + 150, y + 520, tam=66, rot=-5)
q.cam(t, 0, 1, 1.02, d=.6, dy=-130, rot=.6); q.cam(p(1, "rápida", d=-.4), 0, 1, 1.04, d=.7, dy=130, rot=-.5)

# 2 o nome: trapo
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("2020", t + .1, x - 250, y - 555, tam=150, cor=B, vel=34)
q.foto("formatura", t + .35, x + 240, y - 520, 440, rot=-3)
q.txt("geração *aumentada*\npor *recuperação*", p(2, "geração", d=-.1), x, y - 385, tam=76, vel=44)
q.imp("i_pano4.jpg", p(2, "inglês", d=-.4), x - 230, y + 15, 470, rot=-2, ima="#1f4fc4", leg="vendedor de trapos", tl=34)
q.txt("*TRAPO*", p(2, "trapo", d=-.2), x + 300, y - 165, tam=110, vel=30)
q.imp("i_flor.jpg", p(2, "trapo", d=.1), x + 300, y + 185, 400, rot=3, leg="trapo em produção", tl=34, ima="#d9321f")
q.conversa("Autor do nome", [("eu", "Trapo, sério?", p(2, "autor", d=-.1)), ("ele", "Foi mal", p(2, "desculpas", d=-.05))], p(2, "autor", d=-.4), x - 240, y + 400, 500)
q.tag("dramatização", p(2, "desculpas"), x + 250, y + 410, tam=30)
q.tag("Lewis e outros, 2020", p(2, "autor"), x + 270, y + 480, tam=30)
q.tag("desculpas: blog da NVIDIA", p(2, "autor", d=.1), x + 270, y + 545, tam=30)
q.cam(t, 0, 2, 1.02, d=.6, dy=-130, rot=-.5); q.cam(p(2, "inglês", d=-.4), 0, 2, 1.03, d=.7, dy=130, rot=.5)

# 3a recupera + aumenta
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("1. *recupera*", t + .1, x, y - 565, tam=112, vel=34)
q.foto("detetive", t + .35, x - 260, y - 170, 440, rot=-2)
q.imp("i_arq.jpg", p(3, "Recupera", d=-.1), x + 275, y - 200, 450, rot=3, ima="#1f4fc4", leg="seus documentos", tl=38)
q.tag("acha o trecho certo", p(3, "trechos", d=-.2), x + 245, y + 55, tam=42, rot=-3)
q.txt("2. *aumenta*", p(3, "Aumenta", d=-.15), x - 190, y + 130, tam=112, vel=34)
q.add("cartao", p(3, "cola", d=-.1), x - 10, y + 320, w=900, pad=34, tam=54, titulo="pergunta + trecho colado", ct=R, rot=-1,
      linhas=["Qual o prazo de troca?", "+ \"troca em 7 dias\""])
q.tag("exemplo ilustrativo", p(3, "pergunta", d=-.1), x + 280, y + 520, tam=32)

q.cam(t, 1, 2, 1.02, d=.6, dy=-130, rot=.5); q.cam(p(3, "Aumenta", d=-.3), 1, 2, 1.03, d=.6, dy=130, rot=-.4)
# 3b gera
x, y = q.cel(1, 1); t1 = p(3, "Gera", d=-.25)
q.txt("3. *gera*", t1, x, y - 560, tam=120, vel=40)
q.foto("escreve", t1 + .2, x - 230, y - 80, 500, rot=-2)
q.imp("i_livros1.jpg", p(3, "responde", d=-.1), x + 310, y - 90, 340, rot=4, ima="#d9321f", leg="de olho no livro", tl=38)
q.gif("224_trabalho_sapo_na_maquina_de_escrever", p(3, "olhando", d=-.3), x - 220, y + 350, 420)
q.add("cartao", p(3, "olhando", d=-.1), x + 270, y + 370, w=440, pad=30, tam=46, titulo="resposta", ct=R, rot=2, linhas=["7 dias", "(vi no trecho)"])
q.cam(t1, 1, 1, 1.02, d=.5, dy=-100, rot=-.5); q.cam(p(3, "olhando", d=-.1), 1, 1, 1.02, d=.6, dy=120, rot=.4)

# 4a parou de estudar numa data
x, y = q.cel(1, 0); t = q.ini[4]
q.txt("por que *importa*?", t + .05, x, y - 560, tam=100, vel=40)
q.imp("i_ampul.jpg", t + .35, x - 220, y - 170, 530, rot=-3, ima="#1f4fc4", leg="parou de estudar aqui", tl=38)
q.imp("i_preco.jpg", p(4, "preço", d=-.2), x + 275, y - 230, 460, rot=3, ima="#d9321f", leg="mudou ontem", tl=42)
q.car("R$ ANTIGO", p(4, "ontem", d=-.15), x + 240, y + 30, tam=66, rot=-6)
q.txt("trocar 1 documento", p(4, "Trocar", d=-.1), x - 190, y + 130, tam=62, vel=44, lim=680)
q.txt("*<* treinar de novo", p(4, "treinar", d=-.2), x + 190, y + 222, tam=58, vel=44, lim=700)
q.imp("i_treino.jpg", p(4, "treinar", d=-.1), x - 290, y + 425, 350, rot=-2, leg="treinar tudo", tl=34)
q.txt("bem mais\n*fácil*", p(4, "fácil", d=-.1), x + 220, y + 350, tam=90, vel=34, lim=460)
q.tag("Lewis e outros, 2020", p(4, "novo", d=-.3), x + 270, y + 145, tam=30)
q.cam(t, 1, 0, 1.02, d=.6, dy=-130, rot=.5); q.cam(p(4, "Trocar", d=-.3), 1, 0, 1.03, d=.7, dy=130, rot=-.5)

# 5a o que o vendedor pula
x, y = q.cel(2, 0); t = q.ini[5]
q.txt("o que o *vendedor* pula", t + .05, x, y - 560, tam=80, vel=40)
q.imp("i_carro.jpg", t + .35, x - 200, y - 210, 530, rot=-3, ima="#d9321f", leg="nunca deu problema, doutor", tl=38)
q.gif("215_vergonha_ator_revirando_olhos", p(5, "pula", d=-.2), x + 310, y - 250, 400)
q.imp("i_tribunal.jpg", p(5, "jurídicas", d=-.3), x + 200, y + 355, 520, rot=2, ima="#1f4fc4", leg="jurídicas, com RAG", tl=36)
q.imp("i_juiz.jpg", p(5, "jurídicas", d=.1), x - 290, y + 380, 380, rot=-4)
q.txt("*Stanford* testou", p(5, "Stanford", d=-.15), x + 180, y + 5, tam=70, vel=40, lim=640)
q.tag("testes de 2024, publicado em 2025", p(5, "RAG", d=-.1), x, y + 570, tam=34)
q.cam(t, 2, 0, 1.03, d=.6, dy=-130, rot=-.5); q.cam(p(5, "Stanford", d=-.2), 2, 0, 1.03, d=.7, dy=130, rot=.5)
# 5b 17 a 33
x, y = q.cel(2, 1); t1 = p(5, "Mesmo", d=-.2)
q.txt("com o livro *aberto*", t1, x, y - 560, tam=96, vel=44)
q.imp("i_prova.jpg", t1 + .15, x, y - 165, 780, rot=-2, ima="#1f4fc4")
q.car("ALUCINOU", p(5, "alucinaram", d=-.15), x + 180, y - 40, tam=88, rot=-6)
q.num(17, p(5, "dezessete", d=-.15), x - 290, y + 200, suf="%", tam=195, cor=R, d=.3)
q.txt("a", p(5, "trinta", d=-.3), x, y + 190, tam=110, cor=G)
q.num(33, p(5, "trinta", d=-.15), x + 290, y + 200, suf="%", tam=195, cor=R, d=.3)
q.txt("das perguntas", p(5, "perguntas", d=-.2), x, y + 395, tam=80, vel=44)
q.tag("Magesh e outros · Stanford · ferramentas da época", p(5, "cento", d=-.3), x, y + 530, tam=34)
q.cam(t1, 2, 1, 1.02, d=.5, dy=-90, rot=-.5); q.cam(p(5, "dezessete", d=-.2), 2, 1, 1.03, d=.6, dy=110, rot=.4)

# 6 página errada
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("melhor, *não perfeito*", t + .05, x, y - 560, tam=88, vel=44)
q.imp("i_raposa.jpg", t + .35, x - 220, y - 220, 530, rot=-3, ima="#1f4fc4", leg="melhor que a pé", tl=40)
q.imp("i_lab.jpg", p(6, "longe", d=-.1), x + 310, y - 120, 400, rot=3, ima="#d9321f", leg="a busca", tl=42)
q.car("PÁGINA ERRADA", p(6, "página", d=-.1), x - 150, y + 60, tam=64, rot=-6)
q.add("cartao", p(6, "resposta", d=-.2), x + 40, y + 325, w=860, pad=36, tam=52, titulo="resposta", ct=R, rot=-1,
      linhas=["Prezado, a garantia do", "seu fogão cobre barcos."])
q.txt("errada e *bem escrita*", p(6, "bem", d=-.3), x, y + 475, tam=76, vel=44)
q.tag("exemplo inventado", p(6, "errada", d=.3), x + 300, y + 195, tam=30)
q.cam(t, 2, 2, 1.02, d=.6, dy=-130, rot=.5); q.cam(p(6, "resposta", d=-.3), 2, 2, 1.02, d=.6, dy=130, rot=-.5)

# 7 exija
x, y = q.cel(3, 2); t = q.ini[7]
q.txt("exija *2 coisas*", t + .05, x, y - 560, tam=112, vel=40)
q.txt("1. o *trecho* usado", p(7, "mostre", d=-.2), x, y - 430, tam=76, vel=44)
q.imp("i_adv.jpg", t + .35, x - 230, y - 105, 430, rot=-3, ima="#1f4fc4", leg="mostra a página", tl=40)
q.add("cartao", p(7, "usado", d=-.2), x + 290, y - 110, w=420, pad=30, tam=48, titulo="fonte", ct=R, rot=2, linhas=["manual.pdf", "página 12"])
q.txt("2. dizer isto:", p(7, "saiba", d=-.2), x - 150, y + 118, tam=72, vel=44)
q.conversa("Assistente", [("eu", "Cobre barco?", p(7, "saiba", d=0)), ("ele", "Não encontrei", p(7, "não", d=-.05))], p(7, "saiba", d=-.3), x - 210, y + 430, 580)
q.gif("164_interessante_homem_tomando_refrigerante", p(7, "dizer", d=0), x + 350, y + 385, 230)
q.cam(t, 3, 2, 1.02, d=.6, dy=-130, rot=.5); q.cam(p(7, "saiba", d=-.3), 3, 2, 1.02, d=.6, dy=130, rot=-.4)

# 8 tio nunca disse
x, y = q.cel(3, 1); t = q.ini[8]
q.txt("o tio: *nunca*", t + .02, x, y - 560, tam=120, vel=40)
q.imp("i_carne.jpg", t + .2, x - 190, y - 145, 540, rot=-3, ima="#d9321f", leg="não sabe, mas explica", tl=40)
q.imp("i_fogo.jpg", t + .5, x + 220, y + 330, 520, rot=3, ima="#1f4fc4", leg="assunto em chamas", tl=38)
q.balao("\"não sei\"", p(8, "nunca", d=-.4), x + 310, y - 235, tam=64, rabo="20%")
q.car("NUNCA DISSE", p(8, "nunca", d=-.1), x - 160, y + 120, tam=76, rot=-6)
q.cam(t, 3, 1, 1.02, d=.5, dy=-90, rot=.4); q.cam(p(8, "nunca", d=-.2), 3, 1, 1.03, d=.6, dy=110, rot=-.4)

# 9 revelação + CTA
q.revela(q.ini[9] - .1, "consulta não é *CERTEZA*", tam=170)
q.salvar(cta=p(9, "segue", d=-.1))
