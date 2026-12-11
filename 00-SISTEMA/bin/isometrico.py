"""Construtor do estilo ISOMÉTRICO EDITORIAL (ref. 103, BIBLIOTECA em REFERÊNCIAS/CATALOGO/103_editorial-isometrico-selecao).
Linha de produção (mesma do padrão 01; só muda a composição):
  python 00-SISTEMA/bin/isometrico.py novo <slug>            pasta + ROTEIRO.md + avatar
  python 00-SISTEMA/bin/isometrico.py voz <slug> [--gratis]  voz Well (ElevenLabs) ou edge-tts grátis (--gratis) -> legendas -> tempos
  python 00-SISTEMA/bin/padrao01.py previa <slug>            roda o montar.py + tsc + mosaico
  python 00-SISTEMA/bin/padrao01.py entrega <slug> [--sem-enviar]
  python 00-SISTEMA/bin/isometrico.py duplicar <slug> <slug_novo> [--visual quadro] [--entrega [--sem-enviar]]
      copia o vídeo pronto (mesmo áudio, legendas e montar.py, sem gastar voz) e troca o visual:
      --visual quadro = fundo/legenda do PADRÃO 01, câmera que desliza, nada treme, 3D com contorno.
      --entrega já renderiza e manda ao Hermes (1 comando do pedido ao app).
Uso no montar.py do projeto (modelo: PROJETOS/10-12-2026_psicologia-reversa-ia/montar.py):
    import sys; sys.path.insert(0, r"<raiz>/00-SISTEMA/bin"); from isometrico import Iso
    s = Iso(__file__); p = s.p
    s.plano(0, "escuro", z=(1, 1.06))                       # novo plano; entra="corte" | "chicote" | "desfoque"
    s.foto("pessoa.jpg", .1, 540, 980, 420, silhueta=p(0, "nome"), mov="treme")   # silhueta que treme e vira foto
    s.iso("fabrica", t, 540, 1100, 760, n=6)               # fabrica | predio | servidor | escada | moedas | caixa
    s.num(t, 540, 760, [("2.100+", "pessoas"), ("450+", "engenheiros")])
    s.salvar(selecao=["proibido", "1966"])                 # palavras que ganham a CAIXA AZUL na legenda
Regras do estilo (LEIA.md §13): alterna ESCURO/CREME; 1 peça nova a cada 1,0–2,5 s; câmera quase parada;
legenda no topo é automática (karaokê + caixa azul); fonte de cada dado em `fonte=` (cinza, 20 px, embaixo da peça)."""
import json, os, re, shutil, sys, unicodedata
from pathlib import Path

AQUI = os.path.dirname(os.path.abspath(__file__))
MEMES = os.path.join(AQUI, "..", "assets", "memes")


