# Renders the captioned VSL from job photos + caption PNGs (from captions.cjs).
# Usage: WR_FULL=.. WR_ALIGNED=.. python3 vsl.py land|tall <captions-dir>
import sys, os, json, shutil, subprocess
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
HERE=os.path.dirname(os.path.abspath(__file__))
from src import load, M
orient, CAP = sys.argv[1], sys.argv[2]
W,H=(1920,1080) if orient=='land' else (1080,1920)
FPS=30; XF=.5
scenes=json.load(open(os.path.join(HERE,'vsl.json')))
def fit(im,f=(.5,.5)):
    r=W/H; w,h=im.size
    cw,ch=(h*r,h) if w/h>r else (w,w/r)
    x=max(0,min(w-cw,f[0]*w-cw/2)); y=max(0,min(h-ch,f[1]*h-ch/2))
    return im.crop((int(x),int(y),int(x+cw),int(y+ch)))
def ease(t): t=max(0,min(1,t)); return t*t*(3-2*t)
for i,s in enumerate(scenes):
    f=tuple(s.get('focusTall' if orient=='tall' else 'focus') or s.get('focus') or (.5,.5))
    if s.get('before'): s['B']=fit(load(s['before']),f); s['A']=fit(load(s['after']),f)
    else:
        n=s.get('bg') or s['dark']; im=fit(load(n),f)
        if not s.get('bg'): im=ImageEnhance.Brightness(im.filter(ImageFilter.GaussianBlur(2))).enhance(.32)
        s['A']=im
    s['caps']=[Image.open(f'{CAP}/{orient}-{i}{v}.png').convert('RGBA') for v in 'ab' if os.path.exists(f'{CAP}/{orient}-{i}{v}.png')]
shade=Image.new('L',(W,H),0); d=ImageDraw.Draw(shade)
for y in range(H):  # lower gradient so captions read
    a=max(0,(y/H-.45)/.55); d.line([(0,y),(W,y)],fill=int(200*a*a))
black=Image.new('RGB',(W,H),(12,13,11))
def zoom(img,t,dur,z0=1.0,z1=1.08):
    z=z0+(z1-z0)*(t/dur); w,h=img.size; cw,ch=w/z,h/z; x=(w-cw)/2; y=(h-ch)/2
    return img.crop((x,y,x+cw,y+ch)).resize((W,H),Image.BICUBIC)
def render(s,t):
    d=s['dur']; w0,w1=d*.4,d*.6
    if 'B' in s:
        a=zoom(s['A'],t,d); b=zoom(s['B'],t,d); p=ease((t-w0)/(w1-w0))
        if p<=0: img=b
        elif p>=1: img=a
        else:
            x=int(W*p); img=b.copy(); img.paste(a.crop((0,0,x,H)),(0,0))
            g=Image.new('L',(W,H),0); ImageDraw.Draw(g).rectangle((x-10,0,x+10,H),fill=150); g=g.filter(ImageFilter.GaussianBlur(14))
            img=Image.composite(Image.new('RGB',(W,H),(95,208,63)),img,g.point(lambda v:int(v*.75)))
            ImageDraw.Draw(img).rectangle((x-2,0,x+1,H),fill=(205,255,180))
    else:
        img=zoom(s['A'],t,d,1.02,1.1)
    img=Image.composite(black,img,shade) if s.get('pos')!='center' else img
    caps=s['caps']
    if caps:
        if len(caps)==2:
            k=ease((t-(w1-.1))/.4); c=Image.blend(caps[0],caps[1],k) if 0<k<1 else (caps[1] if k>=1 else caps[0])
        else: c=caps[0]
        f=ease((t-.15)/.45)
        if f<1: c=c.copy(); c.putalpha(c.getchannel('A').point(lambda v:int(v*f)))
        img=img.convert('RGBA'); img.alpha_composite(c); img=img.convert('RGB')
    return img
starts=[];T=0
for s in scenes: starts.append(T); T+=s['dur']
tmp=f'/tmp/claude-0/s/920435110110/scratchpad/vsl_{orient}'; shutil.rmtree(tmp,ignore_errors=True); os.makedirs(tmp)
n=int(T*FPS)
for f in range(n):
    t=f/FPS; i=max(k for k in range(len(scenes)) if starts[k]<=t+1e-9); s=scenes[i]; lt=t-starts[i]
    img=render(s,lt); rem=s['dur']-lt
    if rem<XF and i+1<len(scenes): img=Image.blend(img,render(scenes[i+1],0),ease(1-rem/XF))
    if i==0 and lt<.6: img=Image.blend(black,img,ease(lt/.6))
    img.save(f'{tmp}/{f:04d}.jpg',quality=90)
out=M+('vsl.mp4' if orient=='land' else 'vsl-tall.mp4')
subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate',str(FPS),'-i',f'{tmp}/%04d.jpg','-c:v','libx264','-preset','veryslow','-crf','32','-tune','film','-pix_fmt','yuv420p','-movflags','+faststart','-an',out],check=True)
# poster: the opening title card
Image.open(f'{tmp}/{int(2.0*FPS):04d}.jpg').save(M+('vsl-poster.webp' if orient=='land' else 'vsl-poster-tall.webp'),quality=82)
print(orient,round(T,1),'s',os.path.getsize(out)//1024,'KB')
shutil.rmtree(tmp,ignore_errors=True)
