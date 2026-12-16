# Padrão 01 "fio com ramos" (06/12/2026, pedido do dono): LINHA GROSSA com seta liga imagem → imagem/meme e a câmera
# segue a ponta da caneta até a imagem nova; da imagem saem RAMOS FINOS para o contexto (título, legenda, nota, número).
# Ordem em cada cena: linha grossa chega → imagem nasce (t+.2) → título e notas brotam dela.
#   python 04-Projetos/06-12-2026_consciencia-universo/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950  # 3 linhas × 3 colunas = 9 cenas
from quadro import Quadro
GY = 80
q = Quadro(A, continuo=True, ramos=True, fio=9, lento=1.25, gy=GY); p = q.p
R, E = "vermelho", "earshot/"
ENT = lambda x, r: x - 290 if r != 1 else x + 290  # lado de onde o caminho em S chega (linha 1 anda para a esquerda)
SAI = lambda x, r: x + 290 if r != 1 else x - 290


def titulo(txt, t, x, y, tam=92): q.txt(txt, t + .6, x, y - 560, tam=tam)
def nota(txt, t, x, y, tam=44): q.txt(txt, t, x, y, tam=tam)


# 0 gancho: o cérebro nasce primeiro; o título e a consciência brotam dele; linha grossa até a galáxia
r, c = 0, 0; x, y = q.cel(r, c); t = 0
q.foto("cerebro", .15, ENT(x, r), y - 170, 370, rot=-3); i_cer = q.u
titulo("e se *você* não estiver\nno seu cérebro?", 0, x, y, tam=78)
nota("a sua *consciência*", p(0, "consciência", d=-.1), ENT(x, r), y + 120)
q.imp("galaxia.jpg", 1.6, SAI(x, r), y + 150, 400, rot=3, leg="espalhada pelo universo?"); i_gal = q.u
q.car("MISTÉRIO", 2.5, x - 250, y + 300, tam=70, rot=-7)
q.tag("hipótese · pergunta, não fato", 1.2, x, y + 470, tam=28)
q.som(0, E + "boom_grave.wav", .18, dur=.6); q.som(1.1, E + "whoosh.wav", .12, dur=.6)

# 1 papo de guru? a ciência não sabe
r, c = 0, 1; x, y = q.cel(r, c); t = q.ini[1]
q.imp("guru.jpg", t + .2, ENT(x, r), y - 170, 380, rot=-2, base="iluminado")
titulo("papo de *guru*?", t, x, y, tam=104)
q.txt("a ciência\n*não sabe*", p(1, "ciência", d=-.15), SAI(x, r), y + 70, tam=82)
nota("de onde ela vem\n(o \"problema difícil\")", p(1, "vem", d=-.2), SAI(x, r), y + 320, tam=36)
q.gif("208_confuso_homem_e_formulas", p(1, "ciência", d=.5), SAI(x, r), y - 220, 240)
q.tag("David Chalmers, filósofo", p(1, "ciência"), x, y + 470, tam=28)

# 2 a aposta de 25 anos
r, c = 0, 2; x, y = q.cel(r, c); t = q.ini[2]
q.foto("vinho", t + .2, ENT(x, r), y - 170, 360, rot=-4); i_vin = q.u
titulo("a aposta de *25 anos*", t, x, y, tam=92)
q.num(25, p(2, "vinte", d=-.2), SAI(x, r) - 40, y - 20, suf=" anos", tam=140, cor=R, d=.3, hub=True)
nota("valia uma\ncaixa de *vinho*", p(2, "aposta", d=.3), ENT(x, r), y + 110)
q.txt("1998 → *2023*", p(2, "neurocientista", d=.2), SAI(x, r), y + 210, tam=56)
q.car("PERDEU", p(2, "perdeu", d=-.05), SAI(x, r), y + 360, tam=64, rot=-8)
nota("ninguém achou onde\na consciência *mora*", p(2, "ninguém", d=-.1), ENT(x, r), y + 320, tam=38)
q.tag("Christof Koch × David Chalmers · Nature, jun/2023", p(2, "aposta"), x, y + 470, tam=26)
q.som(p(2, "vinte", d=-.2), E + "hit.wav", .13, dur=.5)
q.C.append(dict(t=8.4, d=2.6, x=x, y=y + GY - 30, z=1.06, r=0))  # aproximação lenta

# 3 medicina coça a cabeça: crânio quase todo de líquido (linha 1: entra pela direita, sai pela esquerda)
r, c = 1, 2; x, y = q.cel(r, c); t = q.ini[3]
q.imp("cranio.jpg", t + .2, ENT(x, r), y - 130, 380, rot=2, leg="exame de imagem (ilustrativo)"); i_cra = q.u
titulo("a medicina\n*coça a cabeça*", t, x, y, tam=80)
nota("crânio quase todo\ntomado por *líquido*", p(3, "líquido", d=-.2), ENT(x, r), y + 200, tam=40)
q.txt("vida *normal*", p(3, "normal", d=-.2), SAI(x, r) + 40, y + 80, tam=70)
nota("44 anos · emprego · 2 filhos", p(3, "normal", d=.2), SAI(x, r) + 40, y + 230, tam=36)
q.gif("201_confuso_homem_esfregando_o_rosto", p(3, "coça", d=.3), SAI(x, r), y - 190, 240, base="como assim")
q.tag("The Lancet, 2007 · paciente francês", p(3, "francês"), x, y + 470, tam=28)
q.C.append(dict(t=13.9, d=2.2, x=x, y=y + GY - 30, z=1.06, r=0))  # aproximação lenta

