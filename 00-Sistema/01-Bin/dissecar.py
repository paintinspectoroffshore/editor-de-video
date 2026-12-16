"""Dissecar uma referência quadro a quadro → BIBLIOTECA/ dentro da pasta do catálogo.

Uso:  python -I 00-Sistema/01-Bin/dissecar.py <video.mp4> <02-Referencias/02-Catalogo/NN_nome>

Gera (tudo numérico/visual, para o DNA sair sem reabrir o vídeo e para conferir o vídeo nosso depois):
  BIBLIOTECA/dados.json        métricas por quadro amostrado (15 qps): movimento, zoom, pan, giro, luz, saturação
  BIBLIOTECA/cenas.json        cenas (início, fim, duração, câmera, paleta hex, saturação, movimento) + cortes
  BIBLIOTECA/cenas.jpg         1 quadro por cena, numerado com tempo
  BIBLIOTECA/movimento.png     gráfico: energia de movimento, zoom, pan, luz, trocas de legenda, cenas
  BIBLIOTECA/transicoes/Tnn.jpg   12 quadros seguidos (qps nativo) em cada troca de cena: como uma vira a outra
  BIBLIOTECA/texturas.jpg      recortes 1:1 (sem escala) do centro de 6 cenas: grão, tamanho de partícula, traço
  BIBLIOTECA/legenda.json      faixa da legenda (y), trocas por segundo, intervalo médio
Conferir um vídeo nosso contra a referência:  dissecar.py conferir <nosso.mp4> <pasta_ref>  → tabela lado a lado.
"""
import hashlib, json, sys
from pathlib import Path
import cv2, numpy as np
sys.stdout.reconfigure(encoding="utf-8")

AMOSTRA = 15  # quadros por segundo analisados


def ler(video: Path, qps=AMOSTRA, w=360):
    cap = cv2.VideoCapture(str(video)); fps = cap.get(cv2.CAP_PROP_FPS) or 30
    passo = max(1, round(fps / qps)); i = 0; out = []
    while True:
        ok, f = cap.read()
        if not ok:
            break
        if i % passo == 0:
            h = int(f.shape[0] * w / f.shape[1]); out.append((i / fps, cv2.resize(f, (w, h), interpolation=cv2.INTER_AREA)))
        i += 1
    cap.release(); return out, fps, i


def hexs(px, k=5):
    px = np.float32(px.reshape(-1, 3))
    if len(px) > 6000:
        px = px[np.random.default_rng(0).choice(len(px), 6000, replace=False)]
    _, lab, cen = cv2.kmeans(px, k, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1), 2, cv2.KMEANS_PP_CENTERS)
    cont = np.bincount(lab.ravel(), minlength=k); ordem = np.argsort(-cont)
    return [{"hex": "#%02X%02X%02X" % tuple(int(c) for c in cen[j][::-1]), "pct": round(100 * cont[j] / cont.sum(), 1)} for j in ordem]


def medir(qs, jan=7):
    linhas = []; ant = None; hist = []
    for t, f in qs:
        g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV); H, W = g.shape
        d = {"t": round(t, 3), "luz": round(float(g.mean()), 1), "sat": round(float(hsv[..., 1].mean()), 1),
             "brilho_pct": round(100 * float((g > 200).mean()), 2)}
        if ant is not None:
            fl = cv2.calcOpticalFlowFarneback(ant, g, None, 0.5, 3, 15, 3, 5, 1.2, 0)
            mag = np.hypot(fl[..., 0], fl[..., 1])
            d["mov"] = round(float(mag.mean()) * 180 / W, 3)  # px a 180 de largura (comparável)
            d["dif"] = round(float(np.abs(g.astype(int) - ant.astype(int)).mean()), 2)
            # câmera: pontos rastreados (LK) + RANSAC = só o movimento coerente da imagem toda (ignora partícula piscando)
            p0 = cv2.goodFeaturesToTrack(ant, 300, 0.01, 6)
            if p0 is not None and len(p0) >= 12:
                p1, st, _ = cv2.calcOpticalFlowPyrLK(ant, g, p0, None)
                a, b = p0[st == 1], p1[st == 1]
                if len(a) >= 12:
                    M, inl = cv2.estimateAffinePartial2D(a, b, method=cv2.RANSAC, ransacReprojThreshold=1.5)
                    if M is not None and inl.sum() >= 0.5 * len(a):
                        esc = float(np.hypot(M[0, 0], M[1, 0]))
                        d["zoom"] = round((esc - 1) * AMOSTRA, 4)                       # escala/s (+ aproxima)
                        d["giro"] = round(float(np.degrees(np.arctan2(M[1, 0], M[0, 0]))) * AMOSTRA, 2)  # graus/s
                        d["pan_x"] = round(float(M[0, 2] + (esc - 1) * W / 2) * AMOSTRA / W, 4)  # fração da tela/s (sem o efeito do zoom)
                        d["pan_y"] = round(float(M[1, 2] + (esc - 1) * H / 2) * AMOSTRA / H, 4)
                        d["coerencia"] = round(float(inl.sum() / len(a)), 2)
        if len(hist) >= jan:  # mudança em 0,5 s (pega morph lento, que quadro a quadro não aparece)
            d["dif05"] = round(float(np.abs(g.astype(int) - hist[-jan].astype(int)).mean()), 2)
        linhas.append(d); ant = g; hist.append(g)
    return linhas


