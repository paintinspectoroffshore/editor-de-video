"""Esteira de vídeo de REPOSITÓRIO do GitHub no padrão 01 (09/12/2026).
  repo_video.py gerar <lote.json> <slug>   cria a pasta, ROTEIRO.md, LEGENDA.md, link.txt, montar.py e baixa as imagens reais do repositório
  repo_video.py imagens <slug>             só as imagens (print do repo, print do site, cartão social do GitHub)
Depois: padrao01.py voz <slug> → previa → entrega (skill quadro). Elipses e números são CENTRALIZADOS por conta (ver `elip_num`)."""
import sys as _sys, pathlib as _pl; _sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))  # funciona com python -I
import json, re, subprocess, sys, unicodedata, urllib.request
from pathlib import Path
import padrao01 as P
import produzir as pz

RAIZ = Path(__file__).resolve().parents[2]
CTA = P.CTA


def _n(s): return re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())


def estrelas_api(repo):
    d = json.loads(subprocess.run(["gh", "api", f"repos/{repo}"], capture_output=True, text=True, check=True).stdout)
    return d


def imagens(slug):
    d = pz.achar_projeto(slug); S = json.loads((d / "spec.json").read_text(encoding="utf-8"))
    F = d / "assets/fotos"; F.mkdir(parents=True, exist_ok=True); PR = d / "_orig"; PR.mkdir(exist_ok=True)
    plano = [dict(nome="p_repo", url=f"https://github.com/{S['repo']}", largura=1100, altura=900, carrega="domcontentloaded", espera=3500),
             dict(nome="p_site", url=S["site"], largura=1200, altura=800, carrega="domcontentloaded", espera=4500)]
    (d / "_plano.json").write_text(json.dumps(plano), encoding="utf-8")
    subprocess.run(["node", str(RAIZ / "00-SISTEMA/captura/capturar.mjs"), str(d / "_plano.json"), str(PR)], check=False)
    try:  # cartão social oficial do repositório (mostra nome, descrição, estrelas)
        urllib.request.urlretrieve(f"https://opengraph.githubassets.com/1/{S['repo']}", PR / "og.png")
    except Exception as e: print("og falhou:", e)
    from PIL import Image
    for nome, box in (("p_repo", (0, 0, 2200, 1500)), ("p_site", (0, 0, 2400, 1600)), ("og", None)):
        f = PR / f"{nome}.png"
        if not f.exists(): print("FALTA imagem:", nome); continue
        im = Image.open(f).convert("RGB")
        if box: im = im.crop((0, 0, min(box[2], im.width), min(box[3], im.height)))
        im.thumbnail((1400, 1400)); im.save(F / f"{nome}.jpg", quality=88)
    print("imagens ok:", [x.name for x in F.glob("*.jpg")])


def gerar(lote, slug):
    S = next(v for v in json.loads(Path(lote).read_text(encoding="utf-8")) if v["slug"] == slug)
    P.novo(slug); d = pz.achar_projeto(slug)
    api = estrelas_api(S["repo"]); est, forks = api["stargazers_count"], api["forks_count"]; S["estrelas"], S["forks"] = est, forks
    S["ano"] = api["created_at"][:4]; (d / "spec.json").write_text(json.dumps(S, ensure_ascii=False, indent=1), encoding="utf-8")
    falas = S["falas"] + [CTA]
    (d / "ROTEIRO.md").write_text(
        f"titulo: {S['titulo']}\ntrilha: {S.get('trilha', 'synthwave_sun-in-your-eyes.mp3')}\ntempo: 1.3\ntempoFinal: 1.15\nduracaoMax: 60\n"
        f"destaques: {S.get('destaques', '')}\npronuncia: {S.get('pronuncia', '')}\n\n" + "\n".join(f"{i + 1}. {f}" for i, f in enumerate(falas)) +
        f"\n\n## Fontes\n- Estrelas, forks, licença e data: API do GitHub, {S['repo']}, 09/12/2026 ({est:,} estrelas).\n- Site oficial: {S['site']}\n".replace(",", "."), encoding="utf-8")
    (d / "LEGENDA.md").write_text(S["legenda"], encoding="utf-8"); (d / "link.txt").write_text(S["link"], encoding="utf-8")
    (d / "montar.py").write_text(MONTAR.replace("__SPEC__", repr(S)), encoding="utf-8")
    if not (d / "assets/fotos/p_repo.jpg").exists(): imagens(slug)
    # confere âncoras contra as falas
    anc = [(i, w) for i, ws in enumerate(S["a"]) for w in ws] + [(2, w) for w, _, _ in S["f"]]
    for f, w in anc:
        if not any(_n(w) == _n(x) for x in re.findall(r"[\wÀ-ÿ]+", falas[f])): print(f"  ⚠️ âncora '{w}' não está na fala {f}")
    print("ok:", d)


