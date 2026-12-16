# Gerado por fio_video.py (esteira FIO COM RAMOS, DNA do vídeo 85). Rode: python padrao01.py previa <slug>
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
S = {'slug': 'tempo-acelera', 'titulo': 'Por que o tempo passa mais rápido', 'trilha': 'synthwave_sun-in-your-eyes.mp3', 'relacionado': 'consciencia-universo', 'destaques': 'tempo ano dez cinquenta rotina memórias novo', 'pronuncia': '', 'falas': ['Por que o ano passa voando depois que a gente cresce?', 'Aos dez anos, um ano é um décimo da vida. Aos cinquenta, é só um cinquenta avos.', 'Além disso, a rotina cria poucas memórias novas, e o cérebro resume o que se repete.', 'Por isso férias numa cidade nova parecem durar uma eternidade.', 'Quer esticar o tempo? Faça algo novo toda semana: o relógio não muda, mas a memória rende.'], 't': ['o ano *voa*', 'uma questão de *proporção*', 'a rotina *comprime*', 'férias *eternas*', 'estique o *tempo*'], 'cenas': [{'t': 'o ano *voa*', 'img': 'i0.jpg', 'leg': 'ampulheta', 'gif': '109_engracado_rosto_esticado', 'gt': 'já é dezembro?', 'A': 'a sensação de *pressa*', 'car': 'CADÊ O ANO?'}, {'t': 'uma questão de *proporção*', 'tam': 84, 'num': {'v': '1/10'}, 'nl': 'da vida aos *10* anos', 'gif': '206_confuso_mulher_fazendo_contas', 'gt': 'fazendo a conta', 'C': 'aos 50: só *1/50*', 'cota': 'o mesmo ano, cada vez menor', 'ancs': {'num': 0.15, 'cota': 0.4, 'C': 0.6, 'gif': 0.85}}, {'t': 'a rotina *comprime*', 'img': 'i2.jpg', 'leg': 'mesmo caminho, todo dia', 'gif': '234_trabalho_fingindo_ocupado', 'gt': 'dia repetido', 'B': 'poucas\nmemórias\n*novas*', 'C': 'o cérebro *resume*'}, {'t': 'férias *eternas*', 'img': 'i3.jpg', 'leg': 'cidade nova', 'gif': '045_danca_mulher_dancando_sala', 'gt': 'dia 1 de viagem', 'A': 'tudo é *novo*', 'car': 'NOVIDADE'}, {'t': 'estique o *tempo*', 'gif': '230_trabalho_boneco_sinal_de_ok', 'gt': 'algo novo hoje', 'gw': 340, 'B': 'faça algo\n*novo*\ntoda semana'}], 'revela': 'mais *novidade*', 'legenda': 'Por que o ano passa voando depois que a gente cresce? Aos 10 anos, um ano é 1/10 da vida; aos 50, é 1/50. E a rotina cria poucas memórias novas, então o cérebro comprime o tempo.\n\nQuer esticar o tempo? Faça algo novo toda semana.\n\n#tempo #cerebro #psicologia #curiosidades #aprendizado', 'fontes': ['Proporção da vida: teoria atribuída a Paul Janet (1877) e citada por William James, Princípios de Psicologia (1890).', 'Novidade e memória: Wittmann, Felt Time (MIT Press, 2016); Olhar Digital e BBC sobre percepção do tempo.'], 'q': {'i0': 'hourglass sand', 'i2': 'commuter train crowd', 'i3': 'street market travel city'}}
GY = 80
q = Quadro(A, continuo=True, ramos=True, fio=9, lento=1.3, gy=GY); p = q.p
q.viagem = 1.35  # transições mais lentas entre imagens (pedido 09/12/2026; sem exagero)
R, E, AZ, VD, CZ = "vermelho", "earshot/", "#1f4fc4", "#2f9a3a", "#33353b"
ENT = lambda x, r: x - 290 if r != 1 else x + 290
SAI = lambda x, r: x + 290 if r != 1 else x - 290
NC = len(S["cenas"])
from PIL import Image
def wi(src, w=400, hmax=290):
    """largura do recorte: foto em pé não passa de hmax de altura (não invade o título)"""
    im = Image.open(os.path.join(q.F, src)); return int(min(w, hmax * im.width / im.height))


def T(f, a, d=0):
    """tempo: palavra da fala (str) ou fração 0–1 das palavras da fala"""
    if isinstance(a, str): return p(f, a, d=d)
    ws = q.ws[f]; return round(ws[min(int(a * len(ws)), len(ws) - 1)]["start"] + d, 3) if ws else round(q.ini[f] + a * 3, 3)


