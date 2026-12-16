"""Cache de objetos 3D feitos no Blender (10/12/2026). Chamado sozinho pelo salvar() do isometrico.py e do quadro.py.
Cada receita (receitas3d.ts + args) vira um .glb com chanfro de verdade UMA vez: 00-Sistema/07-Cache/07-Obj3D/<hash>.glb.
Vídeos seguintes reaproveitam na hora (0 s). Faltou algum? Um processo do Blender faz todos de uma vez (~0,5–4 s cada).
Sem Blender instalado = segue com as peças antigas do three.js (nada quebra). Desligar num item: glb=False.
Manual: python 00-Sistema/01-Bin/obj3d.py todas   (pré-aquece o cache com as 52 receitas)"""
import glob, hashlib, json, os, shutil, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, "..", ".."))
REMOTION = os.path.join(RAIZ, "01-Ferramentas", "27-Remotion")
CACHE = os.path.join(RAIZ, "00-Sistema", "07-Cache", "07-Obj3D")
# feitos à mão no blender3d.py (mais detalhe que a tradução); só quando o item não passa args
MANUAL = {"caixa", "cadeado", "celular", "casa", "lampada", "engrenagem"}


def blender():
    b = shutil.which("blender")
    if b: return b
    ach = sorted(glob.glob(r"C:\Program Files\Blender Foundation\Blender*\blender.exe"))
    return ach[-1] if ach else None


def _versao():
    return hashlib.sha1(open(os.path.join(AQUI, "blender3d.py"), "rb").read()).hexdigest()[:8]


def preparar(proj, itens, campo_forma):
    """itens = dicts do roteiro (tipo iso/obj3d). Grava item['glb'] = '<hash>.glb' e copia para <proj>/assets/modelos3d/."""
    alvo = [b for b in itens if b.get("glb") is not False and not b.get("modelo") and not b.get("svg") and (b.get(campo_forma) or b.get("receita"))]
    if not alvo: return
    exe = blender()
    if not exe:
        print("  obj3d: Blender não instalado, ficam as peças do three.js (instale: winget install BlenderFoundation.Blender.LTS.4.5)"); return
    os.makedirs(CACHE, exist_ok=True); tmp = os.path.join(RAIZ, ".tmp-agente"); os.makedirs(tmp, exist_ok=True)
    ent, sai = os.path.join(tmp, "obj3d_ent.json"), os.path.join(tmp, "obj3d_sai.json")
    json.dump([dict(forma=b.get(campo_forma), args=b.get("args") or {}, receita=b.get("receita")) for b in alvo], open(ent, "w", encoding="utf8"))
    r = subprocess.run(["node", "receitas_json.mjs", ent, sai], cwd=REMOTION, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode: print("  obj3d: falhou ao ler receitas:", r.stderr[-400:]); return
    dado = json.load(open(sai, encoding="utf8")); ver = _versao(); job, nomes = [], []
    for b, rec in zip(alvo, dado["itens"]):
        if rec.get("erro"): print("  obj3d:", rec["erro"]); nomes.append(None); continue
        man = b.get(campo_forma) if (b.get(campo_forma) in MANUAL and not b.get("args") and not b.get("receita")) else None
        h = hashlib.sha1((ver + json.dumps({"manual": man} if man else rec, sort_keys=True)).encode()).hexdigest()[:14]
        arq = os.path.join(CACHE, h + ".glb"); nomes.append(h + ".glb")
        if not os.path.exists(arq) and all(j["saida"] != arq for j in job):
            job.append(dict(saida=arq, **({"manual": man} if man else {"receita": rec})))
    if job:
        jf = os.path.join(tmp, "obj3d_job.json"); json.dump(dict(MAT=dado["MAT"], itens=job), open(jf, "w", encoding="utf8"))
        r = subprocess.run([exe, "-b", "--factory-startup", "-P", os.path.join(AQUI, "blender3d.py"), "--", tmp, f"lote={jf}"],
                           capture_output=True, text=True, encoding="utf-8", errors="replace")
        tot = [l for l in r.stdout.splitlines() if "BLENDER3D total" in l]
        print(f"  obj3d: {len(job)} objeto(s) novo(s) no Blender " + (tot[0].split("total")[1].strip() if tot else "(falhou: " + (r.stdout + r.stderr)[-300:] + ")"))
        os.remove(jf)
    for f in (ent, sai): os.remove(f)
    dst = os.path.join(proj, "assets", "modelos3d"); os.makedirs(dst, exist_ok=True); n = 0
    for b, nm in zip(alvo, nomes):
        if nm and os.path.exists(os.path.join(CACHE, nm)):
            if not os.path.exists(os.path.join(dst, nm)): shutil.copy(os.path.join(CACHE, nm), dst)
            b["glb"] = nm; n += 1
    print(f"  obj3d: {n}/{len(alvo)} objeto(s) 3D com forma do Blender (cache {CACHE})")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if sys.argv[1:2] == ["todas"]:
        import re
        nomes = re.findall(r"^\t(\w+): \(", open(os.path.join(REMOTION, "src", "isometrico", "receitas3d.ts"), encoding="utf8").read(), re.M)
        tmpp = os.path.join(RAIZ, ".tmp-agente", "obj3d_todas"); itens = [dict(forma=n) for n in nomes]
        preparar(tmpp, itens, "forma"); shutil.rmtree(tmpp, ignore_errors=True)
        print(f"  {len(nomes)} receitas no cache")
    else:
        sys.exit(__doc__)
