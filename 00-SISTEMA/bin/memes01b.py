"""Estilo 01B MEMES: o ÁUDIO ORIGINAL de um Reel de humor ilustrado no quadro do padrão 01, sem CTA.
Tudo por JSON (cenas.json): layout, câmera, tempos e conferências são automáticos. Skill: memes01b.
  memes01b.py novo <slug> <url|video.mp4>   baixa, transcreve, separa em cenas -> PROJETOS/<data_slug>/cenas.json
  memes01b.py previa <slug>                 cenas.json -> áudio + montagem -> mosaico
  memes01b.py entrega <slug> [--enviar]     render (e, com --enviar, manda ao Hermes: só com OK do dono, a voz é de terceiros)
"""
import sys as _sys, pathlib as _pl; _sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))
import json, os, re, shutil, subprocess, sys, unicodedata
from pathlib import Path
import produzir as p

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[1]
MEMES = AQUI.parent / "assets" / "memes"
TRACOS = RAIZ / "FERRAMENTAS/Remotion/src/quadro"
CAUDA = 2.6
CAMINHO = [(0, 0), (0, 1), (0, 2), (1, 2), (1, 1), (1, 0), (2, 0), (2, 1), (2, 2), (3, 2), (3, 1), (3, 0)]
# posição dentro da célula: A/B em cima, C/D embaixo -> (dx, dy, largura máx., altura máx.)
SLOTS = {"A": (-250, -110, 420, 400), "B": (250, -110, 420, 400), "C": (-240, 300, 440, 340), "D": (240, 300, 440, 340)}


def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-v", "error", *map(str, a)], check=True)


