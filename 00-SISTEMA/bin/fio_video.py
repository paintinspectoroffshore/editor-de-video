"""Esteira "FIO COM RAMOS" (DNA do vídeo 85, 09/12/2026): vídeos de até 30 s, repositórios GitHub e temas.
  fio_video.py gerar <lote.json> <slug>   pasta, ROTEIRO.md, LEGENDA.md, link.txt (repo), montar.py e imagens do repositório
  fio_video.py imagens <slug>             só as imagens reais do repositório (print do repo, do site, cartão social)
Regras do dono (09/12/2026): transições mais lentas (q.viagem), cada ponto ligado UMA vez (sem q.ligar extra), linha não passa por cima
de imagem, número circulado e objeto medido com cota; memes/imagens engraçados. Depois: padrao01.py voz → previa → entrega.
Cena (spec["cenas"][i]): t título · tam · img (arquivo .jpg impresso) · leg · gif/gt/gb (meme) · A nota sob a imagem · B texto grande
 · C nota menor · car carimbo · tag fonte · num {v,pre,suf,casas} no lugar da imagem · cota texto (mede a imagem) · ancs {A,B,C,car,gif,num}
 (palavra da fala ou fração 0–1)."""
import json, re, subprocess, sys, unicodedata, urllib.request
from pathlib import Path
import padrao01 as P
import produzir as pz

RAIZ = Path(__file__).resolve().parents[2]
CTA = P.CTA


def _n(s): return re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())


def imagens(slug):
    d = pz.achar_projeto(slug); S = json.loads((d / "spec.json").read_text(encoding="utf-8"))
    F = d / "assets/fotos"; F.mkdir(parents=True, exist_ok=True); PR = d / "_orig"; PR.mkdir(exist_ok=True)
    plano = [dict(nome="p_repo", url=f"https://github.com/{S['repo']}", largura=1100, altura=900, carrega="domcontentloaded", espera=3500),
             dict(nome="p_site", url=S["site"], largura=1200, altura=800, carrega="domcontentloaded", espera=4500)]
    (d / "_plano.json").write_text(json.dumps(plano), encoding="utf-8")
    subprocess.run(["node", str(RAIZ / "00-SISTEMA/captura/capturar.mjs"), str(d / "_plano.json"), str(PR)], check=False)
    try: urllib.request.urlretrieve(f"https://opengraph.githubassets.com/1/{S['repo']}", PR / "og.png")
    except Exception as e: print("og falhou:", e)
    from PIL import Image
    for nome, box in (("p_repo", (2200, 1500)), ("p_site", (2400, 1600)), ("og", None)):
        f = PR / f"{nome}.png"
        if not f.exists(): print("FALTA imagem:", nome); continue
        im = Image.open(f).convert("RGB")
        if box: im = im.crop((0, 0, min(box[0], im.width), min(box[1], im.height)))
        im.thumbnail((1400, 1400)); im.save(F / f"{nome}.jpg", quality=88)
    print("imagens ok:", sorted(x.name for x in F.glob("*.jpg")))


def cenas_repo(S):
    """5 cenas automáticas de um repositório. S: nome, carimbo, serve, passos[3], chave, licenca, pergunta, m[4], mt[4], estrelas, ano"""
    anos = 2026 - int(S["ano"]); k = S["chave_cta"]
    return [
        dict(t=S["t"][0], tam=92, img="p_repo.jpg", leg=f"github.com/{S['repo']}", gif=S["m"][0], gt=S["mt"][0], A=f"o projeto: *{S['nome']}*",
             car=S["carimbo"], tag=f"GitHub · {S['repo']}", ancs=dict(A=.1, car=.35, gif=.6)),
        dict(t=S["t"][1], tam=104, img="og.jpg", leg="cartão do repositório", gif=S["m"][1], gt=S["mt"][1], B=S["serve"], C=S["c1"],
             tag="cartão do repositório no GitHub", ancs=dict(B=.25, C=.6, gif=.8)),
        dict(t=S["t"][2], tam=96, img="p_site.jpg", leg="site oficial · " + S["site"].split("//")[1].rstrip("/"), passos=S["passos"],
             tag=S["chave"], ancs=dict(P=[.2, .45, .7])),
        dict(t=S["t"][3], tam=96, num=dict(v=S["estrelas"], suf=""), nl="estrelas no *GitHub*", gif=S["m"][2], gt=S["mt"][2],
             B=S["licenca"].replace(" · ", chr(10)), C=f"{S['forks']:,} forks".replace(",", "."), cota=f"{anos} anos de projeto",
             tag="GitHub · API · 09/12/2026", ancs=dict(num=.3, cota=.55, B=.7, C=.8, gif=.88)),
        dict(t=S["t"][4], tam=104, gif=S["m"][3], gt=S["mt"][3], gw=330, B=S["pergunta"], car="COMENTA " + k, ancs=dict(B=.3, car=.62)),
    ]


def gerar(lote, slug):
    S = next(v for v in json.loads(Path(lote).read_text(encoding="utf-8")) if v["slug"] == slug)
    P.novo(slug); d = pz.achar_projeto(slug)
    if S.get("repo"):
        api = json.loads(subprocess.run(["gh", "api", f"repos/{S['repo']}"], capture_output=True, text=True, check=True).stdout)
        S["estrelas"], S["forks"], S["ano"] = api["stargazers_count"], api["forks_count"], api["created_at"][:4]
        if "cenas" not in S: S["cenas"] = cenas_repo(S)
    (d / "spec.json").write_text(json.dumps(S, ensure_ascii=False, indent=1), encoding="utf-8")
    falas = S["falas"] + [CTA]
    fontes = S.get("fontes") or [f"Estrelas, forks, licença e data: API do GitHub, {S.get('repo')}, 09/12/2026.", f"Site: {S.get('site', '')}"]
    (d / "ROTEIRO.md").write_text(
        f"titulo: {S['titulo']}\ntrilha: {S.get('trilha', 'synthwave_sun-in-your-eyes.mp3')}\ntempo: 1.36\ntempoFinal: 1.15\nduracaoMax: 32\n"
        f"destaques: {S.get('destaques', '')}\npronuncia: {S.get('pronuncia', '')}\n\n" + "\n".join(f"{i + 1}. {f}" for i, f in enumerate(falas)) +
        "\n\n## Fontes\n" + "\n".join(f"- {x}" for x in fontes) + "\n", encoding="utf-8")
    (d / "LEGENDA.md").write_text(S["legenda"], encoding="utf-8")
    if S.get("link"): (d / "link.txt").write_text(S["link"], encoding="utf-8")
    (d / "montar.py").write_text(MONTAR.replace("__SPEC__", repr(S)), encoding="utf-8")
    if S.get("repo") and not (d / "assets/fotos/p_repo.jpg").exists(): imagens(slug)
    print("ok:", d)


MONTAR = r'''# Gerado por fio_video.py (esteira FIO COM RAMOS, DNA do vídeo 85). Rode: python padrao01.py previa <slug>
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-SISTEMA", "bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
S = __SPEC__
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
        else: q.resgate(c["car"], T(f, an.get("car", .5)), cx_, y + 330 + (110 if ("num" not in c and not (c.get("img") and os.path.exists(os.path.join(q.F, c["img"])))) else 0), tam=max(30, min(64, int(430 / (1.2 * len(c["car"]))))), solto=True)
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
'''

if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["gerar"]: gerar(a[1], a[2])
    elif a[:1] == ["imagens"]: imagens(a[1])
    else: print(__doc__)
