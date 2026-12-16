"""Prévia em instantes escolhidos (s): python 00-Sistema/01-Bin/previa_em.py <slug> 0.1 2.6 5 ... -> previa/_MOSAICO.jpg"""
import sys as _sys, pathlib as _pl; _sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))  # funciona com python -I
import sys
import produzir as p

pr = p.achar_projeto(sys.argv[1])
props = p._props(pr)
for v in (pr / "previa").glob("cena*.*"):
    v.unlink()
p.rodar(["node", "motor.mjs", "previa", props, p.ler_roteiro(pr)["composicao"], pr / "previa",
         ",".join(str(int(float(a) * 30)) for a in sys.argv[2:])], cwd=p.REMOTION)
p.mosaico(sorted((pr / "previa").glob("cena*.jpg")), pr / "previa" / "_MOSAICO.jpg", colunas=7, w=285)
