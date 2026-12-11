// Assa os desenhos do estilo Pincel em PNGs transparentes (p5.brush).
//   node assar.mjs <pastaSaida> <nome1,nome2,...>
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const [saida, lista] = process.argv.slice(2);
if (!saida || !lista) {
	console.error('uso: node assar.mjs <pastaSaida> <nome1,nome2,...>');
	process.exit(1);
}
const nomes = [...new Set(lista.split(',').filter(Boolean))];
fs.mkdirSync(saida, {recursive: true});
const t0 = Date.now();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'assar-'));
const pubVazio = path.join(tmp, 'pub');
fs.mkdirSync(pubVazio);
const serveUrl = await bundle({entryPoint: path.join(AQUI, 'src/index.ts'), outDir: path.join(tmp, 'bundle'), publicDir: pubVazio, enableCaching: false});
const browser = await openBrowser('chrome', {chromiumOptions: {gl: process.env.MOTOR_GL || 'angle'}});
const fila = nomes.flatMap((nome) => [['cor', 0], ['linha', 0], ['linha', 1], ['linha', 2]].map(([camada, semente]) => ({nome, camada, semente})));
await Promise.all(Array.from({length: Number(process.env.ASSAR_CONC) || 4}, async () => {
	for (let inputProps = fila.shift(); inputProps; inputProps = fila.shift()) {
		const {nome, camada, semente} = inputProps;
		const composition = await selectComposition({serveUrl, id: 'PincelAssar', inputProps, puppeteerInstance: browser});
		const arq = path.join(saida, camada === 'cor' ? `${nome}_cor.png` : `${nome}_linha${semente}.png`);
		await renderStill({composition, serveUrl, inputProps, output: arq, puppeteerInstance: browser, imageFormat: 'png', timeoutInMilliseconds: 120000});
		if (camada === 'cor') process.stdout.write(` ${nome}`);
	}
}));
await browser.close({silent: true});
fs.rmSync(tmp, {recursive: true, force: true});
console.log(`\n  ${nomes.length} desenhos assados em ${((Date.now() - t0) / 1000).toFixed(1)}s`);
