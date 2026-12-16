# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_pc-velho-servidor/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)

# 0 gancho: PC suporte de ventilador
x, y = q.cel(0, 0); t = 0
q.txt("seu PC velho\n*PENSA*", -2, x, y - 575, tam=112)
q.foto("pc3", -1, x - 30, y + 235, 860, rot=0)
q.foto("fan24", .35, x - 235, y - 160, 380, rot=-2)
q.tag("suporte de ventilador", p(0, "suporte", d=-.1), x + 215, y - 200, tam=46, rot=4)
q.lin(p(0, "suporte", d=.1), [[x + 230, y - 140], [x + 60, y - 40]], cor=R, lw=12, seta=True, d=.25)
q.car("PROMOVIDO", p(0, "inteligência", d=-.1), x + 235, y + 40, tam=66, rot=-8)
q.tag("imagem ilustrativa", .6, x, y + 560, tam=30)
q.cam(0, 0, 0, 1.06, dy=-60, rot=-1); q.cam(p(0, "ele", d=-.2), 0, 0, 1.06, d=1.0, dy=90, rot=.6)

# 1 Pentium 2
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("rodou num *Pentium 2*", t + .05, x, y - 560, tam=92, vel=34)
q.foto("pent3", t + .3, x, y - 220, 800, rot=-2)
q.tag("EXO Labs, dezembro de 2024", p(1, "EXO"), x + 230, y - 45, tam=36, rot=-2)
q.imp("i_mesa.jpg", t + .75, x - 205, y + 240, 540, rot=-3, leg="imagem ilustrativa", tl=30, ima="#1f4fc4")
q.txt("*Windows 98*", p(1, "windows", d=-.1), x + 305, y + 75, tam=72, vel=40, lim=520)
q.num(128, p(1, "128", d=-.1), x + 300, y + 200, suf=" MB", tam=130, cor=R, d=.5)
q.txt("de memória", p(1, "memória", d=-.1), x + 305, y + 365, tam=64, vel=40)
q.tag("8 GB de hoje = 64 vezes isso", p(1, "memória", d=.05), x, y + 520, tam=36, rot=-1)
q.cam(t, 0, 1, 1.04, dy=-140, rot=.6); q.cam(p(1, "windows", d=-.5), 0, 1, 1.02, dy=110, rot=-.5)

# 2a minúsculo, porta automática
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("era *minúsculo*", t + .05, x, y - 560, tam=108, vel=34)
q.num(260, p(2, "260", d=-.15), x - 235, y - 390, suf=" mil", tam=150, cor=R, d=.4)
q.txt("parâmetros", p(2, "parâmetros", d=-.1), x - 235, y - 215, tam=68, vel=40)
q.gif("078_robo_comedia_robo_de_brinquedo", t + .5, x + 270, y - 225, 430)
q.imp("i_porta2.jpg", t + .8, x - 250, y + 190, 520, rot=-2, leg="porta automática", tl=34, ima="#d9321f")
q.conversa("IA de 1998", [("eu", "Qual o sentido da vida?", p(2, "papo", d=-.1)), ("ele", "Bem-vindo, volte sempre", p(2, "porta", d=-.1))], t + .9, x + 275, y + 200, 470)
q.tag("dramatização", p(2, "papo"), x, y + 540, tam=32)
q.cam(t, 0, 2, 1.02, dy=-130, rot=-.5); q.cam(p(2, "papo", d=-.6), 0, 2, 1.02, d=.7, dy=130, rot=.5)
# 2b 39 tokens
x, y = q.cel(1, 2); t1 = p(2, "mas", d=-.15)
q.txt("mas foi *rápido*", t1, x, y - 560, tam=108, vel=40)
q.num(39, t1 + .2, x, y - 430, tam=250, cor=R, d=.4)
q.txt("tokens por segundo", p(2, "tokens", d=-.1), x, y - 150, tam=90, vel=44)
q.imp("i_pc3.jpg", t1 + .25, x - 130, y + 235, 640, rot=2, ima="#1f4fc4", leg="a terceira idade digital", tl=34)
q.car("AFIADO", p(2, "segundo", d=-.2), x + 270, y + 60, tam=78, rot=-7)
q.tag("39,31 no blog da EXO Labs; Tom's Hardware cita 35,9", p(2, "tokens"), x, y + 540, tam=32)
q.cam(t1, 1, 2, 1.02, d=.6, dy=-120, rot=.5); q.cam(p(2, "segundo", d=-.2), 1, 2, 1.02, dy=100, rot=-.4)

