"""Fotos livres (CC0/PD/CC BY) pelo Openverse (Flickr, Wikimedia, StockSnap...). Autorizado baixar sem pedir (29/11/2026).
  python 00-Sistema/01-Bin/fotos.py buscar <arq.json> nome="busca" nome2="busca 2" ...   # lista 5 opções de cada, evita as já usadas em outros vídeos
  python 00-Sistema/01-Bin/fotos.py baixar <arq.json> <pasta_orig> nome:0 nome2:3 ...     # baixa, grava creditos.json (ACRESCENTA) e _folha.png
  python 00-Sistema/01-Bin/fotos.py viavel <arq.json> <pasta> nome="busca" ...            # RÁPIDO (07/12/2026): Openverse + Wikimedia em paralelo,
       BY/BY-SA inclusas, veredito por item e folha de miniaturas <pasta>/_candidatas.jpg (escolha nome:i e rode baixar)
Depois: python -I 00-Sistema/01-Bin/recortar.py <pasta_orig> <assets/fotos> nome ...  e  creditos linha: fotos.py creditos <creditos-fotos.json>"""
import glob, io, json, os, sys, time, urllib.parse, urllib.request
UA = {"User-Agent": "generic-media-search/1.0"}
RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")


def usadas():
    u = set()
    for f in glob.glob(os.path.join(RAIZ, "04-Projetos", "*", "creditos-fotos.json")):
        try: d = json.loads(open(f, "rb").read().decode("utf8"))
        except UnicodeDecodeError: d = json.loads(open(f, "rb").read().decode("cp1252", "replace"))  # arquivo salvo fora do utf-8: não derruba a busca
        for v in (d.values() if isinstance(d, dict) else d):
            if isinstance(v, dict): u.add(v.get("pagina"))
    return u


def get(url, n=3, timeout=15):
    for t in range(n):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout).read()
        except Exception as e:  # 429 (Wikimedia) espera mais: o fotógrafo não precisa esperar 25 s à mão
            err = e; time.sleep((12 if "429" in str(e) else 3) * (t + 1))
    print("   erro:", err); return None


def buscar(arq, pares):
    R = json.load(open(arq)) if os.path.exists(arq) else {}; ja = usadas()
    for par in [x for x in pares if not x.startswith("--")]:
        k, v = par.split("=", 1)
        b = get("https://api.openverse.org/v1/images/?" + urllib.parse.urlencode(dict(q=v, license="cc0,pdm,by,by-sa", page_size=8)))
        if not b: continue
        R[k] = [x for x in json.loads(b)["results"] if x["foreign_landing_url"] not in ja][:5]
        print("##", k)
        for i, x in enumerate(R[k]): print("  ", i, (x["title"] or "")[:46], "|", x["license"], "|", (x["creator"] or "")[:24], "|", x["width"], x["height"])
        time.sleep(.5)
    json.dump(R, open(arq, "w"))


LIC_OK = ("cc0", "public domain", "pd", "cc by", "cc-by", "pdm", "no restrictions")


def _commons(q, n=8):
    """Wikimedia Commons (1 consulta por vez: em paralelo dá 429)"""
    b = get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(dict(action="query", format="json", generator="search",
            gsrsearch=q + " filetype:bitmap", gsrnamespace=6, gsrlimit=n, prop="imageinfo", iiprop="url|size|extmetadata", iiurlwidth=320)), 2)
    out = []
    for pg in (json.loads(b).get("query", {}).get("pages", {}) if b else {}).values():
        ii = (pg.get("imageinfo") or [{}])[0]; m = ii.get("extmetadata", {}); lic = (m.get("LicenseShortName", {}).get("value") or "").strip()
        if not lic or not lic.lower().startswith(LIC_OK) or "nc" in lic.lower().split("-") or "nd" in lic.lower(): continue
        import re as _re
        autor = _re.sub(r"<[^>]+>", "", m.get("Artist", {}).get("value", "") or "?").strip()[:60]
        v = lic.lower().replace("cc ", "").replace("cc-", "").split()
        out.append(dict(title=pg["title"].replace("File:", "")[:80], creator=autor, license=v[0] if v else lic, license_version=v[1] if len(v) > 1 else "",
                        url=ii.get("url"), thumbnail=ii.get("thumburl"), foreign_landing_url=ii.get("descriptionurl"), width=ii.get("width"), height=ii.get("height"), fonte="commons"))
    return out


