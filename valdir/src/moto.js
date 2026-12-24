// Episódio 4: rua de noite, moto, Cleitinho, caramelo e o peru que acorda
import * as T from 'three';
import {mat,mesh,box,cyl,sph,grp,tex,plane,label,rnd,person,valdir} from './kit.js';
import {pisca} from './natal.js';
const basic=c=>new T.MeshBasicMaterial({color:c});
// ---------- moto (frente = +z, escape à direita = -x) ----------
export function moto(c='#d6312b'){const g=new T.Group(),M={g},p='#1d1b20',m=mat('#b9bcc4',{metalness:.45,roughness:.4});
  M.rodas=[.56,-.52].map(z=>{const w=grp(mesh(new T.TorusGeometry(.255,.075,8,20),p,[0,0,0],[0,Math.PI/2,0]),cyl(.05,.05,.13,m,[0,0,0],[0,0,Math.PI/2],10));for(let i=0;i<5;i++)w.add(box(.02,.48,.035,m,[0,0,0],[i*Math.PI/5,0,0]));w.position.set(0,.33,z);g.add(w);return w});
  for(const s of[-1,1]){g.add(cyl(.022,.022,.72,m,[s*.09,.64,.45],[-.33,0,0]),cyl(.02,.02,.5,m,[s*.09,.42,-.32],[1.25,0,0]))}
  g.add(box(.2,.06,.34,c,[0,.645,.54],[.1,0,0])); // para-lama
  g.add(mesh(new T.SphereGeometry(.2,12,9),c,[0,.77,.14],[.12,0,0],[.72,.72,1.25]),box(.22,.09,.62,p,[0,.72,-.3],[-.06,0,0]),mesh(new T.ConeGeometry(.12,.36,5),c,[0,.79,-.7],[-1.25,.6,0],[1,1,.7]),box(.16,.05,.03,mat('#ff3524',{emissive:'#ff2010',emissiveIntensity:.7}),[0,.8,-.83]));
  g.add(box(.25,.24,.3,m,[0,.42,.06]),box(.3,.05,.26,'#8a8e97',[0,.5,.06]),box(.3,.05,.26,'#8a8e97',[0,.41,.06]),box(.06,.06,.7,p,[0,.6,0]));
  g.add(cyl(.016,.016,.66,p,[0,1.0,.3],[0,0,Math.PI/2]));for(const s of[-1,1])g.add(cyl(.026,.026,.13,'#e0b542',[s*.29,1.0,.3],[0,0,Math.PI/2]),cyl(.007,.007,.16,m,[s*.2,1.09,.32]),mesh(new T.SphereGeometry(.05,10,6),m,[s*.21,1.17,.32],[0,0,0],[1.2,.8,.3]));
  g.add(sph(.105,p,[0,.92,.42],[1,1,.8]));M.farol=mat('#fff3c4',{emissive:'#ffe9a0',emissiveIntensity:.9,name:'farol'});g.add(sph(.085,M.farol,[0,.92,.47],[1,1,.6]));
  const pl=label('CLT-0000',.2,.09,'#f3f1ea','#23232b',105,[0,.62,-.8],[.15,Math.PI,0]);g.add(pl);
  // o cano, sem escapamento: curto, largo e enferrujado
  const e=new T.Group();e.position.set(-.26,.46,-.62);e.rotation.set(-Math.PI/2-.0+.26,0,0);M.cano=e;const fe=mat('#9a5a34',{metalness:.3,roughness:.6,side:T.DoubleSide});
  e.add(mesh(new T.CylinderGeometry(.15,.1,.34,16,1,true),fe,[0,-.17,0]),mesh(new T.TorusGeometry(.15,.016,7,18),'#7c4526',[0,0,0],[Math.PI/2,0,0]),mesh(new T.CircleGeometry(.12,16),basic('#120c0a'),[0,-.12,0],[-Math.PI/2,0,0]));
  g.add(cyl(.05,.09,.5,fe,[-.21,.36,-.14],[-1.25,0,.12]));g.add(e);
  M.fogo=grp(mesh(new T.ConeGeometry(.13,.55,7),basic('#ff8a1f'),[0,.26,0]),mesh(new T.ConeGeometry(.075,.34,7),basic('#fff0a0'),[0,.16,0]));M.fogo.children.forEach(o=>o.castShadow=o.receiveShadow=false);e.add(M.fogo);M.fogo.visible=false;
  M.anda=x=>M.rodas.forEach(w=>w.rotation.x=x/.33);return M}
