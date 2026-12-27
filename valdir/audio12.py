from efeitos import *
GAP={0:.55,1:.35,2:.55,3:.85,4:.4,5:1.0,6:.6,7:.35,8:.6,9:.5,10:.35,11:.9,12:.6,13:.25,14:.6,15:1.0,16:.3,17:.7,18:.45,19:.8,20:.35,21:.9,22:1.2,23:.8,24:.9,25:.3,26:.3,27:.35,28:1.0,29:.6,30:.45,31:.7}
prep('12',GAP,.25,3.8,1.12)
D=lambda k:Z[k+1]-Z[k]
def bip(q,g=.16):t=tt(.11);X.poe(q,np.sin(2*np.pi*1180*t)*env(len(t),.004,.02),g)
def chia(a,b,g=.05):t=tt(b-a);X.poe(a,sosfilt(sos('high',3500),ruido(len(t)))*(.6+.4*(rng.random(len(t)//900+1)).repeat(900)[:len(t)])*env(len(t),.05,.15),g)
def helice(a,b,g=.05):t=tt(b-a);X.poe(a,sosfilt(sos('band',[150,1400]),ruido(len(t)))*(.7+.3*np.sin(2*np.pi*17*t))*env(len(t),.1,.15),g)
def brrr(q,g=.05):[X.poe(q+k*.045,sininho(96+rng.integers(0,8),.5),g) for k in range(7)]
def geme(q,d=.5,g=.06,m=45):voz(q,m,d,g,[(430,1.),(950,.7)],.03,.12)
def arrasta(a,b,g=.06):t=tt(b-a);X.poe(a,(sosfilt(sos('band',[200,1100]),ruido(len(t)))*(.6+.4*np.sin(2*np.pi*14*t)))*env(len(t),.05,.1),g)
def rodinha(a,b,g=.05):
    t=tt(b-a);X.poe(a,sosfilt(sos('band',[900,3800]),ruido(len(t)))*(.5+.5*np.sign(np.sin(2*np.pi*11*t)))*env(len(t),.1,.15),g)
# calor
t=tt(.62);X.poe(Z[0]+.05,np.sin(2*np.pi*np.cumsum(300+900*(t/.62)**2)/SR)*env(len(t),.02,.04),.07);X.poe(Z[0]+.68,sininho(84,1.4),.14);X.poe(Z[0]+.68,sininho(91,1.2),.08);chia(Z[0]+.2,Z[1],.04)
ritmo(Z[1],Z[6]-.05,.13,'praia',46,(0,0,5,7),100)
helice(Z[1],Z[2],.07);zum(Z[1]+.12*D(1),.5,0,0,.12);boing(Z[1]+.42*D(1),.05,300)
for k in range(3):arrasta(Z[2]+k*.7+.05,Z[2]+k*.7+.4,.09);geme(Z[2]+k*.7+.1,.4,.05,44)
for k in range(2):boing(Z[2]+k*.7+.42,.05,170)
estalo(Z[3]+.05,.2,1900);arrasta(Z[3]+.02,Z[3]+.28*D(3),.1);poc(Z[3]+.28*D(3),.6,240);zum(Z[3]+.3*D(3),.75,0,0,.14);boing(Z[3]+.8*D(3),.12,170);passo(Z[3]+.8*D(3),.4,400)
chia(Z[4],Z[5]+.2,.07);t=tt(1.4);X.poe(Z[4]+.2,np.sin(2*np.pi*np.cumsum(520-230*t)/SR)*env(len(t),.05,.2),.05)
for k in range(2):
    q=Z[5]+.1+k*.9;t=tt(.4);X.poe(q,np.sin(2*np.pi*np.cumsum(160+420*(t/.4)**2)/SR)*env(len(t),.03,.03),.08);poc(q+.45,.3,260)
helice(Z[6],Z[7],.03);sorrateira(Z[6],Z[7]-.05,.10);caixa_reg(Z[6]+.35*D(6),.14)
X.poe(P[8]+.45,sininho(88,1.3),.1);X.poe(P[8]+.53,sininho(95,1.),.05)
# mudança
ritmo(Z[9],Z[13]-.05,.12,'marcha',48,(0,5,7,0));rodinha(Z[9],Z[10],.08);sino(Z[9]+.45*D(9),.10,81)
for k in range(5):passo(Z[9]+.05+k*.27,.16)
brrr(Z[10]+.15,.05);X.poe(Z[11],sum(sininho(m,1.6) for m in(72,79,84)),.07);voz(Z[11]+.15,57,.8,.06,[(620,1.),(1050,.7)],.02,.15);vento(Z[11],Z[12],.05,900)
for a in(.18,.5,.7):martelo(Z[12]+a*D(12)+.13,.45);poc(Z[12]+a*D(12)+.03,.3,280)
# noite no mercado
sorrateira(Z[13],Z[16]-.1,.10)
t=tt(Z[16]-Z[13]);X.poe(Z[13],np.sin(2*np.pi*100*t)*.6*env(len(t),.3,.2),.02)
ronco(Z[13]+.35,.8,.06,105);ronco(Z[14]+.3,.9,.06,105)
ronco(Z[15]+.2,1.2,.13);ronco(Z[15]+1.7,1.1,.13);brrr(Z[15]+.1,.03)
ritmo(Z[16],Z[18]-.08,.12,'detetive',45)
for k in range(7):
    if Z[16]+.05+k*.31<Z[17]:passo(Z[16]+.05+k*.31,.26)
risca(Z[18]-.04,.14);estalo(Z[18]+.45,.05,1500);estalo(Z[18]+.8,.05,1500)
papel(Z[19]+.1*D(19),.4,.12);X.poe(Z[19]+.55*D(19),sininho(79,1.2),.09)
jingle(Z[20],Z[21]-.02,.05,.2,72)if 0 else sorrateira(Z[20],Z[21],.07)
zum(Z[21]-.12,.35,0,0,.12);chia(Z[21],Z[22],.08);tan(Z[21]+.05,45);boing(Z[21]+.35,.05,300)
zum(Z[22],.26,0,0,.1);X.poe(Z[22]+.28,kick(),1.);passo(Z[22]+.28,.5,350);ronco(Z[22]+.55,.85,.12)
# condomínio
ritmo(Z[23],Z[25]-.05,.15,'samba',48,(0,0,5,7));vozes(Z[23]+.1,Z[25]-Z[23]-.2,.035,8);tada(Z[23]+.05,.07,60);martelo(Z[24]+.35,.4)
ronco(Z[23]+1.6,.9,.06)
# caixa
ritmo(Z[25],Z[28]-.03,.09,'bossa',50,(0,5,7,0));arrasta(Z[25],Z[28],.03)
bip(Z[25]+D(25)*1.0/1.75);bip(Z[26]+D(26)*.9/1.7);bip(Z[27]+D(27)*.62,.2);ronco(Z[27]+.05,.6,.05,105)
X.poe(Z[28],kick(),.8);caixa_reg(Z[28]+.02,.2)
q=Z[29]
for k,m in enumerate((67,71,74)):voz(q+.02*k,m,min(1.2,D(29)-.1),.05,[(800,1.),(1300,.8)],.03,.08)
risca(Z[30]-.05,.14)
X.poe(Z[31]+.15*D(31),sininho(84,1.),.09);X.poe(Z[31]+.3*D(31),sininho(88,1.),.07)
caixa_reg(Z[32]+.1,.2);tada(Z[32]+.55,.11,60);ritmo(Z[32]+.9,fim-.1,.16,'samba',48,(0,5,7,0));rodinha(Z[32],Z[33]+.5*D(33),.07);palmas(Z[33]+.3,1.6,.07,26);X.poe(Z[33]+1.5,sininho(96,1.),.08)
final()
