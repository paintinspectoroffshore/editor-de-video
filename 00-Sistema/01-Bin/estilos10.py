"""Estilos 105–114 (um motor Remotion, dez direções de arte). Guia: 02-Referencias/04-Colecoes/04-Estilos10/LEIA.md
  python 00-Sistema/01-Bin/estilos10.py novo <slug> <id>     pasta + ROTEIRO.md + montar.py modelo (id 105..114)
  python 00-Sistema/01-Bin/padrao01.py voz <slug>            voz Well (mesma linha do padrão 01)
  python 00-Sistema/01-Bin/estilos10.py previa <slug>        montar.py + tsc + mosaico (1 quadro no meio de cada fala)
  python 00-Sistema/01-Bin/estilos10.py entrega <slug>       render + checagem + ritmo + Hermes (padrao01 entrega)
  python 00-Sistema/01-Bin/estilos10.py demo <id|todos> [--video]   demo de validação com a voz do vídeo "buraco negro" (sem gastar ElevenLabs)
Uso no montar.py:
    import sys; sys.path.insert(0, r"<raiz>/00-Sistema/01-Bin"); from estilos10 import E10
    s = E10(__file__, "108", tema="Buraco negro")
    s.fala(1, "titulo", foto="m87.png", destaque=["suga", "nada"])
    s.fala(3, "compara", a="Sol", b="mesma órbita", rotulo="Se o Sol…", rotulo2="a Terra…", foto="sol.png", fotoB="terra.png")
    s.fala(6, "numero", num="1915", num2="2019", rotulo="teoria", rotulo2="1ª foto", fonte="EHT/ESO")
    s.salvar()
Tipos: titulo · frase · compara · numero · pergunta · cta. Fala sem s.fala() vira "frase" (a última vira "cta")."""
import json, os, re, subprocess, sys, shutil
from pathlib import Path
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
REMOTION = RAIZ / "01-Ferramentas" / "27-Remotion"
GUIA = RAIZ / "02-Referencias" / "04-Colecoes" / "04-Estilos10"
IDS = {"105": "Tipografia cinética", "106": "Blueprint técnico", "107": "Terminal CRT", "108": "Jornal impresso", "109": "Neo-brutalismo",
       "110": "Interface SaaS (vidro)", "111": "Infográfico de dados", "112": "Risografia", "113": "Mapa de metrô", "114": "Conversa de chat"}
DEMO = "11-12-2026_buraco-negro-poster"


def falas_de(d: Path, spec: dict, fim: float | None = None):
    """roteiro.json (cenas com fala e duração, saída do padrao01 voz) + palavras com tempo -> falas do motor."""
    r = json.loads((d / "roteiro.json").read_text(encoding="utf-8"))
    pal = json.loads((d / "audio" / "narracao.words.json").read_text(encoding="utf-8"))
    cenas = r["cenas"]; out = []; t = 0.0
    for i, c in enumerate(cenas):
        t1 = t + c["duracao"]
        ws = [w for w in pal if t - 0.05 <= w["start"] < t1 - 0.05]
        tipo_pad = "cta" if i == len(cenas) - 1 else ("titulo" if i == 0 else "frase")
        f = {"i": i, "t0": round(t, 3), "t1": round(t1, 3), "texto": c.get("fala", ""), "palavras": ws, "tipo": tipo_pad}
        f.update(spec.get(i + 1, {}))
        out.append(f); t = t1
    return r, out, round(fim or t, 3)


class E10:
    def __init__(s, arquivo, estilo, **extra):
        assert str(estilo) in IDS, f"estilo {estilo} não existe ({', '.join(IDS)})"
        s.d = Path(arquivo).resolve().parent; s.estilo = str(estilo); s.extra = extra; s.spec = {}

    def fala(s, n, tipo, **campos):
        assert tipo in ("titulo", "frase", "compara", "numero", "pergunta", "cta"), tipo
        for k in ("foto", "fotoB"):
            if campos.get(k) and not (s.d / "assets" / "fotos" / campos[k]).exists(): print(f"  ⚠️ fala {n}: {campos[k]} não está em assets/fotos")
        s.spec[n] = {"tipo": tipo, **campos}

    def salvar(s, fim=None):
        r, falas, dur = falas_de(s.d, s.spec, fim)
        r.update({"composicao": "Estilos10", "estilo": s.estilo, "falas": falas, "duracao": dur, **s.extra})
        (s.d / "roteiro.json").write_text(json.dumps(r, ensure_ascii=False, indent=1), encoding="utf-8")
        tipos = " ".join(f"{f['i'] + 1}:{f['tipo']}" for f in falas)
        print(f"  estilo {s.estilo} · {IDS[s.estilo]} · {len(falas)} falas · {dur:.1f} s · {tipos}")


MODELO = '''import sys; sys.path.insert(0, r"{bin}"); from estilos10 import E10
# estilo {id} · {nome}. Tipos: titulo frase compara numero pergunta cta. Campos: foto fotoB destaque a b num num2 rotulo rotulo2 fonte reacao
s = E10(__file__, "{id}", tema="TEMA CURTO")
s.fala(1, "titulo", destaque=["palavra"])
s.salvar()
'''

