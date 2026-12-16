"""LEI DO MUNDO NOVO (regra imutável, 16/12/2026): todo card empresta só o LOOK; o MUNDO nasce do pedido e do roteiro do dono.

Fonte única da lei, do passo a passo e das palavras proibidas de cada card (01-Ferramentas/30-Studio/04-estilos/mundos.json).
Quem usa: nucleo.py do Studio (todo pedido copiado ou enviado), github_motion.py e afins (pasta nova), design_check.py (trava), atlas.py.

  mundos.py <card>                mostra a lei, o passo a passo e o que é proibido repetir daquele card
  mundos.py novo <slug> <card>    cria a pasta do projeto já com o passo a passo (cards sem comando próprio: Atlas 3D, AD-*, VB-*)
  mundos.py pasta <slug> <card>   grava PASSO-A-PASSO.md e a marca da demo numa pasta de projeto já criada
"""
import sys as _sys, pathlib as _pl; _sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))  # funciona com python -I
import hashlib, json, re, sys, unicodedata
from functools import lru_cache
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
ARQ = RAIZ / "01-Ferramentas" / "30-Studio" / "04-estilos" / "mundos.json"
MARCA = "LEI DO MUNDO NOVO"
MARCA_DEMO = ".demo.json"
CENA = re.compile(r"^(scenes?|cenas?|index|main|composition|roteiro|carrossel|carrossel-animado|openmontage)\.(js|mjs|ts|tsx|html|json)$", re.I)
FORA = {"node_modules", "previa", "audio", "tools", "lib"}


def _norm(s: str) -> str:
    return unicodedata.normalize("NFD", str(s).lower()).encode("ascii", "ignore").decode()


@lru_cache(maxsize=2)
def _ler(_mtime: float) -> dict:
    return json.loads(ARQ.read_text(encoding="utf-8"))


def dados() -> dict:
    return _ler(ARQ.stat().st_mtime)


def proibidas(card: str) -> list[str]:
    return list(dados()["cards"].get(str(card).upper(), []))


def tecnica(card: str) -> str:
    return dados()["tecnica"].get(str(card).upper(), "")


def livre(card: str) -> str:
    return dados()["livres"].get(str(card).upper(), "")


def usadas(texto: str, palavras: list[str], roteiro: str = "") -> list[str]:
    """Palavras do mundo da referência que aparecem no texto e que o roteiro do dono NÃO pediu."""
    t, r = _norm(texto), _norm(roteiro)
    tem = lambda w, onde: re.search(rf"\b{re.escape(_norm(w))}(s|es)?\b", onde)
    return [w for w in palavras if tem(w, t) and not tem(w, r)]


def lei(card: str = "") -> str:
    w, fiel = proibidas(card), livre(card)
    lista = (f"Deste card, proibido repetir: {', '.join(w)} e qualquer outro objeto, cenário, personagem ou texto do exemplo."
             if w else "Antes de criar, olhe o exemplo e liste no DESIGN.md (`Mundo proibido da referência`) tudo o que aparece nele: objetos, cenários, personagens e textos.")
    return (f"{MARCA} (regra imutável, vale acima de qualquer linha abaixo)\n"
            "- O exemplo empresta SÓ O LOOK: traço, cores, textura, luz, câmera, ritmo, transição e tipografia.\n"
            "- O MUNDO nasce do meu pedido e do meu roteiro, fala por fala: objetos, desenhos, cenários, personagens, ações, detalhes e textos, todos novos e feitos para este tema.\n"
            f"- {lista}\n"
            "- Única exceção: aquilo que o meu próprio roteiro citar. Aí desenhe do zero, sem copiar o do exemplo.\n"
            "- O código do exemplo é ferramenta (materiais, câmera, render). Apague dele cada peça de cenário antes de montar a primeira cena.\n"
            + (f"- Cópia fiel: {fiel}.\n" if fiel else ""))


