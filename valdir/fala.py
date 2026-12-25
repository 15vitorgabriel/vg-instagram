# Casa o roteiro com a voz: python3 fala.py NN -> fala-NN.json (frases e trechos de cada uma)
import sys,re,json,subprocess,numpy as np
n=sys.argv[1];SR=24000
txt=open(f'roteiro-{n}.txt').read()
FR=[s.strip() for s in re.findall(r'[^.!?:]+[.!?:]+',txt.replace('\n',' '))]
U=[(i,u.strip()) for i,f in enumerate(FR) for u in re.findall(r'[^,]+,?',f)]
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'voz-{n}.flac','-f','f32le','-ar',str(SR),'-ac','1','-'],capture_output=True).stdout,np.float32)
h=int(.01*SR);lv=np.array([20*np.log10(np.sqrt((x[i:i+h]**2).mean())+1e-6) for i in range(0,len(x)-h,h)])
def centro(a,b):s=x[int(a*SR):int(b*SR)];S=abs(np.fft.rfft(s*np.hanning(len(s))));return (S*np.fft.rfftfreq(len(s),1/SR)).sum()/S.sum()
# estouro no fim: ruído agudo e alto grudado no final do arquivo
fim=len(x)/SR;t=fim
while t>fim-1.2 and (centro(t-.04,t)>3300 or lv[min(len(lv)-1,int((t-.02)*100))]<-45):t-=.02
alto=lv[int(t*100):].max() if t<fim-.03 else -99
fimv=t+.02;print(f'arquivo {fim:.2f}, voz até {fimv:.2f}, resto com pico {alto:.0f} dB')
L=[];i=0;q=lv>-40
while i<len(lv):
    if q[i]:
        j=i
        while j<len(lv) and lv[j:j+(9 if n=="10" else 15)].max(initial=-99)>-40:j+=1
        if (j-i)>6 and i/100<fimv:L.append((i/100,min(j/100+.01,fimv)))
        i=j
    i+=1
N,M=len(L),len(U);tam=[len(u)+(2 if re.search(r'\d',u) else 0) for _,u in U];rate=sum(b-a for a,b in L)/sum(tam)
D=np.full((M+1,N+1),1e9);D[0,0]=0;V={}
for m in range(M+1):
    for k in range(N+1):
        if D[m,k]>1e8:continue
        for dm,dk in((1,1),(1,2),(1,3),(2,1),(3,1),(4,1)):
            if m+dm>M or k+dk>N:continue
            e=sum(tam[m:m+dm])*rate;d=sum(b-a for a,b in L[k:k+dk]);c=(d-e)**2/(e+.15)
            if dk>1:c+=.06*(dk-1)+1.2*max(0,max(L[z+1][0]-L[z][1] for z in range(k,k+dk-1))-.38)
            if U[m][0]!=U[m+dm-1][0]:c+=3
            if m+dm<M and k+dk<N and U[m+dm-1][0]!=U[m+dm][0]:c+=.8*max(0,.35-(L[k+dk][0]-L[k+dk-1][1]))
            if D[m,k]+c<D[m+dm,k+dk]:D[m+dm,k+dk]=D[m,k]+c;V[m+dm,k+dk]=(m,k)
at=(M,N);P=[]
while at!=(0,0):P.append((V[at],at));at=V[at]
S=[[] for _ in FR]
for(a,b),(c,d) in P[::-1]:
    w=sum(len(u.split()) for _,u in U[a:c]);seg=L[b:d];tot=sum(y-z for z,y in seg);r=w
    for i,(z,y) in enumerate(seg):
        k=r if i==len(seg)-1 else min(r-(len(seg)-1-i),max(1,round(w*(y-z)/tot)));r-=k;S[U[a][0]].append((round(z,3),round(y,3),k))
print('custo',round(D[M,N],2))
for i,(f,s) in enumerate(zip(FR,S)):
    if len(s)==1:s[0]=(s[0][0],s[0][1],len(f.split()))
    d=s[-1][1]-s[0][0];print(f'{i:2d} {s[0][0]:6.2f}-{s[-1][1]:6.2f} ({d:4.2f} esp {len(f)*rate:4.2f}) {"*" if abs(d-len(f)*rate)>.45 else " "} {[k for *_,k in s]} {f}')
json.dump(dict(FR=FR,S=S),open(f'fala-{n}.json','w'),ensure_ascii=False)
