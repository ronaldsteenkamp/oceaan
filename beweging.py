"""Maakt de bewegingsbladen: per dier, moment of zeldzaam ding alle standen en bewegingen als schermafbeelding.

Gebruik: python beweging.py <sleutel of groep> [...] [--map naam] [--kort] [--tijd] [--deel naam]
  python beweging.py crab shark     twee dieren
  python beweging.py Haaien         een hele familie (naam uit FAMILIES, hoofdletters maken niet uit)
  python beweging.py alles          alle dieren
  python beweging.py storm kraken   twee momenten of zeldzame dingen
  python beweging.py Weer           een hele groep uit LOG_SUBS (Weer, Legendes, Spoken, ...)
  python beweging.py momenten       alle 23 momenten; "zeldzaam" geeft de 12 zeldzame dingen
De bladen komen in checks/beweging/<sleutel>-1.png, -2.png, ... (met --map in checks/<naam>/), de metingen in
<sleutel>.json: losse delen, sprongen tussen twee beelden, gebeurtenissen en fouten.
--kort laat de wateren weg; --tijd meet alleen de tekentijd per dier (een voor een, zodat de meting klopt).
Een moment of zeldzaam ding heeft zeven delen, elk met een eigen blad (<sleutel>-<deel>-1.png, ...): verloop, telefoon,
tempo, detail, en elk water op de computer (wateren), de telefoon (staand) en de telefoon op zijn kant (liggend). --deel tempo maakt alleen dat deel (vaker te gebruiken); --rust vraagt om minder beweging.
De pagina wordt eerst uit src/ samengevoegd; de zelftest draait hier niet, dat doet build.py.
"""
import json
import os
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from html import unescape
from pathlib import Path

from PIL import Image, ImageDraw

import build
import check

HERE = Path(__file__).parent


def families():
    src = (HERE / "src" / "00-animals.js").read_text(encoding="utf-8")
    block = src[src.index("const FAMILIES = ["):src.index("const ANIMALS = {")]
    return [(nl, re.findall(r'"(\w+)"', keys)) for nl, keys in re.findall(r'\["([^"]+)", "[^"]+", \[([^\]]+)\]\]', block)]


def moments():
    """De groepen onder Momenten en Zeldzaam in LOG_SUBS (01-basis.js): [(titel, groep, sleutels), ...]."""
    src = (HERE / "src" / "01-basis.js").read_text(encoding="utf-8")
    block = src[src.index("const LOG_SUBS = {"):src.index("const LOG_ALL = {")]
    out = []
    for title in ("Momenten", "Zeldzaam"):
        part = block[block.index(f'"{title}": ['):]
        part = part[:part.index("\n    ],")]
        out += [(title, nl, re.findall(r'"(\w+)"', keys)) for nl, keys in re.findall(r'\["([^"]+)", "[^"]+", \[([^\]]+)\]\]', part)]
    return out


MOMENTS = [k for _, _, ks in moments() for k in ks]
PARTS = ["verloop", "telefoon", "tempo", "detail", "wateren", "staand", "liggend"]


def chosen(args):
    fams, keys = families(), []
    fams += [(nl, ks) for _, nl, ks in moments()]
    every = [k for _, ks in fams for k in ks]
    for a in args:
        if a == "alles":
            keys += [k for k in every if k not in MOMENTS]
        elif a.lower() in ("momenten", "zeldzaam"):
            keys += [k for title, _, ks in moments() if title.lower() == a.lower() for k in ks]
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
    name = key + (mode if key in MOMENTS else "")
    for _ in range(2):
        try:
            shot = out / f"_{name}.png"
            shot.unlink(missing_ok=True)
            args = ["--dump-dom", "--virtual-time-budget=500", target]
            if "--rust" in sys.argv:
                args.insert(0, "--force-prefers-reduced-motion")
            if mode != "-tijd":
                args = [f"--window-size=1500,{1500 * pages}", f"--screenshot={shot}", *args]
            res = check.chrome(args, timeout=420)
        except Exception as e:  # headless Chrome hangt soms; nog een keer is genoeg
            err = str(e)
            continue
        m = re.search(r'<pre id="motiondata"[^>]*>(.*?)</pre>', res.stdout, re.S)
        if not m:
            err = "geen blad: " + res.stderr[-300:]
            continue
        data = json.loads(unescape(m.group(1)))
        (out / f"{name}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
        if mode != "-tijd" and shot.exists():
            for old in out.glob(f"{name}-[0-9].png"):
                old.unlink()
            with Image.open(shot) as im:
                im = im.convert("RGB")
                for i in range(min(im.height // 1500, data.get("pages", 1))):
                    part = im.crop((0, i * 1500, 1500, (i + 1) * 1500))
                    if key in MOMENTS:  # onder de logboekplaatjes staat de donkere achtergrond van de pagina
                        ImageDraw.floodfill(part, (part.width - 1, 1499), (255, 255, 255))
                    box = Image.eval(part.convert("L"), lambda v: 255 if v < 250 else 0).getbbox()
                    if box:
                        part.crop((0, 0, 1500, min(1500, box[3] + 6))).save(out / f"{name}-{i + 1}.png")
            shot.unlink()
        return name, data
    return name, {"errors": [err]}


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    folder = "beweging"
    if "--map" in sys.argv:
        folder = sys.argv[sys.argv.index("--map") + 1]
        args.remove(folder)
    parts = [sys.argv[i + 1] for i, a in enumerate(sys.argv) if a == "--deel"]
    for p in parts:
        args.remove(p)
        if p not in PARTS:
            sys.exit(f"onbekend deel: {p} (kies uit {', '.join(PARTS)})")
    mode = "-tijd" if "--tijd" in sys.argv else "-kort" if "--kort" in sys.argv else ""
    out = HERE / "checks" / folder
    out.mkdir(parents=True, exist_ok=True)
    build.assemble_page()
    url = build.SOURCE.resolve().as_uri()
    with ThreadPoolExecutor(1 if mode == "-tijd" else max(2, (os.cpu_count() or 4) - 4)) as pool:
        jobs = [(k, m) for k in chosen(args) for m in ([mode] if mode == "-tijd" or k not in MOMENTS else ["-" + p for p in parts or PARTS])]
        for key, d in pool.map(lambda j: sheet(url, j[0], out, j[1]), jobs):
            line = f"{key}: "
            if isinstance(d.get("ms"), dict):  # een moment: met het moment, en dezelfde oceaan zonder
                line += " · ".join(f"{form} {a:.2f} ms (zonder {b:.2f})" for form, (a, b) in d["ms"].items())
            elif mode == "-tijd":
                line += f"{d.get('ms', 0):.3f} ms"
            elif "home" in d and key.split("-")[0] in MOMENTS:
                line += " · ".join(f"{n} {d[n]}" for n in ("duur", "sprongen", "gewoon", "flitsen", "licht") if n in d)
            else:
                line += f"los {d.get('loose')} · sprong {d.get('jump')} (gewoon {d.get('median')}) · {[e[0] for e in d.get('events', [])]}"
            if d.get("notes"):
                line += f" · let op: {d['notes'][:3]}"
            if d.get("errors"):
                line += f" · FOUT: {d['errors'][:3]}"
            print(line, flush=True)


if __name__ == "__main__":
    main()
