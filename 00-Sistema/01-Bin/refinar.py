"""REFINAR: copiar um vídeo de referência em rodadas medidas, até não sobrar desvio que dê para fechar. Skill: refinar-copia.
Serve a qualquer motor (SinalNeon, CopiaMotion, Reel3D, Remotion, joao.py): só precisa da referência e do nosso vídeo (ou quadros soltos).

Uso (python 00-Sistema/01-Bin/refinar.py ...):
  iniciar <slug> <url|ref.mp4>      baixa e disseca a ref., grava POST.md (legenda e créditos do post), quadros grandes e 1 par por cena
                                    (projeto que já existe: só liga a referência a ele)
  rodada <slug> [--quadros pasta] [--video x.mp4] ["o que mudou"]
                                    REFERÊNCIA | GERADO | DIFERENÇA + nota e conselho por par, e compara com a melhor rodada
  ciclo <slug> ["o que mudou"] [--so 2,6] [--motor Cartum3D]
                                    O RÁPIDO: renderiza só os pares pedidos, mede tudo em paralelo e entrega UMA folha (refino/ciclo.jpg)
  zoom <slug> <par> [x0 y0 x1 y1]   recortes em tamanho real, lado a lado. Sem caixa (frações 0 a 1): as 3 zonas que mais diferem
  passagens <slug> [--video x.mp4]  4 quadros em volta de cada instante mais agitado (choques e bordas só aparecem ali)
  folha <slug> [--quadros pasta]    folha limpa para o dono: REFERÊNCIA x GERADO, com Igual e Falta -> previa/_COMPARACAO_N.jpg
  fechar <slug>                     trava: confere as regras de aprovação; passou = folha do dono + apaga as imagens de trabalho

<projeto>/comparar.json  [{"ref": 3.4, "nosso": 4.6, "titulo": "...", "igual": "...", "falta": "..."}]   tempos em segundos
<projeto>/refino.json    {"ref": "caminho do mp4", "ignorar": [[x0, y0, x1, y1]]}   caixas fora da medida (legenda traduzida, avatar)
"""
import json, re, shutil, subprocess, sys, time
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

AQUI = Path(__file__).resolve().parent; RAIZ = AQUI.parents[1]; sys.path.insert(0, str(AQUI))
import pastas  # noqa: E402
import copiamotion as cm  # noqa: E402  (medidas, notas e conselhos: a mesma régua do estilo 115)

sys.stdout.reconfigure(encoding="utf-8")
PROJ, PRONTOS = RAIZ / "04-Projetos", RAIZ / "06-Videos-Prontos"
MIN_RODADAS, QUEDA, PLATO = 3, 3, 1.0   # rodadas mínimas · queda tolerada por par · ganho que ainda vale outra rodada
FT = lambda tam, b=True: ImageFont.truetype("C:/Windows/Fonts/" + ("arialbd.ttf" if b else "arial.ttf"), tam)


def achar(slug): return cm.proj(slug)
def ler(f, padrao): return json.loads(f.read_text(encoding="utf-8")) if f.exists() else padrao
def gravar(f, d): f.parent.mkdir(parents=True, exist_ok=True); f.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")


def opcoes(a):
    """separa --chave valor do resto"""
    o, r, i = {}, [], 0
    while i < len(a):
        if a[i].startswith("--"):
            if i + 1 >= len(a): sys.exit(f"✗ {a[i]} precisa de um valor")
            o[a[i][2:]] = a[i + 1]; i += 2
        else: r.append(a[i]); i += 1
    return o, r


def config(d):
    c = ler(d / "refino.json", {}); ref = Path(c.get("ref", "ref.mp4")); ref = ref if ref.is_absolute() else next((x for x in (d / ref, RAIZ / ref) if x.exists()), d / ref)
    if not ref.exists(): sys.exit(f"✗ referência não encontrada: {ref}\n  ligue com: refinar.py iniciar {pastas.slug_de(d.name)} <url|ref.mp4>")
    return c, ref


def pares(d):
    P = ler(d / "comparar.json", [])
    if not P: sys.exit(f"✗ falta {d / 'comparar.json'} (1 par por cena)")
    ruins = [i + 1 for i, c in enumerate(P) if c.get("nosso") is None]
    if ruins: sys.exit(f"✗ pares sem o tempo 'nosso': {ruins} (em que segundo do nosso vídeo a cena faz a mesma função?)")
    return P


