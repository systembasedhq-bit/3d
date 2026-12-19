# Renders the looping background videos for home page panels:
#  wash-panel: Property Maintenance, real power washing clips. Wide screens get three portrait clips side by side
#   (so none is enlarged past its source); phones get one clip full height.
#  skid-panel: Lawns, Grading & Drainage, the skid steer grading a yard.
# Usage: WR_CLIPS=<folder of source clips> python3 tools/panel-video.py [wash] [skid] [skid-tall]
import os, sys, subprocess
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE)
M=os.path.join(ROOT,'site','media')+'/'
CLIPS=os.environ['WR_CLIPS']
FPS=30
# iPhone HLG HDR -> SDR, same treatment as the home film
HDR=('zscale=tin=arib-std-b67:min=bt2020nc:pin=bt2020:rin=tv:t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,'
     'tonemap=tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,eq=saturation=1.12:contrast=1.04')
LEN=7.0
def part(i,w,h,fx=.5,fy=.5,z=1.0):
    return (f"[{i}:v]{HDR},fps={FPS},crop=w='min(iw,ih*{w}/{h})/{z}':h='min(ih,iw*{h}/{w})/{z}':x='(iw-ow)*{fx}':y='(ih-oh)*{fy}',"
            f"scale={w}:{h}:flags=lanczos,setsar=1[p{i}]")
def render(name,inputs,graph,label):
    args=['ffmpeg','-y','-loglevel','error']
    for f,ss in inputs: args+=['-ss',str(ss),'-t',str(LEN),'-i',os.path.join(CLIPS,f)]
    out=M+name+'.mp4'
    args+=['-filter_complex',graph,'-map',label,'-t',str(LEN),'-c:v','libx264','-preset','veryslow','-crf','30','-tune','film',
           '-pix_fmt','yuv420p','-movflags','+faststart','-an',out]
    subprocess.run(args,check=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',out,'-frames:v','1',M+name+'.jpg'],check=True)
    Image.open(M+name+'.jpg').save(M+name+'.webp',quality=78); os.remove(M+name+'.jpg')
    print(name,os.path.getsize(out))
ONLY=set(sys.argv[1:]) or {'wash','skid'}
# wide: three panels 636 + 6 gap + 636 + 6 gap + 636 = 1920
W,H,G=1920,1080,6; pw=(W-2*G)//3; last=W-2*(pw+G)
if 'wash' in ONLY: render('wash-panel',
  [('IMG_0595.MOV',1.0),('c1489f6b-IMG_0546.MOV',4.0),('IMG_0595.MOV',15.0)],
  ';'.join([part(0,pw,H,.5,.55),part(1,pw,H,.5,.4),part(2,last,H,.5,.55),
            f"color=c=0x0c0d0b:s={W}x{H}:r={FPS}:d={LEN}[bg]",
            f"[bg][p0]overlay=0:0[a];[a][p1]overlay={pw+G}:0[b];[b][p2]overlay={2*(pw+G)}:0[v]"]),'[v]')
# tall: one clip, full height
if 'wash' in ONLY: render('wash-panel-tall',[('IMG_0595.MOV',1.5)],part(0,1080,1920,.5,.5).replace('[p0]','[v]'),'[v]')
# skid steer: landscape source; wide cut zoomed a little and framed high to keep the filmer's shadow out,
# phone cut 720x1280 so the portrait crop is barely enlarged
if 'skid' in ONLY:
    render('skid-panel',[('IMG_1624.MOV',8.5)],part(0,1920,1080,.6,.15,1.12).replace('[p0]','[v]'),'[v]')
if ONLY & {'skid','skid-tall'}:
    render('skid-panel-tall',[('IMG_1624.MOV',8.5)],part(0,720,1280,.74,.5).replace('[p0]','[v]'),'[v]')
