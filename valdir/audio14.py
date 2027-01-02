from efeitos import *
GAP={0:.35,1:.9,2:.3,3:.9,4:.5,5:.35,6:.5,7:.2,8:1.0,9:.35,10:.35,11:.9,12:.8,13:.4,14:.4,15:1.0,16:.35,17:1.2,18:.45,19:1.55,20:.6,21:.35,22:.9,23:.5,24:.3,25:1.2,26:.4,27:.8,28:.6,29:.25,30:.9,31:.5,32:.35,33:.7}
prep('14',GAP,.25,4.2,1.10)
D=lambda k:Z[k+1]-Z[k]
def range_(q,d,g=.05,f0=140):t=tt(d);f=f0+90*np.sin(2*np.pi*1.1*t)+60*t/d;X.poe(q,np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(rng.random(len(t)//500+1)**2).repeat(500)[:len(t)]*env(len(t),.05,.08),g)
def fitaM(q,d,g=.08):t=tt(d);X.poe(q,sosfilt(sos('band',[2500,7000]),ruido(len(t)))*(.5+.5*np.sign(np.sin(2*np.pi*46*t)))*env(len(t),.01,.03),g)
def barriga(q,d=.9,g=.14):t=tt(d);f=70+28*np.sin(2*np.pi*3.1*t)+22*np.sin(2*np.pi*7.3*t);X.poe(q,sosfilt(sos('low',420),np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR))*(.5+.5*np.sin(2*np.pi*13*t))+.2*ruido(len(t)))*np.sin(np.pi*t/d)**.7,g)
def turbina(a,b,g=.1,f0=230,f1=230):t=tt(b-a);f=np.linspace(f0,f1,len(t));X.poe(a,(sosfilt(sos('band',[180,2600]),ruido(len(t)))*.7+.3*np.sin(2*np.pi*np.cumsum(f)/SR)+.15*np.sin(2*np.pi*np.cumsum(f*3.02)/SR))*env(len(t),.35,.35),g)
def chora(a,b,g=.05,m=52):
    q=a
    while q<b-.25:voz(q,m+rng.integers(0,3),.4,g,[(600,1.),(1100,.7)],.05,.06);q+=.46
def passos(a,b,p=.3,g=.18,f=1100):
    q=a
    while q<b-.05:passo(q,g,f);q+=p
ritmo(Z[0],Z[4]-.05,.12,'bossa',50,(0,5,7,0));tada(.1,.06,60);boing(Z[0]+.45,.05,330);sino(Z[1]+.1,.08,84);caixa_reg(Z[1]+.9,.08)
fitaM(Z[2]+.34*D(2),.45,.12);estalo(Z[2]+.52*D(2),.12,1800);passos(Z[2]+.67*D(2),Z[3],.27,.2);chora(Z[3]+.05,Z[4]-.1,.07)
sorrateira(Z[4],Z[5]-.05,.10);risca(Z[5]-.05,.10);X.poe(P[6]+.42,sininho(88,1.3),.1);X.poe(P[6]+.5,sininho(95,1.),.05)
# obra: cada andar que cai é uma nota subindo
ritmo(Z[7],Z[9]-.05,.13,'marcha',48,(0,5,7,0))
for i in range(22):
    if i<7:q=Z[7]+(i+1-.2)/6.7*D(7)
    else:
        a=(i+1-6.9)/15.1;s=.5-np.sin(np.arcsin(1-2*np.clip(a,0,1))/3);q=Z[8]+.92*D(8)*s
    if q<Z[9]:martelo(q,.5 if i<7 else .22);X.poe(q,sininho(60+[0,2,4,5,7,9,11][i%7]+12*(i//7),.6),.08)
tada(Z[8]+.93*D(8),.10,60)
# cômodos
ritmo(Z[9],Z[12]-.05,.11,'bossa',52,(0,5,7,0));boing(Z[9]+.1,.05,190);estalo(Z[10]+.1,.06,2500);t=tt(D(10));X.poe(Z[10],sosfilt(sos('band',[250,900]),ruido(len(t)))*(rng.random(len(t)//1800+1)>.4).repeat(1800)[:len(t)]*env(len(t),.1,.1),.05)
for m in(60,64,67,72):voz(Z[11]+.15,m,2.0,.035,[(620,1.),(1050,.8)],.012,.12)
X.poe(Z[11]+.2,sininho(96,1.8),.05)
sorrateira(Z[12],Z[13]-.05,.11);passos(Z[12]+.1,Z[13],.45,.2);[estalo(Z[12]+.3+k*.9,.1,1400) for k in range(3)];grilo(Z[12],Z[13],.03)
ritmo(Z[13],Z[14]-.05,.12,'samba',48,(0,0));mastiga(Z[13]+.2,Z[14]-.15,.1,.3,.7)
barriga(Z[14]+.05,.8,.22);passos(Z[14]+.1,Z[15],.45,.16)
barriga(Z[15]+.5,.8,.2);M.poe(Z[15],sum(cravo(m,2.2) for m in(48,55,60)),.07);X.poe(Z[15]+.75,sininho(72,1.5),.05)
ritmo(Z[16],Z[17]-.05,.12,'rock',45,(0,3),122);passos(Z[16]+.05,Z[17],.24,.18)
vento(Z[17],Z[18]-.05,.1,900);[X.poe(Z[17]+.3+k*.698,sininho(93,.9),.12) for k in range(3)];q=Z[17]+.2
while q<Z[18]-.2:estalo(q,.03,3000);q+=.075
# carteiro
ritmo(Z[18],Z[19]-.05,.11,'marcha',50,(0,5,7,0));campainha(Z[18]+.3,.15);campainha(Z[18]+.68,.15);papel(Z[18]+1.0,.3,.08)
passos(Z[19]+.02,Z[20],.1,.2);zum(Z[19],Z[20]-Z[19],0,0,.07);[X.poe(Z[19]+.05+k*.16,pizz(84-k*2),.13) for k in range(9) if Z[19]+.05+k*.16<Z[20]]
range_(Z[20]+.1,.6,.05,130);range_(Z[20]+1.15,.6,.05,130);grilo(Z[20]+.6,Z[21]-.05,.05);sorrateira(Z[20],Z[21]-.3,.07);tan(Z[20]+.02,45)
vento(Z[21],Z[22]+.3,.18,500);range_(Z[21]+.1,1.4,.08,110)
ritmo(Z[22],Z[24]-.05,.12,'praia',48,(0,4,5,7),92);[range_(Z[22]+.2+k*1.3,.6,.03,170) for k in range(2)];voz(Z[22]+.35,69,.5,.05,[(700,1.),(1300,.8)],.04,.05);ronco(Z[23]+.4,.8,.06,105);mar(Z[23],Z[24],.03)
# avião
turbina(Z[24],Z[25]-.05,.10,260,190);buzina(Z[24]+1.35,.12,.16,.8);buzina(Z[24]+1.6,.12,.26,.8);ritmo(Z[24],Z[26]-.05,.09,'detetive',45)
range_(Z[25]+.08,.4,.06,200);martelo(Z[25]+.45*D(25),.35)
turbina(Z[26]-.1,Z[27]+.1,.26,200,320);vento(Z[26],Z[27],.12,800);t=tt(D(26));X.poe(Z[26],np.sin(2*np.pi*42*t)*np.sin(np.pi*t/t[-1]),.3);buzina(Z[26]+1.1,.09,.12,1.);buzina(Z[26]+1.27,.09,.12,1.)
passos(Z[27]+.02,Z[28],.22,.2);[voz(Z[27]+.1+k*.4,60,.2,.04,[(700,1.),(1400,.5)],0,.8) for k in range(3)]
for k,m in enumerate((60,64,67,71,74)):M.poe(Z[28]+k*.08,sininho(m+12,2.),.08)
vento(Z[28],Z[32],.04,700)
sorrateira(Z[29],Z[31]-.05,.07);X.poe(P[30]+.0,sininho(60,1.),.05);poc(e(30)+.15,.3,200);grilo(e(30)+.25,Z[32]-.05,.05)
sorrateira(Z[32],Z[33]-.05,.10);risca(Z[33]-.05,.12)
range_(Z[34]+.1,D(34)-.2,.09,120);voz(Z[34]+.3,45,.8,.07,[(430,1.),(950,.7)],.03,.12)
X.poe(Z[35],kick(),1.);martelo(Z[35]+.01,.8);[X.poe(Z[35]+q0,np.sin(2*np.pi*f*tt(.09))*env(len(tt(.09)),.004,.02),.13) for q0,f in((.45,1250),(.75,1560))]
ritmo(Z[35]+.95,fim-.1,.15,'bossa',52,(0,5,7,0));range_(Z[36]+.05,.9,.06,130);passo(Z[36]+1.0,.5,400);estalo(Z[36]+1.0,.2,900);tada(Z[36]+1.7,.08,60)
final()
