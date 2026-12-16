"""REFERÊNCIA: dissecar, medir e copiar um vídeo de referência rápido (skill `copiar-referencia`).
Método validado no JOÃO/back day (11/12/2026). Tudo em segundos, sem ver quadro a quadro.

Uso (python -I 00-Sistema/01-Bin/referencia.py ...):
  baixar <url> <NOME>              Reel/YouTube → 02-Referencias/02-Catalogo/_<NOME>/ref.mp4 + ficha (formato, fps, duração, áudio)
  mapa <NOME>                      cortes + BPM + 1 quadro no meio de cada plano numerado → _<NOME>/planos.jpg
                                   + mosaico 2 qps → mosaico.jpg + planos.json (inicio, fim, duração)
  quadro <NOME> <t> [x0 y0 x1 y1]  1 quadro no instante t (recorte opcional, tamanho real) → _<NOME>/q_<t>.jpg (medir texto/emoji)
  sobrepor <NOME> <t> <camada.png> camada em AZUL translúcido sobre o quadro t → _<NOME>/sobre_<t>.jpg (acertar posição/tamanho)
  conferir <nosso.mp4> <NOME>      duração, cortes (±1,5 quadro) e luz média nossa × ref, em segundos
  capas-js                         imprime o JS para listar todos os Reels + capas de um perfil no Chrome logado
Biblioteca completa (lenta, só para estilo novo): dissecar.py <ref.mp4> <pasta>.
"""
import json, re, subprocess, sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
CAT = RAIZ / "02-Referencias" / "04-Colecoes"   # coleções de referência baixadas (NN-Nome)
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass


def ff(*a):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)


def run(*a):
    return subprocess.run(list(map(str, a)), capture_output=True, text=True)


def dur(v):
    return float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v).stdout)


def pasta(nome):
    """Coleção NN-Nome em 02-Referencias/04-Colecoes (acha sem ligar para caixa; cria a próxima numeração)."""
    achada = next((d for d in sorted(CAT.glob("[0-9]*-*")) if d.name.split("-", 1)[1].lower() == nome.lower().lstrip("_")), None)
    if achada: return achada
    n = max([int(d.name.split("-", 1)[0]) for d in CAT.glob("[0-9]*-*") if d.name.split("-", 1)[0].isdigit()] + [0]) + 1
    return CAT / f"{n:02d}-{nome.title().lstrip(chr(95))}"


def cortes(v, limiar=0.12):
    o = run("ffmpeg", "-i", v, "-vf", f"select='gt(scene,{limiar})',showinfo", "-an", "-f", "null", "-").stderr
    out = []
    for t in (float(x) for x in re.findall(r"pts_time:([0-9.]+)", o)):
        if not out or t - out[-1] > 0.1:  # flash de vários quadros = 1 corte
            out.append(t)
    return out


def bpm(v):
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(v), "-vn", "-ac", "1", "-ar", "22050", "-f", "f32le", "-"], capture_output=True).stdout
    y = np.frombuffer(raw, np.float32); h = 256
    if len(y) < 22050:
        return None
    e = np.array([np.sum(y[i:i + 1024] ** 2) for i in range(0, len(y) - 1024, h)])
    f = np.maximum(np.diff(np.log(e + 1e-9)), 0)
    ac = np.correlate(f - f.mean(), f - f.mean(), "full")[len(f) - 1:]
    lo, hi = int(0.3 * 22050 / h), int(1.5 * 22050 / h)
    L = lo + int(np.argmax(ac[lo:hi]))
    return L * h / 22050


def luz(v):
    o = run("ffmpeg", "-i", v, "-vf", "fps=4,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-", "-an", "-f", "null", "-").stdout
    xs = [float(x) for x in re.findall(r"YAVG=([0-9.]+)", o)]
    return sum(xs) / max(len(xs), 1)


