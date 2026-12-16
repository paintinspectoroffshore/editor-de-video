"""distinctUI asset library: 1,500+ AI-made pictures (mostly transparent cut-outs, many South African)
at https://distinctui.com/library.html, with a stable link per picture and a JSON API with no key.

In a story, use a library id anywhere a cut-out name goes; it downloads once into assets/library/:
    b.add(lcut("vehicles/minibus-taxi-white", w=600), 540, 900, t=x.at("taxi"), enter="drop")

From the command line (scripts/assets.py wraps these):
    search("minibus taxi")            -> list of {id, name, folder, cutout, url, ...}
    download("vehicles/minibus-taxi-white")

PD_LIBRARY_URL changes the base (default https://distinctui.com), e.g. a local copy of the site.
"""
import json, os, urllib.parse, urllib.request

BASE = os.environ.get("PD_LIBRARY_URL", "https://distinctui.com").rstrip("/")
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, "..", "assets", "library")


def _get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "paper-doc-video"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def search(q, folder=None, cutout=True, limit=12, offset=0):
    """Every word of q must match. cutout=True keeps transparent cut-outs only; None returns all."""
    p = {"q": q, "limit": limit, "offset": offset}
    if folder: p["folder"] = folder
    if cutout is not None: p["cutout"] = "true" if cutout else "false"
    return json.loads(_get(f"{BASE}/api/assets?{urllib.parse.urlencode(p)}")).get("items", [])


def folders():
    return json.loads(_get(f"{BASE}/api/assets/folders"))


def download(asset_id):
    """Save <folder>/<name>.webp under assets/library/ and return its path."""
    out = os.path.join(CACHE, asset_id + ".webp")
    if not os.path.exists(out):
        os.makedirs(os.path.dirname(out), exist_ok=True)
        data = _get(f"{BASE}/library/files/{urllib.parse.quote(asset_id)}.webp")
        with open(out, "wb") as f: f.write(data)
    return out
