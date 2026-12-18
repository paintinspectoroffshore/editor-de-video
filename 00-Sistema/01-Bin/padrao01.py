"""Linha rápida do padrão 01 (estilo Quadro). Skill: quadro.
  padrao01.py novo <slug>      pasta + ROTEIRO.md modelo + montar.py modelo (templates/padrao01_montar.py) + fundo e avatar
  padrao01.py reusar <slug> <origem>  REAPROVEITA áudio+tempos+roteiro de outro vídeo (sem gastar voz): copia, limpa o roteiro.json, rascunha o DESIGN.md e imprime falas, tempos e âncoras repetidas (use p(cena,"palavra",n=2))
  padrao01.py voz <slug>       ROTEIRO.md (falas numeradas) -> roteiro.json -> voz -> legendas -> ouvir -> imprime o tempo de cada palavra
  padrao01.py previa <slug>    montar.py + tsc + mosaico (2 quadros por cena: meio e fim) + previa/_PRANCHA.jpg (1 quadro por fala, sai junto, sem 2º render)
  padrao01.py entrega <slug>   render -> MP4 -> checagem -> limpeza -> ritmo + envio ao Hermes (rode em segundo plano; --sem-enviar)
  padrao01.py aquecer          empacota o Remotion + tsc em segundo plano (a voz já chama sozinha; prévia acha tudo pronto)
Cada etapa grava o tempo em 00-Sistema/07-Cache/tempos.csv (velocidade.py resume).
ROTEIRO.md: cabeçalho `chave: valor` (titulo, trilha, tempo, duracaoMax, destaques=a b c, pronuncia=A=b; C=d) e falas `N. texto`.
  `N. [FALA 6.5]` = buraco de 6,5 s sem voz onde toca a fala real de um clipe (q.fala; bloco "Fala real", skill quadro)."""
import sys as _sys, pathlib as _pl; _sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))  # funciona com python -I
import json, os, re, shutil, subprocess, sys
from pathlib import Path
import produzir as p

AQUI = Path(__file__).resolve().parent
CTA = "Meu nome é Well Machado e, se você gosta de evoluir e aprender, me segue porque todo dia tem algo novo por aqui."
VOZ = dict(motor="eleven", id=os.environ.get("XGO_VOZ_ID") or __import__("eleven").voz_well(), modelo="eleven_v4", idioma="pt", ajustes=dict(stability=.5, similarity_boost=.8),
           tempo=1.3, pausas=.12, respiro=.06, limiarSilencio="-32dB")
MODELO = f"""titulo:
trilha: unica
tempo: 1.3
tempoFinal: 1.15
duracaoMax: 70
destaques:
pronuncia:

1. gancho forte (3 s) + chamada curta
2. o quê / como / prova (didático, com humor)
3. conclusão, desfecho ou pergunta do tema
4. {CTA}

## Fontes
(só as falas acima são numeradas; listas daqui para baixo usam "- ")
"""


def novo(slug):
    try: p.novo(slug)
    except SystemExit: pass  # pasta já existe (ex.: criada pelo pesquisador): só completa o que falta
    d = p.achar_projeto(slug)
    for s in ("assets/fotos", "_orig", "audio", "previa"): (d / s).mkdir(parents=True, exist_ok=True)
    shutil.copy(AQUI.parent / "03-Assets/08-Quadro/quadro.jpg", d / "assets/fotos/quadro.jpg"); shutil.copy(AQUI.parent / "03-Assets/08-Quadro/avatar.png", d / "assets/avatar.png")
    if not (d / "ROTEIRO.md").exists(): (d / "ROTEIRO.md").write_text(MODELO, encoding="utf-8")
    if not (d / "montar.py").exists(): shutil.copy(AQUI.parent / "02-Templates/padrao01_montar.py", d / "montar.py")  # modelo oficial do 01
    print(d)


