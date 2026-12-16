# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_o-que-estudar/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ = "#d9321f", "#1f4fc4"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)

# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("quer ficar atualizado?\n*PARA DE CORRER*", -2, x, y - 560, tam=79)
q.imp("i_corre.jpg", -1, x, y - 70, 860, rot=-2, ima=VM, leg="você atrás da ferramenta nova", tl=38)
q.imp("i_ferr.jpg", -1, x - 200, y + 390, 480, rot=2)
q.car("SAIU OUTRA", p(0, "ferramenta", d=-.1), x + 270, y + 290, tam=58, rot=-6)
q.txt("*e outra*", p(0, "nova", d=-.1), x + 280, y + 440, tam=84, vel=30)
q.cam(0, 0, 0, 1.06, dy=-110, rot=-.8); q.cam(p(0, "correr", d=-.2), 0, 0, 1.0, d=1.0, dy=20, rot=.4)

# 1 saiu uma
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("*acabou* de sair", t + .02, x, y - 560, tam=108, vel=34)
q.gif("120_engracado_guaxinim_girando", t + .25, x - 290, y - 170, 400, base="você, se atualizando")
q.imp("i_balao.jpg", t + .4, x + 240, y - 210, 500, rot=2, ima=AZ, leg="lá vai ela", tl=38)
q.add("cartao", t + .6, x + 120, y + 290, w=720, pad=30, tam=50, titulo="Ferramenta Nova", ct=B, rot=-1.5, linhas=["mudou de nome", "mudou de preço", "mudou de dono"])
q.imp("i_roda.jpg", t + .5, x - 385, y + 330, 270, rot=-4)
q.car("VERSÃO DE HOJE", p(1, "dono", d=-.2), x + 230, y + 510, tam=48, rot=-4)
q.tag("dramatização", t + .9, x - 360, y + 560, tam=30)
q.cam(t - .1, 0, 1, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(1, "nome", d=-.4), 0, 1, 1.02, d=.8, dy=70, rot=-.4)

# 2a 39%
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*39%* muda até 2030", t + .02, x, y - 560, tam=96, vel=40)
q.imp("i_fich.jpg", t + .3, x - 160, y - 110, 640, rot=-2, ima=AZ, leg="suas habilidades, arquivadas", tl=36)
q.num(39, p(2, "39", d=-.1), x + 350, y - 110, suf="%", tam=140, cor=R, d=.4)
q.add("cartao", t + .6, x - 130, y + 330, w=720, pad=28, tam=42, titulo="Fórum Econômico Mundial", ct=B, rot=1.5, linhas=["habilidades que serão", "transformadas ou", "substituídas até 2030"])
q.imp("i_maq.jpg", t + .8, x + 360, y + 250, 290, rot=4, leg="já foi ponta", tl=32)
q.tag("Futuro dos Empregos 2025 · via Jornal Opção", p(2, "habilidades", d=0), x, y + 535, tam=30)
q.cam(t - .1, 0, 2, 1.02, d=.6, dy=-60, rot=-.4); q.cam(p(2, "transformadas", d=-.2), 0, 2, 1.02, d=.8, dy=60, rot=.4)
# 2b 61%
x, y = q.cel(1, 2); t1 = p(2, "Então", d=-.35)
q.txt("e os *61%*?", t1 + .05, x, y - 560, tam=112, vel=34)
q.imp("i_raiz.jpg", t1 + .25, x - 230, y - 125, 430, rot=-2, ima=VM, leg="o que fica", tl=40)
q.num(61, p(2, "61", d=-.1), x + 280, y - 270, suf="%", tam=180, cor=R, d=.4)
q.tag("conta nossa: 100 − 39", p(2, "ficam", d=0), x + 280, y - 70, tam=32)
q.imp("i_abaco.jpg", t1 + .45, x + 330, y + 260, 360, rot=3)
q.conversa("Influencer", [("eu", "e um post sobre os 61?", p(2, "Ninguém", d=-.1)), ("ele", "61 não viraliza", p(2, "post", d=.2))], t1 + .7, x - 190, y + 390, 580)
q.cam(t1, 1, 2, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(2, "Ninguém", d=-.2), 1, 2, 1.02, d=.8, dy=60, rot=-.4)

# 3 lógica e programação
x, y = q.cel(1, 1); t = q.ini[3]
q.txt("*1* lógica e programação", t + .02, x, y - 560, tam=78, vel=44)
q.imp("i_prog.jpg", t + .25, x - 200, y - 160, 560, rot=-2, ima=AZ, leg="mesa de operação antiga", tl=36)
q.gif("210_confuso_boneco_olhando_para_tras", p(3, "nome", d=-.2), x + 330, y - 120, 340, base="assinei o quê?")
q.add("cartao", t + .6, x - 190, y + 350, w=600, pad=28, tam=46, titulo="feito em seu nome", ct=R, rot=-2, linhas=["apagou a planilha", "mandou o e-mail", "avisou o chefe"])
q.car("SUA SENHA", p(3, "senha", d=-.15), x + 290, y + 330, tam=60, rot=-7)
q.tag("dramatização · a lista é sugestão nossa", t + 1, x, y + 535, tam=30)
q.cam(t - .1, 1, 1, 1.02, d=.6, dy=-60, rot=-.4); q.cam(p(3, "máquina", d=-.2), 1, 1, 1.02, d=.8, dy=65, rot=.4)

