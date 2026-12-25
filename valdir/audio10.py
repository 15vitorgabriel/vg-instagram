from efeitos import *
def aj(FR,S):
    FR[25]="Do bairro. Da cidade vizinha.";S[25]=[(46.56,48.04,5)];S[27]=[(48.65,50.32,5)];del FR[26];del S[26]
GAP={0:.7,1:.6,2:.5,3:.4,4:1.0,5:.8,6:.35,7:.6,8:.5,9:.9,10:.9,11:.35,12:.6,13:.4,14:.9,15:.6,16:.7,17:.4,18:.9,19:.35,20:.9,21:.9,22:.5,23:1.0,24:.35,25:.8,26:1.1,27:.7,28:.35,29:.9,30:.5,31:.5,32:1.4}
prep('10',GAP,.25,4.6,1.12,ajuste=aj)
def bum(q,g=.4,f=60):t=tt(.9);X.poe(q,np.sin(2*np.pi*(f*t+6*(1-np.exp(-t*18))))*np.exp(-t*6)*1.1+sosfilt(sos('low',900),ruido(len(t)))*np.exp(-t*7)*1.4,g)
def estalinhos(q,d=.7,g=.06,n=22):
    for k in range(n):estalo(q+rng.uniform(0,d),g*rng.uniform(.4,1),rng.uniform(2500,6000))
def foguete(q,d=.8,g=.10,f0=700,f1=2600):t=tt(d);X.poe(q,(np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*(t/d)**.7+40*np.sin(2*np.pi*19*t))/SR)+.7*sosfilt(sos('high',2200),ruido(len(t))))*env(len(t),.03,.12),g)
def gan(q,d=.35,g=.06,f=900):t=tt(d);X.poe(q,np.sin(2*np.pi*np.cumsum(f*(1+.18*np.sin(np.pi*t/d)+.02*np.sin(2*np.pi*22*t)))/SR)*np.sin(np.pi*t/d),g) # ganido
def miau(q,g=.1,f=560,d=.5):t=tt(d);k=f*(1+.45*np.sin(np.pi*(t/d)**.8));s=sum(np.sin(2*np.pi*np.cumsum(k)/SR*h)/h for h in range(1,9));X.poe(q,sosfilt(sos('band',[700,2600]),s)*np.sin(np.pi*t/d)**.7,g)
def treme(a,b,g=.05,f=24):t=tt(b-a);X.poe(a,sosfilt(sos('band',[90,1500]),np.sign(np.sin(2*np.pi*f*t))*ruido(len(t)))*env(len(t),.05,.08),g)
for k in range(5):bum(.15+k*.55,.28,rng.uniform(48,70));estalinhos(.25+k*.55,.5,.05,12)
bum(Z[1]+.1,.4);bum(Z[1]+.9,.35)
for k in range(9):passo(Z[1]+.1+k*.17,.13,2200)
gan(Z[1]+.5);zum(Z[2],.4,0,0,.10);passo(Z[2]+.55,.4,500);boing(Z[2]+.55,.06,300)
treme(Z[3],Z[4],.05);[gan(Z[3]+.15+k*.4,.25,.05,1000) for k in range(3)];treme(Z[4],Z[5],.12,20)
for k in range(14):estalo(Z[4]+k*.09,.06,rng.uniform(1500,4200))
treme(Z[5],Z[6]-.1,.22,16);bum(Z[5]+.05,.5);[X.poe(Z[5]+k*.075,sininho(96+k%3,.15),.03) for k in range(18)]
risca(P[5]-.04,.14);poc(Z[6]+1.,.12,400);poc(Z[6]+1.3,.12,460)
X.poe(P[7]+.62,sininho(88,1.3),.1);X.poe(P[7]+.7,sininho(95,1.),.05)
for k in range(9):estalo(Z[9]+.42*(Z[10]-Z[9])+k*.085,.10,900)
martelo(Z[9]+.73*(Z[10]-Z[9]),.5);ritmo(Z[9]+.1,Z[11]-.05,.12,'detetive',45,(0,0,5,0))
for k in range(8):martelo(Z[10]+.15+k*.3,.12) if k%3 else zum(Z[10]+.15+k*.3,.25,0,0,.12)
sorrateira(Z[11],Z[12]-.1,.11)
for k in range(6):t=tt(.1);X.poe(Z[11]+.2+k*.3,sosfilt(sos('band',[1200,4200]),ruido(len(t)))*np.sin(np.pi*t/.1),.07)
for k in range(5):martelo(Z[11]+.3+k*.42,.06)
for k in range(3):X.poe(Z[12]+.12+k*.42,sininho(60,1.8),.16);X.poe(Z[12]+.12+k*.42,cravo(48,1.),.12)
vozes(Z[13],Z[14]-Z[13]-.1,.045,9);tambores(Z[13]+.3,Z[14],.05)
treme(Z[14],Z[16]-.1,.025);gan(Z[14]+.6);sino(Z[15]+.15,.05,91)
estalo(Z[16]+.35,.2,3600);estalinhos(Z[16]+.75,.8,.05,22)
foguete(Z[17],Z[18]-Z[17]+.35,.09)
q=Z[18]+.38;poc(q,.6,330);X.poe(q+.02,sininho(84,1.4),.12);X.poe(q+.12,sininho(91,1.2),.09)
def paraq(a,b,g=.05):
    k=0;q=a
    while q<b:X.poe(q,sininho([79,76,72,76][k%4]+12*(k%8>3),1.),g);X.poe(q,pizz([48,55,52,55][k%4],.5),g*2);q+=.27;k+=1
