# Renders the home hero film (before -> after wipes). Usage: WR_FULL=.. WR_ALIGNED=.. python3 film.py land|tall
import sys, os, math, json, subprocess, shutil
from PIL import Image, ImageFilter, ImageDraw, ImageChops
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
 S('plow-truck','Winter: plowing after the storm',(.5,.5),(.57,.5),dur=3.6),
]
XF=.6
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
for f in range(n):
    T=f/FPS
    i=max(k for k in range(len(scenes)) if starts[k]<=T+1e-9)
    s=scenes[i]; lt=T-starts[i]
    img,_=scene_frame(s,lt)
    rem=s['dur']-lt
    if rem<XF:
        j=(i+1)%len(scenes); nt=XF-rem
        nimg,_=scene_frame(scenes[j],nt-XF if False else 0+ (XF-rem)*0)  # next scene at its t=0
        img=Image.blend(img,nimg,ease(1-rem/XF))
    img.save(f'{tmp}/{f:04d}.jpg',quality=92)
out=M+('hero-film.mp4' if orient=='land' else 'hero-film-tall.mp4')
subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate',str(FPS),'-i',f'{tmp}/%04d.jpg','-c:v','libx264','-preset','veryslow','-crf','32','-tune','film','-pix_fmt','yuv420p','-movflags','+faststart','-an',out],check=True)
Image.open(f'{tmp}/0000.jpg').save(M+('hero-poster.webp' if orient=='land' else 'hero-poster-tall.webp'),quality=78)
print(orient,total,os.path.getsize(out))
print(json.dumps([dict(t=starts[k],dur=s['dur'],title=s['title'],wipe='before' in s) for k,s in enumerate(scenes)]))
