"""Som do estúdio: efeitos gravados de verdade + trilha composta para cada vídeo (nada de whoosh genérico).
  sons.py baixar                      baixa as gravações (VSCO 2 CE, CC0, GitHub sgossner/VSCO-2-CE) para assets/instrumentos/
  sons.py montar                      monta assets/sfx/estudio/ (famílias x variantes) e troca os sons antigos pelos novos
  sons.py trilha <slug|saida.mp3> [--dur=40] [--clima=curioso] [--texto="tema"]   compõe a trilha única
  sons.py sonorizar <video.mp4> <saida.mp4> [--clima=] [--texto=]   qualquer motor (Atlas 3D, AN, HF...): acha os cortes, põe passagens + trilha única e mantém a voz
  sons.py listar                      famílias, variantes e segundo do pico
Em código: sons.pega('passagem', i, semente) -> (arquivo, pico) · sons.variante('whoosh.wav', i, semente) -> Path · sons.trilha(destino, dur, texto, cortes=[...])
"""
import concurrent.futures as cf, hashlib, json, re, subprocess, sys, unicodedata, urllib.parse, urllib.request
from pathlib import Path
import numpy as np

RAIZ = Path(__file__).resolve().parents[2]
INS, SFX = RAIZ / "00-Sistema/03-Assets/03-Instrumentos", RAIZ / "00-Sistema/03-Assets/09-Sfx"
EST = SFX / "estudio"
R = 48000
REPO = "sgossner/VSCO-2-CE"

# ---------- gravações escolhidas
P1, P2, M1, M2 = "Percussion/", "VSCO 1 Percussion/", "Miscellania Raw/Misc 1/", "Miscellania Raw/Misc 2/"
AVULSOS = {
    "bumbo1": P1 + "BDrumNewhit_v4_rr1_Sum", "bumbo2": P1 + "BDrumNewhit_v6_rr1_Sum", "bumbo3": P1 + "BDrumNewhit_v2_rr1_Sum", "bigorna": P1 + "Anvil_Hit1_v2_Sum",
    "freio": P1 + "BrakeDrum1_Hammer_v1_Sum", "arvore1": P1 + "BellTree_Stroke1_v1_Sum", "arvore2": P1 + "BellTree_Stroke3_v1_Sum", "clave1": P1 + "Claves1_Hit_v1_rr1_Sum", "clave2": P1 + "Claves1_Hit_v2_rr2_Sum",
    "conga": P1 + "Conga-HitN_v2_rr1_Sum", "quinto": P1 + "Quinto-HitN_v2_rr1_Sum", "tumba": P1 + "Tumba-HitN_v2_rr1_Sum", "guiro": P1 + "Guiro-Fast_v1_Sum", "guirol": P1 + "Guiro-Slow_v1_Sum",
    "logh": P1 + "LogDrumHi_MedM_v2_rr1_Sum", "logl": P1 + "LogDrumLo_MedM_v2_rr1_Sum", "catraca": P1 + "Ratchet1-Crank_v1_rr1_Sum", "catracal": P1 + "Ratchet1-Slow_v1_rr1_Sum",
    "caixa1": P1 + "Snare2-taps_v2_rr1_Sum", "caixa2": P1 + "Snare2-HitSN_v5_rr1_Sum", "rufo": P1 + "Snare2-rollSN_v3_rr1_Sum", "pand": P1 + "Tamb1-Hit_v1_rr1_Sum", "pandr": P1 + "Tamb1-Roll_v2_rr1_Sum",
    "tri": P1 + "Triangle6-Hit_v1_rr2_Sum", "trim": P1 + "Triangle6-HitM_v1_rr1_Sum", "pratoc": P1 + "susCymb1-cresc-Short_v1", "pratom": P1 + "susCymb1-cresc-Median_v1", "prato1": P1 + "susCymb1-hit_pp_rr1", "prato2": P1 + "susCymb1-hit_mp_rr1",
    "pratoarco": P1 + "susCymb1-bow-3", "arranha": P1 + "susCymb1-scrape1_v1", "gongo": P1 + "gongHit_mf", "gongoa": P1 + "gongscrape_mf", "pele1": P1 + "bassdrum_rub1_v1", "pele2": P1 + "bassdrum_rub3_v1",
    "anel": P1 + "vibraring_v1_rr1", "timp1": P1 + "Timpani/Timpani1_Hit_v3_rr1_Sum", "timp2": P1 + "Timpani/Timpani3_Hit_v3_rr1_Sum", "timpr": P1 + "Timpani/Rolls/Timpani3_Roll_v3_rr1_Sum",
    "flex1": P2 + "varMetal/various/flexatone_slap1", "flex2": P2 + "varMetal/various/flexatone_fast", "agogo": P2 + "varMetal/various/agogoBell2_mp_1", "cabasa": P2 + "varMetal/various/cabasa_2", "cabasar": P2 + "varMetal/various/cabasa_roll1",
    "sinosub": P2 + "varMetal/various/windchimes_asc1", "sinodes": P2 + "varMetal/various/windchimes_desc1", "raspa": P2 + "varMetal/various/bell_tree_scrape1", "raspam": P2 + "varMetal/various/bell_tree_woodscrape1", "guizo": P2 + "varMetal/various/sleighbell1_hit_2",
    "vibra": P2 + "varWood/vibraslap1", "chicote": P2 + "varWood/slapstick2", "chicote2": P2 + "varWood/slapstick3", "mad1": P2 + "varWood/wood_click_mp", "mad2": P2 + "varWood/wood_click_pp_1", "mad3": P2 + "varWood/wood_click_ff_2", "guiroc": P2 + "varWood/guiro_short2",
    "maraca": P2 + "varWood/maraca2", "choc1": P2 + "varWood/Camo's Shaker/shake1", "choc2": P2 + "varWood/Camo's Shaker/shake3", "grave1": P2 + "drums/other/ethnic/giant/mallet/EthnicLargeMallet_hit_mf_1", "grave2": P2 + "drums/other/ethnic/giant/mallet/EthnicLargeMallet_hit_ff_1",
    "metal1": M1 + "metal_hit2", "metal2": M1 + "metal_hit7", "tijolo": M1 + "brick_scrape", "bolhas": M1 + "bubbles", "vidro": M1 + "glass_break2", "corrente": M1 + "chain_grind",
    "gdesce1": M2 + "glock_glisses/glock_fx_down_chromatic_fast_01", "gdesce2": M2 + "glock_glisses/glock_fx_down_pentatonic_med_02", "gsobe1": M2 + "glock_glisses/glock_fx_up_chromatic_fast_01", "gsobe2": M2 + "glock_glisses/glock_fx_up_pentatonic_med_01",
    "queda1": "Brass/OldTrombone/Fall/Trombone_Fall_F2_1", "queda2": "Brass/OldTrombone/Fall/Trombone_Fall_C2_1",
}
AFINADOS = {  # nome: (pasta, filtro, quantas notas)
    "baixo": ("Strings/Solo Contrabass/Pizz", r"v3_rr1", 8), "pizz": ("Strings/Violin Section/Pizz", r"v2_rr1", 8), "pizzg": ("Strings/Cello Section/pizzT", r"v2_RR1", 8),
    "marimba": ("Percussion/Marimba", r"loud_01", 10), "xilo": ("Percussion/Xylo", r"far", 8), "glock": ("Percussion/Glock", r"medium", 6), "harpa": ("Strings/Harp", r"_mf|_mp", 12),
    "fagote": ("Woodwinds/Bassoon/stac", r"v2_rr1", 7), "clarinete": ("Woodwinds/Clarinet/stac", r"v2_rr1", 8), "flauta": ("Woodwinds/Flute/stac", r"v2_rr1", 7), "tuba": ("Brass/Tuba/stac", r"v1_rr1", 6),
    "cordas": ("Strings/Violin Section/susVib", r"v1", 7), "celos": ("Strings/Cello Section/susvib", r"v1_1", 7), "trompa": ("Brass/F Horn/sus", r"v1_1", 7), "arco": ("Strings/Cello Section/spic", r"v2_RR1", 8),
}
NOTA = {n: i for i, n in enumerate(["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"])}


