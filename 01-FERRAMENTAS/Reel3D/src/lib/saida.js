// Saída rápida do quadro para o render. A placa converte a tela 2D para NV12 (BT.709, faixa de vídeo, o formato do MP4) e a
// leitura volta sem travar o próximo quadro. Medido na GTX 750, 1080×1920: toDataURL (JPEG) ~75 ms por quadro, este caminho ~20.
export function criarSaida(tela) {
  const W = tela.width, H = tela.height; if (W % 4 || H % 2) return null;
  const c = new OffscreenCanvas(4, 4), gl = c.getContext('webgl2', { powerPreference: 'high-performance', antialias: false, depth: false }); if (!gl) return null;
  const sh = (tipo, s) => { const o = gl.createShader(tipo); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ vec2 v = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(v * 2.0 - 1.0, 0.0, 1.0); }'));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float; precision highp int; uniform sampler2D tx; uniform int H; out vec4 o;
    vec3 px(int x, int y){ return texelFetch(tx, ivec2(x, y), 0).rgb; }
    float Y(vec3 c){ return (16.0 + 219.0 * dot(c, vec3(0.2126, 0.7152, 0.0722))) / 255.0; }
    vec2 UV(int x, int y){ vec3 c = (px(x, y) + px(x + 1, y) + px(x, y + 1) + px(x + 1, y + 1)) * 0.25; float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); return (128.0 + 224.0 * vec2((c.b - l) / 1.8556, (c.r - l) / 1.5748)) / 255.0; }
    void main(){ ivec2 q = ivec2(gl_FragCoord.xy); int x = q.x * 4;
      if (q.y < H) o = vec4(Y(px(x, q.y)), Y(px(x + 1, q.y)), Y(px(x + 2, q.y)), Y(px(x + 3, q.y)));
      else { int y = (q.y - H) * 2; o = vec4(UV(x, y), UV(x + 2, y)); } }`));
  gl.linkProgram(p); gl.useProgram(p); gl.uniform1i(gl.getUniformLocation(p, 'H'), H); gl.bindVertexArray(gl.createVertexArray());
  const tex = (w, h) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); return t; };
  const w2 = W / 4, h2 = H * 3 / 2, N = W * H * 3 / 2, alvo = tex(w2, h2), fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, alvo, 0);
  const ent = tex(W, H); gl.viewport(0, 0, w2, h2); gl.disable(gl.BLEND);
  const livres = [];
  return async function nv12() {
    gl.bindTexture(gl.TEXTURE_2D, ent); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, tela); gl.drawArrays(gl.TRIANGLES, 0, 3);
    const b = livres.pop() || gl.createBuffer(); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.bufferData(gl.PIXEL_PACK_BUFFER, N, gl.STREAM_READ);
    gl.readPixels(0, 0, w2, h2, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
    for (;;) { const s = gl.clientWaitSync(f, 0, 0); if (s === gl.WAIT_FAILED) throw new Error('a placa perdeu o quadro'); if (s !== gl.TIMEOUT_EXPIRED) break; await new Promise(r => setTimeout(r, 1)); }
    gl.deleteSync(f); const d = new Uint8Array(N); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, d); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); livres.push(b); return d;
  };
}

// Desenha e comprime os quadros [a, b) em H.264 (Annex B, começa em quadro-chave) na própria placa. Devolve base64.
export function criarCodificador(W, H, desenhar, nv12) {
  const cfg = fps => ({ codec: 'avc1.640033', width: W, height: H, framerate: fps, hardwareAcceleration: 'prefer-hardware', bitrateMode: 'quantizer', latencyMode: 'quality', avc: { format: 'annexb' } });
  const codificar = async (a, b, fps, qp) => {
    const partes = []; let erro; const enc = new VideoEncoder({ output: c => { const d = new Uint8Array(c.byteLength); c.copyTo(d); partes.push(d); }, error: e => { erro = e; } }); enc.configure(cfg(fps));
    const manda = async (i, p) => { const f = new VideoFrame(await p, { format: 'NV12', codedWidth: W, codedHeight: H, timestamp: Math.round((i - a) * 1e6 / fps), colorSpace: { primaries: 'bt709', transfer: 'bt709', matrix: 'bt709', fullRange: false } }); enc.encode(f, { keyFrame: i === a, avc: { quantizer: qp } }); f.close(); };
    const fila = [];
    for (let i = a; i < b; i++) { desenhar(i / fps); fila.push([i, nv12()]); if (fila.length > 2) await manda(...fila.shift()); while (enc.encodeQueueSize > 4 && !erro) await new Promise(r => setTimeout(r, 1)); if (erro) throw erro; }
    for (const q of fila) await manda(...q);
    await enc.flush(); enc.close(); if (erro) throw erro;
    const url = await new Promise(r => { const l = new FileReader(); l.onload = () => r(l.result); l.readAsDataURL(new Blob(partes)); });
    return { n: partes.length, b64: url.slice(url.indexOf(',') + 1) };
  };
  codificar.serve = async () => { try { return !!window.VideoEncoder && (await VideoEncoder.isConfigSupported(cfg(30))).supported; } catch { return false; } };
  return codificar;
}
