import sys;from som import *
FR=json.load(open('frases.json'))
S=[[(0,1.27,0)],[(1.85,4.06,0)],[(4.75,5.85,0)],[(6.61,8.03,0)],[(8.66,10.80,0)],[(11.68,12.34,0)],[(12.92,13.38,0)],[(13.92,14.46,0)],[(15.0,15.53,0)],[(16.13,16.61,0)],[(17.10,19.46,0)],[(20.45,21.02,0)],[(21.77,22.48,0)],[(23.13,23.84,2),(24.06,24.92,3)],[(25.52,26.50,0)],[(27.20,27.39,1),(27.86,28.59,4)],[(29.22,30.67,0)],[(31.12,31.55,1),(31.98,32.63,2)],[(33.20,33.98,0)],[(34.62,35.10,0)],[(35.84,36.22,1),(36.78,37.81,4)],[(38.50,39.23,0)],[(39.82,40.55,0)],[(41.11,41.51,1),(42.05,42.54,2)],[(43.11,43.81,0)],[(44.58,45.86,0)],[(46.53,47.88,0)],[(48.85,50.34,0)],[(51.01,51.53,2),(51.98,52.29,1)],[(52.87,54.37,0)],[(55.11,55.46,0)],[(56.06,56.65,2),(57.0,57.77,3)],[(58.25,59.23,0)],[(59.69,60.36,0)],[(61.02,62.93,0)],[(63.54,64.55,3),(64.72,65.58,3)],[(66.39,67.03,0)],[(67.75,68.69,0)],[(69.49,71.08,0)]]
GAP={0:.22,1:.3,2:.75,3:.25,4:.5,5:.34,6:.34,7:.34,8:.42,9:.6,10:.75,11:.45,12:.45,13:.18,14:.45,15:.45,16:.95,17:.45,18:.55,19:.95,20:.35,21:.55,22:1.1,23:.75,24:.15,25:.55,26:.9,27:1.05,28:.4,29:.45,30:1.15,31:.4,32:.45,33:.75,34:.6,35:.8,36:.5,37:.75}
pecas,F,fim=corta('voz-03.flac',S,FR,1.12,GAP,.3,1.9,.3)
print('duração',fim)
if len(sys.argv)<2:sys.exit()
CENAS=json.load(open('planos.json'))+[fim];P=[0]+[F[i]['s']-.06 for i in range(1,39)]+[fim];N=int(fim*SR);M=Faixa(N);X=Faixa(N);T=np.arange(N)/SR;e=lambda i:F[i]['e']
# "Jingle Bells" (1857, domínio público)
J=[(4,1),(4,1),(4,2),(4,1),(4,1),(4,2),(4,1),(7,1),(0,1.5),(2,.5),(4,4),(5,1),(5,1),(5,1.5),(5,.5),(5,1),(4,1),(4,1),(4,.5),(4,.5),(4,1),(2,1),(2,1),(4,1),(2,2),(7,2)]
BX=[0,0,0,0,5,0,2,7]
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
# --- mesa e a chegada da Sônia
jingle(0,P[3]-.02,.12)
for k in range(5):garfada(.12+k*.27+rng.uniform(0,.06),.07)
X.poe(P[2]+.02,sininho(91,.8),.1)
risca(P[3]-.03,.3)
sorrateira(P[3]+.4,P[5]-.2,.11)
papel(P[3]+.35,.35,.22)
for i in range(5):
    q=CENAS[5+i];zum(q-.07,.16,0,0,.05);X.poe(q,sininho(84-i,.5),.07);carimbo(q+.27,.5);errado(q+.26,.085)
# banheiro: eco e mordidas escondidas
t=tt(P[11]-P[10]);X.poe(P[10],sosfilt(sos('low',500),ruido(len(t)))*env(len(t),.1,.1),.012)
q=P[10]+.15
while q<P[11]-.2:
    y0=X.b.copy();nhac(q,.2);d=X.b-y0;i=int(q*SR);sg=d[i:i+int(.14*SR)];X.b=y0;X.poe(q,sala(sg,.7),1);q+=.59
