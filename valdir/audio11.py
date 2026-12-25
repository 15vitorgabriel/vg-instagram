from efeitos import *
GAP={0:.35,1:.25,2:.9,3:.2,4:.2,5:.9,6:.3,7:.9,8:.5,9:1.6,10:.8,11:.35,12:.6,13:1.0,14:.9,15:1.5,16:.5,17:1.3,18:.35,19:1.2,20:.5,21:1.1,22:.5,23:1.9,24:1.0,25:1.4,26:.7,27:.35,28:.5,29:.6,30:.8,31:.3}
prep('11',GAP,.25,3.8,1.12)
tada(.1,.07,60);X.poe(P[1]+.02,sininho(72,1.5),.07);ritmo(P[2],P[8]-.2,.13,'rock',45,(0,3,5,7),118)
for i in(3,4):poc(Z[i]+.02,.35,350+80*i);X.poe(Z[i]+.02,sininho(84+i,.8),.09)
poc(Z[5]+.35,.3,300);X.poe(Z[5]+1.05,sininho(91,1.),.08);martelo(Z[7]+.1,.8);caixa_reg(Z[7]+.4,.18)
ritmo(P[8],P[9]-.15,.13,'marcha',50,(0,5,7,0))
for k in range(5):passo(Z[8]+.1+k*.39,.2)
risca(P[9]-.1,.24)
def ofega(a,b,g=.09,p=.7):
    q=a;k=0
    while q<b-.3:t=tt(.3);X.poe(q,sosfilt(sos('band',[500,1900] if k%2 else [800,2800]),ruido(len(t)))*np.sin(np.pi*t/.3)**1.5,g);q+=p/2;k+=1
ofega(Z[9]+.35,Z[10]-.1,.12);ofega(Z[11],Z[12],.05,.8);sino(Z[9]+1.2,.05,79)
sorrateira(Z[10],Z[11]-.05,.10);X.poe(P[12]+.6,sininho(88,1.3),.1);X.poe(P[12]+.68,sininho(95,1.),.05)
d=Z[14]-Z[13]
for a,f in((.38,220),(.55,150),(.72,330)):poc(Z[13]+a*d,.4,f);martelo(Z[13]+a*d+.03,.3);zum(Z[13]+a*d-.1,.2,0,0,.06)
ritmo(Z[13]+.1,Z[16]-.05,.12,'rock',45,(0,3,5,7),118)
t=tt((Z[15]-Z[14])*.7);X.poe(Z[14]+.2,sosfilt(sos('band',[120,900]),ruido(len(t)))*(.6+.4*np.sin(2*np.pi*13*t))*env(len(t),.1,.1),.16);martelo(Z[15]-.45,.4)
t=tt(Z[16]-Z[15]);X.poe(Z[15],(sosfilt(sos('low',500),ruido(len(t)))*.6+.3*np.sin(2*np.pi*95*t))*env(len(t),.2,.1),.08)
q=Z[15]+.05
while q<Z[16]-.1:passo(q,.24,500);boing(q+.05,.015,240);q+=np.pi/9
mastiga(Z[15]+.4,Z[16]-.2,.06,.35)
for i in(0,1,2):estalo(Z[15]+i*(Z[16]-Z[15])/3,.10,2600)
def geme(q,d=.5,g=.06,m=45):voz(q,m,d,g,[(430,1.),(950,.7)],.03,.12)
geme(Z[16]+.35,1.1,.07);ritmo(Z[16],Z[18]-.05,.08,'rock',45,(0,5),110)
for k in range(4):
    q=Z[17]+k*.55
    if q<Z[18]-.1:sino(q,.09,86+k);geme(q+.05,.35,.06,44+k)
t=tt(1.0);X.poe(Z[18]+.2,np.sin(2*np.pi*np.cumsum(420-180*t)/SR)*env(len(t),.05,.1)*(.6+.4*np.sign(np.sin(2*np.pi*19*t))),.05);geme(Z[18]+.3,.9,.05,43)
estalo(Z[19]+.4,.2,900);mastiga(Z[19]+.72*(Z[20]-Z[19]),Z[20]-.1,.15,.2);sorrateira(Z[18],Z[20]-.05,.09)
risca(Z[20]-.03,.12);X.poe(Z[20]+.3,cravo(57,1.5),.12);X.poe(Z[20]+.3,cravo(60,1.5),.10)
q=Z[21]+.1
while q<Z[22]-.3:voz(q,62+rng.integers(0,3),.42,.06,[(600,1.),(1100,.7)],.05,.06);q+=.48
zum(Z[22]+.3,.35,0,0,.16);papel(Z[22]+.3,.35,.25)
t=tt(.75);X.poe(Z[23],sum(np.sin(2*np.pi*hz(m)*t) for m in(33,40))*(t/.75),.12);tambores(Z[23]+.1,Z[23]+.72,.18)
q=Z[23]+.75;X.poe(q,kick(),1.);X.poe(q,prato(2.,2.2),.6);tada(q+.02,.13,57);oh(q+.25,.07,1.)
for k in range(3):boing(q+.3+k*.35,.05,150);geme(q+.3+k*.35,.25,.05,38)
ritmo(q+1.2,Z[26]-.1,.16,'rock',45,(0,3,5,7),126);vozes(Z[24],Z[25]-Z[24],.05,10);palmas(Z[24]+.2,Z[25]-Z[24]-.3,.12,40)
tada(Z[25]+.4,.11,60);palmas(Z[25]+.3,Z[26]-Z[25]-.3,.2,55);oh(Z[25]+.45,.07,.9)
risca(Z[26]-.04,.14);poc(Z[26]+.6*(Z[27]-Z[26]),.15,700);X.poe(e(27)+.12,sininho(88,1.2),.1)
sorrateira(Z[28],Z[29]-.02,.12)
for k in range(4):passo(Z[28]+.1+k*.3,.2)
boing(Z[29]+.3,.10,190);passo(Z[29]+.28,.35,400)
X.poe(Z[30]+.35*(Z[31]-Z[30]),sininho(84,1.6),.13);X.poe(Z[30]+.35*(Z[31]-Z[30])+.1,sininho(91,1.4),.09);palmas(Z[30]+.6,Z[31]-Z[30]-.6,.16,45)
estalo(Z[31],.3,1300);t=tt(.3);X.poe(Z[31]+.02,sosfilt(sos('high',3000),ruido(len(t)))*np.exp(-t*16),.12)
ritmo(Z[31]+.3,fim-.1,.10,'bossa',52,(0,5,7,0))
q=Z[32]+.1
while q<Z[32]+2.0:X.poe(q,sininho(95+int(4*(q-Z[32])),.3),.03);q+=.11
ronco(Z[32]+2.5,1.0,.13);ronco(Z[32]+3.75,.9,.13);[geme(Z[32]+2.4+k*.8,.4,.04,36) for k in range(4)]
final()
