"""COPIAMOTION (estilo 115): copiar um vídeo de motion graphics de referência cena a cena, em código, medindo até ficar igual.
Skill: `copiar-motion`. Motor: 01-Ferramentas/11-CopiaMotion/motor. Exemplo validado: 01-Ferramentas/11-CopiaMotion/exemplos/ref2 (notas 70/89/81).

Uso (python -I 00-Sistema/01-Bin/copiamotion.py ...):
  novo <slug> <ref.mp4|url>        04-Projetos/DD-MM-AAAA_<slug>/ (ref.mp4, cenas.json, som.json) e já roda `dissecar`
  dissecar <slug>                  ficha (formato, fps, duração) + cortes + mapa 1 q/s + palavras (Whisper) + picos de som → dissecar/
  movimento <slug> <t0> <t1> [fps] folha de quadros a 10 q/s (padrão) para ler animação, câmera e contagens → dissecar/mov_<t0>.jpg
  quadro <slug> <t> [x0 y0 x1 y1]  quadro em tamanho real (recorte opcional) → dissecar/q_<t>.png
  cena <slug> <NOME> <ini> <dur>   cria <NOME>.js (modelo com câmera, legenda e kit) e registra em cenas.json com 6 instantes de medida
  medir <slug> <NOME> [--sem-render]  nota por instante (55% estilo + 45% estrutura/SSIM), conselhos e folha <NOME>_MEDIDA.jpg
  video <slug> <NOME>              render da cena no fps da referência → saida/<NOME>_mudo.mp4
  som <slug> <NOME>                efeitos nos picos medidos da ref. (ou som.json) + trilha baixa; mede sincronia → saida/<NOME>_copia.mp4
  lado <slug> <NOME>               ref | cópia lado a lado com o som da ref. → saida/<NOME>_lado.mp4
  juntar <slug>                    cenas em ordem de início → saida/<slug>_final.mp4 e <slug>_lado_final.mp4
Material de terceiros: nunca enviar ao Hermes nem publicar sem OK explícito do dono.
"""
import json, re, subprocess, sys, wave
from pathlib import Path
import numpy as np

AQUI = Path(__file__).resolve().parent; RAIZ = AQUI.parent.parent
MOTOR = RAIZ / "01-Ferramentas/11-CopiaMotion/motor"; TMP = RAIZ / "01-Ferramentas/11-CopiaMotion/.tmp"; TMP.mkdir(parents=True, exist_ok=True)
SFX = RAIZ / "00-Sistema/03-Assets/09-Sfx"
sys.path.insert(0, str(AQUI))
import pastas  # noqa: E402
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
W, H = 270, 480


# ---------------- utilidades
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)
def run(*a): return subprocess.run(list(map(str, a)), capture_output=True, text=True)


def proj(slug):
    base = RAIZ / "04-Projetos"
    achado = sorted([p for p in base.iterdir() if p.is_dir() and pastas.slug_de(p.name) == slug], key=lambda p: pastas.chave_data(p.name))
    if not achado: sys.exit(f"projeto '{slug}' não existe (rode: novo {slug} <ref>)")
    return achado[-1]


def ler(p, f, padrao=None):
    a = p / f
    return json.loads(a.read_text(encoding="utf-8")) if a.exists() else (padrao if padrao is not None else {})


def gravar(p, f, d): (p / f).write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")


def ficha_video(v):
    o = json.loads(run("ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate:format=duration", "-of", "json", v).stdout)
    s = o["streams"][0]; n, d = map(int, s["r_frame_rate"].split("/"))
    return dict(largura=s["width"], altura=s["height"], fps=round(n / d), duracao=round(float(o["format"]["duration"]), 2))


def fonte(tam):
    from PIL import ImageFont
    return ImageFont.truetype("arial.ttf", tam)


