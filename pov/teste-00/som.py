# trilha e efeitos próprios, sintetizados aqui (sem música de ninguém)
import numpy as np,subprocess
from scipy.signal import butter,sosfilt
SR=48000;FIM=56.6;N=int(FIM*SR);rng=np.random.default_rng(5)
v=np.frombuffer(subprocess.run('ffmpeg -v error -i voz-00.flac -f f32le -ar 48000 -ac 1 -'.split(),capture_output=True).stdout,np.float32).astype(float)
c=int(53.86*SR);v=v[:c].copy();f=int(.05*SR);v[-f:]*=np.linspace(1,0,f);voz=np.zeros(N);voz[:len(v)]=v
sos=lambda t,fq,o=2:butter(o,fq,t,fs=SR,output='sos');tt=lambda d:np.arange(int(d*SR))/SR;hz=lambda m:440*2**((m-69)/12)
E=np.zeros((N,2));M=np.zeros((N,2))
def poe(B,q,s,g=1,pan=0):
    i=int(q*SR);s=s[:max(0,N-i)]*g;B[i:i+len(s),0]+=s*(1-max(0,pan));B[i:i+len(s),1]+=s*(1+min(0,pan))
def env(n,a,r):e=np.ones(n);A,R=int(a*SR),int(r*SR);e[:A]=np.linspace(0,1,A)**2;e[-R:]*=np.linspace(1,0,R)**1.5;return e
def acorde(a,b,ms,g,br=700):
    t=tt(b-a)
    for ch,det in((-.5,.997),(.5,1.003)):
        s=sum(np.sin(2*np.pi*hz(m)*det*t+k)+.45*np.sin(4*np.pi*hz(m)*det*t+.3*np.sin(.5*t+k))+.2*np.sin(6*np.pi*hz(m)*t) for k,m in enumerate(ms))
        poe(M,a,sosfilt(sos('low',br),s*(1+.12*np.sin(2*np.pi*.23*t+ch)))*env(len(t),1.2,1.2),g,ch)
def baque(q,g=.8,f0=95):t=tt(1.4);poe(E,q,np.sin(2*np.pi*np.cumsum(38+f0*np.exp(-t*16))/SR)*np.exp(-t*3.4),g)
def coracao(q,g=.35):
    for d,k in((0,1),(.24,.7)):t=tt(.3);poe(E,q+d,np.sin(2*np.pi*np.cumsum(42+40*np.exp(-t*30))/SR)*np.exp(-t*13),g*k)
def tic(q,g=.07,f=2600):t=tt(.05);poe(E,q,np.sin(2*np.pi*f*t)*np.exp(-t*130)+.5*sosfilt(sos('high',3000),rng.normal(size=len(t)))*np.exp(-t*220),g,.25)
def tecla(q,g=.3):
    for d,k in((0,1),(.075,.55)):t=tt(.06);poe(E,q+d,sosfilt(sos('band',[700,5200]),rng.normal(size=len(t)))*np.exp(-t*110)+.7*np.sin(2*np.pi*210*t)*np.exp(-t*90),g*k,.15)
def zum(q,d=.45,g=.12,sobe=True):t=tt(d);n=rng.normal(size=len(t));e=np.sin(np.pi*(t/d)**(1.8 if sobe else .6))**2;poe(E,q,sosfilt(sos('band',[350,2600]),n)*e,g)
def sobe(a,b,g=.12):t=tt(b-a);u=t/(b-a);f=180*2**(2.2*u);poe(E,a,(np.sin(2*np.pi*np.cumsum(f)/SR)*.5+sosfilt(sos('band',[600,5000]),rng.normal(size=len(t)))*.6)*u**2.4,g)
def sino(q,m,g=.1,d=1.8):t=tt(d);poe(E,q,(np.sin(2*np.pi*hz(m)*t)+.35*np.sin(2*np.pi*hz(m)*2.76*t)*np.exp(-t*5))*np.exp(-t*3.2)*np.minimum(1,t*300),g)
def gente(a,b,g,f=(250,1500)):
    t=tt(b-a);n=sosfilt(sos('band',f),rng.normal(size=len(t)));m=sosfilt(sos('low',5),rng.normal(size=len(t)));m=np.clip(.6+m/m.std()*.35,.1,1.6);poe(E,a,n*m*env(len(t),.12,.15),g)
# música: grave de suspense, abre nos números e volta a fechar
acorde(0,15.2,(33,45,52,57),.022);acorde(14.2,26.9,(29,41,48,56),.024);acorde(26.6,31.6,(33,45,57,60,64),.022,1300);acorde(31,41.9,(26,41,45,50,53),.019,900);acorde(41.3,46.5,(29,41,48,53,57,60),.022,1300);acorde(46,51.2,(28,40,47,52,55),.026,500);acorde(50.8,56.6,(33,45,52,57,60),.024,1100)
for q in np.arange(.5,11.6,1.0):tic(q,.05 if q>2 else .1)
baque(0,.5);tecla(1.72,.25);zum(5.35,.3,.07)
for k in range(9):tic(5.8+k*.12,.09,1500+110*k)
zum(7.75,.35,.1);baque(8.05,.45);zum(11.6,.3,.09);gente(11.8,12.95,.02,(300,900));zum(12.75,.3,.09);gente(12.95,14.7,.05)
for q in(13.25,13.9):sino(q,96,.03,.5)
zum(14.5,.35,.1);baque(14.85,.4);zum(16.4,.3,.08);baque(16.7,.25)
zum(19.7,.3,.08);[sino(q,m,.07,.5) for q,m in((20.95,100),(21.1,103),(21.42,98))]
for q in np.arange(22.2,28.0,.92):coracao(q,.28)
tecla(23.5,.45);tecla(26.05,.5);sobe(25.0,26.62,.10);baque(26.66,.85);sino(26.66,81,.09)
zum(28.12,.5,.07,False);sobe(28.4,29.42,.13);baque(29.44,1.0);[sino(29.44+k*.07,m,.09) for k,m in enumerate((69,76,81,88))]
zum(30.95,.4,.1);gente(31.2,39.1,.03);zum(35.0,.3,.07);zum(38.95,.35,.08);baque(39.2,.6)
for q in(39.5,40.3,41.05):coracao(q,.33)
zum(41.4,.3,.08)
for k in range(16):tic(42.0+k*.2,.05,1700+60*k)
baque(46.2,.7);t=tt(.5);sino(46.75,76,.10,.7);sino(46.9,72,.10,.9);baque(50.13,1.0)
zum(50.75,.4,.1);sobe(51.9,55.2,.10);baque(55.25,.6);sino(55.25,81,.06)
# a música abaixa quando tem fala
r=np.sqrt(sosfilt(sos('low',6),voz**2).clip(0));duck=1-.45*np.clip(r/.05,0,1)
X=M*duck[:,None]*1.0+E*(1-.25*np.clip(r/.05,0,1))[:,None]
sw=sosfilt(sos('high',75),voz);sw=sw/np.sqrt((sw[np.abs(sw)>.01]**2).mean())*.125
X=X*.62+sw[:,None];X[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]
X=np.tanh(X*1.05)/1.05;(X*32767/ max(1,np.abs(X).max()/.97)).astype('<i2').tofile('mix.raw')
subprocess.run('ffmpeg -y -v error -f s16le -ar 48000 -ac 2 -i mix.raw -af loudnorm=I=-14:TP=-1.2:LRA=9 -ar 48000 mix.wav'.split())
