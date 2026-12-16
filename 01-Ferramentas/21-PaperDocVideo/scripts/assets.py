"""Find and fetch cut-outs from the distinctUI asset library (https://distinctui.com/library.html).

    python3 scripts/assets.py search minibus taxi          # ids, sizes, cut-out or scene
    python3 scripts/assets.py search spaza --folder scenes-sa --all
    python3 scripts/assets.py get vehicles/minibus-taxi-white food-africa/kota
    python3 scripts/assets.py folders

Downloads go to assets/library/<folder>/<name>.webp. In a story just use the id as the name:
    lcut("vehicles/minibus-taxi-white", w=600)     # colour look
    cut("vehicles/minibus-taxi-white", w=600)      # halftone, classic and world styles
Missing ids download on first render, so a story works on a fresh clone.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from paperdoc import library

a = sys.argv[1:]
if not a: sys.exit(__doc__)
cmd, rest = a[0], a[1:]
if cmd == "search":
    folder = rest[rest.index("--folder") + 1] if "--folder" in rest else None
    words = [w for i, w in enumerate(rest) if not w.startswith("--") and (i == 0 or rest[i - 1] != "--folder")]
    for it in library.search(" ".join(words), folder=folder, cutout=None if "--all" in rest else True, limit=30):
        print(f"{it['id']:<45} {'cut-out' if it.get('cutout') else 'scene  '}  {it.get('description', '')}")
elif cmd == "get":
    for i in rest: print(library.download(i))
elif cmd == "folders":
    print(library.folders())
else:
    sys.exit(__doc__)
