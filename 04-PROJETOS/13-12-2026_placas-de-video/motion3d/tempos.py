import json, pathlib
a = pathlib.Path(__file__).parent
r = json.loads((a.parent / 'roteiro.json').read_text(encoding='utf-8'))
w = json.loads((a.parent / 'audio/narracao.words.json').read_text(encoding='utf-8'))
ini, t = [], 0
for c in r['cenas']:
    ini.append(round(t, 3)); t += c['duracao']
(a / 'src/tempos.json').write_text(json.dumps({'ini': ini, 'total': round(t, 3), 'palavras': w}, ensure_ascii=False), encoding='utf-8')
print(ini, round(t, 2))