def reusar(slug, origem=None):
    """Vídeo novo com áudio/roteiro de um já feito: nenhum crédito de voz, nada de copiar à mão (18/12/2026: o 236 gastou ~25 min nisso)."""
    if not origem: sys.exit("uso: padrao01.py reusar <slug_novo> <slug_origem>")
    o = p.achar_projeto(origem); novo(slug); d = p.achar_projeto(slug)
    (d / "audio").mkdir(exist_ok=True)
    for f in ("narracao.wav", "narracao.words.json", "narracao.tempos.json", "trilha.mp3", "trilha.json"):
        if (o / "audio" / f).exists(): shutil.copy2(o / "audio" / f, d / "audio" / f)
    if (o / "ROTEIRO.md").exists(): shutil.copy2(o / "ROTEIRO.md", d / "ROTEIRO.md")
    if (o / "PESQUISA.md").exists(): shutil.copy2(o / "PESQUISA.md", d / "PESQUISA.md")
    r = json.loads((o / "roteiro.json").read_text(encoding="utf-8"))
    r["composicao"] = "Quadro"; r["itens"] = []; r["camera"] = []; r.setdefault("quadro", {"w": 3300, "h": 5060})
    for c in r["cenas"]: c["blocos"] = []
    (d / "roteiro.json").write_text(json.dumps(r, ensure_ascii=False, indent=1), encoding="utf-8")
    subprocess.run([sys.executable, str(AQUI / "design_check.py"), "novo", slug], capture_output=True)
    dm = d / "DESIGN.md"
    if dm.exists():  # só o LOOK é fixo do padrão 01; Universo/Protagonista/Arco/Mundo proibido e cada fala são criação do tema
        t = dm.read_text(encoding="utf-8")
        for k, v in (("Estilo (look)", "PADRÃO 01, quadro branco filmado (ref. blockchain-caderno 123 / boas-ideias 136)"), ("Modo", "estilo"),
                     ("Look vem da referência", "quadro branco com grafite = fato, azul = medida/sequência, vermelho = destaque; fio fino que chega e vira seta, câmera contínua com ponte entre cenas, fotos reais recortadas com sombra suave, 2–5 memes, tipografia de marcador")):
            t = re.sub(rf"(?m)^{re.escape(k)}:.*$", f"{k}: {v}", t, count=1)
        dm.write_text(t, encoding="utf-8")
    print(f"\n== {slug} <- {origem}: áudio/tempos/trilha/roteiro copiados (0 créditos de voz). Falas (cena início-fim s):")
    try:
        ws = json.loads((d / "audio/narracao.tempos.json").read_text(encoding="utf-8")); i = 0; n_ = lambda w: re.sub(r"\W", "", w.lower())
        for k, c in enumerate(r["cenas"]):
            toks = c["fala"].split(); seg = ws[i:i + len(toks)]; i += len(toks)
            rep = {}
            for w in seg: rep[n_(w["word"])] = rep.get(n_(w["word"]), 0) + 1
            reps = " ".join(f"{w}×{n}" for w, n in rep.items() if n > 1 and len(w) > 3)
            print(f"  {k:2d} {seg[0]['start']:5.1f}-{seg[-1]['end']:5.1f}  {c['fala'][:70]}" + (f"   [repetidas: {reps}]" if reps else ""))
    except Exception as e: print("  (tabela de falas indisponível:", e, ")")
    fo = sorted(x.stem for x in (o / "assets/fotos").glob("*.png") if not x.stem.endswith("_s")) if (o / "assets/fotos").exists() else []
    if fo: print("  fotos já recortadas na origem (copie só se o tema for o mesmo e NÃO repetir imagem de vídeo publicado):", " ".join(fo))
    print("  próximo: DESIGN.md (Universo/Protagonista/Arco/Mundo proibido + cada fala) → fotografo em paralelo (máx. 8 min; sem foto livre = print BR ou cartão) → montar.py → previa → entrega")


def _cena(f, dur):
    """`N. [FALA 6.5]` = 6,5 s sem voz para a fala real do clipe (item q.fala no montar.py)"""
    m = re.match(r"\[FALA\s+([\d.]+)\]", f, re.I)
    if m: return {"fala": "", "silencio": float(m[1]), "blocos": []}
    return {"fala": f, "blocos": [], **({"duracao": dur[f]} if f in dur else {})}


