# Gerado por fio_video.py (esteira FIO COM RAMOS, DNA do vídeo 85). Rode: python padrao01.py previa <slug>
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
S = {'slug': 'syncthing-sincronizar', 'repo': 'syncthing/syncthing', 'site': 'https://syncthing.net', 'titulo': 'Sincronize sem nuvem', 'nome': 'Syncthing', 'carimbo': 'SEM NUVEM', 'link': 'https://github.com/syncthing/syncthing', 'destaques': 'Syncthing sincronizar sem nuvem 91 mil', 'pronuncia': 'Syncthing=Sink-thing; GitHub=Guít rãb', 'falas': ['Dá para manter seus arquivos iguais em todos os aparelhos, sem nuvem?', 'O Syncthing sincroniza pastas direto entre os seus dispositivos.', 'Você liga os aparelhos, escolhe a pasta, e ela se atualiza criptografada.', 'É código aberto e tem mais de noventa e um mil estrelas no GitHub.', 'Que pasta sua merece ficar só com você? Comenta SYNCTHING que eu te envio o link no direct.'], 't': ['arquivos *sem nuvem*', 'o *Syncthing*', 'como *funciona*', 'código *aberto*', 'e você?'], 'serve': 'pastas iguais em\ntodos os *aparelhos*', 'c1': 'direto, criptografado', 'passos': ['ligar aparelhos', 'escolher pasta', 'sincronizar'], 'chave': 'grátis · sem servidor de terceiros', 'licenca': 'MPL · código aberto', 'pergunta': 'que pasta merece\nficar só *com você*?', 'chave_cta': 'SYNCTHING', 'revela': 'tudo *igual*', 'm': ['111_engracado_gato_andando_em_pe', '154_dor_senhor_sorrindo_montanha_russa', '184_rindo_streamer_prendendo_riso', '113_engracado_gato_na_porta'], 'mt': ['fugindo da nuvem', 'a nuvem lotou', 'sincronizou', 'chegou!'], 'legenda': 'Dá para manter seus arquivos iguais em todos os aparelhos, sem nuvem? O Syncthing sincroniza pastas direto entre os seus dispositivos, de forma criptografada. Grátis, código aberto e mais de 91 mil estrelas no GitHub.\n\nQue pasta sua merece ficar só com você? Comenta SYNCTHING que eu te envio o link no direct.\n\n#syncthing #privacidade #opensource #sincronizacao #tecnologia', 'estrelas': 91546, 'forks': 5660, 'ano': '2013', 'cenas': [{'t': 'arquivos *sem nuvem*', 'tam': 92, 'img': 'p_repo.jpg', 'leg': 'github.com/syncthing/syncthing', 'gif': '111_engracado_gato_andando_em_pe', 'gt': 'fugindo da nuvem', 'A': 'o projeto: *Syncthing*', 'car': 'SEM NUVEM', 'tag': 'GitHub · syncthing/syncthing', 'ancs': {'A': 0.1, 'car': 0.35, 'gif': 0.6}}, {'t': 'o *Syncthing*', 'tam': 104, 'img': 'og.jpg', 'leg': 'cartão do repositório', 'gif': '154_dor_senhor_sorrindo_montanha_russa', 'gt': 'a nuvem lotou', 'B': 'pastas iguais em\ntodos os *aparelhos*', 'C': 'direto, criptografado', 'tag': 'cartão do repositório no GitHub', 'ancs': {'B': 0.25, 'C': 0.6, 'gif': 0.8}}, {'t': 'como *funciona*', 'tam': 96, 'img': 'p_site.jpg', 'leg': 'site oficial · syncthing.net', 'passos': ['ligar aparelhos', 'escolher pasta', 'sincronizar'], 'tag': 'grátis · sem servidor de terceiros', 'ancs': {'P': [0.2, 0.45, 0.7]}}, {'t': 'código *aberto*', 'tam': 96, 'num': {'v': 91546, 'suf': ''}, 'nl': 'estrelas no *GitHub*', 'gif': '184_rindo_streamer_prendendo_riso', 'gt': 'sincronizou', 'B': 'MPL\ncódigo aberto', 'C': '5.660 forks', 'cota': '13 anos de projeto', 'tag': 'GitHub · API · 09/12/2026', 'ancs': {'num': 0.3, 'cota': 0.55, 'B': 0.7, 'C': 0.8, 'gif': 0.88}}, {'t': 'e você?', 'tam': 104, 'gif': '113_engracado_gato_na_porta', 'gt': 'chegou!', 'gw': 330, 'B': 'que pasta merece\nficar só *com você*?', 'car': 'COMENTA SYNCTHING', 'ancs': {'B': 0.3, 'car': 0.62}}]}
GY = 80
q = Quadro(A, continuo=True, ramos=True, fio=9, lento=1.3, gy=GY); p = q.p
q.viagem = 1.35  # transições mais lentas entre imagens (pedido 09/12/2026; sem exagero)
R, E, AZ, VD, CZ = "vermelho", "earshot/", "#1f4fc4", "#2f9a3a", "#33353b"
ENT = lambda x, r: x - 290 if r != 1 else x + 290
SAI = lambda x, r: x + 290 if r != 1 else x - 290
NC = len(S["cenas"])


