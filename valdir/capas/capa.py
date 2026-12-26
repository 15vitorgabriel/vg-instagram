# python3 capas/capa.py saida.jpg NN:t:dx:dy:zoom:"LINHA|LINHA*" ...   (t = segundos do vídeo, ou pK.f = plano K, fração f; * = linha amarela)
import sys,os,base64,numpy as np,cv2;sys.path.insert(0,'/home/claude/valdir')
from playwright.sync_api import sync_playwright
from cap import abre
JS='''([t,dx,dy,z,tit])=>{const i=window.info,pl=[...i.planos,i.FIM];if(typeof t==='string'){const[k,f]=t.slice(1).split('.');t=pl[+k]+(pl[+k+1]-pl[+k])*(+('.'+f))}
window.limpo=true;const W=1080,H=1920;window.antes=null;window.jpgCapa=null;window.vista=[dx,dy,z];window.quadro(t);
const cv=document.querySelector('canvas'),x=cv.getContext('2d');
if(tit){const L=tit.split('|').map(s=>({s:s.replace('*',''),a:s.includes('*')}));x.save();x.lineJoin='round';x.textAlign='center';x.textBaseline='alphabetic';let y=300;
 const M=L.map(l=>{x.font='800 100px Poppins';const fs=Math.min(l.a?230:190,930/x.measureText(l.s).width*100);return fs});
 const g=x.createLinearGradient(0,0,0,900);g.addColorStop(0,'rgba(10,8,20,.12)');g.addColorStop(1,'rgba(10,8,20,0)');x.fillStyle=g;x.fillRect(0,0,W,900);
 L.forEach((l,k)=>{const fs=M[k];y+=fs*.78;x.font=`800 ${fs}px Poppins`;x.lineWidth=fs*.2;x.strokeStyle='#17110d';x.strokeText(l.s,W/2,y+fs*.05);x.strokeText(l.s,W/2,y);x.fillStyle=l.a?'#ffd22e':'#fff';x.fillText(l.s,W/2,y);y+=fs*.24});x.restore()}
return cv.toDataURL('image/jpeg',.94)}'''
sai=sys.argv[1];ims=[]
with sync_playwright() as pw:
    for k,a in enumerate(sys.argv[2:]):
        n,t,dx,dy,z,tit=(a.split(':',5)+['']*6)[:6];os.chdir(f'/home/claude/valdir/capas/w/{n}');b,p=abre(pw,8600+k+os.getpid()%300)
        d=p.evaluate(JS,[t if t[0]=='p' else float(t),float(dx or 0),float(dy or 0),float(z or 1),tit]);raw=base64.b64decode(d.split(',')[1]);b.close()
        if tit and '--fim' in os.environ.get('MODO',''):open(f'/home/claude/valdir/capas/fim/{n}.jpg','wb').write(raw)
        im=cv2.imdecode(np.frombuffer(raw,np.uint8),1);ims.append(cv2.resize(im,(324,576),interpolation=cv2.INTER_AREA));print(n,'ok',flush=True)
os.chdir('/home/claude/valdir');c=6
while len(ims)%c and len(ims)>c:ims.append(np.zeros_like(ims[0]))
cv2.imwrite(sai,np.vstack([np.hstack(ims[r:r+c]) for r in range(0,len(ims),c)]))
