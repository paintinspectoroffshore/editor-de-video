#!/usr/bin/env python3
"""Vitrine do Studio na horizontal: acha, segundo a segundo, a faixa do vídeo VERTICAL onde está a ação.
  python 00-Sistema/01-Bin/enquadrar.py            só o que falta ou mudou
  python 00-Sistema/01-Bin/enquadrar.py --tudo     refaz todos
Grava 30-Studio/04-estilos/enquadre.json (centro da faixa 0–1 no tempo). Nenhum vídeo é alterado nem duplicado: o painel só move o recorte na tela."""
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np

RAIZ = Path(__file__).resolve().parents[2]
STUDIO = next(RAIZ.glob("01-[Ff][Ee][Rr]*/30-Studio"))
SAIDA = STUDIO / "04-estilos" / "enquadre.json"
sys.path.insert(0, str(STUDIO / "01-servidor")); sys.dont_write_bytecode = True
FPS, LARG, TELA, NIV = 4, 96, 1.9, 48  # quadros/s lidos, largura da análise, proporção da tela de exibição, posições testadas


def medir(p: Path):
    o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout.split()
    w, h = map(int, o[0].split(",")[:2])
    return w, h


def analisar(p: Path):
    w, h = medir(p)
    if w / h >= 1.5:
        return {"p": round(w / h, 3)}
    H = round(LARG * h / w / 2) * 2
    b = subprocess.run(["ffmpeg", "-v", "error", "-threads", "2", "-i", str(p), "-an", "-vf", f"fps={FPS},scale={LARG}:{H},format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
    q = np.frombuffer(b, np.uint8).reshape(-1, H, LARG).astype(np.float32)
    n = len(q)
    borda = np.minimum(np.abs(np.diff(q, axis=2)), 60).mean(2)                      # detalhe por linha
    dif = np.zeros((n, H), np.float32); dif[1:] = np.minimum(np.abs(np.diff(q, axis=0)), 60).mean(2)
    corte = [i for i in range(1, n) if np.abs(q[i] - q[i - 1]).mean() > 28]
    dif[corte] = 0
    e = borda / (borda.mean() + 1e-3) + 1.3 * dif / (dif.mean() + .6)
    k = np.exp(-.5 * (np.arange(-6, 7) / 2.5) ** 2); k /= k.sum()
    e = np.apply_along_axis(lambda v: np.convolve(np.pad(v, 6, mode="edge"), k, "valid"), 0, e)
    faixa = w / h / TELA; alt = max(4, round(H * faixa)); pos = np.linspace(0, H - alt, NIV).round().astype(int)
    ac = np.concatenate([np.zeros((n, 1)), e.cumsum(1)], 1)
    nota = np.stack([ac[:, y + alt] - ac[:, y] for y in pos], 1) / (e.sum(1, keepdims=True) + 1e-3)
    m = max(1, round(H * .012))                                                       # não corta texto/objeto na beirada
    for j, y in enumerate(pos):
        for b0 in ([y] if y > 0 else []) + ([y + alt] if y + alt < H else []):
            nota[:, j] -= .9 * e[:, max(0, b0 - m):b0 + m].mean(1) * 2 * m / (e.sum(1) + 1e-3)
    nota -= .05 * np.abs((pos + alt / 2) / H - .46)
    d = np.abs(np.arange(NIV)[:, None] - np.arange(NIV)[None]); custo = .012 * d + .05 * (d > 0)   # parado por padrão; move só se valer
    custo[d > 3] = 9; total = nota[0]; volta = np.zeros((n, NIV), int)
    for i in range(1, n):
        c = total[None] - (custo * .25 if i in corte else custo); c = np.where((d > 3) & (i in corte), total[None] - .06, c)
        volta[i] = c.argmax(1); total = c.max(1) + nota[i]
    cam = [int(total.argmax())]
    for i in range(n - 1, 0, -1):
        cam.append(int(volta[i][cam[-1]]))
    c = (pos[np.array(cam[::-1])] + alt / 2) / H
    lim = [0, *corte, n]; pts = []
    for a, z in zip(lim, lim[1:]):                                                    # suaviza dentro de cada plano
        if z <= a: continue
        s = np.pad(c[a:z], 4, mode="edge"); g = np.exp(-.5 * (np.arange(-4, 5) / 2) ** 2); s = np.convolve(s, g / g.sum(), "valid")
        t = np.arange(a, z) / FPS; guarda = [0]
        for i in range(1, z - a - 1):
            if abs(s[i] - s[guarda[-1]]) > .012 or (abs(s[i + 1] - s[i]) > .004 and abs(s[i] - s[i - 1]) <= .004): guarda.append(i)
        if z - a > 1: guarda.append(z - a - 1)
        pts += [[round(float(t[i]), 2), round(float(s[i]), 3)] for i in guarda]
    return {"p": round(w / h, 3), "c": round(float(np.median(c)), 3), "k": pts if np.ptp(c) > .012 else [], "mov": round(float(dif.mean()), 2)}


def main():
    import nucleo as N
    velho = {} if "--tudo" in sys.argv or not SAIDA.exists() else json.loads(SAIDA.read_text(encoding="utf-8"))
    alvos = {}
    for x in N.estilos("3d") + N.estilos("estilos"):
        if x.get("video"):
            _, _, r, resto = x["video"].split("/", 3)
            p = N.caminho_midia(r, resto)
            if p: alvos[x["video"]] = p
    def um(it):
        u, p = it; a = f"{p.stat().st_size}"
        if velho.get(u, {}).get("a") == a: return u, velho[u]
        try: return u, {"a": a, **analisar(p)}
        except Exception as e: print("⚠️", u, e); return u, None
    with ThreadPoolExecutor(4) as ex:
        novo = {u: v for u, v in ex.map(um, sorted(alvos.items())) if v}
    SAIDA.write_text("{\n" + ",\n".join(f"{json.dumps(u, ensure_ascii=False)}: {json.dumps(v, separators=(',', ':'))}" for u, v in novo.items()) + "\n}\n", encoding="utf-8", newline="\n")
    print(f"✅ {len(novo)} vídeos · {sum('c' in v for v in novo.values())} verticais com enquadramento horizontal")


if __name__ == "__main__":
    main()