def nosso_video(d, o):
    if "video" in o: v = Path(o["video"])
    else:
        C = [*PRONTOS.glob(f"*-{pastas.slug_de(d.name)}.mp4"), *[x for x in (d / "previa/rascunho.mp4", d / f"saida/{pastas.slug_de(d.name)}_final.mp4") if x.exists()]]
        v = max(C, key=lambda x: x.stat().st_mtime) if C else None
    if not v or not v.exists(): sys.exit("✗ nosso vídeo não encontrado: renderize um rascunho, ou use --video x.mp4 / --quadros pasta")
    return v


def quadro(src, t):
    c = cv2.VideoCapture(str(src)); fps, n = c.get(5) or 30, int(c.get(7)); c.set(1, max(0, min(n - 1, round(t * fps)))); ok, a = c.read(); c.release()
    if not ok: sys.exit(f"✗ sem quadro em {t}s de {src}")
    return Image.fromarray(cv2.cvtColor(a, cv2.COLOR_BGR2RGB))


def quadro_ref(d, ref, t):
    """quadro da referência com cache em disco: procurar no vídeo custa ~0,5 s por quadro"""
    f = d / "refino/ref" / f"{ref.stat().st_mtime_ns}_{t:07.2f}.png"
    if not f.exists(): f.parent.mkdir(parents=True, exist_ok=True); quadro(ref, t).save(f, compress_level=1)
    return Image.open(f).convert("RGB")


def _tarefa(a):
    r, n, caixas = a; return medir(r, n, caixas)


def do_par(d, o):
    """função que devolve o NOSSO quadro de um par: da pasta de quadros (nome com o tempo) ou do vídeo"""
    if "quadros" not in o: v = nosso_video(d, o); print("nosso:", v); return lambda t: quadro(v, t)
    q = Path(o["quadros"]); Q = {float(m[-1]): f for f in q.glob("*.*") if f.suffix.lower() in (".jpg", ".png") and (m := re.findall(r"\d+\.\d+", f.stem))}
    if not Q: sys.exit(f"✗ {q}: nenhum quadro com o tempo no nome (ex.: t004.60.jpg)")
    def pega(t):
        k = min(Q, key=lambda x: abs(x - t))
        return Image.open(Q[k]).convert("RGB") if abs(k - t) <= .06 else None
    return pega


def alinhamento(r, n):
    """quanto deslocar e escalar o NOSSO para cair em cima da ref. (bordas borradas, busca grossa). None = já está no lugar"""
    L = 160; A = round(r.height * L / r.width)
    def bordas(im):
        g = np.asarray(im.convert("L").resize((L, A), Image.LANCZOS), np.float32); e = cv2.magnitude(cv2.Sobel(g, 5, 1, 0), cv2.Sobel(g, 5, 0, 1)); return cv2.GaussianBlur(np.sqrt(e), (0, 0), 2)
    R, N = bordas(r), bordas(n); M = 22; P = cv2.copyMakeBorder(R, M, M, M, M, cv2.BORDER_CONSTANT, value=0); base = melhor = None
    if N.std() < 1 or R.std() < 1: return None
    for s in np.arange(.8, 1.2501, .025):
        W = cv2.warpAffine(N, np.float32([[s, 0, L / 2 * (1 - s)], [0, s, A / 2 * (1 - s)]]), (L, A)); m = cv2.matchTemplate(P, W, cv2.TM_CCOEFF_NORMED); _, v, _, (x, y) = cv2.minMaxLoc(m)
        if abs(s - 1) < .001: base = float(m[M, M])
        if melhor is None or v > melhor[0]: melhor = (v, s, x - M, y - M)
    v, s, dx, dy = melhor; k = r.width / L
    if v - base < .03 or v < .35: return None   # ganho pequeno ou cenas sem correspondência: não inventar conselho
    c = []
    if abs(s - 1) >= .024: c.append(f"{'aumentar' if s > 1 else 'diminuir'} {abs(s - 1) * 100:.0f}%")
    if abs(dx) >= 2: c.append(f"{'direita' if dx > 0 else 'esquerda'} {abs(dx) * k:.0f}px")
    if abs(dy) >= 2: c.append(f"{'descer' if dy > 0 else 'subir'} {abs(dy) * k:.0f}px")
    return ", ".join(c) or None


