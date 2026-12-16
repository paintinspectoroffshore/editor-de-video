"""X-GO (16/12/2026): desenha os quadros em vários processos e aceita quadros avulsos.
PD_PROCESSOS=6 (padrão: núcleos - 2; trecho curto usa 1) · PD_QUADROS="1.5,4,8" salva só esses instantes em PD_SAIDA e termina."""
import os
import shutil
import subprocess
import sys


class Partes:
    def __init__(s, fd, fps):
        s.fd, s.fps, s.procs = fd, fps, []
        q = os.environ.get("PD_QUADROS")
        s.avulsos = {round(float(t) * fps) for t in q.split(",")} if q else None
        p = os.environ.get("PD_PARTE")
        s.filho = bool(p)
        if p:
            s.k, s.n = map(int, p.split("/"))
            return
        shutil.rmtree(fd, ignore_errors=True)
        os.makedirs(fd)
        s.k, s.n = 0, 1 if q or os.environ.get("PD_SECONDS") else max(1, int(os.environ.get("PD_PROCESSOS") or max(1, (os.cpu_count() or 4) - 2)))
        for k in range(1, s.n):
            s.procs.append(subprocess.Popen([sys.executable, *sys.argv], env={**os.environ, "PD_PARTE": f"{k}/{s.n}"}))

    def faz(s, i):
        return i in s.avulsos if s.avulsos is not None else i % s.n == s.k

    def fim(s):
        """Depois do laço de quadros: filho sai; o principal espera todos e segue para o som."""
        if s.filho:
            sys.exit(0)
        if any([p.wait() for p in s.procs]):
            sys.exit("falhou um dos processos de desenho")
        if s.avulsos is not None:
            d = os.environ["PD_SAIDA"]
            os.makedirs(d, exist_ok=True)
            for f in sorted(os.listdir(s.fd)):
                if f.endswith(".jpg"):
                    shutil.move(os.path.join(s.fd, f), os.path.join(d, f))
            shutil.rmtree(s.fd, ignore_errors=True)
            sys.exit(0)
