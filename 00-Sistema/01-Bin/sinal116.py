"""SINAL NEON (estilo 116): documentário escuro 9:16 em que UM verde-limão mostra o invisível. Skill: sinal-neon.
Motor: FERRAMENTAS/SinalNeon (identidade/*.json = DNA; src/ = engine). Cada vídeo só tem ROTEIRO.md, DESIGN.md, video.json e módulos .js de cena.

Uso (python 00-Sistema/01-Bin/sinal116.py ...):
  novo <slug>                     pasta com ROTEIRO.md, DESIGN.md (modelo) e video.json inicial
  voz <slug>                      ROTEIRO.md -> audio/narracao.wav + palavras com tempo (voz Well, 01)
  cenas <slug>                    gera video.json com 1 cena por fala (templates de partida) se ainda não existir
  previa <slug> [t ...]           1 quadro por cena (ou nos tempos dados) -> previa/_PRANCHA.jpg
  rascunho <slug> [de ate]        vídeo 540x960 a 30 q/s com voz, para conferir movimento -> previa/rascunho.mp4
  final <slug>                    1080x1920 a 60 q/s + voz seca -> VIDEOS PRONTOS/NN-<slug>.mp4 + previa/_FINAL.jpg + conferir
  conferir <slug|mp4>             impressão digital nossa x referência (luz, cor, faixa da legenda, movimento, áudio)
  comparar <slug>                 folha lado a lado identificada (REFERÊNCIA x GERADO) pelos pares de <projeto>/comparar.json
  calibrar                        refaz 5 momentos da referência com os templates e dá nota 0-100 por quadro
"""
import json, re, subprocess, sys, wave
from pathlib import Path

import numpy as np

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[1]
sys.path.insert(0, str(AQUI))
import pastas  # noqa: E402
import produzir as p  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8")


def pasta(*nomes):
    """1ª pasta que existe: o projeto passou por renomeação (PROJETOS -> 04-Projetos etc.)."""
    return next((RAIZ / n for n in nomes if (RAIZ / n).exists()), RAIZ / nomes[0])


PROJ = pasta("04-Projetos", "PROJETOS")
PRONTOS = pasta("06-Videos-Prontos", "VIDEOS PRONTOS")
MOTOR = pasta("01-Ferramentas/29-SinalNeon", "FERRAMENTAS/SinalNeon")
CAT = pasta("02-Referencias/02-Catalogo")
REF = pasta("02-Referencias/04-Colecoes/01-DNA116") / "ref.mp4"
DNA = CAT / "06-Dark-Neon-Tech" / "116_sinal-neon-documentario"
TMP = RAIZ / ".tmp-agente/sinal116"
p.PROJETOS, p.PRONTOS = PROJ, PRONTOS


def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)


def node(*a):
    r = subprocess.run(["node", "render.mjs", *map(str, a)], cwd=MOTOR)
    if r.returncode: sys.exit("✗ render falhou (veja o erro acima)")


