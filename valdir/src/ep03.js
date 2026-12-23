// Valdir Resolve 03 — A lista da Sônia
import * as T from 'three';import * as K from './kit.js';import * as N from './natal.js';import * as L3 from './lista.js';import {FR} from './fr03.js';
import {W,H,cx,sc,cam,hemi,dir,pt,luz,C,show,blink,episodio} from './motor.js';
const {ss,cl,lerp,rnd,box,cyl,grp,sph}=K;
const set={jan:N.jantar(),ban:N.banheiro()};Object.values(set).forEach(s=>sc.add(s.g));
const A={val:K.valdir(),tio:N.tio(),pri:N.prima(),sob:N.sobrinho(),son:L3.sonia(),vo:L3.vo(),cun:L3.cunhado()};Object.values(A).forEach(p=>sc.add(p.g));
A.val.torso.add(grp(K.mesh(new T.ConeGeometry(.045,.08,6),'#c5302b',[-.045,.53,.13],[0,0,-Math.PI/2]),K.mesh(new T.ConeGeometry(.045,.08,6),'#c5302b',[.045,.53,.13],[0,0,Math.PI/2]),sph(.02,'#e0b542',[0,.53,.14])));
const som=[];const add=o=>{sc.add(o);som.push(o);return o}; // tudo que some a cada quadro
// ---- mesa farta ----
const farta=grp();{const p=(o,x,z,s=1,ry=0)=>{o.position.set(x,.745,z);o.scale.setScalar(s);o.rotation.y=ry;farta.add(o)};p(L3.panetone(),.1,-.2,.85);p(L3.rabanada(),-.18,.17,.72);p(L3.maionese(),.4,.12,.68);p(L3.farofa(),-1.15,.0,.7)}add(farta);
// talheres na mão
const pr={};for(const k of['val','pri','sob','son','tio','vo']){const p=L3.pratao(1);p.scale.setScalar(.55);A[k].arms[1].h.add(p);p.position.set(0,-.05,.07);p.rotation.x=1.35;const c=L3.garfo();A[k].arms[0].h.add(c);c.position.set(0,-.03,.05);c.rotation.x=2.3;pr[k]=[p,c];som.push(p,c)}
const pSon=L3.pratao(2);pSon.scale.setScalar(.78);A.son.arms[1].h.add(pSon);pSon.position.set(0,-.05,.09);pSon.rotation.x=1.35;som.push(pSon);
// fundo liso para as comidas
const chao=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.28}));chao.rotation.x=-Math.PI/2;chao.receiveShadow=true;add(chao);
const com=[L3.rabanada(),L3.farofa(),L3.maionese(),L3.panetone(),grp((()=>{const p=L3.pratao(0);return p})())].map(add);
const COR=['#e8a93a','#2f8f7a','#cf5540','#3f69b5','#8a4f9e'];
const liso=c=>{sc.background=new T.Color(c);chao.visible=true;chao.position.y=0;luz('#ffffff','#cfc4b8',1.35,'#fff3dc',2.3,[1.4,2.6,1.6],[0,.1,0],1.3)};
// objetos
const Bt=L3.bola(9),ponta=add(L3.pontaMesa(Bt));const Bc=L3.bola(9),car=L3.carro(Bc);add(car.g);const gar=add(L3.garagem());const fio=L3.fioRoido();add(fio.g);const pre=L3.presepio();add(pre.g);const Bb=L3.bola(6),bal=add(L3.balanca(Bb)),bal2=L3.balanca();A.son.torso.add(bal2);som.push(bal2);
const pano=grp(box(.13,.2,.012,'#c5302b',[0,-.045,0]),box(.13,.02,.014,'#fbf7ec',[0,-.12,0]),box(.13,.01,.014,'#fbf7ec',[0,-.085,0]));A.tio.head.add(pano);pano.position.set(0,.03,.205);pano.rotation.x=-.1;som.push(pano);
const buch={};for(const k of['tio','sob','val','cun','son','pri']){buch[k]=grp(...[-1,1].map(s=>sph(.06,A[k].o.skin,[s*.105,.1,.115],[1,.9,.9])));A[k].head.add(buch[k]);som.push(buch[k])}
const rabo=grp(cyl(.013,.011,.11,'#c99a5b',[-.03,-.04,.0],[.5,0,.35]),cyl(.013,.011,.11,'#c99a5b',[.03,-.045,.0],[.5,0,-.2]),sph(.016,'#7a5a34',[-.05,-.095,-.025]),sph(.016,'#7a5a34',[.042,-.1,-.025]));A.sob.head.add(rabo);rabo.position.set(0,.06,.2);som.push(rabo);
const cx1=L3.coxa();A.pri.arms[0].h.add(cx1);cx1.position.set(0,-.0,.05);cx1.rotation.x=2.2;som.push(cx1);
const listaV=L3.lista();A.val.torso.add(listaV);som.push(listaV,A.son.lista,A.son.cert);
const Bl=L3.bola(5),listaM=L3.morde(L3.lista(),Bl);A.val.torso.add(listaM);som.push(listaM);
const tira=grp(box(.07,.075,.004,'#f4efe0',[0,-.028,0],[-.25,0,.12]),box(.05,.006,.005,'#2a2018',[0,-.03,.004],[-.25,0,.12]),box(.05,.006,.005,'#2a2018',[.004,-.055,.01],[-.25,0,.12]));A.val.head.add(tira);tira.position.set(.015,.035,.2);som.push(tira);
const dedo=cyl(.017,.02,.1,A.val.o.skin,[0,-.085,.0]);A.val.arms[0].h.add(dedo);som.push(dedo);const guar=grp(sph(.075,'#fff',[0,0,0],[1.25,.9,.45],9,6),box(.12,.1,.015,'#fff',[.05,-.05,.01],[.2,.3,.5]),box(.1,.1,.015,'#f1efe8',[-.05,-.05,.0],[-.2,.2,-.4]));A.cun.arms[0].h.add(guar);guar.position.set(.0,-.06,.03);som.push(guar);
const gf=L3.garfo(),fc=L3.faca();for(const o of[gf,fc])o.scale.setScalar(1.7);A.cun.arms[0].h.add(gf);A.cun.arms[1].h.add(fc);for(const o of[gf,fc]){o.position.set(0,-.02,.0);o.rotation.x=Math.PI/2-.12;som.push(o)}
const pCun=grp(cyl(.26,.19,.025,'#fbf8f0',[0,.012,0],[0,0,0],22));add(pCun);const vol=L3.volante();add(vol);const calota=add(grp(cyl(.075,.085,.02,'#d9dde2',[0,0,0],[0,0,0],18),sph(.03,'#c3c8ce',[0,.012,0],[1,.5,1])));
const corred=add(grp(K.plane(5,3.4,K.tex(16,16,x=>{x.fillStyle='#8c3f45';x.fillRect(0,0,16,16)}),[0,1.6,-1.4]),K.plane(5,6,K.tex(16,16,x=>{x.fillStyle='#8f613b';x.fillRect(0,0,16,16)}),[0,0,1],[-Math.PI/2,0,0]),box(1.15,2.25,.08,'#f1ead9',[0,1.12,-1.37]),box(.95,2.1,.1,'#1c1622',[0,1.05,-1.355])));
const raio=new T.PointLight('#cfe0ff',0,8,1);sc.add(raio);
som.push(...Object.values(A).flatMap(p=>[p.luzes,p.graxa,p.guard]));while(som.includes(undefined))som.splice(som.indexOf(undefined),1);

