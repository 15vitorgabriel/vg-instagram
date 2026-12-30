import cv2,numpy as np,subprocess,sys,json
from PIL import Image,ImageDraw,ImageFont
W,H,FPS,FIM=1920,1080,30,56.6
# início, imagem, (x,y,zoom) no começo e no fim; x,y = centro de 0 a 1
P=[(0,'quarto',(.52,.52,1.0),(.60,.60,1.28)),(1.93,'onze',(.5,.5,1.0),(.5,.42,1.22)),(5.62,'nove',(.5,.5,1.18),(.5,.5,1.0)),(7.98,'esposa',(.55,.55,1.0),(.45,.52,1.14)),(11.78,'chefe',(.52,.6,1.08),(.52,.64,1.13)),(12.93,'amigos',(.5,.5,1.06),(.5,.46,1.18)),(14.72,'espelho',(.5,.55,1.0),(.5,.5,1.3)),(16.58,'microfone',(.45,.45,1.18),(.55,.55,1.05)),(19.93,'aluguel',(.5,.45,1.0),(.52,.58,1.14)),(22.08,'tela11',(.5,.5,1.0),(.5,.46,1.34)),(26.62,'tela4',(.48,.52,1.12),(.47,.56,1.32)),(29.42,'tela19',(.5,.5,1.16),(.5,.5,1.0)),(31.18,'almoco',(.5,.5,1.0),(.5,.44,1.2)),(35.2,'dono',(.5,.45,1.0),(.47,.38,1.18)),(39.15,'dolado',(.5,.5,1.0),(.46,.56,1.09)),(41.6,'dinheiro',(.35,.55,1.16),(.62,.5,1.08)),(46.15,'email',(.5,.5,1.0),(.5,.45,1.32)),(50.98,'aqui',None,None)]
INI=[p[0] for p in P]+[FIM];im={k:cv2.imread(f'out/{k}.jpg') for _,k,_,_ in P}
F=[("São duas da manhã.",[(0,1.17,4)]),("O seu vídeo tem onze visualizações.",[(2.06,2.64,3),(3.01,3.18,1),(3.48,4.89,2)]),("Nove são suas.",[(5.75,6.13,1),(6.53,7.13,2)]),
("Faz três meses que você esconde isso da sua esposa, do seu chefe e dos seus amigos.",[(8.13,11.41,10),(11.91,12.66,3),(13.03,13.86,4)]),("Um canal sem o seu rosto, sem o seu nome, sem a sua voz.",[(14.85,16.32,6),(16.68,17.57,4),(17.94,19.18,4)]),
("O dinheiro do aluguel já foi nele.",[(20.09,21.36,7)]),("Você atualiza a tela.",[(22.22,23.13,4)]),("Onze.",[(24.05,24.3,1)]),("Atualiza de novo.",[(25.21,25.92,3)]),("Quatro mil.",[(26.76,27.22,2)]),("Você pisca.",[(28.06,28.67,2)]),("Dezenove mil.",[(29.51,30.43,2)]),
("Amanhã, no almoço, o seu chefe vai mostrar esse vídeo para todo mundo.",[(31.3,32.18,3),(32.4,34.43,10)]),("E vai dizer que daria tudo para saber quem é o dono do canal.",[(35.3,36.04,4),(36.28,37.05,4),(37.27,38.49,6)]),("Você vai estar sentado do lado dele.",[(39.28,40.88,7)]),
("Em trinta dias, esse canal vai pagar mais do que o seu salário.",[(41.7,42.71,3),(43.3,45.36,10)]),("Em sessenta, um e-mail de três linhas vai cortar tudo.",[(46.25,46.95,2),(47.7,48.15,2),(48.35,49.21,3),(49.48,49.94,2),(50.13,50.4,1)]),("Se inscreve agora.",[(51.07,51.88,3)]),("Vai que o canal é este aqui.",[(52.75,53.88,7)])]
ft=ImageFont.truetype('pop.ttf',62);L=[]
for f,S in F:
    ps=f.split();w=[];i=0
    assert sum(k for *_,k in S)==len(ps),f
    for a,b,k in S:
        n=[len(p)+1.2 for p in ps[i:i+k]];c=a
        for p,m in zip(ps[i:i+k],n):w.append((p,c));c+=m/sum(n)*(b-a)
        i+=k
    fim=S[-1][1];B=[];cor=set();i=0
    for (a,b,k),nx in zip(S,S[1:]+[None]):
        i+=k
        if nx and nx[0]-b>.34:cor.add(i)
    b=[]
    for q,(p,t) in enumerate(w):
        b.append((p,t))
        if q+1 in cor and len(b)>1 and len(w)-q-1>1 or (p[-1]==',' and len(b)>1):B.append(b);b=[]
    if b:B.append(b)
    C=[]
    for b in B:
        n=len(' '.join(p for p,_ in b));m=max(1,int(np.ceil(n/34)))
        while len(b) and m>1: # divide em partes de tamanho parecido
            alvo=n/m;x=0;h=1
            while h<len(b)-1 and len(' '.join(p for p,_ in b[:h+1]))<=alvo+4:h+=1
            C.append(b[:h]);b=b[h:];n=len(' '.join(p for p,_ in b));m-=1
        C.append(b)
    B=C
    for q,b in enumerate(B):L.append((b[0][1]-.04,min(B[q+1][0][1]-.04,b[-1][1]+1.2) if q+1<len(B) else fim+.3,b))
