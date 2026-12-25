# Efeitos e ritmos comuns (tudo sintetizado aqui). Uso: from efeitos import *; prep('05',GAP,...)
import sys,json,os
from som import *
import som
M=X=None;N=0;F=P=Z=None;fim=0;pecas=None
def prep(n,GAP={},pad=.3,fimx=3.,vel=1.12,gp=.4,ajuste=None):
    """corta a voz e grava os tempos; com argumento "t" para aqui"""
    global M,X,N,F,P,Z,fim,pecas
    d=json.load(open(f'fala-{n}.json'));FR,S=d['FR'],[[tuple(q) for q in s] for s in d['S']]
    if ajuste:ajuste(FR,S)
    json.dump(FR,open('frases.json','w'));open(f'src/fr{n}.js','w').write('export const FR='+json.dumps(FR,ensure_ascii=False)+';')
    pecas,F,fim=corta(f'voz-{n}.flac',S,FR,vel,GAP,pad,fimx,gp);N=int(fim*SR);M=Faixa(N);X=Faixa(N);P=[0]+[q['s']-.06 for q in F[1:]]+[fim]
    print('duração',fim)
    if 't' in sys.argv:sys.exit()
    Z=json.load(open('planos.json'))+[fim]
    sys._getframe(1).f_globals.update(M=M,X=X,N=N,F=F,P=P,Z=Z,fim=fim,pecas=pecas,CENAS=Z)
def e(i):return F[i]['e']
def final(saida='mix.wav',gm=1.):
    fecha(pecas,M.b*gm+X.b,N,saida,Z)
