import * as T from 'three';
import * as K from './kit.js';import * as S from './sets.js';
const {ss,cl,lerp,rnd,box,cyl,grp,sph}=K;
const W=1080,H=1920;
export const FR=[["São três da manhã,"],["e o vizinho do 302 decidiu que o prédio inteiro gosta de sofrência."],["Qualquer um chamaria o síndico."],["O Valdir, não."],["O Valdir resolve."],["Ele bate na porta, sorri e diz:"],["Que música linda!"],["Posso anotar o nome?"],["O vizinho se emociona."],["Ninguém nunca elogiou o gosto dele."],["No dia seguinte, às seis da manhã,"],["o Valdir toca a mesma música."],["Na flauta."],["O Valdir não sabe tocar flauta."],["Na terça, ele volta com um coral."],["São onze senhoras da igreja."],["Nenhuma acerta a letra."],["Na quinta, o vizinho abre a geladeira."],["O coral está lá dentro."],["Na sexta, ele bate na porta do Valdir, sem dormir, e implora:"],["Pelo amor de Deus, silêncio!"],["O Valdir sorri:"],["Claro. Era só pedir."],["No sábado, o vizinho se muda."],["Paz no prédio."],["Até que chega o morador novo,"],["com uma caixa bem grande."],["É uma bateria."],["O Valdir sorri."],["E liga pras senhoras."]].map(x=>x[0]);
// tempos: vêm do áudio (tempos.json); sem áudio, estimativa
const TM=window.TEMPOS||(()=>{let t=.25;const a=FR.map((f,i)=>{const d=f.length*.062+.25,s=t;t+=d+.18+({13:1.5,16:1.2,18:1.3,24:.5}[i]||0);return{s,e:s+d}});return{frases:a,fim:t+2.4}})();
export const FIM=TM.fim;const F=TM.frases;

const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.appendChild(cv);const cx=cv.getContext('2d');
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const sc=new T.Scene();const cam=new T.PerspectiveCamera(38,W/H,.05,80);
const hemi=new T.HemisphereLight('#fff','#777',1);const dir=new T.DirectionalLight('#fff',2);dir.castShadow=true;dir.shadow.mapSize.set(2048,2048);dir.shadow.bias=-.0006;dir.shadow.normalBias=.02;const pt=new T.PointLight('#fff',0,8,1.4);sc.add(hemi,dir,dir.target,pt);
const luz=(h1,h2,hi,dc,di,dp,dt,ext=4,pc='#fff',pi=0,pp=[0,0,0])=>{hemi.color.set(h1);hemi.groundColor.set(h2);hemi.intensity=hi*1.75;dir.color.set(dc);dir.intensity=di*1.45;dir.position.set(...dp);dir.target.position.set(...dt);const c=dir.shadow.camera;c.left=c.bottom=-ext;c.right=c.top=ext;c.near=.1;c.far=30;c.updateProjectionMatrix();pt.color.set(pc);pt.intensity=pi;pt.position.set(...pp)};
const L={corrN:()=>luz('#8f9cd0','#5a4a5a',1.25,'#ffd9a0',2.1,[-1.2,2.6,3.4],[.6,.8,0],4),
 corrD:()=>luz('#fff4e0','#a08a70',1.7,'#fff0d0',2.3,[-2.2,3.4,3.6],[.3,.6,0],4),
 quN:()=>luz('#6f80c4','#35305a',1.25,'#9fb4ff',1.7,[2,3,2.4],[0,.4,0],3),
 quA:()=>luz('#a7a6d8','#6b5560',1.4,'#ffd49a',2.0,[2,2.6,1.6],[0,.6,-.2],3,'#ffc46b',5,[1,1,-.5]),
 quD:()=>luz('#ffe6cc','#8a7060',1.5,'#ffcf9a',2.3,[2.4,2.4,2.4],[0,.4,0],3),
 sala:T_=>{const b=Math.pow(1-(T_*1.9)%1,2);luz('#c89ad8','#5a3a50',1.15+b*.35,['#ff7ab0','#ffb35a','#7ac4ff'][Math.floor(T_*1.9)%3],1.9+b*1.1,[1.6,3,3],[0,.8,0],3)},
 salaD:()=>luz('#fff0e0','#8a7060',1.6,'#ffe6c0',2.3,[1.8,3,3.2],[0,.7,0],3),
 coz:()=>luz('#8f9cd0','#4a4a5a',1.15,'#c8d6ff',1.3,[1.6,3,3],[0,.8,0],3),
 cozF:()=>luz('#a7b4d8','#5a5a66',1.2,'#dff4ff',1.6,[.3,2.3,2.6],[0,.9,-1.6],3,'#e6f8ff',9,[0,1.9,-.6]),
 ruaN:()=>luz('#7f8fd8','#2c2a4a',1.15,'#a9b8ff',1.3,[5,9,9],[0,4,0],9),
 ruaD:()=>luz('#e8f6ff','#8a9a70',1.7,'#fff2d0',2.5,[6,10,9],[0,3,0],9)};
