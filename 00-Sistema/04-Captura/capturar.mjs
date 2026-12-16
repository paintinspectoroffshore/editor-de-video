/**
 * Captura telas reais de sites em alta resolução para usar nos vídeos.
 *
 *   node capturar.mjs <plano.json> <pasta-saida>
 *
 * plano.json: [{ "nome": "n8n", "url": "...", "largura": 1200, "altura": 900,
 *               "rolarAte": "texto ou seletor CSS (opcional)", "seletor": "elemento a recortar (opcional)",
 *               "esconder": ["seletores a ocultar"], "espera": 1500 }]
 */
import puppeteer from "puppeteer-core";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const CHROME = resolve(
  AQUI,
  "../../01-Ferramentas/27-Remotion/node_modules/.remotion/chrome-headless-shell/win64/chrome-headless-shell-win64/chrome-headless-shell.exe",
);

const [, , planoArq, saida] = process.argv;
if (!planoArq || !saida) {
  console.error("uso: node capturar.mjs <plano.json> <pasta-saida>");
  process.exit(1);
}
const plano = JSON.parse(readFileSync(planoArq, "utf-8"));
mkdirSync(saida, { recursive: true });

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars", "--lang=pt-BR"] });

for (const p of plano) {
  const page = await browser.newPage();
  try {
    await page.setViewport({ width: p.largura ?? 1200, height: p.altura ?? 900, deviceScaleFactor: 2 });
    await page.setExtraHTTPHeaders({ "Accept-Language": "pt-BR,pt;q=0.9" });
    await page.evaluateOnNewDocument(() => { Object.defineProperty(navigator, "language", { get: () => "pt-BR" }); Object.defineProperty(navigator, "languages", { get: () => ["pt-BR", "pt"] }); });
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: p.tema ?? "light" }]);
    await page.goto(p.url, { waitUntil: p.carrega ?? "networkidle2", timeout: 60000 });
    await new Promise((r) => setTimeout(r, p.espera ?? 1500));

    for (const sel of p.esconder ?? []) {
      await page.evaluate((s) => document.querySelectorAll(s).forEach((e) => (e.style.display = "none")), sel);
    }

    if (p.rolarAte) {
      await page.evaluate((alvo) => {
        let el = null;
        try { el = document.querySelector(alvo); } catch {}
        if (!el) {
          el = [...document.querySelectorAll("h1,h2,h3,h4,p,div,span,a")]
            .find((e) => e.childElementCount < 3 && e.textContent.trim().toLowerCase().startsWith(alvo.toLowerCase()));
        }
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 40);
      }, p.rolarAte);
      await new Promise((r) => setTimeout(r, 900));
    }

    if (p.texto) writeFileSync(join(saida, `${p.nome}.txt`), await page.evaluate(() => document.body.innerText));

    // "frase": prova que a citação existe na página, rola até ela e grava <nome>.json
    // com os retângulos em % do print (para o marca-texto animado) e o parágrafo inteiro.
    if (p.frase) {
      const achado = await page.evaluate((frase) => {
        const limpa = (s) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s/g, " ").toLowerCase();
        const alvo = limpa(frase);
        const visivel = (e) => e.getClientRects().length && !["SCRIPT", "STYLE", "NOSCRIPT"].includes(e.tagName);
        const el = [...document.body.querySelectorAll("*")]
          .filter((e) => visivel(e) && limpa(e.textContent).includes(alvo))
          .sort((a, b) => a.textContent.length - b.textContent.length)[0];
        if (!el) return null;
        const nos = [];
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let total = 0;
        while (w.nextNode()) { nos.push([w.currentNode, total]); total += w.currentNode.length; }
        const ini = limpa(el.textContent).indexOf(alvo);
        const ponto = (pos) => { const [n, base] = [...nos].reverse().find(([, b]) => b <= pos); return [n, pos - base]; };
        const r = document.createRange();
        r.setStart(...ponto(ini));
        r.setEnd(...ponto(ini + alvo.length - 1).map((v, i) => (i ? v + 1 : v)));
        // instantâneo: páginas com rolagem suave mediriam antes de chegar
        el.scrollIntoView({ block: "start", behavior: "instant" });
        window.scrollBy({ top: r.getBoundingClientRect().top - window.innerHeight * 0.42, behavior: "instant" });
        const rects = [...r.getClientRects()].map((c) => ({
          x: (100 * c.left) / innerWidth, y: (100 * c.top) / innerHeight,
          w: (100 * c.width) / innerWidth, h: (100 * c.height) / innerHeight,
        }));
        return { frase, paragrafo: el.textContent.trim().slice(0, 900), rects };
      }, p.frase);
      if (!achado) throw new Error(`frase não achada: ${p.frase}`);
      writeFileSync(join(saida, `${p.nome}.json`), JSON.stringify({ url: p.url, ...achado }, null, 1));
      await new Promise((r) => setTimeout(r, 400));
    }

    const arq = join(saida, `${p.nome}.png`);
    if (p.seletor) {
      const el = await page.$(p.seletor);
      if (!el) throw new Error(`seletor não achado: ${p.seletor}`);
      await el.screenshot({ path: arq });
    } else {
      await page.screenshot({ path: arq });
    }
    console.log("ok ", p.nome);
  } catch (e) {
    console.log("ERRO", p.nome, e.message);
  } finally {
    await page.close().catch(() => console.log("aviso: aba não fechou", p.nome));
  }
}
await browser.close();
