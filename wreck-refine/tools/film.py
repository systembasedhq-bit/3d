# Renders the home hero film: the lawn before -> after wipe, then the owner's own job clips (tree work,
# stump pull, power washing, base prep, concrete pour, stamped walk) and a winter plow shot.
# Landscape (land) and portrait (tall) cuts are laid out separately so no clip is blown up past its source:
# phone-shot portrait clips sit side by side in the land cut, landscape clips stack in the tall cut. The logo is on the page (a badge over the film), not in the video,
# so no screen shape can crop it.
# Usage: WR_FULL=.. WR_ALIGNED=.. WR_CLIPS=<folder of source clips> python3 film.py land|tall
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
LAWN=os.environ.get('WR_LAWN','')  # folder with 1.jpg..4.jpg: dead lawn, graded dirt, seed and straw, striped lawn
def Q(steps,fl,ft,hold=.85,wipe=.4,last=1.6):
    # steps: [(file, label, refined?)]; each step holds briefly, then the next wipes in left to right
    f=fl if L else ft
    imgs=[fit(Image.open(os.path.join(LAWN,a)).convert('RGB'),f[k]) for k,(a,_,_) in enumerate(steps)]
    dur=len(steps)*hold+(len(steps)-1)*wipe+(last-hold)
    return dict(seq=imgs,steps=steps,hold=hold,wipe=wipe,dur=dur,title='Lawn renovation')
def S(slug,title,fl=(.5,.5),ft=(.5,.5),dur=3.2,label=None):
    return dict(title=title,after=fit(load(slug),fl if L else ft),dur=dur,label=label)
LAWNSTEPS=[('1.jpg','01  DEAD LAWN',False),('2.jpg','02  GRADED',False),('3.jpg','03  SEED & STRAW',False),('4.jpg','04  REFINED',True)]
LAWNSEQ=Q(LAWNSTEPS,[(.5,.6),(.5,.62),(.5,.62),(.5,.62)],[(.3,.5),(.62,.5),(.62,.5),(.55,.5)])
CLIPS=os.environ.get('WR_CLIPS','')
SCR='/tmp/claude-0/s/920435110110/scratchpad/clips_'+orient
# HLG (iPhone HDR) -> SDR, so the footage isn't washed out
HDR='zscale=tin=arib-std-b67:min=bt2020nc:pin=bt2020:rin=tv:t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,eq=saturation=1.12:contrast=1.04,'
SRC={ # name: (file, start s, length s, speed, extra filter, hdr)
 'bucket':('54e37c25-IMG_2455.MOV',0.2,8.0,1.6,'',True),
 'stump':('7cff854a-89342080-B555-4AA6-873E-C6AF8BE6C583.mov',0.8,6.2,1.45,'',False),
 'wash':('c1489f6b-IMG_0546.MOV',4.0,6.0,1.25,'',True),
 'pour':('b2ccb856-IMG_1615.MOV',0.4,5.6,1.25,'transpose=2,',True),
 'walk':('a14be4f6-IMG_0065.MOV',0.3,4.6,1.0,'',True),
}
_cache={}
def clip(name,w,h,fx=.5,fy=.5):
    key=(name,w,h,fx,fy)
    if key in _cache: return _cache[key]
    f,ss,ln,sp,xtra,hdr=SRC[name]
    d=f'{SCR}/{name}-{w}x{h}-{fx}-{fy}'
    if not os.path.isdir(d):
        os.makedirs(d)
        vf=(HDR if hdr else '')+xtra+f"setpts=(PTS-STARTPTS)/{sp},fps={FPS},crop=w='min(iw,ih*{w}/{h})':h='min(ih,iw*{h}/{w})':x='(iw-ow)*{fx}':y='(ih-oh)*{fy}',scale={w}:{h}:flags=lanczos"
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(ss),'-t',str(ln),'-i',os.path.join(CLIPS,f),'-vf',vf,'-q:v','2',f'{d}/%04d.jpg'],check=True)
    fr=sorted(os.listdir(d)); _cache[key]=(d,fr); return d,fr
def clip_frame(name,w,h,t,fx=.5,fy=.5):
    d,fr=clip(name,w,h,fx,fy); i=max(0,min(len(fr)-1,int(t*FPS)))
    return Image.open(f'{d}/{fr[i]}').convert('RGB')
def V(panels,label,dur):
    # panels: [(clip name, (x,y,w,h) box, focus x, focus y, label)]  label: caption tag for a full-frame clip
    return dict(panels=panels,label=label,dur=dur)
G=6  # gap between panels
if L:
    pw=(W-2*G)//3
    scenes=[
     LAWNSEQ,
     V([('bucket',(0,0,W,H),.5,.5,None)],'TREE WORK',5.0),
     V([('stump',(0,0,pw,H),.5,.5,'STUMP REMOVAL'),('wash',(pw+G,0,pw,H),.5,.4,'POWER WASHING'),('walk',(2*(pw+G),0,W-2*(pw+G),H),.5,.5,'STAMPED CONCRETE')],None,4.3),
     S('screeding','Base prep',(.5,.5),(.5,.5),dur=2.8,label='PAVER BASE PREP'),
     V([('pour',(0,0,W,H),.5,.5,None)],'CONCRETE DRIVEWAY',4.4),
     S('plow-truck','Winter: plowing after the storm',(.5,.5),(.57,.5),dur=3.0,label='SNOW PLOWING'),
    ]