def folha(imgs, legendas, colunas, saida, larg=216):
    from PIL import Image, ImageDraw
    ims = [Image.open(i).convert("RGB") for i in imgs]
    h = round(ims[0].height * larg / ims[0].width)
    linhas = (len(ims) + colunas - 1) // colunas
    f = Image.new("RGB", (colunas * (larg + 4), linhas * (h + 24)), "white"); d = ImageDraw.Draw(f)
    for k, (im, lg) in enumerate(zip(ims, legendas)):
        x, y = (k % colunas) * (larg + 4), (k // colunas) * (h + 24)
        f.paste(im.resize((larg, h)), (x, y)); d.text((x + 4, y + h + 4), lg, fill="black", font=fonte(14))
    f.save(saida, quality=85)


# ---------------- áudio
def audio(f, filtro=None, sr=44100):
    a = ["ffmpeg", "-v", "error", "-i", str(f), "-vn", "-ac", "1", "-ar", str(sr)] + (["-af", filtro] if filtro else []) + ["-f", "s16le", "-"]
    return np.frombuffer(subprocess.run(a, capture_output=True).stdout, np.int16).astype(np.float32) / 32768


def env(f, filtro):
    a = audio(f, filtro)
    return np.sqrt(np.convolve(a ** 2, np.ones(441) / 441, "same"))[::441] if len(a) else np.zeros(1)


def picos(e, pct=98.5):
    d = np.diff(e, prepend=e[0]); thr = max(np.percentile(d, pct), 1e-4); out, last = [], -99
    for i in range(1, len(d) - 1):
        if d[i] > thr and d[i] >= d[i - 1] and d[i] >= d[i + 1] and i - last > 12: out.append(round(i / 100, 2)); last = i
    return out


# ---------------- comandos
def cmd_novo(slug, ref):
    p = RAIZ / "04-Projetos" / pastas.nome_novo(slug); p.mkdir(parents=True, exist_ok=True)
    if re.match(r"https?://", ref):
        subprocess.run(["yt-dlp", "-q", "--no-warnings", "-o", str(p / "ref.%(ext)s"), "--remux-video", "mp4", ref], check=True)
        (p / "link_ref.txt").write_text(ref, encoding="utf-8")
    else:
        import shutil; shutil.copy2(ref, p / "ref.mp4")
    fi = ficha_video(p / "ref.mp4")
    gravar(p, "cenas.json", {"_formato": [fi["largura"], fi["altura"]], "_fps": fi["fps"]}); gravar(p, "som.json", {})
    print("projeto", p); cmd_dissecar(slug)


def cmd_dissecar(slug):
    p = proj(slug); v = p / "ref.mp4"; d = p / "dissecar"; d.mkdir(exist_ok=True)
    fi = ficha_video(v); gravar(d, "ficha.json", fi)
    o = run("ffmpeg", "-i", v, "-vf", "select='gt(scene,0.25)',showinfo", "-an", "-f", "null", "-").stderr
    cortes = []
    for t in (float(x) for x in re.findall(r"pts_time:([0-9.]+)", o)):
        if not cortes or t - cortes[-1] > .15: cortes.append(round(t, 2))
    # mapa 1 quadro por segundo
    if not (d / "mapa.jpg").exists():
        for f in TMP.glob("m_*.jpg"): f.unlink()
        ff("-i", v, "-vf", "fps=1,scale=360:-1", TMP / "m_%03d.jpg")
        ims = sorted(TMP.glob("m_*.jpg")); folha(ims, [f"{i}s" for i in range(len(ims))], 10, d / "mapa.jpg")
    # palavras (Whisper) com tempos
    pal = ler(d, "palavras.json", []) if (d / "palavras.json").exists() else []   # cache: Whisper só na 1ª vez
    try:
        if pal: raise StopIteration
        from faster_whisper import WhisperModel
        a = audio(v, sr=16000)
        segs, _ = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=8).transcribe(a, word_timestamps=True, vad_filter=False)
        pal = [dict(p=w.word.strip(), t=round(w.start, 2), f=round(w.end, 2)) for s in segs for w in (s.words or [])]
    except StopIteration:
        pass
    except Exception as e:
        print("Whisper falhou:", e)
    gravar(d, "palavras.json", pal)
    pk = {"grave": picos(env(v, "lowpass=f=150")), "agudo": picos(env(v, "highpass=f=5000"))}; gravar(d, "picos.json", pk)
    # sem corte seco: fronteira na pausa da fala (> 0,25 s) mais próxima de cada ~3 s
    pausas = [round((pal[i]["f"] + pal[i + 1]["t"]) / 2, 2) for i in range(len(pal) - 1) if pal[i + 1]["t"] - pal[i]["f"] > .25]
    sugest, ult = list(cortes), 0.0
    if not cortes:
        for q in pausas:
            if q - ult >= 2.5: sugest.append(q); ult = q
    print(f"FICHA {fi['largura']}x{fi['altura']} {fi['fps']} q/s {fi['duracao']} s")
    print(f"CORTES SECOS {len(cortes)}: {cortes[:30]}" + ("  (câmera contínua: dividir cenas pela fala)" if not cortes else ""))
    print("FALA:", " ".join(f"{w['p']}@{w['t']}" for w in pal[:80]))
    print(f"PICOS grave {pk['grave']}\nPICOS agudo {pk['agudo']}")
    print("SUGESTÃO de fronteiras de cena:", [float(x) for x in sugest[:20]])
    print("LEIA:", d / "mapa.jpg")


