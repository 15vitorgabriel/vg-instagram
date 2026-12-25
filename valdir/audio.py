import numpy as np,json,subprocess,sys
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000
raw=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voz-01.flac','-f','f32le','-ar',str(SR),'-ac','1','-'],capture_output=True).stdout,np.float32).astype(np.float64)
# trechos de cada frase no original: lista de (início,fim,nº de palavras)
S=[[(0,1.37,4)],[(1.69,5.05,10),(5.32,6.40,3)],[(6.94,8.35,5)],[(8.97,9.46,3)],[(10.04,11.07,3)],[(11.70,12.72,4),(13.07,13.58,1),(13.77,14.22,2)],[(14.87,16.10,3)],[(16.50,17.25,4)],[(17.82,18.77,4)],[(19.18,21.25,6)],[(21.86,22.65,3),(22.95,23.91,4)],[(24.33,26.10,5)],[(26.77,27.36,2)],[(27.97,29.31,6)],[(29.85,30.48,2),(30.78,31.93,5)],[(32.46,34.0,5)],[(34.52,35.57,4)],[(36.22,36.83,2),(37.2,38.27,5)],[(38.97,39.96,5)],[(40.65,41.38,2),(41.56,43.66,8),(43.89,44.42,2)],[(45.14,46.13,4),(46.53,47.24,1)],[(47.81,48.50,3)],[(49.04,49.45,1),(49.94,50.53,3)],[(51.16,51.92,2),(52.1,53.04,4)],[(53.80,54.54,3)],[(55.23,56.50,6)],[(57.22,58.57,5)],[(59.36,60.02,3)],[(60.53,61.52,3)],[(62.32,63.42,4)]]
FR=json.load(open('frases.json'));assert len(S)==len(FR)
S=[[(s[0][0],s[0][1],len(f.split()))] if len(s)==1 else s for s,f in zip(S,FR)]
for s,f in zip(S,FR):assert sum(x[2] for x in s)==len(f.split()),(f,s)
VEL=1.07;GAP={0:.05,3:.42,4:.35,5:.12,6:.2,8:.18,11:.12,12:.35,13:1.75,14:.18,15:.12,16:1.35,17:.45,18:1.55,19:.2,20:.5,21:.12,22:.45,24:.75,25:.08,26:.45,27:1.15,28:.35}
def estica(x):
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={VEL}','-f','f32le','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout
    return np.frombuffer(p,np.float32).astype(np.float64)
t=.35;F=[];pecas=[]
for i,s in enumerate(S):
    a0,b0=s[0][0],s[-1][1]
    a=max(0,int((a0-.035)*SR));b=min(len(raw),int((b0+.07)*SR));x=raw[a:b].copy()
    n=int(.012*SR);x[:n]*=np.linspace(0,1,n);n=int(.055*SR);x[-n:]*=np.linspace(1,0,n)**1.5
    x=estica(x);pecas.append((t-.035,x));ps=FR[i].split();w=[];k=0
    for(u,v,m)in s:
        L=[len(p)+1.5 for p in ps[k:k+m]];c=u
        for l in L:w.append(t+(c-a0)/VEL);c+=l/sum(L)*(v-u)
        k+=m
    e=t+(b0-a0)/VEL;F.append(dict(s=round(t,3),e=round(e,3),p=[round(q,3) for q in w]));t=e+GAP.get(i,.26)
fim=round(F[-1]['e']+2.75,2);json.dump(dict(frases=F,fim=fim),open('tempos.json','w'));open('tempos.js','w').write('window.TEMPOS='+json.dumps(dict(frases=F,fim=fim)))
print('duração',fim)
if len(sys.argv)<2:sys.exit()
P=json.load(open('planos.json'))+[fim]
N=int(fim*SR);rng=np.random.default_rng(7);T=np.arange(N)/SR
voz=np.zeros(N)
for q,x in pecas:i=max(0,int(q*SR));voz[i:i+len(x)]+=x[:N-i]
sos=lambda k,f,o=2:butter(o,f,k,fs=SR,output='sos')
voz=sosfilt(sos('high',75),voz);voz+=.25*sosfilt(sos('high',3500),voz)
r=np.sqrt(np.mean(voz[np.abs(voz)>.02]**2));voz*=.17/r;voz=np.tanh(voz*1.25)/1.25
fx=np.zeros(N);mus=np.zeros(N)
def poe(b,q,x,g=1):
    i=int(q*SR)
    if i<0 or i>=N:return
    x=x[:N-i];b[i:i+len(x)]+=x*g
