import sys;from som import *
FR=json.load(open('frases.json'))
S=[[(0,.45,0)],[(1.21,2.67,0)],[(3.18,4.55,0)],[(5.43,6.36,2),(6.85,7.74,4)],[(7.87,10.37,0)],[(10.76,12.49,0)],[(13.29,14.98,0)],[(15.52,16.61,0)],[(17.18,17.76,0)],[(18.28,19.42,0)],[(19.84,20.60,4),(20.87,21.32,1),(21.51,21.82,2)],[(22.50,22.90,0)],[(23.60,24.95,0)],[(25.65,28.08,0)],[(28.24,29.18,0)],[(30.03,30.46,2),(30.62,31.73,5)],[(32.36,33.0,0)],[(33.58,34.51,0)],[(35.17,36.64,0)],[(37.04,37.46,2),(37.63,38.51,4)],[(39.15,40.52,0)],[(40.95,41.64,0)],[(41.765,42.42,0)],[(42.84,43.43,0)],[(44.13,44.82,2),(44.97,46.69,6),(47.22,47.73,2)],[(47.97,48.89,0)],[(49.69,51.17,0)],[(51.97,52.55,0)],[(53.27,54.06,0)],[(54.84,55.43,0)],[(56.12,57.31,0)],[(58.03,59.14,0)],[(59.86,60.64,0)],[(61.41,62.39,0)],[(62.90,63.69,0)],[(64.19,65.84,0)],[(66.53,68.28,0)],[(69.11,70.24,0)]]
# frases com respiro no meio: separa as palavras certas
GAP={0:.2,1:.2,2:.3,3:.85,4:.22,5:.4,6:.3,7:.75,8:.42,9:.35,10:.12,11:.55,12:.5,13:.1,14:.4,16:.12,17:.25,18:.3,19:.65,20:.22,21:.22,22:.45,23:.5,24:.12,25:.5,26:.3,27:.55,28:.4,29:1.05,30:.45,31:.3,32:.5,33:.28,34:.15,35:.85,36:3.35}
pecas,F,fim=corta('voz-02c.flac',S,FR,1.12,GAP,.3,1.0,.22)
print('duração',fim)
if len(sys.argv)<2:sys.exit()
CENAS=json.load(open('planos.json'))+[fim];P=[0]+[F[i]['s']-.06 for i in range(1,38)]+[fim];REG=F[36]['e']+.16;CHU=F[36]['e']+1.44;N=int(fim*SR);M=Faixa(N);X=Faixa(N);T=np.arange(N)/SR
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
jingle(0,P[2],.12)
d=P[3]-P[2]-.1;t=tt(d);X.poe(P[2]+.05,sosfilt(sos('band',[500,2600]),ruido(len(t)))*(t/d)**1.6*env(len(t),.05,.06),.3)
badum(e(3)+.1)
# 1987: fita velha
k=Faixa(N);q=P[4];i=0
while q<P[5]-.1:n,dd=J[i%len(J)];k.poe(q,sininho(67+n,.6),.13);q+=dd*.27;i+=1
w=T+.0025*np.sin(2*np.pi*1.7*T);y=np.interp(w,T,k.b);y=sosfilt(sos('band',[350,2800]),y)*1.5;j=int(P[5]*SR);y[j-1200:j]*=np.linspace(1,0,1200);y[j:]=0;M.b+=y
t=tt(P[5]-P[4]);X.poe(P[4],ruido(len(t))*env(len(t),.02,.03),.008)
# marcha nupcial (Wagner, 1850, domínio público) que desafina quando a noiva vai embora
def orgao(m,d,cai=0):t=tt(d);f=hz(m)*(1-cai*(t/d)**2);ph=2*np.pi*np.cumsum(f)/SR;return (np.sin(ph)+.5*np.sin(2*ph)+.3*np.sin(3*ph)+.2*np.sin(4*ph))*env(len(t),.02,.04)
for c0,c1 in((P[5],CENAS[6]),(CENAS[6],P[6])):
    q=c0+.02;D=c1-c0
    for m,b in((60,.22),(65,.2),(65,.08),(65,.36)):
        if q<c1-.05:
            for h in(0,4,7):M.poe(q,orgao(m+h-(5 if h==7 else 0),min(b*1.1*D/.9,c1-q),.25 if m==65 and b>.3 else 0),.035)
        q+=b*D/.9
