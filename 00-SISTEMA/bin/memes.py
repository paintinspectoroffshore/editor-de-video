"""Biblioteca de memes em GIF (00-SISTEMA/assets/memes): pitada cômica dos vídeos. Regras: assets/memes/REGRAS.md; lista: INDICE.md.
  memes.py indexar                                # numera o _inbox (categoria_descricao[__humor].gif), gera sprites, INDICE.md e folhas
  memes.py listar [palavra]                       # nome | humor | onde já foi usado
  memes.py wiki "busca" [video|gif]               # procura no Wikimedia Commons (só CC0/PD/CC BY)
  memes.py pegar <nome> <humor> wiki "<Título.webm>" [inicio] [dur]
  memes.py pegar <nome> <humor> mixkit <slug-id> [inicio] [dur]
  memes.py pegar <nome> <humor> emoji <código unicode>       # Noto animado (Google, CC BY 4.0), fundo transparente
  memes.py pegar <nome> <humor> arquivo <caminho>            # GIF/MP4 seu (pasta _inbox): licença por sua conta
  memes.py folha                                  # _folhas/FOLHA_NN.jpg (40 por folha)
Cada meme = gifs/<nome>.gif (para você ver) + sprites/<nome>.webp (o vídeo usa este; quadros numa imagem só, render leve) + indice.json."""
import glob, io, json, math, os, re, subprocess, sys, tempfile, time, urllib.parse, urllib.request
from PIL import Image, ImageDraw

A = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "memes")
RAIZ = os.path.join(A, "..", "..", "..")
IDX = os.path.join(A, "indice.json")
UA = {"User-Agent": "generic-media-fetch/1.0"}
FPS, LADO, MAXQ = 12, 380, 36
for d in ("gifs", "sprites", "_inbox"):
    os.makedirs(os.path.join(A, d), exist_ok=True)


def indice():
    return json.load(open(IDX, encoding="utf8")) if os.path.exists(IDX) else {}


def get(url, t=60):
    for k in range(3):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=t).read()
        except Exception as e:
            err = e; time.sleep(min(90, int(getattr(e, "headers", {}).get("Retry-After") or 0) or 5 + 20 * k))
    raise SystemExit(f"erro ao baixar: {err}")


def api(**k):
    return json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(dict(action="query", format="json", **k))))


LIVRE = re.compile(r"(CC BY [0-9.]+$|CC0|Public domain|PDM)")
II = dict(prop="imageinfo", iiprop="url|size|mime|extmetadata", iiextmetadatafilter="LicenseShortName|Artist")


def wiki(q, tipo="video"):
    d = api(generator="search", gsrsearch=f"{q} filetype:{'video' if tipo == 'video' else 'bitmap filemime:image/gif'}", gsrnamespace=6, gsrlimit=30, **II)
    for p in sorted(d.get("query", {}).get("pages", {}).values(), key=lambda p: p["index"]):
        i = p["imageinfo"][0]; l = i["extmetadata"].get("LicenseShortName", {}).get("value", "?")
        if LIVRE.match(l) and i["size"] < 60e6: print(f"  {p['title'][5:]} | {l} | {i['size'] // 1024} KB | {i.get('duration', 0):.0f}s")


def quadros(b, ext, ini, dur):
    """-> lista de imagens RGBA; gif/webp pelo PIL (guarda transparência), vídeo pelo ffmpeg"""
    if ext in (".gif", ".webp", ".jpg", ".jpeg", ".png"):
        im = Image.open(io.BytesIO(b)); fs, t = [], 0.0; prox = ini
        for k in range(getattr(im, "n_frames", 1)):
            im.seek(k)
            while t >= prox - 1e-6 and len(fs) < MAXQ and t <= ini + dur:
                fs.append(im.convert("RGBA")); prox += 1 / FPS
            t += max(im.info.get("duration", 80), 20) / 1000
        return fs or [im.convert("RGBA")]
    with tempfile.TemporaryDirectory(dir=A) as d:
        f = os.path.join(d, "v" + ext); open(f, "wb").write(b)
        subprocess.run(["ffmpeg", "-v", "error", "-ss", str(ini), "-t", str(dur), "-i", f, "-vf", f"fps={FPS},scale='min({LADO},iw)':-2", "-frames:v", str(MAXQ), os.path.join(d, "q%03d.png")], check=True)
        return [Image.open(x).convert("RGBA").copy() for x in sorted(glob.glob(os.path.join(d, "q*.png")))]


def proximo():
    return max([int(m.group()) for f in os.listdir(os.path.join(A, "gifs")) if (m := re.match(r"\d+", f))] or [0]) + 1


