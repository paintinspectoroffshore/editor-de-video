# Padrão 01 com fundo em vídeo (jogo MUNDO). Rode da raiz: python 04-Projetos/29-11-2026_jogo-mundo/montar.py
import os, subprocess, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 8000
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
CL = os.path.join(A, "assets", "clipes")
FIM = sum(c["duracao"] for c in q.r["cenas"])
DUR = {f[:-4]: float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", os.path.join(CL, f)], capture_output=True, text=True).stdout) for f in os.listdir(CL) if f.endswith(".mp4")}
F = []  # fundos


def fundo(t, src, ini=0, escuro=.36): F.append(dict(t=max(0, round(t, 3)), src=src, ini=ini, escuro=escuro))


def clipe(src, t, x, y, w, prop, ini=0, dur=None, **k):
    src = "c_" + src
    fim = min(t + (dur or 99), t + DUR[src] - ini - .1, k.pop("ate_t", FIM))
    q.add("clipe", t, x, y, src=src, w=w, prop=prop, ini=ini, fim=round(fim, 3), **k); q.som(t + .2, "click.wav", .12); q.som(t, "whoosh.wav", .1)


def cel(i):
    r, c = divmod(i, 3)
    return q.cel(r, c if r % 2 == 0 else 2 - c)


def cam(t, i, z=1.0, **k):
    r, c = divmod(i, 3); q.cam(t, r, c if r % 2 == 0 else 2 - c, z, **k)


def fimc(i): return (q.ini + [FIM])[i + 1]


# 0 gancho
x, y = cel(0); t = 0
fundo(0, "voo", 0, .22); fundo(p(0, "posso", d=-.3), "plasma", .5, .3)
q.txt("eu criei um\n*mundo inteiro*", -2, x, y - 560, tam=124, vel=40)
q.tag("sem estúdio", p(0, "estúdio", d=-.15), x - 260, y - 180, tam=62, rot=-3, ima="#d9321f")
q.tag("sem equipe", p(0, "equipe", d=-.15), x + 270, y - 120, tam=62, rot=3, ima="#d9321f")
clipe("desaba", p(0, "posso", d=-.2), x, y + 290, 640, 1.1, ini=1, rot=-2, py=45)
q.car("DESTRUIR TUDO", p(0, "destruir", d=-.1), x + 20, y + 540, tam=96, rot=-5); q.som(p(0, "destruir"), "impacto.mp3", .25)
cam(0, 0, 1.1, rot=-1); cam(.3, 0, 1.0, d=1.6)
# 1 ideia
x, y = cel(1); t = q.ini[1]
fundo(t, "costa", 0)
q.txt("algumas semanas atrás...", t + .05, x, y - 560, tam=72, vel=34)
q.txt("era só *imaginação*", p(1, "imaginação", d=-.5), x, y - 440, tam=104, vel=28)
q.gif("168_inteligente_cientista_pensando", p(1, "jogo", d=-.1), x - 210, y + 20, 400, rot=-3)
q.balao("criar o quê?", p(1, "criar", d=-.1), x + 270, y - 90, tam=66, rabo="20%")
q.balao("como?!", p(1, "fazer", d=-.4), x + 260, y + 150, tam=84, rabo="20%")
q.tag("projeto das horas vagas", p(1, "tempo", d=-.2), x, y + 450, tam=54, rot=-1)
cam(t, 1, rot=.5); cam(p(1, "não"), 1, 1.06, d=1.4, rot=-.5)
# 2 mundo tomando forma
x, y = cel(2); t = q.ini[2]
fundo(t, "aerea", 0); fundo(p(2, "gente", d=-.1), "mergulho", .6)
q.txt("e o *mundo* tomou forma", t + .05, x, y - 560, tam=84, vel=34)
for k, (w, s, l, i, py) in enumerate((("ruas", "rua", "ruas e trânsito", .3, 55), ("gente", "corre", "bairros à beira do rio", .1, 45), ("navio", "navio", "porto e navios", 1, 45), ("avião", "aviao", "aeroporto", 1, 50))):
    clipe(s, p(2, w, d=-.2), x + (-255, 255)[k % 2], y - 170 + (k // 2) * 470, 450, 1.25, ini=i, leg=l, tl=32, py=py, rot=(-1) ** k * 1.5)
q.car("NÃO PAREI MAIS", p(2, "parei", d=-.2), x, y + 545, tam=84, rot=-4)
cam(t, 2, rot=-.5); cam(p(2, "ruas", d=-.3), 2, 1.0, dy=20, rot=.5)
# 3 herói
x, y = cel(3); t = q.ini[3]
fundo(t, "corre", 0, .3); fundo(p(3, "voa", d=-.2), "voo", .8, .25); fundo(p(3, "velocidade", d=-.9), "luz", .4, .2)
q.txt("faltava alguém: o *herói*", t + .05, x, y - 560, tam=76, vel=36)
clipe("armadura", p(3, "herói", d=-.5), x - 190, y - 60, 520, .74, ini=.6, leg="armadura em 5 cores", tl=34, py=70, rot=-2)
for k, (w, s) in enumerate((("corre", "corre"), ("salta", "salta"), ("voa", "voa"))):
    q.tag(s, p(3, w, d=-.12), x + 330, y - 330 + k * 130, tam=68, rot=(-1) ** k * 3, ima="#1f4fc4")
clipe("voo", p(3, "corre", d=.1), x + 290, y + 245, 400, .95, ini=.8, leg="sobrevoa tudo", tl=32, rot=2, py=55)
q.car("VELOCIDADE DA LUZ", p(3, "velocidade", d=-.1), x, y + 530, tam=74, rot=-3)
cam(t, 3, rot=.6); cam(p(3, "voa"), 3, 1.03, rot=-.5)
# 4 poderes
x, y = cel(4); t = q.ini[4]
tf, tp, td = p(4, "bola", d=-.15), p(4, "raio", d=-.2), p(4, "modo", d=-.3)
fundo(t, "fogo", 0, .2); fundo(tp, "plasma", .4, .14); fundo(td, "destruir", 0, .14)
q.txt("*poderes*", t + .05, x, y - 560, tam=130, vel=30)
q.tag("bola de fogo", tf, x - 230, y - 340, tam=62, rot=-3, ima="#d9321f")
clipe("desaba", p(4, "desabar", d=-1.1), x + 190, y + 50, 560, .85, ini=.6, rot=2, ate=tp - .1, dur=4)
q.tag("raio de plasma", tp + .1, x - 200, y - 220, tam=62, rot=2, ima="#1f4fc4")
q.car("DESTRUIR TUDO", p(4, "destruir", d=-.1), x, y + 470, tam=94, rot=-6)
for tt in (tp + .4, td + .6, td + 1.5): q.som(tt, "impacto.mp3", .2)
cam(t, 4, rot=-.5); cam(tp, 4, 1.05, rot=.8); cam(td, 4, 1.0, rot=-.6)
# 5 construir
x, y = cel(5); t = q.ini[5]
fundo(t, "terra", .2, .16)
q.txt("mas ele também *constrói*", t + .05, x, y - 560, tam=76, vel=36)
for k, (w, s) in enumerate((("montanha", "montanha"), ("lago", "lago"), ("floresta", "floresta"))):
    q.tag(s, p(5, w, d=-.12), x + (-330, 0, 320)[k], y - 385, tam=58, rot=(-1) ** k * 2, ima=("#8a5a2b", "#1f4fc4", "#2f9a3a")[k])
clipe("construir", p(5, "cria", d=-.2), x + 120, y + 300, 640, 1.15, ini=1.6, leg="casa, prédio e rua, num gesto", tl=34, rot=-1.5, py=40)
cam(t, 5, rot=.5); cam(p(5, "cria"), 5, 1.0, dy=25, rot=-.5)
# 6 cidade viva
x, y = cel(6); t = q.ini[6]
fundo(t, "noite", .4, .12); fundo(p(6, "destruiu", d=-.2), "explosao", .8, .3)
q.txt("a cidade tem\n*vida própria*", t + .05, x, y - 560, tam=104, vel=36)
q.tag("10 mil moradores", p(6, "moradores", d=-.15), x - 200, y - 180, tam=58, rot=-2, ima="#2f9a3a")
clipe("desaba", p(6, "destruiu", d=-.2), x - 220, y + 190, 440, .85, ini=1.4, rot=-2)
q.txt("reconstruir:", p(6, "reconstruir", d=-.1), x + 270, y + 40, tam=70, vel=34)
q.num(15, p(6, "quinze", d=-.15), x + 270, y + 130, pre="R$ ", suf=" mil", tam=100, cor=R, d=.4); q.som(p(6, "quinze"), "moedas.mp3", .18)
q.txt("do caixa da prefeitura", p(6, "caixa", d=-.1), x + 265, y + 270, tam=40, vel=34)
cam(t, 6, rot=-.5); cam(p(6, "destruiu", d=-.2), 6, 1.0, dy=20, rot=.5)
# 7 dragão
x, y = cel(7); t = q.ini[7]
tg = p(7, "dragão", d=-.5)
fundo(t, "vulcao", .5, .18); fundo(tg, "dragao", .4 if DUR["dragao"] < 12 else 5.4, .12)
q.txt("um *vulcão*...", t + .05, x, y - 560, tam=118, vel=28)
q.car("DRAGÃO", tg + .25, x + 10, y + 380, tam=150, rot=-5); q.som(tg + .2, "impacto-trailer.mp3", .25)
q.tag("herói: 100 de vida", p(7, "cem", d=-.15), x - 220, y + 170, tam=52, rot=-2, ima="#2f9a3a")
q.tag("dragão: 600", p(7, "seiscentos", d=-.15), x + 250, y + 220, tam=58, rot=3, ima="#d9321f")
if 0: q.gif("178", p(7, "seiscentos", d=.1), x + 330, y + 480, 240, rot=4)
cam(t, 7, rot=.5); cam(tg, 7, 1.04, rot=-.8)
# 8 planeta
x, y = cel(8); t = q.ini[8]
te, tm = p(8, "espaço", d=-.6), p(8, "mergulhar", d=-.3)
fundo(t, "espaco", max(0, DUR["espaco"] - (te - t) - .8), .12); fundo(te, "orbita", 1.5, .06); fundo(tm, "mergulho", .5, .12)
q.txt("a ilha ficou pequena", t + .05, x, y - 560, tam=88, vel=36)
q.car("PLANETA INTEIRO", p(8, "planeta", d=-.1), x, y - 330, tam=82, rot=-4)
q.tag("visto do espaço", te + .3, x + 170, y + 300, tam=58, rot=2, ima="#1f4fc4")
q.tag("e mergulho de volta", tm + .2, x - 130, y + 430, tam=58, rot=-2)
q.som(t + .2, "whoosh-cine.mp3", .2); q.som(tm, "whoosh-cine.mp3", .2)
cam(t, 8, rot=-.4); cam(te, 8, 1.05, d=1.4, rot=.5)
# 9 confesso
x, y = cel(9); t = q.ini[9]
fundo(t, "topo", 0, .3)
q.txt("confesso:", t + .05, x, y - 560, tam=110, vel=24)
q.txt("eu *não imaginava*", p(9, "imaginava", d=-.5), x, y - 410, tam=104, vel=30)
q.gif("176_surpresa_maos_na_boca", p(9, "menos", d=-.2), x + 170, y + 330, 420, rot=3, base="meu próprio jogo", tm=40)
cam(t, 9, rot=.5); cam(p(9, "menos"), 9, 1.04, rot=-.5)
# 10 mercado
x, y = cel(10); t = q.ini[10]
fundo(t, "noite", 1, .4); fundo(p(10, "3,7", d=-.3), "corre", .3, .42)
q.txt("o tamanho do *mercado*", t + .05, x, y - 560, tam=88, vel=36)
q.num(214, p(10, "214", d=-.3), x, y - 340, pre="US$ ", suf=" bi", tam=190, cor=R, d=.8); q.som(p(10, "214"), "moedas.mp3", .18)
q.txt("previsão para 2026", p(10, "previstos", d=-.1), x, y - 130, tam=66, vel=34)
q.lin(p(10, "previstos"), [[x - 380, y - 20], [x + 380, y - 20]], lw=6, d=.5, cor="#62d8ff")
q.num(3.7, p(10, "3,7", d=-.1), x, y + 40, suf=" bilhões", casas=1, tam=150, d=.6)
q.txt("de jogadores no mundo", p(10, "jogadores", d=-.2), x, y + 210, tam=70, vel=34)
q.tag("fonte: Newzoo, 2026 (US$ 213,9 bi)", p(10, "2026"), x, y + 545, tam=30)
cam(t, 10, rot=-.5); cam(p(10, "3,7", d=-.3), 10, 1.04, rot=.5)
# 11 custo
x, y = cel(11); t = q.ini[11]
fundo(t, "plasma", 0, .46); fundo(p(11, "um", 2, d=-.2), "destruir", .4, .46)
q.txt("e *entrar* custa caro", t + .05, x, y - 560, tam=92, vel=34)
q.num(200, p(11, "200", d=-.2), x, y - 370, pre="+ US$ ", suf=" mi", tam=140, d=.6)
q.txt("só para desenvolver um jogo grande", p(11, "desenvolvido", d=-.6), x, y - 205, tam=52, vel=40)
q.num(700, p(11, "700", d=-.6), x, y + 170, pre="US$ ", suf=" mi", tam=180, cor=R, d=.8); q.som(p(11, "700"), "moeda-game.mp3", .2)
q.tag("Call of Duty: Black Ops Cold War", p(11, "call", d=-.1), x, y + 80, tam=48, rot=-1, ima="#d9321f")
q.gif("004_reacao_homem_maos_na_cabeca", p(11, "chegou", d=-.1), x, y + 430, 270, rot=3)
q.tag("CMA e documento judicial, via TweakTown · ciclo completo do jogo", p(11, "milhões", 2), x, y + 545, tam=28)
cam(t, 11, rot=.5); cam(p(11, "um", 2, d=-.2), 11, 1.03, rot=-.6)
# 12 stardew
x, y = cel(12); t = q.ini[12]
fundo(t, "terra", 0, .42)
q.txt("dá para *furar* a fila", t + .05, x, y - 560, tam=86, vel=34)
q.txt("Stardew Valley", p(12, "stardew", d=-.2), x, y - 400, tam=104, cor=B, vel=30)
q.num(1, p(12, "uma", d=-.2), x - 250, y - 220, suf=" pessoa", tam=110, d=.2)
q.num(4, p(12, "quatro", d=-.2), x + 260, y - 220, pre="+", suf=" anos", tam=110, d=.2)
q.num(41, p(12, "41", d=-.3), x, y + 10, suf=" milhões", tam=170, cor=R, d=.7); q.som(p(12, "41"), "moeda-game.mp3", .2)
q.txt("de cópias vendidas", p(12, "cópias", d=-.4), x, y + 190, tam=74, vel=34)
q.gif("222_comemoracao_jogador_comemorando", p(12, "cópias"), x, y + 400, 330, rot=-2)
q.tag("Eric Barone · GamesRadar", p(12, "valley"), x, y + 555, tam=30)
cam(t, 12, rot=-.5); cam(p(12, "vendeu", d=-.2), 12, 1.03, rot=.5)
# 13 IA
x, y = cel(13); t = q.ini[13]
fundo(t, "construir", .8, .42); fundo(p(13, "ela", d=-.2), "luz", .2, .34)
q.txt("o caminho *encurtou*", t + .05, x, y - 560, tam=96, vel=34)
q.num(40, p(13, "40%", d=-.2), x - 190, y - 400, suf="%", tam=230, cor=R, d=.6)
q.txt("já usam IA\ngenerativa", p(13, "inteligência", d=-.2), x + 260, y - 370, tam=78, vel=30)
q.tag("52% acham o impacto negativo: segue o debate", p(13, "trabalho", d=-.2), x, y - 80, tam=38, rot=-1, ima="#d9321f")
clipe("terra", p(13, "sonha", d=-.2), x - 210, y + 220, 440, .95, ini=1.8, leg="da ideia...", tl=32, rot=-2, py=45)
clipe("dragao", p(13, "tira", d=-.2), x + 270, y + 220, 440, .95, ini=5, leg="...para a tela", tl=32, rot=2, py=45)
q.tag("GDC, nov/2026, mais de 2.600 profissionais", p(13, "games"), x, y + 560, tam=28)
cam(t, 13, rot=.5); cam(p(13, "ela", d=-.2), 13, 1.0, dy=25, rot=-.5)
# 14 hoje
x, y = cel(14); t = q.ini[14]
fundo(t, "topo", 1.4, .26)
q.txt("cada *folga*,\num pedaço novo", t + .05, x, y - 560, tam=100, vel=34)
clipe("plasma", p(14, "projeto", d=-.2), x - 260, y + 60, 430, .8, ini=.6, rot=-3, leg="brinco", tl=34)
clipe("construir", p(14, "melhoro", d=-.4), x + 250, y + 130, 430, .8, ini=2, rot=3, leg="melhoro", tl=34)
q.txt("era só *imaginação*", p(14, "imaginação", d=-.7), x, y + 490, tam=94, vel=30)
cam(t, 14, rot=-.5); cam(p(14, "sento", d=-.2), 14, 1.04, rot=.5)
# 15 comenta
x, y = cel(15); t = q.ini[15]
fundo(t, "dragao", 7 if DUR["dragao"] > 11 else 1, .2)
q.txt("quer jogar *em casa*?", t + .05, x, y - 560, tam=90, vel=40)
q.txt("comenta", p(15, "comenta", d=-.1), x, y - 400, tam=110, vel=30)
q.car("GAME", p(15, "game", d=-.1), x, y - 120, tam=230, rot=-5); q.som(p(15, "game"), "impacto-trailer.mp3", .22)
q.tag("e eu te mando a prévia", p(15, "mando", d=-.3), x, y + 130, tam=64, rot=1, ima="#d9321f")
cam(t, 15, 1.0, rot=.6); cam(p(15, "game", d=-.1), 15, 1.06, d=.5, rot=-.5)
# 16 CTA
x, y = cel(16); t = q.ini[16]
fundo(t, "aerea", .8, .28)
q.txt("comenta *GAME*", t + .1, x, y - 540, tam=130, vel=30)
q.txt("e recebe a prévia do jogo", t + .9, x, y - 375, tam=68, vel=34)
q.gif("070_robo_comedia_robo_toca_aqui", p(16, "evoluir", d=-.1), x, y - 70, 400, rot=-2)
cam(t, 16, rot=-.5); cam(t + 2.5, 16, 1.04, d=2)

# cada cena some quando a próxima começa (sem vazar da célula vizinha)
for it in q.I:
    k = max(j for j, v in enumerate(q.ini) if it["t"] >= v - .01 or j == 0)
    if k < 16: it["ate"] = min(it.get("ate", 1e9), round(q.ini[k + 1] + .1, 3))
for a, b in zip(F, F[1:] + [dict(t=FIM)]):
    f = b["t"] - a["t"] + .2
    if a["ini"] + f > DUR[a["src"]]: print(f"  fundo curto: {a['src']} em {a['t']:.1f}s precisa {a['ini'] + f:.1f}s, tem {DUR[a['src']]:.1f}s")
q.salvar(fundos=F, cta=round(p(16, "segue", d=-.5), 2), respiroFinal=1.2)
