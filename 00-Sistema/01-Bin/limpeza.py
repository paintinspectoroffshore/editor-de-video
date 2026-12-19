"""Faxina segura do projeto (regras em 02-Referencias/01-Docs/03-Processo-e-Operacao/ORGANIZACAO.md). Nunca apaga fonte, entrega nem ferramenta.

Uso:
  python -I 00-Sistema/01-Bin/limpeza.py           # relatório + faxina segura
  python -I 00-Sistema/01-Bin/limpeza.py --so-ver  # só relatório

Faz: duplicatas em 04-Projetos/ viram link do mesmo arquivo (0 perda), apaga __pycache__, pastas vazias,
cópia velha do celular, lotes temporários de referência. Avisa (não apaga): arquivo solto na raiz,
vídeo esquecido na PESQUISA (deveria ir para o CATALOGO), cache do YouTube de série encerrada, pastas _teste/_backup/tmp.
"""
import collections, ctypes, hashlib, json, os, shutil, sys, time
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
R = Path(__file__).resolve().parents[2]
SO_VER = "--so-ver" in sys.argv
RAIZ_OK = {"00-Sistema", "10-Teste-Venda", "05-Carrosseis", "CLAUDE.md", "01-Ferramentas", "PASSO-A-PASSO.md", "03-Pesquisa", "04-Projetos",
           "02-Referencias", "07-Video-Bruto", "06-Videos-Prontos", "skills-lock.json", ".claude", ".mcp.json", "YOUTUBE",
           "AGENTS.md", ".tmp-agente", ".git", ".gitignore", "instalar.ps1", "README.md", "08-Memoria-Claude",
           "INICIAR STUDIO.cmd", "X-GO STUDIO.lnk", "X-GO STUDIO (navegador).lnk"}
liberado, avisos = 0, []


def mb(n): return f"{n / 1e6:.1f} MB"


def varre(base: Path):
    """(Path, é_pasta, tamanho) de tudo sob base, com os.scandir (stat vem do próprio listar: ~10x mais rápido que rglob+stat no Windows)."""
    pilha = [str(base)]
    while pilha:
        try:
            with os.scandir(pilha.pop()) as it:
                for e in it:
                    try:
                        d = e.is_dir(follow_symlinks=False)
                        yield Path(e.path), d, (0 if d else e.stat().st_size)
                        if d:
                            pilha.append(e.path)
                    except OSError:
                        pass
        except OSError:
            pass


def tam(p: Path) -> int:
    return sum(t for _, d, t in varre(p) if not d) if p.is_dir() else p.stat().st_size


def lixeira(p: Path) -> bool:
    """manda para a Lixeira do Windows (dá para recuperar)"""
    class OP(ctypes.Structure):
        _fields_ = [("hwnd", ctypes.c_void_p), ("wFunc", ctypes.c_uint), ("pFrom", ctypes.c_wchar_p), ("pTo", ctypes.c_wchar_p),
                    ("fFlags", ctypes.c_ushort), ("fAny", ctypes.c_int), ("hMap", ctypes.c_void_p), ("title", ctypes.c_wchar_p)]
    op = OP(None, 3, str(p) + "\0\0", None, 0x40 | 0x10 | 0x4 | 0x400, 0, None, None)
    return ctypes.windll.shell32.SHFileOperationW(ctypes.byref(op)) == 0 and not p.exists()


# 1) duplicatas em PROJETOS (v1/v2/v3 do mesmo vídeo) -> hardlink
por_tam = collections.defaultdict(list)  # hash só quando o tamanho repete (rápido); arquivo travado é pulado
ARV = {b: list(varre(R / b)) for b in ("04-Projetos", "05-Carrosseis")}  # 1 varredura só, reaproveitada abaixo
for f, d, t in ARV["04-Projetos"]:
    if not d and t > 150_000:
        por_tam[t].append(f)


def md5(f: Path):
    h = hashlib.md5()
    try:
        with open(f, "rb") as a:
            for bloco in iter(lambda: a.read(1 << 20), b""):
                h.update(bloco)
    except OSError:
        return None
    return h.hexdigest()


grupos = collections.defaultdict(list)
for t, fs in por_tam.items():
    if len(fs) > 1:
        for f in fs:
            if (h := md5(f)):
                grupos[(t, h)].append(f)
