# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_habilidades-humanas/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
AZ, VM = "#2f62c9", "#d9321f"

# 0 gancho
x, y = q.cel(0, 0)
q.txt("“parem de formar\n*radiologistas*”", -2, x, y - 585, tam=100)
q.foto("hinton", -1, x - 230, y - 70, 540, rot=-2)
q.imp("i_raiox.jpg", -1, x + 285, y - 70, 400, rot=3, ima=AZ, leg="o assunto", tl=34)
q.car("HOJE: NOBEL", p(0, "Nobel", d=-.1), x + 250, y + 240, tam=50, rot=-5)
q.imp("i_oraculo.jpg", -1, x - 240, y + 395, 400, rot=-2, leg="dramatização", tl=30)
q.num(5, p(0, "cinco", d=-.2), x + 250, y + 310, suf=" anos", tam=110, cor=R, d=.3)
q.txt("(“talvez dez”,\ncompletou)", p(0, "cinco", d=.3), x + 270, y + 425, tam=48, vel=40)
q.tag("Hinton, 2016 · foto: Arthur Petron", .6, x + 230, y + 555, tam=28)
q.cam(0, 0, 0, 1.05, dy=-80, rot=-.6); q.cam(p(0, "cinco", d=-.4), 0, 0, 1.02, d=.9, dy=70, rot=.4)

# 1a Mayo
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("9 anos *depois*", t + .02, x, y - 560, tam=112, vel=44)
q.imp("p_tit.jpg", t + .2, x - 90, y - 215, 740, rot=-1.5, ima=AZ, leg="artigo da Medicina S/A, 23/05/2025", tl=30)
q.num(55, p(1, "55", d=-.2), x - 260, y + 20, pre="+", suf="%", tam=160, cor=R, d=.4)
q.txt("radiologistas", p(1, "radiologistas", d=-.2), x - 260, y + 185, tam=64, vel=40)
q.imp("i_hosp.jpg", t + .4, x + 280, y + 115, 420, rot=2, ima=VM, leg="hospital (ilustração)", tl=32)
q.imp("i_mri.jpg", t + .6, x - 270, y + 425, 400, rot=-2)
q.add("cartao", t + .8, x + 250, y + 425, w=480, pad=26, tam=46, titulo="Mayo Clinic", ct=B, rot=1.5, linhas=["2025: 400+", "em 2016: menos"])
q.tag("New York Times, maio/2025", t + 1, x + 250, y + 550, tam=28)
q.cam(t - .1, 0, 1, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(1, "por", d=-.2), 0, 1, 1.02, d=.8, dy=70, rot=-.4)
# 1b pior conselho
x, y = q.cel(0, 2); t1 = p(1, "pior", d=-.4)
q.txt("o *pior* conselho", t1, x, y - 560, tam=104, vel=44)
q.imp("i_raiox3.jpg", t1 + .15, x - 260, y - 130, 440, rot=-2, ima=AZ, leg="profissão “extinta”", tl=34)
q.imp("i_lampada.jpg", t1 + .3, x + 260, y - 220, 460, rot=2, leg="ideia de gênio", tl=34)
q.conversa("Orientador", [("ele", "larga a radiologia", t1 + .6), ("eu", "o senhor é gênio?", t1 + 1.3)], t1 + .25, x + 235, y + 250, 540)
q.car("GÊNIO", p(1, "gênio", d=-.1), x - 260, y + 320, tam=88, rot=-8)
q.tag("dramatização · brincadeira nossa", t1 + .6, x - 230, y + 530, tam=30)
q.cam(t1, 0, 2, 1.02, d=.6, dy=-40, rot=-.4); q.cam(p(1, "carreira", d=-.1), 0, 2, 1.02, d=.8, dy=60, rot=.4)

