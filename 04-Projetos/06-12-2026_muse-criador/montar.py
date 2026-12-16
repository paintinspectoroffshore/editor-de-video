# Padrão 01 + FIO DE TEMAS + SETAS DE FLUXO da ref. 87 (pedido 06/12/2026: faltavam seta direcional, cotas, ímãs, carimbo).
# Cada pedido sai do Muse e APONTA para o que ele entrega. Rode da raiz:  python 04-Projetos/06-12-2026_muse-criador/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950  # 3 linhas × 3 colunas (9 células)
q = Quadro(A, continuo=True, temas=True, fio=4, calma=1.0, lento=1.0); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M_ESPIA, M_PAUTA, M_DORME = "144_medo_esponja_na_janela", "231_trabalho_pronto_com_motosserra", "234_trabalho_fingindo_ocupado"


def seta(t, pts, cor=R, lw=7, d=.35, **k):
    """seta de fluxo à caneta (ponta no fim): o olho segue de um fato para o próximo"""
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho: IA que espia seu concorrente → o que funciona
x, y = q.cel(0, 0); t = 0
q.txt("IA que *espia*\nseu concorrente", 0, x, y - 575, tam=90)
q.foto("celular_insta", .35, x - 210, y - 175, 420, rot=-3, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.traco("globo", p(0, "olhar", d=-.2), x + 260, y - 270, 230, lw=5)
q.som(p(0, "olhar"), E + "whoosh.wav", .1, dur=.5)
seta(p(0, "dizer", d=-.3), [[x + 30, y + 70], [x + 150, y + 120], [x + 240, y + 200]])
q.txt("o que está\n*funcionando*", p(0, "funcionando", d=-.3), x + 260, y + 240, tam=60)
q.add("elipse", p(0, "funcionando", d=.15), x + 260, y + 300, rx=250, ry=105, cor=R, lw=7, d=.4)
q.gif(M_ESPIA, p(0, "concorrentes", d=-.3), x - 290, y + 330, 300, base="seu concorrente")
q.cam(0, 0, 0, 1.25, dx=-200, dy=-300, d=.01); q.cam(.35, 0, 0, 1.0, dy=-90, d=.25)
q.car("ESPIÃO", .6, x + 300, y - 80, tam=56, rot=10)
q.cam(.9, 0, 0, 1.16, dx=-170, dy=-160, d=.2); q.cam(1.7, 0, 0, 1.16, dx=200, dy=-200, d=.2)
q.cam(2.5, 0, 0, 1.1, dx=-120, dy=200, d=.2); q.cam(p(0, "dizer", d=-.4), 0, 0, 1.0, dy=90)

# 1 chama Muse, grátis no Brasil; parecido com Claude Code, só que no celular
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("chama *Muse*", t + .05, x, y - 560, tam=104)
q.foto("muse_rio", t + .35, x - 240, y - 190, 420, rot=-2, tema=True)
q.car("GRÁTIS", p(1, "graça", d=-.1), x + 250, y - 390, tam=78, rot=-8)
q.imp("p_meta_br.jpg", p(1, "brasil", d=-.25), x + 265, y - 150, 400, rot=2)
q.add("cartao", p(1, "claude", d=-.25), x + 255, y + 150, w=430, pad=26, tam=34, titulo="Claude Code", ct=B, rot=1,
      linhas=["agente que mexe", "no computador"])
seta(p(1, "celular", d=-.3), [[x + 30, y + 250], [x - 40, y + 290], [x - 95, y + 295]])
q.txt("= só que no\n*celular*", p(1, "celular", d=-.1), x - 290, y + 250, tam=62)
q.tag("Meta Brasil · Olhar Digital, 03/12/2026 · comparação nossa", p(1, "brasil"), x, y + 560, tam=26)
q.som(p(1, "graça", d=-.1), E + "hit.wav", .14, dur=.6)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "parecido", d=-.3), 0, 1, 1.0, dy=80)

# 2 app ou WhatsApp → navegador na nuvem → faz sozinho
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("como ele *trabalha*", t + .05, x, y - 560, tam=94)
q.imp("p_olhar.jpg", t + .35, x - 260, y - 250, 470, rot=-2, tema=True)
q.add("elipse", p(2, "whatsapp", d=-.1), x - 300, y - 150, rx=150, ry=40, cor=R, lw=6, d=.35)
q.tag("app", p(2, "aplicativo", d=-.1), x - 400, y + 60, tam=40)
q.tag("WhatsApp", p(2, "whatsapp", d=-.1), x - 170, y + 60, tam=40)
seta(p(2, "abre", d=-.3), [[x - 200, y + 120], [x - 60, y + 160], [x + 40, y + 60]])
q.foto("muse_nave", p(2, "navegador", d=-.25), x + 280, y - 170, 400, rot=2, tema=True)
q.txt("navegador *na nuvem*", p(2, "nuvem", d=-.2), x + 260, y + 120, tam=48)
seta(p(2, "faz", d=-.25), [[x + 260, y + 200], [x + 260, y + 290]], cor=B, lw=6, d=.25)
q.txt("faz *sozinho*", p(2, "sozinho", d=-.2), x + 260, y + 320, tam=74)
q.tag("Meta Brasil · Canaltech (teste), dez/2026", p(2, "nuvem"), x, y + 560, tam=28)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "navegador", d=-.3), 0, 2, 1.0, dy=80)