def preparar(im, tam, caixas):
    im = im.convert("RGB").resize(tam, Image.LANCZOS); q = ImageDraw.Draw(im)
    for x0, y0, x1, y1 in caixas: q.rectangle((x0 * tam[0], y0 * tam[1], x1 * tam[0], y1 * tam[1]), fill=(18, 18, 18))
    return im


def medir(r, n, caixas):
    tam = (540, round(540 * r.height / r.width)); r, n = preparar(r, tam, caixas), preparar(n, tam, caixas); a, b = cm._medidas(r), cm._medidas(n); t = cm._notas(a, b); e = max(0, cm._ssim(r, n)) * 100
    al = alinhamento(r, n); k = 1080 / 540
    if al: al = re.sub(r"(\d+)px", lambda m: f"{int(int(m[1]) * k)}px", al)
    return round(.55 * t["total"] + .45 * e), dict(estrutura=round(e), composicao=t["comp"], cor=t["cor"], textura=t["text"], nitidez=t["nit"]), ([f"no quadro todo: {al}"] if al else []) + [x for x in cm._conselhos(a, b) if not (al and x == "ok")], cm._mapa(r, n)


# ---------------- comandos
def iniciar(slug, ref):
    existe = [x for x in PROJ.iterdir() if x.is_dir() and pastas.slug_de(x.name) == slug]
    if not existe: cm.cmd_novo(slug, ref); d = achar(slug)
    else:
        d = existe[0]
        if re.match(r"https?://", ref):
            if not (d / "ref.mp4").exists(): subprocess.run(["yt-dlp", "-q", "--no-warnings", "-o", str(d / "ref.%(ext)s"), "--remux-video", "mp4", ref], check=True)
            (d / "link_ref.txt").write_text(ref, encoding="utf-8")
        elif not Path(ref).exists(): sys.exit(f"✗ não achei {ref}")
    local = d / "ref.mp4"; c = ler(d / "refino.json", {})
    if local.exists(): c["ref"] = "ref.mp4"
    else:
        f = Path(ref).resolve(); c["ref"] = f.relative_to(RAIZ).as_posix() if f.is_relative_to(RAIZ) else str(f)
    c.setdefault("ignorar", []); gravar(d / "refino.json", c); _, v = config(d)
    if re.match(r"https?://", ref):   # o post costuma dar os créditos das fotos, as fontes e os fatos
        s = subprocess.run(["yt-dlp", "--skip-download", "--no-warnings", "-J", ref], capture_output=True, text=True, encoding="utf-8").stdout
        try: j = json.loads(s)
        except ValueError: j = {}
        (d / "POST.md").write_text(f"# Post da referência\n\n{ref}\nAutor: {j.get('uploader')} · música: {j.get('track') or 'áudio do autor'}\n\nProcure aqui: créditos de foto, fontes, fatos e limites do assunto.\n\n{j.get('description') or '(legenda não veio: abra o link no navegador e cole aqui)'}\n", encoding="utf-8"); print("LEIA:", d / "POST.md")
    if not (d / "comparar.json").exists():
        fi = cm.ficha_video(v); T = [0.0] + sorted(float(x) for x in _fronteiras(d, v)) + [fi["duracao"]]; G = d / "dissecar/grandes"; G.mkdir(parents=True, exist_ok=True); P = []
        for a, b in zip(T, T[1:]):
            if b - a < .5: continue
            t = round(a + (b - a) * .6, 2); quadro(v, t).save(G / f"t{t:06.2f}.jpg", quality=95); P.append({"ref": t, "nosso": None, "titulo": f"Cena {len(P) + 1}", "igual": "", "falta": ""})
        gravar(d / "comparar.json", P); print(f"{len(P)} cenas · quadros em tamanho real: {G}\nPRÓXIMO: olhe cada quadro, dê título pela FUNÇÃO da cena e preencha o 'nosso' em comparar.json")
    print("referência:", v)


