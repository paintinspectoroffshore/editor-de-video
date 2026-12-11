# Gera o roteiro.json do estilo Quadro (tempos absolutos do áudio do 25-empresa-relevo).
import json, os
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__))
F = os.path.join(AQUI, "assets", "fotos")
base = json.load(open(os.path.join(AQUI, "..", "29-11-2026_empresa-relevo", "roteiro.json"), encoding="utf8"))
W, H = 3300, 5060
I, S = [], []
X = [590, 1650, 2710]
def cel(r, c): return X[c], 992 + r * 1145
def add(tipo, t, x, y, **k): I.append(dict(tipo=tipo, t=t, x=x, y=y, **k))
def foto(src, t, x, y, w, **k):
    im = Image.open(os.path.join(F, src + ".png")); add("foto", t, x, y, src=src, w=w, prop=round(im.width / im.height, 4), px=im.width, **k)
    if t > 0: S.append(dict(t=t + .22, arq="click.wav", vol=.07))
def imp(src, t, x, y, w, prop, **k):
    add("impresso", t, x, y, src=src, w=w, prop=prop, **k); S.append(dict(t=t + .22, arq="click.wav", vol=.07))
def tag(txt, t, x, y, **k): add("etiqueta", t, x, y, txt=txt, **k); S.append(dict(t=t + .22, arq="tick.wav", vol=.09))
def txt(s, t, x, y, **k): add("texto", t, x, y, txt=s, centro=k.pop("centro", True), **k)
def lin(t, pts, **k): I.append(dict(tipo="linha", t=t, x=pts[0][0], y=pts[0][1], pts=pts, **k))
def car(s, t, x, y, **k): add("carimbo", t, x, y, txt=s, **k); S.append(dict(t=t + .08, arq="carimbo.wav", vol=.22))

# ---- r0c0 · uma única pessoa + exército de agentes
x, y = cel(0, 0)
foto("homem3g", -1, x, y + 60, 250)
txt("seu próximo\nconcorrente", -1.5, x, y - 560, tam=110)
add("cota", 1.2, x + 190, y - 285, x2=x + 190, y2=y + 405, d=.5)
txt("1 pessoa", 1.95, x + 212, y + 10, tam=74, cor="azul", centro=False)
lin(2.2, [[x - 190, y + 412], [x + 150, y + 412]], cor="cinza", lw=5, d=.3)
tag("sócio", 2.95, x - 305, y - 220, risca=3.35, rot=-3, tam=54)
tag("escritório", 3.6, x - 305, y - 40, risca=4.05, rot=2, tam=54)
tag("equipe", 4.5, x - 305, y + 140, risca=4.85, rot=-2, tam=54)
for k, (dx, dy, w, r) in enumerate([(-395, 380, 190, -4), (395, 380, 190, 5), (-215, 470, 150, 3), (230, 475, 150, -5), (395, -190, 170, 4)]):
    foto("robo" if k % 2 else "nao", 5.85 + k * .2, x + dx, y + dy, w, rot=r)
tag("agentes de IA", 6.9, x, y + 505, tam=56, ima="#1f4fc4")

# ---- r0c1 · Altman e a aposta
x, y = cel(0, 1)
foto("altman2", 7.75, x - 120, y - 190, 640, rot=-1)
tag("Sam Altman · OpenAI", 8.9, x - 120, y + 165, tam=56)
txt("2024", 7.5, x + 320, y - 420, tam=120, cor="azul", vel=14)
txt("a aposta", 10.6, x - 120, y + 225, tam=150, cor="vermelho")
lin(11.1, [[x - 400, y + 400], [x + 170, y + 392]], cor="vermelho", lw=9, d=.3)
txt("entre chefes de tecnologia", 11.25, x - 70, y + 425, tam=60, vel=50)
add("desenho", 10.75, x + 330, y + 60, src="ficha", w=230, lw=7, cor="azul", d=.6)
lin(12.2, [[x + 330, y + 400], [x + 440, y + 330], [x + 600, y + 130]], lw=8, seta=True, d=.5)
# ---- r0c2 · US$ 1 bilhão ÷ 1 pessoa
x, y = cel(0, 2)
txt("quando nasce a 1ª empresa de", 12.6, x, y - 550, tam=62)
foto("moeda", 13.3, x - 10, y - 180, 500, rot=-6)
add("numero", 14.05, x, y + 110, valor=1, pre="US$ ", suf=" bilhão", tam=148, d=.35)
lin(14.9, [[x - 400, y + 300], [x + 400, y + 296]], lw=8, d=.3)
foto("homem3g", 15.2, x - 190, y + 440, 92)
txt("1 pessoa só?", 15.3, x - 110, y + 385, tam=96, centro=False)
tag("fonte: Fortune, fev/2024", 15.6, x + 190, y + 545, tam=32, rot=2)