def _n(s): return re.sub(r"[^a-z0-9%]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())


class Iso:
    def __init__(s, arquivo):
        s.proj = os.path.dirname(os.path.abspath(arquivo))
        s.r = json.load(open(os.path.join(s.proj, "roteiro.json"), encoding="utf8"))
        s.w = json.load(open(os.path.join(s.proj, "audio", "narracao.words.json"), encoding="utf8"))
        s.ini, t = [], 0
        for c in s.r["cenas"]: s.ini.append(t); t += c["duracao"]
        s.total = t
        s.P, s.S, s.avisos, s.memes = [], [], [], 0

    # ---------- tempo ----------
    def cena(s, k): return s.ini[k]

    def duracao_total(s, seg):
        """fecha o vídeo em `seg` segundos esticando a última cena (CTA segura na tela). Idempotente."""
        c = s.r["cenas"][-1]; c["duracao"] = round(seg - s.ini[-1], 3); s.total = seg
        if c["duracao"] < 2: raise SystemExit(f"✗ duracao_total({seg}) deixa a última cena com {c['duracao']}s")

    def p(s, cena, palavra, n=1, d=0):
        """início da n-ésima palavra que começa com `palavra` dentro da cena (0-based). d = atraso."""
        a, b = s.ini[cena] - .05, (s.ini[cena + 1] if cena + 1 < len(s.ini) else s.total) + .05
        ws = [x for x in s.w if a <= x["start"] < b]
        ach = [x for x in ws if _n(x["word"]).startswith(_n(palavra))]
        if len(ach) < n:
            raise SystemExit(f"✗ âncora '{palavra}' (n={n}) não está na cena {cena}: {' '.join(x['word'] for x in ws)}")
        return round(ach[n - 1]["start"] + d, 3)

    # ---------- planos e peças ----------
    def plano(s, t, fundo="escuro", z=None, x=None, y=None, entra="corte", recua=None):
        """recua=0.5: câmera começa 50 % mais perto e recua em 0,6 s (ref. 57,5→58,0 s: portão → fábrica inteira)."""
        if z is None: z = (1.0, 1.04)   # respiro leve: a ref. tem câmera quase parada, mas nunca congelada
        cam = {k: list(v) for k, v in dict(z=z, x=x, y=y).items() if v is not None}
        s.P.append(dict(t=round(max(0, t), 3), fundo=fundo, entra=entra, **({"cam": cam} if cam else {}), **({"recua": recua} if recua else {}), itens=[]))
        if entra == "chicote": s.som(t, "whoosh.wav", .10)
        return s

    def add(s, tipo, t, x, y, **k):
        if not s.P: raise SystemExit("✗ crie um plano antes das peças")
        pl = s.P[-1]
        if t < pl["t"] - .01: s.avisos.append(f"{tipo} em {t:.2f}s antes do plano {pl['t']:.2f}s")
        pl["itens"].append(dict(tipo=tipo, t=round(t, 3), x=x, y=y, **{a: b for a, b in k.items() if b is not None}))
        return len(pl["itens"]) - 1

    def foto(s, src, t, x, y, w, h=None, silhueta=None, fonte=None, **k):
        """foto impressa (borda branca + sombra). silhueta=instante: começa como silhueta genérica e vira a foto."""
        pasta = "stock" if str(src).endswith(".mp4") else "fotos"   # .mp4 = vídeo real na foto impressa (stock.py pegar)
        if src and not os.path.exists(os.path.join(s.proj, "assets", pasta, src)): raise SystemExit(f"✗ assets/{pasta}/{src} não existe")
        if silhueta is not None: k.setdefault("mov", "treme")
        return s.add("foto", t, x, y, src=src, w=w, h=h, vira=silhueta, fonte=fonte, **k)

    def silhueta(s, t, x, y, w, **k): return s.add("foto", t, x, y, src=None, w=w, vira=1e9, mov=k.pop("mov", "treme"), **k)
    def iso(s, forma, t, x, y, w, n=None, cor=None, **k): return s.add("iso", t, x, y, forma=forma, w=w, n=n, cor=cor, **k)
    def num(s, t, x, y, itens, **k):
        s.som(t, "tick.wav", .06)
        return s.add("num", t, x, y, itens=[dict(v=v, lab=l) for v, l in itens], entra=k.pop("entra", "corte"), **k)
    def cit(s, txt, t, x, y, fonte=None, **k): return s.add("cit", t, x, y, txt=txt, fonte=fonte, **k)
    def nome(s, txt, t, x, y, src=None, sub=None, **k): return s.add("nome", t, x, y, txt=txt, src=src, sub=sub, **k)
    def nota(s, t, x, y, cab, txt=None, num=None, rod=None, **k): return s.add("nota", t, x, y, cab=cab, txt=txt, num=num, rod=rod, **k)
    def noticia(s, tit, t, x, y, data=None, marca=None, cab=None, **k): return s.add("noticia", t, x, y, tit=tit, data=data, marca=marca, cab=cab, **k)
    def linha(s, anos, t, x, y, de=0, ate=None, **k): return s.add("linha", t, x, y, anos=anos, de_i=de, ate_i=len(anos) - 1 if ate is None else ate, entra=k.pop("entra", "corte"), **k)
    def rede(s, t, nos, ligas=None, **k): return s.add("rede", t, 0, 0, nos=[dict(x=a, y=b, **({"lab": c} if c else {})) for a, b, *r in nos for c in [r[0] if r else None]], ligas=ligas, **k)
    def grade(s, t, x, y, n=100, cols=10, cheias=None, leg=None, **k): return s.add("grade", t, x, y, n=n, cols=cols, cheias=cheias, leg=leg, entra=k.pop("entra", "corte"), **k)
    def etq(s, txt, t, x, y, guia=None, lado=None, **k): return s.add("etq", t, x, y, txt=txt, guia=guia, lado=lado, **k)
    def caixa(s, t, x, y, w, h): return s.add("caixa", t, x, y, w=w, h=h)
    def marca(s, txt, t, x, y, **k): return s.add("marca", t, x, y, txt=txt, entra=k.pop("entra", "foco"), **k)
    def chat(s, txt, t, x=540, y=1080, src=None, **k): return s.add("chat", t, x, y, txt=txt, src=src, entra=k.pop("entra", "sobe"), **k)

    def gif(s, nome, t, x, y, w, **k):
        d = json.load(open(os.path.join(MEMES, "indice.json"), encoding="utf8"))
        if nome not in d: raise SystemExit(f"meme '{nome}' não existe: memes.py listar")
        m, D = d[nome], os.path.join(s.proj, "assets", "memes"); os.makedirs(D, exist_ok=True)
        shutil.copy(os.path.join(MEMES, "sprites", nome + ".webp"), D)
        cj = os.path.join(s.proj, "creditos-memes.json"); c = json.load(open(cj, encoding="utf8")) if os.path.exists(cj) else {}
        c[nome] = dict(autor=m["autor"], licenca=m["licenca"], pagina=m["pagina"]); json.dump(c, open(cj, "w", encoding="utf8"), ensure_ascii=False, indent=1)
        s.memes += 1
        return s.add("gif", t, x, y, src=nome, w=w, gw=m["w"], gh=m["h"], n=m["n"], cols=m["cols"], fps=m["fps"], **k)

    def cta(s, t, y=1080):
        s.som(t + 1.1, "click.wav", .14); return s.add("cta", t, 540, y, entra="pousa")

    def modelo(s, glb, t, x, y, w, h=None, cor="suave", **k):
        """11/12/2026: modelo 3D pronto (.glb CC0 da biblioteca 00-SISTEMA/assets/modelos3d/<pacote>/<nome>.glb), render de estúdio.
        glb = "quaternius/animals_pack_Horse". cor: "suave" (paleta creme da 103) | "original" | "argila". az/el = ângulo, monta = entrada."""
        import shutil
        org = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "modelos3d", glb + ".glb")
        if not os.path.exists(org): raise SystemExit(f"✗ modelo {glb}.glb não está na biblioteca 00-SISTEMA/assets/modelos3d")
        dst = os.path.join(s.proj, "assets", "modelos3d"); os.makedirs(dst, exist_ok=True)
        nome = os.path.basename(glb) + ".glb"; shutil.copy(org, os.path.join(dst, nome))
        return s.add("iso", t, x, y, modelo=nome, corModelo=cor, w=w, h=h or round(w * .8), **k)

    def fio(s, t, pts, d=1.2, **k):
        """fio que chega e vira seta (ponto preto fixo → ponto vermelho puxa a linha → ponta de seta). pts: 2 (reta), 3 ou 4 (curva).
        Entre planos: ponha no plano NOVO com t = início do plano - .35 e o 1º ponto com x < 0 (fica no plano anterior)."""
        return s.add("fio", t, pts[0][0], pts[0][1], pts=[list(q) for q in pts], d=d, entra="corte", **k)

    def som(s, t, arq, vol=.10): s.S.append(dict(t=round(t, 3), arq=arq, vol=vol))

    # ---------- saída ----------
    def salvar(s, selecao=None, trilha=None, volume=None):
        P = sorted(s.P, key=lambda p: p["t"])
        for i, p in enumerate(P):
            fim = P[i + 1]["t"] if i + 1 < len(P) else s.total
            ts = sorted([p["t"]] + [b["t"] for b in p["itens"]] + [fim])
            gap = max(b - a for a, b in zip(ts, ts[1:]))
            if gap > 3.2: s.avisos.append(f"plano {i} ({p['t']:.1f}s): {gap:.1f}s sem peça nova (ref.: 1 peça a cada 1–2,5 s)")
        fundos = [p["fundo"] for p in P]
        if len(set(fundos)) < 2 and len(P) > 2: s.avisos.append("só um tipo de fundo: alterne escuro/creme (ref.: ~50/50)")
        # sons: poucos (ref. 103 quase não tem SFX: pausas a < -45 dB). Máx. 8, 2 s entre eles
        kept = []
        for a in sorted(s.S, key=lambda a: a["t"]):
            if len(kept) < 8 and all(abs(a["t"] - b["t"]) >= 2.0 for b in kept): kept.append(a)
        s.r.update(composicao="Isometrico", planos=P, sons=kept)
        if selecao: s.r["selecao"] = selecao
        for k in ("quadro", "camera", "itens"): s.r.pop(k, None)
        if trilha is not None: s.r["trilha"] = trilha
        if volume is not None: s.r["volumeTrilha"] = volume
        if not s.r.get("trilha"): s.r.pop("trilha", None)
        import obj3d; obj3d.preparar(s.proj, [b for p in P for b in p["itens"] if b.get("tipo") == "iso"], "forma")   # forma do Blender (cache)
        json.dump(s.r, open(os.path.join(s.proj, "roteiro.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)
        print(f"Isometrico: {len(P)} planos (média {s.total / max(1, len(P)):.2f}s; {fundos.count('escuro')} escuros/{fundos.count('creme')} cremes), "
              f"{sum(len(p['itens']) for p in P)} peças, {len(kept)} sons, {s.memes} memes, {s.total:.1f}s")
        for a in s.avisos: print("  AVISO", a)


# ---------- linha de comando ----------
def _cli():
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 3: sys.exit(__doc__)
    sys.path.insert(0, AQUI)
    import padrao01, produzir
    cmd, slug = sys.argv[1], sys.argv[2]
    produzir.achar_ffmpeg()
    if cmd == "novo":
        padrao01.novo(slug)
        d = produzir.achar_projeto(slug)
        q = d / "assets" / "fotos" / "quadro.jpg"
        if q.exists(): q.unlink()   # o fundo deste estilo é gerado em código (escuro/creme): não usa o quadro filmado
    elif cmd == "voz":
        if "--gratis" in sys.argv:  # teste sem gastar crédito: edge-tts (voz masculina pt-BR), mesmas legendas/tempos
            padrao01.VOZ = dict(motor="edge", nome="pt-BR-AntonioNeural", velocidade="+0%", pausas=.12, respiro=.06, limiarSilencio="-32dB")
        padrao01.voz(slug)
        d = produzir.achar_projeto(slug); r = produzir.ler_roteiro(d)
        r["composicao"] = "Isometrico"; r.pop("trilha", None)   # ref. 103: só voz (pausas a < -45 dB); trilha só se o dono pedir
        produzir.salvar_roteiro(d, r)
    elif cmd == "duplicar":
        import datetime, subprocess
        if len(sys.argv) < 4: sys.exit("uso: isometrico.py duplicar <slug> <slug_novo> [--visual quadro] [--entrega [--sem-enviar]]")
        novo, o = sys.argv[3], produzir.achar_projeto(slug)
        visual = sys.argv[sys.argv.index("--visual") + 1] if "--visual" in sys.argv else None
        d = o.parent / f"{datetime.date.today():%d-%m-%Y}_{novo}"
        if d.exists(): sys.exit(f"✗ {d.name} já existe")
        shutil.copytree(o, d, ignore=shutil.ignore_patterns("previa", "__pycache__")); (d / "previa").mkdir()
        r = produzir.ler_roteiro(d)
        if visual: r["visual"] = visual
        else: r.pop("visual", None)
        produzir.salvar_roteiro(d, r)
        if visual == "quadro":
            shutil.copy(os.path.join(AQUI, "..", "assets", "quadro", "quadro.jpg"), d / "assets" / "fotos" / "quadro.jpg")
        subprocess.run([sys.executable, str(d / "montar.py")], check=True)
        print(f"✓ {d.name}: mesmo áudio e roteiro de {o.name}" + (f", visual {visual}" if visual else ""))
        if "--entrega" in sys.argv:
            subprocess.run([sys.executable, os.path.join(AQUI, "padrao01.py"), "entrega", novo] + (["--sem-enviar"] if "--sem-enviar" in sys.argv else []), check=True)
        else:
            print(f"  próximo: padrao01.py previa {novo}  →  padrao01.py entrega {novo}")
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    _cli()