hz=lambda m:440*2**((m-69)/12)
def env(n,a,d):e=np.ones(n);A=max(1,int(a*SR));D=max(1,int(d*SR));e[:A]*=np.linspace(0,1,min(A,n))[:n];e[-D:]*=np.linspace(1,0,D);return e
BT=1/1.9 # tempo da batida (a mesma da imagem)
MEL=[(76,1),(76,.5),(74,.5),(72,1),(71,1),(72,.5),(74,.5),(76,1),(69,2),(77,1),(77,.5),(76,.5),(74,1),(72,1),(71,.5),(72,.5),(71,1),(64,2)]
AC=[(45,57,60,64),(45,57,60,64),(41,57,60,65),(41,57,60,65),(38,57,62,65),(38,57,62,65),(40,56,59,64),(40,56,59,64)]
def sanfona(m,d):
    n=int(d*SR);t=np.arange(n)/SR;y=0
    for dt in(-.09,.0,.1):f=hz(m+dt);y=y+sum(np.sin(2*np.pi*f*h*t+h)/h**1.15 for h in range(1,9))
    return y/6*env(n,.03,.06)*(1+.12*np.sin(2*np.pi*5.5*t))
def kick():n=int(.28*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*32))))*np.exp(-t*13)
def caixa():n=int(.2*SR);t=np.arange(n)/SR;return (rng.normal(0,.5,n)*np.exp(-t*20)+.6*np.sin(2*np.pi*190*t)*np.exp(-t*26))
def prato():n=int(.9*SR);t=np.arange(n)/SR;return sosfilt(sos('high',5000),rng.normal(0,.5,n))*np.exp(-t*5)
def tom(f):n=int(.35*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(f*t+f*.04*(1-np.exp(-t*20))))*np.exp(-t*9)
def sofrencia(D):
    n=int(D*SR);y=np.zeros(n+SR*3);q=0;i=0
    while q<D:
        m,b=MEL[i%len(MEL)];x=sanfona(m,b*BT*.96);j=int(q*SR);y[j:j+len(x)]+=x*.55;q+=b*BT;i+=1
    k=0
    while k*BT<D:
        c=AC[(k//2)%8];j=int(k*BT*SR);x=kick();y[j:j+len(x)]+=x*.95
        nb=int(BT*.8*SR);t=np.arange(nb)/SR;f=hz(c[0]);b=(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t))*env(nb,.01,.08);y[j:j+nb]+=b*.5
        j2=j+int(BT/2*SR);x=sum(sanfona(m,BT*.3) for m in c[1:]);y[j2:j2+len(x)]+=x*.16
        if k%2:x=caixa();y[j:j+len(x)]+=x*.35
        k+=1
    return y[:n]
sf=sofrencia(P[3]+.2);z=lambda a,b:(int(a*SR),int(b*SR))
ab=sosfilt(sos('low',420,3),sf)*1.25
for(a,b,x,g)in[(0,P[1],ab,.22),(P[1],P[2],np.tanh(sf*1.1),.3),(P[2],P[3],ab,.24)]:
    i,j=z(a,b);s=x[i:j]*g;n=int(.012*SR);s[:n]*=np.linspace(0,1,n);s[-n:]*=np.linspace(1,0,n);mus[i:j]+=s
i,j=z(P[3],P[8]);ab2=sosfilt(sos('low',330,3),sofrencia(P[8]+.2))[i:j]*.3;ab2[-9600:]*=np.linspace(1,0,9600);mus[i:j]+=ab2
# trilha sorrateira (pizzicato) por baixo do resto
def pizz(m,d=.4):n=int(d*SR);t=np.arange(n)/SR;f=hz(m);return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(7+h*4))/h for h in range(1,6))*env(n,.002,.02)
LIN=[45,None,52,None,51,None,52,None,45,57,52,None,50,49,48,47];AGU=[None,None,72,None,None,71,72,None,None,None,76,75,None,None,69,None]
def sorrateira(a,b,g=.13):
    q=a;k=0;st=BT/2
    while q<b-.1:
        for l,gg in((LIN,1),(AGU,.55)):
            m=l[k%16]
            if m:poe(mus,q,pizz(m),g*gg)
        q+=st;k+=1