def folha(arqs, saida, cols=5, larg=360):
    from PIL import Image, ImageDraw
    ims = [Image.open(a).convert("RGB") for a in arqs]; h = round(larg * ims[0].height / ims[0].width); L = -(-len(ims) // cols)
    o = Image.new("RGB", (cols * (larg + 4), L * (h + 4)), (40, 40, 40)); d = ImageDraw.Draw(o)
    for i, im in enumerate(ims):
        x, y = i % cols * (larg + 4), i // cols * (h + 4); o.paste(im.resize((larg, h)), (x, y)); d.text((x + 8, y + 6), Path(arqs[i]).stem, fill=(255, 200, 60))
    saida.parent.mkdir(parents=True, exist_ok=True); o.save(saida, quality=88); print("folha:", saida)


def novo(slug):
    import design_check
    d = PROJ / pastas.nome_novo(slug)
    if d.exists(): sys.exit(f"já existe: {d}")
    for s in ("audio", "assets", "previa"): (d / s).mkdir(parents=True)
    (d / "ROTEIRO.md").write_text(f"titulo: {slug}\ntempo: 1.3\ntempoFinal: 1.1\nduracaoMax: 70\ndestaques: \n\n1. \n2. \n3. \n4. \n\n## Fontes\n- \n", encoding="utf-8")
    print("pasta:", d, "\n1) escreva o ROTEIRO.md  2) design_check.py novo", slug, " 3) sinal116.py voz", slug)


def voz(slug):
    import padrao01
    p.ouvir = lambda d: None; padrao01.aquecer_fundo = lambda: None; padrao01.voz(slug)


def cenas(slug):
    d = p.achar_projeto(slug); alvo = d / "video.json"
    if alvo.exists(): sys.exit("video.json já existe (edite direto)")
    r = p.ler_roteiro(d); t, cs, trs = 0, [], ["mergulho", "viagem", "ponto", "escuro", "lado"]
    for i, c in enumerate(r["cenas"]):
        cs.append(dict(id=f"f{i + 1}", modulo=f"cenas/f{i + 1}.js", ini=round(max(0, t - .1), 2), transicao=trs[i % 5], nota="Ilustração", fala=c["fala"])); t += c["duracao"]
    alvo.write_text(json.dumps(dict(titulo=r["titulo"], palavras="audio/narracao.words.json", duracao=round(t + .6, 2), destaques=r["destaques"], trocas=[], cenas=cs), ensure_ascii=False, indent=1), encoding="utf-8")
    print("criado", alvo, "· agora 1 módulo por cena (cenas/f1.js…) ou troque por \"template\" + \"params\" (skill sinal-neon)")


def exigir(d, final=False):
    import design_check
    design_check.exigir(d, final=final)


def previa(slug, *ts):
    d = p.achar_projeto(slug); exigir(d); q = d / "previa/quadros"
    for f in q.glob("*.jpg") if q.exists() else []: f.unlink()
    node(d, "quadros", *ts); folha(sorted(q.glob("*.jpg")), d / ("previa/_PRANCHA.jpg" if not ts else "previa/_QUADROS.jpg"))


def som(mudo, d, saida):
    """Áudio do DNA: só a voz, seca, mono nos dois canais, -14 LUFS (modo fiel). Sem trilha nem efeitos."""
    A = json.loads((MOTOR / "identidade/AUDIO_DNA.json").read_text(encoding="utf-8"))["entrega"]; wav = d / "audio/narracao.wav"
    f = f"loudnorm=I={A['lufs']}:TP={A['picoVerdadeiro']}:LRA=7"
    m = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(wav), "-af", f + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
    f += f":measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
    ff("-i", mudo, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", f + f",aresample={A['taxa']},apad", "-ac", "2", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", saida)


def rascunho(slug, *faixa):
    d = p.achar_projeto(slug); exigir(d); TMP.mkdir(parents=True, exist_ok=True); m = TMP / "rasc.mp4"
    node(d, "video", m, "--q=rascunho", *([f"--de={faixa[0]}", f"--ate={faixa[1]}"] if len(faixa) == 2 else []))
    if faixa: m.replace(d / "previa/trecho.mp4"); print(d / "previa/trecho.mp4")
    else: som(m, d, d / "previa/rascunho.mp4"); print(d / "previa/rascunho.mp4")


def final(slug):
    d = p.achar_projeto(slug); exigir(d, True); TMP.mkdir(parents=True, exist_ok=True); m = TMP / f"{slug}_mudo.mp4"
    node(d, "video", m); destino = next(iter(PRONTOS.glob(f"*-{slug}.mp4")), None)
    if not destino:
        n = [int(x.group(1)) for f in PRONTOS.rglob("*.mp4") if (x := re.match(r"(\d+)-", f.name))]; destino = PRONTOS / f"{max(n, default=0) + 1:02d}-{slug}.mp4"
    som(m, d, destino); m.unlink(); print("final:", destino); conferir(str(destino), d)


# ---------------- conferência: o vídeo é da família? (mesma medida nos dois, sem comparar conteúdo)
def impressao(v, n=48):
    import cv2
    c = cv2.VideoCapture(str(v)); fps = c.get(5); N = int(c.get(7)); dur = N / fps; Q = []; mov = []; ant = None; k = 0; passo = max(1, round(fps / 15))
    for i in range(n):
        c.set(1, int((i + .5) / n * N)); ok, a = c.read()
        if ok: Q.append(cv2.resize(a, (270, 480), interpolation=cv2.INTER_AREA))
    c.set(1, 0)
    while c.grab():  # movimento: o vídeo inteiro a 15 q/s
        if k % passo == 0:
            a = cv2.resize(c.retrieve()[1], (135, 240), interpolation=cv2.INTER_AREA).astype(int)
            if ant is not None: mov.append(float(np.abs(a - ant).mean()))
            ant = a
        k += 1
    X = np.stack(Q); hsv = np.stack([cv2.cvtColor(x, cv2.COLOR_BGR2HSV) for x in X]); lum = X.mean(3)
    verde = (hsv[..., 0] > 30) & (hsv[..., 0] < 48) & (hsv[..., 1] > 110) & (hsv[..., 2] > 60); azul = (hsv[..., 0] > 100) & (hsv[..., 0] < 115) & (hsv[..., 1] > 150) & (hsv[..., 2] > 120)
    viva = (hsv[..., 1] > 110) & (hsv[..., 2] > 60); fx = lambda a, b: lum[:, int(a * 480):int(b * 480)].mean()
    r = {"luz média": lum.mean(), "preto puro %": (lum < 10).mean() * 100, "luz topo (0-15%)": fx(0, .15), "luz legenda (16-26%)": fx(.16, .26), "luz palco (30-75%)": fx(.30, .75), "luz base (92-100%)": fx(.92, 1),
         "verde sinal %": verde.mean() * 100, "azul seleção %": azul[:, 70:130].mean() * 100, "verde entre as cores vivas %": 100 * verde.sum() / max(1, viva.sum()), "contraste p95": float(np.percentile(lum, 95)), "movimento (média)": float(np.mean(mov)), "repouso (p25)": float(np.percentile(mov, 25)), "fps": fps, "duração": dur}
    w = TMP / "x.wav"; TMP.mkdir(parents=True, exist_ok=True); ff("-i", v, "-ac", 2, "-ar", 48000, w)
    with wave.open(str(w)) as f: x = np.frombuffer(f.readframes(f.getnframes()), np.int16).reshape(-1, 2) / 32768
    w.unlink(); m = x.mean(1); k = len(m) // 2400; e = 20 * np.log10(np.sqrt((m[:k * 2400].reshape(k, 2400) ** 2).mean(1)) + 1e-7)
    r["lateral estéreo dB"] = 20 * np.log10(np.abs(x[:, 0] - x[:, 1]).mean() / (np.abs(m).mean() + 1e-9) + 1e-6); r["pausas mudas %"] = float((e < -55).mean() * 100)
    return r


# tolerância = (fator para baixo, fator para cima) sobre a referência, ou folga absoluta
TOL = {"luz média": (.6, 1.6), "preto puro %": (.75, 1.3), "luz topo (0-15%)": 6, "luz legenda (16-26%)": (.55, 1.8), "luz palco (30-75%)": (.6, 1.6), "luz base (92-100%)": 8, "verde sinal %": (.4, 2.6), "azul seleção %": (.5, 2), "verde entre as cores vivas %": 40, "contraste p95": (.6, 1.6), "movimento (média)": (.6, 1.7), "repouso (p25)": (.5, 2), "fps": (.99, 1.01), "lateral estéreo dB": 60, "pausas mudas %": 15}


def conferir(alvo, d=None):
    v = Path(alvo)
    if not v.exists(): d = p.achar_projeto(alvo); v = next(iter(PRONTOS.glob(f"*-{pastas.slug_de(d.name)}.mp4")), None) or d / "previa/rascunho.mp4"
    cache = DNA / "impressao.json"
    if not cache.exists(): cache.write_text(json.dumps(impressao(REF), ensure_ascii=False, indent=1), encoding="utf-8")
    R, N = json.loads(cache.read_text(encoding="utf-8")), impressao(v); ok = 0; print(f"{'medida':32}{'ref.':>9}{'nosso':>9}")
    for k, t in TOL.items():
        a, b = R[k], N[k]; bom = a * t[0] <= b <= a * t[1] if isinstance(t, tuple) else abs(a - b) <= t
        if k == "lateral estéreo dB": bom = b < -40
        ok += bom; print(f"{k:32}{a:9.2f}{b:9.2f}  {'✅' if bom else '⚠️'}")
    print(f"IDENTIDADE {ok}/{len(TOL)}" + ("" if ok >= len(TOL) - 2 else "  ← fora da família: corrija os ⚠️ antes de mostrar"))
    if d:
        q = TMP / "fq"; q.mkdir(parents=True, exist_ok=True); [f.unlink() for f in q.glob("*")]; ff("-i", v, "-vf", f"fps=15/{N['duração']:.2f},scale=360:-1", q / "%02d.jpg"); folha(sorted(q.glob("*.jpg")), d / "previa/_FINAL.jpg")


def comparar(slug):
    """comparar.json: [{"ref": s, "nosso": s, "titulo": "...", "igual": "...", "falta": "..."}] -> previa/_COMPARACAO_N.jpg"""
    from PIL import Image, ImageDraw, ImageFont
    d = p.achar_projeto(slug); v = next(iter(PRONTOS.glob(f"*-{pastas.slug_de(d.name)}.mp4")), None) or d / "previa/rascunho.mp4"; P = json.loads((d / "comparar.json").read_text(encoding="utf-8"))
    FT = lambda tam, b=True: ImageFont.truetype("C:/Windows/Fonts/" + ("arialbd.ttf" if b else "arial.ttf"), tam); TMP.mkdir(parents=True, exist_ok=True); L, A, X, Y = 430, 764, 910, 1010
    def quadro(src, t): o = TMP / "c.png"; ff("-ss", t, "-i", src, "-frames:v", 1, "-vf", f"scale={L}:{A}", o); return Image.open(o).convert("RGB").copy()
    for k in range(0, len(P), 4):
        g = P[k:k + 4]; im = Image.new("RGB", (X * 2, Y * -(-len(g) // 2)), (236, 238, 240)); q = ImageDraw.Draw(im)
        for i, c in enumerate(g):
            x, y = i % 2 * X + 20, i // 2 * Y + 14; q.text((x, y), f"{k + i + 1}. {c['titulo']}", fill=(20, 24, 28), font=FT(32))
            for j, (nome, src, t, cor) in enumerate((("REFERÊNCIA", REF, c["ref"], (42, 120, 240)), ("GERADO", v, c["nosso"], (70, 130, 20)))):
                z = x + j * (L + 10); q.rectangle((z, y + 46, z + L, y + 86), fill=cor); q.text((z + 12, y + 53), f"{nome}  ·  {t:.1f} s".replace(".", ","), fill="white", font=FT(24)); im.paste(quadro(src, t), (z, y + 86))
            q.text((x, y + 862), "Igual: " + c["igual"], fill=(40, 100, 20), font=FT(23, False)); q.text((x, y + 894), "Falta: " + c["falta"], fill=(170, 50, 30), font=FT(23, False))
        o = d / f"previa/_COMPARACAO_{k // 4 + 1}.jpg"; im.save(o, quality=92); print(o)


def calibrar():
    import copiamotion as cm
    from PIL import Image
    c = MOTOR / "calibracao"; s = TMP / "cal"; s.mkdir(parents=True, exist_ok=True); T = [.9, 3.4, 9.9, 48, 69.5, 101.5]; node(c, "quadros", *T, f"--saida={s}"); L, notas = [], []
    for t in T:
        a, b = s / f"r{t}.png", s / f"t{t:06.2f}.jpg"; ff("-ss", t, "-i", REF, "-frames:v", 1, a)
        R, N = (Image.open(x).convert("RGB").resize((cm.W, cm.H), Image.LANCZOS) for x in (a, b)); mr, mn = cm._medidas(R), cm._medidas(N)
        nt, e = cm._notas(mr, mn), max(0, cm._ssim(R, N)) * 100; tot = round(.55 * nt["total"] + .45 * e); notas.append(tot)
        print(f"t={t:<6} nota {tot} | estrutura {e:.0f} comp {nt['comp']} cor {nt['cor']} textura {nt['text']} nitidez {nt['nit']} | " + "; ".join(cm._conselhos(mr, mn)))
        j = s / f"nota{tot}_{t:06.2f}.jpg"; ff("-i", a, "-i", b, "-filter_complex", "[0]scale=540:-1[x];[1]scale=540:-1[y];[x][y]hstack", j); L.append(j)
    print(f"CALIBRAÇÃO {np.mean(notas):.0f}/100")
    folha(L, DNA / "_CALIBRACAO.jpg", 3, 560)


if __name__ == "__main__":
    a = sys.argv[1:]; C = dict(novo=novo, voz=voz, cenas=cenas, previa=previa, rascunho=rascunho, final=final, conferir=conferir, calibrar=calibrar, comparar=comparar)
    if not a or a[0] not in C: sys.exit(__doc__)
    C[a[0]](*a[1:])
