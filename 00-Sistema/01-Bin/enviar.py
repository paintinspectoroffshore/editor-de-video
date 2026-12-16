"""Entrega o post pronto ao Hermes (VPS). O Hermes avisa no app, espera o "ok" do dono, agenda e publica.

  enviar.py reel <slug> [--normal] [--story] [--capa-ms N] [--titulo "..."]   Reel (padrão: Reel de TESTE, sem story)
  enviar.py carrossel <slug> [--titulo "..."]                                 slides/*.jpg de 05-Carrosseis/<data_slug>/
  enviar.py status [--tudo]                                                   fila do Hermes (inclui pedidos de ajuste)
  enviar.py legenda <slug> [--tipo carrossel]                                 troca a legenda de um post ainda não publicado
  enviar.py respostas <slug> [--palavra X] [--link URL] [--tipo carrossel]     liga "comentou X → link no Direct" do post
  ... --ensaio     monta e confere o pacote, sem enviar

Regra do dono (04/12/2026): legenda SEM fontes nem créditos de foto (ficam em CREDITOS.md/ROTEIRO.md).
CTA "comenta X" na legenda → o post sai com resposta automática: resposta no comentário + link no Direct.
O link vem de link.txt da pasta, da loja X-GO ou do GitHub citado no projeto; sem link, avisa e pede ao dono.

Este script NUNCA publica. Os vídeos de story (até 59 s cada) vão sempre, para o dono poder pedir depois.
Config em 00-Sistema/08-Segredos/hermes.json: {"servidor": "usuario@host", "chave": "caminho da chave no cofre"}.
A chave é lida direto do cofre para a memória (ssh-agent) e nunca é copiada. O lado do Hermes fica no projeto dele.
"""
from __future__ import annotations

import sys as _sys, pathlib as _pl; _sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))  # funciona com python -I
import argparse
import hashlib
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
import time
import uuid
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import pastas

sys.stdout.reconfigure(encoding="utf-8")
RAIZ = Path(__file__).resolve().parents[2]
CONF = RAIZ / "00-Sistema" / "08-Segredos" / "hermes.json"
PRONTOS = RAIZ / "06-Videos-Prontos"
TMP = RAIZ / ".tmp-agente"
STORY_S = 59          # story da API aceita até 60 s
COMPRIME_MB = 100     # acima disso o Reel é recomprimido (a prévia leve vai sempre)
MAX_MB = 300          # limite do plugin do Hermes
REMOTO = "~/.hermes/instagram/media/fila"
JOB = "python3 -B ~/.hermes/scripts/instagram_fila_job.py --status"   # só lê a fila


def programa(nome: str) -> str:
    achado = shutil.which(nome)
    if not achado:
        base = Path(os.environ.get("LOCALAPPDATA", "")) / "Microsoft" / "WinGet" / "Packages"
        achado = next((str(p) for p in base.glob(f"Gyan.FFmpeg*/ffmpeg*/bin/{nome}.exe")), None)
    return achado or sys.exit(f"✗ Falta o {nome} (rode instalar.ps1).")


def bash() -> str:
    for p in (Path(os.environ.get("ProgramFiles", "C:/Program Files")) / "Git/bin/bash.exe",):
        if p.exists():
            return str(p)
    sys.exit("✗ Falta o Git for Windows (Git Bash).")


def remoto(comando: str, entrada: Path | None = None) -> str:
    """Roda um comando na VPS; `entrada` vai pelo stdin. Chave só na memória."""
    if not CONF.exists():
        sys.exit("✗ Falta 00-Sistema/08-Segredos/hermes.json (modelo: hermes.json.exemplo).")
    c = json.loads(CONF.read_text(encoding="utf-8"))
    chave = Path(c["chave"])
    if not chave.exists():
        sys.exit("✗ Chave SSH não encontrada no cofre indicado em hermes.json.")
    amb = {**os.environ, "XS_KEY": chave.as_posix(), "XS_HOST": c["servidor"], "XS_CMD": comando,
           "XS_IN": entrada.as_posix() if entrada else "/dev/null"}
    r = subprocess.run([bash(), "-c", "ssh-agent bash -c 'ssh-add -q - < \"$XS_KEY\" && exec ssh -o BatchMode=yes -o ConnectTimeout=20 "
                        "-o ServerAliveInterval=15 \"$XS_HOST\" \"$XS_CMD\" < \"$XS_IN\"'"],
                       env=amb, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=1800)
    if r.returncode:
        sys.exit("✗ Falha no servidor: " + (r.stderr.strip().splitlines() or ["sem detalhe"])[-1][:300])
    return r.stdout