def cmd_movimento(slug, t0, t1, fps="10"):
    p = proj(slug); d = p / "dissecar"; d.mkdir(exist_ok=True)
    for f in TMP.glob("v_*.jpg"): f.unlink()
    ff("-ss", t0, "-t", float(t1) - float(t0), "-i", p / "ref.mp4", "-vf", f"fps={fps},scale=360:-1", TMP / "v_%03d.jpg")
    ims = sorted(TMP.glob("v_*.jpg")); passo = 1 / float(fps)
    folha(ims, [f"{float(t0) + i * passo:.2f}" for i in range(len(ims))], min(10, len(ims)), d / f"mov_{t0}.jpg")
    print("LEIA:", d / f"mov_{t0}.jpg")


def cmd_quadro(slug, t, *box):
    p = proj(slug); d = p / "dissecar"; d.mkdir(exist_ok=True); out = d / f"q_{t}.png"
    ff("-ss", t, "-i", p / "ref.mp4", "-frames:v", "1", out)
    if box:
        from PIL import Image
        Image.open(out).crop(tuple(map(int, box))).save(out)
    print("LEIA:", out)


MODELO = r"""// Cena __NOME__: cópia da ref. de __INI__ a __FIM__ s. Mundo em coordenadas fixas; a câmera só move/zooma (CAM).
// Peças: /m/kit.js (DNA em 02-Referencias/02-Catalogo/115_copia-motion/DNA.md). Legenda: palavra@tempo (tempo da ref.), * = caixa azul.
import { $, clamp, lerp, ease, prog, rnd, chave, legenda, grupos } from '/m/comum.js';
import { COR, FILTROS, fundoGrade, fundoBokeh, VINHETA, cronometro, rotulo, painelDados, pilha, caixa, fichas, painelDecisao, contador } from '/m/kit.js';

const INI = __INI__;
const LEG = grupos([
__LEG__
]);
const K = [540, 960];                                 // ponto do mundo que a câmera mira com zoom 1
const CAM = [[0, 1, 540, 960], [__DUR__, 1, 540, 960]];  // [t, zoom, x na tela, y na tela]

window.seek = (tt) => {
  const t = tt + INI;
  const [z, sx, sy] = chave(CAM, tt);
  let s = `<defs>${FILTROS}</defs>`;
  // TODO: objetos do mundo (medidos com `quadro` e `movimento`)
  $('fundo').innerHTML = fundoGrade();
  $('cena').innerHTML = `<svg width="1080" height="1920"><g transform="translate(${sx} ${sy}) scale(${z}) translate(${-K[0]} ${-K[1]})">${s}</g></svg>`;
  $('ui').innerHTML = '';                             // interface presa na tela (painéis, cronômetro, rótulos)
  $('vin').style.background = VINHETA;
  legenda(t, LEG);
};
"""