def pegar(nome, humor, fonte, ref, ini="0", dur="3"):
    if not re.match(r"\d{3}_", nome): nome = f"{proximo():03d}_{nome}"
    if fonte == "wiki":
        p = next(iter(api(titles="File:" + ref, **II)["query"]["pages"].values())); i = p["imageinfo"][0]; m = i["extmetadata"]
        l = m.get("LicenseShortName", {}).get("value", "?")
        if not LIVRE.match(l): raise SystemExit(f"licença não serve: {l}")
        b, ext = get(i["url"], 180), os.path.splitext(i["url"].split("?")[0])[1].lower()
        c = dict(autor=re.sub("<.*?>", "", m.get("Artist", {}).get("value", "?")).strip()[:60], licenca=l, pagina=i["descriptionurl"])
    elif fonte == "mixkit":
        pag = f"https://mixkit.co/free-stock-video/{ref}/"; h = get(pag).decode("utf8", "ignore"); vid = ref.rsplit("-", 1)[-1]
        if not re.search(r"Mixkit (Stock Video )?Free License", h): raise SystemExit("Mixkit: página sem a licença livre (pode ser a restrita); não baixei")
        b, ext, c = get(f"https://assets.mixkit.co/videos/{vid}/{vid}-360.mp4"), ".mp4", dict(autor="Mixkit", licenca="Mixkit Free License (sem crédito)", pagina=pag)
    elif fonte == "emoji":
        b, ext, c = get(f"https://fonts.gstatic.com/s/e/notoemoji/latest/{ref}/512.webp"), ".webp", dict(autor="Google Noto Emoji", licenca="CC BY 4.0", pagina="https://googlefonts.github.io/noto-emoji-animation/")
    else:
        b, ext, c = open(ref, "rb").read(), os.path.splitext(ref)[1].lower(), dict(autor="arquivo do usuário", licenca="NÃO VERIFICADA", pagina=os.path.basename(ref))
    fs = quadros(b, ext, float(ini), float(dur))
    salvar(nome, humor, fs, c, fonte)
    escrever_indice()


