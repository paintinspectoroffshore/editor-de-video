"""Homologação de venda do X-GO Studio: tudo que precisa estar de pé antes (e depois) de vender.

  python 10-Teste-Venda/homologar.py                 -> studio + contas + produção + loja + pacote (não instala)
  python 10-Teste-Venda/homologar.py --instalar [--continuar] -> + descompacta o ZIP vendido em 02-Instalacao/, roda o instalador do
                                                         comprador, abre o painel da cópia na porta 4399, testa as telas e apaga a cópia
  python 10-Teste-Venda/homologar.py --so pacote,loja -> só esses blocos (studio, contas, producao, loja, pacote, instalar)

Grava 10-Teste-Venda/RELATORIO.md. Nada é publicado, nenhuma compra é feita, ElevenLabs só lê o saldo,
o Claude Code recebe 1 frase no haiku. Na produção só batidas que o servidor recusa (webhook sem assinatura etc.).
Temporários ficam em 10-Teste-Venda/02-Instalacao/ (fora do git e do pacote) e são apagados no fim.
"""
import json, re, shutil, subprocess, sys, time, urllib.error, urllib.request, zipfile
from datetime import datetime
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent
STUDIO = RAIZ / "01-Ferramentas" / "30-Studio"
LOJA = Path(r"D:\PROJETOS\1- Projetos\3- Agentes\14-X-GO BOTS\08-referencia-externa\loja-xgo-agentes\LANDPAGE")   # ramo claude/xgo-agentes
ESTUDIO = Path(r"D:\PROJETOS\1- Projetos\1- Hub Loja\20- LOJA X-GO\fonte\estudio")
VENDIDO = [ESTUDIO / ".cache" / "XGO-Studio.zip", LOJA / "loja" / "d" / "XGO-Studio.zip"]   # o 1º que existir
INST = AQUI / "02-Instalacao"
SITE, API = "https://xgoos.com.br", "https://agentecripto.xgoos.com.br"
CHAVE = re.compile(rb"(?<![A-Za-z0-9+/])(sk_live_\w{10,}|rk_live_\w{10,}|sk_test_\w{10,}|whsec_\w{20,}|sk_[a-f0-9]{40,}|sk-ant-[\w-]{30,}|EAA[A-Za-z0-9]{60,}|gh[pousr]_[A-Za-z0-9]{36}|AIza[\w-]{35}|\d{8,10}:AA[\w-]{33})(?![A-Za-z0-9+/])")
linhas, falhas = [], 0


def t(bloco, nome, ok, det=""):
    global falhas
    falhas += not ok
    linhas.append((bloco, nome, ok, det))
    print(("✅" if ok else "❌"), f"[{bloco}] {nome}", det)


def rodar(cmd, cwd=RAIZ, tempo=900):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=tempo, shell=isinstance(cmd, str))
    return r.returncode, (r.stdout + r.stderr).strip()


def http(url, metodo="GET", corpo=None, cab=None):
    req = urllib.request.Request(url, corpo, {"User-Agent": "xgo-homologacao", **(cab or {})}, method=metodo)
    try:
        with urllib.request.urlopen(req, timeout=150) as r:   # teste do Claude Code leva ~40 s
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()


def api(rota, corpo=None, porta=4340):
    s, d = http(f"http://127.0.0.1:{porta}/api/{rota}", "POST" if corpo is not None else "GET",
                None if corpo is None else json.dumps(corpo).encode(), {"Content-Type": "application/json", "X-Studio": "1"})
    return s, json.loads(d or b"{}")


def no_ar(porta):
    try:
        return api("config", porta=porta)[0] == 200
    except OSError:
        return False


def mcp(raiz):
    """Fala com o MCP do Studio como o Claude Code: initialize + tools/list. Devolve quantas ferramentas ele oferece."""
    msg = ['{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"homologar","version":"1"}}}',
           '{"jsonrpc":"2.0","id":2,"method":"tools/list"}']
    r = subprocess.run([sys.executable, str(raiz / "01-Ferramentas/30-Studio/03-mcp/mcp_studio.py")], cwd=raiz, input="\n".join(msg) + "\n",
                       capture_output=True, text=True, encoding="utf-8", timeout=60)
    for l in r.stdout.splitlines():
        d = json.loads(l) if l.strip().startswith("{") else {}
        if d.get("id") == 2:
            return len(d.get("result", {}).get("tools", []))
    return 0


