"""Trava da direção de arte (skill direcao-de-arte): confere o DESIGN.md antes de render e de envio.

  design_check.py novo <slug> [--carrossel] [--slides N]   cria o DESIGN.md (1 seção por fala do ROTEIRO.md)
  design_check.py <slug> [--carrossel] [--final]           confere; --final exige prancha conferida e autoconferência

Uso nos scripts: `import design_check; design_check.exigir(pasta, final=True)` (sai com a lista de erros).
Projetos com data anterior a 16/12/2026 são legado e passam sem DESIGN.md. Não há opção para pular a trava.
"""
import sys as _sys, pathlib as _pl; _sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))  # funciona com python -I
import re, sys, unicodedata
from datetime import date
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[1]
MODELO = RAIZ / ".claude/skills/direcao-de-arte/modelo-DESIGN.md"
INICIO = date(2026, 12, 16)
CAB = ["Estilo (look)", "Modo", "Look vem da referência", "Mundo proibido da referência", "Universo", "Protagonista", "Arco de luz", "Prancha conferida"]
CAMPOS = ["Fala", "Metáfora", "Cenário", "Objetos novos", "Ação", "Luz/clima", "Piada", "Ponte", "Texto na tela"]
VAZIO = {"", "-", "—", "–"}


def _norm(s: str) -> str:
    return unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode()


def _pasta(slug: str, carrossel: bool) -> Path:
    p = Path(slug)
    if p.is_dir():
        return p.resolve()
    import pastas
    base = RAIZ / ("05-Carrosseis" if carrossel else "04-Projetos")
    c = pastas.achar(base, slug) or []
    if len(c) != 1:
        sys.exit(f"✗ '{slug}' não encontrado (ou ambíguo) em {base.name}/")
    return c[0]


def legado(pasta: Path) -> bool:
    m = re.match(r"(\d{2})-(\d{2})-(\d{4})_", pasta.name)
    if not m:
        return True   # formato antigo AAAA-MM-DD ou sem data: anterior à regra
    d, mth, a = map(int, m.groups())
    return date(a, mth, d) < INICIO


def falas_do_roteiro(pasta: Path) -> list[str]:
    r = pasta / "ROTEIRO.md"
    if not r.exists():
        return []
    return re.findall(r"^\s*\d+\.\s+(.+)$", r.read_text(encoding="utf-8"), re.M)


def novo(slug: str, carrossel: bool = False, slides: int = 0):
    pasta = _pasta(slug, carrossel)
    alvo = pasta / "DESIGN.md"
    if alvo.exists():
        sys.exit(f"✗ {alvo.relative_to(RAIZ)} já existe (edite-o).")
    falas = falas_do_roteiro(pasta)
    n = slides or len(falas)
    if not n:
        sys.exit("✗ Sem falas no ROTEIRO.md (ou passe --slides N).")
    rot = "Slide" if carrossel else "Fala"
    secs = []
    for i in range(n):
        txt = falas[i][:90] if i < len(falas) else "{texto do slide}"
        secs.append(f"## {rot} {i + 1}\n- Fala: {txt}\n- Metáfora: {{o que se entende só de olhar}}\n- Cenário: {{onde estamos no Universo}}\n"
                    f"- Objetos novos: {{2+ objetos desenhados para esta fala, separados por vírgula}}\n- Ação: {{o que acontece, em que palavra}}\n"
                    f"- Luz/clima: {{luz desta cena e por quê}}\n- Piada: {{graça visual ou —}}\n- Ponte: {{como vira a próxima cena}}\n"
                    f"- Texto na tela: {{palavras-chave e números com fonte}}\n")
    corpo = MODELO.read_text(encoding="utf-8").replace("{titulo}", pastas_slug(pasta)).replace("{falas}", "\n".join(secs))
    alvo.write_text(corpo, encoding="utf-8")
    print(f"✅ {alvo.relative_to(RAIZ)} com {n} seções. Preencha tudo (skill direcao-de-arte) e rode design_check.py {slug}.")


def pastas_slug(p: Path) -> str:
    return re.sub(r"^\d{2}-\d{2}-\d{4}_|^\d{4}-\d{2}-\d{2}_", "", p.name)


def _valor(bloco: str, campo: str) -> str | None:
    m = re.search(rf"^\s*-?\s*{re.escape(campo)}\s*:\s*(.*)$", bloco, re.M)
    return m.group(1).strip() if m else None


