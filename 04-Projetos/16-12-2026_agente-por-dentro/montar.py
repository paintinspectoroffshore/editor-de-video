"""montar.py audio  -> audio/filme.wav (voz com respiro entre as falas) + filme.json (tempos)
montar.py final <mudo.mp4> <saida.mp4>  -> voz + trilha única + sons gravados nos acontecimentos, -14 LUFS"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
D = Path(__file__).resolve().parent; RAIZ = D.parents[1]; sys.path.insert(0, str(RAIZ / "00-Sistema/01-Bin")); import sons  # noqa: E402
R = 48000


def audio(resp=.34, cauda=1.5):
    P = json.loads((D / "audio/narracao.words.json").read_text(encoding="utf-8")); falas = [c["fala"] for c in json.loads((D / "roteiro.json").read_text(encoding="utf-8"))["cenas"]]; ini = [0]
    for f in falas[:-1]: ini.append(ini[-1] + len(f.split()))
    assert ini[-1] + len(falas[-1].split()) == len(P), (ini, len(P))
    v = sons.ler(D / "audio/narracao.wav", 1); partes, cenas, pal, t = [], [], [], 0.
    for n, a in enumerate(ini):
        b = ini[n + 1] if n + 1 < len(ini) else len(P); s0 = 0 if n == 0 else (P[a - 1]["end"] + P[a]["start"]) / 2; s1 = len(v) / R if b == len(P) else (P[b - 1]["end"] + P[b]["start"]) / 2
        seg = v[int(s0 * R):int(s1 * R)].copy(); k = int(.008 * R); seg[:k] *= np.linspace(0, 1, k); seg[-k:] *= np.linspace(1, 0, k); g = resp if b < len(P) else cauda
        for p in P[a:b]: pal.append(dict(word=p["word"], start=round(p["start"] - s0 + t, 3), end=round(p["end"] - s0 + t, 3)))
        cenas.append(dict(ini=round(t - (resp / 2 if n else 0), 3))); partes += [seg, np.zeros(int(g * R), np.float32)]; t += len(seg) / R + g
    for n, c in enumerate(cenas): c["fim"] = cenas[n + 1]["ini"] if n + 1 < len(cenas) else round(t, 3)
    x = np.concatenate(partes); sons.gravar(D / "audio/filme.wav", np.stack([x, x], 1))
    (D / "filme.json").write_text(json.dumps(dict(dur=round(t, 3), fimVoz=pal[-1]["end"], cenas=cenas, palavras=pal), ensure_ascii=False), encoding="utf-8"); print("duração", round(t, 2), [c["ini"] for c in cenas])


def final(mudo, saida):
    F = json.loads((D / "filme.json").read_text(encoding="utf-8")); P, C = F["palavras"], F["cenas"]; n = int(F["dur"] * R); lim = lambda x: np.pad(x[:n], ((0, max(0, n - len(x))), (0, 0)))
    w = lambda c, s: next(p["start"] for p in P if p["start"] >= C[c]["ini"] - .05 and p["word"].strip(".,:?").lower() == s)
    fx = np.zeros((n, 2), np.float32); usados = {}

    def poe(fam, t, g, pan=0., dur=None):
        i = usados[fam] = usados.get(fam, -1) + 1; a, pico = sons.pega(fam, i, D.name); x = sons.ler(a); x = x[:int(dur * R)] if dur else x; a = int(max(0, t - pico) * R); x = x[:n - a]; fx[a:a + len(x)] += x * g * np.array([1 - max(0, pan), 1 + min(0, pan)], np.float32)
    for c in C[1:]: poe("passagem", c["ini"] + .12, .62)                       # a câmera desce para o próximo órgão
    poe("mecanica", .05, .35, dur=.8); poe("impacto-seco", w(0, "meio") + .1, .7); poe("humor", w(0, "gênio") + .25, .55)
    for c, s in ((1, "cabeça"), (2, "peito"), (3, "braços"), (4, "barriga")):   # lápis riscando: toques miúdos, depois a peça assenta
        for k in range(7): poe("toque", w(c, s) + .05 + k * .085, .22 + .02 * k, (k % 3 - 1) * .4)
        poe("chegada", w(c, s) + .85, .5)
    for k in range(5): poe("toque", w(1, "chutar") + k * .13, .4)
    poe("impacto-seco", w(1, "palavra") + .15, .5); poe("agua", w(2, "memória"), .5); [poe("chegada", w(2, "bilhete") - .1 + k * .16, .42, (k - 1) * .5) for k in range(4)]
    poe("subida", w(3, "ferramentas") + .2, .42); poe("toque", w(3, "clicar") + .1, .6); poe("passagem", w(3, "mandar") + .25, .35, .5)
    poe("mecanica", w(4, "motor"), .3, dur=1.6); [poe("chegada", w(4, s) + .05, .5) for s in ("pensa", "faz", "confere", "repete")]
    poe("humor", w(5, "problema") + .3, .45); poe("descida", w(5, "passo") + .55, .55, -.5); poe("descida", w(5, "passos") + .75, .55, .5); poe("subida", w(5, "três") + .1, .5)
    poe("impacto", w(6, "botão") + .1, .8); poe("humor", w(6, "dorme") + .35, .45); poe("revelacao", w(7, "segue") + .1, .4); poe("chegada", F["fimVoz"] + .5, .5)
    v = lim(sons.ler(D / "audio/filme.wav")); m = lim(sons.ler(sons.trilha_do_projeto(D, F["dur"])))
    e = np.convolve(np.abs(v[:, 0]), np.ones(R // 10) / (R // 10), "same"); k = np.convolve((e > .012).astype(np.float32), np.ones(R // 4) / (R // 4), "same")[:, None]   # a trilha abaixa sozinha sob a voz
    mix = v + fx * .72 + m * (.36 - .17 * k); sons.gravar(D / "audio/mix.wav", mix * .8); f = "loudnorm=I=-14:TP=-1.5:LRA=7"
    r = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9); print(f"voz {r(v):.1f} dB · efeitos {r(fx * .72):.1f} · trilha {r(m * (.36 - .17 * k)):.1f}")
    e = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(D / "audio/mix.wav"), "-af", f + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr; j = json.loads(e[e.rindex("{"):e.rindex("}") + 1])
    f += f":measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mudo, "-i", str(D / "audio/mix.wav"), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", f, "-ac", "2", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", saida], check=True); (D / "audio/mix.wav").unlink(); print("final:", saida)


audio() if sys.argv[1] == "audio" else final(*sys.argv[2:4])
