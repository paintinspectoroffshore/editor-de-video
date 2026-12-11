"""Servidor MCP "xgo-studio": liga o Claude Code ao X-GO Studio (stdio, JSON-RPC 2.0, sem dependências).

Registrado no .mcp.json da raiz do projeto. Ferramentas: estilos, ficha+prompt de um estilo, pedidos do painel,
atualizar pedido, criar pasta de projeto (custo zero), projetos com prévias, abrir o painel.
"""
from __future__ import annotations

import json
import subprocess
import sys
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "01-servidor"))
import nucleo as N  # noqa: E402

for _s in (sys.stdin, sys.stdout):
    try:
        _s.reconfigure(encoding="utf-8")
    except Exception:
        pass

VERSAO = "1.0.0"


def _abrir_painel(abrir: bool = True):
    url = f"http://127.0.0.1:{N.config()['porta']}/"
    try:
        urllib.request.urlopen(url + "api/config", timeout=2).read()
        no_ar = True
    except Exception:
        no_ar = False
    if not no_ar:
        args = [N.PY, str(N.STUDIO / "01-servidor" / "servidor.py")] + ([] if abrir else ["--sem-abrir"])
        subprocess.Popen(args, cwd=N.RAIZ, creationflags=0x00000008 | N.NO_WINDOW,  # DETACHED_PROCESS
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, stdin=subprocess.DEVNULL)
    elif abrir:
        import webbrowser
        webbrowser.open(url)
    return {"url": url, "ja_estava_no_ar": no_ar}


def _resumo_estilo(e):
    return {k: e.get(k) for k in ("id", "nome", "familia", "selo", "formato", "skill", "comando", "status", "bom_para")}


FERRAMENTAS = {
    "studio_estilos": {
        "descricao": "Lista os estilos do X-GO Studio que o dono pode escolher (produção do projeto, 99 Opuscar, atlas 3D, inspiração do catálogo, vídeos prontos). Use para achar o id do estilo pedido.",
        "params": {"grupo": ("string", "estilos | 3d | inspiracao | meus (vazio = todos)"), "busca": ("string", "texto para filtrar por nome/família")},
        "fn": lambda a: [_resumo_estilo(e) for e in N.estilos(a.get("grupo") or None, a.get("busca", ""))][: int(a.get("limite") or 60)],
    },
    "studio_estilo": {
        "descricao": "Ficha completa de um estilo: skill que manda, comando que cria a pasta, passos de produção e os modelos de prompt (com lacunas em colchetes).",
        "params": {"id": ("string", "id do estilo, ex.: 01, 103, C01, OP-42, 3D-08")}, "obrig": ["id"],
        "fn": lambda a: N.estilo(a["id"]) or {"erro": "estilo não encontrado"},
    },
    "studio_pedidos": {
        "descricao": "Pedidos que o dono mandou pelo painel do X-GO Studio. Os com status 'na fila' esperam uma sessão do Claude Code pegar: leia o prompt com studio_pedido e faça.",
        "params": {"status": ("string", "na fila | rodando | aguardando aprovação | concluído | erro (vazio = todos)")},
        "fn": lambda a: N.listar_pedidos(a.get("status") or None)[:30],
    },
    "studio_pedido": {
        "descricao": "Um pedido do painel com o prompt completo e o log.",
        "params": {"id": ("string", "id do pedido")}, "obrig": ["id"],
        "fn": lambda a: N.ler_pedido(a["id"]) or {"erro": "pedido não encontrado"},
    },
    "studio_pedido_atualizar": {
        "descricao": "Registra o andamento de um pedido do painel (aparece ao vivo para o dono). Use status 'rodando' ao pegar da fila, 'aguardando aprovação' ao parar para o dono aprovar roteiro/prévia, 'concluído' ou 'erro' no fim.",
        "params": {"id": ("string", "id do pedido"), "status": ("string", "novo status"), "pasta": ("string", "pasta do projeto (DD-MM-AAAA_slug)"), "resumo": ("string", "1 a 3 frases em PT-BR para o dono")},
        "obrig": ["id"],
        "fn": lambda a: {k: v for k, v in N.atualizar_pedido(a["id"], status=a.get("status"), pasta=a.get("pasta"), resumo=a.get("resumo")).items() if k != "prompt"},
    },
    "studio_criar_projeto": {
        "descricao": "Cria a pasta do projeto do vídeo/carrossel com o comando de custo zero do estilo (ex.: padrao01.py novo, isometrico.py novo, produzir.py carrossel-novo). Não gasta créditos.",
        "params": {"estilo": ("string", "id do estilo"), "slug": ("string", "nome curto do projeto, ex.: tempo-acelera")}, "obrig": ["estilo", "slug"],
        "fn": lambda a: N.criar_projeto(a["estilo"], a["slug"]),
    },
    "studio_projetos": {
        "descricao": "Projetos recentes (reels e carrosséis) com etapa (roteiro, voz, prévia, final) e links das prévias.",
        "params": {"tipo": ("string", "reels | carrosseis | todos"), "limite": ("integer", "quantos (padrão 15)")},
        "fn": lambda a: N.projetos(a.get("tipo") or "todos")[: int(a.get("limite") or 15)],
    },
    "studio_abrir_painel": {
        "descricao": "Garante o painel X-GO Studio no ar (127.0.0.1:4340) e abre no navegador.",
        "params": {"abrir": ("boolean", "abrir o navegador (padrão sim)")},
        "fn": lambda a: _abrir_painel(a.get("abrir", True)),
    },
}


