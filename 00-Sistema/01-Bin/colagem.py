"""Construtor do estilo COLAGEM (ref. 102, BIBLIOTECA em 02-Referencias/02-Catalogo/05-Papel-Colagem/102_papel-vintage-colagem-codigo).
Uso no montar.py do projeto:
    import sys; sys.path.insert(0, r"<raiz>/00-Sistema/01-Bin"); from colagem import Colagem
    c = Colagem(__file__)
    c.plano(c.p(0, "para") - .05, papel=1, z=(1, 1.06))      # novo plano = corte seco
    c.sol(820, 520); c.colina(3, 540, 1700)
    i = c.img("homem.png", t, 540, 1000, 520, mono=True, mov="anda")
    c.caixa(t + .2, 540, 1000, 480, 600, ["homem.andar()", "x {-202→-34}"], seguir=i)
    c.palavra("PARE", t, 540, 300)
    c.salvar()
Fundo estático: cada plano mexe as PEÇAS (mov/vx/vy/vr); câmera só com z=(a,b) suave. Cortes secos.
PAPEL POP (ref. cartaz Vox, 18/12/2026): Colagem(__file__, fundo="cor"); c.plano(t, cor="#E8472B"); c.folha("O MUNDO\\n*MUDOU*", t, 540, 800); c.confete(t). Fundo do quadro branco (ref. 87, padrão 01) em vez do papel: Colagem(__file__, fundo="quadro") (sem colinas; papel=0..3 = 4 recortes do quadro).
Itens: img sol colina folhas caixa etq palavra faixa nota tag barra linha xis gif cta. Sons: c.som(t, "earshot/papel.wav", .12)."""
import json, os, re, shutil, sys, unicodedata

AQUI = os.path.dirname(os.path.abspath(__file__))
MEMES = os.path.join(AQUI, "..", "03-Assets", "05-Memes")