const LZ={sala:()=>luz('#ffe9cf','#8a6a5a',1.45,'#ffe0b0',2.15,[1.8,3.6,3.4],[0,.8,-.3],3.2,'#ffc46b',4,[-1.6,2.2,.6]),
 ban:()=>luz('#dff1f8','#8ab0ba',1.0,'#fff6e8',1.45,[1,3,3],[0,1,0],2.6),
 pre:()=>luz('#ffe9cf','#8a6a5a',1.35,'#ffe0b0',2.4,[1.2,2.6,2.2],[.1,.9,0],1.6),
 gar:()=>luz('#ffeeda','#8a7a70',1.25,'#ffe6bd',2.3,[-1.8,3.6,3.4],[0,.4,0],2.6)};
const use=k=>set[k].g.visible=true;const jan=(T_,mesa=1,f=1)=>{use('jan');LZ.sala();set.jan.mesa.visible=!!mesa;farta.visible=!!(mesa&&f);set.jan.varal.pisca(T_);set.jan.arv.luz.pisca(T_)};
const MZ=-.76,MY=-.2,MS=.745,mao={R:[-.2,.13,.42],L:[.2,.13,.42]};
const sent=(p,x,ry,o)=>show(p,x,MY,MZ,ry,{...mao,...o});
const poe=(o,x,y,z,ry=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);return o};
const papel=(y=.36,z=.4,rx=-.12,s=1)=>{const l=A.son.lista;l.visible=true;l.position.set(0,y,z);l.rotation.set(rx,0,0);l.scale.setScalar(s)};
const come=(T_,k,i,v=.95)=>{const u=(T_*v+i*.37)%1,b=ss(.25,.5,u)*(1-ss(.6,.85,u));pr[k][0].visible=pr[k][1].visible=true;return{L:[.12,.3,.34],R:[lerp(0,-.06,b),lerp(.36,.6,b),lerp(.4,.31,b)],mouth:b>.5?.5:.04,smile:b>.5?0:.8,eye:b>.6?.15:blink(T_,i),brow:.7*b,nod:.05}};
const olha={eye:1,brow:.4};
const comida=i=>[5+i,0,(t,u,T_)=>{liso(COR[i]);const o=com[i];poe(o,0,0,0,.35+t*.5,1+.1*Math.exp(-t*12)*Math.cos(t*30));if(i<4)C([0,.82,lerp(1.4,1.3,u)],[0,i===3?.19:.13,0],34);
  else{ // prato vazio pedindo mais, com a mão
    o.visible=false;show(A.sob,0,-1.0,-.35,0,{R:[-.0,.6,.62],L:[-.3,.1,.1],eye:1,brow:1.2,smile:.9,ly:-.2,lean:.12});poe(o,.0,.0,.18,0,1);o.position.set(.0,.02+.02*Math.sin(t*14),.2);C([0,.62,1.9],[0,.21,0],38);chao.visible=false}}];