def norm(s):
    return re.sub(r"[^a-z0-9%]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())


def palavras(cena):
    return [(float(x.split(":", 1)[0]), x.split(":", 1)[1]) for x in cena["fala"].split()]


# ── novo ──────────────────────────────────────────────────────────────────
def separar(ws):
    """frases: corta em . ? ! (>= 1,3 s), na vírgula (>= 2,4 s) ou à força (5,5 s); no máximo 12 cenas"""
    cenas, atual = [], []
    for i, (t, w) in enumerate(ws):
        atual.append((t, w))
        prox = ws[i + 1][0] if i + 1 < len(ws) else None
        if prox is None:
            break
        dur = prox - atual[0][0]
        if (w[-1] in ".?!" and dur >= 1.3) or (w[-1] == "," and dur >= 2.4) or dur >= 5.5:
            cenas.append(atual); atual = []
    cenas.append(atual)
    while len(cenas) > 12:
        k = min(range(len(cenas) - 1), key=lambda j: len(cenas[j]) + len(cenas[j + 1]))
        cenas[k:k + 2] = [cenas[k] + cenas[k + 1]]
    return cenas


def novo(slug, origem):
    subprocess.run([sys.executable, str(AQUI / "padrao01.py"), "novo", slug], check=True, capture_output=True)
    d = p.achar_projeto(slug)
    (d / "montar.py").write_text(
        "import os, sys\nA = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', '00-SISTEMA', 'bin'))\n"
        "import memes01b\nmemes01b.montar(A)\n", encoding="utf-8")
    ref = d / "audio" / "ref.mp4"
    if Path(origem).is_file():
        shutil.copy(origem, ref)
    else:
        subprocess.run(["yt-dlp", "-q", "-f", "mp4/b", "-o", str(ref), origem], check=True)
    dur = p.duracao(ref)
    from faster_whisper import WhisperModel
    from legendar import carregar_audio
    segs, _ = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=os.cpu_count()).transcribe(
        carregar_audio(ref), language="pt", word_timestamps=True)
    ws = [(round(w.start, 2), w.word.strip()) for s in segs for w in s.words if w.word.strip()]
    if not ws:
        sys.exit("✗ Whisper não achou fala no vídeo.")
    cenas = [{"fala": " ".join(f"{t}:{w}" for t, w in c), "titulo": "", "itens": []} for c in separar(ws)]
    (d / "cenas.json").write_text(json.dumps(dict(ref=origem, fim=round(dur, 2), titulo_final="", desenhos={}, cenas=cenas),
                                             ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{d}\n{dur:.1f}s · {len(cenas)} cenas")
    for i, c in enumerate(cenas):
        print(f"{i} {palavras(c)[0][0]:.1f}s: " + " ".join(w for _, w in palavras(c)))


# ── desenhos (JSON -> traço fino .ts) ─────────────────────────────────────
def _ts(forma):
    t, *v = forma
    cor = v.pop(0) if v and isinstance(v[0], str) else "cinza"   # "h" não leva cor
    pts = lambda: ", ".join(f"[{v[i]}, {v[i + 1]}]" for i in range(0, len(v), 2))
    q = json.dumps(cor)
    if t == "c": return f"...c({q}, arco({v[0]}, {v[1]}, {v[2]}, {v[2]}, 0, 2 * PI, 36))"
    if t == "e": return f"...c({q}, arco({v[0]}, {v[1]}, {v[2]}, {v[3]}, 0, 2 * PI, 40))"
    if t == "l": return f"...c({q}, lin({pts()}))"
    if t == "s": return f"...c({q}, suave([{pts()}], 8))"
    if t == "r": return f"...c({q}, rr({v[0]}, {v[1]}, {v[2]}, {v[3]}, {v[4]}))"
    if t == "p": return f"...c({q}, prenche({v[0]}, {v[1]}, {v[2]}, {v[3]}, 4))"
    if t == "h": return f"...c('cinza', hach({v[0]}, {v[1]}, {v[2]}, {v[3]}, 8))"
    sys.exit(f"✗ forma de desenho desconhecida: {t} (use c e l s r p h)")


def desenhos(d, defs):
    """gera finos_N.ts com os desenhos do cenas.json e registra em tracos_finos.ts; nome já usado = erro"""
    if not defs:
        return
    marca = f"// memes01b: {d.name}"
    arqs = sorted(TRACOS.glob("finos_*.ts"), key=lambda a: int(re.sub(r"\D", "", a.stem) or 0))
    meu = next((a for a in arqs if a.read_text(encoding="utf-8").startswith(marca)), None)
    outros = "".join(a.read_text(encoding="utf-8") for a in [*arqs, TRACOS / "tracos.ts"] if a != meu)
    rep = [n for n in defs if re.search(rf"(?<![A-Za-z0-9_]){re.escape(n)}(?![A-Za-z0-9_])", outros)]
    if rep:
        sys.exit(f"✗ desenho já existe (nunca repetir): {', '.join(rep)}. Dê outro nome e outro desenho.")
    n = int(re.sub(r"\D", "", meu.stem)) if meu else max(int(re.sub(r"\D", "", a.stem) or 0) for a in arqs) + 1
    corpo = "".join(f"const {nome}: P[] = [\n\t" + ",\n\t".join(_ts(f) for f in formas) + ",\n];\n" for nome, formas in defs.items())
    (TRACOS / f"finos_{n}.ts").write_text(
        f'{marca}\nimport {{ P, PI, arco, lin, suave, rr, hach, prenche, c }} from "./finos_base";\n\n{corpo}\nexport const FINOS_{n} = {{ {", ".join(defs)} }};\n',
        encoding="utf-8")
    reg = TRACOS / "tracos_finos.ts"
    s = reg.read_text(encoding="utf-8")
    if f"FINOS_{n} }} from" not in s:
        s = s.replace("export const TRACOS_FINOS", f'import {{ FINOS_{n} }} from "./finos_{n}";\nexport const TRACOS_FINOS')
        s = re.sub(r"(export const TRACOS_FINOS = \{.*?)\s*\};", rf"\1, ...FINOS_{n} }};", s, flags=re.S)
        reg.write_text(s, encoding="utf-8")


# ── áudio + roteiro ───────────────────────────────────────────────────────
def preparar(d, j):
    fim, cauda = float(j["fim"]), float(j.get("cauda", CAUDA))
    audio = d / "audio"
    narr = audio / "narracao.wav"
    if not narr.exists():
        ff("-i", audio / "ref.mp4", "-af", f"atrim=0:{fim},highpass=f=80,afftdn=nr=8,loudnorm=I=-15:TP=-1.5,"
           f"aresample=48000,aformat=channel_layouts=mono,apad,atrim=0:{fim + cauda}", narr)
    cenas, words = [], []
    inicios = [0.0] + [palavras(c)[0][0] for c in j["cenas"][1:]]
    for i, c in enumerate(j["cenas"]):
        ws, t1 = palavras(c), inicios[i + 1] if i + 1 < len(inicios) else fim
        prox = [s for s, _ in ws[1:]] + [t1]
        words += [{"word": w, "start": s, "end": round(min(e, s + .9), 3)} for (s, w), e in zip(ws, prox)]
        cenas.append({"fala": " ".join(w for _, w in ws), "blocos": [], "duracao": round(t1 - inicios[i], 4)})
    cenas[-1]["duracao"] = round(cenas[-1]["duracao"] + cauda, 4)
    r = dict(titulo=j.get("titulo_final", "").replace("*", ""), perfil="@well.free", composicao="Quadro", duracaoMin=8,
             duracaoMax=fim + cauda + 3, respiroFinal=1.2, trilha="synthwave_sun-in-your-eyes.mp3", volumeTrilha=.04,
             pronuncia={}, destaques=[], quadro=dict(w=3300, h=5060), camera=[], itens=[], cenas=cenas)
    (d / "roteiro.json").write_text(json.dumps(r, ensure_ascii=False, indent=1), encoding="utf-8")
    for n in ("narracao.words.json", "narracao.tempos.json"):
        (audio / n).write_text(json.dumps(words, ensure_ascii=False, indent=1), encoding="utf-8")
    (d / "ROTEIRO.md").write_text(f"titulo: {r['titulo']}\n\n" + "\n".join(f"{i}. {c['fala']}" for i, c in enumerate(cenas, 1)) +
                                  f"\n\n## Fontes\n- áudio original: {j.get('ref', '')}\n", encoding="utf-8")


# ── montagem ──────────────────────────────────────────────────────────────
def _proporcao(d, tipo, nome):
    from PIL import Image
    if tipo == "meme":
        m = json.loads((MEMES / "indice.json").read_text(encoding="utf-8"))
        if nome not in m:
            sys.exit(f"✗ meme '{nome}' não existe (tabela da skill memes01b ou memes.py listar)")
        return m[nome]["w"] / m[nome]["h"]
    for e in (".png", ".jpg"):
        f = d / "assets/fotos" / (nome + e)
        if f.exists():
            w, h = Image.open(f).size
            return w / h
    sys.exit(f"✗ foto '{nome}' não está em assets/fotos")


def _conferir(j):
    erros = []
    for i, c in enumerate(j["cenas"]):
        if not c.get("titulo"): erros.append(f"cena {i}: sem título")
        if not 1 <= len(c.get("itens", [])) <= 4: erros.append(f"cena {i}: use de 1 a 4 itens")
        fala = [norm(w) for _, w in palavras(c)]
        for it in c.get("itens", []):
            if it.get("em") and norm(it["em"]) not in fala:
                erros.append(f"cena {i}: 'em' = '{it['em']}' não está na fala ({' '.join(fala)})")
            if len(it.get("base", "")) > 14: erros.append(f"cena {i}: legenda de meme '{it['base']}' passa de 14 letras")
            if "\n" in it.get("carimbo", ""): erros.append(f"cena {i}: carimbo sem quebra de linha")
    if not j.get("titulo_final"): erros.append("falta titulo_final")
    if erros:
        sys.exit("✗ corrija o cenas.json:\n  " + "\n  ".join(erros))


def montar(pasta):
    d = Path(pasta)
    j = json.loads((d / "cenas.json").read_text(encoding="utf-8"))
    _conferir(j)
    desenhos(d, j.get("desenhos"))
    preparar(d, j)
    import quadro
    n = len(j["cenas"])
    quadro.H = 3250 if n <= 6 else 3950 if n <= 9 else 5060
    q = quadro.Quadro(str(d), continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=0, calma=1.0, lento=1.0)
    total = sum(c["duracao"] for c in json.loads((d / "roteiro.json").read_text(encoding="utf-8"))["cenas"])
    ws_ult = palavras(j["cenas"][-1])
    tr = round(min(ws_ult[-1][0] + .9, total - 1.4), 3)
    E = "earshot/"
    for i, c in enumerate(j["cenas"]):
        r, col = CAMINHO[i]
        x, y = q.cel(r, col)
        t0 = q.ini[i]
        dur = (q.ini[i + 1] if i + 1 < n else tr) - t0
        linhas = c["titulo"].split("\n")
        tam = int(min(116, 1900 / max(len(l.replace("*", "")) for l in linhas)))
        q.txt(c["titulo"], t0 if i else 0, x, y - 575, tam=tam, tema=True)
        ws = palavras(c)
        livres = ["A", "B", "C", "D"] if len(c["itens"]) > 2 else ["A", "D"]
        for k, it in enumerate(c["itens"]):
            slot = it.get("pos") if it.get("pos") in livres else livres[0]
            livres.remove(slot) if slot in livres else None
            dx, dy, bw, bh = SLOTS[slot]
            if it.get("em"):
                quando = next(s for s, w in ws if norm(w) == norm(it["em"])) - .1
            else:
                quando = t0 + .1 + k * min(.45, dur / (len(c["itens"]) + 1))
            quando = round(max(t0 + (.05 if i else 0), quando), 3)
            px, py, rot = x + dx, y + dy, (-3, 3, 2, -2)[k % 4]
            if "foto" in it:
                pr = _proporcao(d, "foto", it["foto"])
                q.foto(it["foto"], quando, px, py, int(min(bw, bh * pr)), rot=rot, tema=True)
            elif "meme" in it:
                pr = _proporcao(d, "meme", it["meme"])
                q.gif(it["meme"], quando, px, py, int(min(bw, bh * pr)), tema=True, **({"base": it["base"]} if it.get("base") else {}))
            elif "desenho" in it:
                q.traco(it["desenho"], quando, px, py, int(min(bw, bh) * .95), lw=3, d=.6, tema=True)
            elif "carimbo" in it:
                q.car(it["carimbo"], quando, px, py, tam=int(min(96, 620 / max(6, len(it["carimbo"])))), rot=rot * 3)
                q.som(quando, E + "boom_grave.wav", .12, dur=.5)
            elif "numero" in it:
                v = str(it["numero"]); tn = int(min(230, 560 / max(1, len(v))))
                q.num(v if not v.isdigit() else int(v), quando, px, py - int(tn * .55), tam=tn, cor="vermelho",
                      circ=quando + .35)
            elif "texto" in it:
                q.txt(it["texto"], quando, px, py - 40, tam=int(min(90, 780 / max(6, len(it["texto"])))))
            else:
                sys.exit(f"✗ cena {i}: item sem tipo (foto, meme, desenho, carimbo, numero, texto): {it}")
        # câmera: troca rápida + aproximação; gancho agitado; cena longa ganha um 2º movimento
        if i == 0:
            q.cam(0, r, col, 1.3, dy=-280, d=.05); q.cam(.3, r, col, 1.0, d=.6); q.cam(1.15, r, col, 1.25, dx=130, dy=190, d=.55)
            if dur > 2.8: q.cam(1.9, r, col, 1.25, dx=-150, dy=-200, d=.5); q.cam(2.6, r, col, 1.0, d=.5)
        else:
            q.cam(t0 - .12, r, col, 1.0, d=.34, liso=True)
            q.cam(t0 + .28, r, col, 1.1, dy=60, d=max(.8, min(dur - .4, 2.6)), e="lin")
            q.som(t0 - .12, E + "whoosh.wav", .1, dur=.4)
        if dur > 3.6:
            meio = t0 + max(2.9, dur * .62)
            q.cam(meio, r, col, 1.2, dx=-110, dy=170, d=.7)
            if dur > 5: q.cam(meio + 1.1, r, col, 1.12, dx=120, dy=180, d=.6)
    q.revela(tr, j["titulo_final"], tam=int(min(170, 2900 / max(10, len(j["titulo_final"])))), d=.9)
    q.som(tr + .1, E + "sting.wav", .12, dur=.7)
    q.salvar(capa_ms=int((tr + 1.2) * 1000))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 3: sys.exit(__doc__)
    p.achar_ffmpeg()
    acao, slug = sys.argv[1], sys.argv[2]
    if acao == "novo":
        if len(sys.argv) < 4: sys.exit(__doc__)
        novo(slug, sys.argv[3])
    elif acao == "previa":
        subprocess.run([sys.executable, str(AQUI / "padrao01.py"), "previa", slug, *sys.argv[3:]], check=True)
    elif acao == "entrega":
        d = p.achar_projeto(slug)
        os.utime(d / "montar.py")  # cenas.json mudou depois da prévia: padrao01 regenera antes do render
        envio = [] if "--enviar" in sys.argv else ["--sem-enviar"]
        subprocess.run([sys.executable, str(AQUI / "padrao01.py"), "entrega", slug, *envio], check=True)
    else:
        sys.exit(__doc__)