else:
    ph=(H-G)//2
    scenes=[
     LAWNSEQ,
     V([('stump',(0,0,W,H),.5,.5,None)],'STUMP REMOVAL',4.2),
     V([('bucket',(0,0,W,ph),.42,.5,'TREE WORK'),('pour',(0,ph+G,W,H-ph-G),.5,.5,'CONCRETE DRIVEWAY')],None,4.4),
     V([('wash',(0,0,W,H),.5,.5,None)],'POWER WASHING',4.6),
     S('screeding','Base prep',(.5,.5),(.5,.5),dur=2.8,label='PAVER BASE PREP'),
     V([('walk',(0,0,W,H),.5,.5,None)],'STAMPED CONCRETE',4.6),
     S('plow-truck','Winter: plowing after the storm',(.5,.5),(.57,.5),dur=3.0,label='SNOW PLOWING'),
    ]
XF=.6
HERE=os.path.dirname(os.path.abspath(__file__))
def font(size,wght=800,wdth=88):
    f=ImageFont.truetype(os.path.join(HERE,'fonts','Archivo.ttf'),size)
    f.set_variation_by_axes([wght,wdth]); return f
U=W/1920 if L else W/1080  # scale unit
TAGF=font(int(26*U),850,92)
def tag(text,fg,bg):
    tw=int(TAGF.getlength(text)); px,py=int(16*U),int(9*U)
    asc,desc=TAGF.getmetrics(); th=asc
    im=Image.new('RGBA',(tw+px*2,th+py*2),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle((0,0,im.width-1,im.height-1),radius=int(6*U),fill=bg)
    d.text((px,py-int(2*U)),text,font=TAGF,fill=fg); return im
TAG_R=tag('REFINED',(12,13,11,255),(95,208,63,255))
TAG_W=tag('WRECKED',(242,242,238,255),(12,13,11,200))
_tags={}
def label_tag(text,dark=False):
    k=(text,dark)
    if k not in _tags: _tags[k]=tag(text,(242,242,238,255),(12,13,11,215)) if dark else tag(text,(12,13,11,255),(95,208,63,255))
    return _tags[k]
def brand(img,x):
    img=img.convert('RGBA')
    if x is not None:  # tags ride the seam: refined (left, revealed) / wrecked (right)
        y=int(H*(.1 if L else .095)); g=int(10*U)
        if x-g-TAG_R.width>0: img.alpha_composite(TAG_R,(x-g-TAG_R.width,y))
        if x+g+TAG_W.width<W: img.alpha_composite(TAG_W,(x+g,y))
    return img.convert('RGB')
def place_label(img,text,dark=False):
    tg=label_tag(text,dark); img.alpha_composite(tg,(int(36*U) if L else int(28*U),int(H*(.1 if L else .095))))
def ease(t): t=max(0,min(1,t)); return t*t*(3-2*t)
def frame_of(img,t,dur,zoom=(1.0,1.07)):
    z=zoom[0]+(zoom[1]-zoom[0])*(t/dur)
    w,h=img.size; cw,ch=w/z,h/z; x=(w-cw)/2; y=(h-ch)/2
    return img.crop((x,y,x+cw,y+ch)).resize((W,H),Image.BICUBIC)
def seam(out,a,x):
    out=out.copy(); out.paste(a.crop((0,0,x,H)),(0,0))
    glow=Image.new('L',(W,H),0); ImageDraw.Draw(glow).rectangle((x-10,0,x+10,H),fill=150)
    glow=glow.filter(ImageFilter.GaussianBlur(14))
    out=Image.composite(Image.new('RGB',(W,H),(95,208,63)),out,glow.point(lambda v:int(v*.75)))
    ImageDraw.Draw(out).rectangle((x-2,0,x+1,H),fill=(205,255,180)); return out
def scene_frame(s,t):
    d=s['dur']
    if 'seq' in s:
        h,w=s['hold'],s['wipe']; n=len(s['seq']); step=h+w
        k=min(n-1,int(t//step)); lt=t-k*step
        z=lambda im,tt: frame_of(im,tt,step+1.2,(1.0,1.05))
        cur=z(s['seq'][k],lt)
        if k<n-1 and lt>h:
            p=ease((lt-h)/w); x=int(W*p)
            nxt=z(s['seq'][k+1],0)
            img=seam(cur,nxt,x) if 0<x<W else (nxt if x>=W else cur)
            k_lab=k+1 if p>.5 else k
        else: img=cur; k_lab=k
        img=img.convert('RGBA'); _,lab,ref=s['steps'][k_lab]; place_label(img,lab,dark=not ref)
        return img.convert('RGB'), None
    if 'panels' in s:
        out=Image.new('RGB',(W,H),(12,13,11)).convert('RGBA')
        for name,(x,y,w,h),fx,fy,lab in s['panels']:
            out.paste(clip_frame(name,w,h,t,fx,fy),(x,y))
            if lab:
                ly=int(H*(.1 if L else .095)) if y==0 else y+int(40*U)
                out.alpha_composite(label_tag(lab),(x+int(18*U),ly))
        if s.get('label'): place_label(out,s['label'])
        return out.convert('RGB'), None
    if 'before' not in s:
        img=frame_of(s['after'],t,d)
        if s.get('label'):
            img=img.convert('RGBA'); place_label(img,s['label']); img=img.convert('RGB')
        return img, None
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
print(json.dumps([dict(t=starts[k],dur=s['dur'],title=s.get('title') or s.get('label'),wipe='before' in s) for k,s in enumerate(scenes)]))