sorrateira(P[8]+.05,P[13]-.05);sorrateira(P[17],P[18],.12);sorrateira(P[20],P[21]-.35);sorrateira(P[23],P[28]-.1);sorrateira(P[33],P[34],.1)
# flauta: a mesma melodia, tocada por quem não sabe
def flauta(m,d,ruim):
    n=int(d*SR);t=np.arange(n)/SR;des=rng.uniform(-.75,.75)*ruim;f=hz(m+des)*(1+.013*ruim*np.sin(2*np.pi*(4+rng.random()*3)*t)+.05*ruim*np.exp(-t*14)*rng.choice([-1,1]))
    ph=2*np.pi*np.cumsum(f)/SR;y=np.sin(ph)+.28*np.sin(2*ph)+.1*np.sin(3*ph)
    if rng.random()<.3*ruim:c=n//2;y[c:]=.75*np.sin(ph[c:]*2.04)+.35*np.sin(ph[c:]*3.1)
    return (y+sosfilt(sos('band',[1500,6000]),rng.normal(0,.55,n))*.9)*env(n,.04,.05)
q=P[13]+.05;i=0
while q<P[17]-.1:
    m,b=MEL[i%len(MEL)];d=b*BT*.9;alto=q>F[13]['e'];poe(fx,q,flauta(m+(0 if alto else 0),min(d,P[17]-q),.6 if q<P[14] else 1.0),.2 if alto else .085);q+=b*BT;i+=1
# coral: onze vozes, cada uma no seu tom
def coral(D,mel,ruim=1,vo=11):
    n=int(D*SR);y=np.zeros(n)
    for v in range(vo):
        q=rng.uniform(0,.09);i=0;base=rng.uniform(-.6,.6)*ruim+(-12 if v%4==3 else 0);fm=rng.choice([1,1.08,.93])
        while q<D-.05:
            m,b=mel[i%len(mel)];d=min(b*BT*rng.uniform(.95,1.1),D-q);k=int(d*SR)
            if k<900:break
            t=np.arange(k)/SR;f=hz(m-5+base+rng.uniform(-.35,.35)*ruim)*(1+.02*np.sin(2*np.pi*rng.uniform(5,6.6)*t+v)-.06*np.exp(-t*12))
            ph=2*np.pi*np.cumsum(f)/SR;f0=f.mean();s=np.zeros(k)
            for h in range(1,14):
                fh=f0*h;g=np.exp(-((fh-820*fm)/210)**2)+.6*np.exp(-((fh-1250*fm)/260)**2)+.22*np.exp(-((fh-2900)/500)**2)+.12/h;s+=g*np.sin(h*ph+v)
            j=int(q*SR);k=min(k,n-j);y[j:j+k]+=(s*env(len(s),.05,.07))[:k];q+=b*BT;i+=1
    return y/vo*env(n,.02,.12)
REV=rng.normal(0,1,int(.9*SR))*np.exp(-np.arange(int(.9*SR))/SR*6);REV/=np.sqrt((REV**2).sum())
def sala(x,m=.35):return np.concatenate([x,np.zeros(len(REV)-1)])+m*fftconvolve(x,REV)
c=coral(P[20]-P[19]+.0,MEL);i0=int((F[16]['e']-P[19])*SR);g=np.full(len(c),.16);g[i0:]=.62;g=np.convolve(g,np.ones(4800)/4800,'same');poe(fx,P[19],sala(c*g),1)
c=coral(P[22]-P[21]+.0,MEL[9:]);i0=int((F[18]['e']-P[21])*SR);g=np.full(len(c),.2);g[i0:]=.7;g=np.convolve(g,np.ones(4800)/4800,'same');poe(fx,P[21],sala(c*g,.2),1)
c=sosfilt(sos('low',700),coral(P[23]-P[22],MEL));poe(fx,P[22],c,.35)
qf=P[35]+.55*(fim-P[35]);poe(fx,qf,sala(coral(fim-qf-.12,[(77,6)],1.1)),.85)
poe(fx,qf-.02,prato(),.12)
# batidas na porta, no mesmo instante da mão
def toc():n=int(.13*SR);t=np.arange(n)/SR;return (np.sin(2*np.pi*165*t)+.6*np.sin(2*np.pi*310*t)+.35*rng.normal(0,1,n)*np.exp(-t*90))*np.exp(-t*42)
for k in(6,23):
    for i in range(5):
        q=(i+.5)/3.4
        if q<1.6 and P[k]+q<P[k+1]-.05:poe(fx,P[k]+q,toc(),.34 if k==6 else .28)