def voz(slug):
    d = p.achar_projeto(slug); t = (d / "ROTEIRO.md").read_text(encoding="utf-8")
    t = re.split(r"(?m)^## ", t)[0]  # falas só antes da 1ª seção "## " (lista numerada de cenas/ganchos virava fala e gastava crédito, 07/12/2026)
    h = dict(re.findall(r"^(titulo|trilha|tempoFinal|tempo|duracaoMax|destaques|pronuncia):[ \t]*(.*)$", t, re.M))
    falas = [f.strip() for f in re.findall(r"^\d+\.\s+(.+)$", t, re.M)]
    # trava ANTES de gastar crédito (07/12/2026, vídeo 91: lista de cenas virou fala e a voz saiu com 131 s)
    ruim = [f"{i + 1}. {f[:50]}" for i, f in enumerate(falas) if re.search(r"→|`|\||\*\*|^C\d+:", f) or len(f.split()) > 60]
    pal = sum(len(f.split()) for f in falas); tempo = float(h.get("tempo") or 1.3)
    est = pal / (164 * tempo) * 60 + 1.2  # medido: 220 palavras/min com tempo 1.34
    print(f"  {len(falas)} falas · {pal} palavras · ~{est:.0f} s · ~{sum(len(f) for f in falas)} créditos ElevenLabs (cache reaproveita o que já foi gerado)")
    if "--forcar" not in sys.argv:
        if ruim: sys.exit("✗ fala com cara de anotação (→ ` | ** C1:) ou longa demais; corrija ou use --forcar:\n  " + "\n  ".join(ruim))
        if not 4 <= len(falas) <= 20: sys.exit(f"✗ {len(falas)} falas (esperado 4–20). Lista numerada fora das falas? Use '- ' nas outras listas, ou --forcar.")
        lim = float(h.get("duracaoMax") or 160)
        if est > lim + 4: sys.exit(f"✗ estimativa {est:.0f} s passa duracaoMax {lim:.0f} s: corte ~{(est - lim) / 60 * 164 * tempo:.0f} palavras ou suba tempo/duracaoMax (--forcar ignora).")
    ant = {}
    if (d / "roteiro.json").exists(): ant = json.loads((d / "roteiro.json").read_text(encoding="utf-8"))
    dur = {c.get("fala"): c["duracao"] for c in ant.get("cenas", []) if "duracao" in c}
    r = dict(titulo=h.get("titulo") or slug, perfil="@well.free", composicao="Quadro", duracaoMin=30, duracaoMax=float(h.get("duracaoMax") or 160), respiroFinal=1.2,
             trilha=h.get("trilha") or "unica", volumeTrilha=.05, voz={**VOZ, "tempo": float(h.get("tempo") or 1.3), "tempoFinal": float(h.get("tempoFinal") or 1.15)},
             pronuncia=dict(x.split("=", 1) for x in (v.strip() for v in (h.get("pronuncia") or "").split(";")) if "=" in x),
             destaques=(h.get("destaques") or "").split() + "Well Machado evoluir aprender novo".split(),
             quadro=dict(w=3300, h=5060), camera=[], itens=[], cenas=[_cena(f, dur) for f in falas])
    p.salvar_roteiro(d, r)
    p.voz(d); p.legendas(d); p.ouvir(d); tempos(slug)
    aquecer_fundo()  # bundle + tsc enquanto a sessão escreve o montar.py (14/12/2026)


def tempos(slug):
    d = p.achar_projeto(slug); r = p.ler_roteiro(d); w = json.loads((d / "audio/narracao.words.json").read_text(encoding="utf-8")); t = 0
    for i, c in enumerate(r["cenas"]):
        print(f"{i} {t:.1f}s:", " ".join(x["word"] for x in w if t - .03 <= x["start"] < t + c["duracao"] - .03)); t += c["duracao"]
    print(f"total {t:.1f}s · {len(w) / t * 60:.0f} palavras/min")


from contextlib import contextmanager


