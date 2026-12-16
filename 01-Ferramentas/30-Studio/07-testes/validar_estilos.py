"""Valida os cards do Studio sem abrir o servidor: motor e arquivos (Reel 9:16) e, em TODOS os cards, a lei do mundo novo + passo a passo.
Uso: python 01-Ferramentas/30-Studio/07-testes/validar_estilos.py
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
# Todos os cards (Atlas 3D, reels, carrosséis, inspiração, vídeos prontos): o pedido copiado tem de ser completo
sem_lei, sk = 0, N.RAIZ / ".claude" / "skills"
mundos = N._mundos()
todos = N.todos_estilos()
for e in todos:
    f = []
    try:
        p = N.estilo(e["id"])["prompts"]["prompt"] if e["grupo"] != "meus" else N.pedido_do_card(e)
    except Exception as erro:
        p = ""; f.append(f"pedido quebrou: {erro}")
    topo = p.split("FICHA TÉCNICA DO EXEMPLO")[0]
    f += [m for m, ok in (("sem a lei do mundo novo", mundos.MARCA in topo), ("sem passo a passo", "PASSO A PASSO" in topo and "9. Entregar" in topo),
                          ("sem lugar para o tema", "[TEMA DO VÍDEO]" in topo or "[DIGA O SEU TEMA EM 1 FRASE]" in topo),
                          ("lacuna de tema repetida", len(N._LACUNA_TEMA.findall(p)) == 1),
                          ("skill ausente: " + str(e.get("skill")), bool(e.get("skill")) and (sk / e["skill"] / "SKILL.md").exists()),
                          ("Atlas sem técnica ou sem lista do que é proibido", e["grupo"] != "3d" or bool(mundos.tecnica(e["id"]) and mundos.proibidas(e["id"])))) if not ok]
    if f:
        sem_lei += 1
        print(f"❌ {e['id']}: {', '.join(f)}")
orfaos = [c for c in {*mundos.dados()["cards"], *mundos.dados()["tecnica"], *mundos.dados()["livres"]} if c not in {e["id"].upper() for e in todos}]
if orfaos:
    sem_lei += 1
    print("❌ mundos.json cita card que não existe:", ", ".join(orfaos))
print(f"{len(todos) - sem_lei}/{len(todos)} cards com lei, passo a passo e skill no pedido")
op = [k for k in val if k.startswith("OP-")]
print(f"{len(val) - ruins}/{len(val)} cards OK · Opuscar {sum(val[k]['ok'] for k in op)}/{len(op)} · galeria Reels: {len(N.estilos('estilos'))} cards sem duplicado")
sys.exit(1 if ruins or sem_lei else 0)