def pasta_de(raiz: Path, slug: str) -> Path:
    achadas = pastas.achar(raiz, slug)
    if len(achadas) != 1:
        sys.exit(f"✗ '{slug}': {len(achadas)} pastas em {raiz.name}. Use o nome completo.")
    return Path(achadas[0])


def legenda_de(p: Path) -> str:
    arq = next((p / n for n in ("legenda.txt", "LEGENDA.md") if (p / n).exists()), None)
    if arq is None:
        sys.exit(f"✗ Falta legenda.txt ou LEGENDA.md em {p.name}.")
    txt = arq.read_text(encoding="utf-8-sig").strip()
    if re.search(r"^#{1,6} |```|\*\*", txt, re.M):
        sys.exit(f"✗ {arq.name} tem marcação de Markdown; deixe só o texto do post.")
    n = len(re.findall(r"(?<!\w)#\w+", txt))
    if n > 5 or not txt or len(txt) > 2200:
        sys.exit(f"✗ Legenda fora da regra: {n} hashtags (máx. 5), {len(txt)} caracteres (1 a 2200).")
    # regra do dono (01 e 04/12/2026): legenda curta, sem fontes e sem créditos de foto (ficam em CREDITOS.md/ROTEIRO.md)
    achado = CREDITO.search(txt)
    if achado or len(txt) > 600:
        sys.exit(f"✗ Legenda fora da regra: {len(txt)} caracteres (máx. 600), sem fontes nem créditos"
                 + (f" (achei: “{achado.group(0).strip()[:40]}”)." if achado else "."))
    return txt


# ── CTA "comenta X" → resposta automática no Hermes ─────────────────────────

CREDITO = re.compile(r"^\s*(fontes?|refer[êe]ncias?|fotos?|foto de|imagens?|v[íi]deos?|arte|cr[ée]ditos?)\b[^\n]{0,60}:"
                     r"|\bcc[ -]?by\b|\bcc0\b|wikimedia|dom[íi]nio p[úu]blico", re.I | re.M)
CTA = re.compile(r"\b(?:comenta|comente|digite|digita|escreve|escreva)\s+[\"“']?([^\s\"”'.,!?👇][^\n\"”'.,!?]{0,28}?)[\"”']?"
                 r"\s+(?:que\s+(?:eu\s+)?te\s+(?:envio|mando)|nos?\s+coment[áa]rios?|aqui\s+(?:que|e)\s+(?:eu\s+)?te)", re.I)
LOJA = "https://xgoos.com.br"
SEGUIR = "@well.free"
RESP_COMENTARIO = ("Te mandei no direct, {username}! 📩 Confere lá||Confere seu direct, {username}! 📩 O link já está lá"
                   "||Enviado no direct! 📩 Dá uma olhada")
RESP_DM = f"Oi {{username}}! Aqui está o link que você pediu 👇 E me segue em {SEGUIR} pra não perder os próximos 😉"


def _norm(s: str) -> str:
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFKD", s.lower()) if c.isalnum() and c.isascii())


def cta_de(legenda: str) -> str:
    """Palavra que o post pede para comentar ("Comenta GODOT que eu te envio…"); vazio = sem CTA."""
    m = CTA.search(legenda)
    palavra = m.group(1).strip() if m else ""
    return "" if _norm(palavra) in ("", "ai", "aqui", "embaixo", "abaixo") else palavra