for f, c in enumerate(S["cenas"]):
    r, cc = f // 3, f % 3 if (f // 3) % 2 == 0 else 2 - f % 3
    x, y = q.cel(r, cc); t = q.ini[f]; an = c.get("ancs", {}); ex, sx = ENT(x, r), SAI(x, r)
    tam = min(c.get("tam", 96), int(940 / (.55 * max(len(l) for l in c["t"].replace("*", "").split("\n")))))
    if "num" in c:  # número = imagem da cena, CIRCULADO com elipse centrada (num ancora no topo; centro = topo + tam/2)
        n = c["num"]; tn = 118; topo = y - 250; v = n["v"]; s = (f"{v:,}".replace(",", ".") if not 1000 <= v <= 2100 else str(v)) if isinstance(v, int) else str(v)
        tt = T(f, an.get("num", .2), -.2)
        q.num(v, tt, ex, topo, pre=n.get("pre", ""), suf=n.get("suf", ""), tam=tn, cor=R, d=.5, hub=True, **({"semSep": True} if isinstance(v, int) and 1000 <= v <= 2100 else {}))
        q.add("elipse", tt + .75, ex, topo + tn * .5, rx=len(s) * tn * .26 + 60, ry=tn * .5 + 26, cor="azul", lw=7, d=.4)
        q.som(tt, E + "impact.wav", .13, dur=.6)
        if c.get("nl"): q.txt(c["nl"], tt + .3, ex, topo + tn + 85, tam=min(44, int(440 / (.56 * max(len(l) for l in c["nl"].replace("*", "").split(chr(10)))))), solto=True)
        if c.get("cota"):  # mede o prazo: cota padrão com texto
            yc = y + 150
            q.add("cota", T(f, an.get("cota", .45)), ex - 215, yc, x2=ex + 215, y2=yc, ext=26)
            q.txt(c["cota"], T(f, an.get("cota", .45), .15), ex, yc + 34, tam=30, solto=True)
    elif c.get("img") and os.path.exists(os.path.join(q.F, c["img"])):
        q.recorte(c["img"], t + .25, ex, y - 170, wi(c["img"]), ret=True, rot=-2 if f % 2 == 0 else 2, **({"leg": c["leg"]} if c.get("leg") else {}))
        if c.get("cota"):
            yc = y + 80; q.add("cota", T(f, an.get("cota", .5)), ex - 190, yc, x2=ex + 190, y2=yc, ext=24); q.txt(c["cota"], T(f, an.get("cota", .5), .15), ex, yc + 30, tam=30, solto=True)
    q.txt(c["t"], (T(f, an.get("num", .2), -.1) if "num" in c else t + .6), x, y - 560, tam=tam)
    if c.get("A"):
        sem_img = "num" not in c and not (c.get("img") and os.path.exists(os.path.join(q.F, c["img"])))
        q.txt(c["A"], T(f, an.get("A", .15)), ex, y + (230 if sem_img else 130), tam=min(40, int(440 / (.56 * max(len(l) for l in c["A"].replace("*", "").split(chr(10)))))), solto=True)
    if c.get("gif") and ("num" in c or (c.get("img") and os.path.exists(os.path.join(q.F, c["img"])))):
        q.gif(c["gif"], (t + .3 if isinstance(c.get("num", {}).get("v", 0), str) else T(f, an.get("gif", .6))), sx, y - 190, c.get("gw", 260), topo=c.get("gt", ""))
    elif c.get("gif"):  # a cena é só o meme: ele é a imagem principal
        q.gif(c["gif"], t + .25, ex, y - 110, min(c.get("gw", 330), 270), topo=c.get("gt", ""))
    if c.get("B"):
        mx_ = max(len(l) for l in c["B"].replace("*", "").split(chr(10)))
        q.txt(c["B"], T(f, an.get("B", .3)), sx, y + 110, tam=min(c.get("btam", 60), int(470 / (.56 * mx_))), solto=True)
    if c.get("C"): q.txt(c["C"], T(f, an.get("C", .55)), sx, y + 320 + (70 if c.get("B", "").count(chr(10)) >= 2 else 0), tam=min(36, int(470 / (.56 * max(len(l) for l in c["C"].replace("*", "").split(chr(10)))))), solto=True)
    for k, ps in enumerate(c.get("passos", [])):  # passos numerados no lado de saída (ramos finos, 120 px entre eles)
        q.txt(f"{k + 1}. {ps}", T(f, an.get("P", [.2, .45, .7])[k]), sx, y - 160 + k * 150, tam=min(52, int(470 / (.56 * (len(ps) + 3)))), solto=True)
    if c.get("car"):
        cx_ = (ex if "num" not in c else sx) if not c.get("gif") or c.get("img") or c.get("num") else x
        if c["car"].startswith("COMENTA"): q.car(c["car"], T(f, an.get("car", .5)), x, y + 330, tam=(60 if len(c["car"]) < 14 else 46), rot=-6, solto=True)
        else: q.resgate(c["car"], T(f, an.get("car", .5)), cx_, y + 330, tam=max(30, min(64, int(430 / (1.2 * len(c["car"]))))), solto=True)
    if c.get("tag"): q.tag(c["tag"], T(f, .3), x, y + 470, tam=26)
    if f == 0: q.som(0, E + "boom_grave.wav", .18, dur=.6)
    q.C.append(dict(t=round(t + 2.6, 3), d=2.0, x=x, y=y + GY - 30, z=1.06, r=0))  # aproximação lenta
x0, y0 = q.cel(0, 0)
q.C.append(dict(t=0, d=.01, x=x0, y=y0 + GY, z=1.0, r=0))
q.C.append(dict(t=1.2, d=1.4, x=x0 + 60, y=y0 + 40, z=1.0, r=0))
q.revela(q.ini[NC] + .1, S["revela"], tam=190)  # sem q.ligar: cada ponto liga UMA vez
tr = q.t_rev
for dt, dx, dy, z in ((2.2, -150, -160, .34), (3.8, 160, 170, .335), (5.2, 0, 0, .32)):
    q.C.append(dict(t=tr + dt, d=1.5, x=quadro.W / 2 + dx, y=quadro.H / 2 + 80 + dy, z=z, r=0))
q.som(tr, E + "sting.wav", .15, dur=.8)
q.salvar(cta=p(NC, "segue", d=-.1), duracaoMax=32.0)
