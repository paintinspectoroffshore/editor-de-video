# Áudio ORIGINAL do Reel (ordem do dono, 12/12/2026), sem CTA.
# Ref.: https://www.instagram.com/reel/DgqutQugGkZ/ (Fernando Cruz). Voz de terceiros.
import json, subprocess, sys
from pathlib import Path

A = Path(__file__).resolve().parent
REF = A.parents[1] / "02-Referencias/04-Colecoes/03-Essencia-B/ref.mp4"

# (início, fala) — tempos do Whisper medium
CENAS = [
    (0.00, "0:Vamos .36:pra .60:cima, 1.20:que 1.24:agora 1.42:vocês 1.64:sabem 1.92:né?"),
    (2.36, "2.36:Nós 2.42:entramos 2.74:na 2.90:semana 3.14:periculosa,"),
    (3.86, "3.86:a 4.00:semana 4.16:dos 4.36:cinco 4.52:dias 4.70:últimos."),
    (5.38, "5.38:Então, 5.48:meu 5.60:patrão,"),
    (6.32, "6.32:agora 6.44:é 6.58:botar 6.82:Deus 6.92:na 7.18:frente 7.42:e 7.84:seguir, 8.20:entendeu?"),
    (8.42, "8.42:Que 8.52:agora 8.64:é 8.78:24 9.06:por 9.22:24, 9.72:entendeu?"),
]
FIM, CAUDA = 10.05, 2.6


def main():
    audio = A / "audio"
    audio.mkdir(exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(REF), "-af",
                    f"atrim=0:{FIM},highpass=f=80,afftdn=nr=8,loudnorm=I=-15:TP=-1.5,aresample=48000,aformat=channel_layouts=mono,apad,atrim=0:{FIM + CAUDA}",
                    str(audio / "narracao.wav")], check=True)
    cenas, palavras = [], []
    fins = [c[0] for c in CENAS[1:]] + [FIM]
    for (t0, txt), t1 in zip(CENAS, fins):
        p = [(float(x.split(":", 1)[0]), x.split(":", 1)[1]) for x in txt.split()]
        prox = [s for s, _ in p[1:]] + [t1]
        palavras += [{"word": w, "start": round(s, 3), "end": round(min(e, s + .9), 3)} for (s, w), e in zip(p, prox)]
        cenas.append({"fala": " ".join(w for _, w in p), "blocos": [], "duracao": round(t1 - t0, 4)})
    cenas[-1]["duracao"] = round(cenas[-1]["duracao"] + CAUDA, 4)
    r = dict(titulo="Semana periculosa: agora é 24 por 24", perfil="@well.free", composicao="Quadro", duracaoMin=10,
             duracaoMax=20, respiroFinal=1.2, trilha="synthwave_sun-in-your-eyes.mp3", volumeTrilha=.04, pronuncia={},
             destaques="periculosa cinco patrão Deus 24".split(), quadro=dict(w=3300, h=3250), camera=[], itens=[], cenas=cenas)
    (A / "roteiro.json").write_text(json.dumps(r, ensure_ascii=False, indent=1), encoding="utf-8")
    for n in ("narracao.words.json", "narracao.tempos.json"):
        (audio / n).write_text(json.dumps(palavras, ensure_ascii=False, indent=1), encoding="utf-8")
    (A / "ROTEIRO.md").write_text("titulo: " + r["titulo"] + "\n\n" + "\n".join(f"{i}. {c['fala']}" for i, c in enumerate(cenas, 1)) +
                                  "\n\n## Fontes\n- áudio original: reel DgqutQugGkZ (Fernando Cruz).\n", encoding="utf-8")
    print(f"narracao {FIM + CAUDA:.1f}s · {len(palavras)} palavras")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
