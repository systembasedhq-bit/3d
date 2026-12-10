import sys, os, math, json, subprocess, shutil
from PIL import Image, ImageFilter, ImageDraw, ImageChops
M='/home/user/3d/wreck-refine/site/media/'
orient=sys.argv[1]
W,H=(1280,720) if orient=='land' else (720,1280)
FPS=30
def load(n): return Image.open(M+n+'.webp').convert('RGB')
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
if orient=='land':
    scenes=[
     dict(title='Side yard → stone path',before=fit(load('sideyard-before')),after=fit(load('sideyard-after')),dur=4.4),
     dict(title='Fence line & siding strip → stone and mulch beds',before=fit(pair('fence-before','wall-before'),(.5,.55)),after=fit(pair('fence-after','wall-after'),(.5,.55)),dur=4.4),
     dict(title='Front bed → fresh mulch and stone',after=fit(load('frontbed'),(.5,.62)),dur=3.2),
     dict(title='Garden edge → clean mulch line',after=fit(load('mulchbed'),(.5,.5)),dur=3.2),
    ]
else:
    scenes=[
     dict(title='Fence line → river rock bed',before=fit(load('fence-before')),after=fit(load('fence-after')),dur=4.4),
     dict(title='Siding strip → mulch bed and shrubs',before=fit(load('wall-before')),after=fit(load('wall-after')),dur=4.4),
     dict(title='Front bed → fresh mulch and stone',after=fit(load('frontbed'),(.45,.6)),dur=3.2),
     dict(title='Side yard → stone path',before=fit(load('sideyard-before'),(.55,.5)),after=fit(load('path-after'),(.5,.5)),dur=4.4),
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
subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate',str(FPS),'-i',f'{tmp}/%04d.jpg','-c:v','libx264','-preset','slow','-crf','24','-pix_fmt','yuv420p','-movflags','+faststart','-an',out],check=True)
Image.open(f'{tmp}/0000.jpg').save(M+('hero-poster.webp' if orient=='land' else 'hero-poster-tall.webp'),quality=80)
print(orient,total,os.path.getsize(out))
print(json.dumps([dict(t=starts[k],dur=s['dur'],title=s['title'],wipe='before' in s) for k,s in enumerate(scenes)]))