const set={cor:S.corredor(),qua:S.quarto(),sal:S.sala(),coz:S.cozinha(),rua:S.rua()};Object.values(set).forEach(s=>sc.add(s.g));
const bat=S.bateria();sc.add(bat.g);const cel=S.celular();sc.add(cel);
const A={val:K.valdir(),viz:K.vizinho(),nov:K.novato(),sin:K.sindico(),mor:K.person({h:.96,skin:'#b97a55',shirt:'#e39ab0',pants:'#e39ab0',skirt:'#e39ab0',shoe:'#f1ede2',sleeve:'long',leg:.76,brow:'#3b2a20',extra(P){P.head.add(sph(.2,'#5a3a28',[0,.27,-.04],[1,.95,1]));for(let i=0;i<8;i++){const a=i*.8;P.head.add(cyl(.05,.05,.13,'#7ac4b0',[Math.cos(a)*.13,.4+.03*(i%2),Math.sin(a)*.13-.04],[0,-a,Math.PI/2],8))}}})};
const SR=Array.from({length:11},(_,i)=>K.senhora(i));[...Object.values(A),...SR].forEach(p=>sc.add(p.g));
// objetos de mão
const M='#e9e1cf';const flauta=grp(cyl(.017,.017,.56,'#e6d3a0',[0,0,0],[0,0,Math.PI/2],10),cyl(.022,.022,.04,'#7a4d2c',[-.2,0,0],[0,0,Math.PI/2],10),...[0,1,2,3,4].map(i=>cyl(.006,.006,.006,'#3a2618',[-.02+i*.055,.016,0])));A.val.head.add(flauta);flauta.position.set(.2,.045,.235);flauta.rotation.y=.12;
const bloco=grp(box(.15,.2,.015,'#fdfaf0'),box(.15,.03,.02,'#c0392b',[0,.09,0]));A.val.arms[1].h.add(bloco);bloco.position.set(-.02,-.06,.05);
const caneta=cyl(.009,.009,.15,'#2c4f9e',[0,-.05,.04],[.6,0,0]);A.val.arms[0].h.add(caneta);
const xic=grp(cyl(.045,.035,.08,'#f7f3e4'),cyl(.039,.039,.005,'#4a2a18',[0,.038,0]));A.val.arms[0].h.add(xic);xic.position.set(0,-.05,.07);xic.rotation.x=1.35;
const batuta=cyl(.007,.004,.34,'#fbf6e8',[0,-.16,.06],[.5,0,0]);A.val.arms[0].h.add(batuta);
const escova=grp(cyl(.017,.02,.17,'#c0392b'),box(.05,.12,.035,'#2b2b33',[0,.13,0]));A.viz.arms[0].h.add(escova);escova.position.set(0,-.02,.04);escova.rotation.x=2.2;
const lag=[-1,1].map(s=>{const l=sph(.017,K.mat('#8fd4f5',{roughness:.2,flatShading:false}),[0,0,0],[1,1.5,.7]);A.viz.head.add(l);return{l,s}});
const baq=[0,1].map(i=>{const b=cyl(.009,.006,.38,'#e6c48a',[0,-.13,.13],[-.95,0,0]);A.nov.arms[i].h.add(b);return b});
const caixa=grp(box(1.15,1.05,.8,'#c39a63'),box(1.16,.06,.81,'#e0c592',[0,.12,0]),box(.12,1.06,.81,'#e0c592'),K.label('FRÁGIL',.7,.2,'#c0392b','#fff',118,[0,.33,.407]));sc.add(caixa);
const NM=new T.MeshBasicMaterial({color:'#fff3c4'});const notas=Array.from({length:7},()=>{const n=grp(sph(.05,'#fff1b8',[0,0,0],[1.2,.9,.5]),box(.018,.2,.018,'#fff1b8',[.05,.1,0]),box(.08,.03,.018,'#fff1b8',[.085,.19,0],[0,0,-.5]));n.traverse(o=>{o.castShadow=false;if(o.isMesh)o.material=NM});sc.add(n);return n});
const passaro=[0,1].map(i=>{const b=grp(sph(.11,'#e0b542',[0,0,0],[1.3,1,1]),sph(.075,'#e0b542',[.13,.08,0]),mesh_(),box(.14,.02,.08,'#c98a2b',[-.18,.02,0],[0,0,.3]));sc.add(b);return b});function mesh_(){return K.mesh(new T.ConeGeometry(.025,.07,5),'#c0392b',[.22,.08,0],[0,0,-Math.PI/2])}