def cmd_baixar(url, nome):
    p = pasta(nome); p.mkdir(parents=True, exist_ok=True)
    ref = p / "ref.mp4"
    if not ref.exists():
        subprocess.run(["yt-dlp", "-q", "--no-warnings", "--write-info-json", "-o", str(p / "ref.%(ext)s"), "--remux-video", "mp4", url], check=True)
    info = {}
    j = p / "ref.info.json"
    if j.exists():
        d = json.loads(j.read_text(encoding="utf-8"))
        info = {k: d.get(k) for k in ("uploader", "description", "like_count", "comment_count", "track", "artist", "upload_date")}
        j.unlink()
    s = run("ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,r_frame_rate", "-of", "json", ref).stdout
    st = json.loads(s)["streams"]
    v = next(x for x in st if x["codec_type"] == "video")
    ficha = {"url": url, "w": v["width"], "h": v["height"], "fps": v["r_frame_rate"], "duracao": round(dur(ref), 3),
             "formato": "16:9" if v["width"] > v["height"] else "9:16", "audio": any(x["codec_type"] == "audio" for x in st), **info}
    (p / "ficha.json").write_text(json.dumps(ficha, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps(ficha, ensure_ascii=False, indent=1))
    print("próximo: referencia.py mapa", nome)


def cmd_mapa(nome):
    from PIL import Image, ImageDraw, ImageFont
    p = pasta(nome); ref = p / "ref.mp4"; D = dur(ref)
    from concurrent.futures import ThreadPoolExecutor
    ex = ThreadPoolExecutor(6)   # cortes, batida e mosaico juntos; depois 1 quadro por plano em paralelo
    f_cortes, f_bpm = ex.submit(cortes, ref), ex.submit(bpm, ref)
    f_mos = ex.submit(ff, "-i", ref, "-vf", "fps=2,scale=400:-1,tile=6x5", "-frames:v", "1", p / "mosaico.jpg")
    cs, b = f_cortes.result(), f_bpm.result()
    tempos = [0.0] + cs + [D]
    planos = [{"n": i + 1, "inicio": round(a, 3), "fim": round(z, 3), "dur": round(z - a, 3)} for i, (a, z) in enumerate(zip(tempos, tempos[1:]))]
    (p / "planos.json").write_text(json.dumps({"cortes": [round(t, 3) for t in tempos], "total": round(D, 3),
                                                "batida_s": b and round(b, 3), "planos": planos}, indent=1), encoding="utf-8")
    fnt = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 26); ims = []

    def quadro(pl):
        t = (pl["inicio"] + pl["fim"]) / 2
        img = p / f"_tmp{pl['n']}.bmp"; ff("-threads", "2", "-ss", f"{t:.3f}", "-i", ref, "-frames:v", "1", "-vf", "scale=480:-1", img)
        with Image.open(img) as a:
            im = a.convert("RGB")
        img.unlink(missing_ok=True)
        return im
    for pl, im in zip(planos, ex.map(quadro, planos)):
        d = ImageDraw.Draw(im)
        d.rectangle((0, 0, 230, 34), fill="black"); d.text((4, 2), f"{pl['n']}  {pl['inicio']:.2f}-{pl['fim']:.2f}", fill="yellow", font=fnt)
        ims.append(im)
    w, h = ims[0].size; n = 4
    S = Image.new("RGB", (w * n, h * ((len(ims) + n - 1) // n)))
    for k, im in enumerate(ims):
        S.paste(im, ((k % n) * w, (k // n) * h))
    S.save(p / "planos.jpg", quality=85)
    f_mos.result(); ex.shutdown()
    med = sum(x["dur"] for x in planos) / len(planos)
    print(f"{len(planos)} planos · média {med:.2f}s · total {D:.2f}s" + (f" · batida {b:.3f}s (~{60 / b:.0f} BPM)" if b else ""))
    print('"cortes":', json.dumps([round(t, 3) for t in tempos]))
    print("ver:", p / "planos.jpg")


def cmd_quadro(nome, t, box=None):
    p = pasta(nome); out = p / f"q_{t}.jpg"
    vf = ["-vf", f"crop={box[2] - box[0]}:{box[3] - box[1]}:{box[0]}:{box[1]}"] if box else []
    ff("-ss", t, "-i", p / "ref.mp4", "-frames:v", "1", *vf, out)
    print("ok", out)


def cmd_sobrepor(nome, t, camada):
    p = pasta(nome); out = p / f"sobre_{t}.jpg"
    W, H = map(int, run("ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height", "-of", "csv=p=0", camada).stdout.strip().strip(",").split(","))
    ff("-ss", t, "-i", p / "ref.mp4", "-i", camada, "-filter_complex",
       f"[0]scale={W}:{H}[b];[1]format=rgba,colorchannelmixer=rr=0:gg=0:bb=1:aa=0.6[c];[b][c]overlay,scale=960:-1", "-frames:v", "1", out)
    print("ok", out, "(azul = nosso; branco = referência; devem coincidir)")


def cmd_conferir(nosso, nome):
    p = pasta(nome); ref = p / "ref.mp4"
    pj = p / "planos.json"
    from concurrent.futures import ThreadPoolExecutor
    ex = ThreadPoolExecutor(4)   # as 4 medidas ao mesmo tempo
    f_alvo = None if pj.exists() else ex.submit(cortes, ref)
    f_nos, f_a, f_b = ex.submit(cortes, nosso, 0.08), ex.submit(luz, nosso), ex.submit(luz, ref)
    alvo = f_alvo.result() if f_alvo else json.loads(pj.read_text())["cortes"][1:-1]
    fps = 30; tol = 1.5 / fps
    nos = f_nos.result()
    ruins = [a for a in alvo if not any(abs(a - x) <= tol for x in nos)]
    a, b = f_a.result(), f_b.result(); ex.shutdown()
    print(f"duração {dur(nosso):.2f}s × ref {dur(ref):.2f}s")
    print(f"cortes no quadro {len(alvo) - len(ruins)}/{len(alvo)} " + ("✅" if not ruins else f"⚠️ faltam {ruins}"))
    print(f"luz {a:.0f} × ref {b:.0f} " + ("✅" if abs(a - b) <= 12 else "⚠️ ajuste a cor"))


CAPAS_JS = r"""// 1) na aba https://www.instagram.com/<perfil>/reels/ (Claude in Chrome LOGADO; sem login só vêm 12)
window.__t=new Map();(async()=>{window.scrollTo(0,0);let s=0,l=0;for(let i=0;i<150&&s<6;i++){document.querySelectorAll('a[href*="/reel/"]').forEach(a=>{const id=a.getAttribute('href').split('/reel/')[1].split('/')[0];const im=a.querySelector('img');if(im&&!window.__t.has(id))window.__t.set(id,[(a.innerText||'').split('\n')[0],im.src])});window.scrollBy(0,700);await new Promise(r=>setTimeout(r,900));if(window.__t.size==l)s++;else{s=0;l=window.__t.size}};window.__td=1})();'ok'
// 2) a cada ~40 s:  (window.__td||0)+' '+window.__t.size      (1 = terminou)
// 3) folha de capas numeradas DENTRO da página (1 print escolhe tudo):
window.__ids=[...window.__t.keys()];const o=document.createElement('div');o.id='__sheet';o.style.cssText='position:fixed;inset:0;z-index:999999;background:#000;overflow:auto;display:flex;flex-wrap:wrap;align-content:flex-start';window.__ids.forEach((id,i)=>{const c=document.createElement('div');c.style.cssText='position:relative;width:72px;height:128px';const im=document.createElement('img');im.src=window.__t.get(id)[1];im.style.cssText='width:72px;height:128px;object-fit:cover';const l=document.createElement('span');l.textContent=i;l.style.cssText='position:absolute;left:0;top:0;background:#ff0;color:#000;font:bold 12px sans-serif;padding:0 2px';c.append(im,l);o.append(c)});document.body.append(o);'n='+window.__ids.length
// 4) números escolhidos → ids:  [5,6,10].map(i=>window.__ids[i]).join(' ')      // depois: document.getElementById('__sheet').remove()"""


def main():
    a = sys.argv[1:]
    if not a or a[0] in ("-h", "--help"):
        print(__doc__); return
    c, r = a[0], a[1:]
    if c == "baixar":
        cmd_baixar(r[0], r[1])
    elif c == "mapa":
        cmd_mapa(r[0])
    elif c == "quadro":
        cmd_quadro(r[0], r[1], list(map(int, r[2:6])) if len(r) >= 6 else None)
    elif c == "sobrepor":
        cmd_sobrepor(r[0], r[1], r[2])
    elif c == "conferir":
        cmd_conferir(r[0], r[1])
    elif c == "capas-js":
        print(CAPAS_JS)
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
