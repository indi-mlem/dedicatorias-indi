import cv2, numpy as np
from PIL import Image
from limpiar_carta import aplana
def limpia3(img, core=.75, minarea=10, radio=4, valid=None, k=61, cierre=3, hi=.86, gamma=.85, ancho_max=2200, canal=None):
    norm=aplana(img,valid,k); lum=(norm.mean(axis=2) if canal is None else norm[:,:,canal])/255
    m=(lum<core).astype(np.uint8)
    if valid is not None: m&=(valid>0).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats(m,connectivity=8)
    keep=np.zeros(n,bool); keep[1:]=st[1:,cv2.CC_STAT_AREA]>=minarea
    zona=cv2.dilate(keep[lab].astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*radio+1,2*radio+1)))
    z=zona>0; lo=float(np.percentile(lum[z],5))
    f=min(2.0,ancho_max/img.shape[1]) if img.shape[1]<1500 else 1.0
    L=lum.astype(np.float32); Z=zona; N=norm
    if f>1:
        L=cv2.resize(L,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC); Z=cv2.resize(zona,None,fx=f,fy=f,interpolation=cv2.INTER_NEAREST)
        N=cv2.resize(norm,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
    a=np.clip((hi-L)/(hi-max(lo,.30)),0,1)**gamma; a[a<.07]=0
    a=cv2.GaussianBlur(a,(0,0),0.6)
    if cierre>1:
        ker=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(cierre,cierre)); a=np.maximum(a,cv2.erode(cv2.dilate(a,ker),ker)*0.98)
    a=np.where(cv2.dilate(Z,np.ones((3,3),np.uint8))>0,a,0)
    oscuro=lum<=np.percentile(lum[z],4); tinta=np.median(norm[oscuro&z],axis=0)
    w=(a>.85).astype(np.float32)
    num=cv2.GaussianBlur(N.astype(np.float32)*w[:,:,None],(0,0),8*f); den=cv2.GaussianBlur(w,(0,0),8*f)[:,:,None]
    C=np.where(den>1e-3,num/np.maximum(den,1e-3),tinta[None,None,:]); C=np.clip(C*.80,0,255).astype(np.uint8)
    hsv=cv2.cvtColor(C,cv2.COLOR_BGR2HSV).astype(np.float32); hsv[:,:,1]=np.clip(hsv[:,:,1]*1.7,0,255); hsv[:,:,2]=np.clip(hsv[:,:,2]*.92,0,255)
    C=cv2.cvtColor(hsv.astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32)
    out=255-(255-C)*a[:,:,None]
    return np.clip(out,0,255).astype(np.uint8),(Z>0).astype(np.uint8),f
def recorta3(out,zona,f=1.0,margen=70,grande=121):
    g=int(grande*f)|1; d=cv2.dilate(zona,np.ones((g,g),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(d); big=np.argmax(st[1:,cv2.CC_STAT_AREA])+1
    ys,xs=np.where((lab==big)&(zona>0)); c=out[ys.min():ys.max()+1,xs.min():xs.max()+1]
    return cv2.copyMakeBorder(c,margen,margen,margen,margen,cv2.BORDER_CONSTANT,value=(255,255,255))
def guarda_jpg(path,bgr): Image.fromarray(cv2.cvtColor(bgr,cv2.COLOR_BGR2RGB)).save(path,quality=96,subsampling=0,optimize=True)
