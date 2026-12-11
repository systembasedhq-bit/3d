# Lines up before/after photos shot from about the same spot (SIFT + homography) and crops both
# to the shared area, for the drag sliders. Usage: python3 align.py pairs.json <full-res dir> <out dir>
# pairs.json: {"key": ["IMG_before", "IMG_after"], ...}
import cv2, numpy as np, sys, json, os
F=sys.argv[2].rstrip('/')+'/'; O=sys.argv[3].rstrip('/')+'/'; os.makedirs(O,exist_ok=True)
def load(n):
    im=cv2.imread(F+n+'.jpg'); return im
def align(b,a,name):
    A=load(a); B=load(b)
    # work at 1600 long edge
    def sm(im):
        s=1600/max(im.shape[:2]); return cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA),s
    As,sa=sm(A); Bs,sb=sm(B)
    sift=cv2.SIFT_create(6000)
    ga=cv2.cvtColor(As,cv2.COLOR_BGR2GRAY); gb=cv2.cvtColor(Bs,cv2.COLOR_BGR2GRAY)
    ka,da=sift.detectAndCompute(ga,None); kb,db=sift.detectAndCompute(gb,None)
    m=cv2.FlannBasedMatcher({'algorithm':1,'trees':5},{'checks':64}).knnMatch(db,da,k=2)
    good=[x for x,y in m if x.distance<0.72*y.distance]
    if len(good)<20: return name,len(good),0,None
    pb=np.float32([kb[g.queryIdx].pt for g in good]); pa=np.float32([ka[g.trainIdx].pt for g in good])
    H,mask=cv2.findHomography(pb,pa,cv2.RANSAC,4.0)
    inl=int(mask.sum()) if mask is not None else 0
    if H is None: return name,len(good),0,None
    # scale H to full res: B_full->A_full
    Sb=np.diag([sb,sb,1]); Sa=np.diag([1/sa,1/sa,1])
    Hf=Sa@H@Sb
    h,w=A.shape[:2]
    W=cv2.warpPerspective(B,Hf,(w,h),flags=cv2.INTER_CUBIC,borderValue=(0,0,0))
    valid=cv2.warpPerspective(np.ones(B.shape[:2],np.uint8)*255,Hf,(w,h),flags=cv2.INTER_NEAREST)
    # largest axis-aligned rect inside valid: shrink from centre iteratively
    x0,y0,x1,y1=0,0,w,h
    for _ in range(400):
        sub=valid[y0:y1,x0:x1]
        if sub.min()>0: break
        # trim side with most zeros
        cand=[(sub[:,0]==0).mean(),(sub[:,-1]==0).mean(),(sub[0]==0).mean(),(sub[-1]==0).mean()]
        i=int(np.argmax(cand)); st=max(4,int(0.005*max(w,h)))
        if i==0:x0+=st
        elif i==1:x1-=st
        elif i==2:y0+=st
        else:y1-=st
    area=(x1-x0)*(y1-y0)/(w*h)
    cv2.imwrite(O+name+'-before.jpg',W[y0:y1,x0:x1],[cv2.IMWRITE_JPEG_QUALITY,95])
    cv2.imwrite(O+name+'-after.jpg',A[y0:y1,x0:x1],[cv2.IMWRITE_JPEG_QUALITY,95])
    return name,len(good),inl,round(area,2),(x1-x0,y1-y0)
pairs=json.load(open(sys.argv[1]))
for name,(b,a) in pairs.items():
    try: print(*align(b,a,name),flush=True)
    except Exception as e: print(name,'ERR',e)
