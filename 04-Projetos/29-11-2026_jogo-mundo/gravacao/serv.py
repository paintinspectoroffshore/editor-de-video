import sys, os, time, traceback, contextlib, io
R = r"D:\PROJETOS\1- Projetos\1- Hub Loja\22- VIDEOS"
sys.path.insert(0, R + r"\00-Sistema\04-Captura"); os.chdir(R + r"\.tmp-agente")
from gravar_jogo import Jogo
j = Jogo(R + r"\.tmp-agente\perfil2", int(sys.argv[1]), int(sys.argv[2])).abre()
G = dict(j=j, os=os, time=time, R=R)
print("pronto", flush=True)
while True:
    if os.path.exists("cmd.py"):
        time.sleep(.2); c = open("cmd.py", encoding="utf8").read(); os.remove("cmd.py"); b = io.StringIO()
        if c.strip() == "fim": j.fecha(); break
        with contextlib.redirect_stdout(b):
            try: exec(c, G)
            except Exception: traceback.print_exc(file=b)
        open("out.tmp", "w", encoding="utf8").write(b.getvalue()); os.replace("out.tmp", "out.txt")
    else: j.pg.wait_for_timeout(200)