# demo: o mesmo roteiro (voz real do vídeo "buraco negro", 23,6 s) nos 10 estilos
DEMO_SPEC = {
    1: dict(tipo="titulo", foto="m87.png", destaque=["suga", "nada."], rotulo="sugar?", reacao="Como assim?? 😳"),
    2: dict(tipo="frase", foto="astronauta.png", destaque=["dobra", "espaço."], rotulo="dobra"),
    3: dict(tipo="compara", a="Sol", b="mesma órbita", rotulo="Se o Sol virasse", rotulo2="a Terra seguiria", foto="sol.png", fotoB="terra.png", destaque=["mesma", "órbita."], fonte="NASA"),
    4: dict(tipo="frase", foto="espaguete.png", destaque=["espaguete."], rotulo="espaguete", fonte="NASA · forças de maré", reacao="KKKKK espaguete 🍝"),
    5: dict(tipo="frase", foto="relogio.png", destaque=["tempo", "para."], rotulo="o tempo"),
    6: dict(tipo="numero", num="1915", num2="2019", rotulo="teoria de Einstein", rotulo2="1ª foto (M87*)", foto="einstein.png", destaque=["1915,", "2019."], fonte="Einstein 1915 · EHT/ESO 2019"),
    7: dict(tipo="pergunta", destaque=["coragem"], rotulo="e você?"),
}


def _sh(args, **k): return subprocess.run(args, env={**os.environ, "PYTHONIOENCODING": "utf-8"}, **k).returncode


def demo(ids, video=False):
    sys.path.insert(0, str(AQUI)); import produzir as pr
    d = pr.achar_projeto(DEMO)
    base, falas, dur = falas_de(d, DEMO_SPEC)
    (GUIA / "demos").mkdir(parents=True, exist_ok=True)
    # pasta própria em public/ (a do projeto "buraco negro" é limpa por outras sessões no meio do render)
    pub = REMOTION / "public" / "_demo10"
    shutil.rmtree(pub, ignore_errors=True); (pub / "assets").mkdir(parents=True)
    shutil.copytree(d / "assets", pub / "assets", dirs_exist_ok=True)
    shutil.copy(d / "audio" / "narracao.wav", pub / "narracao.wav")
    for i in ids:
        props = {"estilo": i, "base": "_demo10", "duracao": dur, "falas": falas, "tema": "Buraco negro", "narracao": "_demo10/narracao.wav"}
        pj = GUIA / "demos" / f"_props_{i}.json"; pj.write_text(json.dumps(props, ensure_ascii=False), encoding="utf-8")
        if video:
            out = GUIA / "demos" / f"{i}.mp4"
            if _sh(["node", "motor.mjs", "render", str(pj), "Estilos10", str(out)], cwd=REMOTION): sys.exit(f"✗ render {i}")
            print(f"  ✓ {i} {IDS[i]} → {out.relative_to(RAIZ)}")
        else:
            pasta = GUIA / "demos" / f"_q{i}"; shutil.rmtree(pasta, ignore_errors=True)
            frames = ",".join(str(int(((f["t0"] + f["t1"]) / 2) * 30)) for f in falas)
            if _sh(["node", "motor.mjs", "previa", str(pj), "Estilos10", str(pasta), frames], cwd=REMOTION): sys.exit(f"✗ prévia {i}")
            pr.mosaico(sorted(pasta.glob("cena*.jpg")), GUIA / "demos" / f"_MOSAICO_{i}.jpg", colunas=8, w=240)
            shutil.rmtree(pasta, ignore_errors=True)
            print(f"  ✓ {i} {IDS[i]} → {(GUIA / 'demos' / f'_MOSAICO_{i}.jpg').relative_to(RAIZ)}")
        pj.unlink(missing_ok=True)
    shutil.rmtree(pub, ignore_errors=True)


def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    cmd, alvo = sys.argv[1], sys.argv[2]
    sys.path.insert(0, str(AQUI)); import produzir as pr
    if cmd == "demo":
        demo(list(IDS) if alvo == "todos" else alvo.split(","), "--video" in sys.argv)
    elif cmd == "novo":
        est = sys.argv[3] if len(sys.argv) > 3 else "105"
        _sh([sys.executable, str(AQUI / "padrao01.py"), "novo", alvo])
        d = pr.achar_projeto(alvo)
        (d / "assets" / "fotos" / "quadro.jpg").unlink(missing_ok=True)
        (d / "montar.py").write_text(MODELO.format(bin=AQUI, id=est, nome=IDS[est]), encoding="utf-8"); print(d)
    elif cmd == "previa":
        d = pr.achar_projeto(alvo)
        if _sh([sys.executable, str(d / "montar.py")]): sys.exit(1)
        if _sh("npx tsc --noEmit", cwd=REMOTION, shell=True): sys.exit("tsc com erro")
        r = json.loads((d / "roteiro.json").read_text(encoding="utf-8"))
        _sh([sys.executable, str(AQUI / "previa_em.py"), alvo, *[f"{(f['t0'] + f['t1']) / 2:.2f}" for f in r["falas"]]])
        print(f"mosaico: {d / 'previa' / '_MOSAICO.jpg'}")
    elif cmd == "entrega":
        d = pr.achar_projeto(alvo)
        if _sh([sys.executable, str(d / "montar.py")]): sys.exit(1)
        _sh([sys.executable, str(AQUI / "padrao01.py"), "entrega", alvo, *sys.argv[3:]])
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