export function panetone4(){const g=grp(cyl(.155,.135,.16,'#7a3b22',[0,.08,0],[0,0,0],18));for(let i=0;i<16;i++){const a=i/16*Math.PI*2;g.add(box(.016,.16,.01,'#93502f',[Math.cos(a)*.147,.08,Math.sin(a)*.147],[0,-a+Math.PI/2,0]))}
  g.add(sph(.175,'#c98140',[0,.17,0],[1,.72,1],16,10));for(let i=0;i<30;i++){const a=i*2.4,y=.12+.88*rnd(i),r=Math.sqrt(1-y*y);g.add(sph(.02,i%4===0?'#c5302b':i%5===0?'#5b9a4a':'#35182a',[Math.cos(a)*r*.17,.17+y*.121,Math.sin(a)*r*.17],[1,.8,1],7,5))}return g}
export const uva=()=>{const g=grp(sph(.05,'#35182a',[0,0,0],[1.25,.8,1],8,6),sph(.03,'#4a2438',[.02,.02,.02],[1.2,.8,1],6,5));return g};
export function fumacas(n,c='#cfc9d6'){const g=new T.Group();for(let i=0;i<n;i++){const s=new T.Mesh(new T.IcosahedronGeometry(.1,1),new T.MeshStandardMaterial({color:c,roughness:1,flatShading:true,transparent:true}));g.add(s)}return g}
export function nota(c){const m=basic(c),g=new T.Group();const a=(o)=>{o.castShadow=o.receiveShadow=false;g.add(o)};a(mesh(new T.SphereGeometry(.07,10,8),m,[0,0,0],[0,0,.4],[1.25,.9,.5]));a(box(.022,.34,.022,m,[.075,.17,0]));a(box(.12,.035,.022,m,[.125,.32,0],[0,0,-.5]));return g}
export const batuta=()=>grp(cyl(.007,.012,.42,'#fdf8ea',[0,.21,0]),sph(.028,'#7a4526',[0,0,0],[1,1.5,1]));
// ---------- elenco ----------
export const cleitinho=()=>person({h:.98,skin:'#c98a62',shirt:'#f2f2f2',pants:'#30405f',bareLeg:true,shoe:'#f2f2f2',sleeve:'none',wide:.84,leg:.84,headW:.92,headH:1.05,brow:'#2a1a12',
  extra(P){const H=P.head,c='#2a1a12';H.add(sph(.192,c,[0,.24,-.03],[.96,.85,1]));
    H.add(sph(.2,'#d6312b',[0,.33,-.02],[1,.68,1.03]),box(.27,.02,.2,'#d6312b',[0,.36,.2],[-.12,0,0]),box(.1,.06,.02,'#fff',[0,.42,.155],[-.45,0,0]));
    for(const s of[-1,1])H.add(box(.05,.008,.012,c,[s*.03,.118,.192],[0,s*.3,s*-.25]));
    P.torso.add(mesh(new T.TorusGeometry(.1,.013,6,16),mat('#f2c230',{metalness:.4,roughness:.4}),[0,.5,.07],[1.15,0,0],[1,1.4,1]));
    // capacete no cotovelo
    const k=grp(sph(.17,'#23232b',[0,0,0],[1,1,1.1]),box(.2,.09,.05,'#8ab8ff',[0,.0,.155]));k.position.set(.05,.0,0);k.rotation.set(1.2,.6,0);k.scale.setScalar(.95);P.arms[1].e.add(k);P.capacete=k}});
export const motoqueiro=i=>person({h:.94+rnd(i)*.14,skin:['#e3b08e','#b97a55','#8d5a3b','#d79a76'][i%4],shirt:['#2f7d6b','#d9473c','#3e62a8','#e0b542','#7d4e8c','#23232b'][i%6],pants:['#30405f','#2b2b33','#6b5138'][i%3],shoe:'#2b2b33',sleeve:['short','long','none'][i%3],wide:.88+rnd(i+5)*.3,belly:rnd(i+8)>.6?.9:0,leg:.82,brow:'#2a1a12',
  extra(P){const H=P.head,c=['#d6312b','#f2f2f2','#2f6f8a','#e0b542','#23232b','#5b7f3a'][(i*5+2)%6];H.add(mesh(new T.SphereGeometry(.232,14,10,0,Math.PI*2,0,Math.PI*.56),mat(c,{side:T.DoubleSide,roughness:.5}),[0,.25,-.025],[-.22,0,0],[1,1.05,1.02]));H.add(box(.3,.02,.1,'#1c1a20',[0,.37,.2],[-.25,0,0]))}});
