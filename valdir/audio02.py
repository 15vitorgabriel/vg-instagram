import sys;from som import *
FR=json.load(open('frases.json'))
S=[[(0,.76,0)],[(1.39,2.81,0)],[(3.42,5.17,0)],[(5.93,7.40,0)],[(7.94,8.81,2),(9.0,9.66,4)],[(10.35,12.97,0)],[(13.66,14.84,0)],[(15.38,16.09,0)],[(16.65,17.70,0)],[(18.30,19.10,4),(19.59,20.03,1),(20.62,21.01,2)],[(21.55,22.05,0)],[(22.78,24.41,0)],[(25.03,27.76,0)],[(28.36,29.36,0)],[(30.03,30.49,2),(30.76,31.88,5)],[(32.64,33.35,0)],[(34.08,35.40,3),(35.97,36.40,1),(36.88,37.38,2)],[(38.11,39.57,0)],[(40.08,40.75,0)],[(41.32,41.95,0)],[(42.66,43.16,2),(43.63,44.12,3)],[(44.90,47.68,0)],[(48.35,48.86,1),(49.27,50.20,3)],[(51.03,51.73,0)],[(52.36,53.27,0)],[(54.17,54.91,3),(55.14,56.07,2)],[(56.36,57.19,0)],[(57.96,59.29,0)],[(60.02,60.68,0)],[(61.54,62.69,0)],[(63.47,64.47,0)],[(65.11,65.89,2),(66.06,67.01,4)],[(67.90,68.59,0)],[(69.45,70.42,0)]]
GAP={0:.2,1:.2,2:.35,3:.25,4:.95,5:.3,7:.45,8:.35,9:.12,10:.6,11:.55,12:.1,13:.45,15:.12,16:.4,18:.25,19:.35,20:.7,21:.12,22:.4,23:.15,24:.55,26:.35,28:.6,29:.3,30:.15,31:1.0,32:.35}
pecas,F,fim=corta('voz-02.flac',S,FR,1.1,GAP,.3,2.95)
print('duração',fim)
if len(sys.argv)<2:sys.exit()
CENAS=json.load(open('planos.json'))+[fim];P=[0]+[F[i]['s']-.06 for i in range(1,34)]+[CENAS[-2],fim];N=int(fim*SR);M=Faixa(N);X=Faixa(N);T=np.arange(N)/SR
# "Jingle Bells" (1857, domínio público) em caixinha de música; em tom menor quando o Valdir apronta
J=[(4,1),(4,1),(4,2),(4,1),(4,1),(4,2),(4,1),(7,1),(0,1.5),(2,.5),(4,4),(5,1),(5,1),(5,1.5),(5,.5),(5,1),(4,1),(4,1),(4,.5),(4,.5),(4,1),(2,1),(2,1),(4,1),(2,2),(7,2)]
BX=[0,0,0,0,5,0,2,7]
def jingle(a,b,g,menor=False,bt=.27,ton=72,guizos=True,som=sininho):
    q=a;i=0
    while q<b-.05:
        n,d=J[i%len(J)];n=n-1 if menor and n==4 else n;x=som(ton+n);k=int(min(len(x),(b-q+.15)*SR));M.poe(q,x[:k]*env(k,.001,min(.08,k/SR/3)),g);q+=d*bt;i+=1
    q=a;k=0
    while q<b-.05:
        if guizos:M.poe(q,guizo(),g*(.9 if k%2==0 else .5))
        if k%2==0:M.poe(q,pizz(ton-24+BX[(k//4)%8]+(7 if k%4==2 else 0)),g*.75)
        q+=bt;k+=1
def valsa(a,b,g):
    AC=[(48,64,67,72),(43,62,67,71),(45,60,64,69),(41,60,65,69),(48,64,67,72),(43,59,65,67)];ME=[76,79,84,83,79,74,72,76,81,81,79,77,76,74,72,71,74,79];q=a;k=0
    while q<b-.05:
        c=AC[(k//3)%6]
        if k%3==0:M.poe(q,cravo(c[0],.7),g)
        else:
            for m in c[1:]:M.poe(q,cravo(m,.3),g*.35)
        M.poe(q,cravo(ME[k%18],.45),g*.9);q+=.29;k+=1
def sorrateira(a,b,g):
    L=[45,None,52,None,51,None,52,None,45,57,52,None,50,49,48,47];A=[None,None,72,None,None,71,72,None,None,None,75,75,None,None,68,None];q=a;k=0
    while q<b-.1:
        for l,h in((L,1),(A,.55)):
            if l[k%16]:M.poe(q,pizz(l[k%16]),g*h)
        q+=.263;k+=1
def badum(q,g=.6):X.poe(q,tom(190),g);X.poe(q+.13,tom(140),g);X.poe(q+.30,kick(),g);X.poe(q+.30,prato(.8,5),g*1.1)
e=lambda i:F[i]['e']
jingle(0,P[2],.12);
# respira fundo
d=P[3]-P[2]-.1;t=tt(d);X.poe(P[2]+.05,sosfilt(sos('band',[500,2600]),ruido(len(t)))*(t/d)**1.6*env(len(t),.05,.06),.3)
t=tt(P[4]-P[3]);X.poe(P[3],np.sin(2*np.pi*np.cumsum(180+260*(t/t[-1])**2)/SR)*(1+.3*np.sin(2*np.pi*11*t))*env(len(t),.2,.03),.035)
badum(e(4)+.1)
# risada de 1987 / fita
i0=P[5];t=tt(P[6]-P[5]);k=Faixa(N)
q=i0;i=0
while q<P[6]-.1:n,dd=J[i%len(J)];k.poe(q,sininho(67+n,.6),.13);q+=dd*.27;i+=1
w=T+.0025*np.sin(2*np.pi*1.7*T);y=np.interp(w,T,k.b);y=sosfilt(sos('band',[350,2800]),y)*1.5;j=int(P[6]*SR);y[j-1200:j]*=np.linspace(1,0,1200);y[j:]=0;M.b+=y;X.poe(i0,ruido(len(t))*env(len(t),.02,.03),.008)
# risadinha sem graça
def ha(f):t=tt(.11);return sum(np.sin(2*np.pi*f*h*t)*np.exp(-((f*h-900)/500)**2) for h in range(1,12))*env(len(t),.015,.05)+.12*ruido(len(t))*env(len(t),.01,.08)
for r,f in((0,210),(.05,300),(.09,250)):
    for h in range(3):X.poe(e(6)-.02+r+h*.15,ha(f*(1-.06*h)),.1)
sorrateira(P[8],P[11],.13)
# vitrine: descida, tranca e alarme
q=P[11]+.05*(P[12]-P[11]);d=.55*(P[12]-P[11]);t=tt(d);X.poe(q,np.sin(2*np.pi*np.cumsum(900-600*t/d)/SR)*env(len(t),.05,.05),.03)
u=P[11]+.6*(P[12]-P[11]);t=tt(.09);X.poe(u,np.sin(2*np.pi*420*t)*np.exp(-t*50)+.5*ruido(len(t))*np.exp(-t*90),.35);X.poe(u+.12,np.sin(2*np.pi*640*t)*np.exp(-t*50)+.4*ruido(len(t))*np.exp(-t*90),.3)
for h in range(2):t=tt(.1);X.poe(u+.3+h*.17,np.sin(2*np.pi*1500*t)*env(len(t),.005,.02),.06)
valsa(P[12]+.02,P[17],.135)
# crianças "ohhh"
def oh(f,d=1.0):t=tt(d);ph=2*np.pi*np.cumsum(f*(1+.12*np.sin(np.pi*t/d))*(1+.01*np.sin(2*np.pi*5*t)))/SR;return sum(np.sin(ph*h)*(np.exp(-((f*h-560)/200)**2)+.4*np.exp(-((f*h-1000)/250)**2)) for h in range(1,9))*env(len(t),.12,.35)
for f in(330,370,415,300,392):X.poe(P[16]+rng.uniform(0,.12),sala(oh(f)),.08)
jingle(P[17],P[19],.1)
# talheres
for k in range(5):X.poe(P[18]+.1+k*.19+rng.uniform(0,.05),sininho(rng.choice([98,101,103]),.18),.05)
# tio sozinho: violino triste (duas notas) e relógio
def viol(m,d):t=tt(d);f=hz(m)*(1+.006*np.sin(2*np.pi*5.8*t)*np.clip(t*3,0,1));ph=2*np.pi*np.cumsum(f)/SR;return sosfilt(sos('low',3800),sum(np.sin(ph*h)/h for h in range(1,14)))*env(len(t),.09,.12)
q=P[19]+.05
for m,d in((69,.62),(68,.42),(64,.9),(65,.55),(64,.42),(60,1.3)):
    if q<P[23]-.2:M.poe(q,sala(viol(m,min(d*1.05,P[23]-q))),.05);q+=d
for k in range(8):
    q=P[20]+.1+k*.5
    if q<P[22]:t=tt(.03);X.poe(q,np.sin(2*np.pi*(1900 if k%2 else 1500)*t)*np.exp(-t*160),.09)
t=tt(.45);X.poe(P[21]+.28*(P[22]-P[21]),np.sin(2*np.pi*110*t)*np.exp(-t*25)+.3*np.sin(2*np.pi*230*t)*np.exp(-t*30),.35)
sorrateira(P[23],P[25]-.05,.11)
# choro
t=tt(P[27]-P[25]-.05);f=430+90*np.sin(2*np.pi*1.5*t)+22*np.sin(2*np.pi*9*t);ph=2*np.pi*np.cumsum(f)/SR;X.poe(P[25],sum(np.sin(ph*h)*np.exp(-((f*h-950)/420)**2) for h in range(1,7))*(.55+.45*np.sin(2*np.pi*3*t))*env(len(t),.05,.2),.1)
jingle(P[27],P[29]-.05,.12)
# ano-novo: assobios e estouros
def fogo(q,g=.5):
    t=tt(.4);X.poe(q-.4,np.sin(2*np.pi*np.cumsum(700+2400*t)/SR)*env(len(t),.1,.05),.02*g/.5);t=tt(1.1);X.poe(q,sosfilt(sos('low',900),ruido(len(t)))*np.exp(-t*7)*1.3+.6*np.sin(2*np.pi*55*t)*np.exp(-t*9)+.25*sosfilt(sos('high',4000),ruido(len(t)))*np.exp(-t*4)*(rng.random(len(t))>.985)*6,g)
for k in range(5):
    q=P[29]+.1+k*.31
    if q<P[30]:fogo(q,.42)
g0=len(X.b);Y=Faixa(N);A=X;X=Y
for q in np.arange(P[30]+.3,fim-.4,.83):fogo(q+rng.uniform(-.15,.15),.5)
X=A;y=sosfilt(sos('low',260,3),Y.b)*1.0;y[int((P[34]+.6)*SR):]*=.35;X.b+=y
t=tt(P[31]-P[30]);X.poe(P[30],np.sin(2*np.pi*np.cumsum(180+300*(t/t[-1])**2)/SR)*(1+.3*np.sin(2*np.pi*12*t))*env(len(t),.15,.03),.035)
# chuveiro: liga, some abafado e morre quando ele fecha o registro
n=N;ag=sosfilt(sos('band',[900,7500]),ruido(n));vol=np.interp(T,[P[31]-.01,P[31],P[32]-.01,P[32],P[34]-.01,P[34],P[34]+.38,P[34]+.45],[0,.12,.12,0,0,.12,.03,0]);X.b+=ag*vol
ab=sosfilt(sos('low',700),ruido(n));X.b+=ab*np.interp(T,[P[32]-.01,P[32],P[33]+.1,P[34]-.1,P[34]],[0,.07,.07,.012,0])
badum(e(31)+.12,.55)
sorrateira(P[32]+.45,P[33],.1)
# registro rangendo
t=tt(.95*(P[34]-P[33]));f=520+140*np.sin(2*np.pi*2.6*t)+60*np.sin(2*np.pi*17*t);X.poe(P[33]+.08,sosfilt(sos('band',[400,3200]),np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)))*(.5+.5*np.abs(np.sin(2*np.pi*1.7*t)))*env(len(t),.05,.1),.09)
# a gota (a imagem solta em 1,45 s e chega na testa ~0,33 s depois)
q=P[34]+1.45+.33;t=tt(.35);X.poe(q,np.sin(2*np.pi*np.cumsum(750+1300*np.clip(t*9,0,1))/SR)*np.exp(-t*20),.8)
t=tt(.5);X.poe(q+.02,sala(np.sin(2*np.pi*1500*t)*np.exp(-t*22),.8),.12)
fecha(pecas,M.b*1.35+X.b,N,'mix.wav',P)