def cmd_cena(slug, nome, ini, dur):
    p = proj(slug); ini, dur = float(ini), float(dur)
    pal = [w for w in ler(p / "dissecar", "palavras.json", []) if ini - .2 <= w["t"] < ini + dur]
    grupos, atual = [], []
    for w in pal:  # grupos de até 4 palavras ou até pontuação; legenda da ref. costuma entrar ~0,3 s antes
        atual.append(w)
        if len(atual) >= 4 or w["p"][-1:] in ".,:?!": grupos.append(atual); atual = []
    if atual: grupos.append(atual)
    linhas = []
    for i, g in enumerate(grupos):
        a = max(ini - .5, g[0]["t"] - .3); b = (grupos[i + 1][0]["t"] - .3) if i + 1 < len(grupos) else ini + dur + 1
        ws = [f"{w['p']}@{max(a, w['t'] - .3):.2f}" for w in g]; meio = (len(ws) + 1) // 2
        linhas.append(f"  [{a:.2f}, {b:.2f}, ['{' '.join(ws[:meio])}'" + (f", '{' '.join(ws[meio:])}'" if ws[meio:] else "") + "]],")
    js = p / f"{nome}.js"
    if js.exists(): sys.exit(f"{js.name} já existe (não sobrescrevo)")
    js.write_text(MODELO.replace("__NOME__", nome).replace("__INI__", f"{ini}").replace("__FIM__", f"{ini + dur}").replace("__DUR__", f"{dur}").replace("__LEG__", "\n".join(linhas).replace("\\", "")), encoding="utf-8")
    c = ler(p, "cenas.json"); c[nome] = {"ref": "ref.mp4", "ini": ini, "dur": dur, "ts": [round(dur * k / 6 + .1, 2) for k in range(6)]}; gravar(p, "cenas.json", c)
    print("cena criada:", js, "| instantes de medida:", c[nome]["ts"], "| máscara de avatar: chave 'av' [x0,y0,x1,y1] em fração")


def _ssim(a, b):
    a = np.asarray(a.convert("L").resize((135, 240)), np.float64); b = np.asarray(b.convert("L").resize((135, 240)), np.float64)
    g = np.exp(-np.arange(-4, 5) ** 2 / (2 * 1.5 ** 2)); g /= g.sum()
    k = lambda x: np.apply_along_axis(lambda v: np.convolve(v, g, 'same'), 0, np.apply_along_axis(lambda v: np.convolve(v, g, 'same'), 1, x))
    ma, mb = k(a), k(b); va = k(a * a) - ma ** 2; vb = k(b * b) - mb ** 2; cv = k(a * b) - ma * mb
    return float((((2 * ma * mb + 6.5) * (2 * cv + 58.5)) / ((ma ** 2 + mb ** 2 + 6.5) * (va + vb + 58.5))).mean())