def ha(f):t=tt(.11);return sum(np.sin(2*np.pi*f*h*t)*np.exp(-((f*h-900)/500)**2) for h in range(1,12))*env(len(t),.015,.05)+.12*ruido(len(t))*env(len(t),.01,.08)
for r,f in((0,210),(.05,300),(.09,250)):
    for h in range(3):X.poe(e(6)-.02+r+h*.13,ha(f*(1-.06*h)),.09)
# cara no prato: 0,58 s depois do corte
def tombo(g):t=tt(.4);return (np.sin(2*np.pi*(70*t+6*(1-np.exp(-t*30))))*np.exp(-t*14)+.4*ruido(len(t))*np.exp(-t*55))*g
X.poe(P[7]+.57,tombo(.75));
for h in range(3):X.poe(P[7]+.6+h*.07,sininho(96+h*3,.3),.07)
X.poe(P[7]+.95*(P[8]-P[7]),tombo(.3))
sorrateira(P[9],P[12],.13)
q=P[12]+.05*(P[13]-P[12]);d=.55*(P[13]-P[12]);t=tt(d);X.poe(q,np.sin(2*np.pi*np.cumsum(900-600*t/d)/SR)*env(len(t),.05,.05),.03)
u=P[12]+.6*(P[13]-P[12]);t=tt(.09);X.poe(u,np.sin(2*np.pi*420*t)*np.exp(-t*50)+.5*ruido(len(t))*np.exp(-t*90),.35);X.poe(u+.12,np.sin(2*np.pi*640*t)*np.exp(-t*50)+.4*ruido(len(t))*np.exp(-t*90),.3)
for h in range(2):t=tt(.1);X.poe(u+.3+h*.17,np.sin(2*np.pi*1500*t)*env(len(t),.005,.02),.06)
valsa(P[13]+.02,P[18],.135)
def oh(f,d=1.0):t=tt(d);ph=2*np.pi*np.cumsum(f*(1+.12*np.sin(np.pi*t/d))*(1+.01*np.sin(2*np.pi*5*t)))/SR;return sum(np.sin(ph*h)*(np.exp(-((f*h-560)/200)**2)+.4*np.exp(-((f*h-1000)/250)**2)) for h in range(1,9))*env(len(t),.12,.35)
for f in(330,370,415,300,392):X.poe(P[17]+rng.uniform(0,.12),sala(oh(f)),.07)
# tio chorando atrás da cordinha
def choro(a,b,g):t=tt(b-a);f=430+90*np.sin(2*np.pi*1.5*t)+22*np.sin(2*np.pi*9*t);ph=2*np.pi*np.cumsum(f)/SR;X.poe(a,sum(np.sin(ph*h)*np.exp(-((f*h-950)/420)**2) for h in range(1,7))*(.55+.45*np.sin(2*np.pi*3*t))*env(len(t),.05,.12),g)
choro(P[18],P[20]-.05,.09)
def viol(m,d):t=tt(d);f=hz(m)*(1+.006*np.sin(2*np.pi*5.8*t)*np.clip(t*3,0,1));ph=2*np.pi*np.cumsum(f)/SR;return sosfilt(sos('low',3800),sum(np.sin(ph*h)/h for h in range(1,14)))*env(len(t),.09,.12)
def triste(a,b,g=.05):
    q=a
    for m,d in((69,.62),(68,.42),(64,.9),(65,.55),(64,.42),(60,.9),(62,.5),(64,.5),(57,1.4)):
        if q<b-.2:M.poe(q,sala(viol(m,min(d*1.05,b-q))),g);q+=d
triste(P[18],P[20]-.1,.035)
jingle(P[20],P[23]-.05,.1)
for k in range(9):X.poe(P[21]+.1+k*.17+rng.uniform(0,.05),sininho(rng.choice([98,101,103]),.18),.05)
triste(P[23],P[27]-.1)
for k in range(5):
    q=P[23]+.3+k*.5
    if q<P[25]:t=tt(.03);X.poe(q,np.sin(2*np.pi*(1900 if k%2 else 1500)*t)*np.exp(-t*160),.09)