def conferir(pasta: Path, final: bool = False, carrossel: bool = False) -> list[str]:
    d = pasta / "DESIGN.md"
    if not d.exists():
        return [f"falta {d.name} (python 00-Sistema/01-Bin/design_check.py novo {pastas_slug(pasta)}" + (" --carrossel" if carrossel else "") + ")"]
    txt = re.sub(r"<!--.*?-->", "", d.read_text(encoding="utf-8"), flags=re.S)
    partes = re.split(r"^##\s+", txt, flags=re.M)
    cab, secs = partes[0], {}
    for p in partes[1:]:
        titulo, _, corpo = p.partition("\n")
        secs[titulo.strip()] = corpo
    erros = []
    h = {}
    for c in CAB:
        v = _valor(cab, c)
        if v is None or v in VAZIO and c != "Protagonista" or "{" in (v or ""):
            erros.append(f"cabeçalho: '{c}' vazio ou ainda do modelo")
        h[c] = v or ""
    fidelidade = _norm(h["Modo"]).startswith("fidel")
    import mundos   # lei do mundo novo: o card do Studio só empresta o look
    card = mundos.card_da_pasta(pasta, h["Estilo (look)"])
    rot_md = pasta / "ROTEIRO.md"
    roteiro = rot_md.read_text(encoding="utf-8") if rot_md.exists() else ""
    if fidelidade and (mundos.proibidas(card) or mundos.tecnica(card)) and not mundos.livre(card):
        erros.append(f"'Modo: fidelidade' não vale para o card {card}: card do catálogo empresta só o look (use 'Modo: estilo')")
        fidelidade = False
    proibidas = [w.strip() for w in _norm(h["Mundo proibido da referência"]).split(",") if len(w.strip()) >= 3]
    rot = "Slide" if carrossel else "Fala"
    falas = [k for k in secs if re.fullmatch(rf"{rot}\s+\d+", k)]
    esperado = len(falas_do_roteiro(pasta)) if not carrossel else 0
    if esperado and len(falas) != esperado:
        erros.append(f"o ROTEIRO tem {esperado} falas e o DESIGN.md tem {len(falas)} seções '## {rot} N'")
    if not falas:
        erros.append(f"nenhuma seção '## {rot} N'")
    cenarios, climas, piadas = {}, set(), 0
    for k in falas:
        b = secs[k]
        for c in CAMPOS:
            v = _valor(b, c)
            if v is None or "{" in v or (v in VAZIO and c not in ("Piada", "Texto na tela")):
                erros.append(f"{k}: '{c}' vazio ou ainda do modelo")
        obj = _valor(b, "Objetos novos") or ""
        if len([o for o in obj.split(",") if o.strip()]) < 2:
            erros.append(f"{k}: precisa de 2+ objetos novos desenhados para a fala (separados por vírgula)")
        cen = _norm(_valor(b, "Cenário") or "")[:60]
        if cen and cen in cenarios and "repete de proposito" not in _norm(b):
            erros.append(f"{k}: cenário igual ao da {cenarios[cen]} (mude, ou escreva 'repete de propósito' com o motivo)")
        cenarios.setdefault(cen, k)
        climas.add(_norm(_valor(b, "Luz/clima") or "")[:25])
        if (_valor(b, "Piada") or "").strip() not in VAZIO:
            piadas += 1
        if not fidelidade:
            campos_mundo = _norm(" ".join(_valor(b, c) or "" for c in ("Metáfora", "Cenário", "Objetos novos", "Ação")))
            for w in proibidas:
                if re.search(rf"\b{re.escape(w)}", campos_mundo):
                    erros.append(f"{k}: usa '{w}', que está no 'Mundo proibido da referência'")
            for w in mundos.usadas(campos_mundo, mundos.proibidas(card), roteiro):
                if _norm(w) not in proibidas:
                    erros.append(f"{k}: usa '{w}', que é do exemplo do card {card} e o roteiro não pediu")
    if len(falas) >= 3:
        if len(climas) < 2:
            erros.append("Luz/clima igual em todas as cenas: o vídeo precisa de 2+ climas (siga o Arco de luz)")
        if piadas < 2:
            erros.append(f"só {piadas} piada(s) visual(is): o vídeo precisa de 2+")
    if final:
        demo = [] if fidelidade else mundos.demo_intacta(pasta)
        if demo:
            erros.append("as cenas ainda são as da demo copiada (" + ", ".join(demo[:3]) + "): monte as cenas do seu roteiro")
        if _norm(h["Prancha conferida"]) != "sim":
            erros.append("'Prancha conferida: sim' só depois de olhar previa/_PRANCHA.jpg e marcar a autoconferência")
        if not (pasta / "previa" / "_PRANCHA.jpg").exists():
            erros.append("falta previa/_PRANCHA.jpg (1 quadro por fala numa folha)")
        auto = secs.get("Autoconferência", "")
        if "[ ]" in auto or "[x]" not in auto.lower():
            erros.append("autoconferência incompleta (marque [x] em todos os itens, ou corrija a cena)")
    return erros


def exigir(pasta: Path, final: bool = False, carrossel: bool = False) -> None:
    pasta = Path(pasta)
    if legado(pasta):
        return
    erros = conferir(pasta, final, carrossel)
    if erros:
        sys.exit("✗ DIREÇÃO DE ARTE (skill direcao-de-arte) — corrija o DESIGN.md antes de seguir:\n  - " + "\n  - ".join(erros))
    print(f"✓ direção de arte ok ({pasta.name}{', final' if final else ''})")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    car = "--carrossel" in a
    if a[0] == "novo" and len(a) >= 2:
        n = int(a[a.index("--slides") + 1]) if "--slides" in a else 0
        novo(a[1], car, n)
    else:
        p = _pasta(a[0], car)
        if legado(p):
            print(f"• {p.name}: legado (antes de 16/12/2026), sem trava")
        else:
            exigir(p, "--final" in a, car)
