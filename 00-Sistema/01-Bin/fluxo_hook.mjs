// Torna a skill fluxo-trabalho obrigatória (pedido do usuário, 29/11/2026). Ligado em .claude/settings.json.
//   inicio -> SessionStart: põe o texto inteiro da skill no contexto (abrir, retomar, limpar, compactar)
//   agente -> SubagentStart: mesma coisa para todo subagente
//   trava  -> PreToolUse: se a sessão (ou o agente) ainda não recebeu a skill, nega 1 vez e entrega o texto na negativa
// Marca por sessão em 00-Sistema/07-Cache/03-Fluxo/. Muda o texto da skill -> a marca deixa de valer. Erro no hook não trava o trabalho.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

try {
	const bin = dirname(fileURLToPath(import.meta.url));
	const raiz = join(bin, '..', '..');
	const texto = readFileSync(join(raiz, '.claude', 'skills', 'fluxo-trabalho', 'SKILL.md'), 'utf8').replace(/^---[\s\S]*?---\s*/, '');
	const versao = createHash('sha1').update(texto).digest('hex').slice(0, 10);
	const dir = join(bin, '..', '07-Cache', '03-Fluxo');
	mkdirSync(dir, { recursive: true });
	let e = {};
	try { e = JSON.parse(readFileSync(0, 'utf8')); } catch { /* sem entrada */ }
	const limpa = (s) => String(s || '').replace(/[^\w-]/g, '').slice(0, 60);
	const sessao = limpa(e.session_id) || 'semid';
	const marca = (agente) => join(dir, `${sessao}${agente ? '_' + limpa(agente) : ''}_${versao}`);
	const regras = `FLUXO-TRABALHO OBRIGATÓRIO (${versao}) — siga estas regras nesta sessão; não são opcionais:\n\n${texto}`;
	const modo = process.argv[2];

	if (modo === 'inicio') {
		for (const f of readdirSync(dir)) if (Date.now() - statSync(join(dir, f)).mtimeMs > 7 * 864e5) unlinkSync(join(dir, f));
		writeFileSync(marca(), '');
		process.stdout.write(regras);
	} else if (modo === 'agente') {
		writeFileSync(marca(e.agent_id), '');
		process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SubagentStart', additionalContext: regras } }));
	} else if (modo === 'trava') {
		const m = marca(e.agent_id);
		if (!existsSync(m)) {
			writeFileSync(m, '');
			process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny',
				permissionDecisionReason: `Ação segurada 1 vez: a skill fluxo-trabalho é obrigatória e ainda não tinha sido carregada aqui. Leia e repita a ação seguindo as regras.\n\n${regras}` } }));
		}
	}
} catch { /* nunca trava o trabalho por erro do próprio hook */ }