MONTAR = r'''# Gerado por repo_video.py (esteira de repositórios, 09/12/2026). Rode: python padrao01.py previa <slug>
import os, sys, math
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-SISTEMA", "bin"))
import quadro
quadro.H = 3950
from quadro import Quadro
S = __SPEC__
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p  # DNA 01 + fio que chega e vira seta (boas-ideias, 09/12/2026)
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
E = "earshot/"
_k = -1
W = S["a"]  # âncoras por cena


def cena(f, titulo, tam=110, meio=None):
    global _k, x, y, t
    _k += 1; r = _k // 3; c = _k % 3 if r % 2 == 0 else 2 - _k % 3
    x, y = q.cel(r, c); t = q.ini[f]; s = (-1) ** _k
    tam = min(tam, int(940 / (.55 * len(titulo.replace("*", "")))))
    q.txt(titulo, t + .05 if f else -2, x, y - 570, tam=tam, vel=36, tema=True)
    # vídeo 01 (09/12/2026): câmera contínua em cada cena (sem punch-in, sem sobe-desce); a troca de cena é a câmera ponte
    fim = q.ini[f + 1] if f + 1 < len(q.ini) else t + 4
    q.deslize(t, r, c, max(fim - t - (0 if not f else 1.6), 1.2), de=(-60 * s, -110, 1.06 if not f else 1.0), ate=(60 * s, 70, 1.0))


def seta(t, pts, cor=R, lw=7, d=.35): q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True)


def fonte(txt, t): q.txt(txt, t, x, y + 465, tam=28, centro=True, cor="cinza", vel=60)


def elip_num(valor, tam, t, cx, topo, cor=R):
    """número + elipse CENTRADOS no mesmo ponto. O 'numero' ancora (cx, topo) e a altura é ~tam; largura ≈ 0,52·tam por caractere."""
    s = f"{valor:,}".replace(",", ".")
    q.num(valor, t, cx, topo, tam=tam, cor=cor, d=.8)
    rx = len(s) * tam * .26 + 55; ry = tam * .5 + 28
    q.add("elipse", t + 1.0, cx, topo + tam * .5, rx=rx, ry=ry, cor=R if cor != R else "azul", lw=7, d=.4)
    return topo + tam * .5 + ry


# 0 gancho
cena(0, S["t"][0], 100, p(0, W[0][0], d=-.3))
q.imp("p_repo.jpg", .2, x, y - 175, 700, rot=-1)
q.car(S["carimbo"], p(0, W[0][1], d=-.1), x + 220, y + 130, tam=64, rot=-6)
q.tag(S["nome"], p(0, W[0][2], d=-.1), x + 240, y + 300, tam=54, rot=2, ima=AZ)
seta(p(0, W[0][1], d=.2), [[x + 230, y + 195], [x + 235, y + 235]], lw=6, d=.25)
q.gif(S["m"][0], p(0, W[0][3], d=-.2), x - 220, y + 300, 290, rot=-2, topo=S["mt"][0])
q.som(0, E + "boom_grave.wav", .18, dur=.6)
fonte("GitHub · " + S["repo"], p(0, W[0][0], d=.2))

# 1 para que serve
cena(1, S["t"][1], 110, p(1, W[1][1], d=-.3))
q.imp("og.jpg", t + .35, x, y - 190, 640, rot=1)
seta(p(1, W[1][0], d=-.1), [[x, y - 20], [x, y + 40]], lw=7, d=.3)
q.txt(S["serve"], p(1, W[1][0], d=-.1), x, y + 50, tam=62, centro=True)
q.gif(S["m"][1], p(1, W[1][1], d=-.2), x, y + 380, 240, rot=2, topo=S["mt"][1])
q.som(p(1, W[1][0], d=-.1), E + "hit.wav", .12, dur=.5)
fonte("cartão do repositório no GitHub", p(1, W[1][0], d=.3))

# 2 como funciona: 3 passos com seta de fluxo
cena(2, S["t"][2], 110, p(2, W[2][1], d=-.3))
q.imp("p_site.jpg", t + .35, x, y - 250, 560, rot=-1)
for k, (pal, nome, leg) in enumerate(S["f"]):
    xx = x - 360 + k * 360; tt = p(2, pal, d=-.1)
    q.traco(nome, tt, xx, y + 90, 130, lw=4, d=.6, cor=(G, B, R)[k])
    q.txt(leg, tt + .2, xx, y + 190, tam=36, centro=True, vel=50)
    if k: seta(tt - .1, [[xx - 270, y + 90], [xx - 95, y + 90]], cor=B, lw=6, d=.25)
q.tag(S["chave"], p(2, W[2][0], d=-.1), x, y + 380, tam=46, rot=-2, ima=VD)
q.som(p(2, S["f"][0][0], d=-.1), E + "tick.wav", .12, dur=.3)
fonte("site oficial · " + S["site"].split("//")[1].rstrip("/"), p(2, W[2][0], d=.3))

# 3 estrelas (número e elipse centralizados)
cena(3, S["t"][3], 110, p(3, W[3][1], d=-.3))
base = elip_num(S["estrelas"], 170, p(3, W[3][0], d=-.2), x, y - 370)
q.txt("estrelas no *GitHub*", p(3, W[3][0], d=-.1), x, base + 40, tam=54, centro=True)
q.som(p(3, W[3][0], d=-.2), E + "impact.wav", .14, dur=.6)
yy = base + 150
seta(p(3, W[3][1], d=-.4), [[x - 250, base + 80], [x - 250, yy - 25]], lw=6, d=.25)
q.tag(S["licenca"], p(3, W[3][1], d=-.1), x - 250, yy + 30, tam=40, rot=-2, ima=VD)
q.tag(f"{S['forks']:,} forks".replace(",", "."), p(3, W[3][1], d=.3), x - 250, yy + 130, tam=40, rot=2, ima=AZ)
q.tag(f"desde {S['ano']}", p(3, W[3][1], d=.6), x - 250, yy + 230, tam=40, rot=-1, ima=CZ)
q.gif(S["m"][2], p(3, W[3][0], d=.4), x + 250, yy + 180, 320, rot=2, topo=S["mt"][2])
fonte("GitHub · API · 09/12/2026", p(3, W[3][0], d=.3))

# 4 conclusão / pergunta
cena(4, S["t"][4], 100)
q.txt(S["pergunta"], t + .35, x, y - 400, tam=70, centro=True)
q.gif(S["m"][3], p(4, W[4][0], d=-.2), x, y - 10, 380, rot=-1, topo=S["mt"][3])
seta(p(4, W[4][1], d=-.4), [[x, y + 200], [x, y + 290]], lw=7, d=.3)
q.car("COMENTA " + S["chave_cta"], p(4, W[4][1], d=-.1), x, y + 400, tam=(68 if len(S["chave_cta"]) < 9 else 52), rot=-3)
q.som(p(4, W[4][1], d=-.1), E + "sting.wav", .14, dur=.7)

tr = q.ini[5] - .1
q.revela(tr, S["revela"], tam=230)
q.C[-1]["z"] = .32
q.salvar(cta=p(5, "segue", d=-.1), duracaoMax=60.0)
'''

if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["gerar"]: gerar(a[1], a[2])
    elif a[:1] == ["imagens"]: imagens(a[1])
    else: print(__doc__)
