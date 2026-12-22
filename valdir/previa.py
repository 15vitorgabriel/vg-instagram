import sys,io,time,base64,numpy as np,cv2
from playwright.sync_api import sync_playwright
from cap import abre
with sync_playwright() as pw:
    b,p=abre(pw,8123);i=p.evaluate('info');pl=i['planos']+[i['FIM']];print('fim',i['FIM'],'planos',len(i['planos']))
    q=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 and sys.argv[2] else range(len(i['planos']))
    fr=float(sys.argv[3]) if len(sys.argv)>3 else .6
    ims=[];t0=time.time()
    for k in q:
        t=pl[k]+(pl[k+1]-pl[k])*fr
        im=cv2.imdecode(np.frombuffer(base64.b64decode(p.evaluate('t=>jpg(t)',t).split(',')[1]),np.uint8),1)
        cv2.imwrite(f'prev/p{k}.jpg',im);im=cv2.resize(im,(270,480),interpolation=cv2.INTER_AREA);cv2.putText(im,str(k),(6,24),0,.8,(0,0,255),2);ims.append(im)
    print('s/quadro',(time.time()-t0)/len(ims))
    c=9;
    while len(ims)%c:ims.append(np.zeros((480,270,3),np.uint8))
    cv2.imwrite(sys.argv[1],np.vstack([np.hstack(ims[r:r+c]) for r in range(0,len(ims),c)]))
