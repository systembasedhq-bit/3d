# Cuts the Wreck & Refine logo (black and olive on white) into transparent brand files.
# Each pixel is unmixed from the white paper into one of the two inks, so edges keep their smoothness
# and no white halo is left. Two color sets:
#   dark  (for the site's dark background): black ink -> off-white, olive lifted so it reads on near-black
#   light (original colors, for light backgrounds, print and social)
# Writes site/media/emblem.webp (round WR mark), wordmark.webp (mark + name, for the header),
# logo-full.webp (the whole stacked logo with slogan), favicon.png, and ghl/brand/*.png for download.
# Usage: python3 tools/logo.py <logo image, ideally upscaled 2x>
import sys, os, colorsys
import numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE)
M=os.path.join(ROOT,'site','media')+'/'; B=os.path.join(ROOT,'ghl','brand')+'/'
os.makedirs(B,exist_ok=True)
src=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32)
W=np.array([254,254,254],np.float32)
K=np.array([22,22,20],np.float32)       # black ink
O=np.array([76,86,30],np.float32)       # olive ink (sampled from the logo)
def unmix(ink):
    d=W-ink; a=((W-src)@d)/(d@d)          # how far each pixel is from paper toward this ink
    a=np.clip(a,0,1.2); res=np.linalg.norm(src-(W-a[...,None]*d),axis=-1)
    return np.clip(a,0,1),res
aK,rK=unmix(K); aO,rO=unmix(O)
olive=rO<rK
alpha=np.where(olive,aO,aK)
alpha=np.clip((alpha-0.06)/0.86,0,1)    # drop paper noise / JPEG speckle, keep edges soft
def lift(rgb,l):
    h,_,s=colorsys.rgb_to_hls(*(rgb/255)); return np.array(colorsys.hls_to_rgb(h,l,min(1,s*.92)))*255
SETS={'dark':(np.array([242,242,238],np.float32),lift(O,.44)),'light':(K,O)}
def render(name):
    k,o=SETS[name]
    rgb=np.where(olive[...,None],o,k)
    return Image.fromarray(np.dstack([rgb,alpha*255]).astype(np.uint8),'RGBA')
IM={n:render(n) for n in SETS}
A=(alpha>0.25)
# bands of ink rows: mark, name, "Landscaping LLC", slogan
rows=A.sum(1)>2; bands=[]; y=0; H,Wd=A.shape
while y<H:
    if rows[y]:
        s=y
        while y<H and rows[y]: y+=1
        bands.append((s,y))
    y+=1
bands=[b for b in bands if b[1]-b[0]>H*0.01]
print('bands',bands)
assert len(bands)>=4, 'expected mark, name, sub line and slogan'
mark,name,sub,slogan=bands[0],bands[1],bands[2],bands[-1]
def cols(y0,y1):
    c=np.where(A[y0:y1].sum(0)>0)[0]; return c[0],c[-1]+1
def crop(im,box,pad=0):
    x0,y0,x1,y1=box; return im.crop((x0-pad,y0-pad,x1+pad,y1+pad))
mx0,mx1=cols(*mark); mbox=(mx0,mark[0],mx1,mark[1])
nx0,nx1=cols(name[0],sub[1]); tbox=(nx0,name[0],nx1,sub[1])
fx0,fx1=cols(mark[0],slogan[1]); fbox=(fx0,mark[0],fx1,slogan[1])
def save_webp(im,path,width=None):
    if width and im.width>width: im=im.resize((width,round(im.height*width/im.width)),Image.LANCZOS)
    im.save(path,'WEBP',quality=92,method=6,exact=True); return im.size
def sq(im):
    s=max(im.size); c=Image.new('RGBA',(s,s),(0,0,0,0)); c.paste(im,((s-im.width)//2,(s-im.height)//2)); return c
pad=int(H*0.01)
for n,im in IM.items():
    m=sq(crop(im,mbox,pad)); full=crop(im,fbox,pad*3)
    # header lockup: the mark beside the name and "Landscaping LLC"
    t=crop(im,tbox,0); mh=round(t.height*1.55); mm=m.resize((mh,mh),Image.LANCZOS)
    gap=round(t.height*.32); lock=Image.new('RGBA',(mh+gap+t.width,mh),(0,0,0,0))
    lock.alpha_composite(mm,(0,0)); lock.alpha_composite(t,(mh+gap,(mh-t.height)//2))
    if n=='dark':
        print('emblem',save_webp(m,M+'emblem.webp',512))
        print('wordmark',save_webp(lock,M+'wordmark.webp',1000))
        print('logo-full',save_webp(full,M+'logo-full.webp',1100))
        # favicon: the mark on a near-black disc so it shows on light and dark browser tabs
        f=Image.new('RGBA',(m.width,m.height),(0,0,0,0)); disc=Image.new('L',m.size,0)
        from PIL import ImageDraw; ImageDraw.Draw(disc).ellipse((0,0,m.width-1,m.height-1),fill=255)
        f.paste(Image.new('RGBA',m.size,(12,13,11,255)),(0,0),disc); f.alpha_composite(m)
        f.resize((192,192),Image.LANCZOS).save(M+'favicon.png')
    for nm,im2 in [('mark',m),('lockup',lock),('logo-full',full)]:
        im2.save(B+f'wreck-refine-{nm}-{"for-dark-backgrounds" if n=="dark" else "for-light-backgrounds"}.png',optimize=True)
print('done')