const SH=[
[0,0,(t,u,T_)=>{jan(T_);[['vo',-.6,.12],['sob',-.24,.05],['val',.12,0],['tio',.55,-.08]].forEach(([k,x,r],i)=>{pr[k][1].visible=true;sent(A[k],x,r,{eye:1,smile:1,brow:.7,ly:-.5,nod:.08,R:[-.16,.36+.05*Math.abs(Math.sin(T_*9+i)),.38],up:.012*Math.abs(Math.sin(T_*9+i))})});C([lerp(.15,.05,u),1.62,lerp(2.95,2.7,u)],[-.02,.98,-.4],38)}],
[1,0,(t,u,T_)=>{jan(T_,0);A.son.cert.visible=true;A.son.cert.position.set(0,.24,.42);A.son.cert.rotation.x=-.1;show(A.son,0,0,-.4,0,{R:[-.3,.2,.4],L:[.3,.2,.4],smile:1,eye:.75*blink(T_,.5),brow:.9,nod:-.1,tilt:.06*Math.sin(T_*3)});C([lerp(.08,0,u),1.3,lerp(1.95,1.75,u)],[0,1.0,-.3],36)}],
[2,0,(t,u,T_)=>{jan(T_,0);const k=ss(0,.3,u);A.son.cert.visible=true;A.son.cert.position.set(0,.24,.42);A.son.cert.rotation.x=-.1;show(A.son,0,0,-.4,0,{R:[-.3,.2,.4],L:[.3,.2,.4],smile:1,eye:.8,brow:.9});C([0,1.0,lerp(1.34,1.26,k)],[0,.9,-.06],32)}],
[3,0,(t,u,T_)=>{jan(T_);const k=ss(.1,.5,u);sent(A.vo,-.62,.15,{...olha,lx:1,turn:.5*k,mouth:.15*k});sent(A.sob,-.26,.1,{...olha,lx:1,turn:.45*k,mouth:.2*k});sent(A.tio,.1,.1,{...olha,lx:1,turn:.4*k,mouth:.25*k,brow:1});papel(.5,.38);show(A.son,.6,lerp(-.42,.02,k),-.72,-.2,{R:[-.14,.42,.38],L:[.14,.42,.38],smile:.0,mouth:.1,eye:.8,brow:-.2,angry:.6});C([lerp(.1,.16,u),1.5,lerp(2.75,2.55,u)],[.04,1.12,-.6],38)}],
[4,0,(t,u,T_,talk)=>{jan(T_,0);papel(.1,.42,-.2);show(A.son,0,0,-.5,0,{R:[-.15,.1,.4],L:[.15,.1,.4],mouth:talk(T_,4,11),eye:1,brow:.3,angry:.8,nod:.05*Math.sin(T_*8),tilt:.05*Math.sin(T_*5)});C([0,1.32,lerp(1.25,1.0,u)],[0,1.16,-.5],36)}],
...[0,1,2,3,4].map(comida),
[10,0,(t,u,T_)=>{use('ban');LZ.ban();const u2=(T_*1.7)%1,b=ss(.1,.4,u2)*(1-ss(.6,.9,u2));cx1.visible=true;show(A.pri,.0,.1,-.08,0,{eye:1,wide:.3,lx:Math.sin(T_*3.2)>0?1:-1,brow:.8,R:[lerp(-.12,-.04,b),lerp(.55,.6,b),lerp(.42,.33,b)],L:[.16,.52,.36],mouth:b>.5?.7:.08+.1*Math.abs(Math.sin(T_*16)),turn:.35*Math.sin(T_*3.2)});C([lerp(-.12,.06,u),1.55,lerp(2.55,2.3,u)],[0,1.12,0],38)}],
[11,0,(t,u,T_)=>{jan(T_,1,0);sent(A.val,.04,0,{eye:.6*blink(T_,.6),brow:-.3});C([.04,1.17,lerp(.45,.3,u)],[.04,1.13,-.76],34)}],
[12,0,(t,u,T_)=>{jan(T_,1,0);const k=ss(.2,.6,u);sent(A.val,.04,0,{eye:lerp(.6,.9,k),brow:.8*k,smile:.3+.6*k,nod:.06*k});C([.04,1.17,lerp(.3,.05,u)],[.04,1.14,-.76],34)}],
[13,0,(t,u,T_)=>{jan(T_);const k=ss(.05,.42,u),q=ss(.45,.65,u);papel(.42,.38);show(A.son,.52,0,-.76,-.45,{R:[-.14,.34,.38],L:[.14,.34,.38],eye:.7,angry:.7,brow:-.2,turn:-.3*k});sent(A.vo,-.66,.2,{...olha,lx:1,turn:.4*k});show(A.val,-.12,lerp(-.2,.0,k),-.76,.3*k,{eye:blink(T_,1),smile:q,brow:.7*q,turn:.25*q,tilt:.06*q,R:lerp(0,1,k)>.6?null:mao.R,L:lerp(0,1,k)>.6?null:mao.L});C([lerp(.0,-.02,u),1.42,lerp(2.55,2.35,u)],[-.04,1.14,-.7],38)}],
[14,0,(t,u,T_,talk)=>{jan(T_,1,0);show(A.val,-.05,0,-.76,.1,{eye:1,smile:1,mouth:talk(T_,14),brow:.8,tilt:.08,turn:.12});C([-.0,1.36,lerp(.3,.15,u)],[-.05,1.3,-.76],34)}],
[15,0,(t,u,T_,talk)=>{jan(T_,1,0);show(A.val,-.05,0,-.76,.1,{eye:1,smile:1,mouth:talk(T_,15),brow:.9,R:[-.24,.54,.38]});dedo.visible=true;C([-.04,1.38,lerp(.75,.65,u)],[-.07,1.22,-.76],36)}],
[15,.36,(t,u,T_)=>{jan(T_,0);ponta.visible=true;ponta.position.set(0,0,-.2);[[-.2,.36,.075],[-.11,.44,.075],[0,.47,.075],[.11,.44,.075],[.2,.36,.075],[-.08,.32,.12],[.08,.32,.12],[0,.38,.11],[.36,.3,.06]].forEach((q,i)=>Bt[i].set(q[0],q[1],.27,q[2]));C([lerp(-.14,-.04,u),.8,lerp(2.05,1.85,u)],[0,.5,.2],36)}],
[16,0,(t,u,T_)=>{jan(T_,1,0);const m=t<.75,j=m?Math.abs(Math.sin(t*13)):0,k=ss(.75,.95,t);pano.visible=buch.tio.visible=true;pano.position.y=.03-.012*j;buch.tio.scale.setScalar(1+.08*j);sent(A.tio,.05,0,{eye:1,wide:.6*k,lx:-1*k,brow:.2+.9*k,mouth:.12+.12*j,nod:.04*j,up:.004*j});C([.05,1.2,lerp(.5,.32,ss(.3,.6,u))],[.05,1.1,-.76],36)}],
[17,0,(t,u,T_)=>{jan(T_,0);fio.g.visible=true;fio.g.position.set(0,2.5,-1.55);set.jan.varal.visible=false;fio.pisca(T_);C([lerp(-.08,.08,u),2.08,lerp(.6,.5,u)],[.03,2.2,-1.55],34)}],
[18,0,(t,u,T_)=>{jan(T_,1,0);const k=ss(.35,.8,u);A.vo.luzes.visible=k>.3;A.vo.luzes.children.slice(0,5).forEach(s=>s.visible=k>.45);sent(A.vo,0,0,{eye:lerp(.7,1,k),brow:.6*k,mouth:lerp(0,1,k),nod:-.05*k,smile:0});A.vo.mouth.scale.multiplyScalar(1+.75*k);bul(T_);C([0,1.16,lerp(.55,.4,u)],[0,1.02,-.76],34)}],
[19,0,(t,u,T_)=>{jan(T_,1,0);const on=Math.floor(T_*4)%2;hemi.intensity*=.5;dir.intensity*=.45;pt.intensity=2.2;pt.position.set(0,1.0,-.42);pt.color.set(['#ff7a5d','#ffd24a','#6ad18a','#6ab4ff'][Math.floor(T_*4)%4]);A.vo.luzes.visible=true;A.vo.luzes.children.slice(0,5).forEach(s=>s.visible=true);sent(A.vo,0,0,{eye:t>.9&&t<1.02?.1:1,brow:.6,mouth:1,nod:-.05});A.vo.mouth.scale.multiplyScalar(1.75);bul(T_);C([0,1.14,lerp(.2,.06,u)],[0,1.05,-.76],34)}],
[20,0,(t,u,T_)=>{pre.g.visible=true;LZ.pre();const k=ss(.35,.9,u);C([lerp(-.2,.35,k),1.32,lerp(2.15,1.75,k)],[lerp(-.12,.3,k),1.06,0],36)}],
[21,0,(t,u,T_)=>{pre.g.visible=true;LZ.pre();C([lerp(.44,.52,u),1.42,lerp(1.55,1.36,u)],[lerp(.45,.52,u),.95,0],36)}],
[22,0,(t,u,T_)=>{jan(T_,1,0);const s=t>1.15?ss(1.15,1.4,t):0;rabo.visible=buch.sob.visible=true;rabo.position.z=.2-.05*s;rabo.scale.setScalar(1.45-.6*s);sent(A.vo,-.56,.1,{ly:1,lx:-.7,turn:-.4,mouth:.14,brow:.8,eye:1});sent(A.tio,.62,-.1,{ly:1,lx:.8,turn:.35,mouth:.14,brow:1,eye:1,nod:-.08});sent(A.sob,.02,0,{eye:1,wide:.5,lx:Math.sin(T_*5)>0?1:-1,brow:1,mouth:.22,nod:.03});C([lerp(.05,.02,u),1.24,lerp(1.75,1.05,ss(0,.7,u))],[.02,1.03,-.76],36)}],
[23,0,(t,u,T_)=>{gar.visible=car.g.visible=true;LZ.gar();[[-.4,1.0,0,.17],[-.33,.76,0,.16],[-.31,.53,0,.16],[-.38,.31,0,.15],[-.5,.14,0,.15],[-.8,.6,0,.42],[-.72,.98,0,.27],[-.8,.25,0,.3],[-.55,.5,0,.2]].forEach((q,i)=>Bc[i].set(...q));const k=ss(.28,.72,u);C([lerp(1.0,-.45,k),lerp(.95,1.0,k),lerp(2.1,3.3,k)],[lerp(.55,-.02,k),lerp(.52,.42,k),0],38)}],
[24,0,(t,u,T_)=>{jan(T_,0);papel(.12,.42,-.2);show(A.son,0,0,-.5,0,{R:[-.15,.06,.4],L:[.15,.06,.4],mouth:.3*u,eye:1,brow:-.2,angry:1.2,nod:.04});C([0,1.34,lerp(.95,.78,u)],[0,1.23,-.5],36)}],
[25,0,(t,u,T_,talk)=>{jan(T_,0);{const l=A.son.lista;l.visible=true;l.position.set(-.31,.62+.06*Math.sin(T_*11),.26);l.rotation.set(-.1,.15,.25+.1*Math.sin(T_*11));l.scale.setScalar(.8)}const s=Math.sin(T_*31)*.012;show(A.son,s,0,-.5,0,{R:[-.42,.5+.06*Math.sin(T_*11),.2],L:[.42,.5-.06*Math.sin(T_*11),.2],mouth:Math.min(1,talk(T_,25,12)*1.5),eye:1,wide:.5,brow:.5,angry:1.2,nod:-.08,tilt:.08*Math.sin(T_*7)});C([-.06,1.36,lerp(1.15,.95,u)],[-.08,1.2,-.5],38)}],
[26,0,(t,u,T_)=>{jan(T_,1,0);vol.visible=true;const q=(i)=>ss(.12+i*.13,.3+i*.13,u);[['vo',-.72,.05],['sob',-.36,.03],['val',.0,0]].forEach(([k,x,r],i)=>sent(A[k],x,r+.25*q(i),{eye:1,lx:q(i),turn:.75*q(i),brow:.5*q(i),mouth:k==='val'?0:.12*q(i),smile:0}));A.cun.graxa.visible=A.cun.guard.visible=true;const z=ss(.7,.85,u);sent(A.cun,.56,-.1,{eye:1,lx:-z,turn:-.25*z,brow:1.1*z,wide:.4*z,mouth:.05,R:[-.28,.12,.42],L:[.28,.12,.42]});poe(pCun,.56,MS,-.22,0,.85);vol.position.set(.56,.82,-.2);vol.rotation.set(-1.2,0,.3);C([lerp(-.1,.02,u),1.5,lerp(2.75,2.55,u)],[-.04,1.02,-.6],38)}],
[27,0,(t,u,T_)=>{jan(T_,1,0);A.cun.graxa.visible=A.cun.guard.visible=guar.visible=true;const k=ss(.12,.3,u)*(1-ss(.78,.92,u)),m=Math.sin(T_*11)*k;A.cun.graxa.children.forEach((g,i)=>g.visible=i%2===0||u<.55);sent(A.cun,0,0,{eye:1,lx:lerp(-.6,.9*Math.sin(T_*2.4),k),brow:.9,mouth:.05,smile:u>.86?.7:0,R:[lerp(-.28,-.02+.07*m,k),lerp(.12,.56,k),lerp(.42,.36,k)],L:[.26,.12,.42]});poe(pCun,.0,MS,-.2,0,.95);poe(vol,.0,.835,-.2);vol.rotation.set(-1.15,0,.3);poe(calota,.34,.76,-.05);C([.03,1.3,lerp(.95,.78,u)],[0,1.05,-.76],38)}],
[28,0,(t,u,T_,talk)=>{jan(T_,0);papel(.4,.36,-.05);show(A.son,.34,0,-.5,-.35,{R:[-.14,.32,.36],L:[.14,.32,.36],eye:1,angry:.6,brow:.1,lx:-.8,turn:-.3});const k=ss(.45,.75,u);show(A.val,-.32,0,-.45,.35,{eye:1,smile:1,mouth:talk(T_,28),brow:.8,lx:k,ly:-.5*k,turn:.45*k,R:[-.24,.54,.36],L:null});dedo.visible=true;C([0,1.42,lerp(1.95,1.65,u)],[0,1.16,-.45],38)}],
[29,0,(t,u,T_)=>{jan(T_,0);const p=u>.42,k=ss(.12,.4,u),q=ss(.45,.8,u);if(!p)papel(.4,.36,-.05);else{listaV.visible=true;listaV.position.set(.02,lerp(.4,.42,q),.4);listaV.rotation.set(-.1,-.1,0)}
  show(A.son,.34,0,-.5,-.35,{R:p?[-.22,.3,.36]:[-.14,.32,.36],L:p?[.05,.3,.36]:[.14,.32,.36],eye:1,wide:p?.5:0,angry:p?-.5:.6,brow:p?1:.1,mouth:p?.45:0,lx:-.8,turn:-.3});show(A.val,-.32,0,-.45,lerp(.6,.15,q),{eye:blink(T_,.2),smile:.9,brow:.5,R:p?[-.14,.34,.38]:[lerp(-.2,.1,k),lerp(.1,.36,k),lerp(.3,.52,k)],L:p?[.16,.34,.38]:[lerp(.2,.3,k),lerp(.1,.34,k),lerp(.3,.5,k)],turn:.3*(1-q)});C([0,1.42,lerp(1.65,1.55,u)],[-.02,1.16,-.45],38)}],
[30,0,(t,u,T_)=>{jan(T_,0);const b=t<.42,j=b?0:Math.abs(Math.sin(t*9));if(b){listaM.visible=true;const k=ss(0,.3,t);listaM.position.set(0,lerp(.36,.46,k),.36);listaM.rotation.set(-.1,0,0);Bl.forEach(v=>v.set(0,-99,0,.001))}
  else{listaM.visible=true;listaM.position.set(0,.28,.42);listaM.rotation.set(-.3,0,0);[[-.12,1.065,.05],[-.05,1.035,.055],[.03,1.025,.055],[.1,1.055,.055],[.0,1.115,.11]].forEach((q,i)=>Bl[i].set(q[0],q[1],-.17,q[2]));tira.visible=buch.val.visible=t<1.75;tira.position.y=.035-.014*j;buch.val.scale.setScalar(1+.07*j);}
  show(A.val,0,0,-.5,0,{eye:.62*blink(T_,.9),brow:-.1,mouth:b?.75:.1+.12*j,nod:b?.08:.03*j,R:[-.14,b?.36:.16,.38],L:[.14,b?.36:.16,.38]});C([.0,1.32,lerp(.7,.55,u)],[0,1.17,-.5],38)}],
[31,0,(t,u,T_)=>{jan(T_);[['vo',-.62],['sob',-.24],['val',.14],['tio',.58]].forEach(([k,x],i)=>sent(A[k],x,-.05*i+.08,come(T_,k,i,1.3)));C([lerp(-.1,.05,u),1.5,lerp(2.75,2.6,u)],[-.02,1.0,-.5],38)}],
[32,0,(t,u,T_)=>{jan(T_,1,0);pSon.visible=pr.son[1].visible=buch.son.visible=true;const v=(T_*2.6)%1,b=ss(.15,.45,v)*(1-ss(.6,.9,v));A.son.head;sent(A.son,.0,0,{L:[.14,.22,.36],R:[lerp(0,-.05,b),lerp(.36,.58,b),lerp(.42,.33,b)],mouth:b>.5?.7:.1+.15*Math.abs(Math.sin(T_*17)),eye:b>.5?.2:1,brow:.9,nod:.05});C([.03,1.28,lerp(.95,.8,u)],[0,1.03,-.76],37)}],
[33,0,(t,u,T_)=>{jan(T_);[['vo',-.78,.1],['val',-.42,.05],['tio',.02,0],['son',.46,-.05],['sob',.82,-.1]].forEach(([k,x,r],i)=>sent(A[k],x,r,{smile:1,eye:i%2?.08:blink(T_,i),brow:.8,side:.07*Math.sin(T_*3.4),tilt:.06*Math.sin(T_*3.4+1)}));C([lerp(-.05,.02,u),1.45,lerp(2.85,3.05,u)],[.02,1.02,-.7],38)}],
[34,0,(t,u,T_)=>{corred.visible=true;const f=t>1.02?Math.exp(-(t-1.02)*4.5)*(Math.floor(T_*22)%3?1:.35):0;luz('#8a86b8','#3a2a3a',.95+f*1.6,'#c9d2ff',1.5+f*2.5,[-1.2,3,2.2],[0,.9,0],2.6);const k=ss(0,.62,u);bal2.visible=true;bal2.position.set(0,.18,.4);bal2.rotation.set(1.25,0,0);show(A.son,0,.05,lerp(-1.1,.1,k),0,{walk:k<1?t*8:undefined,R:[-.23,.18,.36],L:[.23,.18,.36],eye:.75,angry:1,brow:-.2,smile:ss(.6,.75,u)*.9,nod:.12});C([0,lerp(.95,.85,u),lerp(2.75,2.4,u)],[0,.98,0],38)}],
[35,0,(t,u,T_)=>{jan(T_,0);const k=ss(.18,.42,u),tr=Math.sin(T_*42)*.007*k;[['sob',-.5,.12],['tio',.02,0],['vo',.52,-.12]].forEach(([k_,x,r],i)=>{const p=A[k_];if(buch[k_])buch[k_].visible=k>.5;show(p,x+tr*(i-1||1),0,-.5+(i===1?.1:-.05),r,{eye:1,wide:.7*k,brow:1.1*k,mouth:k>.5?.0:.12,up:.03*k,nod:-.06*k,lx:0,side:tr*3});p.torso.scale.set(1-.2*k,1+.07*k,1-.32*k)});C([lerp(.05,.0,u),1.25,lerp(3.25,2.95,u)],[.0,.94,-.5],38)}],
[36,0,(t,u,T_)=>{jan(T_,0);show(A.val,0,0,-.5,0,{eye:.6*blink(T_,.7),brow:-.3});C([0,1.36,lerp(.62,.48,u)],[0,1.3,-.5],34)}],
[37,0,(t,u,T_)=>{jan(T_,0);const k=ss(.2,.5,u),q=ss(.7,.95,u);show(A.val,0,0,-.5,0,{eye:lerp(.62,.9,q),lx:k,turn:.85*k,brow:.8*q,smile:ss(.65,.9,u)*.9});C([lerp(0,.04,u),1.36,lerp(.55,.48,u)],[.02,1.3,-.5],34)}],
[38,0,(t,u,T_)=>{fim38(T_,0,t,u)}],
[38,1.28,(t,u,T_)=>{fim38(T_,1,t,u)}]
];
function bul(T_){A.vo.bulbos.forEach(([m,c],i)=>m.color.set(c).multiplyScalar((Math.floor(T_*4)+i)%2?1.15:.3))}
function fim38(T_,b,t,u){jan(T_,1,0);A.cun.guard.visible=true;bal.visible=true;poe(pCun,0,MS,-.16,0,1.05);poe(bal,0,.77,-.16,0,.8);bal.rotation.x=.28;
  if(!b){Bb.forEach(v=>v.set(0,-99,0,.001));gf.visible=fc.visible=true;const k=ss(0,.3,u);const s=.05*Math.sin(T_*10);sent(A.cun,0,0,{eye:1,smile:1,brow:1,ly:-.6,nod:.06,R:[-.3,lerp(.1,.4,k)+s,.4],L:[.3,lerp(.1,.4,k)-s,.4]});C([0,1.42,lerp(1.25,1.0,u)],[0,1.0,-.55],40)}
  else{[[.09,.77,.0,.055],[.12,.78,-.07,.055],[.17,.79,-.12,.05],[.02,.765,.03,.05],[.18,.77,.0,.1],[.12,.76,.05,.075]].forEach((q,i)=>Bb[i].set(...q));gf.visible=fc.visible=true;const j=Math.abs(Math.sin(t*10));buch.cun.visible=true;buch.cun.scale.setScalar(1+.08*j);sent(A.cun,0,0,{eye:t>.9?.1:.95,brow:.8,mouth:.1+.14*j,nod:.04*j,R:[-.32,.22,.42],L:[.32,.22,.42]});C([0,1.4,lerp(.98,.9,u)],[0,1.0,-.55],40)}}
