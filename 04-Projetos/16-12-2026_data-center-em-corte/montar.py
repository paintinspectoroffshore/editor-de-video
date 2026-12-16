"""montar.py audio  -> audio/filme.wav (voz com respiro entre as falas) + filme.json (tempos)
montar.py final <mudo.mp4> <saida.mp4>  -> voz + trilha única + sons gravados nos acontecimentos, -14 LUFS"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
D = Path(__file__).resolve().parent; RAIZ = D.parents[1]; sys.path.insert(0, str(RAIZ / "00-Sistema/01-Bin")); import sons  # noqa: E402
R = 48000


def audio(resp=.26, cauda=1.3):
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
    def qual(fam, n, t, g, pan=0.): usados[fam] = n - 1 - sons._num(D.name + fam); poe(fam, t, g, pan)      # variante escolhida a dedo
    for k, c in enumerate(C[1:]): qual("passagem", (2, 4, 6, 1)[k % 4], c["ini"], .55)                        # mergulho da câmera: raspa, pele, rufo, madeira
    for k in range(4): qual("maquina", (0, 1, 2, 0)[k], .25 + k * .38, .5, -.5 + k * .33)                     # cada galpão assenta
    qual("impacto", 1, w(0, "setecentos") + .05, .8); qual("toque", 1, w(0, "nisto"), .5)
    qual("maquina", 3, w(1, "dentro") - .05, .7); [qual("toque", (0, 1, 5, 0)[k], w(1, "dentro") + .55 + k * .15, .42, -.5 + k * .33) for k in range(4)]
    for k in range(9): qual("toque", (0, 5, 1)[k % 3], C[2]["ini"] + .5 + k * .07, .34, (k % 3 - 1) * .4)       # bandejas correndo no trilho
    qual("maquina", 2, w(2, "chips"), .55); qual("maquina", 1, w(2, "cabos") - .3, .7, .4)
    [qual("maquina", (0, 2)[k % 2], C[3]["ini"] + .5 + k * .2, .36) for k in range(5)]; qual("impacto", 3, w(3, "duzentos"), .6); qual("maquina", 4, w(3, "transistores") - .1, .6); qual("impacto", 0, w(3, "calor"), .8)
    qual("maquina", 2, C[4]["ini"] + .5, .5); qual("mecanica", 1, C[4]["ini"] + .9, .28); qual("maquina", 3, w(4, "água"), .5); qual("toque", 1, w(4, "chip"), .4)
    qual("impacto-seco", 1, w(5, "nuvem") + .2, .6); qual("maquina", 0, w(5, "aqui"), .7); qual("mecanica", 0, w(5, "treina"), .35); [qual("toque", (0, 1, 5)[k % 3], w(5, "aluga") + k * .11, .4) for k in range(9)]; qual("maquina", 2, w(5, "resto"), .5)
    qual("maquina", 4, w(6, "tomada"), .7); qual("impacto", 1, w(6, "gastar"), .55); qual("impacto-seco", 3, w(6, "japão"), .7); qual("maquina", 4, w(6, "lado") - .1, .5); qual("mecanica", 3, F["cenas"][6]["fim"] - .5, .3)
    for k in range(8): qual("toque", (0, 5, 1)[k % 3], C[7]["ini"] + .5 + k * .16, .34, (k % 3 - 1) * .4)        # bandejas voltando
    qual("maquina", 1, C[7]["ini"] + 1.4, .5, .4); qual("impacto", 2, C[7]["ini"] + 2.0, .5); qual("maquina", 2, w(7, "algo") - .05, .6); qual("impacto-seco", 0, w(7, "segue") + .2, .5); qual("maquina", 0, F["fimVoz"] + .35, .6)
    v = lim(sons.ler(D / "audio/filme.wav")); m = lim(sons.ler(sons.trilha_do_projeto(D, F["dur"])))
    e = np.convolve(np.abs(v[:, 0]), np.ones(R // 10) / (R // 10), "same"); k = np.convolve((e > .012).astype(np.float32), np.ones(R // 4) / (R // 4), "same")[:, None]   # a trilha abaixa sozinha sob a voz
    mix = v + fx * 1.05 + m * (.44 - .20 * k); sons.gravar(D / "audio/mix.wav", mix * .8); f = "loudnorm=I=-14:TP=-1.5:LRA=7"
    r = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9); print(f"voz {r(v):.1f} dB · efeitos {r(fx * 1.05):.1f} · trilha {r(m * (.44 - .20 * k)):.1f}")
    e = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(D / "audio/mix.wav"), "-af", f + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr; j = json.loads(e[e.rindex("{"):e.rindex("}") + 1])
    f += f":measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mudo, "-i", str(D / "audio/mix.wav"), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", f, "-ac", "2", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", saida], check=True); (D / "audio/mix.wav").unlink(); print("final:", saida)


audio() if sys.argv[1] == "audio" else final(*sys.argv[2:4])