@contextmanager
def trava_render():
    """Uma renderização Remotion por vez na máquina (motor.mjs e public/ são compartilhados).
    12/12/2026: lote 5 roda em 2 sessões paralelas; a 2ª espera aqui em vez de corromper o render da 1ª.
    Trava velha (> 25 min) é de processo morto e é retomada."""
    import time
    lk = AQUI.parent / "07-Cache" / "render.lock"; lk.parent.mkdir(parents=True, exist_ok=True); avisou = False
    while True:
        try:
            fd = os.open(str(lk), os.O_CREAT | os.O_EXCL | os.O_WRONLY); os.write(fd, f"{os.getpid()} {time.time():.0f}".encode()); os.close(fd); break
        except FileExistsError:
            try:
                if time.time() - lk.stat().st_mtime > 1500: lk.unlink(); continue
            except FileNotFoundError: continue
            if not avisou: print("⏳ outro render em andamento (render.lock): esperando a vez…", flush=True); avisou = True
            time.sleep(5)
    try: yield
    finally:
        try: lk.unlink()
        except FileNotFoundError: pass


TSC = ["node", "node_modules/typescript/bin/tsc", "--noEmit", "--incremental", "--tsBuildInfoFile", "node_modules/.cache/tsc.tsbuildinfo"]


def _tsc(**kw):
    """tsc incremental direto pelo node (sem npx): 26 s frio -> poucos s quando só 1 arquivo mudou (14/12/2026)."""
    return subprocess.Popen(TSC, cwd=p.REMOTION, **kw)


def aquecer_fundo():
    """Dispara `padrao01.py aquecer` desanexado (não espera)."""
    flags = getattr(subprocess, "DETACHED_PROCESS", 0) | getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0)
    subprocess.Popen([sys.executable, str(AQUI / "padrao01.py"), "aquecer", "-"], creationflags=flags,
                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, stdin=subprocess.DEVNULL, close_fds=True)
    print("  🔥 aquecendo o Remotion em segundo plano (bundle + tsc)")