export function valdirPijama(){const v=valdir();const t=tex(256,64,(x,W,H)=>{x.fillStyle='#dbe8f5';x.fillRect(0,0,W,H);x.fillStyle='#5f86c2';for(let i=0;i<16;i++)x.fillRect(i*16,0,6,H)});const li=new T.MeshStandardMaterial({map:t,roughness:.9,flatShading:true}),st=mat('#8fc1b5'),pa=mat('#8a6b45'),be=mat('#4a2f1c'),co=mat('#a5d3c7'),sh=mat('#5b3a22'),sd=mat('#7a4d2c'),bo=mat('#79ab9f'),pen=[mat('#c0392b'),mat('#2c4f9e')];
  v.g.traverse(o=>{if(!o.isMesh)return;if([st,pa,be].includes(o.material))o.material=li;else if(o.material===co)o.material=mat('#fbfaf5');else if(o.material===bo)o.material=mat('#b9cfe8');else if([sh,sd].includes(o.material))o.material=mat('#c5302b');else if(pen.includes(o.material))o.visible=false});
  const H=v.head,g=new T.Group();g.add(mesh(new T.CylinderGeometry(.185,.2,.07,16),'#fbfaf5',[0,.33,-.02],[-.12,0,0]),mesh(new T.ConeGeometry(.18,.3,14),li,[0,.5,-.04],[-.2,0,0]),mesh(new T.ConeGeometry(.1,.26,10),li,[.1,.57,-.09],[-.3,0,-1.5]),sph(.05,'#fbfaf5',[.23,.53,-.1]));H.add(g);v.gorro=g;return v}
const olho=(x,y,z,r)=>{const e=new T.Group();e.position.set(x,y,z);const s=mat('#fbf8f0',{flatShading:false}),k=mat('#1c1410',{flatShading:false});e.add(sph(r,s,[0,0,0],[1,1,.8],18,14));const p=sph(r*.48,k,[0,0,r*.72],[1,1,.5],14,10);e.add(p);return{e,p}};
export function peru(){const g=new T.Group(),P={g},a=mat('#b8692e',{roughness:.45}),b=mat('#d0843f',{roughness:.45});const c=new T.Group();g.add(c);P.corpo=c;c.position.y=.3;
  c.add(sph(.27,a,[0,.02,0],[1.08,1.02,.95],14,11),sph(.17,b,[0,-.05,.13],[1.25,1,.9]));
  P.coxas=[-1,1].map(s=>{const k=new T.Group();k.position.set(s*.16,-.13,.02);k.add(sph(.105,b,[0,-.05,0],[.9,1.2,.95]),cyl(.028,.024,.13,'#f7f2e6',[0,-.19,0]),cyl(.055,.04,.05,'#ffffff',[0,-.235,0],[0,0,0],9),box(.09,.03,.14,'#f7f2e6',[0,-.27,.03]));c.add(k);return k});
  P.asas=[-1,1].map(s=>{const k=new T.Group();k.position.set(s*.26,.07,0);k.add(sph(.1,b,[s*.05,-.06,.0],[.6,1.35,.85]));c.add(k);return k});
  P.olhos=[-1,1].map(s=>{const o=olho(s*.085,.15,.215,.062);c.add(o.e);const l=sph(.068,b,[s*.085,.15,.214],[1,1,.84],14,10);l.visible=false;c.add(l);return{...o,l}});
  P.boca=grp(sph(.07,'#5a1f1c',[0,0,0],[1,1,.45]),sph(.036,'#d9606a',[0,-.028,.016],[1.1,.6,.5]));P.boca.position.set(0,.0,.283);c.add(P.boca);c.add(mesh(new T.ConeGeometry(.032,.07,5),'#e0b542',[0,.075,.27],[Math.PI/2,0,0]));
  for(let i=0;i<5;i++)c.add(mesh(new T.ConeGeometry(.024,.12,4),i%2?'#5b9a4a':'#4b8a3d',[(i-2)*.028,.33,-.01],[0,0,-(i-2)*.3]));
  P.pose=({m=0,eye=1,s=0,asa=0,lx=0}={})=>{P.boca.scale.set(1-.15*m,.12+m*1.05,1);P.olhos.forEach(o=>{o.l.visible=eye<.3;o.p.position.x=lx*.02});P.asas.forEach((k,i)=>k.rotation.z=(i?1:-1)*(.2+asa*1.5));c.rotation.z=s;c.position.y=.32};P.pose();return P}