def link_de(p: Path, palavra: str) -> tuple[str, str]:
    """(link, origem): link.txt da pasta → produto da loja X-GO → repositório do GitHub citado no projeto."""
    arq = p / "link.txt"
    if arq.exists():
        url = arq.read_text(encoding="utf-8-sig").strip().split()[0] if arq.read_text(encoding="utf-8-sig").strip() else ""
        if url.startswith("https://"):
            return url, "link.txt"
    chave = _norm(palavra)
    try:
        import urllib.request
        html = urllib.request.urlopen(urllib.request.Request(LOJA + "/", headers={"User-Agent": "Mozilla/5.0"}), timeout=15).read().decode("utf-8", "replace")
        for slug in sorted(set(re.findall(r"/loja/produtos/([a-z0-9-]+)/", html))):
            if chave and chave in _norm(slug):
                return f"{LOJA}/loja/produtos/{slug}/", "loja X-GO"
    except Exception:  # noqa: BLE001 - sem rede segue para o GitHub do projeto
        pass
    contagem: dict[str, int] = {}
    for f in [*p.glob("*.md"), *p.glob("*.json"), *p.glob("*.txt")]:
        for dono, repo in re.findall(r"https://github\.com/([\w.-]+)/([\w.-]+)", f.read_text(encoding="utf-8", errors="replace")):
            url = f"https://github.com/{dono}/{repo.removesuffix('.git')}"
            if chave and chave in _norm(dono + repo):
                contagem[url] = contagem.get(url, 0) + 1
    if contagem:
        return max(contagem, key=contagem.get), "GitHub citado no projeto"
    return "", ""


def resposta(palavra: str, link: str) -> dict:
    alternativas = sorted({palavra.lower(), palavra.lower().replace(" ", "")})
    return {"keyword": ", ".join(alternativas), "comment_reply": RESP_COMENTARIO, "dm_text": RESP_DM, "link": link}


# Roda na VPS com as funções do próprio plugin do Hermes (as mesmas que o app usa); não altera arquivo do Hermes.
PONTE = r'''
import importlib, importlib.util, json, os, sys
from pathlib import Path
_p = Path(os.environ.get("HERMES_HOME") or Path.home() / ".hermes") / "plugins" / "instagram-autopilot"
_s = importlib.util.spec_from_file_location("instagram_autopilot", _p / "__init__.py", submodule_search_locations=[str(_p)])
_m = importlib.util.module_from_spec(_s); sys.modules["instagram_autopilot"] = _m; _s.loader.exec_module(_m)
fila = importlib.import_module("instagram_autopilot.fila"); tools = importlib.import_module("instagram_autopilot.tools")
store = importlib.import_module("instagram_autopilot.store")

def main(a):
    rows = [r for r in fila._rows("slug=? AND tipo=?", a["slug"], a["tipo"]) if r["status"] != "descartado"]
    if not rows:
        return {"ok": False, "error": "post não está na fila do Hermes"}
    r = rows[-1]
    aberto = r["status"] in ("aguardando", "agendado", "ajustar")
    if a["acao"] == "legenda":
        if not aberto:
            return {"ok": False, "id": r["id"], "error": f"post {r['id']} já {r['status']}: a legenda só muda antes de publicar (troque no app do Instagram)"}
        fila.set_caption(r["id"], a["legenda"])
        return {"ok": True, "id": r["id"], "status": r["status"]}
    if aberto:
        out = json.loads(tools.handle_fila({"action": "replies", "id": r["id"], "replies": a["respostas"], "confirm": True}))
        return {**out, "id": r["id"], "status": r["status"], "como": "resposta programada (liga quando publicar)"}
    if r["status"] == "publicado" and r["media_id"]:
        e = a["respostas"][0]
        velhas = [x for x in store.load().get("rules") or [] if x.get("media_id") == r["media_id"]]
        base = {**e, "auto": True, "media_id": r["media_id"], "media_code": r["link"] or "", "title": r["titulo"] or r["slug"], "confirm": True}
        out = json.loads(tools.handle_rules({**base, "action": "update", "rule_id": velhas[0]["id"]} if velhas else {**base, "action": "add"}))
        return {**out, "id": r["id"], "status": r["status"], "como": "regra do post publicado (já valendo)"}
    return {"ok": False, "id": r["id"], "error": f"post {r['id']} está {r['status']}"}

print(json.dumps(main(json.loads(sys.argv[1] if len(sys.argv) > 1 else PAYLOAD)), ensure_ascii=False, default=str))
'''


