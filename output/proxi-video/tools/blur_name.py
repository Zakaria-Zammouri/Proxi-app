"""Privacy pass on the driver dashboard capture: feathered blur over the demo first
name in the greeting, then sync the build asset. Idempotent enough for a single run."""
import os, sys, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..'))
sys.path.insert(0, os.path.join(HERE, 'pydeps'))
from PIL import Image, ImageFilter, ImageDraw

SHOTS = os.path.join(ROOT, 'screenshots')
ASSETS = os.path.join(ROOT, 'build', 'assets', 'screens')
QA = os.path.join(ROOT, 'tmp', 'qa')
os.makedirs(QA, exist_ok=True)
p = os.path.join(SHOTS, 'driver-dashboard.png')
im = Image.open(p).convert('RGB')
assert im.size == (1080, 2340), im.size
# "Bonjour, Mohamed" -> feathered strong blur over the first name only.
box = (276, 86, 594, 178)
region = im.crop(box)
small = region.resize((max(4, region.width // 20), max(2, region.height // 20)), Image.Resampling.BILINEAR)
pixel = small.resize(region.size, Image.Resampling.NEAREST).filter(ImageFilter.GaussianBlur(17))
mask = Image.new('L', region.size, 0)
md = ImageDraw.Draw(mask)
md.rounded_rectangle((10, 16, region.width - 10, region.height - 16), radius=26, fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(9))
im.paste(pixel, box, mask)
im.save(p, optimize=True)
shutil.copy2(p, os.path.join(ASSETS, 'driver-dashboard.png'))
im.crop((0, 0, 1080, 300)).save(os.path.join(QA, 'driver_top.png'))
print('driver dashboard sanitized + copied')
