"""JOÃO: motor do vlog de treino horizontal 16:9 (ref. @joaovsun "back day", Reel DgwBLpFv_jn).
Clipes reais (verticais ou horizontais) recortados para 16:9 e cortados nos tempos exatos da música da
referência, com título atrás da pessoa (recorte isnet), rótulos de uma palavra + emoji e fala final.
Tudo do vídeo fica em 04-Projetos/<data_slug>/projeto.json (cortes, planos, textos, cor). Skill: `joao`.

Comandos (python -I 00-Sistema/01-Bin/joao.py ...):
  novo <slug> [--de <slug_modelo>]   cria a pasta (copia o projeto.json do modelo; padrão: backday-recriado)
  baixar <slug> <id|url> ...         baixa Reels em paralelo para clipes/ (yt-dlp, 4 por vez)
  cortes <video.mp4>                 tempos de corte + BPM da referência (cola em "cortes")
  folha <slug> [clipe ...]           folha 1 quadro/s de cada clipe (escolher "t")  → previa/_CLIPES.jpg
  recortes <slug>                    retângulo 16:9 de cada plano sobre o quadro vertical → previa/_RECORTES.jpg
  textos <slug>                      só as camadas de texto (PNG) → camadas/
  render <slug> [--rapido]           vídeo final → saida/<slug>.mp4 + previa/_MOSAICO.jpg + checagem
  conferir <slug>                    cortes e luz do nosso contra a referência (segundos, sem dissecar)
Cache por plano (hash dos parâmetros) em 00-Sistema/07-Cache/05-Joao/<slug>/: mudar 1 plano ou 1 texto
refaz só aquilo. --rapido = sem estabilização e preset ultrafast (prévia em ~1 min).
"""
import hashlib, io, json, os, re, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
sys.path.insert(0, str(AQUI))
import pastas  # noqa: E402
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

PROJ = RAIZ / "04-Projetos"
CACHE = RAIZ / "00-Sistema" / "07-Cache" / "05-Joao"
MODELO = "backday-recriado"
ISNET = RAIZ / "00-Sistema" / "03-Assets" / "06-Modelos" / "recorte" / "isnet-general-use.onnx"


def ff(*a):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)


def probe(p, campos="stream=width,height"):
    o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", campos, "-of", "csv=p=0", str(p)],
                       capture_output=True, text=True).stdout.strip().strip(",")
    return o


def pasta(slug):
    a = pastas.achar(PROJ, slug)
    if len(a) != 1:
        sys.exit(f"pasta do projeto '{slug}' não encontrada (ou ambígua): {a}")
    return Path(a[0])


def ler(slug):
    p = pasta(slug)
    return p, json.loads((p / "projeto.json").read_text(encoding="utf-8"))


# ---------------------------------------------------------------- novo / baixar / cortes / folha
def cmd_novo(slug, de=MODELO):
    dst = PROJ / pastas.nome_novo(slug)
    if dst.exists():
        sys.exit(f"já existe: {dst}")
    src = pasta(de)
    (dst / "clipes").mkdir(parents=True)
    cfg = json.loads((src / "projeto.json").read_text(encoding="utf-8"))
    (dst / "projeto.json").write_text(json.dumps(cfg, ensure_ascii=False, indent=1), encoding="utf-8")
    ref = src / "clipes" / cfg["audio"]
    if ref.exists():
        shutil.copy2(ref, dst / "clipes" / cfg["audio"])
    print(f"ok {dst}\n  projeto.json copiado de {src.name}. Próximo: baixar clipes, folha, ajustar 'planos'.")


def cmd_baixar(slug, ids):
    p = pasta(slug) / "clipes"; p.mkdir(exist_ok=True)

    def um(x):
        rid = re.sub(r".*/(reel|p)/([^/?]+).*", r"\2", x)
        url = x if x.startswith("http") else f"https://www.instagram.com/reel/{rid}/"
        out = p / f"{rid}.mp4"
        if out.exists():
            return f"já tinha {out.name}"
        r = subprocess.run(["yt-dlp", "-q", "--no-warnings", "-o", str(out), url], capture_output=True, text=True)
        return f"{'ok' if out.exists() else 'ERRO'} {rid} {r.stderr.strip()[-120:]}"
    with ThreadPoolExecutor(4) as ex:
        for linha in ex.map(um, ids):
            print(linha)