def b_studio():
    c, o = rodar([sys.executable, "00-Sistema/01-Bin/verificar.py"])
    t("studio", "ambiente (verificar.py)", "TUDO PRONTO" in o, o.splitlines()[-1] if o else "")
    c, o = rodar([sys.executable, str(STUDIO / "07-testes/teste_fluxos.py")])
    t("studio", "fluxos sem Hermes (cópia isolada)", c == 0 and " ok" in o.splitlines()[-1], o.splitlines()[-1])
    c, o = rodar([sys.executable, str(STUDIO / "07-testes/validar_estilos.py")])
    t("studio", "cards e estilos", c == 0, " · ".join(o.splitlines()[-2:]))
    if not no_ar(4340):
        t("studio", "painel na porta 4340", False, "ligue com INICIAR.cmd para testar telas e contas")
        return
    for _ in range(2):   # 1ª abertura do navegador às vezes cai (frio): tenta de novo
        c, o = rodar(["node", str(STUDIO / "07-testes/teste_telas.mjs")], tempo=900)
        if c == 0 and "sem erro" in o:
            break
    t("studio", "telas do painel", c == 0 and "sem erro" in o, (o.splitlines() or [""])[-1])
    for r in ("estado", "sistema", "conexoes", "skills", "motores"):
        s0 = time.time(); s, _ = api(r)
        t("studio", f"API /{r}", s == 200, f"{(time.time() - s0) * 1000:.0f} ms")
    s, d = api("claude/conexao")
    n = mcp(RAIZ)
    t("studio", "MCP xgo-studio responde", n > 5, f"{n} ferramentas")
    t("studio", "Claude Code: login + MCP xgo-studio", bool(d.get("logado") and d.get("mcp", {}).get("registrado")), f"plano {d.get('plano')}")


def b_contas():
    if not no_ar(4340):
        return t("contas", "painel na porta 4340", False, "desligado")
    for cid, obrig in (("claude", True), ("elevenlabs", True), ("instagram", False), ("hermes", False), ("telegram", False), ("composio", False)):
        s, d = api(f"contas/{cid}/testar", {})
        ok = bool(d.get("ok"))
        t("contas", cid + ("" if obrig else " (opcional)"), ok or not obrig, re.sub(r"\s+", " ", str(d.get("msg") or d.get("erro") or ""))[:90])
    c, o = rodar([sys.executable, "00-Sistema/01-Bin/eleven.py", "saldo"])
    t("contas", "saldo ElevenLabs", c == 0, o.splitlines()[-1] if o else "")


def b_producao():
    s, d = http(SITE + "/estudio/")
    t("producao", "página /estudio/", s == 200 and b"x-go-studio" in d, f"HTTP {s}")
    s, d = http(SITE + "/api/loja/catalog")
    p = [x for x in re.findall(rb'\{[^{}]*"x-go-studio"[^{}]*\}', d)]
    preco = re.search(rb'"priceCents"\s*:\s*(\d+)', p[0]) if p else None
    t("producao", "catálogo tem x-go-studio a R$ 149", bool(preco and preco[1] == b"14900"), f"HTTP {s}")
    s, d = http(API + "/api/stripe/webhook", "POST", b"{}", {"Content-Type": "application/json"})
    t("producao", "webhook recusa sem assinatura", s == 400 and b"assinatura_invalida" in d, f"HTTP {s}")
    s, d = http(API + "/api/stripe/webhook", "POST", b"{}", {"Content-Type": "application/json", "Stripe-Signature": f"t={int(time.time())},v1=" + "0" * 64})
    t("producao", "webhook recusa assinatura falsa", s == 400, f"HTTP {s}")
    s, _ = http(SITE + "/loja/d/XGO-Studio.zip")
    t("producao", "download sem link assinado bloqueado", s == 403, f"HTTP {s}")
    s, _ = http(SITE + "/loja/d/XGO-Studio.zip?o=falso&e=9999999999&t=" + "0" * 64)
    t("producao", "download com token falso bloqueado", s in (403, 410), f"HTTP {s}")
    s, d = http(SITE + "/api/loja/checkout", "POST", b'{"sku":"nao-existe"}', {"Content-Type": "application/json", "Origin": SITE})
    t("producao", "checkout recusa SKU inválido", s == 400, f"HTTP {s}")
    s, _ = http(SITE + "/api/loja/checkout")
    t("producao", "checkout recusa GET", s == 405, f"HTTP {s}")


