"""Writes the smaller copies of the site's pictures that the pages offer through srcset.

    python scripts/gen-images.py

Run it after adding or replacing a picture in public/shots or public/cine. Originals are never
touched; each copy sits next to its original as <name>-<width>w.webp. The widths must match
SHOT_WIDTHS / FIGURE_WIDTHS in src/lib/images.js.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / 'public'
SHOT_WIDTHS = [480, 800]          # project screenshots, originals are 1280 x 800
FIGURE_WIDTHS = [180, 270, 360]   # full-length figures, originals are about 500-750 x 1400


def variants(folder, widths, quality):
    for src in sorted((ROOT / folder).glob('*.webp')):
        if src.stem.rsplit('-', 1)[-1].endswith('w') and src.stem.rsplit('-', 1)[-1][:-1].isdigit():
            continue  # a copy made by this script
        im = Image.open(src)
        im.load()
        for w in widths:
            if w >= im.width:
                continue
            h = round(im.height * w / im.width)
            out = src.with_name(f'{src.stem}-{w}w.webp')
            im.resize((w, h), Image.LANCZOS).save(out, 'WEBP', quality=quality, method=6)
            print(f'{out.relative_to(ROOT)}  {w}x{h}  {out.stat().st_size // 1024} kB')


variants('shots', SHOT_WIDTHS, 78)
variants('cine', FIGURE_WIDTHS, 82)
