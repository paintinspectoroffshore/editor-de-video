"""Grava um jogo WebGL (three.js) quadro a quadro, com relógio virtual: 30 fps lisos em qualquer GPU. Feito para o MUNDO.
Uso em script:  from gravar_jogo import Jogo;  j = Jogo(perfil, 1080, 1920); j.abre(); j.clipe("nome", pasta, segundos, acoes=[(t, "js")])
O relógio (performance.now, rAF, Date e o Worker da simulação) só anda quando gravamos. O save do usuário é uma CÓPIA."""
import base64, os, subprocess, time
from playwright.sync_api import sync_playwright

FF = os.environ.get("FFMPEG", "ffmpeg")
INI = r"""
(() => {
  const real = performance.now.bind(performance), rRAF = window.requestAnimationFrame.bind(window), rDate = Date.now;
  const V = window.__vt = { on:false, now:0, q:[], bc:new BroadcastChannel('vt'), id:1 };
  performance.now = () => V.on ? V.now : real();
  Date.now = () => V.on ? V.d0 + (V.now - V.n0) : rDate();
  window.requestAnimationFrame = f => { const id = V.id++; V.q.push([id, f]); if (!V.on) pump(); return id; };
  window.cancelAnimationFrame = id => { V.q = V.q.filter(x => x[0] !== id); };
  let armed = false;
  const run = t => { const l = V.q; V.q = []; for (const [, f] of l) { try { f(t); } catch (e) { console.error(e); } } };
  const pump = () => { if (armed) return; armed = true; rRAF(t => { armed = false; if (!V.on) { run(t); if (V.q.length) pump(); } }); };
  V.freeze = () => { V.d0 = rDate(); V.n0 = V.now = real(); V.on = true; V.bc.postMessage({ on:true }); };
  V.step = (ms, cap, q) => { V.now += ms; V.bc.postMessage({ ms }); run(V.now); if (window.__pos) window.__pos();
    return cap ? document.querySelector('#app canvas').toDataURL('image/jpeg', q || .93) : null; };
  const W = window.Worker;
  const PRE = `(()=>{const r=performance.now.bind(performance),si=self.setInterval.bind(self);let on=false,n=0;const L=[];
    performance.now=()=>on?n:r(); self.setInterval=(f,ms)=>{L.push(f);return si(()=>{if(!on)f();},ms);};
    new BroadcastChannel('vt').onmessage=e=>{if(e.data.on){n=r();on=true;}else if(on){n+=e.data.ms;for(const f of L)f();}};})();\n`;
  window.Worker = function (u, o) {
    try { const s = String(u); let t;
      if (s.startsWith('blob:')) { const x = new XMLHttpRequest(); x.open('GET', s, false); x.send(); t = x.responseText; }
      if (t) u = URL.createObjectURL(new Blob([PRE + t], { type:'text/javascript' }));
    } catch (e) { console.error('vt', e); }
    return new W(u, o); };
  window.Worker.prototype = W.prototype;
  try { localStorage.setItem('mundo:autoExpand','0'); localStorage.setItem('mundo:progressHud','0'); } catch {}
})();
"""


class Jogo:
    def __init__(s, perfil, w, h, url="http://127.0.0.1:8765/index.html?nomenu&q=2"):
        s.perfil, s.w, s.h, s.url = perfil, w, h, url

    def abre(s):
        s.pw = sync_playwright().start()
        s.ctx = s.pw.chromium.launch_persistent_context(s.perfil, viewport={"width": s.w, "height": s.h}, args=["--use-angle=d3d11", "--ignore-gpu-blocklist", "--enable-gpu-rasterization", "--mute-audio"])
        s.ctx.add_init_script(INI)
        s.pg = s.ctx.pages[0] if s.ctx.pages else s.ctx.new_page()
        s.pg.set_default_timeout(240000); s.erros = []
        s.pg.on("pageerror", lambda e: s.erros.append(str(e)))
        t = time.time(); s.pg.goto(s.url)
        s.pg.wait_for_function("(window.__ready&&window.__heroPower&&window.__avatar&&window.__avatarDbg)||window.__failed", timeout=240000)
        s.pg.wait_for_timeout(12000)  # texturas, flora e frota entram em tempo ocioso
        print(f"aberto em {time.time() - t:.0f}s", s.js("JSON.stringify({pop:__mundo.state.stats.population,b:Object.keys(__mundo.state.buildings).length,falha:window.__failed})"), flush=True)
        return s

    def js(s, c): return s.pg.evaluate(c)
    def congela(s): s.js("window.__vt.freeze()")

    def passo(s, n=1, fps=30):
        for _ in range(n): s.js(f"(()=>{{__vt.step({1000 / fps},false)}})()"); time.sleep(.015)

    def foto(s, arq, q=.9):
        d = s.js(f"__vt.step(33.333,true,{q})"); open(arq, "wb").write(base64.b64decode(d.split(",", 1)[1]))

    def clipe(s, arq, seg, acoes=(), fps=30, antes=0, tela=False):
        """acoes: [(t, js)] no tempo do clipe. `antes`: quadros de aquecimento. tela=True grava também a interface (mais lento)."""
        s.passo(antes); ac = sorted(acoes, key=lambda a: a[0]); t0 = time.time(); n = int(seg * fps)
        p = subprocess.Popen([FF, "-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-r", str(fps), "-i", "-", "-vf", "scale=out_range=tv,format=yuv420p", "-c:v", "libx264", "-crf", "17", "-preset", "fast", "-g", "15", "-movflags", "+faststart", arq], stdin=subprocess.PIPE)
        for k in range(n):
            while ac and ac[0][0] <= k / fps + 1e-6: s.js(f"(()=>{{{ac.pop(0)[1]}}})()")
            if tela: s.js(f"(()=>{{__vt.step({1000 / fps},false)}})()"); b = s.pg.screenshot(type="jpeg", quality=92)
            else: b = base64.b64decode(s.js(f"__vt.step({1000 / fps},true)").split(",", 1)[1])
            p.stdin.write(b); time.sleep(.012)
        p.stdin.close(); p.wait(); print(f"{os.path.basename(arq)} {seg}s em {time.time() - t0:.0f}s", s.erros[-2:], flush=True)

    def ensaio(s, js_lista, arq, quadros=14):
        """Ensaie ANTES de gravar: 1 foto por ângulo/ação numa folha só (segundos, em vez de 30 a 90 s por clipe)."""
        import io
        from PIL import Image
        ims = []
        for js in js_lista:
            s.js(f"(()=>{{{js}}})()"); s.passo(quadros)
            d = s.js("__vt.step(33.333,true,.85)"); im = Image.open(io.BytesIO(base64.b64decode(d.split(",", 1)[1]))); ims.append(im.resize((270, 270 * im.height // im.width)))
        f = Image.new("RGB", (270 * len(ims), max(i.height for i in ims)))
        for k, i in enumerate(ims): f.paste(i, (270 * k, 0))
        f.save(arq)

    def fecha(s): s.ctx.close(); s.pw.stop()