def cmd_cortes(video):
    o = subprocess.run(["ffmpeg", "-i", video, "-vf", "select='gt(scene,0.12)',showinfo", "-an", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    ts = [float(x) for x in re.findall(r"pts_time:([0-9.]+)", o)]
    cortes = []
    for t in ts:  # junta flashes de vários quadros num corte só
        if not cortes or t - cortes[-1] > 0.1:
            cortes.append(t)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video],
                               capture_output=True, text=True).stdout)
    print('"cortes":', json.dumps([0] + [round(t, 3) for t in cortes] + [round(dur, 3)]))
    print(f'"total": {dur:.3f}   ({len(cortes) + 1} planos)')
    # BPM pelo envelope de energia (sem librosa)
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-vn", "-ac", "1", "-ar", "22050", "-f", "f32le", "-"],
                         capture_output=True).stdout
    y = np.frombuffer(raw, np.float32); h = 256
    e = np.array([np.sum(y[i:i + 1024] ** 2) for i in range(0, len(y) - 1024, h)])
    f = np.maximum(np.diff(np.log(e + 1e-9)), 0)
    ac = np.correlate(f - f.mean(), f - f.mean(), "full")[len(f) - 1:]
    lo, hi = int(0.3 * 22050 / h), int(1.5 * 22050 / h)
    L = lo + int(np.argmax(ac[lo:hi]))
    print(f"batida ~{L * h / 22050:.3f}s  (~{60 / (L * h / 22050):.0f} BPM)")


def cmd_folha(slug, clipes=None):
    from PIL import Image, ImageDraw, ImageFont
    p = pasta(slug)
    clipes = clipes or sorted(x.name for x in (p / "clipes").glob("*.mp4"))
    fnt = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 22)
    linhas = []
    for c in clipes:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p / "clipes" / c), "-vf", "fps=1,scale=-1:200",
                              "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True).stdout
        ims = [Image.open(io.BytesIO(b"\x89PNG" + x)) for x in raw.split(b"\x89PNG")[1:]]
        if not ims:
            continue
        w = ims[0].width; L = Image.new("RGB", (w * len(ims), 230), "black"); d = ImageDraw.Draw(L)
        for k, im in enumerate(ims):
            L.paste(im, (k * w, 30)); d.text((k * w + 4, 4), f"{k}s", fill="yellow", font=fnt)
        d.text((4, 4), c, fill="cyan", font=fnt)
        linhas.append(L)
    W = min(max(l.width for l in linhas), 2400)
    S = Image.new("RGB", (W, 230 * len(linhas)), "black")
    for k, l in enumerate(linhas):
        S.paste(l.crop((0, 0, W, 230)), (0, 230 * k))
    (p / "previa").mkdir(exist_ok=True)
    S.save(p / "previa" / "_CLIPES.jpg", quality=82)
    print("ok", p / "previa" / "_CLIPES.jpg", "(número = segundo do clipe → campo 't')")


# ---------------------------------------------------------------- planos
def janela(cfg, i):
    fps = cfg["fps"]; c = cfg["cortes"]
    nq = round(c[i + 1] * fps) - round(c[i] * fps)  # quadros exatos: corte cai no quadro da batida, sem deriva
    return nq


def recorte(sw, sh, cfg, pl):
    W, H = cfg["w"], cfg["h"]
    cw = int(min(sw, sh * W / H) / pl.get("zoom", 1)) // 2 * 2
    ch = int(cw * H / W) // 2 * 2
    y = int(min(max(pl.get("cy", 0.5) * sh - ch / 2, 0), sh - ch))
    x = int(min(max(pl.get("cx", 0.5) * sw - cw / 2, 0), sw - cw))
    return cw, ch, x, y