def aquecer(_slug="-"):
    """Bundle + tsc agora. Se outro render estiver rodando, não espera (sai): o bundle velho dele não pode sumir."""
    lk = AQUI.parent / "07-Cache" / "render.lock"
    if lk.exists(): print("render em andamento: aquecimento pulado"); return
    with trava_render():
        tp = _tsc(stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        subprocess.run(["node", "motor.mjs", "aquecer"], cwd=p.REMOTION)
        tp.wait()


def previa(slug):
    d = p.achar_projeto(slug)
    __import__('design_check').exigir(d)   # skill direcao-de-arte: DESIGN.md antes da prévia
    r = subprocess.run([sys.executable, str(d / "montar.py")], capture_output=True, text=True, encoding="utf-8", errors="replace", env={**os.environ, "PYTHONIOENCODING": "utf-8"})
    print(r.stdout + r.stderr, end="")
    if r.returncode: sys.exit(1)
    avisos = [l for l in r.stdout.splitlines() if l.startswith("  texto largo") or (l.startswith("  cobre texto") and (int(re.findall(r"[(](\d+)%", l)[-1]) >= 12 or ": impresso" in l))]   # barra antes de gastar ~1 min de render e a imagem do mosaico
    avisos += [l for l in r.stdout.splitlines() if l.startswith("  sai da célula") and any(abs(int(n)) > 550 for n in re.findall(r"\((-?\d+) a (-?\d+);", l)[0])]
    if avisos and "--mesmo-assim" not in sys.argv: sys.exit(f"✗ {len(avisos)} aviso(s) de layout: corrija o montar.py antes (ou --mesmo-assim se for proposital).")
    tp = _tsc(stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace")  # em paralelo com a prévia
    t, ts = 0, [.1]
    for c in p.ler_roteiro(d)["cenas"]:
        ts += [t + c["duracao"] * .5, t + c["duracao"] - .15]; t += c["duracao"]
    with trava_render():
        pv = subprocess.run([sys.executable, str(AQUI / "previa_em.py"), slug, *[f"{x:.2f}" for x in ts]])
    try:  # prancha = último quadro de cada fala (já renderizado acima; sem 2º render). Olhe-a e só então marque "Prancha conferida: sim"
        fr = sorted((d / "previa").glob("cena*.jpg"))
        if len(fr) >= 3: p.mosaico(fr[2::2], d / "previa" / "_PRANCHA.jpg", colunas=5, w=330)
    except Exception as e: print("prancha não gerada:", e)
    saida, _ = tp.communicate()
    if tp.returncode: print(saida[-3000:]); sys.exit("tsc com erro (a prévia acima pode estar errada)")
    if pv.returncode: sys.exit(pv.returncode)


def entrega(slug):
    d = p.achar_projeto(slug)
    __import__('design_check').exigir(d, final=True)   # skill direcao-de-arte: prancha conferida antes do render final
    # montar.py mais novo que o roteiro.json = ajuste depois da prévia (ex.: ⚠️ do ritmo.py): regenera antes do render
    # (vídeo 81, 05/12/2026: sem isto o 2º render saiu igual ao 1º e custou ~5 min).
    m, rj = d / "montar.py", d / "roteiro.json"
    if m.exists() and (not rj.exists() or m.stat().st_mtime > rj.stat().st_mtime):
        r = subprocess.run([sys.executable, str(m)], capture_output=True, text=True, encoding="utf-8", errors="replace", env={**os.environ, "PYTHONIOENCODING": "utf-8"})
        print("montar.py mais novo que o roteiro.json: regenerado"); print(r.stdout[-600:] + r.stderr, end="")
        if r.returncode: sys.exit(1)
    # 06/12/2026 (vídeos 82 e 89): legenda com 601-605 caracteres só era barrada DEPOIS do render de 4-9 min.
    # Confere ANTES, com o mesmo validador do enviar.py.
    if (d / "LEGENDA.md").exists() or (d / "legenda.txt").exists():
        import enviar
        enviar.legenda_de(d)
    if (d / "_orig/creditos.json").exists(): shutil.copy(d / "_orig/creditos.json", d / "creditos-fotos.json")
    with trava_render():
        subprocess.run([sys.executable, str(AQUI / "produzir.py"), "entrega", slug, "--sem-voz"], check=True)
    shutil.rmtree(d / "_orig", ignore_errors=True)
    # medidor de ritmo (02-Referencias/01-Docs/02-Roteiro-e-Conteudo/RITMO.md). Roda ANTES do envio: trecho morto = ajustar e renderizar de novo,
    # então não envia (vídeo 80, 05/12/2026: o envio automático mandou a versão com ⚠️ e o post teve de ser recusado).
    rit = subprocess.run([sys.executable, str(AQUI / "ritmo.py"), slug], capture_output=True, text=True, encoding="utf-8", errors="replace")
    print(rit.stdout, end=""); print(rit.stderr, end="")
    morto = "⚠️ trechos mortos" in rit.stdout or "⚠️ gancho" in rit.stdout  # gancho fraco também segura o envio (vídeo 83: post 65 recusado)
    # ordem do dono (05/12/2026): terminou -> vai ao Hermes sozinho (capa = quadro fechado). Sem LEGENDA.md ou com --sem-enviar, não envia.
    # ordem do dono (07/12/2026): aviso de ritmo NÃO segura mais o envio; só avisa. --segurar volta ao bloqueio antigo.
    if morto: print("⚠️ ritmo com trechos mortos ou gancho fraco: enviando mesmo assim (ordem do dono 07/12/2026); ajuste no próximo.")
    if morto and "--segurar" in sys.argv and "--sem-enviar" not in sys.argv:
        print("⚠️ --segurar: NÃO enviei ao Hermes. Corrija o montar.py e rode entrega de novo.")
    elif (d / "LEGENDA.md").exists() and "--sem-enviar" not in sys.argv:
        subprocess.run([sys.executable, str(AQUI / "enviar.py"), "reel", slug])
    elif "--sem-enviar" not in sys.argv:
        print("⚠️ sem LEGENDA.md: não enviei ao Hermes (escreva a legenda e rode enviar.py reel " + slug + ")")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 3: sys.exit(__doc__)
    if sys.argv[1] == 'reusar': p.achar_ffmpeg(); reusar(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None); sys.exit(0)
    p.achar_ffmpeg()
    import time; _t = time.time()
    {"novo": novo, "voz": voz, "tempos": tempos, "previa": previa, "reusar": reusar, "entrega": entrega, "aquecer": aquecer}[sys.argv[1]](sys.argv[2])
    import velocidade; velocidade.registrar("padrao01", sys.argv[1], sys.argv[2], time.time() - _t)