paraq(Z[18]+.65,Z[20]-.05);foguete(Z[20],Z[21]-Z[20],.09);poc(Z[21]+.02,.5,330);paraq(Z[21]+.15,Z[22]-.1)
for k in range(12):poc(Z[22]+.1+k*.17+rng.uniform(0,.08),.17,rng.uniform(300,600))
oh(Z[22]+.3,.06,.8);ritmo(Z[22]+.1,Z[23]-.02,.12,'samba',48,(0,5,7,0))
for k in range(4):t=tt(.09);X.poe(Z[23]+.1+k*.17,sosfilt(sos('band',[1200,4200]),ruido(len(t)))*np.sin(np.pi*t/.09),.08)
passo(Z[23]+.75*(Z[24]-Z[23]),.35,600);ritmo(Z[24]-.1,Z[25]-.05,.15,'rock',45,(0,3,5,7),104)
latido(Z[24]+1.2,.3)
for k in range(46):passo(Z[25]+rng.uniform(0,Z[27]-Z[25]),.10,1500)
for k in range(24):latido(Z[25]+rng.uniform(0,Z[27]-Z[25]),rng.uniform(.06,.16),rng.uniform(.75,1.5))
ritmo(Z[25],Z[27]-.05,.13,'marcha',48,(0,5,7,0))
risca(Z[27]-.04,.12);paraq(Z[27]+.1,Z[28]-.1,.055)
for k in range(5):voz(Z[27]+.5+k*.07,57+[0,4,7,9,12][k],1.0,.035,[(450,1.),(1000,.5)],.02,.05)
X.poe(e(28-1)+.0,sininho(88,1.),.0);X.poe(P[28]+.62,sininho(88,1.2),.1)
sorrateira(P[29],Z[31]-.05,.12);miau(Z[30]+1.3,.12)
foguete(Z[31],Z[32]-Z[31],.09,900,3000);poc(Z[32]+.02,.6,420);miau(Z[32]+.12,.10,640,.4);paraq(Z[32]+.15,Z[34]-.1);miau(Z[33]+.35,.10,520)
bum(Z[34]+.05,.45);tada(Z[34]+.55,.08,60)
ALS=[(-5,1),(0,1.5),(0,.5),(0,1),(4,1),(2,1.5),(0,.5),(2,1),(4,1),(0,1.5),(0,.5),(4,1),(7,1),(9,3)]
q=Z[34]+.6;st=.27
for n,d in ALS:
    if q>fim-.1:break
    L=min(d*st,fim-q-.02);X.poe(q,sininho(84+n,1.2),.07);voz(q,60+n,L,.07,[(520,1.),(900,.6),(2700,.2)],.02,.05);voz(q,48+n,L,.06,[(480,1.),(900,.6)],.02,.05);X.poe(q,pizz(48+[0,0,5,7][int((q-Z[34])/1.08)%4],.5),.14);q+=d*st
for k in range(9):bum(Z[34]+.7+k*.48+rng.uniform(0,.1),.14,rng.uniform(48,75));estalinhos(Z[34]+.8+k*.48,.45,.04,10)
for k in range(8):latido(Z[34]+.9+k*.5+rng.uniform(0,.2),.09,rng.uniform(.8,1.4));miau(Z[34]+1.1+k*.5+rng.uniform(0,.2),.05,rng.uniform(480,700),.4)
final()
