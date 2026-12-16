"""Construtor do estilo 104 · PÔSTER SUÍÇO (círculo vermelho + recorte P&B). BIBLIOTECA: 02-Referencias/02-Catalogo/09-Poster-Editorial/104_poster-suico-circulo-vermelho-recorte/BIBLIOTECA/LEIA.md
Linha de produção (mesma voz/fotos do padrão 01; só muda a composição Poster104):
  python 00-Sistema/01-Bin/poster104.py novo <slug>        pasta + ROTEIRO.md + montar.py modelo + avatar
  python 00-Sistema/01-Bin/padrao01.py voz <slug>          voz Well -> tempos de cada palavra
  python 00-Sistema/01-Bin/fotos.py viavel ... / baixar ... ; python -I 00-Sistema/01-Bin/recortar.py _orig assets/fotos nome ...
  python 00-Sistema/01-Bin/poster104.py previa <slug>      montar.py + tsc + mosaico (1 quadro no meio de cada plano)
  python 00-Sistema/01-Bin/poster104.py entrega <slug>     render + checagem + ritmo + Hermes (padrao01) + conferir contra a ref. 104
Uso no montar.py (modelo: 04-Projetos/11-12-2026_buraco-negro-poster/montar.py):
    import sys; sys.path.insert(0, r"<raiz>/00-Sistema/01-Bin"); from poster104 import Poster
    s = Poster(__file__)
    s.plano(0, "abertura", figura="astronauta.png", titulo=["**BURACO", "**NEGRO"])
    s.plano(s.p(1, "ele", d=-.12), "retangulo", entra="empurrao", card="m87.png", gigante="espaço", grade=True)
    s.plano(s.p(2, "se", d=-.08), "planetas", topo="terra.png", base="sol.png", sai="soco")
    ...  receitas: abertura retangulo planetas orbita pedestal circulo hud gigante cta marca assinatura
    s.salvar(fim=24.6)
O TEXTO é automático: as palavras de cada plano viram frases de ~1,3 s (linha fina + linha forte), como na ref.
Regras (LEIA.md §13): vermelho é a única cor; figura P&B; planos 1,3–1,8 s; alterna claro/preto; ≥1 empurrão e ≥1 soco."""
import json, os, re, subprocess, sys, unicodedata
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.normpath(os.path.join(AQUI, "..", ".."))
REF = os.path.join(RAIZ, "02-Referencias", "02-Catalogo", "09-Poster-Editorial", "104_poster-suico-circulo-vermelho-recorte")
CINZA_G, TINTA = "#4A4A4A", "#111111"
ALVO_FRASE = 1.25   # s: a ref troca o texto a cada 1,32 s


