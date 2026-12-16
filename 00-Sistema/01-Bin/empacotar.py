"""Monta o X-GO Studio em UM arquivo .zip para instalar em outro PC.

  python 00-Sistema/01-Bin/empacotar.py                 -> 09-Pacote/XGO-STUDIO_DD-MM-AAAA.zip
  python 00-Sistema/01-Bin/empacotar.py --so-ver        só lista o que entraria (não grava)
  --com-opuscar      inclui os 99 guias Opuscar (CC BY-NC: só com licença comercial dos autores)
  --com-terceiros    inclui vídeos e quadros de Reels de outras pessoas (só para uso próprio)

Entra: painel, motores, skills, agentes, modelos de código e uma demo leve (540 px, sem som) de cada estilo.
Fica fora: chaves, projetos, vídeos, pesquisa, memória e voz do dono, memes, material de terceiros, caches.
Trava: se achar qualquer chave deste PC dentro de um arquivo, o pacote não é gravado.
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import subprocess
import sys
import zipfile
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from pathlib import Path
from urllib.parse import unquote

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
RAIZ = Path(__file__).resolve().parents[2]
SEG = RAIZ / "00-Sistema" / "08-Segredos"
CACHE = RAIZ / "00-Sistema" / "07-Cache" / "08-Pacote"
SAIDA = RAIZ / "09-Pacote"
OPUSCAR, TERCEIROS = "--com-opuscar" in sys.argv, "--com-terceiros" in sys.argv
DEMO_S = 20   # s: a demo mostra o estilo; o código é que reproduz

FORA = [r"^0[34567]-", r"^08-MEMORIA", r"^09-", r"^TESTE", r"^\.tmp-agente", r"^API\.txt$", r"^PASSO-A-PASSO\.md$", r"\.lnk$",
        r"^00-Sistema/08-Segredos/(?!LEIA\.txt|.*\.exemplo$)", r"^00-Sistema/07-Cache/", r"^00-Sistema/03-Assets/11-Voz/(amostras-well|teste|minha|estilos)/",
        r"^00-Sistema/03-Assets/05-Memes/", r"^00-Sistema/01-Bin/_teste", r"^\.claude/settings\.local\.json$", r"^\.claude/launch\.json$",
        r"^01-Ferramentas/(OpenMontage|refs-motion|VozLocal)/", r"^01-Ferramentas/30-Studio/(08-dados|09-prints|06-referencia-video)/",
        r"07-Joao-Backday", r"10-Github-Leva-4/.*/BP-01\.", r"^\.claude/skills/(joao|openmontage)/", r"(^|/)(node_modules|__pycache__|\.git|\.cache)/"]
if not OPUSCAR:
    FORA += [r"^02-Referencias/01-Docs/01-Estilo-e-Direcao/OPUSCAR\.md$", r"^\.claude/skills/opuscar/", r"^02-Referencias/03-Frames/15-Opuscar/"]
if not TERCEIROS:   # imagem e som de Reels de outras pessoas; o DNA escrito (texto) fica
    FORA += [r"^02-Referencias/02-Catalogo/[^/]+/\d+[^/]*_[^/]*/.*\.(jpe?g|png|webp|gif|mp4|mp3|wav)$", r"^02-Referencias/03-Frames/.*\.(jpe?g|png|webp|gif)$", r"^02-Referencias/02-Catalogo/00-Indices/_FOLHA.*\.jpe?g$", r"^02-Referencias/04-Colecoes/(01-DNA116|02-Essencia|03-Essencia).*\.(jpe?g|png|webp|gif|mp4|mp3)$"]
FORA = [re.compile(x, re.I) for x in FORA]
TEXTO = {".md", ".json", ".py", ".js", ".mjs", ".ts", ".tsx", ".txt", ".cmd", ".ps1", ".html", ".css", ".yml", ".yaml", ".toml", ".pyw", ".exemplo"}


def lista() -> list[str]:
    r = subprocess.run(["git", "-c", "core.quotepath=off", "ls-files", "-co", "--exclude-standard", "-z"], cwd=RAIZ, capture_output=True, check=True)
    return sorted({f for f in r.stdout.decode("utf-8").split("\0") if f and (RAIZ / f).is_file() and not any(x.search(f) for x in FORA)})


def modelos(arqs: list[str]) -> list[str]:
    """Código dos projetos que os manuais usam como modelo (montar.py, cena.js, DESIGN.md...). Sem mídia, áudio nem roteiro gravado."""
    citados = set()
    for f in arqs:
        if Path(f).suffix in (".md", ".json", ".py") and (RAIZ / f).stat().st_size < 2_000_000:
            citados |= set(re.findall(r"04-Projetos/(\d{2}-\d{2}-\d{4}_[\w-]+)", (RAIZ / f).read_text(encoding="utf-8", errors="ignore")))
    out = []
    for nome in sorted(citados):
        for p in (RAIZ / "04-Projetos" / nome).rglob("*"):
            if p.is_file() and p.suffix in (".py", ".js", ".mjs", ".ts", ".tsx", ".json", ".html", ".css", ".md") and p.stat().st_size < 300_000 \
                    and not {"node_modules", "audio", "previa"} & set(p.parts) and p.name not in ("legenda.txt", "LEGENDA.md"):
                out.append(p.relative_to(RAIZ).as_posix())
    return out


def demos() -> tuple[dict[str, Path], dict[str, str]]:
    """{caminho no zip: vídeo original} das galerias + {url antiga: url nova} dos que saem de 06-Videos-Prontos."""
    sys.path.insert(0, str(RAIZ / "01-Ferramentas" / "30-Studio" / "01-servidor"))
    import nucleo as N
    vids, troca = {}, {}
    for e in N.estilos("3d") + N.estilos("estilos"):
        if e["id"].startswith("OM-") or e["id"] == "BP-01" or e.get("selo") == "Opuscar" and not OPUSCAR or "joao" in (e["id"] + str(e.get("skill"))).lower():
            continue
        if not e.get("video"):
            continue
        _, _, raiz, rel = unquote(e["video"]).split("/", 3)
        src = N.caminho_midia(raiz, rel)
        if not src:
            continue
        if raiz in ("prontos", "carrosseis", "projetos"):
            novo = "_DEMOS/" + re.sub(r"[^\w.-]+", "-", rel.replace("_publicados/", ""))
            troca[f"{raiz}/{rel.replace('_publicados/', '')}"] = "catalogo/" + novo
            vids["02-Referencias/02-Catalogo/" + novo] = src
            if e["grupo"] == "estilos":
                _prova[e["id"]] = "catalogo/" + novo
        else:
            vids[src.relative_to(RAIZ).as_posix()] = src
    return vids, troca


_prova: dict[str, str] = {}


def leve(src: Path) -> Path:
    h = hashlib.sha1(f"{src}{src.stat().st_mtime}{DEMO_S}".encode()).hexdigest()[:16]
    out = CACHE / f"{h}.mp4"
    if not out.exists():
        tmp = out.with_suffix(".tmp.mp4")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-t", str(DEMO_S), "-an", "-vf", "scale='if(gt(iw,ih),960,540)':-2,fps=24", "-c:v", "libx264",
                        "-preset", "veryfast", "-crf", "29", "-pix_fmt", "yuv420p", "-threads", "2", "-movflags", "+faststart", str(tmp)], check=True, timeout=300)
        os.replace(tmp, out)
    return out


def segredos_reais() -> list[str]:
    """Valores das chaves deste PC (só em memória, nunca impressos)."""
    vals = set()
    for f in [*SEG.glob("*"), RAIZ / "API.txt"]:
        if f.is_file() and f.name != "LEIA.txt" and ".exemplo" not in f.name:
            for v in re.findall(r"[A-Za-z0-9_\-:.@/]{16,}", f.read_text(encoding="utf-8", errors="ignore")):
                if not re.match(r"https?:|[A-Z]:|~|/", v) and not v.lower().endswith((".json", ".key")) and re.search(r"\d", v) and v not in vozes():
                    vals.add(v)
    return list(vals)


def vozes() -> set[str]:
    """Ids das vozes do dono: não são chave, mas na cópia viram a voz pronta que toda conta ElevenLabs tem."""
    f = SEG / "vozes.json"
    return set(re.findall(r'"([A-Za-z0-9]{20})"', f.read_text(encoding="utf-8"))) | {"i8rv83UTKnzq0PzTrxjL"} if f.exists() else set()


VOZ_PRONTA = "iP95p4xoKVk53GoZ742B"


PADRAO_CHAVE = re.compile(r"(?<![A-Za-z0-9+/])(?:sk_[a-f0-9]{40,}|sk-ant-[\w-]{30,}|EAA[A-Za-z0-9]{60,}|-----BEGIN [A-Z ]*PRIVATE KEY-----\s+[A-Za-z0-9+/]{40}|gh[pousr]_[A-Za-z0-9]{36}|AIza[\w-]{35}|\d{8,10}:AA[\w-]{33})(?![A-Za-z0-9+/])")


def adaptar(f: str, t: str, troca: dict[str, str]) -> str:
    """Ajustes só da cópia: demos no lugar novo e manuais sem dependência do PC do dono."""
    if f == "01-Ferramentas/30-Studio/04-estilos/estilos.json":
        d = json.loads(t)
        d["estilos"] = [e for e in d["estilos"] if not e["id"].startswith("OM-") and "joao" not in (e["id"] + str(e.get("skill"))).lower()]
        for e in d["estilos"]:
            if e["id"] in _prova:
                e["video"] = _prova[e["id"]]
            elif e.get("video") in troca:
                e["video"] = troca[e["video"]]
        return json.dumps(d, ensure_ascii=False, indent=1)
    if f in ("CLAUDE.md", "AGENTS.md"):
        t = re.sub(r"(?m)^Regras gerais de `D:.*\n", "", t)
        aviso = ("> **Comece por `COMECE-AQUI.md`.** A marca deste PC (nome, perfil, loja, frase final) está em Configurações › Sua marca "
                 "(`01-Ferramentas/30-Studio/08-dados/config.json`, chaves `marca_*`) e vale no lugar de @well.free, Well Machado e X-GO Store citados abaixo. "
                 "Sem marca preenchida, pergunte antes do roteiro. Sem `segredos/hermes.json`, `enviar.py` usa a Agenda do Studio (Instagram direto).\n\n")
        i = t.index("\n", t.index("# ")) + 1
        return t[:i] + "\n" + aviso + t[i:].lstrip("\n")
    return t


CONFIG = {"publicador": "instagram", "modo_padrao": "normal"}


def main() -> None:
    arqs = lista()
    arqs = sorted(set(arqs) | set(modelos(arqs)))
    vids, troca = demos()
    arqs = [f for f in arqs if f not in vids]
    print(f"{len(arqs)} arquivos ({sum((RAIZ / f).stat().st_size for f in arqs) / 1e6:.0f} MB) + {len(vids)} demos")
    if "--so-ver" in sys.argv:
        print("\n".join(arqs))
        return
    CACHE.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(3) as ex:
        prontos = dict(zip(vids, ex.map(leve, vids.values())))
    reais, ids, achados = segredos_reais(), vozes(), []
    SAIDA.mkdir(exist_ok=True)
    zipf = SAIDA / f"XGO-STUDIO_{datetime.now():%d-%m-%Y}.zip"
    tmp = zipf.with_suffix(".tmp")
    base = "XGO-STUDIO/"
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for f in arqs:
            p, dado = RAIZ / f, None
            if p.suffix.lower() in TEXTO or p.stat().st_size < 400_000:
                dado = p.read_bytes()
                txt = dado.decode("utf-8", errors="ignore")
                if PADRAO_CHAVE.search(txt) or any(v in txt for v in reais):
                    achados.append(f)
                    continue
                novo = adaptar(f, txt, troca) if p.suffix in (".md", ".json") else txt
                if p.suffix.lower() in TEXTO:
                    for v in ids:
                        novo = novo.replace(v, VOZ_PRONTA)
                if novo != txt:
                    dado = novo.encode("utf-8")
            z.writestr(base + f, dado) if dado is not None else z.write(p, base + f, zipfile.ZIP_STORED)
        for f, p in prontos.items():
            z.write(p, base + f, zipfile.ZIP_STORED)
        z.writestr(base + "01-Ferramentas/30-Studio/08-dados/config.json", json.dumps(CONFIG, indent=2))
        for d in ("03-Pesquisa", "04-Projetos", "05-Carrosseis", "06-Videos-Prontos/_publicados", "07-Video-Bruto/_inbox"):
            z.writestr(f"{base}{d}/.gitkeep", "")
    if achados:
        tmp.unlink()
        sys.exit("✗ Pacote NÃO gravado: possível chave dentro de:\n  " + "\n  ".join(achados))
    os.replace(tmp, zipf)
    print(f"✓ {zipf} ({zipf.stat().st_size / 1e6:.0f} MB). Nenhuma chave encontrada.")


if __name__ == "__main__":
    main()
