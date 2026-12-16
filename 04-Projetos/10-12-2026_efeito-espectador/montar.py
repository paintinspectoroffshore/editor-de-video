# Padrão 01 (chega_seta) · efeito espectador · 12 falas, 4 linhas × 3 colunas
# Proporção fixa por cena: 1 foto intuitiva + 1–2 traços finos + meme em 5 cenas (0, 3, 5, 7, 9). Nada repetido nos vídeos 145–149.
# Rode da raiz:  python 04-Projetos/10-12-2026_efeito-espectador/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 5540  # 4 linhas × 3 colunas
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_MEDO, M_CHOCANTE, M_DESDEM, M_LADO, M_TOCA = "136_medo_homem_encarando_a_camera", "179_surpresa_que_chocante", "019_reacao_nao_me_importo", "014_reacao_moca_olhando_de_lado", "070_robo_comedia_robo_toca_aqui"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    """seta de observação FINA"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: mais gente, menos ajuda
x, y = q.cel(0, 0)
q.txt("mais gente,\n*menos ajuda*", 0, x, y - 520, tam=90, tema=True)
q.imp("pedestres.jpg", .3, x - 220, y - 40, 420, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.traco("multidao", p(0, "rua", d=-.2), x + 290, y - 200, 220, lw=3, cor=R)
q.traco("pessoa", p(0, "passar", d=-.2), x + 290, y + 30, 160, lw=3)
q.car("NINGUÉM\nAJUDA?", p(0, "ajudar", d=-.2), x + 250, y + 210, tam=46, rot=7)
q.gif(M_MEDO, p(0, "loucura", d=-.1), x - 200, y + 330, 260, tema=True)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "lotada"), E + "hit.wav", .14, dur=.5)

# 1 o efeito espectador
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o efeito *espectador*", t + .05, x, y - 560, tam=84, tema=True)
q.imp("arquibancada.jpg", t + .5, x - 220, y - 160, 400, rot=2, tema=True)
q.traco("olho", p(1, "presencia", d=-.3), x + 290, y - 200, 190, lw=3)
q.traco("interrogacao", p(1, "menos", d=-.2), x + 290, y + 40, 150, lw=3, cor=R)
q.txt("mais gente =\n*menos ação*", p(1, "age", d=-.5), x - 220, y + 250, tam=46)
q.car("PLATEIA\nPARADA", p(1, "emergência", d=-.1), x + 240, y + 280, tam=44, rot=-6)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 2.4, 0, 1, 1.0, dx=30, dy=90, d=3.0, e="lin")

# 2 Nova York, 1964
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("Nova York, *1964*", t + .05, x, y - 560, tam=92, tema=True)
q.imp("predios_ny.jpg", t + .5, x - 230, y - 170, 380, rot=-2, tema=True)
q.traco("calendario", p(2, "sessenta", d=-.3), x + 290, y - 200, 190, lw=3)
q.traco("balao", p(2, "contou", d=-.3), x + 290, y + 40, 170, lw=3, cor=R)
q.num("38", p(2, "trinta", d=-.2), x - 230, y + 170, tam=100, cor=R)
q.txt("vizinhos,\n*ninguém ligou*", p(2, "polícia", d=-.5), x - 220, y + 380, tam=40)
q.tag("caso Kitty Genovese", p(2, "Genovese", d=.2), x + 230, y + 330, tam=26)
q.car("MANCHETE DO\nJORNAL", p(2, "jornal", d=-.2), x + 210, y + 190, tam=34, rot=6)
q.som(p(2, "viram", d=-.1), E + "hit.wav", .12, dur=.5)
q.som(p(2, "trinta", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "polícia", d=-.5), 0, 2, 1.05, dy=90, d=1.8, e="lin")

# 3 história exagerada
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a história foi\n*exagerada*", t + .05, x, y - 530, tam=84, tema=True)
q.imp("laboratorio.jpg", t + .5, x - 230, y - 160, 380, rot=2, tema=True)
q.traco("lupa", p(3, "ideia", d=-.4), x + 290, y - 200, 190, lw=3, cor=R)
q.traco("livro", p(3, "psicólogos", d=-.3), x + 290, y + 40, 160, lw=3)
q.txt("Darley e\n*Latané*", p(3, "Darley", d=-.1), x - 220, y + 250, tam=52)
q.gif(M_CHOCANTE, p(3, "exagerada", d=-.1), x + 230, y + 300, 260, tema=True)
q.car("TESTE EM\nLABORATÓRIO", p(3, "testarem", d=-.3), x + 210, y + 110, tam=34, rot=-5)
q.som(p(3, "exagerada", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "laboratório", d=-.6), 1, 2, 1.0, dy=90, d=1.8, e="lin")

# 4 interfone
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("ouvindo por *interfone*", t + .05, x, y - 560, tam=78, tema=True)
q.foto("interfone", t + .5, x - 230, y - 170, 360, rot=-2, tema=True)
q.traco("telefone", p(4, "interfone", d=-.3), x + 290, y - 200, 190, lw=3)
q.traco("grafico", p(4, "único", d=-.3), x + 290, y + 30, 170, lw=3, cor=R)
q.num("8 em 10", p(4, "oito", d=-.3), x - 210, y + 220, tam=84, cor=B)
q.add("elipse", p(4, "oito", d=.2), x - 210, y + 255, rx=250, ry=90, cor=R, lw=5, d=.9)
q.car("SOZINHO =\nAJUDA", p(4, "único", d=-.1), x + 240, y + 270, tam=40, rot=6)
q.tag("Darley e Latané, 1968", p(4, "crise", d=.3), x - 100, y + 440, tam=26)
q.som(p(4, "oito", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "único", d=-.5), 1, 1, 1.0, dy=90, d=1.8, e="lin")

# 5 com mais quatro, só 3 em 10
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("com mais 4,\n*só 3 em 10*", t + .05, x, y - 530, tam=82, tema=True)
q.imp("grupo_sala.jpg", t + .5, x - 230, y - 160, 380, rot=-3, tema=True)
q.traco("elos", p(5, "quatro", d=-.3), x + 290, y - 200, 190, lw=3)
q.traco("relogio", p(5, "mesma", d=-.2), x + 290, y + 30, 150, lw=3, cor=R)
q.num("3 em 10", p(5, "três", d=-.3), x - 210, y + 190, tam=84, cor=R)
q.car("A DIFERENÇA:\nA PLATEIA", p(5, "plateia", d=-.3), x - 210, y + 370, tam=38, rot=-5)
q.gif(M_DESDEM, p(5, "plateia", d=-.1), x + 230, y + 300, 260, tema=True)
q.som(p(5, "três", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "plateia", d=-.6), 1, 0, 1.0, dy=90, d=1.8, e="lin")

# 6 responsabilidade se espalha
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("a responsabilidade\n*se espalha*", t + .05, x, y - 530, tam=76, tema=True)
q.foto("telefone_antigo", t + .5, x - 230, y - 160, 360, rot=2, tema=True)
q.traco("nuvem", p(6, "espalha", d=-.3), x + 290, y - 200, 200, lw=3)
q.traco("pessoa", p(6, "alguém", d=-.3), x + 290, y + 40, 160, lw=3, cor=R)
q.car("ALGUÉM JÁ\nLIGOU", p(6, "ligado", d=-.4), x + 230, y + 250, tam=44, rot=6)
q.txt("100 pessoas =\n*0 responsáveis*", p(6, "cada", d=-.1), x - 220, y + 250, tam=40)
q.car("POR QUÊ?", p(6, "Por", d=-.1), x + 230, y + 120, tam=52, rot=5)
q.som(p(6, "Primeiro", d=-.1), E + "impact.wav", .12, dur=.5)
q.som(p(6, "ligado", d=-.2), E + "hit.wav", .12, dur=.5)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "ligado", d=-.6), 2, 0, 1.0, dy=90, d=1.8, e="lin")

# 7 copiar o grupo
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("a gente copia\no *grupo*", t + .05, x, y - 530, tam=84, tema=True)
q.imp("ovelhas.jpg", t + .5, x - 230, y - 160, 380, rot=-2, tema=True)
q.traco("cerebro", p(7, "cérebro", d=-.3), x + 290, y - 200, 200, lw=3, cor=R)
q.traco("engrenagem", p(7, "conclui", d=-.2), x + 290, y + 40, 150, lw=3)
q.gif(M_LADO, p(7, "ninguém", d=-.1), x + 230, y + 300, 260, tema=True)
q.txt("ninguém se mexe\n= *não é grave*", p(7, "grave", d=-.3), x - 220, y + 250, tam=36)
q.som(p(7, "ninguém", d=-.1), E + "hit.wav", .14, dur=.5)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "grave", d=-.5), 2, 1, 1.0, dy=90, d=1.8, e="lin")

# 8 aponte uma pessoa
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("aponte *uma pessoa*", t + .05, x, y - 560, tam=88, tema=True)
q.traco("megafone", t + .5, x - 230, y - 130, 340, lw=4, cor=R, tema=True)
q.traco("bandeira", p(8, "ordem", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.traco("check", p(8, "alvo", d=-.3), x + 290, y + 50, 150, lw=4)
q.car("VOCÊ, DE CAMISA\nAZUL!", p(8, "camisa", d=-.3), x + 200, y + 280, tam=36, rot=-5)
q.txt("dê uma *ordem*\ndireta", p(8, "ordem", d=-.1), x - 220, y + 250, tam=44)
q.som(p(8, "camisa", d=-.1), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "alvo", d=-.6), 2, 2, 1.0, dy=90, d=1.6, e="lin")

# 9 seja o primeiro
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("escolha *alguém*", t + .05, x, y - 560, tam=96, tema=True)
q.imp("mao_levantada.jpg", t + .5, x - 230, y - 160, 380, rot=-3, tema=True)
q.traco("lampada", p(9, "escolha", d=-.3), x + 290, y - 200, 190, lw=3, cor=R)
q.traco("trofeu", p(9, "multidão", d=-.3), x + 290, y + 40, 170, lw=3)
q.gif(M_TOCA, p(9, "multidão", d=-.1), x + 230, y + 300, 260, tema=True)
q.txt("fale com *ele*,\nnão com a multidão", p(9, "fale", d=-.2), x - 220, y + 250, tam=36)
q.som(p(9, "escolha", d=-.1), E + "hit.wav", .12, dur=.5)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "multidão", d=-.5), 3, 2, 1.0, dy=90, d=1.8, e="lin")

# 10 conclusão = revela
tr = p(10, "comece", d=-.5)
q.revela(tr, "e se for *você*?", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))