def _openverse(q):
    b = get("https://api.openverse.org/v1/images/?" + urllib.parse.urlencode(dict(q=q, license="cc0,pdm,by,by-sa", page_size=10)), 2)
    return [dict(x, fonte="openverse") for x in (json.loads(b)["results"] if b else [])]


def viavel(arq, pasta, pares):
    """triagem de viabilidade ANTES de baixar: o fotógrafo do vídeo 91 levou 17 min caçando foto que não existe livre"""
    from concurrent.futures import ThreadPoolExecutor
    from PIL import Image, ImageDraw
    ja = usadas(); pares = [x.split("=", 1) for x in pares if "=" in x and not x.startswith("--")]
    with ThreadPoolExecutor(4) as ex: ov = dict(zip([k for k, _ in pares], ex.map(lambda kv: _openverse(kv[1]), pares)))
    R = json.load(open(arq)) if os.path.exists(arq) else {}
    for k, q in pares:
        nomes = [w.lower() for w in q.split() if w[:1].isupper()]  # nome próprio na busca (Hormuz, Sarandi): título tem que ter
        cm = _commons(q)
        if nomes: cm += _commons(" ".join(w for w in q.split() if w[:1].isupper()), 12)  # Commons faz E de todas as palavras: tenta só o nome
        vistos = set(); lst = []
        for x in cm + ov[k]:  # Commons primeiro: costuma ter a foto do lugar/evento real
            if x["foreign_landing_url"] in ja or x["foreign_landing_url"] in vistos or not x.get("url"): continue
            if (x.get("width") or 0) < 500: continue
            vistos.add(x["foreign_landing_url"]); lst.append(x)
        if nomes:
            bate = [x for x in lst if any(w in (x["title"] or "").lower() for w in nomes)]
            if len(bate) < len(lst): print(f"   ({len(lst) - len(bate)} descartadas sem {'/'.join(nomes)} no título)")
            lst = bate
        R[k] = lst[:6]
        n = len(R[k]); v = "✅ foto livre" if n >= 3 else "🔸 pouca opção: confira a folha; se nada servir, print BR" if n else "❌ sem foto livre: print BR (capturar.mjs) ou cartão/traço/pixel nosso"
        print(f"## {k} ({q}): {n} → {v}")
        for i, x in enumerate(R[k]): print(f"   {i} {(x['title'] or '')[:44]} | {x['license']} {x.get('license_version') or ''} | {x['fonte']} | {x['width']}x{x['height']}")
    json.dump(R, open(arq, "w"))
    def mini(x):
        b = get(x.get("thumbnail") or x["url"], 1)
        try: im = Image.open(io.BytesIO(b)).convert("RGB"); im.thumbnail((230, 170)); return im
        except Exception: return None
    tarefas = [(k, i, x) for k, _ in pares for i, x in enumerate(R[k])]
    with ThreadPoolExecutor(6) as ex: ims = list(ex.map(lambda t: mini(t[2]), tarefas))
    linhas = [k for k, _ in pares]; T = Image.new("RGB", (6 * 240 + 10, max(1, len(linhas)) * 200), "white"); D = ImageDraw.Draw(T)
    for (k, i, x), im in zip(tarefas, ims):
        r = linhas.index(k); X, Y = 10 + i * 240, r * 200
        if im: T.paste(im, (X, Y + 22))
        D.text((X, Y + 4), f"{k}:{i}", fill="red")
    for r, k in enumerate(linhas):
        if not R[k]: D.text((10, r * 200 + 80), f"{k}: SEM FOTO LIVRE -> print BR ou cartão nosso", fill="red")
    os.makedirs(pasta, exist_ok=True); T.save(os.path.join(pasta, "_candidatas.jpg"), quality=80)
    print("folha:", os.path.join(pasta, "_candidatas.jpg"), "→ escolha e rode: fotos.py baixar", arq, "<pasta>/_orig nome:i ...")


