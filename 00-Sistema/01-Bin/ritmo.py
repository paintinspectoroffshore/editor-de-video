"""Ritmo do vídeo pronto, sem assistir: cortes, cadência, respiros, rajadas e curva de energia.
Uso: python 00-Sistema/01-Bin/ritmo.py <video.mp4 | slug> [--fps 10]
Regras (02-Referencias/01-Docs/02-Roteiro-e-Conteudo/RITMO.md): cadência variada (CV dos planos >= 0,25), pelo menos 1 respiro >= 1 s,
gancho com energia >= 0,9x a média (câmera contínua do vídeo 01), nada de metrônomo (planos todos iguais = "slide de PPT").
Código próprio (ideia estudada no onetake, licença não comercial: nada copiado)."""
import subprocess
import sys
from pathlib import Path

import numpy as np

W, H = 72, 128  # baixa resolução: rápido e ignora ruído fino


def quadros(video: Path, fps: int) -> np.ndarray:
    cmd = ["ffmpeg", "-v", "error", "-i", str(video), "-vf", f"fps={fps},scale={W}:{H},format=gray", "-f", "rawvideo", "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)


def achar_video(arg: str) -> Path:
    p = Path(arg)
    if p.suffix == ".mp4" and p.exists():
        return p
    raiz = Path(__file__).resolve().parents[2]
    cands = sorted((raiz / "06-Videos-Prontos").rglob(f"*{arg}*.mp4"), key=lambda f: "_publicados" in str(f)) + sorted((raiz / "04-Projetos").glob(f"*{arg}*/**/*.mp4"))
    if not cands:
        sys.exit(f"não achei vídeo para '{arg}'")
    return cands[0]  # VIDEOS PRONTOS primeiro (clipes de fala real no projeto não contam)


def barra(v: np.ndarray) -> str:
    b = " ▁▂▃▄▅▆▇█"
    m = v.max() or 1
    return "".join(b[min(8, int(x / m * 8))] for x in v)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    a = [x for x in sys.argv[1:] if not x.startswith("--")]
    if not a:
        sys.exit(__doc__)
    fps = int(sys.argv[sys.argv.index("--fps") + 1]) if "--fps" in sys.argv else 10
    video = achar_video(a[0])
    q = quadros(video, fps)
    d = np.abs(np.diff(q, axis=0)).mean(axis=(1, 2))  # energia quadro a quadro (0..255)
    dur = len(q) / fps
    med = float(np.median(d)) + 1e-6
    corte = d > max(22.0, med * 6)
    t_cortes = []
    for i in np.flatnonzero(corte):  # quadros colados (chicote, flash) contam como 1 corte
        t = round((i + 1) / fps, 2)
        if not t_cortes or t - t_cortes[-1] > 0.35:
            t_cortes.append(t)
    bordas = [0.0] + t_cortes + [dur]
    planos = np.diff(bordas)
    planos = planos[planos > 0.15]
    cv = float(planos.std() / planos.mean()) if len(planos) > 1 else 0.0
    parado = d < 1.2
    pct_parado = float(parado.mean())
    # maior respiro contínuo
    maior, atual = 0, 0
    for s in parado:
        atual = atual + 1 if s else 0
        maior = max(maior, atual)
    respiro = maior / fps
    rajadas = sum(1 for i, t in enumerate(t_cortes) if sum(1 for u in t_cortes[i:] if u - t <= 1.5) >= 3)
    seg = np.array([d[int(i * fps):int((i + 1) * fps)].mean() for i in range(int(dur))]) if dur >= 1 else d
    gancho = float(d[: int(3 * fps)].mean())
    media = float(d.mean())

    print(f"RITMO  {video.name}  ({dur:.1f} s, {len(t_cortes)} cortes, {len(planos)} planos)")
    passo = max(1, int(np.ceil(len(seg) / 60)))
    print(f"  energia ({passo} s/col)  {barra(np.array([seg[i:i + passo].mean() for i in range(0, len(seg), passo)]))}")
    ok = lambda c: "✅" if c else "⚠️"
    print(f"  {ok(cv >= 0.25)} cadência variada: CV {cv:.2f} (>= 0,25; abaixo = metrônomo, cara de PPT)")
    print(f"  {ok(respiro >= 1.0)} respiro: maior trecho parado {respiro:.1f} s (>= 1 s); {pct_parado:.0%} dos quadros parados")
    # 09/12/2026 (vídeo 01): o dono aprovou gancho com câmera CONTÍNUA, sem punch-in (energia ~1x a média). Régua: >= 0,9x.
    print(f"  {ok(gancho >= media * .9)} gancho: energia 0–3 s {gancho:.1f} x média {media:.1f} (>= 0,9x)")
    print(f"  {'✅' if rajadas else '🔸'} rajadas (>= 3 cortes em 1,5 s): {rajadas}")
    if len(planos) > 2:
        print(f"  planos: menor {planos.min():.2f} s · mediana {np.median(planos):.2f} s · maior {planos.max():.2f} s")
    baixo = [v < media * 0.25 for v in seg]
    mortos, i = [], 3
    while i < len(seg) - 2:  # >= 2 s seguidos quase parados no meio do vídeo
        j = i
        while j < len(seg) - 2 and baixo[j]:
            j += 1
        if j - i >= 2:
            mortos.append(f"{i}–{j} s")
        i = max(j, i + 1)
    if mortos:
        print(f"  ⚠️ trechos mortos: {', '.join(mortos[:8])} — ponha uma batida (item pousando, câmera, carimbo)")


if __name__ == "__main__":
    main()
