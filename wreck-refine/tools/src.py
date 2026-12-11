# Finds the sharpest copy of a picture for the video renderers.
# ba-<key>-b / ba-<key>-a -> aligned pair JPEGs; a photo slug from data.mjs -> the full-res JPEG;
# anything else -> site/media/<name>.webp. Set WR_FULL and WR_ALIGNED to the export folders.
import os, json, subprocess
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE)
M=os.path.join(ROOT,'site','media')+'/'
FULL=os.environ.get('WR_FULL',''); ALN=os.environ.get('WR_ALIGNED','')
_photos=None
def load(n):
    global _photos
    if n.startswith('ba-') and ALN:
        key,side=n[3:-2],n[-1]
        p=os.path.join(ALN,f"{key}-{'before' if side=='b' else 'after'}.jpg")
        if os.path.exists(p): return Image.open(p).convert('RGB')
    if FULL:
        if _photos is None:
            _photos=json.loads(subprocess.check_output(['node','-e',"import('./data.mjs').then(m=>console.log(JSON.stringify(m.photos)))"],cwd=ROOT))
        if n in _photos:
            p=os.path.join(FULL,_photos[n][0]+'.jpg')
            if os.path.exists(p): return Image.open(p).convert('RGB')
    return Image.open(M+n+'.webp').convert('RGB')
