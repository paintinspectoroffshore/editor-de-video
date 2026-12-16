"""Cronômetro das etapas de produção (14/12/2026): onde o tempo vai, medido em vez de adivinhado.

  python 00-Sistema/01-Bin/velocidade.py            # média, melhor e pior por etapa (últimos 30 dias) + 10 últimas
  python 00-Sistema/01-Bin/velocidade.py <slug>     # só um vídeo, em ordem

Quem grava: padrao01.py (novo/voz/previa/entrega/aquecer) e github_motion.py (renders). Arquivo: 00-Sistema/07-Cache/tempos.csv
"""
from __future__ import annotations

import csv
import sys
import time
from collections import defaultdict
from pathlib import Path

ARQ = Path(__file__).resolve().parents[1] / "07-Cache" / "tempos.csv"


def registrar(motor: str, etapa: str, slug: str, seg: float) -> None:
    try:
        ARQ.parent.mkdir(parents=True, exist_ok=True)
        novo = not ARQ.exists()
        with ARQ.open("a", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            if novo:
                w.writerow(["quando", "motor", "etapa", "slug", "segundos"])
            w.writerow([time.strftime("%Y-%m-%d %H:%M"), motor, etapa, slug, f"{seg:.1f}"])
        print(f"⏱ {motor} {etapa}: {seg:.0f} s")
    except OSError:
        pass  # medir nunca derruba a produção


def _ler():
    if not ARQ.exists():
        return []
    with ARQ.open(encoding="utf-8") as f:
        return list(csv.DictReader(f))


def resumo(slug: str | None = None) -> None:
    linhas = _ler()
    if not linhas:
        print("sem medições ainda (rode qualquer etapa do padrao01.py)")
        return
    if slug:
        for l in (x for x in linhas if x["slug"] == slug):
            print(f"{l['quando']}  {l['motor']:<10} {l['etapa']:<10} {float(l['segundos']):>7.0f} s")
        return
    lim = time.strftime("%Y-%m-%d", time.localtime(time.time() - 30 * 86400))
    por = defaultdict(list)
    for l in linhas:
        if l["quando"][:10] >= lim:
            por[(l["motor"], l["etapa"])].append(float(l["segundos"]))
    print(f"{'motor':<12}{'etapa':<11}{'n':>4}{'média':>9}{'melhor':>9}{'pior':>9}")
    for (m, e), v in sorted(por.items(), key=lambda kv: -sum(kv[1]) / len(kv[1])):
        print(f"{m:<12}{e:<11}{len(v):>4}{sum(v) / len(v):>8.0f}s{min(v):>8.0f}s{max(v):>8.0f}s")
    print("\núltimas:")
    for l in linhas[-10:]:
        print(f"  {l['quando']}  {l['motor']} {l['etapa']} {l['slug']}: {float(l['segundos']):.0f} s")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    resumo(sys.argv[1] if len(sys.argv) > 1 else None)
