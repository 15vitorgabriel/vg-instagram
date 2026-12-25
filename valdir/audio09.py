from efeitos import *
GAP={0:.35,1:1.3,2:.8,3:.8,4:.5,5:1.1,6:.2,7:.4,8:1.3,9:.9,10:.35,11:.6,12:1.0,13:1.3,14:.5,15:1.3,16:.9,17:.7,18:.9,19:1.3,20:.9,21:.45,22:.9,23:.9,24:1.3,25:.7,26:.9,27:.35,28:.8}
prep('09',GAP,.25,5.3,1.1)
ritmo(0,P[6]-.05,.12,'samba',48,(0,5,7,0));vozes(Z[1],1.3,.035,5)
def gelo(q,g=.12,n=8):
    for k in range(n):t=tt(.07);f=rng.uniform(1900,4200);X.poe(q+rng.uniform(0,.3),np.sin(2*np.pi*f*t)*np.exp(-t*70),g*rng.uniform(.5,1))
gelo(Z[2]+.25,.12);gelo(Z[3]+.25,.12);poc(Z[4]+.3,.25,300);boing(Z[5]+.55,.07,360)
for i in range(14):gelo(Z[6]+.2+i*.055,.07,3);passo(Z[6]+.26+i*.055,.2)
martelo(Z[6]+.95,.6);risca(P[8]-.05,.18);grilo(P[8]+.2,P[9]-.05,.04);poc(P[8]+.55,.3,250)
martelo(Z[8]+.45*(Z[9]-Z[8]),.4)
X.poe(P[11]+.55,sininho(88,1.3),.1);X.poe(P[11]+.63,sininho(95,1.),.05)
q=Z[11]+.5*(Z[12]-Z[11]);t=tt(.9);X.poe(q,sosfilt(sos('low',1500),ruido(len(t)))*np.minimum(1,t*9)*np.exp(-t*3),.6);estalo(q-.12,.2,3500)
def chiado(a,b,g=.04):t=tt(b-a);X.poe(a,sosfilt(sos('high',3200),ruido(len(t)))*(.6+.4*(rng.random(len(t)//900+1)).repeat(900)[:len(t)])*env(len(t),.1,.2),g)
chiado(q+.4,Z[13],.035);ritmo(Z[11]+.1,Z[16]-.05,.10,'bossa',50,(0,5,7,0))
for k in range(8):estalo(Z[12]+.1+k*.14,.04,5200)
estalo(Z[14]+.28,.25,1700);risca(Z[14]+.75,.15);poc(Z[14]+1.2,.15,600)
t=tt(1.2);X.poe(Z[15]+.15,np.sin(2*np.pi*np.cumsum(300+900*(t/1.2)**2)/SR)*env(len(t),.05,.05),.05);sino(Z[15]+1.45,.08,91)
t=tt(Z[19]-Z[16]);X.poe(Z[16],(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,.9,1.8],[0,60,118]))/SR)*.6+sosfilt(sos('band',[250,1400]),ruido(len(t)))*np.interp(t,[0,.9,1.8],[0,.3,1]))*env(len(t),.05,.4),.075)
estalo(Z[16]+.75,.25,1500)
def celesta(a,b,g=.06):
    q=a;k=0;L=[0,7,12,16,19,16,12,7,5,9,12,17,21,17,12,9]
    while q<b:X.poe(q,sininho(72+L[k%16],1.1),g);q+=.19;k+=1
celesta(P[18]+.1,P[20]-.1,.06);oh(P[18]+.45,.05,.7);vento(Z[18],Z[19],.05,900)
ritmo(P[20],Z[23]-.05,.13,'marcha',48,(0,5,7,0));vozes(Z[19],Z[21]-Z[19],.04,8)
for k in range(6):passo(Z[19]+.1+k*.28,.14,2400)
sino(Z[20]+.5,.08,86);martelo(Z[21]+.22,.3);caixa_reg(Z[21]+.5,.2)
for i in range(60):passo(Z[22]+.3+rng.uniform(0,1.25),.12,600)
for i in range(16):estalo(Z[22]+.1+i*.1,.05,2300)
tada(Z[22]+1.62,.08,64);ritmo(Z[23],Z[24]-.05,.13,'samba',50,(0,5,7,0));chiado(Z[23],Z[24],.03);celesta(Z[23]+.4,Z[24]-.2,.03)
poc(Z[24]+.35,.35,260);sorrateira(Z[24]+.4,Z[25],.10);ritmo(Z[25],P[27]-.05,.08,'bossa',52,(0,5));passo(Z[25]+.75,.2)
X.poe(e(27)+.12,sininho(88,1.2),.1);tambores(Z[27],Z[27]+.45,.12)
for k in range(5):gelo(Z[27]+.5+k*.13,.17,7)
risca(P[29]-.03,.1);X.poe(e(29)+.15,cravo(45,1.2),.15);X.poe(e(29)+.15,cravo(48,1.2),.1)
ritmo(e(29)+.55,fim-.05,.14,'samba',48,(0,5,7,0))
for k in range(4):
    q=Z[28]+2.2+k*.9
    if q<fim-.4:
        for j in range(5):t=tt(.05);X.poe(q+j*.02,sosfilt(sos('band',[1800,8000]),ruido(len(t)))*np.exp(-t*80),.3)
mastiga(Z[28]+.9,Z[28]+2.1,.07,.24)
for k in range(5):t=tt(.4);X.poe(Z[28]+1.+k*.8,sosfilt(sos('high',4000),ruido(len(t)))*np.sin(np.pi*t/.4)**2,.03)
final()
