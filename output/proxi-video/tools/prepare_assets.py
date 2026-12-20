"""Prepare final screenshot assets: privacy sanitisation of the driver dashboard,
copy fonts & logo into the video build folder. Never touches app files."""
import os, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..'))
BASE = os.path.abspath(os.path.join(ROOT, '..', '..'))
sys.path.insert(0, os.path.join(HERE, 'pydeps'))
from PIL import Image, ImageFilter

SHOTS = os.path.join(ROOT, 'screenshots')
TMP = os.path.join(ROOT, 'tmp')
ASSETS = os.path.join(ROOT, 'build', 'assets')
os.makedirs(os.path.join(ASSETS, 'screens'), exist_ok=True)
os.makedirs(os.path.join(ASSETS, 'fonts'), exist_ok=True)

# --- 1. Sanitize driver dashboard: blur customer names & addresses in "Activité récente" ---
raw = Image.open(os.path.join(TMP, 'driver-dashboard-raw.png')).convert('RGB')
W, H = raw.size
assert (W, H) == (1080, 2340), raw.size
sanitized = raw.copy()
# Rectangles measured on the 1080x2340 capture (only the customer name + address lines)
for box in [(160, 2038, 570, 2126), (160, 2222, 520, 2310)]:
    region = sanitized.crop(box)
    # strong pixelate + blur so no character can be recovered
    small = region.resize((max(4, region.width // 22), max(2, region.height // 22)), Image.Resampling.BILINEAR)
    pixel = small.resize(region.size, Image.Resampling.NEAREST).filter(ImageFilter.GaussianBlur(13))
    sanitized.paste(pixel, box)
sanitized.save(os.path.join(SHOTS, 'driver-dashboard.png'), optimize=True)
# Do not keep raw captures containing demo personal data in deliverables
for f in ['driver-dashboard-raw.png', 'driver-detail-raw.png']:
    p = os.path.join(TMP, f)
    if os.path.exists(p):
        os.remove(p)

# --- 2. Copy sanitized screenshots to build/assets/screens ---
for f in sorted(os.listdir(SHOTS)):
    if f.endswith('.png') and f not in ('driver-dashboard.png',):
        shutil.copy2(os.path.join(SHOTS, f), os.path.join(ASSETS, 'screens', f))
shutil.copy2(os.path.join(SHOTS, 'driver-dashboard.png'), os.path.join(ASSETS, 'screens', 'driver-dashboard.png'))

# --- 3. Copy fonts & official logo ---
for f in ['sora-latin.woff2', 'manrope-latin.woff2']:
    shutil.copy2(os.path.join(BASE, 'presentation', 'assets', 'fonts', f), os.path.join(ASSETS, 'fonts', f))
logo_src = os.path.join(BASE, 'Frontend', 'assets', 'images', 'logo-proxi.png')
if not os.path.exists(logo_src):
    logo_src = os.path.join(BASE, 'presentation', 'assets', 'logo-proxi.png')
shutil.copy2(logo_src, os.path.join(ASSETS, 'logo-proxi.png'))
shutil.copy2(logo_src, os.path.join(SHOTS, 'logo-proxi.png'))
print('Assets prepared:', len(os.listdir(os.path.join(ASSETS, 'screens'))), 'screens; logo size', Image.open(os.path.join(ASSETS, 'logo-proxi.png')).size)