# 2 só falava de imagem
x, y = q.cel(1, 2); t = q.ini[2]
q.txt("ele *explicou*", t + .02, x, y - 560, tam=112, vel=44)
q.add("cartao", t + .25, x - 230, y - 225, w=540, pad=26, tam=40, titulo="Hinton, 2025", ct=B, rot=-1.5, linhas=["falava só da imagem", "errou o prazo,", "não a direção"])
q.imp("p_mayo.jpg", t + .7, x + 10, y + 25, 900, rot=1)
q.imp("i_olho.jpg", t + .4, x + 300, y - 215, 320, rot=3, ima=VM)
q.txt("radiologista *≠* olho", p(2, "radiologista", d=-.2), x, y + 110, tam=88, vel=40)
q.imp("i_mri.jpg", t + .9, x - 270, y + 370, 430, rot=-2, ima=AZ)
q.add("cartao", p(2, "olho", d=-.3), x + 250, y + 345, w=440, pad=28, tam=48, titulo="crachá", ct=R, rot=3, linhas=["nome: Olho", "setor: Imagem"])
q.car("NÃO É ISSO", p(2, "crachá", d=-.1), x + 250, y + 510, tam=52, rot=-5)
q.tag("New York Times, maio/2025 · crachá: dramatização", t + 1, x - 130, y + 550, tam=24)
q.cam(t - .1, 1, 2, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(2, "radiologista", d=-.3), 1, 2, 1.02, d=.8, dy=70, rot=-.4)

# 3 assina
x, y = q.cel(1, 1); t = q.ini[3]
q.txt("a máquina *não assina*", t + .02, x, y - 560, tam=88, vel=44)
q.imp("i_medico2.jpg", t + .2, x - 230, y - 235, 500, rot=-2, ima=AZ, leg="junta o caso e conversa", tl=34)
q.imp("i_balanca.jpg", p(3, "decide", d=-.5), x + 300, y - 180, 360, rot=3, leg="decide", tl=40)
q.imp("i_caneta.jpg", t + .5, x - 200, y + 270, 540, rot=1.5, ima=VM, leg="assina embaixo", tl=38)
q.add("cartao", p(3, "máquina", d=-.6), x + 305, y + 230, w=400, pad=28, tam=44, titulo="laudo", ct=B, rot=2, linhas=["médico: ok", "máquina: ___"])
q.car("NADA", p(3, "nada", d=-.1), x + 300, y + 450, tam=100, rot=-7)
q.tag("ilustração", t + .8, x - 360, y + 540, tam=28)
q.cam(t - .1, 1, 1, 1.02, d=.6, dy=-60, rot=-.4); q.cam(p(3, "assina", d=-.3), 1, 1, 1.02, d=.8, dy=70, rot=.4)

# 4a fórum
x, y = q.cel(1, 0); t = q.ini[4]
q.txt("o que é *essencial*?", t + .02, x, y - 560, tam=92, vel=44)
q.imp("i_reuniao.jpg", t + .2, x - 200, y - 185, 570, rot=-2, ima=AZ, leg="o que as empresas pedem", tl=34)
q.add("cartao", t + .4, x + 330, y - 180, w=340, pad=24, tam=42, titulo="pesquisa", ct=B, rot=3, linhas=["+ de 1.000", "empresas", "55 economias"])
q.txt("*1º* pensamento\nanalítico", p(4, "primeiro", d=-.2), x - 190, y + 150, tam=76, vel=40)
q.num(7, p(4, "7", d=-.2), x + 310, y + 150, suf=" em 10", tam=110, cor=R, d=.3)
for k in range(10):
    q.add("caixa", t + .5 + k * .05, x - 480 + k * 98, y + 345, w=76, h=120, lw=7, d=.2)
for k in range(7):
    q.add("caixa", p(4, "7", d=-.1) + k * .06, x - 480 + k * 98, y + 345, w=76, h=120, lw=7, hach="#e08a7d", d=.2)
