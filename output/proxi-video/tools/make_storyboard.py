"""Contact sheet (storyboard) of the final Proxi promo built from the rendered frames."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..'))
BASE = os.path.abspath(os.path.join(ROOT, '..', '..'))
sys.path.insert(0, os.path.join(HERE, 'pydeps'))
from PIL import Image, ImageDraw, ImageFont

FRAMES = os.path.join(ROOT, 'build', 'frames')
OUT = os.path.join(BASE, 'video', 'proxi-promo-storyboard.jpg')
picks = [
    (1.60, '0:02  Intro'), (3.90, '0:04  Accroche'), (6.30, '0:06  Constat'), (8.60, '0:09  Constat'),
    (10.90, '0:11  Proxi simplifie'), (13.50, '0:14  Espace client'), (16.50, '0:17  Produits'), (18.50, '0:19  Panier'),
    (20.30, '0:20  Commande'), (22.60, '0:23  Suivi'), (26.40, '0:26  Ecosystème'), (28.60, '0:29  Commerçant'),
    (32.60, '0:33  Livreur'), (36.60, '0:37  Simple / Proche'), (39.80, '0:40  Une seule expérience'), (44.70, '0:45  Signature'),
]
TW, TH = 270, 480
cols, rows = 4, 4
pad, lab_h, header_h = 22, 40, 74
W = cols * TW + (cols + 1) * pad
H = header_h + rows * (TH + lab_h + pad) + pad
sheet = Image.new('RGB', (W, H), (7, 26, 19))
d = ImageDraw.Draw(sheet)
try:
    fh = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 34)
    fl = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 21)
except Exception:
    fh = fl = ImageFont.load_default()
d.text((pad, 20), 'PROXI — La livraison locale, autrement.  ·  45 s  ·  1080×1920  ·  30 fps', font=fh, fill=(247, 248, 245))
for i, (t, label) in enumerate(picks):
    fi = min(1349, int(round(t * 30)))
    im = Image.open(os.path.join(FRAMES, f'f_{fi:05d}.jpg')).convert('RGB').resize((TW, TH), Image.Resampling.LANCZOS)
    r, c = divmod(i, cols)
    x = pad + c * (TW + pad)
    y = header_h + r * (TH + lab_h + pad)
    sheet.paste(im, (x, y))
    d.rectangle([x, y, x + TW - 1, y + TH - 1], outline=(40, 80, 64), width=2)
    d.text((x + 4, y + TH + 9), label, font=fl, fill=(255, 178, 92))
sheet.save(OUT, quality=90, optimize=True)
print('storyboard', OUT, sheet.size)