# ---- r1c2 · Amodei crava 2026
x, y = cel(1, 2)
foto("amodei1", 16.6, x - 150, y - 235, 560, rot=1)
tag("chefe da Anthropic", 17.5, x - 150, y + 85, tam=56)
txt("2025", 16.4, x + 340, y - 480, tam=104, cor="azul", vel=14)
lin(18.1, [[x - 430, y + 290], [x + 440, y + 286]], lw=8, seta=True, d=.6)
for k, a in enumerate(("2024", "2025", "2026")):
    xx = x - 340 + k * 320
    lin(18.3 + k * .18, [[xx, y + 262], [xx, y + 318]], lw=6, d=.12)
    if k < 2: txt(a, 18.4 + k * .18, xx, y + 335, tam=80, cor="grafite")
txt("2026", 19.05, x + 300, y + 325, tam=128, cor="azul", vel=16)
add("elipse", 19.7, x + 300, y + 398, rx=185, ry=98, d=.45, lw=10)
car("AGORA", 20.8, x + 255, y - 60, tam=118, rot=-9)
tag("fonte: OfficeChai, mai/2025", 19.4, x - 220, y + 480, tam=32, rot=-2)

# ---- r1c1 · startups de um fundador só (barras na mesma escala)
x, y = cel(1, 1)
txt("startups com\n*1 fundador só*", 22.3, x, y - 555, tam=112)
by = y + 400
lin(23.6, [[x - 440, by], [x + 440, by]], lw=8, d=.4)
E = 14.5
add("caixa", 25.3, x - 300, by - 23.7 * E, w=210, h=23.7 * E, hach="#1f4fc4", cor="grafite", lw=7, d=.6)
add("numero", 25.6, x - 195, by - 23.7 * E - 130, valor=23.7, casas=1, suf="%", tam=112, d=.6)
txt("2019", 26.3, x - 195, by + 20, tam=84)
lin(27.0, [[x - 90, by - 23.7 * E], [x + 420, by - 23.7 * E]], cor="cinza", dash=True, lw=5, d=.4)
add("caixa", 27.3, x + 90, by - 36.3 * E, w=210, h=36.3 * E, hach="#d9321f", cor="grafite", lw=7, d=.6)
add("numero", 27.7, x + 195, by - 36.3 * E - 130, valor=36.3, de=23.7, casas=1, suf="%", tam=112, d=.5)
txt("2025", 28.25, x + 195, by + 20, tam=84)
add("cota", 28.2, x + 370, by - 23.7 * E, x2=x + 370, y2=by - 36.3 * E, d=.35)
tag("fonte: Carta (2025 = 1º sem.)", 28.1, x, by + 160, tam=32)

# ---- r1c0 · Medvi começa com US$ 20 mil
x, y = cel(1, 0)
txt("o caso mais barulhento", 29.3, x, y - 545, tam=74)
foto("frasco", 30.0, x - 225, y - 70, 310, rot=-3)
tag("Medvi", 30.4, x - 225, y + 300, tam=74, ima="#d9321f")
foto("moeda", 31.3, x + 240, y - 250, 150)
txt("começou com", 31.05, x + 250, y - 120, tam=64)
add("numero", 31.5, x + 250, y - 40, valor=20, pre="US$ ", suf=" mil", tam=88, d=.4)
imp("nyt2.jpg", 32.6, x + 255, y + 260, 290, 1.1, rot=3, leg="segundo o NYT", tl=30)
lin(33.3, [[x - 225, y + 380], [x - 225, y + 480], [x - 60, y + 600]], lw=8, seta=True, d=.4)
# ---- r2c0 · US$ 401 milhões
x, y = cel(2, 0)
foto("dolar3", 33.95, x, y - 230, 860, rot=-2)
add("numero", 34.3, x, y + 78, valor=401, pre="US$ ", suf=" milhões", tam=116, d=.9)
add("elipse", 35.9, x, y + 140, rx=450, ry=115, d=.5, lw=9)
add("cota", 35.6, x - 440, y + 310, x2=x + 440, y2=y + 310, d=.7)
txt("vendas no 1º ano completo", 36.2, x, y + 335, tam=70, vel=40)
txt("20 mil → cabe neste ponto", 36.9, x + 60, y + 435, tam=48, cor="cinza", vel=60)
lin(36.8, [[x - 250, y + 462], [x - 248, y + 463]], cor="azul", lw=16, d=.1)

