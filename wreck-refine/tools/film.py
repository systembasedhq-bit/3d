# Renders the home hero film: real jobs, before -> after wipes with Wrecked/Refined tags riding the seam,
# then finished work, crew and winter, with the Wreck & Refine bug top right.
# Usage: WR_FULL=.. WR_ALIGNED=.. python3 film.py land|tall
import sys, os, math, json, subprocess, shutil
from PIL import Image, ImageFilter, ImageDraw, ImageChops, ImageFont
from src import load, M
orient=sys.argv[1]
W,H=(1920,1080) if orient=='land' else (1080,1920)
FPS=30
def pair(a,b,gap=6):
    A,B=load(a),load(b); h=min(A.height,B.height)
    im=Image.new('RGB',(A.width+B.width+gap,h),(10,11,10)); im.paste(A,(0,0)); im.paste(B,(A.width+gap,0)); return im
def fit(im,focus=(.5,.5)):
    # crop to W:H aspect around focus
    r=W/H; w,h=im.size
    if w/h>r: cw,ch=h*r,h
    else: cw,ch=w,w/r
    x=max(0,min(w-cw,focus[0]*w-cw/2)); y=max(0,min(h-ch,focus[1]*h-ch/2))
    return im.crop((int(x),int(y),int(x+cw),int(y+ch)))
L=orient=='land'
def P(key,title,fl=(.5,.5),ft=(.5,.5),dur=4.4):
    f=fl if L else ft
    return dict(title=title,before=fit(load(f'ba-{key}-b'),f),after=fit(load(f'ba-{key}-a'),f),dur=dur)
def S(slug,title,fl=(.5,.5),ft=(.5,.5),dur=3.2):
    return dict(title=title,after=fit(load(slug),fl if L else ft),dur=dur)
scenes=[
 P('lawn','Dead lawn → striped turf',(.5,.55),(.66,.5)),
 P('bed','Overgrown bed → clean curve',(.5,.6),(.42,.5)),
 P('leaves','Buried driveway → cleared',(.5,.55),(.47,.5)),
 P('commercial','Weedy strip → mulch and boulders',(.5,.6),(.5,.5)),
 S('bucket-sunset','Tree work at sundown',(.5,.42),(.5,.5)),
 S('walk-finished','New front walkway',(.5,.62),(.6,.5)),
 S('drive-half-washed','Power washing, halfway there',(.5,.62),(.45,.5)),
 S('rig','The rig, on site',(.5,.5),(.56,.5),dur=3.0),
 S('plow-truck','Winter: plowing after the storm',(.5,.5),(.57,.5),dur=3.6),
]
XF=.6
HERE=os.path.dirname(os.path.abspath(__file__))
def font(size,wght=800,wdth=88):
    f=ImageFont.truetype(os.path.join(HERE,'fonts','Archivo.ttf'),size)
    f.set_variation_by_axes([wght,wdth]); return f
