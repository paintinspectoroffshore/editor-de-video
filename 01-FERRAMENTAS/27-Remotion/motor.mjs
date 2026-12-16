// Motor rápido: empacota o projeto UMA vez (cache por hash do src/) e reaproveita o mesmo navegador.
//   node motor.mjs previa <props.json> <Composicao> <pastaSaida> <f1,f2,...>
//   node motor.mjs render <props.json> <Composicao> <saida.mp4>
//   node motor.mjs aquecer                       (só empacota; usado por padrao01.py aquecer)
import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';

// fileURLToPath decodifica %20 (pastas com espaço, ex.: "1- Projetos") — o .pathname cru quebrava o scandir
const AQUI = path.dirname(fileURLToPath(import.meta.url));
const CACHE = path.join(AQUI, '.cache');

function hashSrc() {
	const h = createHash('sha1');
	const anda = (d) => {
		for (const n of fs.readdirSync(d).sort()) {
			const p = path.join(d, n);
			const st = fs.statSync(p);
			if (st.isDirectory()) anda(p);
			else h.update(p + st.size + st.mtimeMs);
		}
	};
	anda(path.join(AQUI, 'src'));
	h.update(fs.readFileSync(path.join(AQUI, 'package.json')));
	h.update(process.env.MOTOR_WEBPACK ? 'webpack' : 'rspack'); // trocar de empacotador refaz o bundle
	return h.digest('hex').slice(0, 12);
}

// espelho por link físico: 450 MB de clipes deixam de ser copiados a cada prévia (29/11)
function liga(de, para) {
	fs.mkdirSync(para, {recursive: true});
	for (const e of fs.readdirSync(de, {withFileTypes: true})) {
		const a = path.join(de, e.name), b = path.join(para, e.name);
		if (e.isDirectory()) liga(a, b);
		else try { fs.linkSync(a, b); } catch { fs.copyFileSync(a, b); }
	}
}

async function pacote() {
	const id = hashSrc();
	const dir = path.join(CACHE, `bundle-${id}`);
	if (!fs.existsSync(path.join(dir, 'index.html'))) {
		const t = Date.now();
		fs.rmSync(CACHE, {recursive: true, force: true});
		// 14/12/2026: empacotador rspack (Rust) + cache persistente. Todo vídeo cria um finos_N.ts e muda o hash, então todo vídeo
		// reempacotava: webpack sem cache 215 s -> webpack com cache 86 s -> rspack 14 s (frio) / 5,5 s (cache), mesma carga de CPU.
		// Quadros idênticos ao webpack (0 pixels diferentes em 4 quadros do vídeo paradoxo). MOTOR_WEBPACK=1 volta ao webpack.
		await bundle({entryPoint: path.join(AQUI, 'src/index.ts'), outDir: dir, publicDir: path.join(AQUI, 'public'), enableCaching: !process.env.MOTOR_SEM_CACHE, rspack: !process.env.MOTOR_WEBPACK});
		console.log(`  bundle novo (${((Date.now() - t) / 1000).toFixed(1)}s)`);
	} else {
		// espelha a pasta public (só a mídia do projeto atual) — sem reempacotar e sem acumular projetos antigos
		fs.rmSync(path.join(dir, 'public'), {recursive: true, force: true});
		liga(path.join(AQUI, 'public'), path.join(dir, 'public'));
		console.log('  bundle reaproveitado do cache');
	}
	return dir;
}

const [modo, propsArq, comp, saida, lista] = process.argv.slice(2);
// aquecer: só empacota (em segundo plano, logo depois da voz), para a prévia já achar o bundle pronto
if (modo === 'aquecer') { const t = Date.now(); await pacote(); console.log(`  aquecido em ${((Date.now() - t) / 1000).toFixed(1)}s`); process.exit(0); }
const inputProps = JSON.parse(fs.readFileSync(propsArq, 'utf8'));
const t0 = Date.now();
const ENV = {REMOTION_DECOD: process.env.MOTOR_DECOD || 'media'};
const serveUrl = await pacote();
// GL e núcleos ajustáveis por ambiente (benchmark: 02-Referencias/01-Docs/03-Processo-e-Operacao/AUTOMACAO.md §8)
const GL = process.env.MOTOR_GL || 'angle'; // GPU: ~23% mais rápido que o padrão (benchmark 11/11)
const browser = await openBrowser('chrome', {chromiumOptions: GL ? {gl: GL} : {}});
const composition = await selectComposition({serveUrl, id: comp, inputProps, puppeteerInstance: browser, envVariables: ENV});

if (modo === 'previa') {
	fs.mkdirSync(saida, {recursive: true});
	const quadros = lista.split(',').map(Number);
	// 4 por vez: com fundo em vídeo, todas juntas estouravam o tempo do extrator (29/11)
	const fila = quadros.map((frame, i) => ({frame, i}));
	await Promise.all([0, 1, 2, 3].map(async () => {
		for (let n; (n = fila.shift()); )
			await renderStill({composition, serveUrl, inputProps, frame: n.frame, puppeteerInstance: browser, envVariables: ENV, imageFormat: 'jpeg', jpegQuality: 85, timeoutInMilliseconds: 120000,
				output: path.join(saida, `cena${String(n.i + 1).padStart(2, '0')}.jpg`)});
	}));
	console.log(`  ${quadros.length} prévias em ${((Date.now() - t0) / 1000).toFixed(1)}s`);
} else {
	let ult = -1;
	await renderMedia({
		composition, serveUrl, inputProps, codec: 'h264', outputLocation: saida, puppeteerInstance: browser, envVariables: ENV,
		...(process.env.MOTOR_CACHE_MB ? {offthreadVideoCacheSizeInBytes: process.env.MOTOR_CACHE_MB * 1048576} : {}),
		timeoutInMilliseconds: 120000, crf: 18, pixelFormat: 'yuv420p', colorSpace: 'bt709', x264Preset: process.env.MOTOR_X264 || 'veryfast', imageFormat: 'jpeg', jpegQuality: 90, ...(process.env.MOTOR_HW ? {hardwareAcceleration: 'if-possible', crf: null, videoBitrate: '14M', x264Preset: null} : {}),
		concurrency: Number(process.env.MOTOR_CONC) || Math.max(1, Math.floor(os.cpus().length / 2)), // 29/11: 4 abas = 24 s, 7 abas = 46 s (120 quadros, 1 medição)
		frameRange: process.env.MOTOR_FRAMES ? process.env.MOTOR_FRAMES.split('-').map(Number) : null,
		chromiumOptions: GL ? {gl: GL} : {},
		onProgress: ({progress}) => {
			const p = Math.floor(progress * 10);
			if (p !== ult) { ult = p; process.stdout.write(`  ${p * 10}%`); }
		},
	});
	console.log(`\n  render em ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
await browser.close({silent: true});