def salvar(nome, humor, fs, c, fonte="", gif=True):
    """grava sprite + indice.json; gif=False preserva o GIF original que já está em gifs/"""
    if not fs: raise SystemExit("sem quadros")
    lado = 240 if fonte == "emoji" else 640 if len(fs) == 1 else LADO
    k = min(1, lado / max(fs[0].size)); w, h = max(2, round(fs[0].width * k)), max(2, round(fs[0].height * k))
    fs = [f.resize((w, h), Image.LANCZOS) for f in fs]
    alfa = min(f.getchannel("A").getextrema()[0] for f in fs[:3]) < 250
    cols = math.ceil(math.sqrt(len(fs) * h / w)) or 1; lin = math.ceil(len(fs) / cols)
    S = Image.new("RGBA", (cols * w, lin * h), (0, 0, 0, 0))
    for n, f in enumerate(fs): S.paste(f, (n % cols * w, n // cols * h))
    (S if alfa else S.convert("RGB")).save(os.path.join(A, "sprites", nome + ".webp"), quality=84, method=4)
    if gif:
        g = [f.resize((w * 2 // 3, h * 2 // 3)) for f in fs]
        fundo = [Image.alpha_composite(Image.new("RGBA", f.size, "white"), f).convert("P", palette=Image.ADAPTIVE, colors=96) for f in g]
        fundo[0].save(os.path.join(A, "gifs", nome + ".gif"), save_all=True, append_images=fundo[1:], duration=round(1000 / FPS), loop=0, optimize=True)
    d = indice(); d[nome] = dict(humor=humor, w=w, h=h, n=len(fs), cols=cols, fps=FPS, alfa=alfa, **c)
    json.dump(d, open(IDX, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    print("ok", nome, f"{w}x{h}", len(fs), "quadros", "transparente" if alfa else "")


def usos():
    u = {}
    for f in glob.glob(os.path.join(RAIZ, "PROJETOS", "*", "roteiro.json")):
        try:
            for i in json.load(open(f, encoding="utf8")).get("itens", []):
                if i.get("tipo") == "gif": u.setdefault(i["src"], set()).add(os.path.basename(os.path.dirname(f)).split("_", 1)[-1])
        except ValueError: pass
    return u


def listar(q=""):
    u = usos()
    for n, v in sorted(indice().items(), key=lambda x: (len(u.get(x[0], ())), x[0])):
        if q.lower() in (n + v["humor"]).lower(): print(f"{n} | {v['humor']} | {'transparente | ' if v['alfa'] else ''}{', '.join(u.get(n, [])) or 'nunca usado'}")


CATEGORIAS = dict(reacao="Reações de gente", desenho="Desenhos e cartoon", danca="Dança e comemoração", bicho="Bichos", classico="Clássicos antigos",
                  robo_filme="Robôs de filme", robo_comedia="Robôs: comédia", robo_ia="Robôs e IA: rostos", robo_real="Robôs reais", robo_tombo="Robôs: tombos", robo_danca="Robôs dançando",
                  engracado="Engraçados e virais", rindo="Rindo e zoando", raiva="Raiva", medo="Medo", susto="Susto", surpresa="Surpresa e choque", dor="Dor e sofrimento",
                  confuso="Confusão", vergonha="Vergonha e facepalm", interessante="Interessante", inteligente="Inteligente", comemoracao="Comemoração", trabalho="Trabalho")


def categoria(nome):
    s = re.sub(r"^\d+_", "", nome)
    return next((c for c in CATEGORIAS if s.startswith(c + "_")), "outros")


def escrever_indice():
    d = indice(); L = ["# Índice de memes", "", f"{len(d)} GIFs. Gerado por `memes.py indexar` (não editar à mão; humor se muda no indice.json). Regras: [REGRAS.md](REGRAS.md).",
                       "", "Selo **EN** = texto em inglês na imagem. GIF com logo ou nome sobreposto não entra (ver `_fora/`).", ""]
    for c, t in list(CATEGORIAS.items()) + [("outros", "Outros")]:
        itens = sorted(n for n in d if categoria(n) == c)
        if not itens: continue
        L += [f"## {t} (`{c}`) — {len(itens)}", "", "| Nº | Nome (usar no vídeo) | Quando usar | Selo | GIF |", "|---|---|---|---|---|"]
        L += [f"| {n[:3]} | `{n}` | {d[n]['humor']} | {d[n].get('selo', '')} | [ver](gifs/{n}.gif) |" for n in itens] + [""]
    open(os.path.join(A, "INDICE.md"), "w", encoding="utf8").write(chr(10).join(L))


def indexar():
    for f in sorted(glob.glob(os.path.join(A, "_inbox", "*.gif"))):
        base, _, humor = os.path.splitext(os.path.basename(f))[0].partition("__")
        nome = f"{proximo():03d}_" + re.sub(r"[^a-z0-9]+", "_", base.lower()).strip("_")
        os.rename(f, os.path.join(A, "gifs", nome + ".gif"))
        if humor: d = indice(); d[nome] = dict(humor=humor); json.dump(d, open(IDX, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    for f in sorted(glob.glob(os.path.join(A, "gifs", "*.gif"))):
        nome = os.path.splitext(os.path.basename(f))[0]; v = indice().get(nome, {})
        if "w" in v and os.path.exists(os.path.join(A, "sprites", nome + ".webp")): continue
        c = dict(autor=v.get("autor", "?"), licenca=v.get("licenca", "NÃO VERIFICADA"), pagina=v.get("pagina", "?"))
        if v.get("selo"): c["selo"] = v["selo"]
        salvar(nome, v.get("humor", "sem descrição"), quadros(open(f, "rb").read(), ".gif", 0, 3), c, gif=False)
    escrever_indice(); folha()


def folha():
    d = sorted(indice().items()); P = os.path.join(A, "_folhas"); os.makedirs(P, exist_ok=True)
    for x in glob.glob(os.path.join(P, "*.jpg")): os.remove(x)
    for s in range(0, len(d), 40):
        T = Image.new("RGB", (8 * 220, 5 * 200), "white")
        for k, (nome, v) in enumerate(d[s:s + 40]):
            S = Image.open(os.path.join(A, "sprites", nome + ".webp")).convert("RGBA"); m = v["n"] // 2
            f = S.crop((m % v["cols"] * v["w"], m // v["cols"] * v["h"], (m % v["cols"] + 1) * v["w"], (m // v["cols"] + 1) * v["h"])); f.thumbnail((214, 178))
            T.paste(f, (k % 8 * 220, k // 8 * 200 + 16), f); ImageDraw.Draw(T).text((k % 8 * 220 + 2, k // 8 * 200 + 2), nome[:34], fill="red")
        T.save(os.path.join(P, f"FOLHA_{s // 40 + 1:02d}.jpg"), quality=82)
    print(len(d), "memes")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 2: sys.exit(__doc__)
    dict(listar=listar, wiki=wiki, pegar=pegar, folha=folha, indexar=indexar)[sys.argv[1]](*sys.argv[2:])
