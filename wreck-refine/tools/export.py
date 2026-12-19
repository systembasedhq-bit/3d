# Exports job photos to site/media as WebP: <slug>.webp (large) + <slug>-m.webp (phone),
# and writes site/media/manifest.json with pixel sizes for width/height/srcset.
# Usage: python3 tools/export.py <full-res jpg dir> <aligned pair dir>
import sys, os, json, subprocess
from PIL import Image, ImageFilter, ImageOps
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE)
M=os.path.join(ROOT,'site','media')+'/'
FULL, ALN = sys.argv[1].rstrip('/')+'/', sys.argv[2].rstrip('/')+'/'
data=json.loads(subprocess.check_output(['node','-e',"import('./data.mjs').then(m=>console.log(JSON.stringify({photos:m.photos,projects:m.projects,categories:m.categories})))"],cwd=ROOT))
covers={c['photo'] for c in data['categories']}
def trim(im):
    # drop near-black bars left by screenshots / phone edits
    g=im.convert('L'); w,h=g.size; px=g.load()
    def row_dark(y): return sum(px[x,y] for x in range(0,w,max(1,w//64)))/len(range(0,w,max(1,w//64)))<14
    def col_dark(x): return sum(px[x,y] for y in range(0,h,max(1,h//64)))/len(range(0,h,max(1,h//64)))<14
    t=0
    while t<h//4 and row_dark(t): t+=1
    b=h
    while b>h*3//4 and row_dark(b-1): b-=1
    l=0
    while l<w//4 and col_dark(l): l+=1
    r=w
    while r>w*3//4 and col_dark(r-1): r-=1
    return im.crop((l,t,r,b)) if (l,t,r,b)!=(0,0,w,h) else im
def save(im,name,long_edge,q,sharpen=False):
    w,h=im.size; s=min(1,long_edge/max(w,h))
    if s<1:
        im=im.resize((round(w*s),round(h*s)),Image.LANCZOS)
        if sharpen: im=im.filter(ImageFilter.UnsharpMask(radius=0.6,percent=45,threshold=3))
    im.save(M+name+'.webp','WEBP',quality=q,method=6)
    return list(im.size)
QL,QM=int(os.environ.get('QL',76)),int(os.environ.get('QM',74))
man={}
def out(im,slug,L,Mx):
    im=trim(ImageOps.exif_transpose(im).convert('RGB'))
    # a photo already smaller than the target keeps its full size at higher quality
    a=save(im,slug,L,QL if max(im.size)>L else 90); b=save(im,slug+'-m',Mx,QM,True) if max(im.size)>Mx*1.15 else None
    if b is None and os.path.exists(M+slug+'-m.webp'): os.remove(M+slug+'-m.webp')
    man[slug]=a+(b or [])
for slug,(src,cap,cat) in data['photos'].items():
    L,Mx=(2400,1100) if slug in covers else (1600,760)
    out(Image.open(FULL+src+'.jpg'),slug,L,Mx)
for key,p in data['projects'].items():
    if p.get('slide'):
        out(Image.open(ALN+key+'-before.jpg'),f'ba-{key}-b',1800,900); out(Image.open(ALN+key+'-after.jpg'),f'ba-{key}-a',1800,900)
    else:
        out(Image.open(FULL+p['before']+'.jpg'),f'ba-{key}-b',1200,640); out(Image.open(FULL+p['after']+'.jpg'),f'ba-{key}-a',1200,640)
# keep sizes of hand-made assets
for n in ['emblem','wordmark','logo-full']:
    man[n]=list(Image.open(M+n+'.webp').size)
json.dump(man,open(M+'manifest.json','w'),separators=(',',':'))
print(len(man),'images')