export function caramelo(){const g=new T.Group(),P={g},c=mat('#c98a45'),d=mat('#a86c30');P.corpo=new T.Group();g.add(P.corpo);const b=P.corpo;b.add(mesh(new T.CylinderGeometry(.13,.12,.42,10),c,[0,.36,-.05],[Math.PI/2,0,0]),sph(.135,c,[0,.37,.15]),sph(.125,c,[0,.36,-.25]),sph(.09,'#f0d9b0',[0,.31,.2]));
  P.patas=[[-.08,.14],[.08,.14],[-.08,-.24],[.08,-.24]].map(([x,z])=>{const k=new T.Group();k.position.set(x,.32,z);k.add(cyl(.04,.032,.28,c,[0,-.15,0]),box(.07,.05,.1,'#f0d9b0',[0,-.295,.02]));b.add(k);return k});
  P.rabo=new T.Group();P.rabo.position.set(0,.42,-.33);P.rabo.add(cyl(.018,.032,.28,c,[0,.13,0]));P.rabo.rotation.x=-.7;b.add(P.rabo);
  const h=new T.Group();h.position.set(0,.5,.24);b.add(h);P.cab=h;h.add(sph(.135,c,[0,.06,.02],[1,.95,1]),sph(.075,'#f0d9b0',[0,.02,.15],[.95,.75,1.2]),sph(.03,'#1c1410',[0,.055,.235]));P.boca=sph(.05,'#7a2a2a',[0,-.03,.15],[1,.2,1.1]);h.add(P.boca);
  P.orelhas=[-1,1].map(s=>{const k=new T.Group();k.position.set(s*.1,.15,-.0);k.add(mesh(new T.ConeGeometry(.055,.15,5),d,[0,.05,0]));h.add(k);return k});
  P.olhos=[-1,1].map(s=>{const o=olho(s*.058,.095,.118,.034);h.add(o.e);const l=sph(.038,c,[s*.058,.095,.118],[1,1,.84],10,8);l.visible=false;h.add(l);return{...o,l}});
  P.pose=({m=0,eye=1,o=1,up=0,nod=0,deita=0,rab=0}={})=>{P.boca.scale.set(1,.2+m*1.1,1.1);P.olhos.forEach(q=>q.l.visible=eye<.3);P.orelhas.forEach((k,i)=>k.rotation.z=(i?-1:1)*(1-o)*-1.9);b.position.y=up-deita*.2;P.patas.forEach((k,i)=>k.rotation.x=(i<2?-1:1)*deita*1.45);h.rotation.x=nod;P.rabo.rotation.z=rab;P.rabo.rotation.x=lerpa(-.7,-2,deita)};P.pose();return P}
const lerpa=(a,b,t)=>a+(b-a)*t;
export function semaforo(){const g=new T.Group(),S={g};g.add(cyl(.055,.07,3.3,'#3a3d45',[0,1.65,0]),box(.4,1.08,.26,'#23252b',[0,3.1,.05]),box(.44,.04,.3,'#e0b542',[0,3.65,.05]));S.l=[['#ff3b2a',3.43],['#ffc93a',3.1],['#3ddc6a',2.77]].map(([c,y])=>{const m=basic(c);const o=mesh(new T.CylinderGeometry(.125,.125,.05,18),m,[0,y,.19],[Math.PI/2,0,0]);g.add(o);const v=mesh(new T.CylinderGeometry(.14,.14,.12,14,1,true,-Math.PI/2,Math.PI),mat('#15161a',{side:T.DoubleSide}),[0,y,.23],[Math.PI/2,0,0]);g.add(v);return{m,c}});
  S.set=k=>S.l.forEach((o,i)=>o.m.color.set(i===k?o.c:'#3a3436'));return S}