# ---- r2c1 · a equipe
x, y = cel(2, 1)
txt("a equipe?", 37.45, x, y - 500, tam=150)
add("desenho", 37.6, x - 220, y - 120, src="pessoa", w=330, lw=8, d=.5)
add("desenho", 38.25, x + 220, y - 120, src="pessoa", w=330, lw=8, d=.5)
tag("fundador", 38.1, x - 220, y + 190, tam=60)
tag("irmão", 38.75, x + 220, y + 190, tam=60)
txt("= 2", 38.95, x, y + 225, tam=160, cor="azul", vel=14)

# ---- r2c2 · o outro lado
x, y = cel(2, 2)
txt("e o *outro lado*?", 40.3, x, y - 540, tam=116, vel=24)
lin(41.0, [[x - 60, y - 400], [x + 350, y - 406]], cor="vermelho", lw=10, d=.25)
imp("fda.jpg", 40.85, x - 160, y - 130, 560, 1.45, rot=-2, leg="agência de saúde dos EUA (FDA)", tl=30, ima="#d9321f")
car("ALERTA", 43.0, x + 190, y - 190, tam=104, rot=9)
txt("propaganda enganosa", 43.65, x + 10, y + 120, tam=84, vel=36)
add("desenho", 45.2, x - 290, y + 380, src="medico", w=250, lw=6, dash=True, cor="cinza", d=.7)
txt("?", 46.2, x - 115, y + 250, tam=200, cor="vermelho")
txt("médicos que pareciam\nnão existir", 45.75, x + 215, y + 250, tam=48)
tag("empresa culpa afiliados", 47.6, x + 200, y + 440, tam=36, rot=-3)
tag("fonte: Drug Discovery & Dev., abr/2026", 44.6, x + 190, y + 540, tam=26)

# ---- r3c2 · empresas parceiras
x, y = cel(3, 2)
txt("quem faz o resto?", 49.0, x, y - 520, tam=110)
tag("médicos", 49.6, x - 310, y - 90, tam=52); add("desenho", 49.45, x - 310, y - 260, src="medico", w=170, lw=6, d=.5)
tag("receitas", 50.3, x, y - 90, tam=52); foto("frasco", 50.15, x, y - 255, 115)
tag("entregas", 50.95, x + 310, y - 90, tam=52); foto("caixa", 50.8, x + 310, y - 260, 230)
for dx in (-310, 0, 310): lin(51.4, [[x + dx, y - 40], [x + dx * .35, y + 170]], cor="azul", lw=7, seta=True, d=.35)
txt("empresas\n*parceiras*", 51.6, x, y + 190, tam=150, vel=34)

# ---- r3c1 · estamos caminhando?
x, y = cel(3, 1)
txt("estamos caminhando\npra isso?", 53.0, x, y - 555, tam=92, vel=34)
car("SIM", 54.45, x, y - 165, tam=180, rot=-7, cor="azul")
foto("homem3g", 55.15, x - 290, y + 190, 130)
txt("1 dono", 55.3, x - 290, y + 400, tam=92)
txt("≠", 55.95, x, y + 130, tam=200, cor="vermelho")
add("desenho", 56.3, x + 270, y + 190, src="equipe", w=390, lw=6, dash=True, cor="grafite", d=.6)
add("xis", 56.95, x + 270, y + 190, s=150)
txt("zero gente", 56.6, x + 270, y + 400, tam=92)

