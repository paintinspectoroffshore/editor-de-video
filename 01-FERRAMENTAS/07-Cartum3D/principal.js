import { Motor } from './motor.js';
const q = new URLSearchParams(location.search), W = +q.get('w') || 1080, H = Math.round(W * 16 / 9); await document.fonts.load('700 80px Poppins');
const mod = await import('/projeto/quadros.js'), M = new Motor(W, H), C = await mod.default(M), gl = M.r.getContext();
window.DUR = C.dur; window.TEMPOS = C.tempos; window.gpu = gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL);
window.foto = async (t, ql = .95) => { const c = C.quadro(t), b = await new Promise(r => c.toBlob(r, 'image/jpeg', ql)), a = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < a.length; i += 32768) s += String.fromCharCode(...a.subarray(i, i + 32768)); return btoa(s); };
window.pronto = true;