def _n(s): return re.sub(r"[^a-z0-9%@]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())


def micro(x, y, *l, tam=17): return dict(tipo="micro", x=x, y=y, linhas=list(l), tam=tam)
def fig(src, x, y, w, **k): return dict(tipo="figura", src=src, x=x, y=y, w=w, **k)
def fonte(txt, y=1800): return dict(tipo="fonte", x=70, y=y, txt=txt)


# ---------- receitas: cada uma devolve (fundo, texto_y, peças) ----------
def r_abertura(figura, titulo=("**BURACO", "**NEGRO"), num="1", **k):
    return "claro", 330, [
        micro(70, 80, k.get("sobre", "arquivo cósmico"), "nº 01", *titulo, "via láctea · 2026"),
        dict(tipo="numero", x=980, y=120, w=56, txt=num), micro(880, 200, k.get("canto", "lado escuro"), tam=15),
        dict(tipo="pontilhado", x=560, y=990, w=840, vel=5), dict(tipo="circulo", x=470, y=880, w=660),
        fig(figura, 560, 1120, k.get("w", 640), entra="baixo", t=0.05, z=1, gira=k.get("gira", 0)),
        dict(tipo="qr", x=905, y=1060, w=110, t=0.2), dict(tipo="barras", x=300, y=1690, w=210, t=0.25),
        dict(tipo="bolinha", x=870, y=1530, w=72, t=0.3), micro(70, 1820, "por well machado · no ar", tam=15)]


def r_retangulo(card=None, gigante="", figura=None, grade=False, menu="bem-vindo      gravidade      luz      tempo      horizonte", **k):
    pc = [dict(tipo="arcos", y=1240), dict(tipo="retangulo", x=560, y=760, w=420, h=560)]
    if card: pc.append(dict(tipo="card", src=card, x=150, y=160, w=230, h=190, filtro="none", entra="nada"))
    pc.append(micro(70, 880, "( relatividade geral )", "( dezembro 2026 )", tam=16))
    if grade: pc.append(dict(tipo="grade", x=540, y=1080, w=820, t=0.08, entra="baixo"))
    if figura: pc.append(fig(figura, 560, 1000, k.get("w", 560), entra="baixo", t=0.05, z=1))
    pc.append(micro(150, 1232, menu, tam=15))
    if gigante: pc.append(dict(tipo="gigante", txt=gigante, x=60, y=1300, tam=470, borrado=7, vel=170, cor=TINTA))
    return "claro", 600, pc


def r_planetas(topo, base, **k):
    return "preto", 860, [fig(topo, 960, 80, 1050, entra="nada", gira=5), fig(base, 200, 1900, 1350, entra="nada", gira=-4),
                          dict(tipo="asterisco", x=60, y=300, w=70)]


def r_orbita(orbita, **k):
    return "claro", 600, [dict(tipo="linhas"), micro(960, 140, "•••", tam=26),
        dict(tipo="disco", x=540, y=1080, w=320), dict(tipo="orbita", x=540, y=1080, w=980, src=orbita, tam=200, vel=200),
        micro(80, 1240, *k.get("nota", ["ÓRBITA / 1 UA", "massa igual = órbita igual"]), tam=15), dict(tipo="pilula", x=150, y=1770, w=90)]


def r_pedestal(silhueta, **k):
    return "claro", 300, [dict(tipo="linhas"), micro(960, 140, "•••", tam=26), dict(tipo="disco", x=540, y=170, w=90),
        dict(tipo="silhueta", src=silhueta, x=540, y=760, w=190, entra="nada"), dict(tipo="pedestal", x=540, y=1460, w=420, h=900),
        micro(80, 1240, *k.get("nota", ["ARQ / HORIZONTE", "de eventos"]), tam=15), micro(800, 1500, "não passe", "deste ponto", tam=15),
        dict(tipo="pilula", x=150, y=1770, w=90)]


def r_circulo(figura, selo=None, extra=None, **k):
    pc = [dict(tipo="linhas")]
    if selo: pc.append(dict(tipo="selo", x=540, y=120, txt=selo))
    pc += [dict(tipo="bolinha", x=250, y=520, w=110), dict(tipo="x", x=900, y=470, w=150)] if k.get("enfeite", True) else []
    pc += [dict(tipo="circulo", x=k.get("cx", 400), y=1140, w=760), micro(860, 980, *k.get("nota", ["VH-01", "ARCH / 04"]), tam=15),
           fig(figura, k.get("x", 580), k.get("y", 1440), k.get("w", 860), entra=k.get("entra_fig", "baixo"), t=0.05,
               estica=k.get("estica"), vel=k.get("vel_estica"))]
    if extra: pc.append(fig(extra, 270, 1560, 400, entra="baixo", t=0.4, z=2))
    return "claro", k.get("ty", 420), pc


def r_hud(figura, hud="DESCUBRA", linhas=("O", "INFINITO"), gigante=None, **k):
    pc = []
    if gigante: rep = " ".join([gigante] * max(1, -(-12 // len(gigante)))); pc.append(dict(tipo="gigante", linhas=[rep, rep], x=-60, y=1180, tam=420, cor=CINZA_G, vel=150))
    pc += [dict(tipo="hud", x=540, y=200, txt=hud, linhas=list(linhas)), dict(tipo="cantos"),
           fig(figura, 540, k.get("y", 1300), k.get("w", 820), entra=k.get("entra_fig", "baixo"), gira=k.get("gira", 0),
               blend=k.get("blend"), filtro=k.get("filtro"))]
    return "preto", 620, [p for p in pc if True]


def r_gigante(palavra, figura=None, **k):
    rep = " ".join([palavra] * max(1, -(-12 // len(palavra))))   # palavra curta ("1915") se repete: a linha nunca acaba no meio do plano
    pc = [dict(tipo="gigante", linhas=[rep, rep], x=-120, y=1100, tam=460, cor=CINZA_G, vel=170),
          micro(880, 110, "próximo  ●", tam=16), dict(tipo="botao", x=985, y=210, w=56)]
    if figura: pc.append(fig(figura, 400, k.get("y", 1520), 1000, entra="esquerda"))
    else: pc.append(dict(tipo="asterisco", x=70, y=300, w=70))
    return "preto", 600, pc


def r_cta(nome=("**WELL", "**MACHADO"), **k):
    return "claro", 500, [micro(70, 80, "perfil", *nome, "@well.free"), dict(tipo="numero", x=980, y=120, w=56, txt="2"),
        dict(tipo="pontilhado", x=540, y=1150, w=860, vel=-5), dict(tipo="circulo", x=540, y=1100, w=700),
        dict(tipo="avatar", x=540, y=1150, w=640, entra="baixo", t=0.05),
        dict(tipo="qr", x=905, y=1560, w=110), dict(tipo="barras", x=260, y=1690, w=210)]


def r_marca(txt="@well.free", selo="TODO DIA ALGO NOVO", **k):
    return "claro", 430, [dict(tipo="linhas"), dict(tipo="selo", x=540, y=120, txt=selo),
        dict(tipo="gigante", linhas=["siga", "siga"], x=-80, y=1420, tam=360, borrado=6, vel=140, cor=TINTA), dict(tipo="pontilhado", x=540, y=1180, w=900, vel=6),
        dict(tipo="circulo", x=540, y=1180, w=760), dict(tipo="marca", x=540, y=1180, txt=txt, tam=104, rot=1, cor="#ffffff"),
        dict(tipo="x", x=880, y=1600, w=120), dict(tipo="bolinha", x=200, y=1650, w=60)]


def r_assinatura(txt="well machado", **k):
    return "preto", None, [dict(tipo="marca", x=540, y=960, txt=txt, tam=66, cor="#ffffff")]


RECEITAS = {k[2:]: v for k, v in globals().items() if k.startswith("r_")}


class Poster:
    def __init__(s, arquivo):
        s.proj = os.path.dirname(os.path.abspath(arquivo))
        s.r = json.load(open(os.path.join(s.proj, "roteiro.json"), encoding="utf8"))
        s.w = json.load(open(os.path.join(s.proj, "audio", "narracao.words.json"), encoding="utf8"))
        s.ini, t = [], 0
        for c in s.r["cenas"]: s.ini.append(t); t += c["duracao"]
        s.total, s.P = t, []

    def p(s, cena, palavra, n=1, d=0):
        """início da n-ésima palavra que começa com `palavra` na cena (0-based) + d."""
        a, b = s.ini[cena] - .05, (s.ini[cena + 1] if cena + 1 < len(s.ini) else s.total) + .05
        ws = [x for x in s.w if a <= x["start"] < b]
        ach = [x for x in ws if _n(x["word"]) == _n(palavra)] or [x for x in ws if _n(x["word"]).startswith(_n(palavra))]   # exata primeiro ("e" ≠ "Einstein")
        if len(ach) < n: raise SystemExit(f"✗ âncora '{palavra}' não está na cena {cena}: {' '.join(x['word'] for x in ws)}")
        return round(ach[n - 1]["start"] + d, 3)

    def plano(s, t, receita, entra="corte", sai=None, cam=None, ty=None, tam=None, fonte_txt=None, pecas_extra=(), fundo=None, **kw):
        if receita not in RECEITAS: raise SystemExit(f"✗ receita '{receita}' não existe: {', '.join(RECEITAS)}")
        fd, y, pc = RECEITAS[receita](**kw)
        pc = list(pc) + list(pecas_extra)
        if fonte_txt: pc.append(fonte(fonte_txt))
        pl = dict(t=round(t, 3), fundo=fundo or fd, entra=entra, pecas=pc, _y=ty if ty is not None else y, _tam=tam)
        if sai: pl["sai"] = sai
        if cam: pl["cam"] = cam
        s.P.append(pl)
        return pl

    FRACAS = {"de", "o", "a", "os", "as", "e", "um", "uma", "na", "no", "em", "que", "se", "do", "da", "por", "pra", "para", "com", "seu", "sua", "meu", "é", "já", "só"}

    def _frases(s, ws):
        """palavras do plano -> frases (1 frase = 1 troca de texto, ~1,3 s como na ref.).
        Corta nas pontuações; frase longa (> 1,9 s ou > 6 palavras) é dividida em partes iguais no tempo,
        sem terminar parte em palavra fraca (de, o, a, e, um…). Cada frase = [n_fina, n_forte]."""
        sent, cur = [], []
        for w in ws:
            cur.append(w)
            if re.search(r"[.,:;?!]$", w["word"]): sent.append(cur); cur = []
        if cur: sent.append(cur)
        for i in range(len(sent) - 2, -1, -1):          # "e," sozinho gruda na frase seguinte
            if len(sent[i]) == 1: sent[i] = sent[i] + sent.pop(i + 1)
        fr = []
        for f in sent:
            dur = f[-1]["start"] + .3 - f[0]["start"]
            k = max(1, -(-len(f) // 6), round(dur / 1.35)) if (dur > 1.9 or len(f) > 6) else 1
            k = min(k, max(1, len(f) // 2))
            i0 = 0
            for j in range(1, k + 1):
                if j == k: fr.append(f[i0:]); break
                c = min(len(f) - 2, max(i0 + 2, i0 + round((len(f) - i0) / (k - j + 1))))
                while c > i0 + 2 and _n(f[c - 1]["word"]) in {_n(x) for x in s.FRACAS}: c -= 1
                fr.append(f[i0:c]); i0 = c
        fr = [f for f in fr if f]
        out = []
        for f in fr:
            n = len(f)
            if n == 1: out.append([0, 1]); continue
            forte = 1 if n <= 3 else 2   # ref.: a linha forte tem 1–2 palavras ("the skills", "films", "you absorb")
            out.append([n - forte, forte])
        return out

    def salvar(s, fim=None):
        P = sorted(s.P, key=lambda p: p["t"])
        fim = fim or s.total
        sons = []
        for i, pl in enumerate(P):
            b = P[i + 1]["t"] if i + 1 < len(P) else fim
            ws = [w for w in s.w if pl["t"] - .06 <= w["start"] < b - .06]
            y, tam = pl.pop("_y"), pl.pop("_tam")
            if ws and y is not None:
                pl["texto"] = dict(y=y, frases=s._frases(ws), **({"tam": tam} if tam else {}))
                longa = max(len(" ".join(w["word"] for w in ws)), 1)
                if not tam and longa > 40: pl["texto"]["tam"] = 100
            if pl.get("entra") == "empurrao": sons.append(dict(t=pl["t"], arq="whoosh.wav", vol=0.35))
            if pl.get("sai") == "soco": sons.append(dict(t=round(b - 0.17, 3), arq="whoosh-cine.mp3", vol=0.3))
            d = b - pl["t"]
            if d > 2.6: print(f"  ⚠️ plano {i + 1} ({pl['t']:.2f}s) dura {d:.1f}s: ritmo suave = 1,6–2,4 s por plano (divida)")
        s.r["composicao"], s.r["planos"], s.r["sons"] = "Poster104", P, sons
        voz = sum(c["duracao"] for c in s.r["cenas"][:-1])
        s.r["cenas"][-1]["duracao"] = round(fim - voz, 3)
        json.dump(s.r, open(os.path.join(s.proj, "roteiro.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)
        claro = sum((P[i + 1]["t"] if i + 1 < len(P) else fim) - p["t"] for i, p in enumerate(P) if p["fundo"] == "claro")
        print(f"{len(P)} planos · {fim:.1f} s · claro {claro / fim:.0%} (ref ≈ 50%) · {sum(len(p.get('texto', {}).get('frases', [])) for p in P)} frases")


# ---------- linha de comando ----------
MODELO = '''"""{slug} · estilo 104 (pôster suíço). Receitas e regras: 00-Sistema/01-Bin/poster104.py"""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "00-Sistema", "01-Bin"))
from poster104 import Poster
s = Poster(__file__); p = s.p
s.plano(0, "abertura", figura="FOTO.png")
# s.plano(s.p(1, "palavra", d=-.12), "retangulo", entra="empurrao", card="FOTO.png", gigante="PALAVRA", grade=True)
# s.plano(s.p(2, "palavra", d=-.08), "planetas", topo="A.png", base="B.png", sai="soco")
s.salvar()
'''


def _sh(args, **k): return subprocess.run(args, env={**os.environ, "PYTHONIOENCODING": "utf-8"}, **k).returncode


def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    cmd, slug = sys.argv[1], sys.argv[2]
    sys.path.insert(0, AQUI); import produzir as pr
    if cmd == "novo":
        _sh([sys.executable, os.path.join(AQUI, "padrao01.py"), "novo", slug])
        d = pr.achar_projeto(slug)
        for f in ("assets/fotos/quadro.jpg", "montar.py"):
            if os.path.exists(d / f): os.remove(d / f)
        (d / "montar.py").write_text(MODELO.format(slug=slug), encoding="utf-8"); print(d)
    elif cmd == "previa":
        d = pr.achar_projeto(slug)
        if _sh([sys.executable, str(d / "montar.py")]): sys.exit(1)
        if _sh("npx tsc --noEmit", cwd=pr.REMOTION, shell=True): sys.exit("tsc com erro")
        r = json.load(open(d / "roteiro.json", encoding="utf8")); P = r["planos"]; fim = sum(c["duracao"] for c in r["cenas"])
        ts = [round((p["t"] + (P[i + 1]["t"] if i + 1 < len(P) else fim)) / 2, 2) for i, p in enumerate(P)]
        _sh([sys.executable, os.path.join(AQUI, "previa_em.py"), slug, *map(str, ts)])
        print(f"mosaico: {d / 'previa' / '_MOSAICO.jpg'}")
    elif cmd == "entrega":
        d = pr.achar_projeto(slug)   # sempre regenera: mudança na biblioteca (não no montar.py) também precisa entrar no render
        if _sh([sys.executable, str(d / "montar.py")]): sys.exit(1)
        _sh([sys.executable, os.path.join(AQUI, "padrao01.py"), "entrega", slug, "--sem-enviar"])
        import glob
        mp4 = sorted(glob.glob(os.path.join(RAIZ, "06-Videos-Prontos", f"*-{slug}.mp4")))
        if not mp4: sys.exit("✗ MP4 não saiu")
        out = subprocess.run([sys.executable, "-I", os.path.join(AQUI, "dissecar.py"), "conferir", mp4[-1], REF], capture_output=True, text=True,
                             encoding="utf-8", errors="replace", env={**os.environ, "PYTHONIOENCODING": "utf-8"}).stdout
        tab = out[out.find("MÉTRICA"):]; print(tab)
        # trava só o que define o estilo (cor, luz, duração das cenas). mov e legenda são informativos:
        # o ritmo SUAVE (11/12/2026) é mais lento que a ref. de propósito, e a "legenda" do dissecar mede a faixa 62–82 %, onde este estilo não tem texto.
        trava = [l for l in tab.splitlines() if "⚠️" in l and l.split()[0] in ("cena_media_s", "luz_media", "sat_media")]
        if trava and "--mesmo-assim" not in sys.argv:
            sys.exit("✗ conferir com ⚠️ em " + ", ".join(l.split()[0] for l in trava) + ": NÃO enviei ao Hermes. Corrija ou use --mesmo-assim.")
        if "--sem-enviar" not in sys.argv: _sh([sys.executable, os.path.join(AQUI, "enviar.py"), "reel", slug])
    else: sys.exit(__doc__)


if __name__ == "__main__": main()
