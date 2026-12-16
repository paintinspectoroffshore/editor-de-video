// JOÃO: gera as camadas de texto (PNG transparente do tamanho do vídeo) a partir do projeto.json.
// Uso: node joao_textos.mjs <projeto.json> <pasta_saida>
// Cada chave de "camadas" vira <chave>.png. No HTML/CSS use as fontes: S (sans 800), S6 (sans 600), R (serif itálica).
import puppeteer from "../04-Captura/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = resolve(AQUI, "../..");
const CHROME = resolve(RAIZ, "01-Ferramentas/27-Remotion/node_modules/.remotion/chrome-headless-shell/win64/chrome-headless-shell-win64/chrome-headless-shell.exe");
const [, , JSONP, OUT] = process.argv;
const cfg = JSON.parse(readFileSync(JSONP, "utf8"));
const W = cfg.w || 1920, H = cfg.h || 1080;
// fontes embutidas em base64 (setContent não carrega file://)
const F = (p) => { const f = resolve(RAIZ, p); return `data:font/${f.endsWith(".ttf") ? "ttf" : "woff2"};base64,${readFileSync(f).toString("base64")}`; };
const FONTES = cfg.fontes || {
  S: "01-Ferramentas/26-Refs-motion/claude-animation-skills/kit/fonts/inter-tight-latin-800-normal.woff2",
  S6: "01-Ferramentas/26-Refs-motion/claude-animation-skills/kit/fonts/inter-600-normal.woff2",
  R: "01-Ferramentas/26-Refs-motion/pdoom-video/app/public/fonts/src/CormorantGaramond-Italic[wght].ttf",
};
const css = Object.entries(FONTES).map(([n, p]) => `@font-face{font-family:${n};src:url("${F(p)}");font-weight:100 900}`).join("\n") + `
html,body{margin:0;width:${W}px;height:${H}px;background:transparent;overflow:hidden}
.a{position:absolute;color:#fff;white-space:nowrap}
.sh{text-shadow:0 2px 10px rgba(0,0,0,.35)}
${cfg.css || ""}`;

mkdirSync(OUT, { recursive: true });
const b = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
const p = await b.newPage();
await p.setViewport({ width: W, height: H });
for (const [nome, html] of Object.entries(cfg.camadas)) {
  await p.setContent(`<html><head><style>${css}</style></head><body>${html}</body></html>`, { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: resolve(OUT, nome + ".png"), omitBackground: true });
}
await b.close();
console.log("camadas:", Object.keys(cfg.camadas).join(", "));