def b_loja():
    if not LOJA.exists():
        return t("loja", "código da loja", False, f"não achei {LOJA}")
    c, o = rodar("npx vitest run tests/xgo-studio.test.ts tests/stripe.test.ts tests/webhook-signature.test.ts tests/delivery.test.ts tests/product-pages.test.ts", cwd=LOJA)
    m = re.search(r"Tests\s+(.*)", o)
    t("loja", "checkout + webhook assinado + entrega + e-mail (Stripe de teste, offline)", c == 0, m[1].strip() if m else o[-200:])
    c, o = rodar(["git", "merge-base", "--is-ancestor", "HEAD", "main"], cwd=LOJA)
    t("loja", "venda do Studio já está no ramo main", c == 0, "só no ramo claude/xgo-agentes: um deploy a partir do main tira o Studio do ar" if c else "")


def vendido():
    return next((p for p in VENDIDO if p.exists()), None)


def b_pacote():
    z0 = vendido()
    if not z0:
        return t("pacote", "ZIP vendido", False, "rode pacote.py")
    loc = LOJA / "loja" / "d" / "XGO-Studio.zip"
    t("pacote", "ZIP vendido", True, f"{z0.name} {z0.stat().st_size / 1e6:.0f} MB, {datetime.fromtimestamp(z0.stat().st_mtime):%d/%m %H:%M}")
    if loc.exists() and z0 != loc:
        t("pacote", "site tem o ZIP mais novo", loc.stat().st_size == z0.stat().st_size, f"site {loc.stat().st_size / 1e6:.0f} MB × novo {z0.stat().st_size / 1e6:.0f} MB")
    z = zipfile.ZipFile(z0)
    nomes = z.namelist()
    for f in ("XGO-STUDIO/1-INSTALAR.cmd", "XGO-STUDIO/instalar.ps1", "XGO-STUDIO/INICIAR STUDIO.cmd", "XGO-STUDIO/COMECE-AQUI.md", "XGO-STUDIO/GUIA-X-GO-STUDIO.pdf",
              "XGO-STUDIO/ABRIR-ATLAS.html", "XGO-STUDIO/.mcp.json", "XGO-STUDIO/CLAUDE.md", "XGO-STUDIO/01-Ferramentas/30-Studio/01-servidor/servidor.py"):
        t("pacote", "tem " + f.removeprefix("XGO-STUDIO/"), f in nomes)
    seg = [n for n in nomes if re.search(r"08-Segredos/(?!LEIA\.txt$|.*\.exemplo$).+", n) or re.search(r"(^|/)(\.env|\.dev\.vars|settings\.local\.json)$", n)]
    t("pacote", "sem arquivo de segredo", not seg, ", ".join(seg[:3]))
    vaz = []
    for i in z.infolist():
        if i.file_size < 5_000_000 and re.search(r"\.(md|json|py|js|mjs|ts|tsx|txt|html|cmd|ps1|key|env)$", i.filename):
            d = z.read(i)
            for m in CHAVE.finditer(d):
                antes = d[max(0, m.start() - 40):m.start()]
                if not re.fullmatch(rb"[A-Za-z0-9+/=]*", antes):   # base64 de fonte/áudio dá alarme falso
                    vaz.append(i.filename)
    t("pacote", "sem chave dentro dos arquivos", not vaz, ", ".join(sorted(set(vaz))[:3]))
    lixo = [n for n in nomes if re.search(r"(studio-(teste|e2e)-|/_teste_|\.bak$|\.orig$|\.tmp$|__pycache__|/node_modules/|08-dados/(pedidos|logs|cache)/)", n)]
    t("pacote", "sem teste, cache ou lixo", not lixo, ", ".join(lixo[:3]))
    dup = len(nomes) - len({n.casefold() for n in nomes})
    t("pacote", "sem arquivo duplicado", dup == 0, f"{dup} repetidos" if dup else f"{len(nomes)} arquivos")
    cfg = json.loads(z.read("XGO-STUDIO/01-Ferramentas/30-Studio/08-dados/config.json"))
    t("pacote", "config limpo (sem marca do dono)", not any(k.startswith("marca_") and v for k, v in cfg.items()), json.dumps(cfg, ensure_ascii=False))