def baixar(arq, out, pares):
    os.makedirs(out, exist_ok=True)
    from PIL import Image, ImageDraw
    R = json.load(open(arq)); cj = os.path.join(out, "creditos.json"); cred = json.load(open(cj, encoding="utf8")) if os.path.exists(cj) else {}; ims = []
    from concurrent.futures import ThreadPoolExecutor
    pp = [x for x in pares if not x.startswith("--")]

    def _um(par):  # baixa em paralelo (timeout 15 s, 2 tentativas); se o original travar, cai na miniatura da fonte
        k, i = par.rsplit(":", 1); x = R[k][int(i)]
        b = get(x["url"], 2) if x.get("url") else None
        if not b and x.get("thumbnail") and x["thumbnail"] != x.get("url"):
            print("   original falhou, usando miniatura:", k); b = get(x["thumbnail"], 2)
        return k, i, x, b
    with ThreadPoolExecutor(max_workers=4) as ex:
        res = list(ex.map(_um, pp))
    for k, i, x, b in res:
        n = k if k not in cred else k + i
        if not b: print("falta", k); continue
        im = Image.open(io.BytesIO(b)).convert("RGB"); im.thumbnail((1100, 1100)); im.save(f"{out}/{n}.jpg", quality=90)  # ≤1100 px: o motor nunca usa mais
        cred[n] = dict(titulo=x["title"], autor=x["creator"], licenca=(x["license"] + " " + (x["license_version"] or "")).upper(), pagina=x["foreign_landing_url"]); ims.append(n)
        json.dump(cred, open(cj, "w", encoding="utf8"), ensure_ascii=False, indent=1)  # grava a cada foto pronta
    json.dump(cred, open(cj, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    T = Image.new("RGB", (7 * 240, (len(ims) + 6) // 7 * 230), "white")
    for i, k in enumerate(ims):
        im = Image.open(f"{out}/{k}.jpg"); im.thumbnail((236, 210)); T.paste(im, (i % 7 * 240, i // 7 * 230 + 16)); ImageDraw.Draw(T).text((i % 7 * 240, i // 7 * 230), k, fill="red")
    T.save(out + "/_folha.png"); print(len(ims), "fotos")


def creditos(f, pasta=None):
    d = json.load(open(f, encoding="utf8")); g = {}
    m = os.path.join(os.path.dirname(f), "creditos-memes.json")
    if os.path.exists(m):
        for v in json.load(open(m, encoding="utf8")).values():
            if "Mixkit" not in v["licenca"]: g.setdefault(v["licenca"], []).append(v["autor"])
    for k, v in d.items():
        if pasta and not any(os.path.exists(os.path.join(pasta, n)) for n in (k + ".png", k + ".jpg", "p_" + k + ".jpg")): continue
        g.setdefault(v["licenca"], []).append((v["autor"] or "?").split(" from ")[0])
    print("Fotos (recortadas e com cor ajustada). " + " ".join(f"{l}: {', '.join(dict.fromkeys(a))}." for l, a in g.items()))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    c, a = sys.argv[1], sys.argv[2:]
    {"viavel": lambda: viavel(a[0], a[1], a[2:]), "buscar": lambda: buscar(a[0], a[1:]), "baixar": lambda: baixar(a[0], a[1], a[2:]), "creditos": lambda: creditos(*a)}[c]()
