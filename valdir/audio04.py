import sys,re;from tempo4 import *
import som
CENAS=json.load(open('planos.json'))+[fim];P=[0]+[F[i]['s']-.06 for i in range(1,len(F))]+[fim];N=int(fim*SR);M=Faixa(N);X=Faixa(N);T=np.arange(N)/SR;e=lambda i:F[i]['e']
# reaproveita as funções de efeito do episódio 3
src=open('audio03.py').read();blocos=re.findall(r'^def .*(?:\n[ \t].*)*',src,re.M);exec('\n'.join(blocos))
Z=CENAS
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
# "Noite Feliz" (Franz Gruber, 1818, domínio público): nota em semitons sobre dó, duração em colcheias
NF=[(7,3),(9,1),(7,2),(4,6),(7,3),(9,1),(7,2),(4,6),(14,4),(14,2),(11,6),(12,4),(12,2),(7,6)]
AC=[(0,24),(7,12),(0,12)]
# ---- 1. noite calma
grilo(.1,P[3]-.1,.035);X.poe(P[1],sininho(84,1.4),.07);X.poe(P[1]+.13,sininho(91,1.2),.05)
ronco(P[2]-.02,1.1,.07);ronco(P[2]+1.45,.7,.1)
# ---- 2. Cleitinho
a=P[3]-.45;b=Z[5];d=Z[6]-a+.1
motor(a,[55,70,95,80,120,150,105,70],[0,.4,1.0,1.3,2.0,b-a+.45,b-a+1.2,d],.21,amp=[0,.35,.6,.55,.62,1.25,.8,.12],estouro=.7)
for k in range(9):q=b-.9+k*.27+rng.uniform(0,.1);t=tt(.12);X.poe(q,sosfilt(sos('low',2600),ruido(len(t)))*np.exp(-t*45),.38)
q=b+.45
for k in range(5):
    for f in(880,660):t=tt(.11);X.poe(q,np.tanh(3*np.sin(2*np.pi*f*t))*env(len(t),.005,.01),.035);q+=.12
# ---- 3. acorda todo mundo
def tan(q,m):
    for k in(0,4,7):X.poe(q,cravo(m+k,.5),.13)
    X.poe(q,kick(),.3)
tan(P[5]+.02,60);tan(P[6]+.02,62);latido(e(6)+.08,.3);latido(e(6)+.3,.34,1.05)
X.poe(P[7]+.02,sininho(79,1.),.06);poc(P[7]+.28,.4,300);glu(e(7)+.18,.17);tan(e(7)+.12,64)
# ---- 4. pessoa normal
t=tt(P[9]-P[8]-.35);f=300*(1+.18*np.sin(2*np.pi*3.1*t)+.05*np.sin(2*np.pi*11*t));s=np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR));X.poe(P[8]+.25,sosfilt(sos('band',[600,1700]),s)*(.4+.6*np.abs(np.sin(2*np.pi*4.2*t)))*env(len(t),.05,.1),.05)
grilo(P[9]+.1,P[10]-.1,.03);X.poe(P[10]+.62,sininho(88,1.3),.1);X.poe(P[10]+.7,sininho(95,1.),.05)
# ---- 5. missão panetone
sorrateira(P[11],Z[19]-.35,.12)
for k in range(4):t=tt(.05);X.poe(P[11]+.1+k*.42,sosfilt(sos('low',900),ruido(len(t)))*np.exp(-t*60),.12)
for k,m in enumerate((72,76,79,84)):X.poe(Z[13]+.25+k*.07,sininho(m,1.4),.07)
errado(Z[14]+.32,.09)
for k in range(3):poc(Z[14]+.42+k*.16,.12,500)
motor(Z[15],[120,70,52,50,50],[0,.6,1.1,1.6,Z[18]-Z[15]],.075,amp=[1,.9,.75,.55,.4],estouro=.4)
t=tt(.5);X.poe(Z[17]+.25,sosfilt(sos('band',[180,900]),ruido(len(t)))*(.5+.5*np.sin(2*np.pi*(9*t+16*t*t)))*env(len(t),.1,.05),.35)
poc(Z[18]-.12,.55,240);X.poe(Z[18]-.1,kick(),.4);X.poe(e(16)+.12,sininho(84,1.),.1)
for k in(0,.455):t=tt(.06);X.poe(Z[18]+.45+k,sosfilt(sos('low',1300),ruido(len(t)))*np.exp(-t*55),.3)
# ---- 6. primeira, segunda
motor(Z[19],[55,85,120,150],[0,.5,1.1,Z[21]-Z[19]],.26,abafa=330,amp=[.4,.7,.9,1.2],estouro=.2)
fiu(F[19]['s'],.6,1500,620,.34);t=tt(.6);X.poe(F[19]['s']+.03,sosfilt(sos('high',2500),ruido(len(t)))*np.exp(-t*7),.06)
grilo(Z[22]+.2,Z[23]-.05,.035)
motor(Z[23],[60,110,175],[0,.55,Z[24]-Z[23]],.28,abafa=360,amp=[.4,.8,1.25],estouro=.2)
poc(P[21]+.03,.6,520)
for k,(q,g) in enumerate(((.88,.3),(1.13,.18),(1.3,.1))):poc(Z[24]+q,g,900+k*90)
grilo(Z[25]+.15,Z[26]-.05,.035)
motor(Z[26],[60,130,215],[0,.5,Z[27]-Z[26]],.28,abafa=380,amp=[.4,.8,1.3],estouro=.2)
# ---- 7. Noite Feliz
q0=Z[27]+.05;D=P[27]-.12-q0;st=D/48;q=q0;TOM=60;print('colcheia',round(st,3),'melodia',round(D,2))
PER=[(700,1.),(1150,.7),(2600,.25)];VO=[(520,1.),(900,.6),(2700,.2)];DOG=[(450,1.),(1000,.5)]
for i,(n,d) in enumerate(NF):
    L=d*st*.97;flauta(q,TOM+12+n,L,.12)
    if q>Z[29]-.05:
        X.poe(q,sininho(TOM+24+n,1.2),.035)
        for m in(-12,0):voz(q+.02,TOM+n+m,L,.07,VO,asp=.05)
    if q>Z[31]-.3:voz(q+.015,TOM+n+4-(1 if n in(14,11,9) else 0),L,.15,PER,.03,.12)
    if q>Z[32]-.1:voz(q,TOM+n-5,L,.08,DOG,.02,.05)
    q+=d*st