def passos(card: str, nome: str, skill: str, comando: str | None, comandos: list[str], carrossel: bool = False) -> list[dict]:
    """O passo a passo fixo (igual em todo card); só os comandos mudam. Cada passo diz o que prova que ele terminou."""
    raiz = "05-Carrosseis" if carrossel else "04-Projetos"
    op, un = (" --carrossel", "slide") if carrossel else ("", "fala")
    criar = f"`{comando}`" if comando and "<slug>" in comando else f"crie {raiz}/<DD-MM-AAAA>_<slug>/ e siga {'`' + comando + '`' if comando else 'a skill `' + skill + '`'}, depois rode `python 00-Sistema/01-Bin/mundos.py pasta <slug> {card}`"
    if str(card).upper().startswith("3D-"):
        criar = (f"rode `python 00-Sistema/01-Bin/mundos.py novo <slug> {card}`, copie o modelo com `python .claude/skills/motion-3d-por-referencia/scripts/novo-projeto.py \"04-Projetos/<DD-MM-AAAA>_<slug>/projeto\" --formato 9:16` "
                 f"(ou o formato pedido) e rode `{comando}` para ver o método e o código do exemplo")
    prod = [c for c in comandos if not re.search(r"(\bnovo|-novo)\b", c) and "enviar.py" not in c]
    final = "" if carrossel else " Vídeo sem voz: escreva uma cena por linha."
    return [
        {"nome": "Entender o pedido", "faz": "Escreva em 5 linhas: tema, para quem é, emoção, o que a pessoa deve entender no fim, formato e duração. Veio roteiro pronto? Use as frases como estão. Veio só o tema? O roteiro nasce no passo 4.", "prova": "as 5 linhas no topo do ROTEIRO.md"},
        {"nome": "Ler o estilo", "faz": f"Leia as skills `direcao-de-arte` e `{skill}` e veja o exemplo do card {card} ({nome}). Anote só o look. Liste à parte tudo o que existe no mundo dele.", "prova": "look medido e lista do que é proibido"},
        {"nome": "Criar a pasta", "faz": criar + ".", "prova": f"pasta em {raiz}/ com PASSO-A-PASSO.md"},
        {"nome": "Escrever o roteiro", "faz": f"Pesquise 2 fontes por fato e escreva o ROTEIRO.md com uma linha numerada por {un} (`1. …`).{final}", "prova": "ROTEIRO.md aprovado pelo dono"},
        {"nome": "Inventar o mundo", "faz": f"Rode `python 00-Sistema/01-Bin/design_check.py novo <slug>{op}` e preencha, para cada {un}: metáfora, cenário próprio, 2 ou mais objetos novos, ação na palavra certa, luz e ponte para a próxima.", "prova": f"`design_check.py <slug>{op}` com ✓"},
        {"nome": "Desenhar a prancha", "faz": f"Um quadro parado por {un} numa folha só, previa/_PRANCHA.jpg. Sem ler o texto, cada quadro tem de contar a sua frase.", "prova": "autoconferência marcada e `Prancha conferida: sim`"},
        {"nome": "Produzir", "faz": "Monte as cenas do DESIGN.md com a técnica do card: " + (" → ".join(prod) if prod else f"siga a skill `{skill}`") + ".", "prova": "mosaico da prévia aprovado pelo dono"},
        {"nome": "Conferir", "faz": "Compare com o exemplo lado a lado: o look tem de parecer e o mundo não pode ter nada igual. Confira também os textos em PT-BR e a fonte de cada número.", "prova": f"`design_check.py <slug>{op} --final` com ✓"},
        {"nome": "Entregar", "faz": f"Final em −14 LUFS e `python 00-Sistema/01-Bin/enviar.py {'carrossel' if carrossel else 'reel'} <slug>`, só depois da prévia aprovada.", "prova": "post na fila do Hermes, esperando o ok do dono"},
    ]


def passos_txt(ps: list[dict]) -> str:
    return "PASSO A PASSO (nesta ordem, sem pular; cada passo só termina com a prova)\n" + "\n".join(
        f"{i}. {p['nome']}: {p['faz']} Prova: {p['prova']}." for i, p in enumerate(ps, 1))


def _hash(p: Path) -> str:
    return hashlib.sha1(p.read_bytes().replace(b"\r\n", b"\n")).hexdigest()