def _schema(f):
    return {"type": "object", "properties": {k: {"type": t, "description": d} for k, (t, d) in f["params"].items()},
            "required": f.get("obrig", [])}


def tratar(msg):
    met, mid = msg.get("method"), msg.get("id")
    if met == "initialize":
        return {"protocolVersion": msg.get("params", {}).get("protocolVersion", "2024-11-05"),
                "capabilities": {"tools": {}}, "serverInfo": {"name": "xgo-studio", "version": VERSAO},
                "instructions": "Painel X-GO Studio do @well.free. Pedidos do painel chegam por studio_pedidos; registre o andamento com studio_pedido_atualizar."}
    if met == "tools/list":
        return {"tools": [{"name": n, "description": f["descricao"], "inputSchema": _schema(f)} for n, f in FERRAMENTAS.items()]}
    if met == "tools/call":
        p = msg.get("params", {})
        f = FERRAMENTAS.get(p.get("name"))
        if not f:
            raise ValueError(f"ferramenta desconhecida: {p.get('name')}")
        try:
            r = f["fn"](p.get("arguments") or {})
            return {"content": [{"type": "text", "text": json.dumps(r, ensure_ascii=False, indent=1)}]}
        except Exception as e:
            return {"content": [{"type": "text", "text": f"erro: {e}"}], "isError": True}
    if met == "ping":
        return {}
    if mid is None:
        return None  # notificação
    raise LookupError(met)


def main():
    for linha in sys.stdin:
        linha = linha.strip()
        if not linha:
            continue
        try:
            msg = json.loads(linha)
        except Exception:
            continue
        mid = msg.get("id")
        try:
            res = tratar(msg)
            if mid is None:
                continue
            out = {"jsonrpc": "2.0", "id": mid, "result": res}
        except LookupError as e:
            out = {"jsonrpc": "2.0", "id": mid, "error": {"code": -32601, "message": f"método não existe: {e}"}}
        except Exception as e:
            out = {"jsonrpc": "2.0", "id": mid, "error": {"code": -32000, "message": str(e)}}
        sys.stdout.write(json.dumps(out, ensure_ascii=False) + "\n")
        sys.stdout.flush()


if __name__ == "__main__":
    main()