U=W/1920 if L else W/1080  # scale unit
# corner bug: emblem + wordmark, top right (the page keeps its text and estimate card low).
def make_bug():
    em=Image.open(M+'emblem.webp').convert('RGBA'); es=int(84*U); em=em.resize((es,es),Image.LANCZOS)
    wm=Image.open(M+'wordmark.webp').convert('RGBA'); ww=int(250*U); wm=wm.resize((ww,int(wm.height*ww/wm.width)),Image.LANCZOS)
    pad=int(14*U); gap=int(14*U)
    bw=pad+es+gap+ww+pad*2; bh=es+pad*2
    bug=Image.new('RGBA',(bw,bh),(0,0,0,0)); d=ImageDraw.Draw(bug)
    d.rounded_rectangle((0,0,bw-1,bh-1),radius=bh//2,fill=(12,13,11,150))
    bug.paste(em,(pad,pad),em); bug.paste(wm,(pad+es+gap,(bh-wm.height)//2),wm)
    m=int(44*U)
    pos=(W-bw-m,m) if L else (W-bw-m,int(40*U))
    return bug,pos
BUG,BUGPOS=make_bug()
TAGF=font(int(26*U),850,92)
def tag(text,fg,bg):
    tw=int(TAGF.getlength(text)); px,py=int(16*U),int(9*U)
    asc,desc=TAGF.getmetrics(); th=asc
    im=Image.new('RGBA',(tw+px*2,th+py*2),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle((0,0,im.width-1,im.height-1),radius=int(6*U),fill=bg)
    d.text((px,py-int(2*U)),text,font=TAGF,fill=fg); return im
TAG_R=tag('REFINED',(12,13,11,255),(95,208,63,255))
TAG_W=tag('WRECKED',(242,242,238,255),(12,13,11,200))
def brand(img,x):
    img=img.convert('RGBA')
    if x is not None:  # tags ride the seam: refined (left, revealed) / wrecked (right)
        y=int(H*(.1 if L else .095)); g=int(10*U)
        if x-g-TAG_R.width>0: img.alpha_composite(TAG_R,(x-g-TAG_R.width,y))
        if x+g+TAG_W.width<W: img.alpha_composite(TAG_W,(x+g,y))
    img.alpha_composite(BUG,BUGPOS)
    return img.convert('RGB')
def ease(t): t=max(0,min(1,t)); return t*t*(3-2*t)
def frame_of(img,t,dur,zoom=(1.0,1.07)):
    z=zoom[0]+(zoom[1]-zoom[0])*(t/dur)
    w,h=img.size; cw,ch=w/z,h/z; x=(w-cw)/2; y=(h-ch)/2
    return img.crop((x,y,x+cw,y+ch)).resize((W,H),Image.BICUBIC)
def scene_frame(s,t):
    d=s['dur']
    if 'before' not in s:
        return frame_of(s['after'],t,d), None
    a=frame_of(s['after'],t,d); b=frame_of(s['before'],t,d)
    w0,w1=1.3,2.5
    p=ease((t-w0)/(w1-w0))
    if p<=0: return b,None
    if p>=1: return a,None
    x=int(W*p) if orient=='land' else int(W*p)
    out=b.copy(); out.paste(a.crop((0,0,x,H)),(0,0))
    # blade glow
    glow=Image.new('L',(W,H),0); d=ImageDraw.Draw(glow); d.rectangle((x-10,0,x+10,H),fill=150)
    glow=glow.filter(ImageFilter.GaussianBlur(14))
    green=Image.new('RGB',(W,H),(95,208,63))
    out=Image.composite(green,out,glow.point(lambda v:int(v*.75)))
    d2=ImageDraw.Draw(out); d2.rectangle((x-2,0,x+1,H),fill=(205,255,180))
    return out,x
starts=[];t=0
for s in scenes: starts.append(t); t+=s['dur']
total=t
tmp='/tmp/claude-0/s/920435110110/scratchpad/frames_'+orient
shutil.rmtree(tmp,ignore_errors=True); os.makedirs(tmp)
n=int(round(total*FPS))
TEST=os.environ.get('WR_TEST')  # comma-separated frame numbers: render just those, no video
for f in ([int(v) for v in TEST.split(',')] if TEST else range(n)):
    T=f/FPS
    i=max(k for k in range(len(scenes)) if starts[k]<=T+1e-9)
    s=scenes[i]; lt=T-starts[i]
    img,x=scene_frame(s,lt)
    rem=s['dur']-lt
    if rem<XF:
        j=(i+1)%len(scenes); nt=XF-rem
        nimg,_=scene_frame(scenes[j],nt-XF if False else 0+ (XF-rem)*0)  # next scene at its t=0
        img=Image.blend(img,nimg,ease(1-rem/XF))
    img=brand(img,x)
    img.save(f'{tmp}/{f:04d}.jpg',quality=92)
if TEST: sys.exit(print('frames in',tmp))
out=M+('hero-film.mp4' if orient=='land' else 'hero-film-tall.mp4')
subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate',str(FPS),'-i',f'{tmp}/%04d.jpg','-c:v','libx264','-preset','veryslow','-crf','32','-tune','film','-pix_fmt','yuv420p','-movflags','+faststart','-an',out],check=True)
Image.open(f'{tmp}/0000.jpg').save(M+('hero-poster.webp' if orient=='land' else 'hero-poster-tall.webp'),quality=78)
print(orient,total,os.path.getsize(out))
print(json.dumps([dict(t=starts[k],dur=s['dur'],title=s['title'],wipe='before' in s) for k,s in enumerate(scenes)]))
