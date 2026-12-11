"""Valida todos os cards de Reel 9:16 do Studio (estúdio + 99 Opuscar) sem abrir o servidor.
Uso: python FERRAMENTAS/Studio/07-testes/validar_estilos.py
Confere: motor com ficha, skill instalada, script do comando, vídeo de prova, STYLE.md + pôster (Opuscar),
estilo reserva dos 🔴, equivalente dos duplicados e se o pedido (prompt + ficha do motor) monta sem lacuna quebrada."""
import sys
sys.stdout.reconfigure(encoding="utf-8")
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "01-servidor"))
import nucleo as N  # noqa: E402

val = N.validar_estilos()
ruins = 0
for eid, r in val.items():
    e = N.estilo(eid)
    p = (e or {}).get("prompts", {}).get("prompt", "")
    if not p or "[" not in p:
        r = {"ok": False, "falhas": r["falhas"] + ["prompt sem lacuna [ ]"]}
    if not N.ficha_txt(next(x for x in N.todos_estilos() if x["id"] == eid)):
        r = {"ok": False, "falhas": r["falhas"] + ["ficha do motor vazia"]}
    if not r["ok"]:
        ruins += 1
        print(f"❌ {eid}: {', '.join(r['falhas'])}")
op = [k for k in val if k.startswith("OP-")]
print(f"{len(val) - ruins}/{len(val)} cards OK · Opuscar {sum(val[k]['ok'] for k in op)}/{len(op)} · galeria Reels: {len(N.estilos('estilos'))} cards sem duplicado")
sys.exit(1 if ruins else 0)