q.tag("69% · Fórum Econômico Mundial, Futuro dos Empregos 2025", t + .9, x, y + 545, tam=28)
q.cam(t - .1, 1, 0, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(4, "primeiro", d=-.2), 1, 0, 1.02, d=.8, dy=70, rot=-.4)
# 4b desconfiar
x, y = q.cel(2, 0); t1 = p(4, "desconfiar", d=-.5)
q.txt("desconfie da *bonita*", t1, x, y - 560, tam=92, vel=44)
q.gif("190_rindo_homem_fazendo_bico", t1 + .1, x - 270, y - 160, 460, base="bonita demais...")
q.imp("i_lampada.jpg", t1 + .2, x + 270, y - 210, 460, rot=2, leg="brilha muito", tl=36)
q.conversa("Robô", [("ele", "confia, é assim mesmo", t1 + .5), ("eu", "e a fonte?", t1 + 1.1)], t1 + .15, x + 180, y + 300, 600)
q.txt("*duvidar*\né serviço", t1 + .6, x - 320, y + 300, tam=76, vel=40)
q.tag("dramatização", t1 + .6, x - 320, y + 520, tam=28)
q.cam(t1, 2, 0, 1.02, d=.6, dy=-50, rot=-.4); q.cam(p(4, "bonita", d=-.3), 2, 0, 1.02, d=.7, dy=50, rot=.4)

# 5 resiliência
x, y = q.cel(2, 1); t = q.ini[5]
q.txt("*2º* resiliência", t + .02, x, y - 560, tam=112, vel=44)
q.foto("mola", t + .2, x - 310, y - 170, 330, rot=12)
q.num(67, p(5, "67", d=-.2), x + 200, y - 370, suf="%", tam=160, cor=R, d=.35)
q.txt("e *flexibilidade*", p(5, "flexibilidade", d=-.3), x + 190, y - 185, tam=80, vel=40)
q.imp("i_pcv1.jpg", t + .5, x - 220, y + 240, 520, rot=-2, ima=VM, leg="sistema, sexta, 17h59", tl=36)
q.imp("i_rede.jpg", p(5, "você", d=-.6), x + 280, y + 130, 430, rot=2, ima=AZ, leg="você", tl=44)
q.gif("230_trabalho_boneco_sinal_de_ok", p(5, "cai", n=2, d=-.3), x + 290, y + 430, 270)
q.car("CAIU", p(5, "cai", d=0), x - 220, y + 170, tam=84, rot=-8)
q.tag("Fórum Econômico Mundial, 2025 · cena ilustrativa", t + .8, x - 150, y + 555, tam=24)
q.cam(t - .1, 2, 1, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(5, "sistema", d=-.2), 2, 1, 1.02, d=.8, dy=70, rot=-.4)

# 6 liderança
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("*3º* liderança", t + .02, x, y - 560, tam=112, vel=44)
q.imp("i_lider.jpg", t + .15, x - 250, y - 200, 460, rot=-2, ima=AZ, leg="reger gente", tl=36)
q.num(61, p(6, "61", d=-.2), x + 280, y - 240, suf="%", tam=190, cor=R, d=.3)
q.imp("i_louca.jpg", t + .4, x - 260, y + 265, 420, rot=2, ima=VM, leg="louça, 3º dia", tl=36)
q.conversa("Filho", [("eu", "lava a louça?", p(6, "robô", d=-.2)), ("ele", "já vou", p(6, "adolescente", d=-.1))], t + .7, x + 250, y + 140, 500)
q.gif("014_reacao_moca_olhando_de_lado", p(6, "lavar", d=-.4), x + 240, y + 450, 420)
q.tag("Fórum Econômico Mundial, 2025 · dramatização", t + .8, x - 170, y + 545, tam=24)
q.cam(t - .1, 2, 2, 1.02, d=.5, dy=-60, rot=-.4); q.cam(p(6, "robô", d=-.2), 2, 2, 1.02, d=.8, dy=70, rot=.4)