def cmd_recortes(slug):
    from PIL import Image, ImageDraw, ImageFont
    p, cfg = ler(slug)
    fnt = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 60); ims = []
    for i, pl in enumerate(cfg["planos"]):
        meio = pl["t"] + janela(cfg, i) / cfg["fps"] / 2
        b = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(meio), "-i", str(p / "clipes" / pl["src"]), "-frames:v", "1",
                            "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True).stdout
        im = Image.open(io.BytesIO(b)).convert("RGB"); sw, sh = im.size
        cw, ch, x, y = recorte(sw, sh, cfg, pl)
        d = ImageDraw.Draw(im); d.rectangle((x, y, x + cw, y + ch), outline="red", width=14)
        d.text((20, 20), str(i + 1), fill="yellow", font=fnt)
        ims.append(im.resize((240, int(240 * sh / sw))))
    hmax = max(i.height for i in ims); n = 8
    S = Image.new("RGB", (240 * n, hmax * ((len(ims) + n - 1) // n)))
    for k, im in enumerate(ims):
        S.paste(im, ((k % n) * 240, (k // n) * hmax))
    (p / "previa").mkdir(exist_ok=True); S.save(p / "previa" / "_RECORTES.jpg", quality=82)
    print("ok", p / "previa" / "_RECORTES.jpg", "(vermelho = o que entra no 16:9; ajuste cy/cx/zoom)")


def plano(p, cfg, i, cache, rapido):
    pl = cfg["planos"][i]; nq = janela(cfg, i)
    chave = json.dumps([pl, nq, cfg["fps"], cfg["w"], cfg["h"], cfg["cor"], cfg.get("estabilizar"), rapido], sort_keys=True)
    out = cache / f"p{i:02d}_{hashlib.md5(chave.encode()).hexdigest()[:10]}.mp4"
    if out.exists():
        return out
    src = p / "clipes" / pl["src"]
    sw, sh = map(int, probe(src).split(",")[:2])
    cw, ch, x, y = recorte(sw, sh, cfg, pl)
    est = "" if rapido or not cfg.get("estabilizar") else "deshake=rx=32:ry=32,"
    ff("-ss", pl["t"], "-i", src, "-t", f"{nq / cfg['fps'] + 0.3:.3f}", "-an", "-frames:v", nq,
       "-vf", f"{est}crop={cw}:{ch}:{x}:{y},scale={cfg['w']}:{cfg['h']}:flags=lanczos,fps={cfg['fps']},{cfg['cor']},setsar=1",
       "-c:v", "libx264", "-preset", "ultrafast", "-crf", "12", "-pix_fmt", "yuv420p", out)
    return out


def titulo_atras(cfg, base, camadas, cache, mkey):
    """Plano do título: camada 'atras' passa por trás da pessoa (máscara isnet por quadro), 'frente' por cima."""
    import numpy as np
    import onnxruntime as ort
    from PIL import Image
    t = cfg["titulo"]
    chave = hashlib.md5((base.name + json.dumps(t) + hashlib.md5((camadas / (t["atras"] + ".png")).read_bytes()).hexdigest()
                         + hashlib.md5((camadas / (t["frente"] + ".png")).read_bytes()).hexdigest()).encode()).hexdigest()[:10]
    out = cache / f"titulo_{chave}.mp4"
    if out.exists():
        return out
    fr = cache / "f_titulo"; shutil.rmtree(fr, ignore_errors=True); fr.mkdir()
    ff("-i", base, fr / "%04d.png")
    quadros = sorted(fr.iterdir())
    # máscaras: cache por plano-base (mudar texto não refaz) e isnet só 1 a cada PASSO quadros (~13 s/quadro na CPU)
    mpasta = cache / f"mascaras_{mkey}"; PASSO = 3
    if not mpasta.exists():
        tmpm = cache / "mascaras_tmp"; shutil.rmtree(tmpm, ignore_errors=True); tmpm.mkdir()
        s = ort.InferenceSession(str(ISNET), providers=["CPUExecutionProvider"]); nome = s.get_inputs()[0].name
        chaves = sorted(set(list(range(0, len(quadros), PASSO)) + [len(quadros) - 1]))
        cru = {}
        for k in chaves:
            im = Image.open(quadros[k]).convert("RGB")
            x = np.asarray(im.resize((1024, 1024), Image.BILINEAR), np.float32) / 255 - 0.5
            m = s.run(None, {nome: x.transpose(2, 0, 1)[None]})[0][0, 0]
            cru[k] = (m - m.min()) / (m.max() - m.min() + 1e-6)
        for k in range(len(quadros)):  # interpola entre quadros-chave
            a = max(c for c in chaves if c <= k); b = min(c for c in chaves if c >= k)
            w = 0 if a == b else (k - a) / (b - a)
            m = cru[a] * (1 - w) + cru[b] * w
            Image.fromarray((np.clip((m - 0.35) / 0.3, 0, 1) * 255).astype(np.uint8)).save(tmpm / f"{k:04d}.png")
        tmpm.rename(mpasta)
    A = Image.open(camadas / (t["atras"] + ".png")).convert("RGBA")
    F = Image.open(camadas / (t["frente"] + ".png")).convert("RGBA")
    fa, (f0, f1) = t.get("fade_atras", 0.12), t.get("fade_frente", [0.05, 0.15])
    for k, f in enumerate(quadros):
        im = Image.open(f).convert("RGB")
        mask = Image.open(mpasta / f"{k:04d}.png").resize(im.size, Image.BILINEAR)
        tt = k / cfg["fps"]
        aa, af = min(tt / fa, 1.0), min(max((tt - f0) / f1, 0), 1.0)
        b = im.convert("RGBA")
        L = A.copy(); L.putalpha(L.getchannel("A").point(lambda v: int(v * aa))); b = Image.alpha_composite(b, L)
        b.paste(im, (0, 0), mask)
        L = F.copy(); L.putalpha(L.getchannel("A").point(lambda v: int(v * af))); b = Image.alpha_composite(b, L)
        b.convert("RGB").save(f)
    ff("-framerate", cfg["fps"], "-i", fr / "%04d.png", "-c:v", "libx264", "-preset", "ultrafast", "-crf", "12", "-pix_fmt", "yuv420p", out)
    shutil.rmtree(fr, ignore_errors=True)
    return out


def cmd_textos(slug):
    p = pasta(slug)
    subprocess.run(["node", str(AQUI / "joao_textos.mjs"), str(p / "projeto.json"), str(p / "camadas")], check=True)


def cmd_render(slug, rapido=False):
    import time; t0 = time.time(); tick = lambda n: print(f"  {n}: {time.time() - t0:.0f}s", flush=True)
    p, cfg = ler(slug)
    assert len(cfg["cortes"]) == len(cfg["planos"]) + 1, "cortes precisa ter (nº de planos + 1) tempos"
    cache = CACHE / p.name; cache.mkdir(parents=True, exist_ok=True)
    cmd_textos(slug); tick("textos")
    camadas = p / "camadas"
    with ThreadPoolExecutor(6) as ex:
        ps = list(ex.map(lambda i: plano(p, cfg, i, cache, rapido), range(len(cfg["planos"]))))
    tick("planos")
    brutos = list(ps)
    ti = cfg.get("titulo")
    if ti:
        k = ti["plano"]; pl = cfg["planos"][k]
        mkey = hashlib.md5(json.dumps([pl["src"], pl["t"], pl.get("cy"), pl.get("cx"), pl.get("zoom"), janela(cfg, k), cfg["fps"], cfg["w"]]).encode()).hexdigest()[:10]
        ps[k] = titulo_atras(cfg, ps[k], camadas, cache, mkey)  # máscara não depende da cor nem do texto
    tick("titulo")
    lst = cache / "lista.txt"
    lst.write_text("".join(f"file '{x.as_posix()}'\n" for x in ps), encoding="utf-8")
    corpo = cache / "corpo.mp4"
    ff("-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", corpo)
    faixas = {}
    for i, pl in enumerate(cfg["planos"]):
        if pl.get("rotulo"):
            faixas.setdefault(pl["rotulo"], []).append((cfg["cortes"][i], cfg["cortes"][i + 1]))
    ins, fc, last = ["-i", corpo, "-i", p / "clipes" / cfg["audio"]], "", "0:v"
    for j, (nome, rs) in enumerate(faixas.items()):
        ins += ["-loop", "1", "-i", camadas / f"{nome}.png"]
        en = "+".join(f"between(t,{a:.3f},{b - 0.001:.3f})" for a, b in rs)
        fc += f"[{last}][{j + 2}:v]overlay=0:0:shortest=0:eof_action=pass:enable='{en}'[v{j}];"; last = f"v{j}"
    (p / "saida").mkdir(exist_ok=True)
    final = p / "saida" / f"{pastas.slug_de(p.name)}.mp4"
    mapa = ["-filter_complex", fc.rstrip(";"), "-map", f"[{last}]"] if fc else ["-map", "0:v"]
    ff(*ins, *mapa, "-map", "1:a", "-t", cfg["total"], "-c:v", "libx264", "-preset", "ultrafast" if rapido else "fast",
       "-crf", "16", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", final)
    tick("final")
    (p / "previa").mkdir(exist_ok=True)
    meios = [(cfg["cortes"][i] + cfg["cortes"][i + 1]) / 2 for i in range(len(cfg["planos"]))]
    sel = "+".join(f"eq(n\\,{int(m * cfg['fps'])})" for m in meios)
    ff("-i", final, "-vf", f"select='{sel}',scale=480:-1,tile=4x4", "-fps_mode", "passthrough", "-frames:v", "1", p / "previa" / "_MOSAICO.jpg")
    usados = {x.name for x in ps + brutos} | {"lista.txt", "corpo.mp4"} | ({f"mascaras_{mkey}"} if ti else set())
    for x in cache.iterdir():  # faxina: só fica o cache em uso
        if x.name not in usados:
            shutil.rmtree(x) if x.is_dir() else x.unlink()
    print("ok", final, "\n   mosaico:", p / "previa" / "_MOSAICO.jpg")
    cmd_conferir(slug)


def luz(v):
    o = subprocess.run(["ffmpeg", "-i", str(v), "-vf", "fps=4,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-",
                        "-an", "-f", "null", "-"], capture_output=True, text=True).stdout
    xs = [float(x) for x in re.findall(r"YAVG=([0-9.]+)", o)]
    return sum(xs) / max(len(xs), 1)


def cmd_conferir(slug):
    p, cfg = ler(slug)
    final = p / "saida" / f"{pastas.slug_de(p.name)}.mp4"
    o = subprocess.run(["ffmpeg", "-i", str(final), "-vf", "select='gt(scene,0.08)',showinfo", "-an", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    nossos = [float(x) for x in re.findall(r"pts_time:([0-9.]+)", o)]
    alvo = cfg["cortes"][1:-1]; tol = 1.5 / cfg["fps"]
    ruins = [a for a in alvo if not any(abs(a - n) <= tol for n in nossos)]
    dur = float(subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(final)], capture_output=True, text=True).stdout)
    print(f"CHECAGEM  duração {dur:.2f}s (alvo {cfg['total']:.2f})  cortes no quadro {len(alvo) - len(ruins)}/{len(alvo)}"
          + (f"  ⚠️ sem corte detectado em {ruins} (plano parecido com o anterior? ok se for proposital)" if ruins else "  ✅"))
    ref = p / "clipes" / cfg["audio"]
    if ref.exists():
        a, b = luz(final), luz(ref)
        print(f"          luz nossa {a:.0f} × ref {b:.0f}  " + ("✅" if abs(a - b) <= 12 else "⚠️ ajuste 'cor' (gamma/brightness)"))


def main():
    a = sys.argv[1:]
    if not a or a[0] in ("-h", "--help"):
        print(__doc__); return
    c, r = a[0], a[1:]
    if c == "novo":
        cmd_novo(r[0], r[r.index("--de") + 1] if "--de" in r else MODELO)
    elif c == "baixar":
        cmd_baixar(r[0], r[1:])
    elif c == "cortes":
        cmd_cortes(r[0])
    elif c == "folha":
        cmd_folha(r[0], r[1:] or None)
    elif c == "recortes":
        cmd_recortes(r[0])
    elif c == "textos":
        cmd_textos(r[0])
    elif c == "render":
        cmd_render(r[0], "--rapido" in r)
    elif c == "conferir":
        cmd_conferir(r[0])
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