# 4a estatística: eixo malandro
x, y = q.cel(1, 0); t = q.ini[4]
q.txt("*2* estatística", t + .02, x, y - 560, tam=112, vel=44)
q.imp("i_regua.jpg", t + .2, x - 260, y - 195, 470, rot=-2, ima=VM, leg="conferindo o eixo", tl=36)
q.gif("162_interessante_heroi_pensativo", p(4, "malandro", d=-.3), x + 270, y - 220, 460, base="suspeito...")
q.lin(t + .4, [[x - 330, y + 470], [x + 330, y + 470]], lw=9, d=.3)
box(t + .5, x - 160, y + 405, 200, 130, lw=8, hach="#9fb7e0", d=.3)
box(p(4, "gráfico", d=-.2), x + 160, y + 275, 200, 390, lw=8, hach="#e0a59f", d=.4)
q.txt("antes 100", t + .7, x - 160, y + 490, tam=48, vel=40)
q.txt("depois 103", p(4, "gráfico"), x + 160, y + 490, tam=48, vel=40)
q.txt("*eixo*\n*malandro*", p(4, "malandro", d=-.1), x - 375, y + 130, tam=50, vel=34)
q.tag("começa em 98,5", p(4, "malandro", d=.1), x - 365, y + 280, tam=28)
q.cam(t - .1, 1, 0, 1.02, d=.6, dy=-60, rot=.4); q.cam(p(4, "cair", d=-.2), 1, 0, 1.04, d=.8, dy=100, rot=-.4)
# 4b o eixo do zero
x, y = q.cel(2, 0); t1 = p(4, "Parece", d=-.35)
q.txt("triplicou? *+3%*", t1 + .02, x, y - 560, tam=112, vel=44)
q.imp("i_klee.jpg", t1 + .2, x - 330, y - 150, 360, rot=-2, ima=AZ, leg="“O velho calculando”, Klee", tl=28)
q.imp("i_fita.jpg", t1 + .35, x + 240, y - 190, 520, rot=2)
q.num(3, p(4, "três", d=-.1), x + 240, y + 65, pre="+", suf="%", tam=150, cor=R, d=.3)
q.lin(t1 + .4, [[x - 400, y + 510], [x + 400, y + 510]], lw=9, d=.25)
box(t1 + .45, x - 220, y + 365, 260, 290, lw=8, hach="#9fb7e0", d=.3)
box(t1 + .55, x + 220, y + 360, 260, 300, lw=8, hach="#9fb7e0", d=.3)
q.txt("100", t1 + .6, x - 220, y + 325, tam=72, vel=40)
q.txt("103", t1 + .7, x + 220, y + 325, tam=72, vel=40)
q.tag("exemplo nosso, números inventados · eixo do zero", t1 + .9, x, y + 535, tam=30)
q.cam(t1, 2, 0, 1.02, d=.5, dy=-10, rot=-.4); q.cam(p(4, "Subiu", d=-.2), 2, 0, 1.03, d=.7, dy=80, rot=.4)

# 5 escrita e inglês
x, y = q.cel(2, 1); t = q.ini[5]
q.txt("*3* escrita e inglês", t + .02, x, y - 560, tam=94, vel=44)
q.imp("i_pena.jpg", t + .25, x - 210, y - 200, 560, rot=-2, ima=VM, leg="pedir é escrever", tl=38)
q.gif("219_vergonha_boneco_celular_facepalm", p(5, "recebe", d=-.3), x + 320, y - 180, 360, base="veio igual ao pedido")
q.conversa("Assistente de IA", [("eu", "faz aí do jeito lá", p(5, "faz", d=-.1)), ("ele", "pronto: tá lá, do jeito aí", p(5, "recebe", d=.1))], t + .6, x - 160, y + 350, 660)
q.car("TÁ CLARO", p(5, "recebe", d=.4), x + 355, y + 330, tam=42, rot=-4)
q.tag("dramatização", t + .9, x + 345, y + 150, tam=30)
q.cam(t - .1, 2, 1, 1.02, d=.6, dy=-50, rot=.4); q.cam(p(5, "Quem", d=-.2), 2, 1, 1.02, d=.8, dy=70, rot=-.4)

