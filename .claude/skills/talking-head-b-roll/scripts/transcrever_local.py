"""Palavras com tempo via faster-whisper (mesmo modelo do pipeline). Uso: transcrever_local.py video [idioma]"""
import json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "00-Sistema/01-Bin"))
from legendar import carregar_audio  # ffmpeg direto: faster-whisper 1.2.1 quebra com PyAV 19
from faster_whisper import WhisperModel

m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=8)
segs, _ = m.transcribe(carregar_audio(Path(sys.argv[1])), language=sys.argv[2] if len(sys.argv) > 2 else "pt", word_timestamps=True)
print(json.dumps([{"text": w.word.strip(), "start": w.start, "end": w.end} for s in segs for w in s.words if w.word.strip()]))