cache={}
def leg(b,at):
    k=(b[0][1],at)
    if k not in cache:
        I=Image.new('RGBA',(W,150),(0,0,0,0));d=ImageDraw.Draw(I);sp=17;tw=sum(d.textlength(p,ft) for p,_ in b)+sp*(len(b)-1);x=(W-tw)/2
        for c in(0,1):
            X=x
            for j,(p,_) in enumerate(b):
                if c==0:d.text((X,75),p,(11,10,20),ft,'lm',stroke_width=9,stroke_fill=(11,10,20))
                else:d.text((X,75),p,(255,205,64) if j==at else (255,255,255),ft,'lm')
                X+=d.textlength(p,ft)+sp
        a=np.array(I).astype(np.float32);cache[k]=(a[:,:,2::-1]*(a[:,:,3:]/255),1-a[:,:,3:]/255)
    return cache[k]
Q=np.array(json.load(open('cantos.json')),np.float32)
def corte(src,x,y,z,inter=cv2.INTER_LINEAR):
    h,w=src.shape[:2];cw,ch=w/z,h/z;x=np.clip(x*w,cw/2,w-cw/2);y=np.clip(y*h,ch/2,h-ch/2);s=W/cw
    A=np.array([[s,0,W/2-x*s],[0,s,H/2-y*s]],np.float32);return cv2.warpAffine(src,A,(W,H),flags=inter),A
def quadro(t):
    k=max(i for i,a in enumerate(INI[:-1]) if t>=a-1e-6);a,n,p,q=P[k];u=(t-a)/(INI[k+1]-a)
    if n!='aqui':
        e=1-(1-u)**1.7;g=[p[i]+(q[i]-p[i])*e for i in range(3)]
        if n=='tela11':
            for c in(23.55,26.1):g[2]*=1+.02*np.exp(-max(0,t-c)*14)*(t>c)
        s=0
        for c,f in((26.62,16),(29.42,26),(50.13,12)):
            if 0<=t-c<.6:s=f*np.exp(-(t-c)*8)
        g[0]+=s*np.sin(t*91)/W;g[1]+=s*np.cos(t*77)/H;o,_=corte(im[n],*g)
    else: # a câmera entra na tela do notebook, que mostra a própria cena
        v=max(0,(t-51.5)/(55.25-51.5));v=min(1,v);v=v*v*(3-2*v);c=Q.mean(0);wz=Q[:,0].max()-Q[:,0].min();z1=2560/wz*1.02;z=np.exp(np.log(z1)*v);m=(1-1/z)/(1-1/z1)
        x=.5+(c[0]/2560-.5)*m;y=.5+(c[1]/1440-.5)*m;o,A=corte(im[n],x,y,z)
        on=im['onze'];de=np.array([[.05*2560,0],[.95*2560,0],[.95*2560,1440],[.05*2560,1440]],np.float32);pa=(Q@A[:,:2].T+A[:,2]).astype(np.float32)
        if z>1.15:
            G=cv2.getPerspectiveTransform(de,pa);sr=on
            if z<2.4:sr=cv2.GaussianBlur(on,(0,0),max(.01,2.0/z))
            r=cv2.warpPerspective(sr,G,(W,H),flags=cv2.INTER_AREA if z<3 else cv2.INTER_LINEAR);ms=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(ms,(pa*16).round().astype(int),255,cv2.LINE_AA,4);al=(ms/255.*min(1,(z-1.15)/.5))[...,None];o=(o*(1-al)+r*al).astype(np.uint8)
    if 28.1<=t<29.42: # piscada
        d=t-28.1;f=np.interp(d,[0,.16,.30,.46,.62,1.12,1.22,1.32],[0,1,1,.35,.35,1,1,1]);yy=np.arange(H)[:,None];xx=(np.arange(W)[None]-W/2)/(W/2);op=(1-f)*H*.62*(1-.55*xx**2);dist=np.abs(yy-H/2)-op;al=np.clip(dist/40+.5,0,1)[...,None] if f<1 else np.ones((H,W,1));o=(o*(1-al)+np.array([20,10,11])*al).astype(np.uint8)
    if 0<=t-29.42<.25:o=cv2.addWeighted(o,1,np.full_like(o,255),.6*(1-(t-29.42)/.25),0)

    for a,b,w in L:
        if a<=t<b:
            at=max([j for j,(_,s) in enumerate(w) if t>=s-.03] or [0]);c,m=leg(w,at);y=H-195;o[y:y+150]=(o[y:y+150]*m+c).astype(np.uint8);break
    return o
if __name__=='__main__':
    if sys.argv[1]=='ver':
        ts=[float(x) for x in sys.argv[3:]];I=[cv2.resize(quadro(t),(640,360),interpolation=cv2.INTER_AREA) for t in ts]
        while len(I)%4:I.append(np.zeros_like(I[0]))
        cv2.imwrite(sys.argv[2],np.vstack([np.hstack(I[i:i+4]) for i in range(0,len(I),4)]))
    else:
        f=subprocess.Popen(f'ffmpeg -y -v error -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -i mix.wav -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -preset medium -crf 18 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart -shortest tmp.mp4'.split(),stdin=subprocess.PIPE)
        for i in range(int(FIM*FPS)):f.stdin.write(quadro(i/FPS).tobytes())
        f.stdin.close();f.wait();import os;f.returncode==0 and os.rename('tmp.mp4',sys.argv[2]);print(f.returncode)