# 3+4 quatro pedidos · pedido 1: 5 perfis → Reels → gancho
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("*4* pedidos", t + .05, x, y - 560, tam=110)
q.foto("criador", t + .35, x - 330, y - 300, 290, rot=-3, tema=True)
q.som(t + .05, E + "riser.wav", .12, dur=1.2)
q.add("cartao", p(4, "acha", d=-.3), x + 180, y - 250, w=580, pad=26, tam=34, titulo="pedido 1", ct=R, rot=1,
      linhas=["5 perfis do nicho", "que mais cresceram"])
q.som(p(4, "acha", d=-.3), E + "hit.wav", .12, dur=.5)
for k in range(5):
    xx = x - 420 + k * 210
    q.traco("pessoa", p(4, "perfis", d=-.15) + k * .08, xx, y - 40, 110, lw=4)
    seta(p(4, "reels", d=-.2) + k * .07, [[xx, y + 50], [xx, y + 130]], cor=B, lw=5, d=.2)
    q.add("caixa", p(4, "bombaram", d=-.3) + k * .07, xx - 45, y + 150, w=90, h=140, lw=6, d=.2, cor=R if k == 1 else None)
q.txt("+ o *gancho* de cada Reel", p(4, "gancho", d=-.2), x, y + 360, tam=58)
q.tag("pedido sugerido · confira o que ele achar", p(4, "gancho"), x, y + 560, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(4, "reels", d=-.4), 1, 2, 1.0, dy=90)
q.cam(p(4, "perfis", d=-.1), 1, 2, 1.15, dx=-200, dy=-20, d=.25); q.cam(p(4, "nicho", d=-.1), 1, 2, 1.15, dx=200, dy=-20, d=.25)
q.cam(p(4, "cresceram", d=.1), 1, 2, 1.0, dy=60, d=.25)
q.som(p(4, "perfis"), E + "tick.wav", .12, dur=.3); q.som(p(4, "bombaram"), E + "hit.wav", .12, dur=.5)
q.cam(p(4, "gancho", d=-.3), 1, 2, 1.08, dy=250, d=.9)

# 5 pedido 2: últimos 20 posts → quais trouxeram seguidores → por quê
x, y = q.cel(1, 1); t = q.ini[5]
q.txt("pedido *2*", t + .05, x, y - 560, tam=104)
q.add("cartao", t + .35, x, y - 300, w=700, pad=26, tam=34, titulo="seus últimos 20 posts", ct=R, rot=-1,
      linhas=["quais trouxeram", "mais seguidores? por quê?"], tema=True)
q.som(t + .35, E + "hit.wav", .12, dur=.5)
q.add("cota", p(5, "posts", d=-.2), x - 450, y - 60, x2=x + 160, y2=y - 60, ext=30)
q.txt("20", p(5, "vinte", d=-.1), x - 145, y - 130, tam=52, cor=B)
for k in range(20):
    cx, cy = x - 450 + (k % 5) * 125, y - 20 + (k // 5) * 115
    q.add("caixa", p(5, "posts", d=-.1) + k * .025, cx, cy, w=100, h=100, lw=4, d=.12)
for k in (2, 8, 16):
    cx, cy = x - 450 + (k % 5) * 125, y - 20 + (k // 5) * 115
    q.add("caixa", p(5, "trouxeram", d=-.2), cx - 6, cy - 6, w=112, h=112, lw=8, cor=R, d=.25)
seta(p(5, "seguidores", d=-.35), [[x + 180, y + 60], [x + 250, y + 20], [x + 300, y - 20]])
q.foto("grafico_sobe", p(5, "seguidores", d=-.3), x + 370, y - 130, 240, tema=True)
q.txt("+ *seguidores*", p(5, "seguidores"), x + 340, y + 60, tam=50)
q.balao("e por quê?", p(5, "quê", d=-.3), x + 370, y + 280)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(5, "quais", d=-.3), 1, 1, 1.0, dy=80)

# 6 pedido 3: perguntas que se repetem → PAUTA PRONTA
x, y = q.cel(1, 0); t = q.ini[6]
q.txt("pedido *3*", t + .05, x, y - 560, tam=104)
q.foto("comentarios", t + .35, x + 320, y - 300, 260, rot=4, tema=True)
q.conversa("Comentários", [("ele", "Que app você usa?", p(6, "perguntas")), ("ele", "Funciona no celular?", p(6, "repetem")),
                           ("ele", "Por onde eu começo?", p(6, "comentários"))], p(6, "lista", d=-.2), x - 200, y - 200, 520)
seta(p(6, "pauta", d=-.45), [[x + 90, y - 20], [x + 200, y + 50], [x + 230, y + 130]])
q.car("PAUTA PRONTA", p(6, "pauta", d=-.1), x + 150, y + 210, tam=62, rot=-6)
q.gif(M_PAUTA, p(6, "quem", d=-.3), x - 290, y + 330, 290, base="de quem já te segue")
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(6, "pauta", d=-.5), 1, 0, 1.0, dy=80)

