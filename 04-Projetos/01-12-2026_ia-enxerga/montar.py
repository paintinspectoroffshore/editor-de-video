# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_ia-enxerga/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
AZ, VM = "#1f4fc4", "#d9321f"

# 0 gancho: isto é um iPod?
x, y = q.cel(0, 0); t = 0
q.txt("ISTO É UM\n*iPOD?*", -2, x, y - 575, tam=120)
q.foto("macaipod", -1, x - 160, y + 20, 540, rot=-3)
q.imp("i_ipo.jpg", .5, x + 300, y - 130, 350, rot=3, ima=AZ, leg="iPod de verdade", tl=36)
q.add("cartao", p(0, "enganou", d=-.3), x - 220, y + 470, w=500, pad=26, tam=48, titulo="resposta da máquina", ct=R, rot=-2, linhas=["\"é um iPod\""])
q.car("ENGANADA", p(0, "enganou", d=0), x + 215, y + 225, tam=72, rot=-6)
q.gif("180_surpresa_gato_boquiaberto", p(0, "ponta", d=-.2), x + 300, y + 440, 340)
q.cam(0, 0, 0, 1.06, dy=-90, rot=-1); q.cam(p(0, "Parabéns", d=-.2), 0, 0, 1.05, d=.9, dy=130, rot=.6)

# 1 a arma do crime
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("quem mostrou: *OpenAI*", t + .05, x, y - 565, tam=84, vel=40)
q.foto("macaipod", t + .35, x - 260, y - 200, 420, rot=4)
q.add("cartao", p(1, "CLIP", d=-.1), x + 235, y - 225, w=470, pad=32, tam=52, titulo="CLIP responde", ct=R, rot=2, linhas=["iPod: quase certeza", "maçã: quem?"])
q.txt("a *arma* do crime", p(1, "arma", d=-.2), x, y + 5, tam=90, vel=40)
q.imp("i_caneta.jpg", p(1, "crime", d=-.3), x - 250, y + 305, 460, rot=-3, ima=VM, leg="prova A: uma caneta", tl=40)
q.imp("i_policial.jpg", p(1, "caneta", d=-.15), x + 270, y + 305, 400, rot=4, leg="perícia", tl=36)
q.tag("OpenAI, março de 2021 · etiqueta: montagem nossa", p(1, "certeza", d=0), x, y + 535, tam=32)
q.cam(t, 0, 1, 1.03, d=.6, dy=-130, rot=.6); q.cam(p(1, "arma", d=-.3), 0, 1, 1.04, d=.7, dy=130, rot=-.5)

# 2 planilha
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("ela vê uma *PLANILHA*", t + .05, x, y - 565, tam=88, vel=40)
q.imp("i_macaq.jpg", t + .25, x - 260, y - 190, 400, rot=-3, ima=AZ, leg="você vê", tl=40)
q.imp("i_pix.jpg", p(2, "Vê", d=-.15), x + 260, y - 190, 400, rot=3, ima=VM, leg="ela recebe pontinhos", tl=40)
q.imp("i_num.jpg", p(2, "pontinho", d=-.2), x - 210, y + 300, 490, rot=-1, ima=AZ, leg="números reais desta foto", tl=38)
q.txt("*vermelho*", p(2, "vermelho", d=-.2), x + 335, y + 170, tam=76, vel=40)
q.txt("verde", p(2, "verde", d=-.2), x + 335, y + 280, tam=76, vel=40)
q.txt("azul", p(2, "azul", d=-.2), x + 335, y + 390, tam=76, cor=B, vel=40)
q.num(3, p(2, "três", d=-.15), x + 330, y + 465, suf=" números", tam=70, d=.2)
q.cam(t, 0, 2, 1.02, d=.6, dy=-130, rot=-.5); q.cam(p(2, "Cada", d=-.2), 0, 2, 1.03, d=.7, dy=130, rot=.5)