def ponte(dados: dict) -> dict:
    TMP.mkdir(exist_ok=True)
    arq = TMP / f"ponte-{uuid.uuid4().hex[:8]}.py"
    arq.write_text(f"PAYLOAD = {json.dumps(dados, ensure_ascii=False)!r}\n" + PONTE, encoding="utf-8")   # repr: emoji sem surrogate
    try:
        return json.loads(remoto("PYTHONIOENCODING=utf-8 LC_ALL=C.UTF-8 python3 -B -", arq).strip().splitlines()[-1])
    finally:
        arq.unlink(missing_ok=True)


def armar(p: Path, tipo: str, legenda: str, palavra: str = "", link: str = "", ensaio: bool = False) -> None:
    """CTA de comentário → resposta pública + link no Direct. Sem link: avisa e pede ao dono."""
    palavra = palavra or cta_de(legenda)
    if not palavra:
        return
    origem = "informado"
    if not link:
        link, origem = link_de(p, palavra)
    if not link:
        print(f"⚠️  A legenda pede para comentar “{palavra}”, mas não achei o link (link.txt, loja X-GO ou GitHub do projeto).\n"
              f"   PERGUNTE AO DONO qual link mandar e rode: enviar.py respostas {pastas.slug_de(p.name)} --link https://…")
        return
    print(f"  resposta automática: comentou “{palavra}” → link no Direct ({link}, {origem})")
    if ensaio:
        return
    r = ponte({"acao": "respostas", "slug": pastas.slug_de(p.name), "tipo": tipo, "respostas": [resposta(palavra, link)]})
    if r.get("ok") and r.get("salvo", True) is not False:
        print(f"✓ Post {r['id']}: {r.get('como', 'resposta ligada')}.")
    else:
        print(f"⚠️  Não liguei a resposta automática do post {r.get('id', '?')}: {r.get('error') or r.get('nota') or r}")