JB=[(4,1),(4,1),(4,2),(4,1),(4,1),(4,2),(4,1),(7,1),(0,1.5),(2,.5),(4,4),(5,1),(5,1),(5,1.5),(5,.5),(5,1),(4,1),(4,1),(4,.5),(4,.5),(4,1),(2,1),(2,1),(4,1),(2,2),(7,2)]
J=JB;BX=[0,0,0,0,5,0,2,7]
NF=[(7,3),(9,1),(7,2),(4,6),(7,3),(9,1),(7,2),(4,6),(14,4),(14,2),(11,6),(12,4),(12,2),(7,6)]
def jingle(a,b,g,bt=.27,ton=72,som=sininho):
    q=a;i=0
    while q<b-.05:
        n,d=J[i%len(J)];x=som(ton+n);k=int(min(len(x),(b-q+.15)*SR));M.poe(q,x[:k]*env(k,.001,min(.08,k/SR/3)),g);q+=d*bt;i+=1
    q=a;k=0
    while q<b-.05:
        M.poe(q,guizo(),g*(.9 if k%2==0 else .5))
        if k%2==0:M.poe(q,pizz(ton-24+BX[(k//4)%8]+(7 if k%4==2 else 0)),g*.75)
        q+=bt;k+=1
def sorrateira(a,b,g,st=.263,k0=0):
    L=[45,None,52,None,51,None,52,None,45,57,52,None,50,49,48,47];A=[None,None,72,None,None,71,72,None,None,None,75,75,None,None,68,None];q=a;k=k0
    while q<b-.1:
        for l,h in((L,1),(A,.55)):
            if l[k%16]:M.poe(q,pizz(l[k%16]),g*h)
        q+=st;k+=1
def badum(q,g=.6):X.poe(q,tom(190),g);X.poe(q+.13,tom(140),g);X.poe(q+.30,kick(),g);X.poe(q+.30,prato(.8,5),g*1.1)
def zum(q,d,f0,f1,g):t=tt(d);w=sosfilt(sos('band',[300,4200]),ruido(len(t)));X.poe(q,w*np.sin(np.pi*t/t[-1])**2,g)
def errado(q,g=.2): # campainha de resposta errada
    for k in(0,.13):t=tt(.1);f=138;X.poe(q+k,np.tanh(3*sum(np.sin(2*np.pi*f*h*t)/h for h in(1,2,3,5)))*env(len(t),.004,.02),g)
def carimbo(q,g=.5):t=tt(.16);X.poe(q,np.sin(2*np.pi*(80*t+7*(1-np.exp(-t*40))))*np.exp(-t*22)+.35*ruido(len(t))*np.exp(-t*70),g)
def numero(q,k):X.poe(q,sininho(76+[0,2,4,5,7][k],.9),.13);X.poe(q,sininho(88+[0,2,4,5,7][k],.6),.05)
def nhac(q,g=.4,agudo=1.): # mordida crocante
    for k in range(5):t=tt(.05);X.poe(q+k*.017+rng.uniform(0,.006),sosfilt(sos('band',[500*agudo,5200*agudo]),ruido(len(t)))*np.exp(-t*85),g*(1-.12*k))
def mastiga(a,b,g=.16,p=.24,ag=1.):
    q=a
    while q<b-.06:nhac(q,g*rng.uniform(.75,1.1),ag);q+=p
def risca(q,g=.3): # disco arranhado
    t=tt(.34);f=np.interp(t,[0,.09,.2,.34],[500,2300,700,180]);X.poe(q,sosfilt(sos('band',[300,5000]),np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.4+.6*ruido(len(t))*(.5+.5*np.sin(2*np.pi*np.cumsum(f*.5)/SR)))*env(len(t),.01,.06),g)
def garfada(q,g=.1):
    for f in(2700,4150,6100):t=tt(.35);X.poe(q,np.sin(2*np.pi*f*t)*np.exp(-t*16),g*.5)
def buzina(q,g=.14,d=.13,k=1.):
    t=tt(d);X.poe(q,np.tanh(2*(np.sin(2*np.pi*392*k*t)+np.sin(2*np.pi*494*k*t)))*env(len(t),.008,.03),g)
def papel(q,d=.3,g=.2):
    t=tt(d);X.poe(q,sosfilt(sos('high',2200),ruido(len(t)))*(rng.random(len(t)//240+1)**3).repeat(240)[:len(t)]*env(len(t),.01,.05),g)
def faisca(q,g=.12):t=tt(.1);X.poe(q,sosfilt(sos('high',1800),ruido(len(t)))*(rng.random(len(t)//120+1)>.55).repeat(120)[:len(t)]*np.exp(-t*18),g)
def grilo(a,b,g=.03):
    q=a
    while q<b-.2:
        for k in range(4):t=tt(.03);X.poe(q+k*.045,np.sin(2*np.pi*4300*t)*np.sin(np.pi*t/.03),g)
        q+=rng.uniform(.5,.75)
def ronco(q,d=1.1,g=.12,f=62):t=tt(d);s=sum(np.sin(2*np.pi*f*h*t)/h for h in(1,2,3,4))*(.55+.45*np.sin(2*np.pi*23*t));X.poe(q,sosfilt(sos('low',700),s+.5*ruido(len(t)))*np.sin(np.pi*t/d)**1.5,g)
def motor(q,fs,ts,g,abafa=None,estouro=.5,amp=None): # escape aberto: trem de pulsos + estouros
    d=ts[-1];t=tt(d);f=np.interp(t,ts,fs);ph=np.cumsum(f)/SR;s=np.zeros(len(t))
    for h in range(1,9):s+=np.sin(2*np.pi*ph*h+h*h)/h**.6
    pul=np.maximum(0,np.sin(2*np.pi*ph*.5))**6;s=np.tanh(1.6*s*(.45+.9*pul)+estouro*2.2*ruido(len(t))*pul)
    if abafa:s=sosfilt(sos('low',abafa,4),s)
    if amp:s=s*np.interp(t,ts,amp)
    X.poe(q,s*env(len(t),.02,.05),g)
def poc(q,g=.5,f=420):t=tt(.09);X.poe(q,np.sin(2*np.pi*np.cumsum(f*(1+2.2*t/.09))/SR)*np.exp(-t*38),g)
def fiu(q,d=.34,f0=1500,f1=820,g=.13):t=tt(d);f=f0*(f1/f0)**(t/d)*(1+.02*np.sin(2*np.pi*24*t));X.poe(q,(np.sin(2*np.pi*np.cumsum(f)/SR)+.12*sosfilt(sos('band',[1200,5000]),ruido(len(t))))*np.sin(np.pi*np.minimum(1,t/d+.12))**.8,g)
def latido(q,g=.35,k=1.):
    t=tt(.13);f=np.interp(t,[0,.03,.13],[380*k,620*k,300*k]);s=np.tanh(3*sum(np.sin(2*np.pi*np.cumsum(f)/SR*h)/h for h in range(1,7)));X.poe(q,sosfilt(sos('band',[350,2600]),s+.3*ruido(len(t)))*env(len(t),.008,.07),g)
def glu(q,g=.2,n=6,f=520):
    for k in range(n):t=tt(.055);X.poe(q+k*.062,sosfilt(sos('band',[500,2200]),np.tanh(3*np.sin(2*np.pi*(f*(1+.25*np.sin(k*1.3)))*t+4*np.sin(2*np.pi*31*t))))*env(len(t),.006,.02),g)
def voz(q,m,d,g,form,vib=.012,asp=.0): # vozinha cantada por formantes
    t=tt(d);f=hz(m)*(1+vib*np.sin(2*np.pi*5.6*t)*np.minimum(1,t/.18));ph=np.cumsum(f)/SR;s=sum(np.sin(2*np.pi*ph*h)/h for h in range(1,24))+asp*ruido(len(t));o=sum(a*sosfilt(sos('band',[c*.86,c*1.16]),s) for c,a in form)
    X.poe(q,o*env(len(t),.035,.07),g)
def flauta(q,m,d,g): # panetone vibrando no cano: sopro + motorzinho
    t=tt(d);f=hz(m)*(1+.007*np.sin(2*np.pi*5*t)*np.minimum(1,t/.2)-.05*np.exp(-t*45));ph=np.cumsum(f)/SR
    s=np.sin(2*np.pi*ph)+.32*np.sin(4*np.pi*ph)+.2*np.sin(6*np.pi*ph)+.10*np.sin(8*np.pi*ph)+.16*np.tanh(4*np.sin(np.pi*ph))+.2*sosfilt(sos('band',[900,3500]),ruido(len(t)))
    X.poe(q,s*(.86+.14*np.sign(np.sin(2*np.pi*27*t)))*env(len(t),.02,.06),g)
def buzz(q,m,d,g): # moto cantando grosso
    t=tt(d);o=0
    for de in(-.12,.0,.11):
        f=hz(m+de)*(1+.012*np.sin(2*np.pi*6*t+de*40)-.12*np.exp(-t*30));ph=np.cumsum(f)/SR;o=o+sum(np.sin(2*np.pi*ph*h+h)/h**.75 for h in range(1,10))
    X.poe(q,np.tanh(o*(.7+.3*np.sin(2*np.pi*36*t))*.8)*env(len(t),.012,.05),g)
def tan(q,m):
    for k in(0,4,7):X.poe(q,cravo(m+k,.5),.13)
    X.poe(q,kick(),.3)

def estalo(q,g=.2,f=2400):t=tt(.05);X.poe(q,(np.sin(2*np.pi*f*t)+.5*ruido(len(t)))*np.exp(-t*110),g)
def passo(q,g=.15,f=900):t=tt(.06);X.poe(q,sosfilt(sos('low',f),ruido(len(t)))*np.exp(-t*55),g)
def splash(q,g=.3,d=.7):t=tt(d);X.poe(q,sosfilt(sos('band',[500,7000]),ruido(len(t)))*np.exp(-t*6)*np.minimum(1,t*60),g)
def mar(a,b,g=.05):t=tt(b-a);X.poe(a,sosfilt(sos('band',[250,3200]),ruido(len(t)))*(.45+.55*np.sin(2*np.pi*.16*t+1.2)**2)*env(len(t),.25,.25),g)
def vento(a,b,g=.05,f=700):t=tt(b-a);X.poe(a,sosfilt(sos('band',[f*.5,f*1.9]),ruido(len(t)))*(.6+.4*np.sin(2*np.pi*.7*t))*env(len(t),.2,.2),g)
def sino(q,g=.12,m=88):X.poe(q,sininho(m,1.5),g);X.poe(q+.07,sininho(m+7,1.2),g*.5)
def campainha(q,g=.12):X.poe(q,sininho(79,1.),g);X.poe(q+.38,sininho(75,1.3),g)
def apito(q,d=.45,g=.12):
    t=tt(d);X.poe(q,(np.sin(2*np.pi*np.cumsum(2350+220*np.sign(np.sin(2*np.pi*34*t)))/SR)+.12*ruido(len(t)))*env(len(t),.01,.03),g)
def vozes(a,d,g=.05,n=6,agudo=1.): # burburinho de gente
    for k in range(n):
        q=a+rng.uniform(0,.2)
        while q<a+d-.12:
            L=rng.uniform(.07,.17);voz(q,rng.uniform(48,60)+12*(agudo-1),L,g*rng.uniform(.5,1),[(rng.uniform(400,800),1.),(rng.uniform(900,1900),.6)],.0,.1);q+=L+rng.uniform(.02,.16)
def oh(q,g=.08,d=.5): # susto da plateia
    for m in(52,55,59,62):voz(q+rng.uniform(0,.05),m,d,g,[(480,1.),(900,.7)],.01,.15)
def palmas(a,d,g=.05,n=26):
    for k in range(int(n*d)):t=tt(.03);X.poe(a+rng.uniform(0,d),sosfilt(sos('band',[900,3800]),ruido(len(t)))*np.exp(-t*120),g*rng.uniform(.5,1))
def caixa_reg(q,g=.2): # ka-ching
    estalo(q,g,1500);X.poe(q+.09,sininho(93,1.1),g*.7);X.poe(q+.13,sininho(98,1.),g*.5)
def martelo(q,g=.6):t=tt(.18);X.poe(q,sala((np.sin(2*np.pi*(210*t+5*(1-np.exp(-t*60))))*np.exp(-t*30)+.4*sosfilt(sos('band',[800,3000]),ruido(len(t)))*np.exp(-t*70)),.4),g)
def boing(q,g=.12,f=420):t=tt(.5);X.poe(q,np.sin(2*np.pi*np.cumsum(f+f*.5*np.sin(2*np.pi*11*t)*np.exp(-t*3))/SR)*np.exp(-t*7),g)
def tada(q,g=.1,m=60):
    for k in(0,4,7,12):X.poe(q,cravo(m+k,.25),g);X.poe(q+.2,cravo(m+k,1.1),g*1.1)
    X.poe(q+.2,prato(1.2,4),g*1.6)
def tambores(a,b,g=.2): # rufar
    q=a
    while q<b:X.poe(q,caixa(),g*(.3+.7*(q-a)/(b-a)));q+=.045
def ritmo(a,b,g=.1,est='samba',ton=48,ac=(0,0,5,7),bpm=None):
    """base instrumental original: samba, bossa, detetive, rock, praia"""
    bpm=bpm or dict(samba=104,bossa=84,detetive=108,rock=126,praia=96,marcha=112)[est];s=60/bpm/4;q=a;k=0
    ch=dict(samba=(0,4,7,11),bossa=(0,4,7,11),detetive=(0,3,7,10),rock=(0,7,12),praia=(0,4,7,9),marcha=(0,4,7))[est]
    def n(x,G):
        i=min(len(x),int((b-q+.12)*SR));M.poe(q,x[:i]*env(i,.001,min(.08,i/SR/3)),g*G)
    while q<b-.04:
        c=ton+ac[(k//16)%len(ac)];j=k%16
        if est=='samba':
            if j in(4,12):n(kick(),1.6)
            if j in(0,8):n(kick(),.8)
            if j in(0,2,4,5,7,9,11,12,14):n(estal(3200),.35)
            n(guizo(),.35 if j%2 else .2)
            if j in(0,3,6,10,12):[n(cravo(c+12+m,.16),.42) for m in ch]
            if j in(0,8):n(pizz(c-12+(7 if j else 0),.5),1.5)
        elif est=='bossa':
            if j in(0,6,8,14):n(pizz(c-12+(7 if j>7 else 0),.6),1.4)
            if j in(0,3,6,10,13):n(estal(1900),.4)
            if j in(0,3,7,10,12):[n(pizz(c+12+m,.35),.5) for m in ch]
            if j%2==0:n(guizo(),.22)
        elif est=='detetive':
            w=[0,None,None,None,3,None,None,None,5,None,None,None,6,None,7,None][j]
            if w is not None:n(pizz(c-12+w,.5),1.7)
            if j in(4,12):n(estal(2600),.5)
            if j%4==0 or j%4==3:n(prato(.18,22),.22)
            if j==14 and (k//16)%2:[n(cravo(c+12+m,.3),.5) for m in ch]
        elif est=='rock':
            if j in(0,6,8,10):n(kick(),1.8)
            if j in(4,12):n(caixa(),1.5)
            if j%2==0:n(prato(.1,30),.3)
            if j in(0,3,6,8,11,14):[n(np.tanh(5*cravo(c-12+m,.22)),.42) for m in ch]
        elif est=='praia':
            if j in(0,8):n(kick(),1.3)
            if j in(4,12):n(estal(1500),.7)
            if j in(2,3,6,10,11,14):[n(pizz(c+24+m,.22),.42) for m in ch]
            if j in(0,6,8,14):n(pizz(c-12+(7 if j>7 else 0),.5),1.3)
            if j%2:n(guizo(),.25)
        elif est=='marcha':
            if j%8==0:n(kick(),1.6);n(pizz(c-12+(7 if j else 0),.4),1.6)
            if j%8==4:n(caixa(),.8);[n(pizz(c+12+m,.25),.8) for m in ch]
            if j in(13,14,15):n(caixa(),.35)
        q+=s;k+=1
def estal(f):t=tt(.05);return (np.sin(2*np.pi*f*t)+.3*ruido(len(t)))*np.exp(-t*95)
