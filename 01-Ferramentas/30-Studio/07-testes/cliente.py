"""Ajudante dos testes: chama a API do Studio como o navegador (UTF-8 + cabeçalho X-Studio)."""
import json
import sys
import urllib.request

BASE = "http://127.0.0.1:4340"


def api(rota, corpo=None):
    dado = None if corpo is None else json.dumps(corpo, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(BASE + "/api/" + rota, dado, {"Content-Type": "application/json", "X-Studio": "1"})
    try:
        return json.load(urllib.request.urlopen(req, timeout=120))
    except urllib.error.HTTPError as e:
        return json.load(e)


if __name__ == "__main__":  # python cliente.py <rota> ['{json}']
    print(json.dumps(api(sys.argv[1], json.loads(sys.argv[2]) if len(sys.argv) > 2 else None), ensure_ascii=False, indent=1)[:3000])
