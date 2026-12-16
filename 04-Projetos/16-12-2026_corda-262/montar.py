"""montar.py audio  -> audio/filme.wav (voz com respiro entre as falas) + filme.json (tempos)
montar.py final  -> junta video mudo + voz + sons nos acontecimentos"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

D = Path(__file__).resolve().parent
RAIZ = D.parents[1]
SFX = RAIZ / "00-Sistema/03-Assets/09-Sfx"
R = 48000


def ler(p):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", str(R), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32).copy()


def gravar(p, x):
    with wave.open(str(p), "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(R); f.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())


def audio(resp=.26, cauda=1.7):
    P = json.loads((D / "audio/narracao.words.json").read_text(encoding="utf-8"))
    ini = [i for i, p in enumerate(P) if i == 0 or P[i - 1]["word"][-1] in ".?" and p["word"] in INI and not (p["word"] == "A" and P[i + 1]["word"] != "pergunta")]
    v = ler(D / "audio/narracao.wav"); partes, cenas, pal, t = [], [], [], 0.
    for n, a in enumerate(ini):
        b = ini[n + 1] if n + 1 < len(ini) else len(P)
        s0 = 0 if n == 0 else (P[a - 1]["end"] + P[a]["start"]) / 2
        s1 = len(v) / R if b == len(P) else (P[b - 1]["end"] + P[b]["start"]) / 2
        seg = v[int(s0 * R):int(s1 * R)]; k = int(.008 * R); seg[:k] *= np.linspace(0, 1, k); seg[-k:] *= np.linspace(1, 0, k)
        g = resp if b < len(P) else cauda
        for p in P[a:b]: pal.append(dict(word=p["word"], start=round(p["start"] - s0 + t, 3), end=round(p["end"] - s0 + t, 3)))
        cenas.append(dict(ini=round(t - (resp / 2 if n else 0), 3))); partes += [seg, np.zeros(int(g * R), np.float32)]; t += len(seg) / R + g
    for n, c in enumerate(cenas): c["fim"] = cenas[n + 1]["ini"] if n + 1 < len(cenas) else round(t, 3)
    gravar(D / "audio/filme.wav", np.concatenate(partes))
    (D / "filme.json").write_text(json.dumps(dict(dur=round(t, 3), fimVoz=pal[-1]["end"], cenas=cenas, palavras=pal), ensure_ascii=False), encoding="utf-8")
    print("duração", round(t, 2), [c["ini"] for c in cenas])


INI = {"Em", "Mas", "E", "Só", "A", "Meu"}


def final(mudo, saida):
    F = json.loads((D / "filme.json").read_text(encoding="utf-8")); P, C = F["palavras"], F["cenas"]; v = ler(D / "audio/filme.wav"); n = int(F["dur"] * R); m = np.zeros(n, np.float32); m[:min(n, len(v))] = v[:n]
    w = lambda c, s: next(p["start"] for p in P if p["start"] >= C[c]["ini"] - .05 and p["word"].strip(".,:?").lower() == s.lower())
    fx = np.zeros(n, np.float32)

    def poe(arq, t, g, dur=None):
        x = ler(SFX / arq); x = x / (np.abs(x).max() + 1e-6) * g
        if dur: x = x[:int(dur * R)]; k = min(len(x), int(.08 * R)); x[-k:] *= np.linspace(1, 0, k)
        a = int(max(0, t) * R); x = x[:n - a]; fx[a:a + len(x)] += x
    for c in C[1:]: poe("whoosh.wav", c["ini"] - .2, .20)
    t = np.arange(n) / R  # tique-taque da oficina: baixo, só fora do escuro da fala 7
    for i in range(int(F["dur"] / .5)):
        a = i * .5
        if not (C[6]["ini"] < a < C[6]["fim"]): poe("tick.wav", a, .045 if i % 2 else .03)
    poe("impacto.mp3", w(0, "sessenta"), .22, 1.2); poe("click.wav", w(1, "quatro") - .15, .25); poe("pop.wav", w(1, "minutos") + .05, .35)
    for i in range(17): poe("tick.wav", w(2, "Mythos") + i * (w(2, "horas") - w(2, "Mythos")) / 17, .10)
    poe("notificacao.mp3", w(3, "acerta") + .1, .16, .8); poe("carimbo.wav", w(3, "metade") + .15, .25)
    for k in range(5): poe("pop.wav", w(4, "cinco") + k * .05, .16)
    poe("impacto.mp3", w(4, "vezes") + .25, .18, 1.); [poe("carimbo.wav", w(5, "ainda") + k * .22, .18) for k in range(3)]
    poe("whoosh-cine.mp3", w(6, "quem") - .25, .2, 1.4); poe("pop.wav", w(7, "segue"), .18)
    gravar(D / "audio/mix.wav", (m + fx) * .9); f = "loudnorm=I=-14:TP=-1.5:LRA=7"
    e = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(D / "audio/mix.wav"), "-af", f + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr; j = json.loads(e[e.rindex("{"):e.rindex("}") + 1])
    f += f":measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mudo, "-i", str(D / "audio/mix.wav"), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", f, "-ac", "2", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", saida], check=True); (D / "audio/mix.wav").unlink(); print("final:", saida)


audio() if sys.argv[1] == "audio" else final(*sys.argv[2:4])