# 6a IA erra: METR
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("*4* como a IA *erra*", t + .02, x, y - 560, tam=104, vel=44)
q.imp("i_tart.jpg", t + .25, x - 180, y - 165, 600, rot=-2, ima=AZ, leg="com IA", tl=42)
q.num(19, p(6, "19", d=-.1), x + 340, y - 270, pre="+", suf="%", tam=130, cor=R, d=.4)
q.txt("de tempo", p(6, "19", d=.2), x + 340, y - 120, tam=64)
q.add("cartao", t + .6, x - 130, y + 300, w=740, pad=30, tam=46, titulo="estudo do METR, julho/2025", ct=B, rot=1.5, linhas=["16 programadores", "experientes", "246 tarefas sorteadas"])
q.imp("i_esteto.jpg", t + .8, x + 360, y + 240, 290, rot=4, leg="o exame", tl=32)
q.tag("METR · ferramentas do início de 2025", p(6, "METR", d=0), x, y + 560, tam=30)
q.cam(t - .1, 2, 2, 1.02, d=.6, dy=-50, rot=-.4); q.cam(p(6, "METR", d=-.4), 2, 2, 1.02, d=.8, dy=50, rot=.4); q.cam(p(6, "demoraram", d=-.2), 2, 2, 1.06, d=.8, dy=-60, rot=-.3)
# 6b achavam
x, y = q.cel(3, 2); t1 = p(6, "saíram", d=-.45)
q.txt("e *acharam*...", t1 + .02, x, y - 560, tam=110, vel=44)
q.imp("i_cao.jpg", t1 + .2, x - 190, y - 170, 600, rot=-2, ima=VM, leg="“tô voando hoje”", tl=40)
q.num(20, p(6, "20", d=-.1), x + 330, y - 240, suf="%", tam=140, cor=B, d=.3)
q.txt("mais rápidos\n*no achismo*", p(6, "20", d=.2), x + 335, y - 100, tam=54)
box(t1 + .4, x - 130, y + 230, 640, 100, lw=8, hach="#9fb7e0", d=.3)
q.txt("achavam", t1 + .5, x - 130, y + 195, tam=62, vel=44)
box(p(6, "achando", d=0), x + 10, y + 400, 920, 100, lw=8, hach="#e0a59f", d=.4)
q.txt("*real: 19% a mais*", p(6, "achando", d=.2), x + 10, y + 365, tam=62, vel=44)
q.tag("tempo por tarefa, percepção × medição", t1 + .9, x, y + 540, tam=30)
q.cam(t1, 3, 2, 1.02, d=.6, dy=-50, rot=.4); q.cam(p(6, "20", d=.3), 3, 2, 1.02, d=.8, dy=60, rot=-.4)

# 7 autoestima
x, y = q.cel(3, 1); t = q.ini[7]
q.txt("a *autoestima* vai bem", t + .02, x, y - 560, tam=86, vel=44)
q.imp("i_pavao.jpg", t + .25, x, y - 90, 760, rot=-1.5, ima=AZ, leg="nós, no balanço do mês", tl=40)
q.add("cartao", t + .5, x - 160, y + 410, w=700, pad=26, tam=40, titulo="METR, fevereiro/2026", ct=B, rot=1.5, linhas=["ferramentas novas: pode ter", "virado ganho de velocidade", "evidência ainda fraca"])
q.car("SEMPRE FOI", p(7, "ótima", d=-.2), x + 300, y + 535, tam=44, rot=-4)
q.cam(t - .1, 3, 1, 1.02, d=.6, dy=-30, rot=-.4); q.cam(p(7, "autoestima", d=-.4), 3, 1, 1.03, d=.8, dy=70, rot=.4)

# 8 um assunto seu
x, y = q.cel(3, 0); t = q.ini[8]
q.txt("*5* um assunto *seu*", t + .02, x, y - 560, tam=100, vel=44)
q.imp("i_obra.jpg", t + .2, x - 230, y - 165, 470, rot=-2, ima=VM, leg="obra", tl=40)
q.foto("martelo", t + .4, x + 310, y - 230, 340, rot=6)
q.txt("*direito*", p(8, "direito", d=-.1), x + 310, y - 40, tam=70, vel=30)
q.imp("i_papagaio.jpg", p(8, "Porque", d=-.4), x - 250, y + 345, 320, rot=-2, leg="gramática boa", tl=32)
q.car("SÓ PALPITE", p(8, "palpite", d=-.1), x + 250, y + 220, tam=58, rot=-6)
q.txt("saúde, obra,\ndireito, o *seu*", t + .6, x + 270, y + 330, tam=70, vel=44)
q.tag("os 5 são sugestão nossa", t + .9, x + 270, y + 560, tam=30)
q.cam(t - .1, 3, 0, 1.02, d=.5, dy=-60, rot=.4); q.cam(p(8, "Porque", d=-.3), 3, 0, 1.02, d=.7, dy=60, rot=-.4)

# 9 revelação + CTA
q.revela(q.ini[9] - .1, "estuda o que *dura*", tam=230)
q.salvar(cta=p(9, "segue", d=-.1))