# 3a quadradinhos
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("corta em *quadradinhos*", t + .1, x, y - 565, tam=84, vel=40)
q.tag("um dos métodos mais usados", p(3, "métodos", d=-.2), x - 180, y - 415, tam=38, rot=-1)
q.imp("i_quad.jpg", t + .5, x - 220, y - 35, 540, rot=-2, ima=VM, leg="cada um vira uma palavra", tl=40)
q.imp("i_mosca.jpg", p(3, "quadradinhos", d=0), x + 330, y - 130, 360, rot=4, ima=AZ, leg="aprova o método", tl=36)
q.imp("i_tinta.jpg", t + .3, x + 270, y + 430, 460, rot=3)
q.add("cartao", p(3, "palavra", d=-.3), x - 260, y + 415, w=470, pad=30, tam=50, titulo="a foto vira frase", ct=B, rot=-2, linhas=["pedaço, cabinho."])
q.cam(t, 1, 2, 1.02, d=.6, dy=-110, rot=.5); q.cam(p(3, "trata", d=-.2), 1, 2, 1.03, d=.7, dy=110, rot=-.4)
# 3b o artigo
x, y = q.cel(1, 1); t1 = p(3, "artigo", d=-.4)
q.txt("o *artigo* do Google", t1, x, y - 565, tam=92, vel=40)
q.add("cartao", t1 + .25, x, y - 215, w=900, pad=44, tam=66, titulo="título do estudo", ct=R, rot=-1, linhas=["Uma imagem vale", "16 x 16 palavras"])
q.num(16, p(3, "dezesseis", d=-.1), x - 250, y - 10, tam=180, cor=R, d=.3)
q.txt("x", p(3, "por", d=-.1), x, y + 10, tam=110, cor=G)
q.num(16, p(3, "dezesseis", 2, d=-.1), x + 250, y - 10, tam=180, cor=R, d=.3)
q.gif("183_rindo_homem_segurando_o_riso", p(3, "Cientista", d=-.2), x - 250, y + 420, 400)
q.imp("i_oculos.jpg", t1 + .5, x + 270, y + 440, 380, rot=3, ima=AZ, leg="humor acadêmico", tl=36)
q.car("TROCADILHO", p(3, "trocadilho", d=-.2), x + 250, y + 290, tam=58, rot=-6)
q.tag("Dosovitskiy e outros, 2020 · título traduzido", t1 + .9, x, y + 205, tam=32)
q.cam(t1, 1, 1, 1.02, d=.6, dy=-120, rot=-.5); q.cam(p(3, "Cientista", d=-.3), 1, 1, 1.03, d=.6, dy=130, rot=.4)

# 4 cachorro ou muffin
x, y = q.cel(1, 0); t = q.ini[4]
q.txt("cachorro ou *muffin*?", t + .05, x, y - 565, tam=92, vel=40)
q.imp("i_cquad.jpg", t + .3, x - 240, y - 150, 470, rot=-3, ima=AZ, leg="pedaço compara com pedaço", tl=38)
q.tag("orelha", p(4, "Orelha", d=-.15), x + 290, y - 400, tam=52, rot=3)
q.tag("focinho", p(4, "focinho", d=-.15), x + 320, y - 310, tam=52, rot=-2)
q.tag("pelo", p(4, "pelo", d=-.15), x + 270, y - 220, tam=52, rot=3)
q.car("CACHORRO", p(4, "cachorro", d=-.1), x + 260, y - 70, tam=76, rot=-5)
q.imp("i_chi.jpg", p(4, "cachorro", d=0), x - 260, y + 380, 420, rot=-3, ima=VM, leg="ou isto?", tl=40)
q.foto("muffin2", p(4, "muffin", d=-.2), x + 270, y + 200, 420, rot=4)
q.gif("202_confuso_filhote_com_duvida", p(4, "gotas", d=-.2), x + 290, y + 480, 220)
q.cam(t, 1, 0, 1.02, d=.6, dy=-130, rot=.5); q.cam(p(4, "cachorro", d=.15), 1, 0, 1.03, d=.6, dy=140, rot=-.5)

# 5a 400 milhões
x, y = q.cel(2, 0); t = q.ini[5]
q.txt("foto + *legenda*", t + .05, x, y - 565, tam=110, vel=40)
q.imp("i_lab.jpg", t + .35, x - 250, y - 170, 450, rot=-3, ima=AZ, leg="cachorro no parque", tl=42)
q.imp("i_feira.jpg", p(5, "foto", d=-.1), x + 250, y - 165, 450, rot=3, ima=VM, leg="frutas na feira", tl=42)
q.tag("legendas: exemplos nossos", p(5, "legenda", d=-.1), x, y + 75, tam=32)
q.num(400, p(5, "400", d=-.2), x, y + 180, suf=" milhões", tam=160, cor=R, d=.4)
q.txt("de pares", p(5, "milhões", d=0), x - 170, y + 360, tam=90, vel=34)
q.foto("cao", p(5, "CLIP", d=-.2), x + 350, y + 470, 190, rot=3)
q.tag("Radford e outros, 2021 (CLIP)", p(5, "CLIP", d=.1), x - 180, y + 545, tam=36)
q.cam(t, 2, 0, 1.02, d=.6, dy=-130, rot=-.5); q.cam(p(5, "CLIP", d=-.3), 2, 0, 1.03, d=.7, dy=130, rot=.5)
# 5b álbum
x, y = q.cel(2, 1); t1 = p(5, "álbum", d=-.35)
q.txt("álbum de *família*", t1, x, y - 565, tam=104, vel=44)
q.imp("i_album.jpg", t1 + .15, x - 260, y - 150, 410, rot=-4, ima=AZ)
q.imp("i_casal.jpg", t1 + .35, x + 260, y - 130, 350, rot=3, ima=VM, leg="quem são?", tl=42)
q.imp("i_fotos.jpg", p(5, "família", d=0), x - 250, y + 350, 490, rot=-2, leg="ninguém se conhece", tl=42)
q.conversa("Álbum", [("eu", "Primo?", p(5, "ninguém", d=-.2)), ("ele", "Nunca vi", p(5, "parente", d=-.2))], p(5, "ninguém", d=-.5), x + 270, y + 390, 460)
q.cam(t1, 2, 1, 1.02, d=.5, dy=-60, rot=.5); q.cam(p(5, "ninguém", d=-.3), 2, 1, 1.03, d=.6, dy=120, rot=-.4)