def _n(s): return re.sub(r"[^a-z0-9%]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())


class Colagem:
    def __init__(s, arquivo, fundo="papel"):
        s.proj = os.path.dirname(os.path.abspath(arquivo))
        s.fundo = fundo
        if fundo == "quadro": s._quadro()
        s.r = json.load(open(os.path.join(s.proj, "roteiro.json"), encoding="utf8"))
        s.w = json.load(open(os.path.join(s.proj, "audio", "narracao.words.json"), encoding="utf8"))
        s.ini, t = [], 0
        for c in s.r["cenas"]: s.ini.append(t); t += c["duracao"]
        s.total = t
        s.P, s.S, s.avisos, s.memes = [], [], [], 0

    def _quadro(s):
        """4 recortes 1300x2300 do quadro branco filmado (assets/fotos/quadro.jpg do padrao01.py novo) -> quadro_0..3.jpg"""
        from PIL import Image, ImageOps
        F = os.path.join(s.proj, "assets", "fotos"); src = os.path.join(F, "quadro.jpg")
        if not os.path.exists(src): shutil.copy(os.path.join(AQUI, "..", "03-Assets", "08-Quadro", "quadro.jpg"), src)
        q = Image.open(src).convert("RGB"); W, H = q.size
        for k, (fx, fy, esp) in enumerate([(0, 0, 0), (1, .5, 1), (.5, 1, 0), (0, .3, 1)]):
            o = os.path.join(F, f"quadro_{k}.jpg")
            if os.path.exists(o) and os.path.getmtime(o) >= os.path.getmtime(src): continue
            cw, ch = min(W, round(H * 1300 / 2300)), min(H, round(W * 2300 / 1300))
            im = q.crop((round((W - cw) * fx), round((H - ch) * fy), round((W - cw) * fx) + cw, round((H - ch) * fy) + ch)).resize((1300, 2300))
            (ImageOps.mirror(im) if esp else im).save(o, quality=88)

    # ---------- tempo ----------
    def cena(s, k): return s.ini[k]

    def p(s, cena, palavra, n=1, d=0):
        """início da n-ésima palavra que começa com `palavra` dentro da cena (0-based). d = atraso."""
        a, b = s.ini[cena] - .05, (s.ini[cena + 1] if cena + 1 < len(s.ini) else s.total) + .05
        ws = [x for x in s.w if a <= x["start"] < b]
        ach = [x for x in ws if _n(x["word"]).startswith(_n(palavra))]
        if len(ach) < n:
            raise SystemExit(f"✗ âncora '{palavra}' (n={n}) não está na cena {cena}: {' '.join(x['word'] for x in ws)}")
        return round(ach[n - 1]["start"] + d, 3)

    # ---------- planos e itens ----------
    def plano(s, t, papel=0, z=None, x=None, y=None, r=None, vira=False, cor=None):
        cam = {k: list(v) for k, v in dict(z=z, x=x, y=y, r=r).items() if v is not None}
        s.P.append(dict(t=round(max(0, t), 3), papel=papel, **({"cor": cor} if cor else {}), **({"cam": cam} if cam else {}), **({"vira": True} if vira else {}), itens=[]))
        return s

    def add(s, tipo, t, x, y, **k):
        if not s.P: raise SystemExit("✗ crie um plano antes dos itens")
        pl = s.P[-1]
        if t < pl["t"] - .01: s.avisos.append(f"{tipo} em {t:.2f}s antes do plano {pl['t']:.2f}s")
        pl["itens"].append(dict(tipo=tipo, t=round(t, 3), x=x, y=y, **{a: b for a, b in k.items() if b is not None}))
        return len(pl["itens"]) - 1

    def img(s, src, t, x, y, w, **k):
        if not os.path.exists(os.path.join(s.proj, "assets", "fotos", src)): raise SystemExit(f"✗ assets/fotos/{src} não existe")
        return s.add("img", t, x, y, src=src, w=w, **k)

    def sol(s, x, y, w=560, t=None, **k): return s.add("sol", s.P[-1]["t"] if t is None else t, x, y, w=w, entra=k.pop("entra", "corte"), **k)
    def colina(s, n, x, y, w=1500, t=None, **k):
        if s.fundo == "quadro": return -1  # quadro branco: sem paisagem de papel
        return s.add("colina", s.P[-1]["t"] if t is None else t, x, y, n=n, w=w, entra=k.pop("entra", "corte"), **k)
    def folhas(s, t=None, n=8, seed=1, **k): return s.add("folhas", s.P[-1]["t"] if t is None else t, 540, 760, n=n, seed=seed, **k)

    def caixa(s, t, x, y, w, h, linhas=None, **k):
        """caixa de seleção coral (4 alças) + etiqueta de código. linhas com {a→b} contam. seguir=índice da peça. lado tl|tr|bl|br"""
        return s.add("caixa", t, x, y, w=w, h=h, linhas=linhas, **k)

    def etq(s, t, x, y, linhas, **k): return s.add("etq", t, x, y, linhas=linhas, entra=k.pop("entra", "cresce"), **k)

    def palavra(s, txt, t, x, y, tam=200, som=None, **k):
        if som: s.som(t, som, .12)
        return s.add("palavra", t, x, y, txt=txt, tam=tam, **k)

    def folha(s, txt, t, x, y, w=940, tam=None, **k):
        """PAPEL POP (fundo="cor"): folha rasgada com título gigante condensado; \n separa linhas, *x* = cor de destaque. tam sai sozinho p/ caber em w."""
        ls = txt.replace("*", "").split("\n"); tam = tam or min(300, int(w * .74 / (.47 * max(len(l) for l in ls))))
        return s.add("folha", t, x, y, txt=txt, w=w, tam=tam, entra=k.pop("entra", "pousa"), **k)

    def confete(s, t, n=22, **k):
        return s.add("confete", t, 0, 0, n=n, **k)

    def faixa(s, txt, t, passo=None, y=200, **k):
        return s.add("faixa", t, 540, y, txt=txt, passo=passo, entra=k.pop("entra", "desce"), **k)

    def nota(s, txt, t, x, y, w=620, **k):
        s.som(t + .25, "earshot/maquina_escrever.wav", .08); return s.add("nota", t, x, y, txt=txt, w=w, **k)

    def tag(s, txt, t, x, y, sup=None, sub=None, **k):
        return s.add("tag", t, x, y, txt=txt, sup=sup, sub=sub, entra=k.pop("entra", "desce"), mov=k.pop("mov", "balanca"), **k)

    def barra(s, lab, t, x, y, n=10, **k): return s.add("barra", t, x, y, lab=lab, n=n, entra=k.pop("entra", "cresce"), **k)
    def linha(s, t, pts, **k): return s.add("linha", t, 0, 0, pts=pts, **k)

    def xis(s, t, x, y, w=200):
        s.som(t, "earshot/click.wav", .12); return s.add("xis", t, x, y, w=w)

    def gif(s, nome, t, x, y, w, **k):
        d = json.load(open(os.path.join(MEMES, "indice.json"), encoding="utf8"))
        if nome not in d: raise SystemExit(f"meme '{nome}' não existe: memes.py listar")
        m, D = d[nome], os.path.join(s.proj, "assets", "memes"); os.makedirs(D, exist_ok=True)
        shutil.copy(os.path.join(MEMES, "sprites", nome + ".webp"), D)
        cj = os.path.join(s.proj, "creditos-memes.json"); c = json.load(open(cj, encoding="utf8")) if os.path.exists(cj) else {}
        c[nome] = dict(autor=m["autor"], licenca=m["licenca"], pagina=m["pagina"]); json.dump(c, open(cj, "w", encoding="utf8"), ensure_ascii=False, indent=1)
        s.memes += 1; s.som(t + .1, "earshot/pop.wav", .08)
        return s.add("gif", t, x, y, src=nome, w=w, gw=m["w"], gh=m["h"], n=m["n"], cols=m["cols"], fps=m["fps"], **k)

    def cta(s, t, y=1000):
        s.som(t + 1.1, "earshot/click.wav", .14); return s.add("cta", t, 540, y, entra="pousa")

    def som(s, t, arq, vol=.12): s.S.append(dict(t=round(t, 3), arq=arq, vol=vol))

    # ---------- saída ----------
    def salvar(s, trilha=None, volume=None):
        P = sorted(s.P, key=lambda p: p["t"])
        # ritmo: plano longo sem item novo = tela parada (aviso)
        for i, p in enumerate(P):
            fim = P[i + 1]["t"] if i + 1 < len(P) else s.total
            ts = sorted([p["t"]] + [b["t"] for b in p["itens"]] + [fim])
            gap = max(b - a for a, b in zip(ts, ts[1:]))
            if gap > 2.6: s.avisos.append(f"plano {i} ({p['t']:.1f}s): {gap:.1f}s sem peça nova (ponha caixa/etiqueta/palavra)")
        if not 2 <= s.memes <= 5: s.avisos.append(f"memes: {s.memes} (regra 2–5)")
        # sons: poucos e leves (regra 04/12/2026: 6–12 por vídeo). Prioridade: grandes > impacto > resto; 2,2 s entre sons
        pri = lambda a: 0 if any(k in a["arq"] for k in ("boom", "sting", "riser", "success", "impact")) else 1 if "hit" in a["arq"] else 2
        kept = []
        for a in sorted(s.S, key=lambda a: (pri(a), a["t"])):
            if len(kept) < 12 and all(abs(a["t"] - b["t"]) >= 2.2 for b in kept): kept.append(a)
        if len(kept) < len(s.S): print(f"  sons: {len(s.S)} pedidos → {len(kept)} mantidos")
        s.S = kept
        for a_ in s.S:  # 18/12/2026: som inexistente só estourava no render final (~9 min perdidos); confere antes
            if not os.path.exists(os.path.join(AQUI, "..", "03-Assets", "09-Sfx", a_["arq"])): raise SystemExit(f"✗ som {a_['arq']} não existe em 00-Sistema/03-Assets/09-Sfx (veja earshot/LEIA.md)")
        s.r.update(composicao="Colagem", fundo=s.fundo, planos=P, sons=sorted(s.S, key=lambda x: x["t"]))
        for k in ("quadro", "camera", "itens"): s.r.pop(k, None)
        if trilha: s.r["trilha"] = trilha
        if volume: s.r["volumeTrilha"] = volume
        json.dump(s.r, open(os.path.join(s.proj, "roteiro.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)
        print(f"Colagem: {len(P)} planos (média {s.total / max(1, len(P)):.2f}s), {sum(len(p['itens']) for p in P)} itens, {len(s.S)} sons, {s.memes} memes, {s.total:.1f}s")
        for a in s.avisos: print("  AVISO", a)
