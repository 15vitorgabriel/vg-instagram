# Caixa de sons do Valdir Resolve (tudo sintetizado aqui, sem direitos de ninguém)
import numpy as np,json,subprocess
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;rng=np.random.default_rng(11)
sos=lambda k,f,o=2:butter(o,f,k,fs=SR,output='sos');hz=lambda m:440*2**((m-69)/12);tt=lambda d:np.arange(int(d*SR))/SR
def env(n,a,d):e=np.ones(n);A=min(n,max(1,int(a*SR)));D=min(n,max(1,int(d*SR)));e[:A]*=np.linspace(0,1,A);e[-D:]*=np.linspace(1,0,D);return e
def ruido(n):return rng.normal(0,1,n)
def kick():t=tt(.28);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*32))))*np.exp(-t*13)
def caixa():t=tt(.2);return .5*ruido(len(t))*np.exp(-t*20)+.6*np.sin(2*np.pi*190*t)*np.exp(-t*26)
def tom(f):t=tt(.35);return np.sin(2*np.pi*(f*t+f*.04*(1-np.exp(-t*20))))*np.exp(-t*9)
def prato(d=.9,k=5):t=tt(d);return sosfilt(sos('high',5000),.5*ruido(len(t)))*np.exp(-t*k)
def pizz(m,d=.4):t=tt(d);f=hz(m);return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(7+h*4))/h for h in range(1,6))*env(len(t),.002,.02)
def sininho(m,d=1.1):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*4)+.45*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*8)+.2*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*15))*env(len(t),.002,.05)
def guizo():t=tt(.12);return sosfilt(sos('band',[5500,11000]),ruido(len(t)))*np.exp(-t*32)
def cravo(m,d=.5):t=tt(d);f=hz(m);return sum(np.sin(2*np.pi*f*h*t+h)*np.exp(-t*(4+h*.9))/h**.7 for h in range(1,12))*.4*env(len(t),.002,.03)
_n=int(.9*SR);REV=ruido(_n)*np.exp(-np.arange(_n)/SR*6);REV/=np.sqrt((REV**2).sum())
def sala(x,m=.3):return np.concatenate([x,np.zeros(len(REV)-1)])+m*fftconvolve(x,REV)
class Faixa:
    def __init__(s,N):s.b=np.zeros(N);s.N=N
    def poe(s,q,x,g=1):
        i=int(q*SR)
        if i<0:x=x[-i:];i=0
        if i>=s.N:return
        x=x[:s.N-i];s.b[i:i+len(x)]+=x*g
def corta(voz,S,FR,VEL,GAP,pad,fimx,gp=.24):
    raw=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',voz,'-f','f32le','-ar',str(SR),'-ac','1','-'],capture_output=True).stdout,np.float32).astype(np.float64)
    S=[[(s[0][0],s[0][1],len(f.split()))] if len(s)==1 else s for s,f in zip(S,FR)];assert len(S)==len(FR)
    t=pad;F=[];P=[]
    for i,s in enumerate(S):
        assert sum(x[2] for x in s)==len(FR[i].split()),FR[i]
        a0,b0=s[0][0],s[-1][1];x=raw[max(0,int((a0-.035)*SR)):int((b0+.07)*SR)].copy();n=int(.012*SR);x[:n]*=np.linspace(0,1,n);n=int(.055*SR);x[-n:]*=np.linspace(1,0,n)**1.5
        x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={VEL}','-f','f32le','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout,np.float32).astype(np.float64)
        P.append((t-.035,x));ps=FR[i].split();w=[];k=0
        for u,v,m in s:
            L=[len(p)+1.5 for p in ps[k:k+m]];c=u
            for l in L:w.append(t+(c-a0)/VEL);c+=l/sum(L)*(v-u)
            k+=m
        e=t+(b0-a0)/VEL;F.append(dict(s=round(t,3),e=round(e,3),p=[round(q,3) for q in w]));t=e+GAP.get(i,gp)
    fim=round(F[-1]['e']+fimx,2);d=dict(frases=F,fim=fim);json.dump(d,open('tempos.json','w'));open('tempos.js','w').write('window.TEMPOS='+json.dumps(d));return P,F,fim
def fecha(pecas,resto,N,saida,P):
    v=Faixa(N)
    for q,x in pecas:v.poe(q,x)
    voz=sosfilt(sos('high',75),v.b);voz+=.25*sosfilt(sos('high',3500),voz);voz*=.17/np.sqrt(np.mean(voz[np.abs(voz)>.02]**2));voz=np.tanh(voz*1.25)/1.25
    e=np.convolve(np.abs(voz),np.ones(2400)/2400,'same');du=np.convolve(np.clip(e/.045,0,1),np.ones(7200)/7200,'same')
    mix=np.tanh((voz+resto*(1-.5*du))*1.05);mix[-3000:]*=np.linspace(1,0,3000);mix[:400]*=np.linspace(0,1,400);mix*=.93/np.abs(mix).max()
    (mix*32767).astype(np.int16).tofile('mix.raw');subprocess.run(['ffmpeg','-y','-v','error','-f','s16le','-ar',str(SR),'-ac','1','-i','mix.raw','-af','loudnorm=I=-14:TP=-1.5:LRA=9,aresample=192000,alimiter=limit=0.76:attack=2:release=60:level=disabled,aresample=48000',saida])
    for k,(a,b) in enumerate(zip(P[:-1],P[1:])):
        i,j=int(a*SR),int(b*SR);R=lambda x:20*np.log10(np.sqrt(np.mean(x[i:j]**2))+1e-6);print(f'{k:2d} {a:6.2f} voz {R(voz):6.1f} resto {R(mix-voz):6.1f}')