# 6a cruzamento de linhas
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("*2024*: o tropeço", t + .05, x, y - 565, tam=110, vel=40)
q.imp("i_trilhos.jpg", t + .3, x - 250, y - 190, 450, rot=-3, ima=AZ, leg="hoje: muito melhor", tl=42)
q.imp("i_quebra.jpg", p(6, "modelos", d=-.2), x + 250, y - 175, 430, rot=4, ima=VM, leg="modelos famosos", tl=40)
q.imp("i_lin.jpg", p(6, "tropeçavam", d=-.1), x - 210, y + 285, 540, rot=-1, ima=VM, leg="quantos cruzamentos?", tl=44)
q.conversa("Modelo", [("eu", "Quantas?", p(6, "cruzamento", d=-.4)), ("ele", "Uma. Três.", p(6, "linhas", d=-.1))], p(6, "contar", d=-.3), x + 265, y + 400, 440)
q.tag("linhas e conversa: ilustração nossa", p(6, "cruzamento", d=-.2), x - 215, y + 545, tam=28)
q.cam(t, 2, 2, 1.02, d=.6, dy=-130, rot=.5); q.cam(p(6, "tropeçavam", d=-.2), 2, 2, 1.03, d=.7, dy=120, rot=-.5)
# 6b 58% exame de vista
x, y = q.cel(3, 2); t1 = p(6, "teste", 2, d=-.4)
q.txt("média de *4 modelos*", t1, x, y - 565, tam=94, vel=44)
q.imp("i_oculista.jpg", t1 + .2, x - 220, y - 170, 530, rot=-3, ima=AZ, leg="próxima letra, por favor", tl=38)
q.num(58, p(6, "58", d=-.3), x + 290, y - 260, suf="%", tam=210, cor=R, d=.35)
q.txt("de acerto", p(6, "média", d=0), x + 290, y + 10, tam=68, vel=40)
q.imp("i_oculista2.jpg", p(6, "Reprovados", d=-.3), x + 200, y + 340, 500, rot=2, ima=VM)
q.gif("214_vergonha_bicho_roxo_facepalm", p(6, "exame", d=-.2), x - 300, y + 340, 340)
q.car("REPROVADOS", p(6, "Reprovados", d=-.05), x + 150, y + 180, tam=80, rot=-6)
q.tag("Rahmanzadehgervi e outros, 2024 · 7 tarefas simples", t1 + .6, x, y + 560, tam=32)
q.cam(t1, 3, 2, 1.02, d=.6, dy=-110, rot=-.5); q.cam(p(6, "Reprovados", d=-.3), 3, 2, 1.03, d=.6, dy=130, rot=.4)

# 7 usa, mas confere
x, y = q.cel(3, 1); t = q.ini[7]
q.txt("usa, mas *confere*", t + .05, x, y - 565, tam=104, vel=40)
q.add("cartao", p(7, "nota", d=-.25), x - 290, y - 260, w=430, pad=28, tam=46, titulo="ler nota", ct=B, rot=-3, linhas=["pão 8,00", "café 12,00", "total 20,00"])
q.imp("i_abaco4.jpg", t + .3, x + 270, y - 250, 400, rot=3, ima=AZ, leg="descrição: um ábaco", tl=38)
q.imp("i_defeito.jpg", p(7, "defeito", d=-.15), x + 270, y + 90, 440, rot=-2, ima=VM, leg="achei um defeito", tl=38)
q.txt("ela vê *padrão*", p(7, "enxerga", d=-.1), x - 300, y - 20, tam=66, vel=40, lim=520)
q.foto("comer", p(7, "Quem", d=-.2), x - 240, y + 330, 420, rot=-2)
q.balao("é fruta,\neu provei", p(7, "conhece", d=-.1), x + 150, y + 310, tam=56, rabo="20%")
q.foto("macaipod", p(7, "fruta", d=-.2), x + 350, y + 480, 190, rot=6)
q.tag("exemplos nossos", p(7, "foto", d=0), x - 300, y + 560, tam=30)
q.cam(t, 3, 1, 1.02, d=.5, dy=-130, rot=.4); q.cam(p(7, "Só", d=-.2), 3, 1, 1.03, d=.7, dy=130, rot=-.4)

# 8 revelação + CTA
q.revela(q.ini[8] - .1, "era uma *MAÇÃ*", tam=210)
q.salvar(cta=p(8, "segue", d=-.1))