# Valdir
sorrateira(P[12],P[15]-.1,.13)
t=tt(.3);X.poe(P[13]+.12,sosfilt(sos('band',[250,900]),ruido(len(t)))*np.sin(np.pi*t/.3)*.6,.08)
for k,i in enumerate((15,17,20,23,28)):numero(CENAS[{15:15,17:18,20:21,23:24,28:29}[i]]+.02,k)
nhac(CENAS[16]+.05,.4)
sorrateira(CENAS[16]+.35,P[17],.09)
mastiga(P[16]+.03,P[16]+.74,.17,.24,.6)
t=tt(.3);X.poe(P[16]+.98,np.sin(2*np.pi*np.cumsum(330-90*t/.3)/SR)*env(len(t),.02,.08),.10) # engole seco
def faisca(q,g=.12):t=tt(.1);X.poe(q,sosfilt(sos('high',1800),ruido(len(t)))*(rng.random(len(t)//120+1)>.55).repeat(120)[:len(t)]*np.exp(-t*18),g)
for k in range(4):faisca(CENAS[18]+.25+k*.33+rng.uniform(0,.08))
sorrateira(P[17]+.3,P[18],.09,k0=4)
# a vó acesa: zumbido elétrico e musiquinha de pisca-pisca chinês
t=tt(P[20]-P[18]-.55);X.poe(P[18]+.5,(np.sin(2*np.pi*60*t)+.6*np.sin(2*np.pi*120*t)+.3*np.sin(2*np.pi*240*t))*(.7+.3*np.sign(np.sin(2*np.pi*4*t)))*env(len(t),.08,.03),.05)
q=P[19]-.02
for n,d in J:
    if q>P[20]-.08:break
    t=tt(min(.1*d,.2));X.poe(q,np.sign(np.sin(2*np.pi*hz(84+n)*t))*env(len(t),.003,.02),.045);q+=.13*d
# presépio
for k,m in enumerate((72,76,79,84)):M.poe(P[20]+.03+k*.12,sininho(m,1.2),.07)
sorrateira(P[20]+.6,P[21],.08)
def grilo(q,g=.05):
    for k in range(3):t=tt(.045);X.poe(q+k*.06,np.sin(2*np.pi*4300*t)*np.sin(np.pi*t/.045),g)
q=P[21]+.15
while q<P[23]-.2:grilo(q,.06);q+=.62
t=tt(.32);X.poe(P[23]-.62,np.sin(2*np.pi*np.cumsum(300-110*t/.32)/SR)*env(len(t),.02,.08),.13);X.poe(P[23]-.36,sosfilt(sos('band',[250,1700]),np.sign(np.sin(2*np.pi*np.cumsum(170+30*np.sin(2*np.pi*13*tt(.3)))/SR)))*env(int(.3*SR),.04,.09),.06) # o camelo desce reclamando
# carro
buzina(P[23]+.05,.10);buzina(P[23]+.22,.10)
q=CENAS[24]+.42*(CENAS[25]-CENAS[24]);risca(q,.12);X.poe(q+.05,sala(np.sin(2*np.pi*(95*tt(.5)))*np.exp(-tt(.5)*9)+.4*np.sin(2*np.pi*611*tt(.5))*np.exp(-tt(.5)*8),.5),.22)
for k in range(5):t=tt(.05);X.poe(q+.3+k*.11*(1-.1*k),np.sin(2*np.pi*(480+60*k)*t)*np.exp(-t*70),.13*(1-.15*k)) # calota rodando
t=tt(P[25]-P[24]);X.poe(P[24],np.sin(2*np.pi*np.cumsum(200+500*(t/t[-1])**2)/SR)*env(len(t),.05,.02),.04)
badum(e(25)+.08,.5)
# todo mundo vira
for k in range(3):zum(P[26]+(.15+k*.13)*(P[27]-P[26]),.2,0,0,.07)
sorrateira(P[26]+.9,P[28],.10)
q=P[27]+.25*(P[28]-P[27])
for k in range(4):t=tt(.16);X.poe(q+k*.28,sosfilt(sos('band',[600,2600]),ruido(len(t)))*np.sin(np.pi*t/.16)**2,.09)
buzina(e(27)+.3,.13,.16,.8);buzina(e(27)+.52,.13,.26,.8) # a buzina ainda toca na barriga
# papel
sorrateira(P[28]+.4,P[30],.13)
papel(P[29]+.42*(P[30]-P[29]),.3,.3);zum(P[29]+.42*(P[30]-P[29]),.18,0,0,.06)
nhac(P[30]+.40,.4,1.3);papel(P[30]+.4,.2,.3)
q=P[30]+.62
while q<P[31]-.12:papel(q,.13,.17);nhac(q,.08,1.4);q+=.35
# paz
jingle(P[31],P[34]-.05,.12)
q=P[31]+.1
while q<P[33]-.1:garfada(q,.055);q+=rng.uniform(.2,.4)
mastiga(P[32]+.05,P[33]-.1,.09,.19)
# a balança: trovão e passos
risca(P[34]-.04,.26)
t=tt(P[35]-P[34]);X.poe(P[34],(np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*58.3*t)+.4*np.sin(2*np.pi*82.4*t))*(t/t[-1])*env(len(t),.1,.05),.12)
for k in range(4):t=tt(.14);X.poe(P[34]+.12+k*.33,np.sin(2*np.pi*(85*t+4*(1-np.exp(-t*40))))*np.exp(-t*26),.45)
t=tt(1.5);tr=sosfilt(sos('low',420,3),ruido(len(t)))*np.exp(-t*2.6)*(.7+.3*np.sin(2*np.pi*7*t))*3;tr[:int(.12*SR)]+=sosfilt(sos('high',1500),ruido(int(.12*SR)))*np.exp(-tt(.12)*30)*1.2;X.poe(P[34]+1.0,tr*env(len(t),.004,.3),.42)
# prende a barriga
d=P[36]-P[35];t=tt(.42);X.poe(P[35]+.18*d,sosfilt(sos('band',[900,6000]),ruido(len(t)))*(t/.42)**1.7*env(len(t),.02,.03),.22)
t=tt(.6*d);X.poe(P[35]+.4*d,np.sin(2*np.pi*np.cumsum(900+60*np.sin(2*np.pi*9*t)+260*t/t[-1])/SR)*env(len(t),.08,.03),.022) # apito de quem está segurando
sorrateira(P[36]+.3,P[38],.13)
zum(P[37]+.2*(P[38]-P[37]),.25,0,0,.06)
# garfo, faca e a mordida final
for k in range(3):t=tt(.2);X.poe(P[38]+.12+k*.42,sosfilt(sos('high',2500),ruido(len(t)))*np.sin(np.pi*t/.2)**2+.5*np.sin(2*np.pi*(3200+900*t/.2)*t)*np.sin(np.pi*t/.2)**2,.10)
q=CENAS[40];nhac(q+.0,.7,.8);X.poe(q,sala(sum(np.sin(2*np.pi*f*tt(.5))*np.exp(-tt(.5)*12) for f in(410,733,1190)),.4),.12)
for k in range(3):t=tt(.5);X.poe(q+.08,np.sin(2*np.pi*np.cumsum(500+260*np.sin(2*np.pi*11*t)*np.exp(-t*3))/SR)*np.exp(-t*7),.05) # a mola
mastiga(q+.32,fim-.25,.16,.314,.75)
for m,o in((57,0),(64,.0),(69,.13),(76,.26)):M.poe(e(38)+.75+o,pizz(m,.8),.3)
fecha(pecas,M.b*1.35+X.b,N,'mix.wav',P)