def T(f, a, d=0):
    """tempo: palavra da fala (str) ou fração 0–1 das palavras da fala"""
    if isinstance(a, str): return p(f, a, d=d)
    ws = q.ws[f]; return round(ws[min(int(a * len(ws)), len(ws) - 1)]["start"] + d, 3) if ws else round(q.ini[f] + a * 3, 3)


for f, c in enumerate(S["cenas"]):
    r, cc = f // 3, f % 3 if (f // 3) % 2 == 0 else 2 - f % 3
    x, y = q.cel(r, cc); t = q.ini[f]; an = c.get("ancs", {}); ex, sx = ENT(x, r), SAI(x, r)
    tam = min(c.get("tam", 96), int(940 / (.55 * max(len(l) for l in c["t"].replace("*", "").split("\n")))))
    if "num" in c:  # número = imagem da cena, CIRCULADO com elipse centrada (num ancora no topo; centro = topo + tam/2)
        n = c["num"]; tn = 118; topo = y - 250; v = n["v"]; s = f"{v:,}".replace(",", ".") if isinstance(v, int) else str(v)
        tt = T(f, an.get("num", .2), -.2)
        q.num(v, tt, ex, topo, pre=n.get("pre", ""), suf=n.get("suf", ""), tam=tn, cor=R, d=.5, hub=True)
        q.add("elipse", tt + .75, ex, topo + tn * .5, rx=len(s) * tn * .26 + 60, ry=tn * .5 + 26, cor="azul", lw=7, d=.4)
        q.som(tt, E + "impact.wav", .13, dur=.6)
        if c.get("nl"): q.txt(c["nl"], tt + .3, ex, topo + tn + 70, tam=44, solto=True)
        if c.get("cota"):  # mede o prazo: cota padrão com texto
            yc = y + 150
            q.add("cota", T(f, an.get("cota", .45)), ex - 215, yc, x2=ex + 215, y2=yc, ext=26)
            q.txt(c["cota"], T(f, an.get("cota", .45), .15), ex, yc + 34, tam=30, solto=True)
    elif c.get("img") and os.path.exists(os.path.join(q.F, c["img"])):
        q.recorte(c["img"], t + .25, ex, y - 170, 400, ret=True, rot=-2 if f % 2 == 0 else 2, **({"leg": c["leg"]} if c.get("leg") else {}))
        if c.get("cota"):
            yc = y + 80; q.add("cota", T(f, an.get("cota", .5)), ex - 190, yc, x2=ex + 190, y2=yc, ext=24); q.txt(c["cota"], T(f, an.get("cota", .5), .15), ex, yc + 30, tam=30, solto=True)
    q.txt(c["t"], (T(f, an.get("num", .2), -.1) if "num" in c else t + .6), x, y - 560, tam=tam)
    if c.get("A"): q.txt(c["A"], T(f, an.get("A", .15)), ex, y + 130, tam=40, solto=True)
    if c.get("gif") and ("num" in c or (c.get("img") and os.path.exists(os.path.join(q.F, c["img"])))):
        q.gif(c["gif"], T(f, an.get("gif", .6)), sx, y - 190, c.get("gw", 260), topo=c.get("gt", ""))
    elif c.get("gif"):  # a cena é só o meme: ele é a imagem principal
        q.gif(c["gif"], t + .25, ex, y - 130, c.get("gw", 330), topo=c.get("gt", ""))
    if c.get("B"):
        mx_ = max(len(l) for l in c["B"].replace("*", "").split(chr(10)))
        q.txt(c["B"], T(f, an.get("B", .3)), sx, y + 110, tam=min(c.get("btam", 60), int(470 / (.56 * mx_))), solto=True)
    if c.get("C"): q.txt(c["C"], T(f, an.get("C", .55)), sx, y + 320, tam=36, solto=True)
    for k, ps in enumerate(c.get("passos", [])):  # passos numerados no lado de saída (ramos finos, 120 px entre eles)
        q.txt(f"{k + 1}. {ps}", T(f, an.get("P", [.2, .45, .7])[k]), sx, y - 160 + k * 150, tam=min(52, int(470 / (.56 * (len(ps) + 3)))), solto=True)
    if c.get("car"):
        cx_ = (ex if "num" not in c else sx) if not c.get("gif") or c.get("img") or c.get("num") else x
        if c["car"].startswith("COMENTA"): q.car(c["car"], T(f, an.get("car", .5)), x, y + 330, tam=(60 if len(c["car"]) < 14 else 46), rot=-6, solto=True)
        else: q.resgate(c["car"], T(f, an.get("car", .5)), cx_, y + 330, tam=max(38, min(70, int(420 / (.85 * len(c["car"]))))), solto=True)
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
