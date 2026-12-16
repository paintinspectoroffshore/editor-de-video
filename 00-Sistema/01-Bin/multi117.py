"""VÁRIOS ESTILOS EM UM VÍDEO SÓ (estilo 117). Skill: multi-estilos. Motor: 01-Ferramentas/24-Reel3D (src/looks/).

  multi117.py novo <slug> --atos palco:4,oficina:3,planta:5 [--acento "#FF6B3D"]
        cria a pasta e, já com o ROTEIRO.md escrito, cena.js + 1 arquivo por ato (look:quantas falas)
  multi117.py voz     <slug>             narração (gasta crédito, 1 vez)
  multi117.py previa  <slug> 1 5 9 ...   quadros nesses instantes -> previa/_MOSAICO.jpg
  multi117.py prancha <slug> [tempos]    1 quadro grande por fala -> previa/_PRANCHA.jpg
  multi117.py final   <slug>             render + som -> 06-Videos-Prontos/NN-slug.mp4
Looks: palco (Opuscar 67 dark keynote) · oficina (46 teardown 3D) · planta (44 blueprint).
"""
import argparse, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import design_check, pastas, produzir as p, reel3d as r  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8")
MODELOS = r.MOTOR / "modelos/multi117"
LOOKS = sorted(f.stem for f in MODELOS.glob("*.js"))


def ler_atos(s):
    at = []
    for x in s.split(","):
        look, _, n = x.strip().partition(":")
        if look not in LOOKS or not n.isdigit() or int(n) < 1:
            sys.exit(f"✗ ato '{x}': use look:falas, com look em {', '.join(LOOKS)}.")
        at.append((look, int(n)))
    if sum(l == "oficina" for l, _ in at) > 1:
        sys.exit("✗ só um ato 3D (oficina) por vídeo.")
    return at


def gerar(d, atos, acento):
    if (d / "cena.js").exists():
        sys.exit(f"✗ {d.name}/cena.js já existe; não sobrescrevo.")
    de, imp, lista = 0, [], []
    for n, (look, q) in enumerate(atos, 1):
        cta = look == "planta" and n == len(atos) and q > 1
        t = (MODELOS / f"{look}.js").read_text(encoding="utf-8")
        bloco = ("  const cta = (g, t) => {   // última fala: folha nova na mesa + botão, assinatura e @\n    const i = i0 + QUADROS, e = outBack(seg(t, INI[i] + 0.1, 0.5), 1.05);\n"
                 "    if (e > 0) { g.save(); g.translate(0, (1 - e) * -900); L.papelao(g, 60, 190, 960, 830); E(g, 'FIG. FINAL', 104, 282, 66, seg(t, INI[i] + 0.35, 0.3), { p: 700 }); g.restore(); }\n"
                 "    L.assina(g, t, i, { botao: 'Clique no link da bio', link: 'link' });\n  };\n") if cta else ""
        for a, b in {"__N__": n, "__DE__": de + 1, "__ATE__": de + q, "__Q__": q, "__CTA__": int(cta), "__BLOCO_CTA__": bloco, "__USA_CTA__": ", cta" if cta else ""}.items():
            t = t.replace(a, str(b))
        (d / f"cena_ato{n}.js").write_text(t, encoding="utf-8", newline="\n")
        imp.append(f"import ato{n} from './cena_ato{n}.js';"); lista.append(f"  {{ look: '{look}', falas: {q}, cena: ato{n} }},   // falas {de + 1} a {de + q}")
        de += q
    (d / "cena.js").write_text("// Vários estilos em um vídeo só (estilo 117, skill multi-estilos)\nimport { montarAtos } from './looks/atos.js';\n" + "\n".join(imp)
                               + f"\n\nexport default A => montarAtos(A, {{ acento: '{acento}', imagens: [], atos: [   // imagens: nomes dos arquivos de assets/img\n" + "\n".join(lista) + "\n] });\n", encoding="utf-8", newline="\n")
    print(f"✓ cena.js + {len(atos)} atos ({de} falas) em {d.name}")


def novo(slug, atos, acento):
    if not pastas.achar(r.RAIZ / "04-Projetos", slug):
        p.novo(slug)
    d = p.achar_projeto(slug)
    falas = len(design_check.falas_do_roteiro(d))
    if not falas:
        return print(f"pasta: {d}\n1) escreva o ROTEIRO.md (1 linha por fala)  2) rode este mesmo comando de novo para criar as cenas")
    if sum(q for _, q in atos) != falas:
        sys.exit(f"✗ os atos somam {sum(q for _, q in atos)} falas e o ROTEIRO.md tem {falas}.")
    gerar(d, atos, acento)
    if not (d / "DESIGN.md").exists():
        design_check.novo(slug)


def prancha(slug, tempos):
    d = p.achar_projeto(slug); design_check.exigir(d); ini = r.preparar(d)
    fim = ini[1:] + [json.loads((r.MOTOR / "src/tempos.json").read_text(encoding="utf-8"))["total"]]
    folha(d / "previa/_PRANCHA.jpg", tempos or [str(round(a + (b - a) * 0.72, 2)) for a, b in zip(ini, fim)])


def folha(saida, ts):
    r.render("at", *ts, "--q=final", "--w=720")
    arqs = sorted((r.MOTOR / "out/teste").glob("t*.jpg")); lista = r.MOTOR / "out/lista.txt"
    if len(arqs) != len(ts):
        sys.exit(f"✗ saíram {len(arqs)} de {len(ts)} quadros; veja o erro acima.")
    lista.write_text("".join(f"file '{a.as_posix()}'\nduration 1\n" for a in arqs), encoding="utf-8")
    r.folha(["-f", "concat", "-safe", "0", "-i", str(lista)], saida, f"scale=480:-1:flags=lanczos,pad=iw+12:ih+12:6:6:0x0b0c0f,tile=4x{-(-len(arqs) // 4)}")


if __name__ == "__main__":
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("acao", choices=["novo", "voz", "previa", "prancha", "final"]); a.add_argument("slug"); a.add_argument("tempos", nargs="*")
    a.add_argument("--atos", default=""); a.add_argument("--acento", default="#FF6B3D")
    o = a.parse_args(); p.achar_ffmpeg()
    if o.acao == "novo":
        if not re.fullmatch(r"#[0-9A-Fa-f]{6}", o.acento): sys.exit("✗ acento em #RRGGBB.")
        novo(o.slug, ler_atos(o.atos or sys.exit("✗ diga --atos, ex.: palco:4,oficina:3,planta:5")), o.acento)
    elif o.acao == "voz": r.voz(o.slug)
    elif o.acao == "final": r.final(o.slug)
    else: {"previa": r.previa, "prancha": prancha}[o.acao](o.slug, o.tempos)
