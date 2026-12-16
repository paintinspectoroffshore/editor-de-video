"""Bloco "Fala real" do padrão 01: acha e corta o trecho real de uma personalidade, de preferência já DUBLADO em PT-BR.
  fala.py buscar "<termos em inglês>" "<frase-chave>"     vídeos do YouTube + onde a frase aparece (legenda automática), com tempo
  fala.py achar <url> "palavras em pt" [minutos]           acha a frase no áudio DUBLADO pt-BR (entrevista longa), com tempo
  fala.py pegar <slug> <nome> <url> <ini> <fim>           corta o trecho em <proj>/assets/clipes/<nome>.mp4 (720p)
        usa a faixa de áudio pt-BR do YouTube (dublagem automática) quando existe; senão mantém o original e você legenda.
        imprime a fala em português com o tempo de cada palavra (relativo ao corte) para montar a `leg` do q.fala.
Regras: só trecho real, sem cortar o sentido; 5–15 s; fonte com veículo e data na tela; dublagem do YouTube é dita na fonte
("dublado pelo YouTube"). Nunca clonar a voz da pessoa. Prefira canal oficial (podcast/entrevista), não recorte de terceiro."""
import sys as _sys, pathlib as _pl; _sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))  # funciona com python -I
import json, os, re, subprocess, sys, tempfile
from pathlib import Path
import produzir as p

AQUI = Path(__file__).resolve().parent


def _yt(*a, **k): return subprocess.run(["yt-dlp", *a], capture_output=True, text=True, encoding="utf-8", errors="replace", **k)


def _subs(vid, pasta):
    _yt("--skip-download", "--write-auto-subs", "--sub-langs", "en", "--sub-format", "json3", "-o", str(Path(pasta) / vid), f"https://www.youtube.com/watch?v={vid}")
    f = Path(pasta) / f"{vid}.en.json3"
    if not f.exists(): return []
    ws = []
    for e in json.loads(f.read_text(encoding="utf-8")).get("events", []):
        for s in e.get("segs") or []:
            w = s.get("utf8", "").strip()
            if w: ws.append(((e.get("tStartMs", 0) + s.get("tOffsetMs", 0)) / 1000, w))
    return ws


def buscar(termos, frase):
    r = _yt("--flat-playlist", "--print", "%(id)s|%(duration)s|%(channel)s|%(title)s", f"ytsearch10:{termos}")
    chave = [w.lower() for w in re.findall(r"\w+", frase)]
    with tempfile.TemporaryDirectory() as tmp:
        for l in r.stdout.splitlines():
            vid, dur, canal, tit = (l.split("|", 3) + ["", "", ""])[:4]
            if not dur.replace(".", "").isdigit() or float(dur) > 1800: continue   # vídeo longo: use cortes.py analisar
            ws = _subs(vid, tmp); txt = [w.lower().strip(".,?!") for _, w in ws]
            for i in range(len(txt)):
                if txt[i:i + len(chave)] == chave:
                    a = max(0, i - 12); print(f"{vid} | {canal} | {tit[:60]}\n   {ws[i][0]:.1f}s: …{' '.join(w for _, w in ws[a:i + 18])}…"); break


def achar(url, palavras, minutos="40"):
    """Acha a frase DIRETO no áudio dublado pt-BR do YouTube (vídeo longo/entrevista): baixa só a faixa pt-BR, transcreve com
    Whisper base int8 em lotes (CPU) e mostra os trechos com as palavras. 05/12/2026: substitui ~10 min de busca manual."""
    fmts = _yt("-F", url).stdout
    pt = [l.split()[0] for l in fmts.splitlines() if "[pt-BR]" in l and "audio only" in l]
    if not pt: sys.exit("sem faixa dublada pt-BR: use buscar (legenda em inglês) e legende em PT-BR")
    chave = [p_.lower() for p_ in re.findall(r"\w+", palavras)]
    with tempfile.TemporaryDirectory() as tmp:
        a = Path(tmp) / "pt.m4a"; _yt("-f", pt[-1], "-o", str(a), url)   # inteiro é mais rápido que --download-sections em HLS
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(a), "-t", str(float(minutos) * 60), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
        import numpy as np
        from faster_whisper import WhisperModel, BatchedInferencePipeline
        m = BatchedInferencePipeline(WhisperModel("base", device="cpu", compute_type="int8", cpu_threads=os.cpu_count()))
        segs, _ = m.transcribe(np.frombuffer(raw, "float32"), language="pt", batch_size=8)
        segs = list(segs)
    for i, sg in enumerate(segs):
        txt = sg.text.lower()
        if sum(c in txt for c in chave) >= max(1, len(chave) // 2):
            ctx = " ".join(x.text.strip() for x in segs[i:i + 3])
            print(f"{sg.start:7.1f}s  {ctx[:180]}")
    print(f"→ fala.py pegar <slug> <nome> {url} <ini> <fim>   (5–15 s; o pegar já usa a faixa pt-BR)")


def pegar(slug, nome, url, ini, fim):
    d = p.achar_projeto(slug); out = d / "assets" / "clipes" / f"{nome}.mp4"; out.parent.mkdir(parents=True, exist_ok=True)
    ini, fim = float(ini), float(fim)
    with tempfile.TemporaryDirectory() as tmp:
        v = Path(tmp) / "v.mp4"
        _yt("-f", "bv*[height<=720][ext=mp4]+ba[ext=m4a]/b[height<=720]", "--download-sections", f"*{ini}-{fim}", "--force-keyframes-at-cuts", "--merge-output-format", "mp4", "-o", str(v), url)
        fmts = _yt("-F", url).stdout
        pt = [l.split()[0] for l in fmts.splitlines() if "[pt-BR]" in l and "audio only" in l and "m4a" in l]
        aud = None
        if pt:
            aud = Path(tmp) / "pt.m4a"; _yt("-f", pt[-1], "-o", str(aud), url)
            if not aud.exists(): aud = None
        cmd = ["ffmpeg", "-v", "error", "-y", "-i", str(v)]
        cmd += (["-ss", str(ini), "-t", str(fim - ini), "-i", str(aud), "-map", "0:v", "-map", "1:a", "-shortest"] if aud else [])
        subprocess.run(cmd + ["-c:v", "libx264", "-crf", "18", "-preset", "fast", "-g", "15", "-bf", "0", "-c:a", "aac", "-b:a", "160k", str(out)], check=True)
        print(f"✅ {out.relative_to(d)} ({fim - ini:.1f}s) · áudio: {'DUBLADO PT-BR (YouTube) → fonte: dublado pelo YouTube' if aud else 'original → legenda em PT-BR obrigatória'}")
        wav = Path(tmp) / "a.wav"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(out), "-ac", "1", "-ar", "16000", str(wav)], check=True)
        from legendar import carregar_audio
        from faster_whisper import WhisperModel
        segs, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(carregar_audio(str(wav)), language="pt" if aud else None, word_timestamps=True)
        print("fala (s relativo ao corte):", " ".join(f"{w.start:.2f}:{w.word.strip()}" for s in segs for w in s.words))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 3: sys.exit(__doc__)
    p.achar_ffmpeg(); {"buscar": buscar, "achar": achar, "pegar": pegar}[sys.argv[1]](*sys.argv[2:])
