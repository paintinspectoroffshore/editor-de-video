"""Lançador do X-GO Studio sem console: sobe o servidor (se preciso) e abre o painel em janela de app.
O servidor se desliga sozinho quando a janela fecha (batida de vida)."""
import os
import subprocess
import sys
import time
import urllib.request
import webbrowser
from pathlib import Path

AQUI = Path(__file__).resolve().parent
PORTA = 4340
URL = f"http://127.0.0.1:{PORTA}/"
CNW = 0x08000000   # CREATE_NO_WINDOW
DET = 0x00000008   # DETACHED_PROCESS


def no_ar():
    try:
        urllib.request.urlopen(URL + "api/vida", timeout=1.5)
    except urllib.error.HTTPError:
        return True      # respondeu (404/405) = servidor vivo
    except Exception:
        return False
    return True


def pythonw():
    exe = Path(sys.executable)
    w = exe.with_name("pythonw.exe")
    return str(w if w.exists() else exe)


def navegador():
    pf = [os.environ.get(k) for k in ("ProgramFiles", "ProgramFiles(x86)", "LocalAppData")]
    rel = [r"Microsoft\Edge\Application\msedge.exe", r"Google\Chrome\Application\chrome.exe"]
    for r in rel:
        for base in pf:
            if base and (Path(base) / r).exists():
                return str(Path(base) / r)
    return None


def main():
    if not no_ar():
        subprocess.Popen([pythonw(), str(AQUI / "01-servidor" / "servidor.py"), "--sem-abrir"],
                         cwd=str(AQUI), creationflags=CNW | DET, close_fds=True,
                         stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for _ in range(50):
            time.sleep(0.2)
            if no_ar():
                break
    if "--navegador" in sys.argv:  # atalho "X-GO STUDIO (navegador)": aba normal do navegador padrão
        webbrowser.open(URL)
        return
    nav = navegador()
    if nav:
        subprocess.Popen([nav, f"--app={URL}"], creationflags=CNW)
    else:
        webbrowser.open(URL)


main()