const limpa=()=>{sc.background=null;Object.values(set).forEach(s=>s.g.visible=false);Object.values(A).forEach(p=>{p.g.visible=false;p.torso.scale.set(1,1,1)});som.forEach(o=>o.visible=false);set.jan.varal.visible=true;set.jan.arv.visible=true;set.ban.pingo.visible=false;set.ban.gotas.forEach(d=>d.visible=false)};
// ---- letreiros ----
const txt=(s,x,y,fs,cor,bo='#17110d',lw=18,al='center')=>{cx.font=`800 ${fs}px Poppins`;cx.textAlign=al;cx.textBaseline='middle';cx.lineJoin='round';cx.lineWidth=lw;cx.strokeStyle=bo;cx.strokeText(s,x,y);cx.fillStyle=cor;cx.fillText(s,x,y)};
const X=(t)=>{const k=1+.9*(1-ss(0,.11,t));if(t<0)return;cx.save();cx.translate(W/2,830);cx.scale(k,k);cx.globalAlpha=ss(0,.05,t);cx.rotate(-.05);cx.lineCap='round';for(const[c,l]of[['#fff',92],['#d6212a',62]]){cx.strokeStyle=c;cx.lineWidth=l;cx.beginPath();cx.moveTo(-250,-250);cx.lineTo(250,250);cx.moveTo(250,-250);cx.lineTo(-250,250);cx.stroke()}cx.restore()};
const num=(n,t)=>{const k=1+.6*(1-ss(0,.12,t));cx.save();cx.translate(W/2,330);cx.scale(k,k);txt(String(n),0,0,300,'#7fe3c0','#17110d',34);cx.restore()};
episodio({FR,SH,limpa,depois:(i,t,T_)=>{const f=SH[i][0];
  if(i<=0){const k=1+.12*(1-ss(0,.15,t));cx.save();cx.translate(W/2,330);cx.scale(k,k);txt('5 COISAS QUE VOCÊ',0,-62,92,'#fff');txt('NÃO PODE COMER NO NATAL',0,44,66,'#ff6a5a');cx.restore()}
  if(f>=5&&f<=9){txt(String(f-4),W/2,300,250,'#fff','#17110d',30);X(t-.24)}
  const nn={15:1,17:2,20:3,23:4,28:5}[f];if(nn)num(nn,SH[i][1]?1:t)}});
