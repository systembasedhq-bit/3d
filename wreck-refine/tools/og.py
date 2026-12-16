# Makes the 1200x630 share images (media/og-<page>.jpg) that Facebook, iMessage, Google and GHL's "Social image" use.
# Source: the page's cover photo at its largest exported size. Run: python3 wreck-refine/tools/og.py
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageFilter
HERE = Path(__file__).resolve().parent.parent
MEDIA = HERE / 'site' / 'media'
pages = json.loads(subprocess.check_output(['node', '-e', "import('./seo.mjs').then(m=>{const o={};for(const [f,s] of Object.entries(m.seo))o[f.replace('.html','')]=s.og;console.log(JSON.stringify(o))})"], cwd=HERE))
pos = json.loads(subprocess.check_output(['node', '-e', "import('./data.mjs').then(m=>{const o={};for(const c of m.categories)o[c.photo]=c.pos;console.log(JSON.stringify(o))})"], cwd=HERE))
W, H = 1200, 630
for page, photo in pages.items():
    if page == 'index':  # the home image is a designed card: tools/og-home.cjs
        continue
    im = Image.open(MEDIA / f'{photo}.webp').convert('RGB')
    px, py = [float(v.strip('%')) / 100 for v in pos.get(photo, '50% 50%').split()]
    s = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = round((im.width - W) * px), round((im.height - H) * py)
    im = im.crop((x, y, x + W, y + H)).filter(ImageFilter.UnsharpMask(1.2, 40, 2))
    out = MEDIA / f'og-{page}.jpg'
    im.save(out, 'JPEG', quality=88, optimize=True, progressive=True)
    print(out.name, out.stat().st_size // 1024, 'KB')
