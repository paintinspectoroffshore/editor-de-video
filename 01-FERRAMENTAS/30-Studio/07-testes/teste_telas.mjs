/**
 * Teste de telas do X-GO Studio: abre cada rota num Chrome sem janela, anota erros do console e salva o print.
 *
 *   node 01-Ferramentas/30-Studio/07-testes/teste_telas.mjs [http://127.0.0.1:4340]
 *
 * Saída: 09-prints/NN-tela.jpg + 09-prints/_RELATORIO.json (rota, erros, ok). Não clica em nada que gaste ou envie.
 */
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = resolve(AQUI, "../../..");
const require = createRequire(join(RAIZ, "00-Sistema/04-Captura/package.json"));
const puppeteer = require("puppeteer-core");
const CHROME = join(RAIZ, "01-Ferramentas/27-Remotion/node_modules/.remotion/chrome-headless-shell/win64/chrome-headless-shell-win64/chrome-headless-shell.exe");
const BASE = process.argv[2] || "http://127.0.0.1:4340";
const TEMA = process.env.TEMA || ""; // ex.: TEMA=noite SO=01,15 node teste_telas.mjs → 09-prints/temas/noite-NN.jpg
const SO = (process.env.SO || "").split(",").filter(Boolean);
const SAIDA = resolve(AQUI, TEMA ? "../09-prints/temas" : "../09-prints");
mkdirSync(SAIDA, { recursive: true });

const TELAS = [
  ["01-visao-geral", "#home"], ["02-studio-motion", "#studio/motion"], ["03-studio-3d", "#studio/motion", "3d"],
  ["04-studio-video", "#studio/video"], ["05-studio-imagem", "#studio/imagem"], ["06-studio-carrossel", "#studio/carrossel"],
  ["07-studio-edicao", "#studio/edicao"], ["08-reels", "#reels"], ["09-carrosseis", "#carrosseis"], ["10-projetos", "#projetos"],
  ["11-biblioteca", "#biblioteca"], ["12-skills", "#skills"], ["13-memoria", "#memoria"], ["14-conexoes", "#conexoes"],
  ["15-config", "#config"], ["16-chat", "#chat"], ["17-inbox", "#inbox"], ["18-agenda", "#agenda", "lento"],
  ["19-atlas", "#studio/atlas"], ["20-piloto", "#studio/piloto"],
  ["21-galeria-estilos", "#studio/motion", "estilos"], ["22-visao-sistema", "#home", "longo"], ["23-config-sistema", "#config", "longo"],
];
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars", "--lang=pt-BR", "--autoplay-policy=no-user-gesture-required"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
let erros = [];
page.on("console", (m) => { if (m.type() === "error") erros.push(m.text()); });
page.on("pageerror", (e) => erros.push("JS: " + e.message));
page.on("response", (r) => { if (r.status() >= 400 && !r.url().includes("/api/miniatura")) erros.push(`${r.status()} ${r.url()}`); });

const rel = [];
await page.goto(BASE + "/#home", { waitUntil: "networkidle2", timeout: 60000 });
for (const [nome0, rota, extra] of TELAS) {
  if (SO.length && !SO.some((n) => nome0.startsWith(n))) continue;
  const nome = TEMA ? TEMA + "-" + nome0 : nome0;
  erros = [];
  await page.evaluate((h) => { location.hash = h; }, rota);
  if (TEMA) await page.evaluate((t) => { XG.aplicarCfg({ ...XG.cfg, carta_tema: t }); }, TEMA);
  await espera(extra === "lento" || extra === "longo" ? 7000 : 2500);
  if (extra === "estilos") {
    await page.evaluate(() => { const b = [...document.querySelectorAll("button")].find((x) => x.textContent.trim().startsWith("Estilos")); b && b.click(); });
    await espera(3000);
  }
  if (extra === "3d") {
    await page.evaluate(() => {
      const b = [...document.querySelectorAll("button")].find((x) => x.textContent.trim().startsWith("3D"));
      b && b.click();
    });
    await espera(1500);
    await page.evaluate(() => { const g = document.querySelector(".grade-estilos"); g && g.scrollIntoView({ block: "start" }); window.scrollBy(0, -150); });
    await espera(2500);
  }
  const titulo = await page.evaluate(() => (document.querySelector("main h1, .conteudo h1, .gaveta-item.ativo b") || {}).textContent || document.title);
  await page.screenshot({ path: join(SAIDA, nome + ".jpg"), type: "jpeg", quality: 82, fullPage: extra === "longo" });
  const filtrados = erros.filter((e) => !/favicon/.test(e));
  rel.push({ tela: nome, rota, titulo: titulo.trim(), ok: filtrados.length === 0, erros: filtrados });
  console.log(`${filtrados.length ? "⚠️" : "✅"} ${nome.padEnd(20)} ${rota.padEnd(16)} ${filtrados.slice(0, 2).join(" | ")}`);
}
if (!TEMA) writeFileSync(join(SAIDA, "_RELATORIO.json"), JSON.stringify(rel, null, 1));
await browser.close();
const falhas = rel.filter((r) => !r.ok).length;
console.log(`\n${rel.length - falhas}/${rel.length} telas sem erro`);
process.exit(falhas ? 1 : 0);