# 7 pedido 4: tudo isso → 5 roteiros
x, y = q.cel(2, 0); t = q.ini[7]
q.txt("pedido *4*", t + .05, x, y - 560, tam=104)
for k, w in enumerate(("perfis", "posts", "comentários")):
    yy = y - 330 + k * 120
    q.tag(w, t + .35 + k * .12, x - 330, yy, tam=42)
    seta(p(7, "tudo", d=-.1) + k * .08, [[x - 250, yy + 10], [x - 130, yy + 10 + (y - 210 - yy) * .5], [x - 40, y - 200]], lw=6, d=.3)
for k in range(5):
    q.add("cartao", p(7, "escreve", d=-.35) + k * .1, x + 40 + k * 90, y - 360 + k * 40, w=280, pad=20, tam=30, titulo=f"roteiro {k + 1}", ct=R, rot=-6 + k * 3,
          linhas=["gancho", "fala", "CTA"] if k == 4 else [], **({"tema": True} if k == 0 else {}))
q.num(5, p(7, "cinco", d=-.15), x - 30, y + 140, tam=210, cor=R, d=.3)
q.add("elipse", p(7, "roteiros", d=.1), x - 30, y + 245, rx=130, ry=140, cor=R, lw=7, d=.35)
q.txt("roteiros\nprontos", p(7, "roteiros", d=-.1), x + 260, y + 170, tam=66)
q.som(p(7, "cinco", d=-.15), E + "impact.wav", .14, dur=.6)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(7, "cinco", d=-.4), 2, 0, 1.0, dy=70)

# 8 repete toda segunda de manhã, sozinho, e avisa
x, y = q.cel(2, 1); t = q.ini[8]
q.txt("toda *segunda*", t + .05, x, y - 560, tam=104)
q.foto("despertador", t + .35, x - 310, y - 260, 280, rot=-6, tema=True)
for k, d in enumerate(("seg", "ter", "qua", "qui", "sex", "sáb", "dom")):
    cx = x - 180 + k * 100
    q.add("caixa", p(8, "toda", d=-.3) + k * .04, cx, y - 380, w=86, h=96, lw=5, d=.15, cor=R if k == 0 else None)
    q.txt(d, p(8, "toda", d=-.2) + k * .04, cx + 43, y - 355, tam=24, cor=R if k == 0 else None)
q.txt("8h", p(8, "manhã", d=-.2), x - 310, y - 60, tam=84, cor=B)
pts = [[x + 190 + 250 * __import__("math").cos(a / 10), y - 120 + 90 * __import__("math").sin(a / 10)] for a in range(-4, 52, 4)]
seta(p(8, "repetir", d=-.2), [[round(a), round(b)] for a, b in pts], lw=6, d=.6)
q.txt("repete\n*sozinho*", p(8, "sozinho", d=-.2), x + 190, y - 175, tam=50)
q.balao("tá pronto! 5 roteiros", p(8, "avisa", d=-.1), x + 200, y + 200)
q.som(p(8, "avisa"), E + "pop.wav", .14, dur=.4)
q.gif(M_DORME, p(8, "novo", d=-.2), x - 290, y + 330, 280, base="você, segunda 8h")
q.tag("Meta · tarefas agendadas · Canaltech (teste)", p(8, "segunda"), x, y + 560, tam=28)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(8, "sozinho", d=-.4), 2, 1, 1.0, dy=80)

# 9 a tarde inteira (13h → 18h) vira começo da semana · você só escolhe
x, y = q.cel(2, 2); t = q.ini[9]
q.txt("a tarde *inteira*", t + .05, x, y - 560, tam=100)
q.foto("cansado", t + .35, x - 300, y - 150, 170, rot=-2, tema=True)
q.traco("relogio", p(9, "tarde", d=-.3), x + 300, y - 330, 190, lw=5)
q.add("cota", p(9, "inteira", d=-.1), x + 140, y - 160, x2=x + 460, y2=y - 160, ext=30)
q.txt("13h → 18h", p(9, "inteira"), x + 300, y - 130, tam=46, cor=B)
q.add("xis", p(9, "chega", d=-.15), x - 300, y - 150, s=130)
seta(p(9, "pronta", d=-.2), [[x - 40, y + 0], [x + 120, y + 40], [x + 230, y + 90]])
q.foto("diretor", p(9, "escolhe", d=-.45), x + 280, y + 260, 300, tema=True)
q.txt("você só\n*escolhe*", p(9, "escolhe", d=-.25), x - 230, y + 260, tam=84)
q.som(p(9, "escolhe", d=-.2), E + "sting.wav", .14, dur=.7)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(9, "pronta", d=-.4), 2, 2, 1.0, dy=80)

q.revela(p(9, "gravar", d=.25), "você só *escolhe*", tam=220)
q.salvar(cta=p(10, "segue", d=-.1))