# 3a 8 giga
x, y = q.cel(1, 1); t = q.ini[3]
q.txt("no *seu* dá mais", t + .05, x, y - 560, tam=108, vel=34)
q.imp("i_note.jpg", t + .3, x - 60, y - 165, 620, rot=-2, leg="os aposentados", tl=36, ima="#d9321f")
q.imp("i_ram.jpg", p(3, "8", d=-.25), x - 215, y + 340, 540, rot=3)
q.num(8, p(3, "8", d=-.1), x + 290, y + 190, suf=" GB", tam=190, cor=R, d=.3)
q.txt("de memória", p(3, "memória", d=-.1), x + 300, y + 395, tam=68, vel=40)
q.tag("8 GB: sugestão nossa, com folga", p(3, "memória"), x, y + 545, tam=32)
q.cam(t, 1, 1, 1.02, d=.6, dy=-130, rot=-.5); q.cam(p(3, "8", d=-.4), 1, 1, 1.03, d=.6, dy=130, rot=.4)
# 3b Gemma 3, sem placa
x, y = q.cel(1, 0); t1 = p(3, "Gemma", d=-.2)
q.txt("*Gemma 3*, do Google", t1, x, y - 560, tam=94, vel=40)
q.num(1, p(3, "1", d=-.15), x - 225, y - 420, suf=" bilhão", tam=118, cor=B, d=.25)
q.txt("de parâmetros", p(3, "parâmetros", d=-.1), x - 240, y - 255, tam=68, vel=40)
q.imp("i_gato.jpg", t1 + .25, x + 310, y - 250, 290, rot=4, ima="#1f4fc4", leg="suporte técnico", tl=36)
q.foto("gpu", t1 + .6, x - 30, y + 125, 780, rot=-3)
q.add("xis", p(3, "placa", d=-.05), x - 30, y + 125, s=190, lw=20, d=.3)
q.txt("sem placa *de vídeo*", p(3, "placa", d=-.1), x, y + 325, tam=92, vel=40)
q.tag("documentação do Gemma · sem AVX: bem mais lento", p(3, "placa", d=.1), x, y + 540, tam=32)
q.cam(t1, 1, 0, 1.0, d=.6, dy=-110, rot=.5); q.cam(p(3, "sem", d=-.4), 1, 0, 1.03, d=.6, dy=130, rot=-.5)

# 4 passo 1
x, y = q.cel(2, 0); t = q.ini[4]
q.txt("1. *SSD* + Linux", t + .05, x, y - 560, tam=112, vel=34)
q.imp("i_hd.jpg", t + .3, x - 235, y - 190, 500, rot=-3, leg="o disco antigo: sai", tl=34, ima="#d9321f")
q.imp("i_ssd.jpg", p(4, "SSD", d=-.1), x + 285, y - 150, 400, rot=4, leg="o SSD: entra", tl=34)
q.imp("i_ping2.jpg", p(4, "Linux", d=-.2), x - 255, y + 305, 520, rot=-3)
q.foto("ping3", p(4, "Linux", d=.0), x + 330, y + 330, 310, rot=2)
q.balao("idade é só\num número", p(4, "julga", d=-.1), x + 135, y + 150, tam=56, rabo="20%")
q.tag("pinguim: mascote do Linux", p(4, "Linux", d=.3), x, y + 560, tam=30)
q.cam(t, 2, 0, 1.03, d=.6, dy=-130, rot=.5); q.cam(p(4, "Linux", d=-.4), 2, 0, 1.03, d=.7, dy=130, rot=-.5)

# 5 passo 2
x, y = q.cel(2, 1); t = q.ini[5]
q.txt("2. *Ollama*", t + .05, x, y - 560, tam=120, vel=34)
q.gif("225_trabalho_homem_digitando_furioso", t + .35, x - 190, y - 215, 600, base="hacker de ocasião")
q.imp("i_poeira2.jpg", t + .6, x + 360, y - 200, 310, rot=5, ima="#1f4fc4")
q.add("cartao", p(5, "ollama", d=-.1), x, y + 180, w=920, pad=44, tam=64, titulo="terminal", ct=R, rot=-1,
      linhas=["ollama run gemma3:1b"])
q.txt("é *só* isso", p(5, "só", d=-.1), x - 200, y + 365, tam=100, vel=34)
q.foto("cabo", p(5, "esse", d=-.2), x + 270, y + 405, 400, rot=-5)
q.tag("salve esta tela", p(5, "tela", d=-.2), x + 250, y + 535, tam=38, rot=-2)
q.cam(t, 2, 1, 1.02, d=.6, dy=-130, rot=-.5); q.cam(p(5, "digita", d=-.3), 2, 1, 1.05, dy=140, rot=.4)