# 7 criatividade
x, y = q.cel(3, 2); t = q.ini[7]
q.txt("*4º* criatividade", t + .02, x, y - 560, tam=110, vel=44)
q.imp("i_ideias1.jpg", t + .2, x - 250, y - 195, 490, rot=-2, ima=AZ, leg="ideias da máquina", tl=36)
q.num(57, p(7, "57", d=-.2), x + 290, y - 320, suf="%", tam=180, cor=R, d=.3)
q.num(1000, p(7, "mil", d=-.15), x + 280, y - 120, suf=" ideias", tam=66, d=.3)
q.foto("lixeira", t + .5, x - 270, y + 260, 480, rot=-6)
q.foto("lixeira", p(7, "999", d=-.2), x + 110, y + 380, 340, rot=40)
q.num(999, p(7, "999", d=-.2), x + 290, y + 10, tam=180, cor=R, d=.3)
q.car("PRO LIXO", p(7, "fora", d=-.2), x + 280, y + 240, tam=60, rot=-6)
q.txt("sobra *1*", p(7, "fora", d=.05), x - 270, y + 430, tam=88, vel=40)
q.tag("Fórum Econômico Mundial, 2025 · “mil ideias” é ilustração", t + .8, x, y + 555, tam=24)
q.cam(t - .1, 3, 2, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(7, "Alguém", d=-.2), 3, 2, 1.02, d=.8, dy=70, rot=-.4)

# 8a quatro verbos
x, y = q.cel(3, 1); t = q.ini[8]
q.txt("treine *4 verbos*", t + .02, x, y - 560, tam=112, vel=44)
q.imp("i_pcv.jpg", t + .15, x - 265, y - 240, 430, rot=-2, ima=AZ)
q.imp("i_camaleao1.jpg", t + .25, x + 265, y - 240, 320, rot=2, ima=VM)
q.imp("i_conversa.jpg", t + .35, x - 265, y + 270, 420, rot=2, ima=VM)
q.imp("i_escolher.jpg", t + .45, x + 265, y + 265, 440, rot=-2, ima=AZ)
for w, dx, dy in (("duvidar", -265, -50), ("adaptar", 265, -50), ("convencer", -265, 475), ("escolher", 265, 450)):
    q.txt("*" + w + "*", p(8, w, d=-.15), x + dx, y + dy, tam=76, vel=50)
q.tag("sugestão nossa", t + .8, x, y + 580, tam=28)
q.cam(t - .1, 3, 1, 1.02, d=.5, dy=-60, rot=-.4); q.cam(p(8, "convencer", d=-.3), 3, 1, 1.02, d=.7, dy=70, rot=.4)
# 8b lençol
x, y = q.cel(3, 0); t1 = p(8, "Dobrar", d=-.4)
q.txt("lençol de *elástico*", t1, x, y - 560, tam=92, vel=44)
q.imp("i_cama1.jpg", t1 + .12, x - 260, y - 170, 350, rot=-2, ima=AZ, leg="antes", tl=42)
q.imp("i_lencol2.jpg", t1 + .25, x + 250, y - 180, 500, rot=2, ima=VM, leg="“dobrado”", tl=42)
q.gif("208_confuso_homem_e_formulas", p(8, "deixar", d=-.4), x + 230, y + 220, 500, base="cadê a ponta?")
q.imp("i_medico2.jpg", t1 + .5, x - 270, y + 350, 440, rot=2, leg="nem com junta médica", tl=32)
q.car("NEM HUMANO", p(8, "humano", d=-.1), x + 220, y + 470, tam=68, rot=-5)
q.tag("dramatização", t1 + .6, x + 260, y + 575, tam=28)
q.cam(t1, 3, 0, 1.02, d=.5, dy=-60, rot=.4); q.cam(p(8, "nem", d=-.3), 3, 0, 1.02, d=.7, dy=70, rot=-.4)

# 9 revelação + CTA
q.revela(q.ini[9] - .1, "duvidar, adaptar, *convencer, escolher*", tam=105)
q.salvar(cta=p(9, "segue", d=-.1))