def duracao(arq: Path) -> float:
    r = subprocess.run([programa("ffprobe"), "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(arq)],
                       capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def video_de(slug: str) -> Path:
    for pasta in (PRONTOS, PRONTOS / "_publicados"):
        achados = [f for f in sorted(pasta.glob("*.mp4")) if re.fullmatch(r"\d{2,}-\s*" + re.escape(slug) + r"\.mp4", f.name)]
        if achados:
            return achados[-1]
    sys.exit(f"✗ Não achei NN-{slug}.mp4 em VIDEOS PRONTOS. Rode a entrega primeiro.")


def partes_story(video: Path, seg: float, destino: Path) -> list[str]:
    n = math.ceil(seg / STORY_S)
    if n > 10:
        sys.exit("✗ Vídeo longo demais para story.")
    passo, nomes = seg / n, []
    for i in range(n):
        nome = f"story_{i + 1:02d}.mp4"
        subprocess.run([programa("ffmpeg"), "-v", "error", "-y", "-ss", f"{i * passo:.3f}", "-i", str(video), "-t", f"{passo:.3f}",
                        "-vf", "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2",
                        "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-maxrate", "5M", "-bufsize", "10M", "-r", "30",
                        "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-movflags", "+faststart",
                        str(destino / nome)], check=True)
        if duracao(destino / nome) > 60:
            sys.exit(f"✗ {nome} passou de 60 s.")
        nomes.append(nome)
    return nomes


def capa_auto(pasta: Path):
    """capa = quadro fechado do padrão 01 (roteiro.json capa_ms, gravado pelo quadro.py)"""
    try:
        r = json.loads((pasta / "roteiro.json").read_text(encoding="utf-8"))
        return r.get("capa_ms")
    except Exception:
        return None


def comprimir(video: Path, saida: Path, largura: int, crf: int, taxa: str, audio: str) -> None:
    subprocess.run([programa("ffmpeg"), "-v", "error", "-y", "-i", str(video), "-vf", f"scale={largura}:-2", "-c:v", "libx264",
                    "-preset", "medium" if largura > 600 else "veryfast", "-crf", str(crf), "-maxrate", taxa, "-bufsize", "16M", "-pix_fmt", "yuv420p", "-c:a", "aac",
                    "-b:a", audio, "-ar", "48000", "-movflags", "+faststart", str(saida)], check=True)


def enviar(item: dict, destino: Path, ensaio: bool) -> bool:
    nomes = item["midia"] + item["story"] + (["previa.mp4"] if item["tipo"] == "reel" else [])
    item["sha256"] = {}
    for n in nomes:
        if (destino / n).stat().st_size > MAX_MB * 1024 * 1024:
            sys.exit(f"✗ {n} passa de {MAX_MB} MB.")
        item["sha256"][n] = hashlib.sha256((destino / n).read_bytes()).hexdigest()
    (destino / "item.json").write_text(json.dumps(item, ensure_ascii=False, indent=1), encoding="utf-8")
    mb = sum((destino / n).stat().st_size for n in nomes) / 1e6
    print(f"  pacote: {', '.join(nomes)} ({mb:.0f} MB) · modo {item['modo']} · story junto: {'sim' if item['quer_story'] else 'não'}")
    if ensaio:
        print("✓ ensaio ok (nada enviado)")
        return True
    nome = f"{item['slug']}-{uuid.uuid4().hex[:8]}"
    tar = destino.parent / "pacote.tar"
    with tarfile.open(tar, "w") as t:
        for n in [*nomes, "item.json"]:
            t.add(destino / n, arcname=n)
    antes = max([x["id"] for x in json.loads(remoto(JOB + " --tudo").strip().splitlines()[-1])], default=0)
    print("  enviando…")
    remoto(f"set -e; umask 077; T={REMOTO}/.tmp-{nome}; mkdir -p $T; tar -x --no-same-owner -f - -C $T; mv $T {REMOTO}/{nome}", tar)
    for _ in range(9):      # a rotina do Hermes roda a cada 1 min
        time.sleep(15)
        fila = json.loads(remoto(JOB + " --tudo").strip().splitlines()[-1])
        f = next((x for x in reversed(fila) if x["titulo"] in (item["titulo"], item["slug"], nome)), None)
        if f is None or f["id"] <= antes or f["status"] == "recebendo":
            continue
        if f["status"] == "erro":
            sys.exit(f"✗ Hermes recusou o post {f['id']}: {f.get('erro')}")
        print(f"✓ Post {f['id']} na fila ({f['status']}). Sugestão: {f.get('horario_sugerido', '-')}. O aviso foi para o app.")
        return True
    print("✓ enviado, mas o Hermes ainda não cadastrou. Confira com: enviar.py status (e depois enviar.py respostas, se tiver CTA)")
    return False


def na_agenda(tipo: str, p: Path, slug: str, normal: bool, ensaio: bool) -> None:
    """PC sem Hermes: o post entra na Agenda do Studio como "aguardando"; o dono agenda e o Studio publica direto no Instagram."""
    sys.path.insert(0, str(RAIZ / "01-Ferramentas" / "30-Studio" / "01-servidor"))
    import agenda_ig
    alvo = video_de(slug) if tipo == "reel" else agenda_ig._paginas(p)[0]
    txt = legenda_de(p)
    if ensaio:
        print("✓ ensaio ok (nada enviado): iria para a Agenda do Studio")
        return
    try:
        r = agenda_ig.adicionar(alvo.relative_to(RAIZ).as_posix(), modo="normal" if normal else "", legenda=txt)
    except ValueError as e:
        sys.exit(f"✗ Agenda do Studio: {e}")
    print(f"✓ Post {r['item']['id']} na Agenda do Studio (aguardando o ok do dono). Abra Agenda › Instagram direto para marcar o horário.")


def main() -> None:
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("acao", choices=["reel", "carrossel", "status", "legenda", "respostas"])
    a.add_argument("slug", nargs="?")
    a.add_argument("--normal", action="store_true")
    a.add_argument("--story", action="store_true")
    a.add_argument("--capa-ms", type=int)
    a.add_argument("--titulo", default="")
    a.add_argument("--ensaio", action="store_true")
    a.add_argument("--tudo", action="store_true")
    a.add_argument("--tipo", choices=["reel", "carrossel"], default="reel", help="legenda/respostas: tipo do post")
    a.add_argument("--palavra", default="", help="respostas: palavra do comentário (padrão: a do CTA da legenda)")
    a.add_argument("--link", default="", help="respostas: link do Direct (padrão: link.txt, loja ou GitHub do projeto)")
    o = a.parse_args()
    if o.acao == "status":
        fila = json.loads(remoto(JOB + (" --tudo" if o.tudo else "")).strip().splitlines()[-1])
        for f in fila:
            extra = " · ".join(f"{k}: {f[k]}" for k in ("modo", "horario_sugerido", "publica_em", "story", "pedido", "erro", "link") if f.get(k))
            print(f"{f['id']:>4} {f['status']:11} {f['titulo'][:40]:40} {extra}")
        print(f"{len(fila)} na fila")
        return
    if not o.slug:
        sys.exit("✗ Diga o slug.")
    if o.acao in ("legenda", "respostas"):
        p = pasta_de(RAIZ / ("05-Carrosseis" if o.tipo == "carrossel" else "04-Projetos"), o.slug)
        txt = legenda_de(p)
        if o.acao == "legenda":
            r = ponte({"acao": "legenda", "slug": pastas.slug_de(p.name), "tipo": o.tipo, "legenda": txt})
            print(f"✓ Legenda do post {r['id']} trocada." if r.get("ok") else f"✗ {r.get('error')}")
        if o.link and not o.link.startswith("https://"):
            sys.exit("✗ O link precisa começar com https://.")
        armar(p, o.tipo, txt, o.palavra, o.link, o.ensaio)
        return
    p = pasta_de(RAIZ / ("04-Projetos" if o.acao == "reel" else "05-Carrosseis"), o.slug)
    __import__("design_check").exigir(p, final=True, carrossel=o.acao == "carrossel")   # skill direcao-de-arte: nada vai ao Hermes sem DESIGN.md conferido
    slug = pastas.slug_de(p.name)
    if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,60}", slug):
        sys.exit("✗ slug com caractere não aceito.")
    if not CONF.exists():
        return na_agenda(o.acao, p, slug, o.normal, o.ensaio)
    item = {"tipo": o.acao, "slug": slug, "titulo": o.titulo or slug, "legenda": legenda_de(p), "modo": "normal", "story": [],
            "quer_story": False, "capa_ms": None, "duracao": 0}
    TMP.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=TMP, prefix="enviar-") as t:
        destino = Path(t) / "pacote"
        destino.mkdir()
        if o.acao == "reel":
            video = video_de(slug)
            seg = duracao(video)
            if not 3 <= seg <= 900:
                sys.exit(f"✗ Reel com {seg:.0f}s (aceito: 3 a 900).")
            if video.stat().st_size > COMPRIME_MB * 1e6:
                comprimir(video, destino / "reel.mp4", 1080, 18, "12M", "192k")
            else:
                shutil.copy2(video, destino / "reel.mp4")
            from concurrent.futures import ThreadPoolExecutor   # prévia + stories em paralelo (70 s -> ~35 s, 05/12/2026)
            with ThreadPoolExecutor(2) as ex:
                fp = ex.submit(comprimir, video, destino / "previa.mp4", 540, 30, "600k", "96k")   # o que o dono abre no celular
                print(f"  {video.name}: {seg:.0f}s, preparando story…")
                fs = ex.submit(partes_story, video, seg, destino)
                fp.result(); item["story"] = fs.result()
            item |= {"midia": ["reel.mp4"], "duracao": round(seg, 1), "modo": "normal" if o.normal else "teste",
                     "capa_ms": o.capa_ms if o.capa_ms is not None else capa_auto(p), "quer_story": o.story}
        else:
            # carrossel animado (produzir.py carrossel-animado): paginas/*.mp4 viram itens de vídeo do carrossel
            imgs = sorted((p / "paginas").glob("pagina*.mp4")) or sorted((p / "slides").glob("*.jpg"))
            if not 2 <= len(imgs) <= 10:
                sys.exit(f"✗ {len(imgs)} slides: use de 2 a 10.")
            item["midia"] = []
            for i, im in enumerate(imgs, 1):
                item["midia"].append(f"slide_{i:02d}{im.suffix}")
                if im.suffix == ".mp4":
                    if duracao(im) > 60:
                        sys.exit(f"✗ {im.name} passou de 60 s.")
                    comprimir(im, destino / item["midia"][-1], 1080, 18, "12M", "192k")
                else:
                    shutil.copy2(im, destino / item["midia"][-1])
        if enviar(item, destino, o.ensaio):
            armar(p, o.acao, item["legenda"], ensaio=o.ensaio)


if __name__ == "__main__":
    main()
