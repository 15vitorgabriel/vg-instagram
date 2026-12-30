# Acabamento do canal: luz recortada em planos, sombras coloridas, textura de impressão
import os;os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import cv2,numpy as np,sys
import OpenEXR
def le(f):
    c=OpenEXR.File(f).channels();k=next((x for x in('RGBA','RGB') if x in c),None)
    return (c[k].pixels[:,:,:3] if k else np.dstack([c[x].pixels for x in'RGB'])).astype(np.float32)
def hexa(h):h=h.lstrip('#');return np.array([(int(h[i:i+2],16)/255)**2.2 for i in(0,2,4)],np.float32)
def degrau(x,cortes,mac):
    y=np.zeros_like(x)
    for c,m in zip(cortes,mac):y+=np.clip((x-c)/m+.5,0,1)
    return y
def acaba(nome,sombra='#1c2a4e',luzc='#ffe9c9',exp=1.,cortes=(.07,.20,.46),mac=(.006,.012,.02),niv=(.13,.34,.72,1.12),graos=.02,sat=.94,out=None,bruto=False):
    L,F,A=le(f'out/{nome}_luz.exr')*exp,le(f'out/{nome}_full.exr')*exp,le(f'out/{nome}_cor.exr');h,w=L.shape[:2]
    if bruto:cv2.imwrite(out,(np.clip(F,0,1)**(1/2.2)*255)[:,:,::-1]);return
    E=np.clip(le(f'out/{nome}_masc.exr')[:,:,:1],0,1)
    l=(L*[.3,.59,.11]).sum(2)
    k=max(3,w//640);l2=cv2.bilateralFilter(l.astype(np.float32),k*2+1,.08,k*1.2)
    rng=np.random.default_rng(3);n=cv2.resize(rng.normal(size=(h//2,w//2)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);n=cv2.GaussianBlur(n,(0,0),w/1500);n/=n.std()
    x=l2*(1+.016*n) # borda levemente irregular, como tinta
    d=degrau(x,cortes,mac);kz=2*(w//900)+3;d=cv2.medianBlur((d*80).astype(np.uint8),kz).astype(np.float32)/80;d=cv2.GaussianBlur(d,(0,0),.7);i=np.floor(np.clip(d,0,2.999)).astype(int);f=np.clip(d,0,3)-i;N=np.array(niv,np.float32);v=N[i]*(1-f)+N[i+1]*f
    tint=cv2.GaussianBlur(L,(0,0),w/320);tint=tint/np.maximum((tint*[.3,.59,.11]).sum(2,keepdims=True),1e-4);tint=np.clip(tint,.35,2.2)**.85
    s,q=hexa(sombra),hexa(luzc);s=s/(s*[.3,.59,.11]).sum();q=q/(q*[.3,.59,.11]).sum()
    t=np.clip(d/3,0,1)[...,None];mx=s*(1-t)**1.6+q*(1-(1-t)**1.6);mx=mx*.6+.4
    C=np.maximum(A,.012)*v[...,None]*tint*mx
    C+=s*np.array([1,1,1])*.010*(1-t) # preto nunca é preto
    g=(C*[.3,.59,.11]).sum(2,keepdims=True);C=np.maximum(g+(C-g)*sat,0)
    C=C*(1-E)+np.clip(A,0,1.1)*E
    C=np.clip(C,0,None);C=C/(1+C*.12)
    o=np.clip(C,0,1)**(1/2.2);o+=(n*graos*.55+rng.normal(size=(h,w))*graos*.35)[...,None]*(1-.75*E)
    cv2.imwrite(out or f'out/{nome}.png',(np.clip(o,0,1)*255).astype(np.uint8)[:,:,::-1])
if __name__=='__main__':
    acaba(sys.argv[1],bruto=True,out=f'out/{sys.argv[1]}_b.png');acaba(sys.argv[1]);a,b=cv2.imread(f'out/{sys.argv[1]}_b.png'),cv2.imread(f'out/{sys.argv[1]}.png');cv2.imwrite('out/v.jpg',np.hstack([a,b]))
