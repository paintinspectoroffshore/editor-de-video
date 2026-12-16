// Receitas 3D (src/isometrico/receitas3d.ts) -> JSON de peças + paleta MAT, para o Blender construir o .glb (00-Sistema/01-Bin/obj3d.py).
// uso: node receitas_json.mjs <entrada.json> <saida.json>   entrada = [{forma, args, receita}], saida = {MAT, itens: [{pecas, az, el, zoom}]}
import { buildSync } from "esbuild";
import fs from "fs";
import path from "path";
import url from "url";

const aqui = path.dirname(url.fileURLToPath(import.meta.url));
const tmp = path.join(aqui, ".cache-receitas.mjs");
buildSync({
	stdin: { contents: `export { RECEITAS } from "./src/isometrico/receitas3d"; export { MAT } from "./src/isometrico/Cena3D";`, resolveDir: aqui, loader: "ts" },
	bundle: true, platform: "node", format: "esm", outfile: tmp, packages: "external", logLevel: "error", jsx: "automatic",
});
const { RECEITAS, MAT } = await import(url.pathToFileURL(tmp).href + "?t=" + Date.now());
fs.unlinkSync(tmp);
const [ent, sai] = process.argv.slice(2);
const itens = JSON.parse(fs.readFileSync(ent, "utf8")).map((x) => {
	if (x.receita) return x.receita;
	const f = RECEITAS[x.forma];
	if (!f) return { erro: `receita ${x.forma} não existe` };
	return f(x.args ?? {});
});
fs.writeFileSync(sai, JSON.stringify({ MAT, itens }));
console.log(`receitas_json: ${itens.length} receitas`);