def _cenas(pasta: Path):
    for p in pasta.rglob("*"):
        if CENA.match(p.name) and not FORA & set(p.relative_to(pasta).parts) and p.is_file():
            yield p


def _card(card: str) -> dict:
    try:
        est = json.loads((ARQ.parent / "estilos.json").read_text(encoding="utf-8"))["estilos"]
        return next((e for e in est if e["id"].upper() == card), {})
    except (OSError, ValueError):
        return {}


def gravar(pasta: Path, card: str, ps: list[dict] | None = None) -> None:
    """Pasta nova: grava o passo a passo e a impressão digital das cenas da demo (o design_check recusa entregar a demo sem mudar)."""
    pasta, card = Path(pasta), str(card).upper()
    if ps is None:
        e = _card(card)
        ps = passos(card, e.get("nome", card), e.get("skill") or ("motion-3d-por-referencia" if card.startswith("3D-") else "direcao-de-arte"),
                    None, e.get("passos", []), pasta.parent.name == "05-Carrosseis")
    marcas = {p.relative_to(pasta).as_posix(): _hash(p) for p in _cenas(pasta)}
    (pasta / MARCA_DEMO).write_text(json.dumps({"card": card, "cenas": marcas}, ensure_ascii=False, indent=1), encoding="utf-8")
    (pasta / "PASSO-A-PASSO.md").write_text(
        f"# Passo a passo · card {card}\n\n{lei(card)}\n" + "\n".join(f"- [ ] **{i}. {p['nome']}**: {p['faz']}\n  - Prova: {p['prova']}" for i, p in enumerate(ps, 1)) + "\n", encoding="utf-8")


def card_da_pasta(pasta: Path, look: str = "") -> str:
    """Card do projeto: marca da pasta nova, PROJETO.json ou o campo `Estilo (look)` do DESIGN.md."""
    for arq, pega in ((MARCA_DEMO, lambda d: d.get("card")),
                      ("PROJETO.json", lambda d: d.get("card") or (d["estilo"].get("id") if isinstance(d.get("estilo"), dict) else None))):
        try:
            c = pega(json.loads((Path(pasta) / arq).read_text(encoding="utf-8")))
            if c:
                return str(c).upper()
        except (OSError, ValueError, AttributeError, KeyError):
            pass
    m = re.search(r"\batlas[: ]*(?:n[ºo°]?\s*)?(\d{1,2})\b", look, re.I)
    if m:
        return f"3D-{int(m.group(1)):02d}"
    ids = sorted(set(dados()["cards"]) | set(dados()["livres"]), key=len, reverse=True)
    return next((i for i in ids if re.search(rf"(?<![\w-]){re.escape(i)}(?![\w-])", look, re.I)), "")


def demo_intacta(pasta: Path) -> list[str]:
    """Arquivos de cena que continuam iguais aos da demo copiada (só acusa se NENHUMA cena mudou)."""
    pasta = Path(pasta)
    try:
        marcas = json.loads((pasta / MARCA_DEMO).read_text(encoding="utf-8"))["cenas"]
    except (OSError, ValueError, KeyError):
        return []
    iguais = [r for r, h in marcas.items() if (pasta / r).exists() and _hash(pasta / r) == h]
    return iguais if marcas and len(iguais) == len(marcas) else []


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if len(a) == 3 and a[0] == "novo":
        import pastas
        p = RAIZ / "04-Projetos" / pastas.nome_novo(a[1])
        if p.exists():
            sys.exit(f"✗ já existe: {p.name}")
        p.mkdir(parents=True)
        gravar(p, a[2])
        print(f"✅ 04-Projetos/{p.name}/ (leia o PASSO-A-PASSO.md)")
    elif len(a) == 3 and a[0] == "pasta":
        import design_check
        p = design_check._pasta(a[1], False)
        gravar(p, a[2])
        print(f"✅ {p.name}/PASSO-A-PASSO.md")
    elif len(a) == 1:
        c = a[0].upper()
        e = _card(c)
        print(lei(c))
        print(passos_txt(passos(c, e.get("nome", c), e.get("skill") or "motion-3d-por-referencia", None, e.get("passos", []))))
    else:
        sys.exit(__doc__)