q=q0
for r,d in AC:
    for k in range(d//3):
        if q+k*3*st<Z[28]-.05:continue
        for j,m in enumerate((0,7,4)):
            if k%2==0 or j:X.poe(q+(k*3+j)*st,pizz(48+r+(12 if j else 0)+m-(0 if r==0 else 5),.6),.10 if j==0 else .055)
    q+=d*st
glu(e(26)+.55,.1,4)
# ---- 8. dia seguinte
for k,m in enumerate((79,83,86,84,91)):X.poe(P[27]+.05+k*.13,sininho(m,.4),.05)
for k in range(7):motor(Z[34]+k*.17,[50+k*4,62+k*4,52+k*3],[0,.6,Z[36]-Z[34]-k*.17],.022,amp=[1,.7,.55],estouro=.5)
for k,(q,f) in enumerate(((.35,1.),(.62,1.19),(.95,.89),(1.4,1.06))):buzina(Z[34]+q,.07,.12,f)
sorrateira(Z[34]+.1,Z[36]-.1,.09)
for k in range(3):
    t=tt(.38);X.poe(Z[36]+.2+k*.62,np.sin(2*np.pi*425*t)*env(len(t),.01,.02),.05)
grilo(Z[37]+.05,Z[38]-.1,.0);X.poe(Z[38]+.05,sininho(88,1.2),.11);zum(Z[38]+.0,.25,0,0,.12);X.poe(e(32)+.15,sininho(95,1.6),.11);X.poe(e(32)+.22,sininho(100,1.4),.06)
# ---- 9. final
grilo(Z[39]+.05,Z[43]-.7,.035);ronco(Z[40],1.0,.07);ronco(Z[40]+1.3,.55,.08)
for k in range(3):t=tt(.05);X.poe(Z[42]-.35+k*.16,sosfilt(sos('band',[900,3000]),ruido(len(t)))*np.exp(-t*70),.0)
t=tt(Z[43]-Z[42]);X.poe(Z[42],sum(sosfilt(sos('band',[180,2400]),np.sign(np.sin(2*np.pi*hz(m)*t+4*np.sin(2*np.pi*5*t)*.03))) for m in(43,50))*(t/t[-1])**2,.045)
q=Z[43];st=.2;qf=fim-.02
for k in range(6):t=tt(.3);X.poe(q+rng.uniform(0,.05),sosfilt(sos('low',3000),ruido(len(t)))*np.exp(-t*14),.18)
X.poe(q,kick(),.8);X.poe(q,prato(1.6,2.6),.5)
for n,d in NF[:4]+NF[8:11]:
    if q>qf-.05:break
    L=min(d*st*.97,qf-q);h={14:7,11:7}.get(n,0)
    for m,g in((TOM+n-12,.072),(TOM+n,.072),(TOM+h-24,.085),(TOM+h-12+(4 if h==0 else 4),.05),(TOM+n+12,.03)):buzz(q,m,L,g)
    for j in range(int(d)):
        if j%2==0 and q+j*st<qf:X.poe(q+j*st,kick() if j%4==0 else caixa(),.45)
    q+=d*st
for k in range(8):latido(Z[43]+.5+k*.41,.12,1+.06*(k%3))
q=Z[43]+.6
while q<qf-.15:
    for f in(880,660):t=tt(.11);X.poe(q,np.tanh(3*np.sin(2*np.pi*f*t))*env(len(t),.005,.01),.02);q+=.12
resto=M.b+X.b
fecha(pecas,resto,N,'mix.wav',CENAS)