const show=(p,x,y,z,ry,pose)=>{p.g.visible=true;p.g.position.set(x,y,z);p.g.rotation.set(0,ry,0);p.pose(pose);return p};
const C=(p,l,f=38)=>{cam.fov=f;cam.position.set(...p);cam.up.set(0,1,0);cam.lookAt(...l);cam.updateProjectionMatrix()};
const mix=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u));
const blink=(T_,k=0)=>{const x=(T_+k)%2.7;return x<.14?Math.abs(x-.07)/.07:1};
const talk=(T_,f,k=9)=>{const q=F[f];return T_>q.s&&T_<q.e?.25+.6*Math.abs(Math.sin(T_*k)*Math.sin(T_*k*.61+1)):0};
const voa=(o,T_,n=7,sp=.5,am=.35)=>{for(let i=0;i<n;i++){const u=(T_*.45+i/n)%1;notas[i].visible=true;notas[i].position.set(o[0]+(rnd(i*3)-.5)*sp+Math.sin(T_*3+i)*.08,o[1]+u*1.1,o[2]+(rnd(i*7)-.5)*am);notas[i].rotation.z=Math.sin(T_*4+i*2)*.35;notas[i].scale.setScalar(ss(0,.15,u)*(1-ss(.75,1,u))*.9)}};
const porta=(i,a)=>{set.cor.portas[i].rotation.y=a};
const bate=t=>{const k=(t*3.4)%1;return t<1.6?Math.pow(Math.abs(Math.sin(k*Math.PI)),3):0};
const coral=(T_,lay,ry,op={})=>SR.forEach((p,i)=>{const q=lay(i);const m=op.quietas?0:.3+.65*Math.abs(Math.sin(T_*(3.1+rnd(i)*1.6)+i*1.7));show(p,q[0],q[1],q[2],ry+(q[3]||0),{mouth:m,eye:op.olho??(rnd(i+5)>.6?.12:blink(T_,i*.6)),brow:.4+.6*Math.sin(T_*2+i),side:op.quietas?0:.06*Math.sin(T_*2.4+i),turn:op.turn||0,nod:op.nod??-.08,R:[-.13,.26,.33],L:[.13,.26,.33],smile:op.quietas?.5:0})});