def _fronteiras(d, v):
    """cortes secos; sem corte (câmera contínua), pausas da fala; sem fala, de 3 em 3 s"""
    o = subprocess.run(["ffmpeg", "-i", str(v), "-vf", "select='gt(scene,0.2)',showinfo", "-an", "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr; c = []
    for t in (float(x) for x in re.findall(r"pts_time:([0-9.]+)", o)):
        if not c or t - c[-1] > .5: c.append(round(t, 2))
    D = cm.ficha_video(v)["duracao"]
    if len(c) >= D / 12: return c
    w = ler(d / "dissecar/palavras.json", []); u = 0.0; c = []
    for a, b in zip(w, w[1:]):
        m = (a["f"] + b["t"]) / 2
        if b["t"] - a["f"] > .25 and m - u >= 2.5: c.append(round(m, 2)); u = m
    return c or [round(x, 2) for x in np.arange(3, D - 1, 3)]


def rodada(slug, *a):
    o, resto = opcoes(list(a)); d = achar(slug); c, ref = config(d); P = pares(d); pega = do_par(d, o); H = ler(d / "refino/historico.json", []); N = len(H) + 1; L = 400
    melhor = {}; ant = H[-1]["notas"] if H else {}
    for h in H:
        for k, v in h["notas"].items(): melhor[k] = max(melhor.get(k, 0), v)
    tiras, notas, piorou = [], {}, []; B = [(quadro_ref(d, ref, x["ref"]), pega(x["nosso"])) for x in P]; V = [(r, n, c.get("ignorar", [])) for r, n in B if n is not None]
    if "so" in o: alvo = {int(k) for k in o["so"].split(",")}; B = [(r, n if i in alvo else None) for i, (r, n) in enumerate(B, 1)]; V = [(r, n, c.get("ignorar", [])) for r, n in B if n is not None]
    if len(V) > 2:
        with ProcessPoolExecutor(min(4, len(V))) as ex: M = iter(list(ex.map(_tarefa, V)))
    else: M = map(_tarefa, V)
    print(f"RODADA {N}" + (f" · {' '.join(resto)}" if resto else ""))
    for i, x in enumerate(P, 1):
        r, n = B[i - 1]
        if n is None: print(f"{i:>2}. {x['titulo']}: sem quadro nesta rodada (fica a nota anterior)"); continue
        nota, det, cons, mapa = next(M); k = x["titulo"]; notas[k] = nota; dif = f"{nota - ant[k]:+d}" if k in ant else "nova"
        if nota < melhor.get(k, 0) - QUEDA: piorou.append(f"{i}. {k} ({melhor[k]} → {nota})")
        print(f"{i:>2}. {k[:34]:34} nota {nota:>3} ({dif}) | " + " ".join(f"{q} {v}" for q, v in det.items()) + " | " + "; ".join(cons))
        A = round(L * r.height / r.width); t = Image.new("RGB", (L * 3 + 40, A + 130), (236, 238, 240)); q = ImageDraw.Draw(t); q.text((10, 8), f"{i}. {k}  ·  nota {nota} ({dif})", fill=(20, 24, 28), font=FT(26))
        for j, (nome, im, cor) in enumerate(((f"REFERÊNCIA {x['ref']}s", r, (42, 120, 240)), (f"GERADO {x['nosso']}s", n, (70, 130, 20)), ("DIFERENÇA", mapa, (90, 90, 90)))): z = 10 + j * (L + 10); q.rectangle((z, 44, z + L, 74), fill=cor); q.text((z + 8, 48), nome, fill="white", font=FT(20)); t.paste(im.convert("RGB").resize((L, A), Image.LANCZOS), (z, 74))
        q.text((10, A + 80), "; ".join(cons)[:118], fill=(150, 60, 20), font=FT(19, False)); q.text((10, A + 104), "vermelho = nosso mais claro · azul = nosso mais escuro", fill=(110, 110, 110), font=FT(16, False)); tiras.append(t)
    if not notas: sys.exit("✗ nenhum par medido")
    f = d / "refino"; f.mkdir(exist_ok=True)
    if o.get("folha") == "1":   # ciclo: tudo numa imagem só
        co = 2 if len(tiras) > 1 else 1; li = -(-len(tiras) // co); im = Image.new("RGB", (tiras[0].width * co, tiras[0].height * li), (236, 238, 240)); [im.paste(t, (j % co * t.width, j // co * t.height)) for j, t in enumerate(tiras)]
        if im.height > 2600: im = im.resize((round(im.width * 2600 / im.height), 2600), Image.LANCZOS)
        im.save(f / "ciclo.jpg", quality=90); print("LEIA:", f / "ciclo.jpg"); tiras = []
    for x in f.glob("rodada*.jpg"):
        if int(re.search(r"rodada(\d+)", x.name)[1]) < N - 1: x.unlink()   # só a atual e a anterior
    for k in range(0, len(tiras), 2):
        g = tiras[k:k + 2]; im = Image.new("RGB", (g[0].width * len(g), g[0].height), (236, 238, 240)); [im.paste(t, (j * g[0].width, 0)) for j, t in enumerate(g)]; s = f / f"rodada{N:02d}_{k // 2 + 1}.jpg"; im.save(s, quality=90); print("LEIA:", s)
    todas = {**{x["titulo"]: ant[x["titulo"]] for x in P if x["titulo"] in ant}, **notas}; med = float(np.mean(list(todas.values()))); H.append({"rodada": N, "mudou": " ".join(resto), "media": round(med, 1), "notas": todas, "completa": len(notas) == len(P), "fonte": "quadros" if "quadros" in o else nosso_video(d, o).name, "piorou": piorou}); gravar(f / "historico.json", H)
    T = [x["titulo"] for x in P]; (f / "HISTORICO.md").write_text("# Rodadas de refinamento\n\n| Rodada | Média | " + " | ".join(T) + " | O que mudou |\n|" + "---|" * (len(T) + 3) + "\n" + "\n".join(f"| {h['rodada']} | {h['media']} | " + " | ".join(str(h["notas"].get(k, "")) for k in T) + f" | {h['mudou']} |" for h in H) + "\n", encoding="utf-8")
    print(f"MÉDIA {med:.1f}" + (f" ({med - H[-2]['media']:+.1f})" if len(H) > 1 else "") + " · atacar primeiro: " + ", ".join(sorted(notas, key=notas.get)[:3]))
    if piorou: print("⚠️ PIOROU (desfaça ou corrija antes de seguir): " + "; ".join(piorou))
    print("A nota aponta onde olhar; quem aprova é o olho no zoom. Próximo: refinar.py zoom <slug> <par>")


def ciclo(slug, *a):
    """render + medida + 1 folha, num comando. Motores que aceitam quadro solto por tempo entram em MOTORES"""
    t0 = time.time(); o, resto = opcoes(list(a)); d = achar(slug); P = pares(d); alvo = [int(k) for k in o["so"].split(",")] if "so" in o else range(1, len(P) + 1); m = o.get("motor", "Cartum3D")
    MOTORES = {"Cartum3D": (d / "quadros.js", lambda T: ["node", str(RAIZ / "01-Ferramentas/07-Cartum3D/render.mjs"), str(d), "quadros", *T])}
    if m not in MOTORES or not MOTORES[m][0].exists(): sys.exit(f"✗ ciclo renderiza {', '.join(MOTORES)} (projeto com quadros.js). Outro motor: renderize os quadros e use rodada --quadros")
    r = subprocess.run(MOTORES[m][1]([str(P[k - 1]["nosso"]) for k in alvo]), capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode: sys.exit("✗ render falhou:\n" + "\n".join(x for x in (r.stdout + r.stderr).splitlines() if "X3595" not in x)[-1800:])
    t1 = time.time(); rodada(slug, *resto, "--quadros", str(d / "previa/quadros"), "--folha", "1", *(["--so", o["so"]] if "so" in o else [])); print(f"⏱ render {t1 - t0:.0f} s · medida {time.time() - t1:.0f} s")


def zoom(slug, par, *cx):
    o, cx = opcoes(list(cx)); d = achar(slug); c, ref = config(d); x = pares(d)[int(par) - 1]; r, n = quadro(ref, x["ref"]), do_par(d, o)(x["nosso"])
    if n is None: sys.exit("✗ esse par não está na pasta de quadros")
    n = n.resize(r.size, Image.LANCZOS); W, A = r.size
    if cx: C = [tuple(float(v) for v in cx[:4])]
    else:   # maior diferença de cor local + de detalhe local
        tam = (270, round(270 * A / W)); a, b = (cm._lab(np.asarray(preparar(i, tam, c.get("ignorar", [])), np.float64)) for i in (r, n)); e = cv2.GaussianBlur(np.sqrt(((a - b) ** 2).sum(-1)).astype(np.float32), (0, 0), 14); C = []; lw, lh = .4, .4 * W / A
        for _ in range(3):
            _, v, _, (px, py) = cv2.minMaxLoc(e)
            if v < 1.5: break
            x0, y0 = min(max(px / tam[0] - lw / 2, 0), 1 - lw), min(max(py / tam[1] - lh / 2, 0), 1 - lh); C.append((x0, y0, x0 + lw, y0 + lh)); e[int(y0 * tam[1]):int((y0 + lh) * tam[1]) + 1, int(x0 * tam[0]):int((x0 + lw) * tam[0]) + 1] = 0
        if not C: print("sem diferença relevante neste par"); return
    L = 620; linhas = []
    for x0, y0, x1, y1 in C:
        k = (int(x0 * W), int(y0 * A), int(x1 * W), int(y1 * A)); h = round(L * (k[3] - k[1]) / (k[2] - k[0])); t = Image.new("RGB", (L * 2 + 10, h + 30), (236, 238, 240)); q = ImageDraw.Draw(t); cx_ = f"{x0:.2f} {y0:.2f} {x1:.2f} {y1:.2f}"
        for j, (nome, im, cor) in enumerate((("REFERÊNCIA", r, (42, 120, 240)), ("GERADO", n, (70, 130, 20)))): z = j * (L + 10); q.rectangle((z, 0, z + L, 30), fill=cor); q.text((z + 8, 4), f"{nome}  [{cx_}]", fill="white", font=FT(18)); t.paste(im.crop(k).resize((L, h), Image.LANCZOS), (z, 30))
        linhas.append(t)
    im = Image.new("RGB", (L * 2 + 10, sum(t.height + 10 for t in linhas)), (236, 238, 240)); y = 0
    for t in linhas: im.paste(t, (0, y)); y += t.height + 10
    s = d / "refino" / f"zoom_{int(par):02d}.jpg"; s.parent.mkdir(exist_ok=True); im.save(s, quality=94); print("LEIA:", s, "· compare: forma, quina, espessura, textura, brilho, sombra, cor, rótulo")


def passagens(slug, *a):
    o, _ = opcoes(list(a)); d = achar(slug); v = nosso_video(d, o); c = cv2.VideoCapture(str(v)); fps = c.get(5); passo = max(1, round(fps / 15)); k, ant, M = 0, None, []
    while c.grab():
        if k % passo == 0:
            g = cv2.resize(c.retrieve()[1], (90, 160)).astype(int)
            if ant is not None: M.append((float(np.abs(g - ant).mean()), k / fps))
            ant = g
        k += 1
    T = []
    for m, t in sorted(M, reverse=True):
        if all(abs(t - x) > .7 for x in T): T.append(t)
        if len(T) == 10: break
    ims, leg = [], []
    for t in sorted(T):
        for e in (-.25, -.1, .1, .25): q = max(0, t + e); ims.append(quadro(v, q).resize((270, 480))); leg.append(f"{q:.2f}s")
    n = 8; S = Image.new("RGB", (n * 274, -(-len(ims) // n) * 504), "white")
    for i, (im, l) in enumerate(zip(ims, leg)): x, y = i % n * 274, i // n * 504; S.paste(im, (x, y + 22)); ImageDraw.Draw(S).text((x + 4, y + 2), l, fill="black", font=FT(16))
    s = d / "refino/passagens.jpg"; s.parent.mkdir(exist_ok=True); S.save(s, quality=88); print("LEIA:", s, "· procure: peça atravessando peça, borda de imagem, objeto em cima da legenda, rótulo solto, quadro vazio")


def folha(slug, *a):
    o, _ = opcoes(list(a)); d = achar(slug); _, ref = config(d); pega = do_par(d, o); P = pares(d); L = 430; r0 = quadro(ref, 0); A = round(L * r0.height / r0.width); X, Y = L * 2 + 50, A + 246
    for f in (d / "previa").glob("_COMPARACAO_*.jpg"): f.unlink()
    (d / "previa").mkdir(exist_ok=True)
    for k in range(0, len(P), 4):
        g = P[k:k + 4]; im = Image.new("RGB", (X * min(2, len(g)), Y * -(-len(g) // 2)), (236, 238, 240)); q = ImageDraw.Draw(im)
        for i, c in enumerate(g):
            x, y = i % 2 * X + 20, i // 2 * Y + 14; q.text((x, y), f"{k + i + 1}. {c['titulo']}", fill=(20, 24, 28), font=FT(32))
            for j, (nome, src, t, cor) in enumerate((("REFERÊNCIA", lambda s: quadro_ref(d, ref, s), c["ref"], (42, 120, 240)), ("GERADO", pega, c["nosso"], (70, 130, 20)))): z = x + j * (L + 10); q.rectangle((z, y + 46, z + L, y + 86), fill=cor); q.text((z + 12, y + 53), f"{nome}  ·  {t:.1f} s".replace(".", ","), fill="white", font=FT(24)); im.paste(src(t).resize((L, A), Image.LANCZOS), (z, y + 86))
            q.text((x, y + A + 98), "Igual: " + c.get("igual", ""), fill=(40, 100, 20), font=FT(23, False)); q.text((x, y + A + 130), "Falta: " + c.get("falta", ""), fill=(170, 50, 30), font=FT(23, False))
        s = d / f"previa/_COMPARACAO_{k // 4 + 1}.jpg"; im.save(s, quality=92); print(s)


def fechar(slug, *a):
    o, _ = opcoes(list(a)); d = achar(slug); P = pares(d); H = ler(d / "refino/historico.json", []); E = []
    if len(H) < MIN_RODADAS: E.append(f"só {len(H)} rodada(s): o mínimo é {MIN_RODADAS}")
    if H:
        if not H[-1]["completa"]: E.append("a última rodada não mediu todos os pares: rode a final com o vídeo renderizado")
        if H[-1].get("fonte") in (None, "quadros"): E.append("a última rodada mediu quadros soltos: rode a rodada no MP4 final (sem --quadros)")
        if H[-1]["piorou"]: E.append("pares piores que a melhor rodada: " + "; ".join(H[-1]["piorou"]))
        if len(H) > 1 and H[-1]["media"] - H[-2]["media"] > PLATO: E.append(f"a última rodada ainda ganhou {H[-1]['media'] - H[-2]['media']:+.1f}: faça mais uma")
        v = nosso_video(d, o)
        if v.stat().st_mtime > (d / "refino/historico.json").stat().st_mtime: E.append("o vídeo é mais novo que a última rodada: meça o arquivo final")
        if "rascunho" in v.name: E.append("o vídeo medido é rascunho: renderize o final")
    vazio = [i for i, c in enumerate(P, 1) if not c.get("igual", "").strip() or len(c.get("falta", "").strip()) < 8]
    if vazio: E.append(f"pares sem 'igual' ou 'falta' escritos: {vazio} (toda cópia tem diferença; escreva a que você vê no zoom)")
    if not (d / "refino/passagens.jpg").exists(): E.append("passagens não conferidas: refinar.py passagens <slug>")
    if E: print("✗ AINDA NÃO FECHA:"); [print("  -", e) for e in E]; sys.exit(1)
    folha(slug, *a); [x.unlink() for x in (d / "refino").glob("*.jpg")]; shutil.rmtree(d / "refino/ref", ignore_errors=True); print(f"✓ FECHADO: {len(H)} rodadas, média {H[0]['media']} → {H[-1]['media']}. Entregue as folhas e diga o que falta, sem chamar de idêntico.")


if __name__ == "__main__":
    C = dict(iniciar=iniciar, rodada=rodada, ciclo=ciclo, zoom=zoom, passagens=passagens, folha=folha, fechar=fechar); a = sys.argv[1:]
    if not a or a[0] not in C or len(a) < 2 + (a[0] in ("iniciar", "zoom")): sys.exit(__doc__)
    C[a[0]](*a[1:])
