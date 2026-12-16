# Áudio ORIGINAL do Reel (ordem do dono, 12/12/2026), sem CTA.
# Ref.: https://www.instagram.com/reel/DgtAzolBvSV/ (@moises001prodigio). Voz de terceiros: Hermes só com OK do dono.
import json, subprocess, sys
from pathlib import Path

A = Path(__file__).resolve().parent
RAIZ = A.parents[1]
REF = RAIZ / "02-Referencias/04-Colecoes/02-Essencia-A/ref.mp4"

# (início no áudio original, fala) — tempos do Whisper medium, grafia conferida
CENAS = [
    (0.00, "0:Vamos .48:pra .74:cima, 1.16:que 1.28:daqui 1.44:pra 1.68:frente 1.88:agora 2.24:é 2.42:só 2.58:no 2.72:modo 2.92:turbo, 3.40:é, 4.14:modo 4.30:pro 4.64:ativado, 5.38:24 5.60:horas."),
    (6.04, "6.04:Você 6.36:tem 6.50:que 6.58:ter 6.66:esse 6.78:entendimento, 7.30:ah, 7.42:você 7.52:quer 7.62:descansar? 8.16:Descanso 8.42:você, 8.68:que 8.76:o 8.78:modo 8.84:não 9.02:quer."),
    (9.22, "9.22:Você 9.60:tem 9.76:que 9.86:entender 10.12:que 10.40:eu 10.42:tô 10.48:no 10.60:modo 10.80:só 11.18:reiniciando, 12.02:entendeu?"),
    (12.50, "12.50:Nós 12.62:só 12.76:coloca 13.00:lá, 13.30:reiniciar, 14.20:quer 14.28:o 14.42:que? 14.86:Rápido."),
    (15.22, "15.22:Agora, 15.94:se 16.10:desligar, 16.48:meu 16.60:amigo, 16.96:já 17.06:era, 17.20:já 17.32:perdeu."),
    (18.16, "18.16:É 18.20:24 18.58:horas 18.84:sem 19.02:parar, 19.74:não 20.00:aguenta, 20.52:se 20.64:você 20.76:não 20.92:aguenta, 21.48:vai 21.62:pra 21.76:reserva."),
    (22.46, "22.46:Que 22.62:aqui 22.74:é 22.78:só 22.94:pros 23.12:titular, 23.60:entendeu? 23.94:É, 24.26:titular 24.78:ativo, 26.32:entendeu 26.52:ou 26.70:não?"),
]
FIM = 27.21


def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-v", "error", *map(str, a)], check=True)


def main():
    cauda = 1.9  # sem CTA (ordem do dono): só o quadro aberto no fim
    audio = A / "audio"
    audio.mkdir(exist_ok=True)
    final = audio / "narracao.wav"
    ff("-i", REF, "-af", f"atrim=0:{FIM},highpass=f=80,afftdn=nr=8,loudnorm=I=-15:TP=-1.5,aresample=48000,aformat=channel_layouts=mono,apad,atrim=0:{FIM + cauda}", final)

    cenas, palavras = [], []
    fins = [c[0] for c in CENAS[1:]] + [FIM]
    for (t0, txt), t1 in zip(CENAS, fins):
        p = [(float(x.split(":", 1)[0]), x.split(":", 1)[1]) for x in txt.split()]
        prox = [s for s, _ in p[1:]] + [t1]
        palavras += [{"word": w, "start": round(s, 3), "end": round(min(e, s + .9), 3)} for (s, w), e in zip(p, prox)]
        cenas.append({"fala": " ".join(w for _, w in p), "blocos": [], "duracao": round(t1 - t0, 4)})
    cenas[-1]["duracao"] = round(cenas[-1]["duracao"] + cauda, 4)

    r = dict(titulo="Modo turbo 24 horas: titular ou reserva?", perfil="@well.free", composicao="Quadro", duracaoMin=20,
             duracaoMax=40, respiroFinal=1.2, trilha="synthwave_sun-in-your-eyes.mp3", volumeTrilha=.04, pronuncia={},
             destaques="turbo descansar reiniciando desligar perdeu reserva titular".split(),
             quadro=dict(w=3300, h=4395), camera=[], itens=[], cenas=cenas)
    (A / "roteiro.json").write_text(json.dumps(r, ensure_ascii=False, indent=1), encoding="utf-8")
    for n in ("narracao.words.json", "narracao.tempos.json"):
        (audio / n).write_text(json.dumps(palavras, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"narracao {FIM + cauda:.1f}s · {len(palavras)} palavras")
    (A / "ROTEIRO.md").write_text("titulo: " + r["titulo"] + "\n\n" + "\n".join(f"{i}. {c['fala']}" for i, c in enumerate(cenas, 1)) +
                                  "\n\n## Fontes\n- áudio original: reel DgtAzolBvSV (@moises001prodigio).\n", encoding="utf-8")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