# ---- r3c0 · a IA multiplica / quem responde é você
x, y = cel(3, 0)
foto("robo", 57.75, x - 270, y - 250, 330, rot=-3)
txt("a IA\n*multiplica*", 58.4, x + 215, y - 490, tam=100)
for k in range(6): foto("nao", 58.85 + k * .1, x + 45 + (k % 3) * 165, y - 110 + (k // 3) * 215, 112, rot=(-1) ** k * 4)
lin(60.0, [[x - 440, y + 225], [x + 440, y + 220]], lw=7, cor="cinza", dash=True, d=.3)
txt("deu erro?", 60.15, x - 215, y + 255, tam=92)
txt("quem responde:", 60.85, x - 240, y + 370, tam=56)
lin(61.1, [[x - 20, y + 403], [x + 75, y + 403]], lw=8, seta=True, d=.3)
txt("*VOCÊ*", 61.5, x + 275, y + 300, tam=140, vel=16)
add("elipse", 61.85, x + 275, y + 382, rx=185, ry=112, d=.35, lw=9)

# ---- camada secundária (só na revelação) e título da parede
sx, sy = cel(2, 1)
add("cartao", 60.5, sx, sy + 490, w=900, pad=24, tam=25, titulo="Fotos", ct="azul", rot=.6, linhas=[
    "Altman/Amodei: TechCrunch · CC BY 2.0",
    "Robô: T. Quine · Figura: J. Furman · Moeda: J. St. John",
    "NYT: R. Orendovici (CC BY 2.0) · FDA: domínio público"])
txt("você tocaria *sozinho*?", 62.25, W / 2, 110, tam=268, vel=26)

# linhas de projeção (desenho técnico)
for t, r, c, dx in ((7.6, 0, 1, -470), (13.0, 0, 2, 450), (16.5, 1, 2, -490), (22.5, 1, 1, -470), (29.6, 1, 0, 0), (41.6, 2, 2, 490), (49.2, 3, 2, 490), (53.2, 3, 1, -490)):
    a, b = cel(r, c); lin(t, [[a + dx, b - (420 if c != 1 or r != 3 else 20)], [a + dx, b + 420]], cor="azul", lw=3, dash=True, d=.8)
# ---- câmera
C = []
def cam(t, r, c, z, d=.85, dx=0, dy=0, rot=0):
    a, b = cel(r, c); C.append(dict(t=t, d=d, x=a + dx, y=b + dy, z=z, r=rot))
cam(0, 0, 0, 1.42, dx=20, dy=-150, rot=-1.6)
cam(.35, 0, 0, 1.06, d=2.2, dx=10, dy=-40)
cam(2.75, 0, 0, 1.3, d=.8, dx=-110, dy=-20, rot=1.2)
cam(5.15, 0, 0, .98, d=1.0)
cam(7.2, 0, 1, 1.05, d=.85, dy=-60, rot=-.8)
cam(10.3, 0, 1, 1.02, d=.8, dy=40, rot=.6)
cam(12.2, 0, 2, 1.0, d=.95)
cam(14.6, 0, 2, 1.06, d=1.0, dy=110, rot=-.8)
cam(16.15, 1, 2, 1.06, d=.85, dx=-20, dy=-90)
cam(18.0, 1, 2, 1.0, d=.9, dy=20, rot=.7)
cam(20.5, 1, 2, 1.04, d=.6, dx=20, dy=20, rot=-1.4)
cam(21.3, 1, 1, .98, d=1.0)
cam(27.0, 1, 1, 1.04, d=1.2, dy=0, rot=.6)
cam(28.9, 1, 0, 1.05, d=.9, dy=-60, rot=-.6)
cam(32.4, 1, 0, 1.0, d=.8, dy=40)
cam(33.55, 2, 0, 1.0, d=.8, dy=-10, rot=.8)
cam(35.7, 2, 0, 1.04, d=1.0, dy=60)
cam(37.15, 2, 1, .98, d=.75, rot=-.6)
cam(39.35, 2, 1, 1.08, d=.8, dx=10, rot=.8)
cam(40.25, 2, 2, 1.06, d=.75, dy=-150, rot=-1.4)
cam(42.4, 2, 2, 1.06, d=.8, dy=-110)
cam(44.9, 2, 2, 1.06, d=.9, dy=120, rot=.8)
cam(48.75, 3, 2, 1.0, d=.8)
cam(52.65, 3, 1, .98, d=.85, dy=-30, rot=-.6)
cam(54.9, 3, 1, 1.02, d=.9, dy=60, rot=.5)
cam(57.35, 3, 0, 1.02, d=.8, dy=-110)
cam(59.9, 3, 0, 1.06, d=.9, dy=110, rot=-.8)
C.append(dict(t=62.1, d=1.9, x=W / 2, y=H / 2 + 80, z=.284, r=0))

out = {k: base[k] for k in ("titulo", "perfil", "duracaoMax", "voz", "pronuncia", "destaques")}
out.update(titulo="Empresa de uma pessoa só? (quadro de briefing)", composicao="Quadro", quadro=dict(w=W, h=H), camera=C, itens=I, sons=S, cta=64.95,
           cenas=[dict(fala=c["fala"], duracao=c["duracao"], blocos=[]) for c in base["cenas"]])
json.dump(out, open(os.path.join(AQUI, "roteiro.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(len(I), "itens")