def _lab(a):
    a = a / 255.0; a = np.where(a > .04045, ((a + .055) / 1.055) ** 2.4, a / 12.92)
    xyz = a @ np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]]).T / np.array([.9505, 1.0, 1.089])
    f = np.where(xyz > .008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def _medidas(im):
    from PIL import ImageFilter
    a = np.asarray(im, dtype=np.float64); L = _lab(a)
    g = np.asarray(im.convert("L").filter(ImageFilter.FIND_EDGES), dtype=np.float64)
    lap = np.asarray(im.convert("L").filter(ImageFilter.Kernel((3, 3), [0, 1, 0, 1, -4, 1, 0, 1, 0], 1, 128)), dtype=np.float64)
    hh, ww = L.shape[0] // 6, L.shape[1] // 4
    grade = np.array([[L[r * hh:(r + 1) * hh, c * ww:(c + 1) * ww, 0].mean() for c in range(4)] for r in range(6)])
    return dict(L=L[..., 0].mean(), Ls=L[..., 0].std(), a=L[..., 1].mean(), b=L[..., 2].mean(), croma=np.hypot(L[..., 1], L[..., 2]).mean(), borda=g.mean(), nitidez=lap.std(), grade=grade)


def _notas(r, n):
    comp = np.corrcoef(r["grade"].ravel(), n["grade"].ravel())[0, 1]; comp = 0 if np.isnan(comp) else comp
    comp = max(0, max(0, comp) * 100 - min(30, abs(r["grade"] - n["grade"]).mean()))
    dE = np.sqrt((r["L"] - n["L"]) ** 2 + (r["a"] - n["a"]) ** 2 + (r["b"] - n["b"]) ** 2) + abs(r["Ls"] - n["Ls"]) * .7 + abs(r["croma"] - n["croma"])
    cor = max(0, 100 - dE * 2.5); tex = max(0, 100 - abs(r["borda"] - n["borda"]) / max(r["borda"], 1) * 100); nit = max(0, 100 - abs(r["nitidez"] - n["nitidez"]) / max(r["nitidez"], 1) * 100)
    return dict(comp=round(comp), cor=round(cor), text=round(tex), nit=round(nit), total=round(.3 * comp + .35 * cor + .2 * tex + .15 * nit))


def _conselhos(r, n):
    c = []
    d = n["L"] - r["L"]
    if abs(d) > 4: c.append(f"{'escurecer' if d > 0 else 'clarear'} {abs(d):.0f}")
    d = n["Ls"] - r["Ls"]
    if abs(d) > 3: c.append(f"{'menos' if d > 0 else 'mais'} contraste")
    d = n["croma"] - r["croma"]
    if abs(d) > 3: c.append("dessaturar" if d > 0 else "saturar")
    d = (n["borda"] - r["borda"]) / max(r["borda"], 1)
    if abs(d) > .15: c.append(f"{'tirar' if d > 0 else 'pôr mais'} detalhe ({d * 100:+.0f}%)")
    d = (n["nitidez"] - r["nitidez"]) / max(r["nitidez"], 1)
    if abs(d) > .2: c.append(f"{'mais desfocado que a ref.' if d < 0 else 'mais nítido que a ref.'}")
    dif = n["grade"] - r["grade"]; i = np.unravel_index(np.abs(dif).argmax(), dif.shape)
    if abs(dif[i]) > 12:
        c.append(f"zona {['topo', 'alto', 'meio-alto', 'meio-baixo', 'baixo', 'base'][i[0]]}/{['esq', 'centro-esq', 'centro-dir', 'dir'][i[1]]} {'clara' if dif[i] > 0 else 'escura'} demais")
    return c or ["ok"]


def _mapa(r, n):
    from PIL import Image
    d = np.clip((_lab(np.asarray(n, np.float64))[..., 0] - _lab(np.asarray(r, np.float64))[..., 0]) * 3, -255, 255)
    rgb = np.zeros((*d.shape, 3), np.uint8); rgb[..., 0] = np.clip(d, 0, 255); rgb[..., 2] = np.clip(-d, 0, 255)
    return Image.fromarray(rgb)


def _render(p, nome, *a):
    subprocess.run(["node", str(MOTOR / "render.mjs"), str(p), nome, *map(str, a)], check=True)


def cmd_medir(slug, nome, *op):
    from PIL import Image, ImageDraw
    p = proj(slug); c = ler(p, "cenas.json")[nome]; ts = c["ts"]
    if "--sem-render" not in op: _render(p, nome, "quadros", *ts)
    (p / "dissecar").mkdir(exist_ok=True)
    tiras, ns = [], []
    for i, t in enumerate(ts):
        rf = TMP / f"r_{p.name}_{nome}_{t}.png"
        if not rf.exists(): ff("-ss", c["ini"] + t, "-i", p / c["ref"], "-frames:v", "1", rf)
        def faixa(img):
            im = img.convert("RGB").resize((W, H))
            if c.get("av"):
                x0, y0, x1, y1 = c["av"]; ImageDraw.Draw(im).rectangle((x0 * W, y0 * H, x1 * W, y1 * H), fill=(20, 21, 24))
            return im
        r, n = faixa(Image.open(rf)), faixa(Image.open(p / "saida" / f"{nome}_{i:02d}.jpg"))
        mr, mn = _medidas(r), _medidas(n); nt = _notas(mr, mn); s = _ssim(r, n)
        tot = round(.55 * nt["total"] + .45 * max(0, s) * 100); ns.append(tot)
        print(f"t={t:<5} nota {tot:>3} | estrutura {s * 100:>3.0f} comp {nt['comp']:>3} cor {nt['cor']:>3} text {nt['text']:>3} nit {nt['nit']:>3} | " + "; ".join(_conselhos(mr, mn)))
        tira = Image.new("RGB", (W * 3, H + 26), "white"); tira.paste(r, (0, 0)); tira.paste(n, (W, 0)); tira.paste(_mapa(r, n), (W * 2, 0))
        ImageDraw.Draw(tira).text((5, H + 6), f"t={t}s  nota {tot}  (ref | copia | diferença: vermelho = nosso mais claro)", fill="black", font=fonte(13)); tiras.append(tira)
    fol = Image.new("RGB", (W * 6 + 10, (H + 26) * ((len(tiras) + 1) // 2)), "white")
    for k, t in enumerate(tiras): fol.paste(t, ((k % 2) * (W * 3 + 10), (k // 2) * (H + 26)))
    fol.save(p / "saida" / f"{nome}_MEDIDA.jpg", quality=86)
    print(f"CENA {nome} MÉDIA {np.mean(ns):.0f}  → LEIA {p / 'saida' / (nome + '_MEDIDA.jpg')}")
    with (p / "historico.txt").open("a", encoding="utf-8") as f: f.write(f"{nome} " + " ".join(map(str, ns)) + f" media={np.mean(ns):.0f}\n")


def cmd_video(slug, nome):
    p = proj(slug); c = ler(p, "cenas.json"); _render(p, nome, "video", c[nome]["dur"], c.get("_fps", 60))


def _eventos_auto(p, c):
    pk = ler(p / "dissecar", "picos.json", {"grave": [], "agudo": []}); a, b = c["ini"], c["ini"] + c["dur"]
    ev = [(round(t - a, 2), "whoosh.wav", -12) for t in pk["grave"] if a <= t < b]
    ev += [(round(t - a, 2), "click.wav", -6) for t in pk["agudo"] if a <= t < b and all(abs(t - a - e[0]) > .08 for e in ev)]
    return sorted(ev)


def cmd_som(slug, nome):
    p = proj(slug); c = ler(p, "cenas.json")[nome]; dur = c["dur"]
    ev = [tuple(e) for e in ler(p, "som.json").get(nome, [])] or _eventos_auto(p, c)
    import sons; mus = sons.trilha_do_projeto(p, dur)
    ins, fil = ["-i", mus], [f"[0]atrim=start=0:duration={dur},asetpts=N/SR/TB,volume=-30dB[m]"]
    for k, (t, s, g) in enumerate(ev, 1):
        e = env(SFX / s, "lowpass=f=150"); e2 = env(SFX / s, "highpass=f=5000"); e = e if e.max() > e2.max() else e2
        off = np.argmax(np.diff(e, prepend=0)) / 100 if len(e) > 15 else 0.0
        d, corte = max(0, t - off), max(0, off - t)
        ins += ["-i", SFX / s]; fil.append(f"[{k}]atrim=start={corte:.3f},asetpts=N/SR/TB,adelay={int(d * 1000)}|{int(d * 1000)},volume={g}dB[s{k}]")
    narr = p / "audio" / "narracao.wav"; extra = ""   # tema novo com voz (padrao01.py voz): narração por cima, trilha mais baixa
    if narr.exists() and not c.get("ref"):
        fil[0] = fil[0].replace("volume=-30dB", "volume=-24dB"); ins += ["-i", narr]; fil.append(f"[{len(ev) + 1}]atrim=duration={dur},asetpts=N/SR/TB[nv]"); extra = "[nv]"
    fil.append("[m]" + "".join(f"[s{k}]" for k in range(1, len(ev) + 1)) + extra + f"amix=inputs={len(ev) + 1 + bool(extra)}:normalize=0,atrim=duration={dur},loudnorm=I=-16[a]")
    wav = TMP / f"{nome}_som.wav"; ff(*ins, "-filter_complex", ";".join(fil), "-map", "[a]", "-ac", "2", "-ar", "48000", wav)
    ff("-i", p / "saida" / f"{nome}_mudo.mp4", "-i", wav, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", p / "saida" / f"{nome}_copia.mp4")
    pn = picos(env(wav, "highpass=f=5000")) + picos(env(wav, "lowpass=f=150"))
    ok = [t for t, _, _ in ev if any(abs(t - q) <= .07 for q in pn)]
    print(f"SOM {nome}: {len(ev)} efeitos | sincronia {len(ok)}/{len(ev)} a ±70 ms → {p / 'saida' / (nome + '_copia.mp4')}")


def cmd_lado(slug, nome):
    p = proj(slug); cs = ler(p, "cenas.json"); c = cs[nome]; fps = cs.get("_fps", 60)
    ff("-ss", c["ini"], "-t", c["dur"], "-i", p / c["ref"], "-i", p / "saida" / f"{nome}_mudo.mp4", "-filter_complex", f"[0:v]fps={fps},scale=540:960[a];[1:v]scale=540:960[b];[a][b]hstack[v]", "-map", "[v]", "-map", "0:a?", "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", p / "saida" / f"{nome}_lado.mp4")
    print("LADO A LADO:", p / "saida" / f"{nome}_lado.mp4")


def cmd_juntar(slug):
    p = proj(slug); cs = {k: v for k, v in ler(p, "cenas.json").items() if not k.startswith("_")}
    ordem = sorted(cs, key=lambda k: cs[k]["ini"])
    for nome, suf in (("final", "copia"), ("lado_final", "lado")):
        lst = TMP / "lista.txt"; arqs = [p / "saida" / f"{k}_{suf}.mp4" for k in ordem]
        falta = [a.name for a in arqs if not a.exists()]
        if falta: print("faltam:", falta, f"(rode som/lado)"); continue
        lst.write_text("".join(f"file '{a.as_posix()}'\n" for a in arqs), encoding="utf-8")
        ff("-f", "concat", "-safe", "0", "-i", lst, "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", p / "saida" / f"{slug}_{nome}.mp4")
        print("PRONTO:", p / "saida" / f"{slug}_{nome}.mp4")


def main():
    if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"): print(__doc__); return
    cmd = {"novo": cmd_novo, "dissecar": cmd_dissecar, "movimento": cmd_movimento, "quadro": cmd_quadro, "cena": cmd_cena, "medir": cmd_medir,
           "video": cmd_video, "som": cmd_som, "lado": cmd_lado, "juntar": cmd_juntar}.get(sys.argv[1])
    if not cmd: sys.exit(__doc__)
    cmd(*sys.argv[2:])


if __name__ == "__main__":
    main()