t=tt(.45);X.poe(P[24]+.28*(P[25]-P[24]),np.sin(2*np.pi*110*t)*np.exp(-t*25)+.3*np.sin(2*np.pi*230*t)*np.exp(-t*30),.35)
# lambida: guincho de vidro molhado, no ritmo da língua
t=tt(P[30]-P[29]-.2);w=np.sin(np.maximum(0,t)*6.5);v=np.abs(np.cos(t*6.5));f=900+520*w;X.poe(P[29]+.15,(np.sin(2*np.pi*np.cumsum(f)/SR)+.4*np.sin(2*np.pi*np.cumsum(f*2.01)/SR))*v**2*(.6+.4*np.sin(2*np.pi*38*t))*env(len(t),.05,.08),.2);X.poe(P[29]+.15,sosfilt(sos('band',[700,3200]),ruido(len(t)))*v*env(len(t),.05,.08),.17)
# celulares fotografando
for k in range(6):
    q=P[30]+.1+k*.21+rng.uniform(0,.05)
    if q<P[31]-.1:t=tt(.05);c=sosfilt(sos('high',2500),ruido(len(t)))*np.exp(-t*90);X.poe(q,c,.24);X.poe(q+.055,c,.18)
jingle(P[31],P[33]-.05,.12)
def fogo(q,g=.5):
    t=tt(.4);X.poe(q-.4,np.sin(2*np.pi*np.cumsum(700+2400*t)/SR)*env(len(t),.1,.05),.02*g/.5);t=tt(1.1);X.poe(q,sosfilt(sos('low',900),ruido(len(t)))*np.exp(-t*7)*1.3+.6*np.sin(2*np.pi*55*t)*np.exp(-t*9)+.25*sosfilt(sos('high',4000),ruido(len(t)))*np.exp(-t*4)*(rng.random(len(t))>.985)*6,g)
for k in range(5):
    q=P[33]+.1+k*.31
    if q<P[34]:fogo(q,.42)
A0=X;X=Faixa(N)
for q in np.arange(P[34]+.3,fim-.4,.83):fogo(q+rng.uniform(-.15,.15),.5)
y=sosfilt(sos('low',260,3),X.b)*.9;X=A0;y[int((CHU+.5)*SR):int(P[37]*SR)]*=.3;X.b+=y
t=tt(P[35]-P[34]);X.poe(P[34],np.sin(2*np.pi*np.cumsum(180+300*(t/t[-1])**2)/SR)*(1+.3*np.sin(2*np.pi*12*t))*env(len(t),.15,.03),.035)
ag=sosfilt(sos('band',[900,7500]),ruido(N));X.b+=ag*np.interp(T,[P[35]-.01,P[35],P[36]-.01,P[36],CHU-.01,CHU,CHU+.36,CHU+.43],[0,.12,.12,0,0,.12,.03,0])
ab=sosfilt(sos('low',700),ruido(N));X.b+=ab*np.interp(T,[P[36]-.01,P[36],REG+.1,CHU-.1,CHU],[0,.07,.07,.012,0])
badum(e(35)+.1,.55)
# assobio de quem finge que não ouviu
q=P[36]+.1
for m,d in((84,.16),(88,.16),(91,.3),(88,.16),(91,.42)):
    if q<REG-.1:t=tt(d);X.poe(q,sosfilt(sos('band',[700,3500]),np.sin(2*np.pi*np.cumsum(hz(m-5)*(1+.012*np.sin(2*np.pi*6*t)))/SR)+.12*ruido(len(t)))*env(len(t),.03,.04),.075);q+=d+.03
t=tt(CHU-REG-.12);f=520+140*np.sin(2*np.pi*2.6*t)+60*np.sin(2*np.pi*17*t);X.poe(REG+.05,sosfilt(sos('band',[400,3200]),np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)))*(.5+.5*np.abs(np.sin(2*np.pi*1.7*t)))*env(len(t),.05,.1),.1)
q=CHU+1.45+.33;t=tt(.35);X.poe(q,np.sin(2*np.pi*np.cumsum(750+1300*np.clip(t*9,0,1))/SR)*np.exp(-t*20),.8);t=tt(.5);X.poe(q+.02,sala(np.sin(2*np.pi*1500*t)*np.exp(-t*22),.8),.12)
# assinatura do Valdir
for m,o in((57,0),(64,.0),(69,.13),(76,.26)):M.poe(e(37)+.04+o,pizz(m,.8),.3)
fecha(pecas,M.b*1.35+X.b,N,'mix.wav',P)
