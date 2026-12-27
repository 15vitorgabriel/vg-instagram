from efeitos import *
GAP={0:.35,1:.45,2:.5,3:1.0,4:.6,5:.35,6:.6,7:1.1,8:.3,9:.25,10:.4,11:.8,12:.35,13:.9,14:.5,15:.3,16:1.0,17:.4,18:.9,19:.9,20:.4,21:.8,22:1.0,23:.45,24:1.1,25:.3,26:1.3,27:.6,28:.35,29:.8,30:.6}
prep('13',GAP,.25,3.6,1.12)
D=lambda k:Z[k+1]-Z[k]
def bee(q,d=.7,g=.13,m=62): # cabra
    t=tt(d);f=hz(m)*(1-.06*t/d)*(1+.05*np.sin(2*np.pi*11*t));ph=np.cumsum(f)/SR;s=sum(np.sin(2*np.pi*ph*h)/h**.6 for h in range(1,26))+.25*ruido(len(t));o=sum(a*sosfilt(sos('band',[c*.85,c*1.17]),s) for c,a in((720,1.),(1650,.9),(2700,.4)));X.poe(q,o*(.55+.45*np.sin(2*np.pi*11*t))*env(len(t),.04,.12),g*.6)
def chuvaS(a,b,g=.07):t=tt(b-a);X.poe(a,sosfilt(sos('high',1400),ruido(len(t)))*env(len(t),.4,.25),g*.5);[X.poe(q,np.sin(2*np.pi*rng.uniform(900,2200)*tt(.03))*np.exp(-tt(.03)*150),g*.8) for q in np.sort(rng.uniform(a+.3,b-.05,int(16*(b-a))))]
def desaba(q,d=1.3,g=.5):
    t=tt(d);X.poe(q,sosfilt(sos('low',260),ruido(len(t)))*np.exp(-t*3.2),g*1.6);X.poe(q,kick(),1.1);X.poe(q,sosfilt(sos('band',[400,3000]),ruido(len(t)))*np.exp(-t*5),g*.45)
    for k in range(12):estalo(q+rng.uniform(.05,d),.12*rng.uniform(.4,1),rng.uniform(500,1300))
def range_(q,d,g=.05):t=tt(d);f=140+90*np.sin(2*np.pi*1.3*t)+60*t/d;X.poe(q,np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(rng.random(len(t)//500+1)**2).repeat(500)[:len(t)]*env(len(t),.05,.08),g)
def passaro(a,b,g=.03):
    q=a+.2
    while q<b-.3:
        for k in range(3):t=tt(.07);X.poe(q+k*.1,np.sin(2*np.pi*np.cumsum(2900+900*np.sin(2*np.pi*9*t+k))/SR)*np.sin(np.pi*t/.07),g)
        q+=rng.uniform(.8,1.5)
ritmo(Z[0],Z[4]-.05,.13,'bossa',50,(0,5,7,0));tada(.12,.07,60);passaro(Z[0],Z[4],.03)
zum(Z[1]+.1,1.4,0,0,.09);boing(Z[1]+1.3,.05,240)
for k in range(3):estalo(Z[2]+.12+k*.33,.16,2300)
bee(Z[3]+.35,.8,.13);mastiga(Z[3]+1.2,Z[4]-.1,.05,.25)
sorrateira(Z[4],Z[5]-.05,.10);risca(Z[5]-.05,.10);X.poe(P[6]+.42,sininho(88,1.3),.1);X.poe(P[6]+.5,sininho(95,1.),.05)
zum(Z[7]+.15,.25,0,0,.1);martelo(Z[7]+.5,.9);caixa_reg(Z[7]+.6,.18);martelo(Z[7]+1.07,.7)
ritmo(Z[8],Z[14]-.05,.12,'bossa',52,(0,5,7,0))
for k in range(3):passo(Z[8]+.05+k*.3,.16)
sorrateira(Z[9],Z[11]-.05,.05);X.poe(Z[11],sum(sininho(m,2.) for m in(72,76,79,84)),.06);X.poe(Z[11]+.1,sininho(96,1.4),.05)
vento(Z[13],Z[14],.05,700);bee(Z[13]+.75,.45,.09,64)
for k in range(5):passo(Z[13]+.1+k*.27,.12,1500)
t=tt(1.4);X.poe(Z[14]+.05,sosfilt(sos('low',160),ruido(len(t)))*np.sin(np.pi*t/1.4)*(.7+.3*np.sin(2*np.pi*5*t)),.5)
chuvaS(Z[14],Z[16]+.1,.09);ritmo(Z[15],Z[17]-.05,.13,'praia',48,(0,4,5,7),100);splash(Z[15]+.05,.2);splash(Z[16]+.05,.12);bee(Z[16]+1.75,.4,.08,60)
sorrateira(Z[17],Z[18],.09);ritmo(Z[18],Z[19]-.02,.12,'bossa',52,(0,5));mastiga(Z[18]+.2,Z[19]-.15,.09,.22);sino(Z[18]+.05,.07,84)
range_(Z[19]+.02,.5,.07);zum(Z[19]+.4,.55,0,0,.2);desaba(Z[19]+.97,1.4,.55)
for k in range(5):estalo(Z[20]+.1+k*.27,.06,900)
oh(Z[20]+.05,.06,.8);grilo(Z[21],Z[22]-.05,.05)
for k in range(3):estalo(Z[21]+.3+k*.45,.05,800)
tada(Z[22]+.02,.10,60);range_(Z[22]+.45,.3,.05);X.poe(Z[22]+.9,kick(),.8);martelo(Z[22]+.9,.6)
q=Z[23]+.08
while q<Z[24]-.25:voz(q,70+rng.integers(0,3),.38,.05,[(750,1.),(1300,.7)],.05,.06);q+=.44
for k,m in enumerate((60,64,67,72,76)):M.poe(Z[24]+k*.09,sininho(m+12,1.8),.09);M.poe(Z[24],pizz(48,1.),.2)
ritmo(Z[24]+.45,Z[25]+.5*D(25),.09,'bossa',52,(0,5))
for k in range(5):estalo(Z[25]+.2+k*.14,.03,3200)
vento(Z[25]+.5*D(25),Z[26]+.3,.16,600);papel(Z[25]+.6*D(25),.6,.2);range_(Z[25]+.7*D(25),.5,.07)
desaba(Z[26]+.5,1.6,.7);zum(Z[26]+.05,.5,0,0,.2);[estalo(Z[26]+1.1+k*.22,.08,700-60*k) for k in range(4)]
sorrateira(Z[27],Z[28]-.05,.10);X.poe(Z[27]+.3,sininho(60,1.4),.05);risca(Z[28]-.05,.10);passaro(Z[28],Z[29],.03)
range_(Z[29]+.2*D(29),.55*D(29),.06);X.poe(Z[29]+.78*D(29),sininho(84,1.2),.1)
tan(Z[30]+.05,50);caixa_reg(Z[30]+.15,.16)
for k in range(5):passo(Z[31]+.02+k*.12,.14,1500)
martelo(Z[31]+.54,.8);bee(Z[31]+.75,.8,.16)
ritmo(Z[31]+1.5,fim-.1,.15,'bossa',52,(0,5,7,0));mastiga(Z[32]+.4,Z[32]+1.6,.09,.22);bee(Z[32]+1.55,.9,.15,61)
final()