def _midi(nome):
    m = re.search(r"_([A-G]#?)(-?\d)(?=_|$)", nome); return (int(m[2]) + 1) * 12 + NOTA[m[1]] if m else None


def ler(p, ch=2):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", str(ch), "-ar", str(R), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(b, np.float32).copy(); return x.reshape(-1, ch) if ch > 1 else x


def gravar(p, x):
    p = Path(p); p.parent.mkdir(parents=True, exist_ok=True); c = {"mp3": ["-c:a", "libmp3lame", "-b:a", "224k"], "ogg": ["-c:a", "libvorbis", "-q:a", "7"], "wav": ["-c:a", "pcm_s16le"]}[p.suffix[1:]]
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(R), "-i", "-", *c, str(p)], input=np.clip(x, -1, 1).astype(np.float32).tobytes(), check=True)


def baixar():
    with urllib.request.urlopen(f"https://api.github.com/repos/{REPO}/git/trees/HEAD?recursive=1", timeout=60) as r: arv = {x["path"] for x in json.load(r)["tree"]}
    L = {k: v + ".wav" for k, v in AVULSOS.items()}
    for k, (pasta, f, n) in AFINADOS.items():
        c = sorted({_midi(Path(p).stem): p for p in sorted(arv) if p.rsplit("/", 1)[0] == pasta and re.search(f, p) and _midi(Path(p).stem) is not None}.items())
        if not c: print("sem notas:", k); continue
        for i in sorted({round(j * (len(c) - 1) / max(1, min(n, len(c)) - 1)) for j in range(min(n, len(c)))}): L[f"{k}/{c[i][0]}"] = c[i][1]
    falta = [p for p in L.values() if p not in arv]
    if falta: print("não existem no repositório:", falta)

    def um(kv):
        k, p = kv; d = INS / (k + ".ogg")
        if d.exists() or p not in arv: return
        t = INS / (k.replace("/", "_") + ".tmp.wav"); t.parent.mkdir(parents=True, exist_ok=True)
        with urllib.request.urlopen(f"https://raw.githubusercontent.com/{REPO}/HEAD/" + urllib.parse.quote(p), timeout=120) as r: t.write_bytes(r.read())
        x = ler(t); t.unlink(); e = np.abs(x).max(1); pico = e.max() + 1e-9; i = int(np.argmax(e > pico * .02)); x = x[max(0, i - 96):][:int(7 * R)]
        q = np.abs(x).max(1); f = np.nonzero(q > pico * .003)[0]; x = x[:f[-1] + 1] / pico * .9; n = min(len(x), R // 20); x[-n:] *= np.linspace(1, 0, n)[:, None]; gravar(d, x)
    with cf.ThreadPoolExecutor(8) as ex: list(ex.map(um, L.items()))
    # a oitava escrita no nome nem sempre é a real: mede a frequência e corrige
    tab = {}
    for k in AFINADOS:
        for a in sorted((INS / k).glob("*.ogg")):
            m = int(a.stem); x = ler(a, 1)[int(.06 * R):int(.5 * R)]; x = np.pad(x, (0, max(0, 4096 - len(x)))); n = 1 << 17; e = np.abs(np.fft.rfft(x * np.hanning(len(x)), n)); fr = np.fft.rfftfreq(n, 1 / R); melhor = None
            for o in (-12, 0, 12, 24):
                for c in np.arange(-.6, .61, .1):
                    f0 = 440 * 2 ** ((m + o + c - 69) / 12)
                    s = sum(e[max(0, int(f0 * h / fr[1]) - 4):int(f0 * h / fr[1]) + 5].max(initial=0) / h ** .5 for h in (1, 2, 3, 4)) - .9 * sum(e[max(0, int(f0 * h / fr[1]) - 4):int(f0 * h / fr[1]) + 5].max(initial=0) / 1.2 for h in (.5, 1.5))
                    if melhor is None or s > melhor[0]: melhor = (s, m + o + c)
            tab.setdefault(k, {})[a.stem] = round(float(melhor[1]), 2)
    for k, d in tab.items():  # a correção de oitava é do instrumento inteiro (maioria), não nota a nota
        o = int(np.median([round((v - int(a)) / 12) for a, v in d.items()])) * 12
        tab[k] = {a: round(int(a) + o + (v - int(a) - 12 * round((v - int(a)) / 12)), 2) for a, v in d.items()}
    (INS / "afinacao.json").write_text(json.dumps(tab, indent=0), encoding="utf-8")
    (INS / "LEIA.md").write_text("# Instrumentos gravados\nVSCO 2 Community Edition (Versilian Studios), CC0 1.0: uso comercial livre, sem crédito obrigatório. Origem: https://github.com/sgossner/VSCO-2-CE\nRefazer: `python 00-Sistema/01-Bin/sons.py baixar`. `afinacao.json` = nota MIDI medida de cada arquivo.\n", encoding="utf-8")
    print("instrumentos:", len(list(INS.rglob('*.ogg'))), "arquivos", round(sum(a.stat().st_size for a in INS.rglob('*.ogg')) / 1e6, 1), "MB ·", {k: f"{min(d.values()):.0f}-{max(d.values()):.0f}" for k, d in tab.items()})


# ---------- oficina de efeitos
_C = {}
def som(nome):
    if nome not in _C: _C[nome] = ler(INS / (nome + ".ogg"))
    return _C[nome]


def estica(x, k):  # k > 1 = mais agudo e curto (fita)
    if abs(k - 1) < 1e-3: return x
    i = np.arange(0, len(x) - 1, k); a = i.astype(int); f = (i - a)[:, None].astype(np.float32); return x[a] * (1 - f) + x[a + 1] * f


def filtro(x, lp=None, hp=None):
    n = len(x); m = 1 << int(np.ceil(np.log2(n + R // 4))); X = np.fft.rfft(x, m, axis=0); f = np.fft.rfftfreq(m, 1 / R); g = np.ones(len(f))
    if lp: g /= np.sqrt(1 + (f / lp) ** 6)
    if hp: g *= (f / hp) ** 2 / np.sqrt(1 + (f / hp) ** 4)
    return np.fft.irfft(X * g[:, None], m, axis=0)[:n].astype(np.float32)


def sala(x, mol=.12, t=.5, semente=1):
    r = np.random.default_rng(semente); n = int(t * R); h = r.normal(size=(n, 2)) * np.exp(-np.arange(n) / R * 6.9 / t)[:, None]; h[:int(.008 * R)] = 0; h /= np.sqrt((h ** 2).sum(0)); m = 1 << int(np.ceil(np.log2(len(x) + n)))
    w = np.fft.irfft(np.fft.rfft(x, m, axis=0) * np.fft.rfft(filtro(h.astype(np.float32), lp=5200, hp=250), m, axis=0), m, axis=0)[:len(x) + n]; w[:len(x)] += x / max(mol, 1e-3) if mol else x; return (w * mol).astype(np.float32)


SINT = {"pulso": (45, 68), "sub": (28, 40), "lamina": (48, 67)}
def sint(tipo, m, d, g=1.):
    """timbres eletrônicos próprios (onda somada na hora): pulso de máquina, subgrave e lâmina"""
    n = int((d + .12) * R); t = np.arange(n) / R; f = 440 * 2 ** ((m - 69) / 12); x = np.zeros((n, 2), np.float32)
    for c, dt in enumerate((.9985, 1.0015)):
        w = 2 * np.pi * f * dt * t
        if tipo == "pulso": x[:, c] = sum(np.sin(w * k) / k * np.exp(-t * (2.5 + k * 2.4)) for k in range(1, 15))
        elif tipo == "sub": x[:, c] = np.tanh(1.6 * (np.sin(2 * np.pi * f * t) + .28 * np.sin(4 * np.pi * f * t)))
        else: x[:, c] = sum(np.sin(w * k + k * c) / k ** 1.7 for k in range(1, 9)) * (.8 + .2 * np.sin(2 * np.pi * .31 * t + c))
    a = min(n // 2, int((.004 if tipo == "pulso" else .012 if tipo == "sub" else .45) * R)); s = min(n // 2, int((.06 if tipo != "lamina" else .4) * R)); x[:a] *= np.linspace(0, 1, a)[:, None]; x[-s:] *= np.linspace(1, 0, s)[:, None]; return x * .35 * g
def bumbo_e(): t = np.arange(int(.34 * R)) / R; x = np.sin(2 * np.pi * (46 * t + 5.2 * (1 - np.exp(-t * 34)))) * np.exp(-t * 11); return np.stack([x, x], 1).astype(np.float32)
def chimbal(i): x = np.random.default_rng(i).normal(0, 1, (int(.05 * R), 2)).astype(np.float32); return filtro(x * np.exp(-np.arange(len(x)) / R * 110)[:, None], hp=6500)


def nota(ins, m, dur=None, g=1., solta=.06):
    if ins in SINT: return sint(ins, m, dur or .5, g)
    t = _afina()[ins]; a = min(t, key=lambda k: abs(t[k] - m)); x = estica(som(f"{ins}/{a}"), 2 ** ((m - t[a]) / 12))
    if dur: n = min(len(x), int(dur * R)); x = x[:n].copy(); s = min(n, int(solta * R)); x[-s:] *= np.linspace(1, 0, s)[:, None] ** 1.5
    return x * g


_AF = None
def _afina():
    global _AF
    if _AF is None: _AF = json.loads((INS / "afinacao.json").read_text(encoding="utf-8"))
    return _AF


def junta(*camadas, dur=None):
    """camada = (onda, quando, ganho) ; devolve a soma"""
    n = max(int(t * R) + len(x) for x, t, g in camadas); o = np.zeros((n, 2), np.float32)
    for x, t, g in camadas: i = int(t * R); o[i:i + len(x)] += x * g
    if dur and len(o) > dur * R: o = o[:int(dur * R)]; k = int(min(.25, dur * .4) * R); o[-k:] *= (np.linspace(1, 0, k) ** 1.6)[:, None]
    return o


def corta(x, a=0, b=None, ent=.004, sai=.05): x = x[int(a * R):int(b * R) if b else None].copy(); i, s = min(len(x), max(1, int(ent * R))), min(len(x), int(sai * R)); x[:i] *= np.linspace(0, 1, i)[:, None]; x[-s:] *= np.linspace(1, 0, s)[:, None]; return x
def rev(x, d, curva=2.2): y = x[:int(d * R)][::-1].copy(); return y * (np.linspace(0, 1, len(y)) ** curva)[:, None]
def corre(ins, notas, passo, g=1., d=.5, t0=0., ac=0.): return [(nota(ins, m, d), t0 + i * passo * (1 - ac * i / len(notas)), g * (.65 + .35 * i / max(1, len(notas) - 1))) for i, m in enumerate(notas)]
def cresc(nome, d): x = som(nome); p = int(np.argmax(np.convolve(np.abs(x).max(1), np.ones(2400) / 2400, "same"))); a = max(0, p - int(d * R)); return corta(x[a:p], ent=d * .5, sai=.03)


def receitas():
    """família -> lista de (onda, segundo do pico). Cada variante é um instrumento diferente, não o mesmo som mexido."""
    s, F = som, {}
    penta = [0, 2, 4, 7, 9, 12, 14, 16]
    # PASSAGEM: troca de cena. Respiro curto que chega num toque macio; sem vento de ruído
    F["passagem"] = [
        (junta((rev(filtro(s("prato1"), hp=500), .34), 0, .5), (nota("harpa", 62, .9), .34, .7), (nota("harpa", 69, .9), .37, .55), (filtro(s("bumbo3"), lp=160), .34, .5), dur=1.1), .34),
        (junta((corta(s("raspa"), .05, .42, .05, .12), 0, .35), (nota("baixo", 38, .8), .3, .9), (s("mad1"), .3, .35), dur=1.0), .30),
        (junta((corta(s("cabasar"), .0, .3, .12, .03), 0, .6), (s("logl"), .28, .75), (s("logh"), .36, .4), dur=.8), .28),
        (junta(*corre("pizz", [67, 69, 72, 76], .055, .55, .4), (nota("pizzg", 48, .8), .23, .8), (s("trim"), .23, .2), dur=.95), .23),
        (junta((corta(filtro(s("pele1"), hp=90), .1, .45, .15, .06), 0, .6), (s("tumba"), .32, .7), (s("choc2"), .24, .5), (s("choc1"), .32, .5), dur=.8), .32),
        (junta((rev(s("arvore1"), .3), 0, .28), (nota("marimba", 55, .8), .3, .8), (nota("marimba", 67, .8), .3, .45), dur=1.0), .30),
        (junta((corta(s("rufo"), .6, .92, .22, .02), 0, .45), (filtro(s("timp2"), lp=900), .32, .6), (s("pand"), .32, .22), dur=1.0), .32),
    ]
    # CHEGADA: algo entra e assenta no lugar
    F["chegada"] = [
        (junta((nota("marimba", 60, .7), 0, .8), (nota("marimba", 67, .7), .07, .6), (s("mad2"), 0, .5), dur=.7), .0),
        (junta((s("conga"), 0, .7), (s("choc1"), 0, .5), (nota("pizz", 72, .4), .03, .5), dur=.5), .0),
        (junta((nota("pizzg", 52, .6), 0, .9), (nota("pizz", 76, .4), .06, .45), dur=.6), .0),
        (junta((s("logh"), 0, .8), (nota("xilo", 79, .4), .05, .3), dur=.5), .0),
        (junta((nota("clarinete", 67, .3), 0, .5), (nota("clarinete", 72, .35), .08, .6), (s("mad1"), .08, .3), dur=.6), .08),
        (junta((nota("baixo", 43, .6), 0, .9), (s("quinto"), .0, .35), dur=.6), .0),
    ]
    # DESCIDA: cai, escorrega, desliga
    F["descida"] = [
        (junta((corta(s("gdesce1"), 0, 1.1, .004, .3), 0, .45), (s("tumba"), 1.0, .5), dur=1.4), 1.0),
        (junta(*corre("xilo", [84, 81, 79, 76, 74, 72, 69, 67], .06, .4, .3), (s("logl"), .5, .7), dur=.95), .50),
        (junta((corta(s("queda1"), 0, .9, .01, .2), 0, .55), (filtro(s("bumbo3"), lp=200), .72, .6), dur=1.2), .72),
        (junta(*corre("harpa", [86, 83, 79, 76, 74, 71, 67, 62], .05, .5, .7), (nota("pizzg", 43, .8), .42, .8), dur=1.2), .42),
        (junta(*corre("pizz", [79, 76, 72, 67, 64], .08, .55, .35), (nota("baixo", 36, .9), .42, 1.), dur=1.1), .42),
    ]
    # SUBIDA: ergue, liga, cresce
    F["subida"] = [
        (junta(*corre("xilo", [67, 69, 72, 74, 76, 79, 84], .06, .4, .3), (s("tri"), .42, .25), dur=1.0), .42),
        (junta(*corre("harpa", [60, 64, 67, 71, 74, 79, 83, 86], .05, .5, .8), dur=1.2), .38),
        (junta((corta(s("gsobe2"), 0, 1., .004, .25), 0, .45), (nota("glock", 84, .8), .85, .3), dur=1.4), .85),
        (junta(*corre("pizzg", [43, 47, 50, 55, 59], .09, .7, .4), (nota("pizz", 79, .5), .45, .6), dur=.95), .45),
    ]
    # IMPACTO: bate e pesa; corpo grave + ataque + cauda de sala
    F["impacto"] = [
        (junta((s("bumbo2"), 0, 1.), (filtro(s("metal1"), lp=1800), 0, .28), (s("chicote"), 0, .3), dur=1.5), .0),
        (junta((s("timp1"), 0, .9), (s("grave2"), 0, .7), (filtro(s("freio"), lp=2500), 0, .2), dur=1.6), .0),
        (junta((estica(s("logl"), .6), 0, .9), (s("bumbo1"), 0, .7), (s("mad3"), 0, .5), dur=1.0), .0),
        (junta((estica(s("bigorna"), .55), 0, .3), (s("bumbo1"), 0, .9), (s("timp2"), .01, .5), dur=1.6), .0),
    ]
    F["impacto-seco"] = [  # carimbo, peça que encaixa
        (junta((s("mad3"), 0, .8), (filtro(s("bumbo3"), lp=220), 0, .7), dur=.45), .0),
        (junta((s("chicote2"), 0, .6), (s("tumba"), 0, .6), dur=.45), .0),
        (junta((s("clave2"), 0, .5), (s("logl"), 0, .8), dur=.5), .0),
        (junta((s("caixa1"), 0, .5), (s("grave1"), 0, .7), dur=.5), .0),
    ]
    # TOQUE: miudeza de interface, letra, traço
    F["toque"] = [(junta((s("mad2"), 0, .9), dur=.2), .0), (junta((s("clave1"), 0, .7), dur=.2), .0), (junta((s("trim"), 0, .5), (s("mad2"), 0, .4), dur=.25), .0), (junta((nota("xilo", 84, .2), 0, .6), dur=.22), .0), (junta((s("agogo"), 0, .35), (s("mad1"), 0, .4), dur=.22), .0), (junta((s("choc1"), 0, .9), dur=.18), .0)]
    # REVELAÇÃO: cresce e abre
    F["revelacao"] = [
        (junta((cresc("pratoc", .9), 0, .5), (nota("harpa", 50, 1.6), .9, .6), *[(nota("glock", m, 1.4), .9 + i * .05, .3) for i, m in enumerate([74, 78, 81, 86])], (s("timp2"), .9, .5), dur=2.6), .9),
        (junta((cresc("timpr", .9), 0, .5), *[(nota("trompa", m, 1.3, solta=.5), .9, .4) for m in (50, 57, 62)], (s("prato2"), .9, .25), dur=2.6), .9),
        (junta((corta(s("sinosub"), 0, 1., .02, .2), 0, .35), *[(nota("marimba", m, 1.2), .9 + i * .04, .55) for i, m in enumerate([48, 55, 64, 72])], dur=2.2), .9),
    ]
    F["tensao"] = [
        (junta((cresc("pratom", 1.6), 0, .6), (corta(s("pele2"), .2, 1.7, .5, .05), 0, .4), dur=1.6), 1.6),
        (junta((cresc("timpr", 1.6), 0, .7), (rev(s("gongoa"), 1.4), .2, .3), dur=1.6), 1.6),
        (junta((corta(s("pratoarco"), .2, 1.8, .6, .05), 0, .5), *[(nota("arco", 38, .2), i * .16, .25 + i * .05) for i in range(10)], dur=1.6), 1.6),
    ]
    # HUMOR: teatro de boneco, não "boing" de banco
    F["humor"] = [
        (junta((s("flex1"), 0, .6), dur=.9), .0), (junta((corta(s("vibra"), 0, 1.1, .004, .3), 0, .6), dur=1.1), .0), (junta((corta(s("queda2"), 0, 1.1, .01, .25), 0, .6), dur=1.1), .0),
        (junta(*[(nota("fagote", m, .22), t, .7) for m, t in ((50, 0), (49, .16), (48, .32), (43, .5))], dur=.9), .5), (junta((s("guiroc"), 0, .6), (nota("tuba", 41, .3), .18, .7), dur=.6), .18),
        (junta((s("chicote"), 0, .4), (nota("fagote", 55, .15), .12, .6), (nota("fagote", 43, .3), .26, .8), dur=.7), .26),
    ]
    F["mecanica"] = [(junta((corta(s("catraca"), 0, .7), 0, .6), dur=.7), .0), (junta((corta(s("catracal"), 0, 1.6, .01, .2), 0, .6), dur=1.6), .0), (junta((corta(s("corrente"), 0, .8, .05, .2), 0, .4), (s("freio"), .0, .2), dur=.9), .0), (junta((s("guiro"), 0, .5), (s("mad1"), .2, .5), dur=.6), .2)]
    # MAQUINA: trava, corrente, catraca, pressão, corrente elétrica (desenho técnico, engenharia)
    zum = lambda d: (lambda t: np.stack([sum(np.sin(2 * np.pi * 60 * k * t + c) / k for k in (1, 2, 3, 5, 8)) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 15 * t))) * np.minimum(1, t / (d * .5)) * np.minimum(1, (d - t) / (d * .25)) for c in (0, .6)], 1).astype(np.float32))(np.arange(int(d * R)) / R)
    F["maquina"] = [
        (junta((filtro(s("freio"), lp=2200), 0, .35), (s("mad3"), 0, .6), (filtro(s("bumbo3"), lp=200), .02, .8), dur=.7), .0),
        (junta((corta(s("corrente"), 0, .45, .02, .1), 0, .5), (filtro(s("metal1"), lp=1500), .34, .3), (s("grave1"), .34, .8), dur=1.0), .34),
        (junta((corta(s("catraca"), 0, .34, .01, .04), 0, .6), (s("caixa1"), .34, .4), (filtro(s("bumbo3"), lp=200), .34, .9), dur=.8), .34),
        (junta((rev(filtro(s("prato1"), hp=1800), .3), 0, .35), (estica(s("bigorna"), .5), .3, .16), (s("bumbo1"), .3, .8), dur=1.3), .30),
        (junta((zum(.7), 0, .35), (s("clave1"), .52, .4), (s("grave1"), .52, .6), dur=.95), .52),
    ]
    F["agua"] = [(junta((corta(s("bolhas"), .2, 1.4, .05, .3), 0, .7), (nota("marimba", 79, .4), .1, .3), (nota("marimba", 84, .4), .25, .25), dur=1.3), .1)]
    return F


# som antigo -> família nova (vale para todos os motores; o nome do arquivo continua o mesmo)
TROCA = {"whoosh.wav": "passagem", "whoosh-cine.mp3": "passagem", "impacto.mp3": "impacto", "impacto-trailer.mp3": "impacto", "pop.wav": "chegada", "click.wav": "toque", "tick.wav": "toque", "carimbo.wav": "impacto-seco",
         "earshot/whoosh.wav": "passagem", "earshot/whoosh_soft.wav": "passagem", "earshot/impact.wav": "impacto", "earshot/hit.wav": "impacto-seco", "earshot/boom_grave.wav": "impacto", "earshot/pop.wav": "chegada", "earshot/tick.wav": "toque", "earshot/click.wav": "toque",
         "earshot/drop.wav": "descida", "earshot/riser.wav": "tensao", "earshot/swell.wav": "tensao", "earshot/sting.wav": "revelacao", "earshot/glint.wav": "toque", "earshot/success.wav": "subida", "earshot/logo.wav": "revelacao"}


def _forca(x): e = np.abs(x).max(1) if x.ndim > 1 else np.abs(x); n = R // 20; k = len(e) // n or 1; return float(np.sqrt(max(np.mean(x[i * n:(i + 1) * n] ** 2) for i in range(k)) + 1e-12))


def montar():
    EST.mkdir(parents=True, exist_ok=True); D = {}
    for fam, L in receitas().items():
        for i, (x, p) in enumerate(L, 1):
            x = sala(filtro(x, hp=35), .06 if fam in ("toque", "impacto-seco") else .10, .28 if fam in ("toque", "impacto-seco") else .7, i); f = np.nonzero(np.abs(x).max(1) > np.abs(x).max() * .004)[0]; x = x[:f[-1] + 1]; n = min(len(x), int(.06 * R)); x[-n:] *= np.linspace(1, 0, n)[:, None]
            x = np.tanh(x / np.abs(x).max() * 1.15) / np.tanh(1.15); x *= .13 / _forca(x); x *= min(1, .89 / np.abs(x).max()); gravar(EST / f"{fam}-{i}.wav", x); D.setdefault(fam, []).append(dict(arq=f"estudio/{fam}-{i}.wav", pico=p, dur=round(len(x) / R, 2)))
    velho = SFX / "estudio/forca-antiga.json"; V = json.loads(velho.read_text(encoding="utf-8")) if velho.exists() else {}
    for k, (nome, fam) in enumerate(TROCA.items()):
        a = SFX / nome
        if not a.exists(): continue
        if nome not in V: V[nome] = _forca(ler(a))  # guarda o volume do som que saiu: as mixagens prontas não mudam de nível
        v = D[fam][k % len(D[fam])]; x = ler(SFX / v["arq"]); x *= V[nome] / _forca(x); x *= min(1, .97 / np.abs(x).max()); gravar(a, x)
    velho.write_text(json.dumps(V, indent=0), encoding="utf-8"); (EST / "indice.json").write_text(json.dumps(D, indent=1, ensure_ascii=False), encoding="utf-8")
    print("efeitos:", {k: len(v) for k, v in D.items()}, "· nomes antigos trocados:", len(V))


_IX = None
def indice():
    global _IX
    if _IX is None: _IX = json.loads((EST / "indice.json").read_text(encoding="utf-8"))
    return _IX
def _num(s): return int(hashlib.sha1(str(s).encode()).hexdigest()[:12], 16)
def pega(fam, i=0, semente=""): L = indice()[fam]; v = L[(i + _num(str(semente) + fam)) % len(L)]; return SFX / v["arq"], v["pico"]


def variante(nome, i=0, semente=""):
    """som antigo pedido pelo motor -> variante nova da vez (nunca duas iguais seguidas), no mesmo volume do antigo: (arquivo, ganho)"""
    fam = TROCA.get(nome.replace("\\", "/"))
    if not fam or not (EST / "indice.json").exists(): return SFX / nome, 1.
    V = json.loads((EST / "forca-antiga.json").read_text(encoding="utf-8")); a, _ = pega(fam, i, semente); return a, V.get(nome, .13) / .13


# ---------- compositor
ESC = {"maior": [0, 2, 4, 5, 7, 9, 11], "menor": [0, 2, 3, 5, 7, 8, 10], "dorico": [0, 2, 3, 5, 7, 9, 10], "mixo": [0, 2, 4, 5, 7, 9, 10], "lidio": [0, 2, 4, 6, 7, 9, 11], "harm": [0, 2, 3, 5, 7, 8, 11]}
CLIMA = {  # bpm, modos, progressões (graus), baixo, base, melodia, colchão, percussão, suingue
    "curioso": dict(bpm=(104, 122), modos=["dorico", "mixo", "maior"], prog=[[0, 3, 4, 0], [0, 5, 3, 4], [0, 1, 4, 0], [0, 6, 3, 4]], baixo=["baixo", "fagote"], base=["pizz", "marimba", "pizzg"], mel=["clarinete", "xilo", "flauta", "marimba"], pad=["celos"], perc="leve", sw=(.0, .16)),
    "divertido": dict(bpm=(116, 136), modos=["maior", "mixo", "lidio"], prog=[[0, 3, 0, 4], [0, 5, 1, 4], [0, 2, 3, 4]], baixo=["tuba", "baixo"], base=["pizz", "marimba"], mel=["xilo", "flauta", "clarinete"], pad=["trompa"], perc="festa", sw=(.08, .24)),
    "tecnico": dict(bpm=(96, 110), modos=["dorico", "menor"], prog=[[0, 0, 5, 6], [0, 5, 3, 4], [0, 0, 3, 4], [0, 3, 5, 6]], baixo=["sub"], base=["pulso"], mel=["trompa", "celos", "cordas"], pad=["lamina"], perc="maquina", sw=(0, 0)),
    "tenso": dict(bpm=(84, 100), modos=["menor", "harm"], prog=[[0, 5, 3, 4], [0, 0, 5, 4], [0, 3, 0, 4]], baixo=["arco", "baixo"], base=["arco", "pizzg"], mel=["fagote", "trompa", "clarinete"], pad=["celos", "cordas"], perc="grave", sw=(0, 0)),
    "epico": dict(bpm=(88, 104), modos=["menor", "dorico"], prog=[[0, 5, 2, 6], [0, 6, 5, 4]], baixo=["arco", "tuba"], base=["arco"], mel=["trompa", "cordas"], pad=["cordas", "celos"], perc="grave", sw=(0, 0)),
    "terno": dict(bpm=(76, 92), modos=["maior", "lidio"], prog=[[0, 4, 5, 3], [0, 2, 3, 4], [0, 5, 3, 4]], baixo=["celos", "baixo"], base=["harpa"], mel=["flauta", "glock", "harpa"], pad=["cordas"], perc="nada", sw=(0, .06)),
}
CHAVES = {"tenso": "perigo golpe guerra morte crime medo alerta risco vazou hack virus assassin mister desaparec doenca bomba toxic veneno", "epico": "espaco foguete planeta imperio historia recorde gigante universo buraco negro conquista super agi", "tecnico": "chip codigo github instal sistema dados rede servidor motor engrenagem maquina processador api software programa robotica",
          "divertido": "meme engracad humor gato cachorro comida festa brinquedo erro bobo mico piada", "terno": "familia crianca saude amor amigo natureza memoria vida sono cerebro bebe"}


def clima_de(txt):
    t = unicodedata.normalize("NFD", txt.lower()).encode("ascii", "ignore").decode(); p = {c: sum(len(re.findall(r"\b" + w, t)) for w in ws.split()) for c, ws in CHAVES.items()}; c = max(p, key=p.get); return c if p[c] > 1 else "tecnico"  # na dúvida, trilha adulta: marimba e xilofone só com clima divertido/curioso


def trilha(destino, dur, texto="", clima=None, cortes=(), semente=None, alvo=-20.):
    """Compõe e toca com instrumentos gravados. Semente = projeto: tom, andamento, harmonia, tema e orquestra só deste vídeo. Muda de camada nos cortes e fecha no fim."""
    clima = clima or clima_de(texto); C = CLIMA[clima]; r = np.random.default_rng(_num((semente or Path(destino).stem) + "|" + clima)); pe = lambda L: L[int(r.integers(len(L)))]
    modo = ESC[pe(C["modos"])]; tom = int(r.integers(48, 60)); prog = pe(C["prog"]); prog2 = pe(C["prog"]); comp = pe([4, 4, 4, 3]); sw = r.uniform(*C["sw"]); bp = r.uniform(*C["bpm"])
    nc = max(2, round(dur * bp / 60 / comp)); bt = dur / (nc * comp + 1.2); n = int((dur + .02) * R); pistas = {}; cortes = [c for c in cortes if 0 < c < dur]
    grau = lambda g, o=0: tom + modo[g % 7] + 12 * (g // 7) + 12 * o
    def poe(p, x, t, g=1., pan=0.):
        o = pistas.setdefault(p, np.zeros((n, 2), np.float32)); i = int(max(0, t) * R)
        if i < n: x = x[:n - i]; o[i:i + len(x)] += x * g * np.array([1 - max(0, pan), 1 + min(0, pan)], np.float32)
    def vai(m, ins):  # traz a nota para a região boa do instrumento
        v = sorted(SINT[ins] if ins in SINT else _afina()[ins].values()); a, b = v[0] - 2, v[-1] + 3
        while m < a: m += 12
        while m > b: m -= 12
        return m
    hum = lambda: r.normal(0, .006); quando = lambda c, b: (c * comp + b + (sw if abs(b % 1 - .5) < .01 else 0)) * bt
    iB, iA, iP = pe(C["baixo"]), pe(C["base"]), pe(C["pad"]); iM = pe([m for m in C["mel"] if m != iA]); iM2 = pe([m for m in C["mel"] if m not in (iA, iM)] or C["mel"])
    # tema: célula rítmica + contorno, repetidos com resposta diferente (o ouvido reconhece; nenhum outro vídeo tem)
    ritmos = {4: [[0, .5, 1, 2, 2.5, 3], [0, 1, 1.5, 2.5, 3], [0, .5, 1.5, 2, 3], [.5, 1, 1.5, 2.5, 3.5], [0, .75, 1.5, 2, 2.5]], 3: [[0, 1, 1.5, 2], [0, .5, 1, 2], [.5, 1, 2, 2.5]]}[comp]; rA, rB = pe(ritmos), pe(ritmos); passo = lambda k: np.cumsum(r.choice([-2, -1, 1, 2, 3, -3], k, p=[.15, .27, .27, .16, .08, .07])); mA, mB = passo(len(rA)), passo(len(rB)); arp = pe([[0, 2, 4, 2], [0, 4, 2, 4], [4, 2, 0, 2], [0, 2, 4, 7]]); bx = pe({4: [[0, 2], [0, 1.5, 2, 3], [0, 2, 3.5], [0, 2.5]], 3: [[0], [0, 2], [0, 1.5]]}[comp])
    eletr = iA in SINT; rA, rB, mA, mB = ([0, 2.5], [0, 1.5], mA[:2], mB[:2]) if eletr else (rA, rB, mA, mB)
    secao = lambda t: sum(t >= c - bt * .5 for c in cortes) if cortes else int(t / dur * 5); ultima = len(cortes) if cortes else 4
    for c in range(nc):
        s = secao(quando(c, 0)); f = s % 4; P = prog if (c // 4) % 3 != 2 else prog2; g = P[c % 4]; ac = [g, g + 2, g + 4]; fim = c == nc - 1
        for k, b in enumerate(bx): m = vai(grau(g if k % 2 == 0 else g + 4, -1), iB); poe("baixo", nota(iB, m, bt * 1.4), quando(c, b) + hum(), .95 if k == 0 else .72)
        if eletr:  # sequência de 16 avos com acento que anda
            for k in range(comp * 4):
                if f == 2 and k % 4 == 2: continue
                poe("base", nota(iA, vai(grau(g + arp[k % 4] + (7 if k % 7 == 3 else 0), 1), iA), bt * .3), quando(c, k / 4), (.7 if k % 3 == 0 else .38) * (.7 if s == 0 else 1), .3 * (-1) ** k)
        for k in range(0 if eletr else comp * 2):
            if f == 2 and k % 2 == 0 or c == 0 and k < 2: continue
            q = arp[k % 4]; poe("base", nota(iA, vai(grau(g + q, 1 if iA != "arco" else 0), iA), bt * .9), quando(c, k / 2) + hum(), (.62 if k % 2 == 0 else .42) * (1.15 if k == 0 else 1), .25)
        if f in (1, 3) or s == ultima:
            for j, h in enumerate(ac[:2] if iP == "celos" else ac): poe("pad", sala(nota(iP, vai(grau(h, 0 if iP == "celos" else 1), iP), bt * comp * 1.02, solta=.25), .2, 1.2, 3), quando(c, 0), .22, -.3 + .3 * j)
        if c >= 1 and c % 4 != 3 or s == ultima:
            rt, mo = (rA, mA) if c % 2 == 0 else (rB, mB); quem = iM if (s // 2) % 2 == 0 else iM2
            for b, d in zip(rt, mo):
                if r.random() < .10 or (fim and b > 1): continue
                gr = g + int(d); gr = min(ac + [a + 7 for a in ac] + [a - 7 for a in ac], key=lambda a: abs(a - gr)) if b % 1 == 0 else gr; poe("mel", nota(quem, vai(grau(gr, 1 + (quem in ("glock", "xilo", "flauta"))), quem), bt * (2.2 if eletr else .95)), quando(c, b) + hum(), .62 * r.uniform(.82, 1.05), -.2)
        pc = C["perc"]; b2 = range(comp * 2)
        if pc in ("leve", "festa") and s > 0:
            for k in b2: poe("perc", som(["choc1", "choc2", "maraca"][(c + k) % 3 if k % 3 == 0 else 0]), quando(c, k / 2) + hum(), .30 if k % 2 else .18, .35)
            for b in ((1, 3) if comp == 4 else (1, 2)): poe("perc", som("mad1" if pc == "leve" else "pand"), quando(c, b), .22, -.3)
            if pc == "festa": poe("perc", som("bumbo3"), quando(c, 0), .5)
        if pc == "maquina":
            for b in ((0, 2) if s == 0 else range(comp)): poe("perc", bumbo_e(), quando(c, b), .8 if b % 2 == 0 else .5)
            if s > 0:
                for k in range(comp * 4): poe("perc", chimbal(k), quando(c, k / 4), .05 if k % 4 != 2 else .11, .25)
                poe("perc", filtro(som("freio"), lp=1600), quando(c, comp - 1), .10, -.3); poe("perc", som("grave1"), quando(c, comp - 1.5), .3)
        if pc == "relogio":
            for k in range(comp): poe("perc", som("mad2" if k % 2 else "clave1"), quando(c, k), .26, .3 if k % 2 else -.3)
            if s > 0: poe("perc", som("tumba"), quando(c, 0), .35); poe("perc", som("conga"), quando(c, comp - 1.5), .25)
        if pc == "grave" and (s > 0 or c > 1): poe("perc", som("bumbo1"), quando(c, 0), .6); poe("perc", som("timp2"), quando(c, comp - 1), .25)
    tf = quando(nc, 0); [poe("base", nota(i, vai(grau(h, o), i), 1.6), tf + j * .02, .55) for j, (i, h, o) in enumerate([(iB, 0, -1), (iA, 0, 1), (iA, 2, 1), (iA, 4, 1), (iM, 7, 1)])]
    m = np.zeros((n, 2), np.float32); G = dict(baixo=.8, base=.7, pad=.42, mel=.95, perc=.6)
    for k, x in pistas.items(): m += filtro(x, hp=45 if k == "baixo" else 140, lp=None if k != "pad" else 5200) * (G[k] / (np.sqrt(np.mean(x ** 2)) * 9 + 1e-6) * .25 if k != "perc" else G[k])
    m = sala(m, .13, .9, 7)[:n]; k = int(.35 * R); m[-k:] *= np.linspace(1, 0, k)[:, None]; m = np.tanh(m / (np.percentile(np.abs(m), 99.7) + 1e-6) * .9) * .8
    # abre espaço para a voz (1 a 3,5 kHz) e acerta a força
    X = np.fft.rfft(m, axis=0); f = np.fft.rfftfreq(len(m), 1 / R); X *= (1 - .38 * np.exp(-(np.log2(np.maximum(f, 1) / 1900) / .75) ** 2))[:, None]; m = np.fft.irfft(X, len(m), axis=0); m *= 10 ** (alvo / 20) / (np.sqrt(np.mean(m ** 2)) + 1e-9); m *= min(1, .95 / np.abs(m).max())
    gravar(destino, m); print(f"trilha única: {Path(destino).name} · {clima} · {60 / bt:.0f} bpm · compasso {comp} · tom {list(NOTA)[tom % 12]} · {iB}+{iA}+{iM}/{iM2}+{iP}"); return Path(destino)


PADRAO = {None, "", "unica", "única", "synthwave_sun-in-your-eyes.mp3"}  # sem música escolhida pelo dono = trilha única do tema
def trilha_do_projeto(proj, dur=None, refaz=False):
    """trilha única do projeto em audio/trilha.mp3 (usada por todos os motores no lugar da música repetida)"""
    proj = Path(proj); d = proj / "audio/trilha.mp3"
    if not dur:
        for a in (proj / "audio/filme.wav", proj / "audio/narracao.wav"):
            if a.exists(): dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(a)], capture_output=True, text=True).stdout) + 1.5; break
    dur = float(dur or 45); marca = d.with_suffix(".json")
    if d.exists() and not refaz and marca.exists() and abs(json.loads(marca.read_text())["dur"] - dur) < .6: return d
    t = " ".join((proj / a).read_text(encoding="utf-8", errors="ignore") for a in ("ROTEIRO.md", "roteiro.json") if (proj / a).exists())[:6000]; cl = re.search(r"^clima:[ \t]*(\w+)", t, re.M); cortes = []
    for a in ("filme.json", "roteiro.json"):
        if (proj / a).exists():
            c = json.loads((proj / a).read_text(encoding="utf-8")).get("cenas") or []
            if c and "ini" in c[0]: cortes = [x["ini"] for x in c]
            elif c and all("duracao" in x for x in c): cortes = list(np.cumsum([x["duracao"] for x in c])[:-1])
            if cortes: break
    trilha(d, dur, t, cl[1] if cl and cl[1] in CLIMA else None, cortes, semente=proj.name, alvo=-14.); marca.write_text(json.dumps(dict(dur=dur))); return d


def sonorizar(video, saida, texto="", clima=None):
    q = lambda *a: subprocess.run(["ffprobe", "-v", "error", *a, "-of", "csv=p=0", str(video)], capture_output=True, text=True).stdout.split()
    dur = float(q("-show_entries", "format=duration")[0]); n = int(dur * R); e = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(video), "-vf", "scale=160:-2,select='gt(scene,0.22)',showinfo", "-an", "-f", "null", "-"], capture_output=True, text=True).stderr
    cortes = []; [cortes.append(t) for t in map(float, re.findall(r"pts_time:([\d.]+)", e)) if .6 < t < dur - .6 and (not cortes or t - cortes[-1] > 1.1)]
    voz = ler(video)[:n] if "audio" in q("-show_entries", "stream=codec_type") else np.zeros((n, 2), np.float32); voz = np.pad(voz, ((0, n - len(voz)), (0, 0))); tem = np.abs(voz).max() > .02; t = Path(saida).with_suffix(".trilha.wav")
    m = np.pad(ler(trilha(t, dur, texto or Path(video).stem, clima, cortes, semente=Path(video).stem, alvo=-14.)), ((0, R), (0, 0)))[:n]; t.unlink(); fx = np.zeros((n, 2), np.float32)
    for i, c in enumerate(cortes): a, pico = pega("passagem", i, Path(video).stem); x = ler(a); k = int(max(0, c - pico) * R); x = x[:n - k]; fx[k:k + len(x)] += x * .45
    k = np.convolve((np.convolve(np.abs(voz[:, 0]), np.ones(4800) / 4800, "same") > .012).astype(np.float32), np.ones(12000) / 12000, "same")[:, None]; mix = (voz + fx + m * ((.36 - .17 * k) if tem else .8)) * .8
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-f", "f32le", "-ac", "2", "-ar", str(R), "-i", "-", "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(saida)], input=mix.astype(np.float32).tobytes(), check=True); print("cortes sonorizados:", [round(c, 2) for c in cortes], "->", saida)


if __name__ == "__main__":
    a = [x for x in sys.argv[1:] if not x.startswith("--")]; o = dict(x[2:].split("=", 1) for x in sys.argv[1:] if x.startswith("--") and "=" in x)
    if not a: sys.exit(__doc__)
    if a[0] == "baixar": baixar()
    elif a[0] == "montar": montar()
    elif a[0] == "listar": [print(f"{k:13}", " · ".join(f"{i + 1}: {v['dur']}s pico {v['pico']}" for i, v in enumerate(L))) for k, L in indice().items()]
    elif a[0] == "sonorizar": sonorizar(a[1], a[2], o.get("texto", ""), o.get("clima"))
    elif a[0] == "trilha":
        if a[1].endswith((".mp3", ".wav")): trilha(a[1], float(o.get("dur", 40)), o.get("texto", Path(a[1]).stem), o.get("clima"))
        else: import produzir; trilha_do_projeto(produzir.achar_projeto(a[1]), float(o["dur"]) if "dur" in o else None, True)
