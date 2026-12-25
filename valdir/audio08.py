from efeitos import *
GAP={0:.35,1:.15,2:.7,3:.45,4:1.0,5:.35,6:.9,7:.25,8:1.1,9:1.0,10:.35,11:.7,12:1.1,13:.6,14:1.0,15:.35,16:.95,17:.9,18:1.1,19:.45,20:.3,21:1.2,22:.2,23:1.2,24:1.1,25:.7,26:1.1,27:1.0,28:.4,29:1.0,30:1.3,31:1.0,32:.35,33:1.3}
prep('08',GAP,.25,4.3,1.12)
jingle(0,P[3]-.3,.09);vozes(.2,1.2,.03,5);poc(P[2]+.02,.3,500);X.poe(P[2]+.02,sininho(84,1.),.1)
ritmo(P[3]-.2,P[5]-.05,.10,'praia',50,(0,5,7,0))
t=tt(.75);f=np.interp(t,[0,.12,.6,.75],[120,310,320,140]);X.poe(Z[2]+1.0,np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)+1.5*np.sin(2*np.pi*np.cumsum(f*2.02)/SR))*env(len(t),.03,.1),.07)
estalo(Z[3]+.02,.25,1300);X.poe(Z[3]+.1,sininho(91,1.2),.1);X.poe(Z[3]+.22,sininho(96,1.),.06)
papel(Z[4]+.2,.35,.3);tambores(Z[4]+.2,Z[4]+.85,.10);risca(P[6]-.05,.24)
poc(Z[5]+.1,.2,300)
for k,m in enumerate((67,66,65,64)):X.poe(Z[6]+.1+k*.27,cravo(m-12,.5 if k<3 else 1.2),.15)
sorrateira(P[9],P[10],.09);X.poe(P[11]+.6,sininho(88,1.3),.1);X.poe(P[11]+.68,sininho(95,1.),.05)
def sirene(a,b,g=.03):t=tt(b-a);X.poe(a,np.tanh(2*np.sin(2*np.pi*np.cumsum(700+220*np.sign(np.sin(2*np.pi*1.6*t)))/SR))*env(len(t),.1,.3),g)
sirene(P[12],P[13]-.05,.022);ritmo(P[12],P[24]-.05,.12,'detetive',45,(0,0,5,0))
def flash(q,g=.22):estalo(q,g,1300);t=tt(.3);X.poe(q+.02,sosfilt(sos('high',3000),ruido(len(t)))*np.exp(-t*16),.10)
q=Z[10]+.5
while q<Z[11]-.05:
    flash(q,.16);q+=.625
zum(Z[11]+.05,.4,0,0,.06);sino(Z[11]+.55,.06,91)
for k in range(9):poc(Z[12]+.3+k*.2+rng.uniform(0,.06),.10,rng.uniform(300,600))
t=tt(P[24]-P[15]);X.poe(P[15],np.sin(2*np.pi*100*t)*(.6+.4*np.sign(np.sin(2*np.pi*3.1*t)))*env(len(t),.05,.1),.012)
for i in(14,15,16):martelo(Z[i],.16)
q=Z[17]+.15
while q<Z[18]-.3:
    t=tt(.42);voz(q,70+rng.integers(0,4),.42,.045,[(700,1.),(1300,.7)],.05,.05);q+=.5
estalo(Z[18]+.9,.18,900);passo(Z[18]+.5,.15);passo(Z[18]+.75,.15)
vozes(Z[19]+.05,1.1,.05,1,1.2);risca(P[20]-.04,.14);poc(e(20)+.1,.12,700)
badum(e(21)+.12,.4)
zum(Z[22]+.7,.2,0,0,.04);flash(Z[23],.35);X.poe(Z[23],cravo(45,1.),.2);X.poe(Z[23],cravo(51,1.),.2)
sorrateira(P[24],P[25],.12);X.poe(P[25]+.6,sininho(84,1.),.08)
ritmo(P[26],Z[28]-.02,.10,'bossa',52,(0,5,7,0));vozes(Z[27],Z[28]-Z[27],.05,9);martelo(Z[26]+.35,.35)
for k in range(3):sino(Z[27]+.33*k*(Z[28]-Z[27])+.02,.07,86+2*k)
for k in range(7):estalo(Z[28]+k*.071,.10,2500)
oh(Z[28]+.55,.07,.7);X.poe(Z[28]+.5,prato(1.2,4),.25)
martelo(Z[29]+.12,.9);tada(Z[29]+.25,.08,60);palmas(Z[29]+.3,Z[30]-Z[29]-.2,.2,40)
t=tt(.6);X.poe(Z[30]+.45,np.sin(2*np.pi*np.cumsum(900*(1-.75*t/.6))/SR)*env(len(t),.02,.1),.06);martelo(Z[30]+.93,.9);X.poe(Z[30]+.93,kick(),.9)
ritmo(Z[31],P[32]-.05,.10,'rock',45,(0,5,7,0));buzina(Z[31]+.9,.08,.12,1.3);buzina(Z[31]+1.08,.08,.2,1.3);X.poe(e(32)+.12,sininho(88,1.2),.1)
for k in range(95):
    q=Z[33]+.18+rng.uniform(0,1)**1.2*1.15;t=tt(.09);f=rng.uniform(1500,3600);X.poe(q,(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.7*t))*np.exp(-t*60),.05)
tada(Z[33]+1.1,.08,64);ritmo(Z[33]+1.2,Z[35]-.1,.13,'marcha',48,(0,5,7,0))
risca(Z[35]-.05,.2);jingle(Z[35]+.1,Z[35]+1.35,.10)
t=tt(.35);X.poe(Z[35]+1.45,np.sin(2*np.pi*np.cumsum(300+600*t/.35)/SR)*env(len(t),.02,.05),.08);tada(Z[35]+1.85,.12,60)
for k in range(3):grilo(Z[35]+2.75,fim-.2,.02)
final()
