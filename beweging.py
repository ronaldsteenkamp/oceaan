"""Maakt de bewegingsbladen: per dier alle standen, bewegingen en gewoonten als schermafbeelding.

Gebruik: python beweging.py <sleutel of familie> [...] [--map naam] [--kort] [--tijd]
  python beweging.py crab shark     twee dieren
  python beweging.py Haaien         een hele familie (naam uit FAMILIES, hoofdletters maken niet uit)
  python beweging.py alles          alle dieren
De bladen komen in checks/beweging/<sleutel>-1.png, -2.png, ... (met --map in checks/<naam>/), de metingen in
<sleutel>.json: losse delen, sprongen tussen twee beelden, gebeurtenissen en fouten.
--kort laat de wateren weg; --tijd meet alleen de tekentijd per dier (een voor een, zodat de meting klopt).
De pagina wordt eerst uit src/ samengevoegd; de zelftest draait hier niet, dat doet build.py.
"""
import json
import os
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from html import unescape
from pathlib import Path

from PIL import Image

import build
import check

HERE = Path(__file__).parent


def families():
    src = (HERE / "src" / "00-animals.js").read_text(encoding="utf-8")
    block = src[src.index("const FAMILIES = ["):src.index("const ANIMALS = {")]
    return [(nl, re.findall(r'"(\w+)"', keys)) for nl, keys in re.findall(r'\["([^"]+)", "[^"]+", \[([^\]]+)\]\]', block)]


def chosen(args):
    fams, keys = families(), []
    every = [k for _, ks in fams for k in ks]
    for a in args:
        if a == "alles":
            keys += every
        elif a in every:
            keys.append(a)
        else:
            hit = [ks for nl, ks in fams if a.lower() in nl.lower()]
            if not hit:
                sys.exit(f"onbekend dier of onbekende familie: {a}")
            keys += [k for ks in hit for k in ks]
    return list(dict.fromkeys(keys))


def sheet(url, key, out, mode):
    target = f"{url}#bewegingsblad-{key}{mode}"
    pages = 6
    for _ in range(2):
        try:
            shot = out / f"_{key}.png"
            shot.unlink(missing_ok=True)
            args = ["--dump-dom", "--virtual-time-budget=500", target]
            if mode != "-tijd":
                args = [f"--window-size=1500,{1500 * pages}", f"--screenshot={shot}", *args]
            res = check.chrome(args, timeout=240)
        except Exception as e:  # headless Chrome hangt soms; nog een keer is genoeg
            err = str(e)
            continue
        m = re.search(r'<pre id="motiondata"[^>]*>(.*?)</pre>', res.stdout, re.S)
        if not m:
            err = "geen blad: " + res.stderr[-300:]
            continue
        data = json.loads(unescape(m.group(1)))
        (out / f"{key}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
        if mode != "-tijd" and shot.exists():
            for old in out.glob(f"{key}-[0-9].png"):
                old.unlink()
            with Image.open(shot) as im:
                im = im.convert("RGB")
                for i in range(min(im.height // 1500, data.get("pages", 1))):
                    part = im.crop((0, i * 1500, 1500, (i + 1) * 1500))
                    box = Image.eval(part.convert("L"), lambda v: 255 if v < 250 else 0).getbbox()
                    if box:
                        part.crop((0, 0, 1500, min(1500, box[3] + 6))).save(out / f"{key}-{i + 1}.png")
            shot.unlink()
        return key, data
    return key, {"errors": [err]}


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    folder = "beweging"
    if "--map" in sys.argv:
        folder = sys.argv[sys.argv.index("--map") + 1]
        args.remove(folder)
    mode = "-tijd" if "--tijd" in sys.argv else "-kort" if "--kort" in sys.argv else ""
    out = HERE / "checks" / folder
    out.mkdir(parents=True, exist_ok=True)
    build.assemble_page()
    url = build.SOURCE.resolve().as_uri()
    with ThreadPoolExecutor(1 if mode == "-tijd" else max(2, (os.cpu_count() or 4) - 4)) as pool:
        for key, d in pool.map(lambda k: sheet(url, k, out, mode), chosen(args)):
            line = f"{key}: "
            if mode == "-tijd":
                line += f"{d.get('ms', 0):.3f} ms"
            else:
                line += f"los {d.get('loose')} · sprong {d.get('jump')} (gewoon {d.get('median')}) · {[e[0] for e in d.get('events', [])]}"
            if d.get("notes"):
                line += f" · let op: {d['notes'][:3]}"
            if d.get("errors"):
                line += f" · FOUT: {d['errors'][:3]}"
            print(line, flush=True)


if __name__ == "__main__":
    main()