def porta():n=int(.5*SR);t=np.arange(n)/SR;f=260+160*t+30*np.sin(2*np.pi*13*t);return sosfilt(sos('band',[300,2600]),np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*env(n,.08,.2))*.4
poe(fx,P[7]-.1,porta(),.12);poe(fx,P[24]-.1,porta(),.12)
# geladeira
n=int((P[23]-P[20])*SR);t=np.arange(n)/SR;poe(fx,P[20],(np.sin(2*np.pi*60*t)+.5*np.sin(2*np.pi*120*t)+.2*np.sin(2*np.pi*180*t))*env(n,.1,.1),.035)
n=int(.16*SR);t=np.arange(n)/SR;poe(fx,P[21]-.22,(rng.normal(0,.4,n)*np.exp(-t*45)+np.sin(2*np.pi*95*t)*np.exp(-t*30)),.4)
# olho arregalado: silêncio e um "tim"
for q in(P[16]+.02,P[22]+.12):
    n=int(.5*SR);t=np.arange(n)/SR;poe(fx,q,np.sin(2*np.pi*1900*t)*np.exp(-t*12),.05)
# caminhão, passarinho, caixa no chão
n=int((P[29]-P[28])*SR);t=np.arange(n)/SR;f=38+22*(t/t[-1])**1.5;m=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.6+rng.normal(0,.5,n);poe(fx,P[28],sosfilt(sos('low',380),m)*env(n,.05,.35),.3)
for q0 in(.12,.62,1.15,1.45):
    if P[29]+q0<P[30]-.2:
        for j in range(3):
            n=int(.075*SR);t=np.arange(n)/SR;poe(fx,P[29]+q0+j*.1,np.sin(2*np.pi*(3100+j*250+2500*t*(1-t/.075))*t)*env(n,.01,.03),.055)
u=P[31]+.2*(P[32]-P[31]);n=int(.3*SR);t=np.arange(n)/SR;poe(fx,u,np.sin(2*np.pi*62*t)*np.exp(-t*14)+rng.normal(0,.35,n)*np.exp(-t*40),.5)
# bateria: cada golpe junto com o braço
bt=np.zeros(N);k=int(np.ceil((13*P[32]-np.pi/2)/np.pi))
while True:
    q=(np.pi/2+k*np.pi)/13
    if q>P[35]-.05:break
    s=[kick()*1.1,tom(210),caixa(),tom(150),kick()*1.1,caixa(),tom(250),tom(120)][k%8]
    poe(bt,q,s,.62)
    if k%4==0:poe(bt,q,prato(),.3)
    k+=1
i=int(P[33]*SR);m=np.zeros(N);m[:i]=bt[:i];fora=bt.copy();fora[:i]=0;fx+=np.tanh(m)*.4+sosfilt(sos('low',360,3),fora)*.42
n=int(.62*SR);t=np.arange(n)/SR;poe(fx,P[34]+.12,(np.sin(2*np.pi*425*t))*env(n,.01,.02),.07)
# mistura: som abaixa quando a voz fala
e=np.convolve(np.abs(voz),np.ones(2400)/2400,'same');du=np.clip(e/.045,0,1);du=np.convolve(du,np.ones(7200)/7200,'same')
mix=voz+(mus*.9+fx)*(1-.5*du)
mix=np.tanh(mix*1.05);mix[-3000:]*=np.linspace(1,0,3000);mix[:400]*=np.linspace(0,1,400)
mix*=.93/np.abs(mix).max()
(mix*32767).astype(np.int16).tofile('mix.raw');subprocess.run(['ffmpeg','-y','-v','error','-f','s16le','-ar',str(SR),'-ac','1','-i','mix.raw','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar','48000','mix.wav'])
for a,b in zip(P[:-1],P[1:]):
    i,j=z(a,b);R=lambda x:20*np.log10(np.sqrt(np.mean(x[i:j]**2))+1e-6);print(f'{a:6.2f} voz {R(voz):6.1f} resto {R((mix-voz)):6.1f}')