def b_instalar():
    z0 = vendido()
    if not z0:
        return t("instalar", "ZIP vendido", False)
    raiz = INST / "XGO-STUDIO"
    if not ("--continuar" in sys.argv and raiz.exists()):   # --continuar: reaproveita a cópia de uma rodada que parou no meio
        shutil.rmtree(INST, ignore_errors=True)
        INST.mkdir(parents=True)
        s0 = time.time()
        zipfile.ZipFile(z0).extractall(INST)
        t("instalar", "descompactar", raiz.exists(), f"{time.time() - s0:.0f} s")
    ps = (raiz / "instalar.ps1").read_text(encoding="utf-8-sig")
    ps = ps.replace("python -m pip install --upgrade pip\n", "").replace("python -m pip install --upgrade pip\r\n", "")   # não mexe no pip do PC
    (raiz / "_instalar_teste.ps1").write_text(ps, encoding="utf-8-sig")
    s0 = time.time()
    c, o = rodar(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", str(raiz / "_instalar_teste.ps1")], cwd=raiz, tempo=10800)   # rede lenta: só o navegador do Remotion são 137 MB
    (INST / "instalar.log").write_text(o, encoding="utf-8")
    t("instalar", "instalador do comprador", "TUDO PRONTO" in o, f"{(time.time() - s0) / 60:.0f} min · log em 02-Instalacao/instalar.log")
    srv = subprocess.Popen([sys.executable, str(raiz / "01-Ferramentas/30-Studio/01-servidor/servidor.py"), "--porta", "4399", "--sem-abrir"], cwd=raiz,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
    try:
        for _ in range(60):
            if no_ar(4399):
                break
            time.sleep(1)
        t("instalar", "painel da cópia abre (porta 4399)", no_ar(4399))
        c, o = rodar(["node", str(raiz / "01-Ferramentas/30-Studio/07-testes/teste_telas.mjs"), "http://127.0.0.1:4399"], cwd=raiz, tempo=900)
        t("instalar", "telas da cópia sem erro", c == 0 and "sem erro" in o, (o.splitlines() or [""])[-1])
        s, d = api("contas", porta=4399)
        vazio = s == 200 and not any(v.get("configurado") for v in d.values() if isinstance(v, dict))
        t("instalar", "cópia nasce sem contas do dono", vazio)
        s, d = api("estilos", porta=4399)
        n = len(d.get("estilos", d) if isinstance(d, dict) else d)
        t("instalar", "estilos/Atlas carregam na cópia", s == 200 and n > 50, f"{n} itens")
        n = mcp(raiz)
        t("instalar", "MCP xgo-studio da cópia responde", n > 5, f"{n} ferramentas")
    finally:
        srv.terminate()
        try:
            srv.wait(15)
        except subprocess.TimeoutExpired:
            srv.kill()
    if "--manter" not in sys.argv:
        log = (INST / "instalar.log").read_text(encoding="utf-8") if (INST / "instalar.log").exists() else ""
        shutil.rmtree(INST, ignore_errors=True)
        if log:
            INST.mkdir(exist_ok=True); (INST / "instalar.log").write_text(log, encoding="utf-8")
        t("instalar", "cópia de teste apagada", not (INST / "XGO-STUDIO").exists())


BLOCOS = {"studio": b_studio, "contas": b_contas, "producao": b_producao, "loja": b_loja, "pacote": b_pacote, "instalar": b_instalar}


def main():
    so = sys.argv[sys.argv.index("--so") + 1].split(",") if "--so" in sys.argv else [b for b in BLOCOS if b != "instalar" or "--instalar" in sys.argv]
    s0 = time.time()
    for b in so:
        try:
            BLOCOS[b]()
        except Exception as e:   # um bloco quebrado não esconde os outros
            t(b, "erro inesperado", False, f"{type(e).__name__}: {e}"[:150])
    ok = sum(x[2] for x in linhas)
    txt = [f"# Homologação de venda do X-GO Studio", "", f"{datetime.now():%d/%m/%Y %H:%M} · {ok}/{len(linhas)} ok · {(time.time() - s0) / 60:.1f} min · blocos: {', '.join(so)}", ""]
    for b in so:
        txt += [f"## {b}", ""] + [f"- {'✅' if k else '❌'} {n}{' — ' + d if d else ''}" for bb, n, k, d in linhas if bb == b] + [""]
    (AQUI / "RELATORIO.md").write_text("\n".join(txt), encoding="utf-8")
    print(f"\n{ok}/{len(linhas)} ok → 10-Teste-Venda/RELATORIO.md")
    sys.exit(1 if falhas else 0)


if __name__ == "__main__":
    main()