// ---------- planos: [frase, fração dentro dela, função(t,u,T)] ----------
const SH=[
[0,0,(t,u,T_)=>{use('rua');const r=set.rua;noite(1);L.ruaN();const b=Math.pow(1-(T_*1.9)%1,2);r.pred.scale.set(1+b*.012,1+b*.022,1);r.jan.forEach((m,i)=>{const on=i===4;m.emissive.set(on?['#ff5aa0','#ffb03a','#58b8ff'][Math.floor(T_*1.9)%3]:'#000');m.color.set(on?'#ffd0a0':'#20304f')});voa([0,5.6,.9],T_,7,1.6,.2);notas.forEach(n=>n.scale.multiplyScalar(2.6));C([lerp(1.2,.5,u),3.4,lerp(20,15.5,u)],[0,5.3,0],40)}],
[1,.0,(t,u,T_)=>{use('sal');L.sala(T_);const b=Math.pow(1-(T_*1.9)%1,2);set.sal.cones.forEach(c=>c.scale.set(1+b*.13,1+b*.13,1+b));const s=Math.sin(T_*6);show(A.viz,0,0,.1,s*.15,{mouth:.5+.45*Math.abs(Math.sin(T_*7)),eye:.05,brow:1.2,tilt:s*.12,side:s*.09,up:Math.abs(s)*.03,nod:-.15,R:[-.07,.6,.32],L:[.5,.5+.1*s,.25]});escova.visible=true;voa([0,1.5,-.2],T_,7,1.5);C([lerp(.35,.1,u),1.25,lerp(3.5,3.1,u)],[0,1.12,0],38)}],
[1,.55,(t,u,T_)=>{use('qua');L.quN();set.qua.relogio('03:00');const j=Math.pow(1-(T_*1.9)%1,3)*.02;set.qua.quadro.rotation.z=Math.sin(T_*24)*.05;set.qua.quadro.position.y=1.75+j;deita(A.val,{eye:.95,wide:.3,brow:-.6,angry:-.3,R:[-.25,.18,.24],L:[.25,.18,.24],up:0},j);C([-.7,1.62+j,.75],[-.05,.72+j,-.55],40)}],
[2,0,(t,u,T_)=>{use('cor');L.corrN();porta(0,0);porta(1,0);set.cor.frente.visible=false;show(A.sin,.42,0,.75,-1.15,{eye:.45,brow:-.5,mouth:0,nod:.12,bags:1,L:[.12,.2,.3],R:[-.16,.22,.3]});show(A.mor,-.42,0,.95,1.2,{mouth:.3+.6*Math.abs(Math.sin(T_*9)),angry:-1,brow:-1,R:[-.2,.75+.09*Math.sin(T_*11),.3],L:[.3,.1,.05],lean:.12});C([0,1.42,lerp(4.15,3.8,u)],[0,1.12,.6],38)}],
[3,0,(t,u,T_)=>{use('qua');L.quN();set.qua.relogio('03:00');deita(A.val,{eye:.55,lx:0,ly:0,brow:-.3},0);C([0,lerp(1.95,1.75,u),-.5],[0,.7,-.62],34);cam.up.set(0,0,-1);cam.lookAt(0,.7,-.6)}],
[4,0,(t,u,T_)=>{use('qua');L.quA();set.qua.abajur.emissiveIntensity=1.2;set.qua.relogio('03:00');const k=ss(.25,.7,t);show(A.val,.1,0,.5,.12,{eye:blink(T_,1.2),smile:k*.9,brow:k*.7,nod:.05-k*.08,R:[-.33,.0,.1],L:[.33,.0,.1]});C([lerp(.35,.2,u),1.1,lerp(2.15,1.85,u)],[.1,1.27,.5],36)}],
[5,0,(t,u,T_)=>{use('cor');L.corrN();porta(1,0);porta(0,0);set.cor.frente.visible=false;const k=bate(t);show(A.val,1.3,0,.72,Math.PI+.3,{eye:1,R:[-.12,.6,.36+k*.16],L:[.3,.0,.05],smile:.8});C([2.55,1.5,lerp(2.75,2.5,u)],[1.35,1.1,.35],38)}],
[5,.62,(t,u,T_)=>{use('cor');L.corrN();porta(1,-1.75);const k=ss(.1,.5,t);show(A.val,1.5,0,.8,Math.PI,{eye:blink(T_,.4),smile:k,brow:k*.8,L:[.26,.0,.08],R:[-.26,.0,.08]});dir.position.set(.6,2.4,-1.8);dir.target.position.set(1.5,1,1);C([1.42,1.42,-.55],[1.5,1.27,.8],36)}],
[6,0,(t,u,T_)=>{use('cor');L.corrN();porta(1,-1.75);dir.position.set(.6,2.4,-1.8);dir.target.position.set(1.5,1,1);const m=talk(T_,6);show(A.val,1.5,0,.8,Math.PI,{eye:blink(T_,.4),smile:1,mouth:m,brow:.9,tilt:.08,L:[.13,.44,.2],R:[-.13,.44,.2]});C([1.45,1.38,lerp(-.28,-.2,u)],[1.5,1.32,.8],34)}],
[7,0,(t,u,T_)=>{use('cor');L.corrN();porta(1,-1.75);dir.position.set(.6,2.4,-1.8);dir.target.position.set(1.5,1,1);bloco.visible=caneta.visible=true;show(A.val,1.5,0,.8,Math.PI,{eye:1,smile:1,mouth:talk(T_,7),brow:1,nod:.06,L:[.09,.3,.36],R:[-.05+.02*Math.sin(T_*14),.36,.37]});C([1.75,1.4,-.42],[1.5,1.2,.8],36)}],
[8,0,(t,u,T_)=>{use('cor');L.corrN();porta(1,-1.75);const k=ss(.1,.9,t);clar(1.2,1.8,1.3);show(A.viz,1.5,0,-.12,0,{eye:1,wide:.6*k,brow:.4+k*.8,angry:.7*k,mouth:.12*k,ly:.3,R:[-.04,.33,.2],L:[.06,.35,.19]});lagr(t);C([1.4,1.55,lerp(1.55,1.2,u)],[1.5,1.47,-.1],36)}],
[9,0,(t,u,T_)=>{use('cor');L.corrN();porta(1,-1.75);clar(.9,2,1.5);show(A.viz,1.5,0,-.05,0,{eye:.1,brow:1,angry:.9,mouth:.25+.12*Math.sin(T_*13),nod:.15,lean:.25,R:[-.05,.52,.42],L:[.1,.52,.42]});lagr(t+1);show(A.val,1.5,0,.52,Math.PI,{lean:.05,R:[-.2,.42,.36],L:[.2,.42,.36+.05*Math.max(0,Math.sin(T_*8))]});C([lerp(.62,.72,u),1.6,2.15],[1.5,1.3,.15],38)}],
[10,0,(t,u,T_)=>{use('qua');L.quD();set.qua.relogio('06:00');deita(A.viz,{eye:0,mouth:.18+.12*Math.sin(T_*3),brow:.2,R:[-.24,-.02,.02],L:[.24,-.02,.02]},0,1);C([lerp(-.85,-.75,u),1.95,1.3],[-.53,.62,-.62],45)}],
[11,0,(t,u,T_)=>{use('cor');L.corrD();porta(0,0);porta(1,0);flauta.visible=true;set.cor.frente.visible=false;toca(T_,1.25,.85,Math.PI-1.15);C([.05,1.35,lerp(3.3,3,u)],[1.15,1.15,.6],38)}],
[12,0,(t,u,T_)=>{use('cor');L.corrD();flauta.visible=true;toca(T_,.6,1.2,.25);dir.position.set(-.5,3,3.5);set.cor.frente.visible=false;C([.95,1.32,2.55],[.72,1.28,1.2],34)}],
[13,0,(t,u,T_)=>{use('cor');L.corrD();flauta.visible=true;set.cor.frente.visible=false;toca(T_,.6,1.2,.0,1);voa([.75,1.35,1.4],T_,5,.6);C([lerp(.45,.55,u),1.3,lerp(3.25,2.5,u)],[.62,1.18,1.2],36)}],
[13,1,(t,u,T_)=>{use('qua');L.quD();set.qua.relogio('06:00');deita(A.viz,{eye:1,wide:1,brow:.6,angry:.5,lx:Math.sin(T_*5)*.4},0,1);voa([.1,.95,-.5],T_,6,1.3);notas.forEach(n=>n.rotation.x=-.8);C([0,lerp(2.1,1.6,u),-.45],[0,.7,-.6],36);cam.up.set(0,0,-1);cam.lookAt(0,.7,-.58)}],
[14,0,(t,u,T_)=>{use('cor');L.corrD();porta(1,0);set.cor.frente.visible=false;const x0=lerp(-1.35,.8,u);show(A.val,x0+.95,0,1.15,Math.PI/2-.15,{walk:t*8,smile:.9,brow:.6});SR.forEach((p,i)=>show(p,x0+.25-i*.5,0,1.15+(i%2?-.3:.28),Math.PI/2-.1,{walk:t*8.5+i,eye:blink(T_,i),nod:.05,R:[-.13,.26,.33],L:[.13,.26,.33]}));C([.6,1.45,4.3],[.05,1.0,.9],38)}],
[15,0,(t,u,T_)=>{use('cor');L.corrD();porta(1,0);set.cor.frente.visible=false;coral(T_,i=>i<5?[(i-2)*.42,0,1.0]:[(i-7.5)*.4,.24,.45],0,{quietas:1,olho:blink(T_,.5),nod:0});C([0,1.42,lerp(5.4,4.4,u)],[0,1.08,.8],38)}],
[16,0,(t,u,T_)=>{use('cor');L.corrD();porta(1,0);set.cor.frente.visible=false;batuta.visible=true;coral(T_,i=>i<5?[(i-2)*.42,0,1.0]:[(i-7.5)*.4,.24,.45],0);show(A.val,.0,-.28,1.95,Math.PI,{R:[-.35,.55+.16*Math.sin(T_*7),.25],L:[.35,.55-.16*Math.sin(T_*7),.25]});voa([0,1.7,.9],T_,7,1.9);C([lerp(.5,-.35,u),1.75,3.95],[0,1.2,.8],36)}],
[17,0,(t,u,T_)=>{use('coz');L.coz();clar(.9,2.1,2.4,8);const o=ss(.62,1,u);set.coz.porta.rotation.y=-o*.35;const w=ss(0,.5,u);show(A.viz,.05,0,lerp(2.1,1.15,w),Math.PI,{walk:w<1?t*7:undefined,eye:.4,bags:1,lean:.1,L:u>.45?[.36,.42,.45-o*.2]:undefined});C([1.05,1.6,3.15],[0,1.1,.4],38)}],
[18,0,(t,u,T_)=>{use('coz');L.cozF();set.coz.porta.rotation.y=-2.0;pt.position.set(0,2.2,-.9);coral(T_,i=>i<3?[(i-1)*.32,.1,-.45]:i<7?[(i-4.5)*.36,.42,-1.05]:[(i-8.5)*.4,.74,-1.6],0);C([lerp(.12,.05,u),1.35,lerp(2.75,2.15,u)],[0,1.17,-.6],38)}],
[18,1,(t,u,T_)=>{use('coz');L.cozF();set.coz.porta.rotation.y=-2.0;dir.position.set(0,1.9,-1.5);dir.target.position.set(0,1.2,1);dir.intensity=2.6;show(A.viz,0,0,.95,Math.PI,{eye:1,wide:1,brow:1,bags:1,mouth:.0,lx:Math.sin(T_*3)*.5,L:[.4,.42,.2]});C([0,1.5,lerp(-.45,-.15,u)],[0,1.5,.95],38)}],
[19,0,(t,u,T_)=>{use('cor');L.corrN();porta(0,0);porta(1,0);set.cor.frente.visible=false;const k=bate(t);show(A.viz,-1.35,0,.75,Math.PI-.3,{lean:.2,eye:.4,bags:1,nod:.25,R:[-.1,.45,.32+k*.15],L:[.2,.02,.1]});C([-.05,1.5,lerp(3.0,2.75,u)],[-1.25,1.15,.35],38)}],
[19,.6,(t,u,T_)=>{use('cor');L.corrN();porta(0,-1.75);set.cor.frente.visible=true;dir.position.set(-2.3,2.4,-1.6);dir.target.position.set(-1.5,1,1);const m=Math.sin(T_*3)*.03;show(A.viz,-1.5+m,0,.85,Math.PI,{eye:.42+.1*Math.sin(T_*17),bags:1,brow:-.4,angry:.8,nod:.05,tilt:m*3});C([-1.45,1.5,lerp(-.25,-.1,u)],[-1.5,1.47,.85],38)}],
[20,0,(t,u,T_)=>{use('cor');L.corrN();porta(0,-1.75);set.cor.frente.visible=true;dir.position.set(-2.3,2.4,-1.6);dir.target.position.set(-1.5,1,1);show(A.viz,-1.5,-.42,.95,Math.PI,{eye:.75,wide:.4,bags:1,brow:1,angry:1,mouth:talk(T_,20,11)+.1,nod:-.2,sit:0,crouch:0,R:[-.03,.45,.33+.03*Math.sin(T_*20)],L:[.03,.45,.33+.03*Math.sin(T_*20)]});lagr(t+.8);C([-1.3,1.5,-.45],[-1.5,1.05,.95],38)}],
[21,0,(t,u,T_)=>{use('cor');L.corrN();porta(0,-1.75);const k=ss(.15,.75,t);show(A.val,-1.5,0,-.1,0,{eye:blink(T_,.9),smile:k,brow:k*.7});C([-1.42,1.32,lerp(1.35,1.15,u)],[-1.5,1.29,-.1],34)}],
[22,0,(t,u,T_)=>{use('cor');L.corrN();porta(0,-1.75);show(A.val,-1.5,0,-.1,0,{eye:blink(T_,.9),smile:1,mouth:talk(T_,22),brow:.8,tilt:.1*ss(.3,.7,u),nod:.08*ss(.0,.25,u)});C([-1.42,1.32,lerp(1.15,.98,u)],[-1.5,1.3,-.1],34)}],
[23,0,(t,u,T_)=>{use('rua');noite(0);L.ruaD();const r=set.rua;const x=lerp(-1.6,3.6,u*u);r.cam.visible=true;r.cam.position.x=x;r.cam.position.y=Math.abs(Math.sin(T_*16))*.03;r.rodas.forEach(w=>w.rotation.z=-x*3);show(A.viz,x+1.42,.82,4.95,0,{eye:1,wide:.6,bags:1,brow:.8,sit:0});A.viz.g.visible=false;C([lerp(-.6,.8,u),1.7,14],[lerp(0,.8,u),2.9,0],40)}],
[24,0,(t,u,T_)=>{use('cor');L.corrD();porta(0,-1.75);porta(1,0);xic.visible=true;set.cor.frente.visible=false;passaros(T_);const g=ss(.35,.6,u)*(1-ss(.85,1,u));show(A.val,-1.5,0,.12,.1,{eye:.06,smile:.9,brow:.6,nod:-.06,R:[-.1,.4+.12*g,.3-.03*g],L:[.3,.0,.08]});C([-1.2,1.35,lerp(2.75,2.5,u)],[-1.5,1.18,.1],36)}],
[25,0,(t,u,T_)=>{use('cor');L.corrD();porta(0,0);porta(1,0);set.cor.frente.visible=false;const x=lerp(-1.0,.5,u);show(A.nov,x-.05,0,.95,Math.PI/2-.45,{walk:t*8,smile:.9,brow:.7,R:[-.42,.12,.35],L:[.42,.12,.35],lean:-.12,eye:blink(T_)});caixa.visible=true;caixa.scale.setScalar(.6);caixa.position.set(x+.36,.86+Math.abs(Math.sin(t*8))*.02,1.17);caixa.rotation.y=.25;C([.45,1.45,4.5],[.2,1.12,.8],38)}],
[26,0,(t,u,T_)=>{use('sal');set.sal.som.visible=set.sal.poster.visible=false;L.salaD();caixa.visible=true;const q=ss(0,.22,u);caixa.position.set(0,.53+(1-q)*.35,.35);caixa.rotation.y=.18;caixa.scale.set(1.06-.06*q,1,1);show(A.nov,-.05,0,-.45,.05,{smile:1,brow:1,R:[-.33,.36,.45],L:[.33,.36,.45],eye:blink(T_,1)});C([.35,1.15,lerp(3.9,3.5,u)],[0,.95,.1],38)}],
[27,0,(t,u,T_)=>{use('sal');set.sal.som.visible=set.sal.poster.visible=false;L.salaD();bat.g.visible=true;const h=ba=>Math.pow(Math.abs(Math.sin(T_*13+ba)),.7);baq.forEach(b=>b.visible=true);bat.c.forEach((c,i)=>c.rotation.x=.18+.16*Math.sin(T_*21+i));const j=.012*Math.sin(T_*40);bat.g.position.y=Math.abs(j);show(A.nov,0,-.12,-.62,0,{smile:0,mouth:.75,brow:1.2,eye:.9,wide:.5,sit:1,nod:.15*Math.sin(T_*13),R:[-.26,.3+.2*h(0),.42],L:[.26,.3+.2*h(1.57),.42]});C([lerp(-.5,.3,u),1.35+j,lerp(3.3,2.9,u)],[0,.95,0],38)}],
[28,0,(t,u,T_)=>{use('cor');L.corrD();porta(0,-1.75);xic.visible=false;const k=ss(.35,.9,u);const tr=.008*Math.sin(T_*40);show(A.val,-1.5,tr,-.05,0,{eye:lerp(.95,.7,k),smile:k>.02?.3+k*.7:0,brow:lerp(0,.9,k),angry:-.35*k,nod:.1*k});C([-1.47,1.31+tr,lerp(1.05,.72,u)],[-1.5,1.31,-.05],34)}],
[29,0,(t,u,T_)=>{use('cor');L.corrD();porta(0,-1.75);cel.visible=true;const j=.004*Math.sin(T_*55);cel.position.set(-1.29+j,1.19,.55);cel.rotation.set(-.12,.1,-.05);cel.scale.setScalar(.55);show(A.val,-1.5,0,-.05,0,{eye:.75,smile:1,brow:.8,angry:-.3,L:[.18,.22,.42]});C([lerp(-1.42,-1.4,u),1.26,lerp(1.62,1.45,u)],[-1.4,1.22,.4],38)}],
[29,1.12,(t,u,T_)=>{use('cor');L.corrD();porta(1,0);set.cor.frente.visible=false;const k=ss(.25,.5,u);coral(T_,i=>i<5?[(i-2)*.42,0,1.35]:[(i-7.5)*.4,.22,.75],0,{quietas:u<.55,olho:1,nod:lerp(.3,-.06,k)});C([0,1.32,lerp(4.6,3.0,ss(0,1,u))],[0,1.17,1],38)}]
];
function clar(x,y,z,i=9){pt.color.set('#ffe2b8');pt.intensity=i;pt.position.set(x,y,z)}
function use(k){set[k].g.visible=true}
function noite(n){const r=set.rua;r.ceu.material=n?r.ceuN:r.ceuD;r.lua.visible=r.estrelas.visible=!!n;r.nuvens.visible=!n;r.cam.visible=false;r.pred.scale.set(1,1,1);r.jan.forEach(m=>{m.emissive.set('#000');m.color.set(n?'#20304f':'#8fc3d8')})}
function deita(p,pose,dy,viz){p.g.visible=true;p.g.position.set(0,.68+dy,viz?1.02:.72);p.g.rotation.set(-Math.PI/2,0,0);p.pose(pose);set.qua.coberta.visible=true}
function toca(T_,x,z,ry,pior){show(A.val,x,0,z,ry,{eye:.08,brow:.8+.5*Math.sin(T_*5),mouth:.05,side:.08*Math.sin(T_*4),tilt:.08*Math.sin(T_*4+1),twist:pior?.12*Math.sin(T_*3):0,R:[.07,.655,.26],L:[.3,.665+.012*Math.sin(T_*23),.25]})}
function lagr(t){lag.forEach(({l,s},i)=>{const u=(t*.8+i*.45)%1;l.visible=t>.5;l.position.set(s*.085,.2-u*.17,.19-u*.02);l.scale.set(1,1.5*(1-u*.3),.7)})}
function passaros(T_){passaro.forEach((b,i)=>{b.visible=false})}
const limpa=()=>{Object.values(set).forEach(s=>s.g.visible=false);[...Object.values(A),...SR].forEach(p=>p.g.visible=false);[bat.g,cel,flauta,bloco,caneta,xic,batuta,escova,caixa,...baq,...notas,...passaro].forEach(o=>o.visible=false);lag.forEach(x=>x.l.visible=false);caixa.scale.set(1,1,1);bat.g.position.set(0,0,.1);set.cor.frente.visible=true;set.qua.quadro.rotation.z=0;set.qua.abajur.emissiveIntensity=0;set.sal.som.visible=set.sal.poster.visible=true;cam.up.set(0,1,0)};
export const planos=SH.map(([f,a])=>f===0?0:a>=1?F[f].e+(a-1)*2:lerp(F[f].s,F[f].e,a)-.06);
function legenda(T_){let i=F.findIndex(q=>T_>=q.s-.04&&T_<q.e+.12);if(i<0)return;
  const ps=FR[i].split(' '),q=F[i];let w=q.p;if(!w){const n=ps.map(x=>x.length+1.5),tt=n.reduce((a,b)=>a+b);let c=q.s;w=n.map(x=>{const s=c;c+=x/tt*(q.e-q.s);return s})}
  let at=0;ps.forEach((_,k)=>{if(T_>=w[k]-.03)at=k});
  // blocos curtos de até 3 palavras / 17 letras
  const bl=[];let b=[];ps.forEach((p,k)=>{const l=b.map(j=>ps[j]).join(' ').length+p.length;if(b.length&&(b.length>=4||l>18)){bl.push(b);b=[]}b.push(k);if(/[,.:!?]$/.test(p)&&b.length>1){bl.push(b);b=[]}});if(b.length)bl.push(b);
  const cur=bl.find(z=>z.includes(at));const pop=1+.1*(1-ss(0,.1,T_-w[cur[0]]));
  cx.save();cx.translate(W/2,1395);cx.scale(pop,pop);let fs=78;cx.font=`800 ${fs}px Poppins`;const sp=20;let tw=cur.reduce((a,k)=>a+cx.measureText(ps[k]).width,0)+sp*(cur.length-1);if(tw>960){fs*=960/tw;cx.font=`800 ${fs}px Poppins`;tw=960}
  cx.textBaseline='middle';cx.lineJoin='round';let x=-tw/2;for(const k of cur){const m=cx.measureText(ps[k]).width;cx.lineWidth=17;cx.strokeStyle='#17110d';cx.strokeText(ps[k],x,0);cx.fillStyle=k===at?'#7fe3c0':'#fff';cx.fillText(ps[k],x,0);x+=m+sp}cx.restore()}
window.quadro=(T_)=>{limpa();let i=0;planos.forEach((s,k)=>{if(T_>=s)i=k});const s=planos[i],e=planos[i+1]??FIM;SH[i][2](T_-s,cl((T_-s)/(e-s)),T_);R.render(sc,cam);cx.drawImage(R.domElement,0,0);legenda(T_);return i};
window.jpg=(t,q=.93)=>{window.quadro(t);return cv.toDataURL('image/jpeg',q)};
window.info={FIM,planos,FR};window.pronto=document.fonts.load('800 78px Poppins').then(()=>document.fonts.load('600 48px Poppins')).then(()=>true);