# 4 parada cardíaca: o número é a "imagem" da cena
r, c = 1, 1; x, y = q.cel(r, c); t = q.ini[4]
q.num(40, t + .2, ENT(x, r) - 60, y - 170, pre="≈", suf="%", tam=150, cor=R, d=.3, hub=True); i_40 = q.u
titulo("voltou da\n*parada cardíaca*", t, x, y, tam=80)
nota("dos sobreviventes\nlembraram de *algo*", p(4, "lembrando", d=-.2), ENT(x, r) - 60, y + 60)
q.txt("cérebro ativo até\n*1 h* de reanimação", p(4, "viu", d=-.1), SAI(x, r), y + 230, tam=50)
q.tag("estudo AWARE II · Resuscitation, set/2023 · Olhar Digital", p(4, "parada"), x, y + 470, tam=26)
q.som(t + .2, E + "impact.wav", .12, dur=.7)

# 5 Penrose: consciência quântica
r, c = 1, 0; x, y = q.cel(r, c); t = q.ini[5]
q.imp("penrose.jpg", t + .2, ENT(x, r), y - 150, 360, rot=-2, leg="Roger Penrose · Nobel de Física 2020")
titulo("um *Nobel* diz:\né quântica", t, x, y, tam=80)
nota("hipótese Orch-OR:\nainda *sem consenso*", p(5, "quântica", d=.1), SAI(x, r), y - 200, tam=40)
q.txt("dentro do\n*neurônio*", p(5, "neurônio", d=-.25), SAI(x, r), y + 150, tam=68)
q.tag("Penrose e Hameroff (Orch-OR)", p(5, "penrose"), x, y + 470, tam=28)
q.som(p(5, "quântica", d=-.1), E + "riser.wav", .1, dur=1.0)

# 6 a conspiração: cérebro = antena
r, c = 2, 0; x, y = q.cel(r, c); t = q.ini[6]
q.foto("antena", t + .2, ENT(x, r), y - 170, 380, rot=-2); i_ant = q.u
titulo("a *conspiração*", t, x, y, tam=104)
q.gif("227_trabalho_alien_na_obra", p(6, "conspiração", d=.3), SAI(x, r), y - 200, 280)
q.txt("cérebro = *antena*\nconsciência = *sinal*", p(6, "antena", d=-.1), SAI(x, r) - 40, y + 190, tam=46)
q.tag("teoria do \"cérebro filtro\" · sem prova", p(6, "conspiração"), x, y + 470, tam=28)
q.C.append(dict(t=25.0, d=2.4, x=x, y=y + GY - 30, z=1.06, r=0))  # aproximação lenta

# 7 esqueceu a chave? sinal fraco (piada)
r, c = 2, 1; x, y = q.cel(r, c); t = q.ini[7]
q.foto("chave", t + .2, ENT(x, r), y - 170, 380, rot=8)
titulo("esqueceu a *chave*?", t, x, y, tam=92)
q.gif("203_confuso_caranguejo_desorientado", p(7, "chave", d=.25), SAI(x, r), y - 180, 260)
q.resgate("SINAL FRACO", p(7, "sinal", d=-.1), x, y + 200, tam=70)
q.som(p(7, "sinal", d=-.1), E + "hit.wav", .14, dur=.5)

# 8 mas calma: anestesia, o cérebro é o suspeito
r, c = 2, 2; x, y = q.cel(r, c); t = q.ini[8]
q.imp("anestesia.jpg", t + .2, ENT(x, r), y - 160, 380, rot=-2, leg="anestesia: apaga em segundos"); i_ane = q.u
titulo("mas *calma*", t, x, y, tam=104)
q.gif("156_dor_senhor_e_casa_pegando_fogo", p(8, "calma", d=.3), SAI(x, r), y - 230, 260)
q.txt("suspeito nº 1:\no *cérebro*", p(8, "suspeito", d=-.4), SAI(x, r), y + 160, tam=62)
q.car("CASO ABERTO", p(8, "principal", d=-.1), x - 200, y + 330, tam=58, rot=-6)
q.tag("consenso atual da neurociência", p(8, "anestesia"), x, y + 470, tam=28)
q.som(p(8, "suspeito", d=-.4), E + "impact.wav", .12, dur=.7)
q.C.append(dict(t=31.3, d=2.4, x=x, y=y + GY - 30, z=1.06, r=0))  # aproximação lenta: sem trecho parado

# câmera: abre na célula do gancho; as viagens entre células são geradas pelo quadro.py (seguem a ponta da linha grossa)
x0, y0 = q.cel(0, 0)
q.C.append(dict(t=0, d=.01, x=x0, y=y0 + GY, z=1.0, r=0))
q.C.append(dict(t=1.2, d=1.4, x=x0 + 60, y=y0 + 40, z=1.0, r=0))  # leve deriva rumo à galáxia, sem cortar

# revelação: a linha grossa acende do começo ao fim; ligações extras voltam ao começo
q.ligar(i_gal, i_ant); q.ligar(i_cer, i_ane)
q.revela(q.ini[9] + .1, "e se você for o *sinal*?", tam=190)
tr = q.t_rev
for dt, dx, dy, z in ((2.6, -150, -160, .34), (4.4, 160, 170, .335), (6.0, 0, 0, .32)):
    q.C.append(dict(t=tr + dt, d=1.5, x=quadro.W / 2 + dx, y=quadro.H / 2 + 80 + dy, z=z, r=0))
q.som(tr, E + "sting.wav", .15, dur=.8)
q.salvar(cta=p(9, "segue", d=-.1))