def _medir_pedaco(qs):
    cv2.setNumThreads(1)
    return medir(qs)


def medir_paralelo(qs, jan=7, n=None):
    """medir() em N processos: pedaços com sobreposição de `jan` quadros (o fluxo óptico e o dif05 dependem dos anteriores);
    resultado idêntico ao serial, ~3-4x mais rápido em 8 núcleos."""
    import os
    from concurrent.futures import ProcessPoolExecutor
    n = n or min(6, os.cpu_count() or 2)
    if n < 2 or len(qs) < 90:
        return medir(qs, jan)
    passo = -(-len(qs) // n); lim = [(max(0, i * passo - jan), min(len(qs), (i + 1) * passo)) for i in range(n) if i * passo < len(qs)]
    with ProcessPoolExecutor(max_workers=len(lim)) as ex:
        partes = list(ex.map(_medir_pedaco, [qs[a:b] for a, b in lim]))
    out = []
    for k, ((a, b), r) in enumerate(zip(lim, partes)):
        out += r if k == 0 else r[jan:]
    return out


def cenas_de(dados, ignorar=(0.62, 0.82)):
    t = np.array([d["t"] for d in dados]); dq = np.array([d.get("dif", 0) for d in dados])
    dif = np.convolve([d.get("dif05", 0) for d in dados], np.ones(3) / 3, "same")
    lim = max(dif.mean() + 0.6 * dif.std(), 3); cortes = []
    for i in range(3, len(dif) - 3):
        if dif[i] >= lim and dif[i] == dif[i - 3:i + 4].max() and (not cortes or t[i] - cortes[-1] > 1.0):
            cortes.append(float(t[i]))
    duros = [float(t[i]) for i in range(len(dq)) if dq[i] > 25]
    return [0.0] + cortes + [float(t[-1])], duros


def camera(trecho):
    trecho = [d for d in trecho if "zoom" in d] or [{}]
    z = np.median([d.get("zoom", 0) for d in trecho]); px = np.median([d.get("pan_x", 0) for d in trecho])
    py = np.median([d.get("pan_y", 0) for d in trecho]); gr = np.median([d.get("giro", 0) for d in trecho])
    s = []
    if abs(z) > 0.015: s.append(f"{'push-in' if z > 0 else 'pull-out'} {abs(z)*100:.1f}%/s")
    if abs(px) > 0.01: s.append(f"pan {'→' if px > 0 else '←'} {abs(px)*100:.1f}%/s")
    if abs(py) > 0.01: s.append(f"tilt {'↓' if py > 0 else '↑'} {abs(py)*100:.1f}%/s")
    if abs(gr) > 1.5: s.append(f"giro {gr:+.1f}°/s")
    return ", ".join(s) or "parada"


def grade(imgs, cols, rot, larg=240):
    from PIL import Image, ImageDraw
    ims = [Image.fromarray(cv2.cvtColor(i, cv2.COLOR_BGR2RGB)) for i in imgs]
    ims = [i.resize((larg, int(i.height * larg / i.width))) for i in ims]; h = max(i.height for i in ims)
    linhas = (len(ims) + cols - 1) // cols; tela = Image.new("RGB", (cols * larg, linhas * h), "black"); d = ImageDraw.Draw(tela)
    for k, (im, r) in enumerate(zip(ims, rot)):
        x, y = (k % cols) * larg, (k // cols) * h; tela.paste(im, (x, y)); d.rectangle([x, y, x + 70, y + 16], fill="black"); d.text((x + 3, y + 2), r, fill="yellow")
    return tela


def quadro_em(video, t, w=None):
    cap = cv2.VideoCapture(str(video)); cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, f = cap.read(); cap.release()
    return f if ok else None


def dissecar(video: Path, ref: Path, rapido=False):
    """rapido=True (usado pelo conferir): só números, sem cenas.jpg/transições/texturas/gráfico e sem gravar na BIBLIOTECA."""
    bib = ref / "BIBLIOTECA"
    if not rapido:
        (bib / "transicoes").mkdir(parents=True, exist_ok=True)
    qs, fps, total = ler(video); dados = medir_paralelo(qs); H = qs[0][1].shape[0]
    marcos, duros = cenas_de(dados)
    # legenda: trocas na faixa inferior (62–82% da altura)
    faixa = [cv2.cvtColor(f[int(H * .62):int(H * .82)], cv2.COLOR_BGR2GRAY) for _, f in qs]
    tl = [qs[i][0] for i in range(1, len(faixa)) if np.abs(faixa[i].astype(int) - faixa[i - 1].astype(int)).mean() > 2.0]
    trocas = [x for k, x in enumerate(tl) if k == 0 or x - tl[k - 1] > 0.15]
    dur = total / fps
    leg = {"faixa_y_pct": [62, 82], "trocas": len(trocas), "trocas_por_s": round(len(trocas) / dur, 2),
           "intervalo_medio_s": round(float(np.mean(np.diff(trocas))) if len(trocas) > 1 else 0, 2), "tempos": [round(x, 2) for x in trocas]}
    cenas = []; capas = []; rot = []
    for n, (a, b) in enumerate(zip(marcos[:-1], marcos[1:]), 1):
        tr = [d for d in dados if a <= d["t"] < b] or dados[:1]; meio = qs[min(range(len(qs)), key=lambda i: abs(qs[i][0] - (a + b) / 2))][1]
        cenas.append({"n": n, "ini": round(a, 2), "fim": round(b, 2), "dur": round(b - a, 2), "camera": camera(tr),
                      "mov_medio": round(float(np.mean([d.get("mov", 0) for d in tr])), 3), "luz": round(float(np.mean([d["luz"] for d in tr])), 1),
                      "sat": round(float(np.mean([d["sat"] for d in tr])), 1), "paleta": hexs(meio, 4)})
        capas.append(meio); rot.append(f"C{n} {a:.1f}s")
    if not rapido:
        grade(capas, 8, rot, 200).save(bib / "cenas.jpg", quality=85)
    # transições: 12 quadros nativos em volta de cada troca
    for k, c in enumerate([] if rapido else marcos[1:-1], 1):
        fr = [quadro_em(video, c - 6 / fps + j / fps) for j in range(12)]; fr = [f for f in fr if f is not None]
        if fr:
            grade(fr, 12, [f"{c - 6 / fps + j / fps:.2f}" for j in range(len(fr))], 160).save(bib / "transicoes" / f"T{k:02d}.jpg", quality=82)
    # texturas: recorte 1:1 do centro de 6 cenas
    rec = []; rr = []
    for c in ([] if rapido else cenas[:: max(1, len(cenas) // 6)][:6]):
        f = quadro_em(video, (c["ini"] + c["fim"]) / 2)
        if f is not None:
            h, w = f.shape[:2]; rec.append(f[h // 2 - 160:h // 2 + 160, w // 2 - 160:w // 2 + 160]); rr.append(f"C{c['n']} 1:1")
    if rec:
        grade(rec, 3, rr, 320).save(bib / "texturas.jpg", quality=90)
    # gráfico
    from PIL import Image, ImageDraw
    if not rapido:
        W, Hh = 1600, 520; im = Image.new("RGB", (W, Hh), (12, 12, 12)); d = ImageDraw.Draw(im); X = lambda t: 40 + (W - 60) * t / dur
        series = [("mov", (90, 200, 255), 4), ("zoom", (255, 170, 60), 300), ("pan_x", (120, 255, 120), 300), ("luz", (230, 230, 230), 0.8)]
        for k, (nome, cor, esc) in enumerate(series):
            base = 80 + k * 115; d.text((5, base - 50), nome, fill=cor); d.line([(40, base), (W - 20, base)], fill=(50, 50, 50))
            pts = [(X(x["t"]), base - max(-50, min(50, x.get(nome, 0) * esc))) for x in dados]; d.line(pts, fill=cor, width=1)
        for c in marcos[1:-1]: d.line([(X(c), 10), (X(c), Hh - 30)], fill=(255, 60, 60))
        for c in trocas: d.line([(X(c), Hh - 28), (X(c), Hh - 18)], fill=(255, 255, 0))
        for s in range(0, int(dur) + 1, 5): d.text((X(s), Hh - 14), f"{s}s", fill=(160, 160, 160))
        d.text((W - 520, 5), "vermelho = troca de cena · amarelo = troca de legenda", fill=(200, 200, 200)); im.save(bib / "movimento.png")
    todos = np.concatenate([f.reshape(-1, 3) for _, f in qs[::15]])
    resumo = {"duracao_s": round(dur, 2), "fps": fps, "cenas": len(cenas), "cena_media_s": round(float(np.mean([c["dur"] for c in cenas])), 2),
              "cortes_duros_s": [round(x, 2) for x in duros], "mov_medio": round(float(np.mean([x.get("mov", 0) for x in dados])), 3),
              "luz_media": round(float(np.mean([x["luz"] for x in dados])), 1), "sat_media": round(float(np.mean([x["sat"] for x in dados])), 1),
              "paleta_global": hexs(todos, 6), "legenda": {k: v for k, v in leg.items() if k != "tempos"}}
    if rapido:
        print(json.dumps(resumo, ensure_ascii=False)); return resumo
    (bib / "cenas.json").write_text(json.dumps({"resumo": resumo, "cenas": cenas}, ensure_ascii=False, indent=1), encoding="utf-8")
    (bib / "dados.json").write_text(json.dumps(dados, separators=(",", ":")), encoding="utf-8")
    (bib / "legenda.json").write_text(json.dumps(leg, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps(resumo, ensure_ascii=False))
    for c in cenas:
        print(f"C{c['n']:02d} {c['ini']:5.1f}-{c['fim']:5.1f}s mov {c['mov_medio']:.2f} luz {c['luz']:5.1f} sat {c['sat']:4.1f} | {c['camera']} | {' '.join(p['hex'] for p in c['paleta'])}")
    return resumo


def conferir(nosso: Path, ref: Path):
    """Compara o nosso vídeo com a referência: diferença percentual de cada métrica do resumo."""
    alvo = json.loads((ref / "BIBLIOTECA" / "cenas.json").read_text(encoding="utf-8"))["resumo"]
    # cache do nosso vídeo (mesmo arquivo+tamanho+data = resultado imediato); a referência vem só do cenas.json já pronto
    tmp = Path(".tmp-agente") / "conferir"; tmp.mkdir(parents=True, exist_ok=True)
    st = nosso.stat(); chave = hashlib.md5(f"{nosso.resolve()}|{st.st_size}|{int(st.st_mtime)}".encode()).hexdigest()[:12]
    cache = tmp / f"{chave}.json"
    if cache.exists():
        meu = json.loads(cache.read_text(encoding="utf-8")); print("(cache do nosso vídeo)")
    else:
        meu = dissecar(nosso, tmp, rapido=True); cache.write_text(json.dumps(meu, ensure_ascii=False), encoding="utf-8")
    print("\nMÉTRICA            REFERÊNCIA   NOSSO    OK?")
    for k, tol in [("cena_media_s", .35), ("mov_medio", .4), ("luz_media", .3), ("sat_media", .5)]:
        a, b = alvo[k], meu[k]; ok = abs(a - b) <= tol * max(abs(a), 1e-6)
        print(f"{k:18} {a:>10} {b:>8}   {'✅' if ok else '⚠️'}")
    a, b = alvo["legenda"]["intervalo_medio_s"], meu["legenda"]["intervalo_medio_s"]
    print(f"{'legenda_interv_s':18} {a:>10} {b:>8}   {'✅' if abs(a - b) <= .35 * max(a, 1e-6) else '⚠️'}")
    print("Paleta ref:", " ".join(p["hex"] for p in alvo["paleta_global"]), "| nossa:", " ".join(p["hex"] for p in meu["paleta_global"]))


if __name__ == "__main__":
    if len(sys.argv) >= 4 and sys.argv[1] == "conferir":
        conferir(Path(sys.argv[2]), Path(sys.argv[3]))
    elif len(sys.argv) == 3:
        dissecar(Path(sys.argv[1]), Path(sys.argv[2]))
    else:
        print(__doc__)
