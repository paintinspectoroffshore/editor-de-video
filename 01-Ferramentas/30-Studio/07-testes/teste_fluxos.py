"""Testa contas, agenda e envio sem Hermes numa cópia isolada, com serviços de mentira (nada real é tocado, nada é publicado).

  python 01-Ferramentas/30-Studio/07-testes/teste_fluxos.py
"""
import json
import os
import shutil
import sys
import tempfile
import time
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
RAIZ = Path(__file__).resolve().parents[3]
(RAIZ / ".tmp-agente").mkdir(exist_ok=True)   # temporário dentro do projeto, nunca no Temp do sistema
T = Path(tempfile.mkdtemp(prefix="xgo-fluxos-", dir=RAIZ / ".tmp-agente"))
ok = n = 0


def t(nome, v, d=""):
    global ok, n
    n += 1
    ok += bool(v)
    print("ok  " if v else "ERRO", nome, d)


def recusa(fn):
    try:
        fn()
    except (ValueError, RuntimeError, SystemExit) as e:
        return str(e)
    return ""


try:
    shutil.copytree(RAIZ / "00-Sistema/01-Bin", T / "00-Sistema/01-Bin", ignore=shutil.ignore_patterns("__pycache__", "*.mp3"))
    for d in ("01-servidor", "04-estilos"):
        shutil.copytree(RAIZ / "01-Ferramentas/30-Studio" / d, T / "01-Ferramentas/30-Studio" / d, ignore=shutil.ignore_patterns("__pycache__"))
    for d in ("04-Projetos/01-01-2026_gato-v1/previa", "04-Projetos/02-01-2026_gato-v2/previa", "04-Projetos/03-01-2026_sem-imagem", "05-Carrosseis/01-01-2026_luz/slides",
              "05-Carrosseis/02-01-2026_som/paginas", "06-Videos-Prontos/_publicados", "00-Sistema/08-Segredos", "02-Referencias/02-Catalogo", "01-Ferramentas/30-Studio/08-dados/cache"):
        (T / d).mkdir(parents=True, exist_ok=True)
    for v in (1, 2):
        (T / f"04-Projetos/0{v}-01-2026_gato-v{v}/previa/_MOSAICO.jpg").write_bytes(b"x")
        (T / f"04-Projetos/0{v}-01-2026_gato-v{v}/LEGENDA.md").write_text("Gato no telhado #gato", encoding="utf-8")
        f = T / f"06-Videos-Prontos/0{v}-gato-v{v}.mp4"
        f.write_bytes(b"x")
        os.utime(f, (time.time() + v, time.time() + v))
        (T / f"05-Carrosseis/01-01-2026_luz/slides/{v}.jpg").write_bytes(b"x")
        (T / f"05-Carrosseis/02-01-2026_som/paginas/pagina0{v}.mp4").write_bytes(b"x")
    # Instagram de mentira: anota o que seria publicado
    (T / "00-Sistema/01-Bin/insta.py").write_text(
        "import sys,pathlib,json\na=sys.argv[1:]; r=pathlib.Path(__file__).parents[2]\n"
        "if a[0]=='descobrir':\n p=r/'00-Sistema/08-Segredos/instagram.json'; d=json.loads(p.read_text()); d.update(ig_user_id='1',usuario='teste'); p.write_text(json.dumps(d))\n"
        "elif a[0]=='conferir': print('✓ token válido (T)\\n✓ @teste: 10 seguidores, 2 posts\\n✓ cota: 1 de 100 posts nas últimas 24h\\n✓ permissões: instagram_content_publish')\n"
        "else:\n open(r/'saiu.txt','a').write(' '.join(a)+'\\n'); print('✓ publicado: 1 https://www.instagram.com/p/x/')\n", encoding="utf-8")
    # Claude de mentira: o login é um arquivo
    (T / "fake").mkdir()
    (T / "fake/claude.cmd").write_text('@echo off\nif "%~2"=="logout" del "%~dp0logado" & exit /b 0\nif "%~1"=="-p" echo Conexao funcionando. & exit /b 0\n'
                                       'if exist "%~dp0logado" (echo {"loggedIn": true, "email": "a@b.c"}) else (echo {"loggedIn": false})\n')
    (T / "fake/logado").write_text("1")
    os.environ["PATH"] = f"{T / 'fake'};{os.environ['PATH']}"
    for k in ("ELEVENLABS_API_KEY", "ELEVEN_CONTA"):
        os.environ.pop(k, None)
    sys.path.insert(0, str(T / "01-Ferramentas/30-Studio/01-servidor"))
    import agenda_ig as A
    import contas as C
    import extras as X
    import nucleo as N
    assert N.RAIZ == T.resolve() or N.RAIZ == T, "cópia isolada falhou"

    # ---- contas
    t("10 contas na ordem da tela", list(C.estado()) == C.ORDEM and len(C.ORDEM) == 10)
    t("PC novo: nada diz conectado sem teste", not [k for k, v in C.estado().items() if v["status"] == "conectado" and k != "claude"])
    t("testar desligado recusa", "conectado" in recusa(lambda: C.testar("telegram")))
    r = C.salvar("instagram", {"token": "EAA" + "a" * 40})
    t("Instagram só com o token", r["teste_ok"] and r["estado"]["status"] == "conectado", r["teste"])
    C.salvar("instagram", {"token": "EAA" + "b" * 40})
    d = json.loads((C.SEG / "instagram.json").read_text())
    t("trocar conta substitui o token", d["token"].endswith("b") and d["ig_user_id"] == "1")
    t("desconectar Instagram", C.desconectar("instagram")["estado"]["status"] == "desligado" and not A.conta_ok()["ok"])
    t("religar Instagram", C.religar("instagram")["estado"]["status"] == "conectado")
    env = []

    def http(u, corpo=None, cab=None):
        env.append((u.rsplit("/", 1)[-1], corpo))
        return {"result": {"username": "meubot"}} if u.endswith("getMe") else {"result": [{"message": {"chat": {"id": 7, "type": "private"}}}]} if u.endswith("getUpdates") else {"ok": True}
    real, C._http = C._http, http
    r = C.salvar("telegram", {"chave": "123456789:" + "A" * 35})
    t("Telegram manda a mensagem de teste", r["teste_ok"] and env[-1][0] == "sendMessage" and env[-1][1]["chat_id"] == 7, r["teste"])

    def http_falha(u, corpo=None, cab=None):
        raise RuntimeError("falhou em " + u)
    C._http = http_falha
    r = C.testar("telegram")
    t("falha vira 'com erro' e não mostra a chave", r["estado"]["status"] == "erro" and "AAAA" not in r["msg"], r["msg"])
    C._http = real
    (C.SEG / "elevenlabs_01.key").write_text("k" * 30)
    (C.SEG / "elevenlabs.key").write_text("k" * 30)
    C.desconectar("elevenlabs")
    t("desconectar ElevenLabs tira todas as chaves usadas", not C._ler("elevenlabs") and not (C.SEG / "elevenlabs.key").exists())
    t("Claude responde à mensagem", C.testar("claude")["ok"], C._testes()["claude"]["msg"])
    t("sair do Claude", C.desconectar("claude")["estado"]["status"] == "desligado" and not (T / "fake/logado").exists())
    X._cx = lambda m, c, *a, **k: env.append((m, c)) or {}
    N.gravar_json(X.ARQ_REDES, {"youtube": {"conta_id": "c1", "auth_config_id": "a1"}})
    C.desconectar("youtube")
    t("desconectar YouTube remove no Composio", env[-1] == ("DELETE", "/connected_accounts/c1") and X._redes()["youtube"] == {"auth_config_id": "a1"})

    # ---- acervo
    t("um vídeo por trabalho, o mais novo", [p.name for p in N.prontos_unicos()] == ["02-gato-v2.mp4"])
    t("projetos sem repetir e só com imagem", sorted(p["slug"] for p in N.projetos()) == ["gato-v2", "luz", "som"], [p["slug"] for p in N.projetos()])
    t("mostrar tudo traz os 5", len(N.projetos(tudo=True)) == 5)

    # ---- agenda direta
    t("prontos da agenda", sorted(p["slug"] for p in A.prontos()) == ["gato-v2", "luz", "som"])
    i = A.adicionar("06-Videos-Prontos/02-gato-v2.mp4")["item"]
    t("entra aguardando, no modo padrão", i["status"] == "aguardando" and i["modo_id"] == "normal" and not A.tem_agendado())
    A._rodada()
    t("sem o ok do dono não publica", not (T / "saiu.txt").exists())
    t("conferir aprova", A.conferir(i["id"])["ok"], A.conferir(i["id"]).get("erro") or "")
    A.agendar(i["id"], time.strftime("%Y-%m-%d %H:%M", time.localtime(time.time() + 3600)))
    A._rodada()
    t("antes da hora não publica e segura o servidor ligado", A.tem_agendado() and not (T / "saiu.txt").exists())
    A.agendar(i["id"])
    A._rodada()
    t("na hora publica", A._ler()[0]["status"] == "publicado" and "reel" in (T / "saiu.txt").read_text(), A._ler()[0]["link"])
    A._rodada()
    t("não publica duas vezes", len((T / "saiu.txt").read_text().splitlines()) == 1)
    for c in ("luz/slides", "som/paginas"):
        k = A.adicionar("05-Carrosseis/0" + ("1" if "luz" in c else "2") + "-01-2026_" + c)["item"]
        A.agendar(k["id"])
    A._rodada()
    t("carrossel de imagem e animado", (T / "saiu.txt").read_text().count("carrossel") == 2)
    k = A._ler()[-1]
    A._mexer(k["id"], lambda x: x.update(status="agendado", publish_ts=time.time() - 8 * 3600))
    A._rodada()
    t("atrasado mais de 6 h pede novo horário", A._ler()[-1]["status"] == "erro" and not A.tem_agendado(), A._ler()[-1]["erro"])

    # ---- pedido ao agente
    q = N._quem_usa()
    t("sem marca, o agente pergunta", "ainda não preenchida" in q and "não usa o Hermes" in q)
    N.config({"marca_dono": "Ana", "marca_perfil": "@ana"})
    t("marca entra no pedido", "dono: Ana" in N._quem_usa())
finally:
    shutil.rmtree(T, ignore_errors=True)
print(f"\n{ok} de {n} ok")
sys.exit(ok != n)