# 6a passo 3
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("3. rede de *casa*", t + .05, x, y - 560, tam=108, vel=34)
q.foto("pc3", t + .3, x - 210, y - 235, 560, rot=-2)
q.foto("cel", p(6, "celular", d=-.4), x + 330, y - 180, 260, rot=5)
q.lin(p(6, "celular", d=-.2), [[x + 60, y - 330], [x + 190, y - 330]], cor=R, lw=14, seta=True, d=.25)
q.lin(p(6, "celular", d=0), [[x + 190, y - 180], [x + 60, y - 180]], cor=B, lw=14, seta=True, d=.25)
q.add("cartao", p(6, "libera", d=.1), x, y + 190, w=860, pad=36, tam=58, titulo="no servidor", ct=R, rot=1,
      linhas=["OLLAMA_HOST=0.0.0.0"])
q.gif("181_surpresa_cachorro_olhando_celular", p(6, "celular", d=-.1), x - 270, y + 450, 235)
q.txt("a IA mora\nno *quartinho*", p(6, "celular", d=.05), x + 170, y + 330, tam=78, vel=44)
q.tag("use app que aceite Ollama", p(6, "celular", d=.2), x + 180, y + 545, tam=30)
q.cam(t, 2, 2, 1.02, d=.6, dy=-120, rot=.5); q.cam(p(6, "celular", d=-.2), 2, 2, 1.02, d=.7, dy=110, rot=-.5)
# 6b bairro
x, y = q.cel(3, 2); t1 = p(6, "só", d=-.2)
q.txt("*nunca* na internet", t1, x, y - 560, tam=102, vel=40)
q.imp("i_abre.jpg", t1 + .25, x - 225, y - 165, 470, rot=-3, leg="sem senha", tl=40, ima="#d9321f")
q.gif("113_engracado_gato_na_porta", t1 + .7, x + 300, y - 85, 310)
q.imp("i_vizin2.jpg", p(6, "sem", d=0), x - 130, y + 305, 570, rot=2, leg="servidor do bairro", tl=40, ima="#1f4fc4")
q.balao("me resume\num PDF?", p(6, "bairro", d=-.2), x + 345, y + 300, tam=54, rabo="20%")
q.tag("o padrão do Ollama é só a própria máquina, sem senha", p(6, "senha", d=.2), x, y + 560, tam=30)
q.cam(t1, 3, 2, 1.02, d=.6, dy=-130, rot=.5); q.cam(p(6, "vira", d=-.3), 3, 2, 1.02, d=.7, dy=130, rot=-.4)

# 7 expectativa
x, y = q.cel(3, 1); t = q.ini[7]
q.txt("não é um *ChatGPT*", t + .02, x, y - 560, tam=100, vel=34)
q.imp("i_papel.jpg", t + .3, x - 240, y - 215, 500, rot=-3, ima="#d9321f")
for k, w in enumerate(("resume", "classifica", "rascunha")):
    q.txt("*+* " + w, p(7, w, d=-.1), x + 280, y - 390 + k * 130, tam=70, cor=G, vel=34, lim=520)
q.imp("i_cofre.jpg", p(7, "dados", d=-.4), x - 280, y + 260, 440, rot=3, leg="seus dados: não saem", tl=34)
q.imp("i_luz.jpg", p(7, "paga", d=-.1), x + 260, y + 220, 500, rot=-2, leg="a mensalidade", tl=40, ima="#1f4fc4")
q.tag("pode errar: confira o que ele escreve", p(7, "conta"), x, y + 545, tam=34)
q.cam(t, 3, 1, 1.02, dy=-130, rot=.4); q.cam(p(7, "dados", d=-.5), 3, 1, 1.02, dy=120, rot=-.4)

# 8 ventilador nos livros
x, y = q.cel(3, 0); t = q.ini[8]
q.txt("e o *ventilador*?", t + .02, x, y - 560, tam=110, vel=40)
q.foto("livros", t + .1, x - 60, y + 270, 560, rot=0)
q.foto("fan24", p(8, "apoia", d=-.4), x - 130, y - 205, 470, rot=-2)
q.imp("i_lixo.jpg", p(8, "ventilador", d=-.1), x + 335, y - 200, 330, rot=4, leg="daqui ele escapou", tl=30, ima="#d9321f")
q.car("REMANEJADO", p(8, "outra", d=-.2), x + 250, y + 90, tam=62, rot=-7)
q.cam(t, 3, 0, 1.03, d=.6, dy=-60, rot=-.6); q.cam(p(8, "apoia", d=-.1), 3, 0, 1.05, d=.7, dy=60, rot=.5)

# 9 revelação + CTA
q.revela(q.ini[9] - .1, "seu PC velho *PENSA*", tam=200)
q.salvar(cta=p(9, "segue", d=-.1))