for (t, _), fs in grupos.items():
    for d in fs[1:]:
        if os.stat(d).st_ino != os.stat(fs[0]).st_ino:
            if not SO_VER:
                tmp = d.with_name(d.name + ".tmp_link"); os.link(fs[0], tmp); os.replace(tmp, d)
            liberado += t

# 2) lixo regenerável
lixo = list(R.glob("00-Sistema/**/__pycache__")) + list((R / "00-Sistema/07-Cache/01-Celular").glob("*.mp4"))
lixo += [R / ".tmp-agente/lixo"]
lixo += [p for p in (R / "02-Referencias").glob("_lote*")] + [R / "02-Referencias/_downloads"]
rec = time.time() - 3600  # não mexe em projeto que está sendo produzido agora
proj = [d for d in (R / "04-Projetos").iterdir() if d.is_dir()]
for d in proj:
    if (d / "previa/_FINAL.jpg").exists() or (d / "previa/_MOSAICO.jpg").exists():
        if not (d / "render_bruto.mp4").exists():
            lixo += [x for x in (d / "previa").glob("cena*.jpg") if x.stat().st_mtime < rec]
            lixo += [x for x in (d / "previa/_props.json", d / "audio/_sync_anterior.json", d / "audio/_cenas") if x.exists() and x.stat().st_mtime < rec]
for p in lixo:
    if p.exists():
        liberado += tam(p)
        if not SO_VER:
            shutil.rmtree(p) if p.is_dir() else p.unlink()

# 2b) imagens não aproveitadas do padrão 01 (composicao Quadro já entregue): o que não está no roteiro.json vai para a Lixeira
for d in proj:
    try:
        rot = json.loads((d / "roteiro.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        continue
    if rot.get("composicao") != "Quadro" or not (d / "previa/_FINAL.jpg").exists():
        continue
    usa = {"quadro.jpg"}
    for i in rot.get("itens", []):
        if i.get("src"):
            # 06/12/2026 (bug do vídeo 89): recorte/foto .jpg já trazem a extensão no src ("muse_rio.jpg"); antes virava
            # "muse_rio.jpg.png" e a foto USADA ia para a Lixeira, quebrando o re-render.
            src = str(i["src"]); base = src.rsplit(".", 1)[0] if "." in src else src
            usa |= {src, base + ".png", base + "_s.png", base + ".jpg"}
    sobra = [f for f in (d / "assets/fotos").glob("*") if f.is_file() and f.name not in usa]
    sobra += [x for x in (d / "_orig", d / "assets/prints", d / "assets/clipes/leve") if x.exists()]  # leve = cópias 720p, o montar.py refaz
    for f in sobra:
        liberado += tam(f)
        if not SO_VER:
            lixeira(f)

# 3) avisos (decisão humana)
for p in R.iterdir():
    if p.name not in RAIZ_OK:
        avisos.append(f"solto na raiz: {p.name}")
for p in (R / "03-Pesquisa").rglob("*.mp4"):
    avisos.append(f"vídeo na PESQUISA (promova: catalogar.py nova auto ... viral): {p.relative_to(R)}")
for p, _d, _t in ARV["04-Projetos"] + ARV["05-Carrosseis"]:
    if _d and any(k in p.name.lower() for k in ("_teste", "_backup", "tmp", "render_bruto")):
        avisos.append(f"pasta temporária: {p.relative_to(R)}")
yt = R / "00-Sistema/07-Cache/11-Youtube"
for p in (yt.iterdir() if yt.exists() else []):
    avisos.append(f"cache YouTube {p.name} ({mb(tam(p))}): se a série acabou, `cortes.py limpar {p.name}`")
for p in sorted((R / "04-Projetos").iterdir()):
    if not (p / "roteiro.json").exists() and not (p / "ROTEIRO.md").exists():
        avisos.append(f"projeto sem roteiro (lixo?): {p.name}")

if not SO_VER:
    for d in sorted((R / "04-Projetos").rglob("*"), key=lambda x: -len(x.parts)):
        if d.is_dir() and not any(d.iterdir()):
            d.rmdir()

print(("Liberaria " if SO_VER else "Liberado ") + mb(liberado))
for a in avisos:
    print("⚠️ " + a)
print("Tamanhos:", " · ".join(f"{n} {mb(tam(R / n))}" for n in ("04-Projetos", "06-Videos-Prontos", "02-Referencias", "05-Carrosseis", "03-Pesquisa")))