// ---------- rua ----------
const LW=2.7,FY=[2.55,4.35,6.15],JX=.62,JW=.8,JH=1.12;
export function ruaNatal(){const g=new T.Group(),S={g,jan:[]};
  S.ceuN=basic('#131a3a');S.ceuD=basic('#8fd0ef');S.ceu=new T.Mesh(new T.PlaneGeometry(90,60),S.ceuN);S.ceu.position.set(0,12,-14);g.add(S.ceu);
  S.lua=new T.Mesh(new T.CircleGeometry(1,28),basic('#fdf3cf'));S.lua.position.set(2.9,14.2,-13);g.add(S.lua);S.est=new T.Group();for(let i=0;i<90;i++){const e=new T.Mesh(new T.PlaneGeometry(.09,.09),basic('#fff'));e.position.set(rnd(i)*34-17,8+rnd(i+90)*14,-13.4);S.est.add(e)}g.add(S.est);
  S.nuv=new T.Group();for(const[x,y]of[[-4,12],[3,14]])for(let i=0;i<4;i++){const e=sph(.9-.1*(i%2),basic('#fff'),[x+i*.85,y+(i%2)*.28,-13],[1.2,.7,.3]);e.castShadow=false;S.nuv.add(e)}g.add(S.nuv);
  g.add(box(60,.16,1.9,'#a9a395',[0,-.0,.95]),box(60,.2,.16,'#d8d2c2',[0,.0,1.95]),box(60,.1,9,'#43444e',[0,-.1,6.4]),box(60,.1,8,'#5d7a4e',[0,-.14,15]));for(let i=-9;i<10;i++){g.add(box(1.3,.02,.13,'#e8e2cf',[i*2.5,-.05,5.3]));g.add(box(.02,.17,1.88,'#8f897b',[i*1.8+.9,.002,.95]))}
  const CS=['#d9805a','#5f9a93','#e3b25a','#8a6fa3','#6f8fc2'],PT=['#2f6f8a','#7a4526','#c5302b','#2f5f4a','#5b3a6a'];
  CS.forEach((c,h)=>{const X=(h-2)*LW,G=new T.Group();G.position.x=X;g.add(G);const cc=new T.Color(c),m=mat(c),mo='#f3ead2',top=7.75+[.3,-.2,.5,.1,-.1][h],z=-.12,t=.24;
    const pa=(x0,x1,y0,y1)=>G.add(box(x1-x0,y1-y0,t,m,[(x0+x1)/2,(y0+y1)/2,z]));
    const a=-LW/2,b=LW/2;pa(a,-JX-JW/2,0,top);pa(-JX+JW/2,JX-JW/2,0,top);pa(JX+JW/2,b,0,top);
    for(const s of[-1,1]){const x0=s*JX-JW/2,x1=s*JX+JW/2;let y=0;if(s===1){pa(x0,x1,0,.95);y=2.05}else y=2.1;for(const f of FY){pa(x0,x1,y,f);y=f+JH}pa(x0,x1,y,top)}
    G.add(box(LW,top,.05,'#20233f',[0,top/2,-2.2]),box(.06,top,2.1,'#20233f',[a+.03,top/2,-1.2]),box(.06,top,2.1,'#20233f',[b-.03,top/2,-1.2]),box(LW+.06,.2,.5,mo,[0,top,.0]),box(LW,.09,.32,mo,[0,2.3,.0]));
    if(h%2===0){G.add(mesh(new T.CylinderGeometry(.01,1.0,.62,4),c,[0,top+.4,-.1],[0,Math.PI/4,0],[1.35,1,.3]))}else for(let i=0;i<5;i++)G.add(box(.34,.26,.24,c,[-1.05+i*.525,top+.2,-.05]));
    // porta (à esquerda) e janela do térreo (à direita)
    const po=new T.Group();po.position.set(-JX-JW/2,0,-.08);po.add(box(JW,2.1,.07,PT[h],[JW/2,1.05,0]),box(JW*.66,.7,.03,new T.Color(PT[h]).multiplyScalar(.8).getStyle(),[JW/2,.55,.035]),box(JW*.66,.75,.03,new T.Color(PT[h]).multiplyScalar(.8).getStyle(),[JW/2,1.5,.035]),sph(.035,mat('#e0b542',{metalness:.5,roughness:.35}),[JW*.88,1.02,.07]));G.add(po);
    const gu=new T.Group();for(let i=0;i<14;i++){const q=i/14*Math.PI*2;gu.add(sph(.045,i%2?'#3c7d49':'#4b9155',[Math.cos(q)*.15,Math.sin(q)*.15,0]))}gu.add(box(.13,.06,.05,'#d6212a',[0,-.16,.04]));gu.position.set(JW/2,1.52,.09);po.add(gu);
    if(h===2){S.porta=po;G.add(box(JW-.05,2.1,.03,mat('#ffd88a',{emissive:'#ffb84a',emissiveIntensity:.3}),[-JX,1.05,-1.2]))}else G.add(box(JW,2.1,.03,'#20233f',[-JX,1.05,-.5]));
    G.add(box(.5,.08,.35,'#c9c2b2',[-JX,.08,.12]));
    // molduras e janelas
    const J=(x,y,ho)=>{const j=new T.Group();j.position.set(x,y,0);G.add(j);for(const s of[-1,1])j.add(box(.08,ho+.16,.12,mo,[s*(JW/2+.02),ho/2,.03]));j.add(box(JW+.24,.09,.24,mo,[0,-.03,.07]),box(JW+.2,.1,.13,mo,[0,ho+.05,.03]));
      const v=mat('#1c2a4c',{roughness:.25,name:'v'+X+x+y});const vi=grp(box(JW,ho,.03,v,[0,ho/2,-.1]),box(.035,ho,.05,mo,[0,ho/2,-.09]),box(JW,.035,.05,mo,[0,ho*.55,-.09]));j.add(vi);
      const l=grp(box(1.24,1.7,.03,basic('#ffcf7a'),[0,ho/2,-1.55]));l.children[0].castShadow=false;j.add(l);for(let i=0;i<6;i++){}
      const cor=[-1,1].map(s=>box(.16,ho,.03,['#c5302b','#3e62a8','#2f7d6b','#e0852f','#a34a86'][(h+Math.round(y))%5],[s*(JW/2-.06),ho/2,-.16]));j.add(...cor);
      const o={j,vi,l,cor,X:X+x,Y:y,casa:h,v};S.jan.push(o);return o};
    for(const f of FY)for(const s of[-1,1])J(s*JX,f,JH);J(JX,.95,1.1);
    // pisca-pisca na fachada
    const pi=pisca(20,k=>[a+.1+k*(LW-.2),2.52-.13*Math.abs(Math.sin(k*Math.PI*3)),.12]);G.add(pi);(S.piscas??=[]).push(pi)});
  S.abre=(i,on)=>{const o=S.jan[i];o.vi.visible=!on;o.l.visible=on;o.cor.forEach(c=>c.visible=on)};
  // outro lado da rua (só aparece quando a câmera olha para fora)
  S.fora=new T.Group();g.add(S.fora);const sk=mesh(new T.PlaneGeometry(90,60),S.ceuD,[0,12,30],[0,Math.PI,0]);sk.castShadow=sk.receiveShadow=false;S.fora.add(sk,box(60,1.1,.2,'#e3cfa0',[0,.5,14]),box(60,.12,.3,'#c9774f',[0,1.1,14]));
  for(let i=0;i<9;i++){const x=-14+i*3.5+rnd(i)*1.2;S.fora.add(cyl(.14,.18,2,'#6b4526',[x,1,15.6]),mesh(new T.IcosahedronGeometry(1.15,1),i%2?'#4f8a45':'#5f9d50',[x,2.9+rnd(i+4),15.6]))}
  // poste
  for(const x of[-3.35,4.75]){g.add(cyl(.05,.075,4.4,'#3a3d45',[x,2.2,1.75]),box(.07,.07,.9,'#3a3d45',[x,4.4,2.15]),box(.26,.09,.42,'#3a3d45',[x,4.36,2.6]))}S.lamp=basic('#ffe7a8');for(const x of[-3.35,4.75])g.add(box(.2,.04,.34,S.lamp,[x,4.3,2.6]));
  S.sem=semaforo();S.sem.g.position.set(2.05,0,1.72);g.add(S.sem.g);
  S.modo=n=>{S.ceu.material=n?S.ceuN:S.ceuD;S.lua.visible=S.est.visible=!!n;S.nuv.visible=!n;S.jan.forEach((o,i)=>{S.abre(i,false);o.v.color.set(n?'#1c2a4c':'#9ccbe0')});S.lamp.color.set(n?'#ffe7a8':'#cfcabb');S.sem.g.visible=true;S.sem.set(n?2:2);S.porta.rotation.y=0;S.jan.forEach(o=>o.j.rotation.z=0)};
  return S}
