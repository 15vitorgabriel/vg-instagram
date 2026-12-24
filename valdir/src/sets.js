import * as T from 'three';
import {V,mat,mesh,box,cyl,sph,grp,tex,plane,label,rnd} from './kit.js';
const listras=(a,b,n,w=1024,h=512)=>{const t=tex(w,h,(x,W,H)=>{x.fillStyle=a;x.fillRect(0,0,W,H);x.fillStyle=b;for(let i=0;i<n;i++)x.fillRect(i*W/n,0,W/n/2,H)});return t};
const azulejo=(a,b,n,m)=>tex(1024,1024,(x,W,H)=>{x.fillStyle=b;x.fillRect(0,0,W,H);for(let i=0;i<n;i++)for(let j=0;j<m;j++){x.fillStyle=a[Math.floor(rnd(i*31+j*7)*a.length)];x.fillRect(i*W/n+3,j*H/m+3,W/n-6,H/m-6)}});
const xadrez=(a,b,n,m)=>tex(1024,1024,(x,W,H)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++){x.fillStyle=(i+j)%2?a:b;x.fillRect(i*W/n,j*H/m,W/n+1,H/m+1)}});
const tabuas=c=>tex(1024,1024,(x,W,H)=>{for(let i=0;i<12;i++){x.fillStyle=c[i%c.length];x.fillRect(0,i*H/12,W,H/12+1);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,i*H/12,W,3);x.fillRect((rnd(i)*.8+.1)*W,i*H/12,3,H/12)}});

export function corredor(){
  const g=new T.Group(),S={g};const pc='#d8c7a0',pb='#5f8f86';
  const parede=(x0,x1,y0,y1)=>{const w=x1-x0,h=y1-y0;g.add(box(w,h,.14,pc,[(x0+x1)/2,(y0+y1)/2,-.07]))};
  const lam=(x0,x1)=>{g.add(box(x1-x0,.95,.02,pb,[(x0+x1)/2,.475,.01]));g.add(box(x1-x0,.05,.035,'#e9dcb8',[(x0+x1)/2,.97,.012]))};
  parede(-5,-2,0,2.7);parede(-1,1,0,2.7);parede(2,5,0,2.7);parede(-2,-1,2.12,2.7);parede(1,2,2.12,2.7);
  lam(-5,-2.06);lam(-.94,.94);lam(2.06,5);
  const fl=plane(10,4,xadrez('#cdbb98','#a98f6a',20,8),[0,0,.8],[-Math.PI/2,0,0]);g.add(fl);
  g.add(box(10,.1,4,'#efe6d0',[0,2.75,1.2]));
  S.frente=grp(box(10,2.7,.14,pc,[0,1.35,2.72]),box(10,.95,.02,pb,[0,.475,2.64]),box(10,.05,.035,'#e9dcb8',[0,.97,2.635]));
  // quadro, extintor e aviso na parede da frente
  S.frente.add(box(.75,.55,.04,'#6b4526',[.25,1.75,2.63]),plane(.66,.46,tex(330,230,(x,W,H)=>{x.fillStyle='#a9d3e6';x.fillRect(0,0,W,H);x.fillStyle='#4f8a55';x.beginPath();x.moveTo(0,H);x.lineTo(90,90);x.lineTo(190,H);x.fill();x.fillStyle='#6ca566';x.beginPath();x.moveTo(110,H);x.lineTo(230,60);x.lineTo(W,H);x.fill()}),[.25,1.75,2.6],[0,Math.PI,0]));
  g.add(S.frente);
  S.portas=[[-1.5,'301','#2f6f8a'],[1.5,'302','#a5452f']].map(([x,n,c])=>{
    g.add(box(.08,2.12,.2,'#f0e7d0',[x-.5,1.06,0]),box(.08,2.12,.2,'#f0e7d0',[x+.5,1.06,0]),box(1.08,.09,.2,'#f0e7d0',[x,2.15,0]));
    const p=new T.Group();p.position.set(x-.46,0,-.03);
    p.add(box(.92,2.1,.06,c,[.46,1.05,0]));for(const[yy,h]of[[.55,.7],[1.45,.75]])p.add(box(.66,h,.02,new T.Color(c).multiplyScalar(.82).getStyle(),[.46,yy,.035]));
    p.add(sph(.04,mat('#e0b542',{metalness:.5,roughness:.35}),[.82,1.02,.07]));p.add(label(n,.26,.13,'#f3e7bd','#3a2a20',170,[.46,1.72,.05]));
    p.add(sph(.018,'#222',[.46,1.56,.04]));g.add(p);
    g.add(box(.9,.02,.45,n==='301'?'#5b7f3a':'#54424a',[x,.012,.42]));return p});
  // dentro dos apartamentos
  for(const[x,c]of[[-1.5,'#e3c98f'],[1.5,'#7a5a86']]){g.add(box(1.9,2.7,.05,c,[x,1.35,-1.9]),box(.05,2.7,1.8,c,[x-.93,1.35,-1]),box(.05,2.7,1.8,c,[x+.93,1.35,-1]),box(1.9,.04,1.8,'#7a5636',[x,-.01,-1]),box(1.9,.04,1.8,'#efe6d0',[x,2.7,-1]))}
  g.add(box(.55,.7,.3,'#8a5a32',[-1.5,.35,-1.68]),cyl(.1,.07,.2,'#c45b3a',[-1.5,.8,-1.68]),sph(.17,'#4f8a45',[-1.5,1.02,-1.68]));
  // planta do corredor e luminárias
  g.add(cyl(.17,.12,.3,'#c45b3a',[0,.15,.3]));for(let i=0;i<9;i++)g.add(mesh(new T.ConeGeometry(.05,.6,4),i%2?'#3f7a42':'#58934f',[Math.sin(i*.7)*.09,.55,.3+Math.cos(i*.7)*.08],[Math.cos(i*.7)*.45,0,-Math.sin(i*.7)*.45]));
  S.lamp=mat('#fff3cf',{emissive:'#ffdf9a',emissiveIntensity:.9});for(const x of[-1.5,1.5])g.add(cyl(.17,.17,.06,S.lamp,[x,2.67,1.3],[0,0,0],16));
  g.add(box(.42,.3,.02,'#f7f3e4',[0,1.6,.012]),label('PROIBIDO BARULHO',.38,.1,'#c0392b','#fff',52,[0,1.67,.025]),label('APÓS AS 22H',.38,.09,'#f7f3e4','#222',62,[0,1.55,.025]));
  return S}

export function quarto(c1='#4f6d8f',c2='#587899',cob='#b5533c'){const g=new T.Group(),S={g};
  g.add(plane(5,2.7,listras(c1,c2,22),[0,1.35,-1.1]),plane(5,4,tabuas(['#8a5c36','#94643c','#7f5431']),[0,0,.9],[-Math.PI/2,0,0]));
  g.add(box(.05,2.7,4,c1,[-1.7,1.35,.9]));
  g.add(box(1.3,.3,2.1,'#6b4526',[0,.2,.05]),box(1.22,.2,2.02,'#f1ead9',[0,.44,.06]),box(1.34,1,.09,'#6b4526',[0,.6,-1.02]),box(.72,.13,.4,'#ffffff',[0,.6,-.72],[.12,0,0]));
  S.coberta=grp(box(1.3,.24,1.35,cob,[0,.63,.45]),box(1.32,.06,.22,'#e8d5a8',[0,.76,-.16]));g.add(S.coberta);
  g.add(box(.45,.5,.4,'#7a5030',[1,.25,-.8]),cyl(.035,.06,.22,'#c9a227',[1,.61,-.8]));S.abajur=mat('#f6e3b0',{emissive:'#ffcf70',emissiveIntensity:0});g.add(cyl(.09,.15,.18,S.abajur,[1,.8,-.8],[0,0,0],14));
  S.quadro=grp(box(.6,.45,.04,'#3a2618'),plane(.52,.37,tex(260,185,(x,W,H)=>{x.fillStyle='#f0d9a0';x.fillRect(0,0,W,H);x.fillStyle='#5b7f3a';x.fillRect(0,120,W,65);x.fillStyle='#c0392b';x.fillRect(85,70,90,60);x.fillStyle='#7a3a20';x.beginPath();x.moveTo(70,70);x.lineTo(130,30);x.lineTo(190,70);x.fill()}),[0,0,.03]));S.quadro.position.set(0,1.75,-1.06);g.add(S.quadro);
  // relógio digital
  S.relogio=h=>S.vis.forEach(v=>v.visible=v.userData.h===h);
  S.vis=['02:00','03:00','06:00'].map(h=>{const m=plane(.4,.16,tex(500,200,(x,W,H)=>{x.fillStyle='#160a0a';x.fillRect(0,0,W,H);x.fillStyle='#ff4b32';x.font='800 165px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText(h,W/2,H/2+10)}),[-.9,.64,-.565],[0,0,0],{emissive:'#ff4b32',emissiveIntensity:.0});m.material=new T.MeshBasicMaterial({map:m.material.map});m.userData.h=h;g.add(m);return m});
  g.add(box(.45,.21,.2,'#2a2326',[-.9,.635,-.67]),box(.5,.52,.44,'#7a5030',[-.92,.27,-.75]));
  return S}

export function sala(c1='#7a5a86',c2='#83628f'){const g=new T.Group(),S={g};
  g.add(plane(6,2.8,listras(c1,c2,24),[0,1.4,-1.4]),plane(6,5,tabuas(['#6d4a35','#77523a','#64432f']),[0,0,1],[-Math.PI/2,0,0]),box(.05,2.8,5,c1,[-2,1.4,1]),box(.05,2.8,5,c1,[2,1.4,1]));
  g.add(cyl(1.2,1.2,.02,'#c98a2b',[0,.012,.3],[0,0,0],24),cyl(.85,.85,.03,'#e8d5a8',[0,.014,.3],[0,0,0],24));
  S.cones=[];S.som=new T.Group();for(const x of[-.95,.95]){for(const y of[.45,1.3]){const b=grp(box(.75,.82,.6,'#1f1c22',[x,y,-.95]));const c=grp(cyl(.27,.2,.05,'#4a4550',[0,0,0],[Math.PI/2,0,0],20),cyl(.1,.1,.07,'#c9c3cf',[0,0,.01],[Math.PI/2,0,0],14));c.position.set(x,y-.03,-.63);S.cones.push(c);S.som.add(b,c)}}g.add(S.som);
  S.poster=grp(box(.78,.98,.03,'#f3e7bd',[0,2.05,-1.38]),label('SOFRÊNCIA',.7,.2,'#c0392b','#fff',84,[0,2.38,-1.36]),label('AO VIVO',.7,.14,'#f3e7bd','#3a2a20',76,[0,1.68,-1.36]),mesh(new T.CircleGeometry(.17,4),'#c0392b',[0,1.98,-1.36]),mesh(new T.CircleGeometry(.12,16),'#c0392b',[-.085,2.065,-1.355]),mesh(new T.CircleGeometry(.12,16),'#c0392b',[.085,2.065,-1.355]));g.add(S.poster);
  return S}

export function bateria(){const g=new T.Group(),r=mat('#c5302b',{roughness:.45}),w='#f5efe2',m=mat('#e0b542',{metalness:.5,roughness:.35}),f=mat('#bdbdc4',{metalness:.5,roughness:.4});
  const t=(R,h,p,ro)=>{const d=grp(cyl(R,R,h,r,[0,0,0],[0,0,0],20),cyl(R*.97,R*.97,h+.015,w,[0,0,0],[0,0,0],20),cyl(R*1.03,R*1.03,.025,f,[0,h/2-.01,0],[0,0,0],20),cyl(R*1.03,R*1.03,.025,f,[0,-h/2+.01,0],[0,0,0],20));d.position.set(...p);d.rotation.set(...ro);g.add(d);return d};
  t(.36,.38,[0,.37,.25],[Math.PI/2,0,0]);t(.17,.2,[-.2,.86,.2],[.35,0,0]);t(.17,.2,[.2,.86,.2],[.35,0,0]);t(.21,.32,[.55,.5,-.1],[.1,0,0]);t(.19,.15,[-.5,.62,-.1],[.1,0,0]);
  g.add(cyl(.012,.012,.62,f,[-.5,.31,-.1]),cyl(.012,.012,1.25,f,[-.62,.62,.3]),cyl(.012,.012,1.25,f,[.66,.62,.3]));
  const c=[[-.62,1.27,.3],[.66,1.27,.3]].map(p=>{const k=cyl(.03,.27,.03,m,p,[.18,0,0],20);g.add(k);return k});
  g.add(cyl(.19,.19,.07,'#222',[0,.55,-.55],[0,0,0],16),cyl(.02,.02,.5,f,[0,.27,-.55]));
  const l=label('NOVA',.4,.16,w,'#c5302b',150,[0,.37,.452]);g.add(l);return{g,c}}

export function cozinha(){const g=new T.Group(),S={g};
  const pw=azulejo(['#e8efe6','#dfe9e0','#d5e3da'],'#b4c6bb',14,14);
  const back=(w,x)=>{const p=plane(w,2.8,pw,[x,1.4,-.4]);g.add(p)};back(2.4,-1.72);back(2.4,1.72);
  g.add(box(1.04,.75,.05,'#d5e3da',[0,2.43,-.42]));
  g.add(plane(6,5,xadrez('#e9e2d0','#49705f',14,12),[0,0,1.5],[-Math.PI/2,0,0]));
  g.add(box(1.5,.88,.6,'#c98a2b',[-1.32,.44,-.1]),box(1.54,.05,.64,'#f1ead9',[-1.32,.9,-.1]),box(1.5,.88,.6,'#c98a2b',[1.32,.44,-.1]),box(1.54,.05,.64,'#f1ead9',[1.32,.9,-.1]));
  for(const x of[-1.7,-.95,.95,1.7])g.add(box(.06,.18,.03,'#5b3a1c',[x,.6,.215]));
  g.add(cyl(.1,.08,.2,'#b5533c',[-1.1,1.03,-.1]),box(.5,.3,.34,'#3c3c44',[1.3,1.08,-.1]));
  // geladeira: por fora normal, por dentro cabe um coral
  const b='#f3ead2';g.add(box(.07,2.02,.62,b,[-.5,1.01,.02]),box(.07,2.02,.62,b,[.5,1.01,.02]),box(1.07,.07,.62,b,[0,2.03,.02]),box(1.07,.1,.62,b,[0,.05,.02]));
  const im=mat('#eaf6fb',{emissive:'#bfe6f7',emissiveIntensity:.35,side:T.DoubleSide});
  g.add(box(2.4,.05,2.9,im,[0,.08,-1.75]),box(2.4,.05,2.9,im,[0,2.5,-1.75]),box(.05,2.5,2.9,im,[-1.2,1.25,-1.75]),box(.05,2.5,2.9,im,[1.2,1.25,-1.75]),box(2.4,2.5,.05,im,[0,1.25,-3.2]));
  S.porta=new T.Group();S.porta.position.set(-.53,0,.35);S.porta.add(box(1.06,1.96,.09,b,[.53,1.05,0]),box(1.0,.02,.1,'#cfc3a2',[.53,1.5,.002]),box(.04,.42,.06,mat('#bdbdc4',{metalness:.5,roughness:.4}),[.97,1.18,.07]));
  for(const[x,y,c]of[[.3,1.72,'#c0392b'],[.45,1.3,'#2f7d6b'],[.62,1.68,'#e0b542']])S.porta.add(box(.09,.07,.02,c,[x,y,.055],[0,0,.15]));S.porta.add(box(.2,.26,.01,'#fff',[.3,1.58,.052]));
  g.add(S.porta);g.add(plane(6,4,listras('#c9a86a','#d2b276',20),[0,2,3.7],[0,Math.PI,0]),box(1,2.1,.06,'#7a5030',[-1.1,1.05,3.66]));return S}

export function rua(){const g=new T.Group(),S={g};
  S.ceuN=new T.MeshBasicMaterial({color:'#141b3a'});S.ceuD=new T.MeshBasicMaterial({color:'#9ed3ee'});
  S.ceu=new T.Mesh(new T.PlaneGeometry(60,40),S.ceuN);S.ceu.position.set(0,10,-9);g.add(S.ceu);
  g.add(box(60,.1,10,'#6b8f58',[0,-.08,-4]),box(60,.12,2.2,'#b9b2a3',[0,-.02,1.6]),box(60,.1,6,'#4a4a52',[0,-.08,5.6]));for(let i=-6;i<7;i++)g.add(box(1.4,.02,.14,'#e8e2cf',[i*2.6,-.02,5.6]));
  S.pred=new T.Group();g.add(S.pred);const c='#d58a5a',P=S.pred;P.add(box(6,8.6,3,c,[0,4.3,-1.2]),box(6.3,.3,3.3,'#f0e2c0',[0,8.7,-1.2]),box(6.05,.12,3.05,'#f0e2c0',[0,2.35,-1.2]));
  S.jan=[];for(let f=0;f<3;f++)for(let i=0;i<3;i++){const x=-1.95+i*1.95,y=3.35+f*2,m=mat('#20304f',{emissive:'#000',emissiveIntensity:1,name:'j'+f+i});P.add(box(1.14,1.24,.1,'#f0e2c0',[x,y,.3]),box(.98,1.08,.06,m,[x,y,.34]),box(.05,1.08,.08,'#f0e2c0',[x,y,.35]),box(1.3,.09,.25,'#f0e2c0',[x,y-.64,.4]));S.jan.push(m)}
  P.add(box(1.5,2,.12,'#5b3a22',[0,1,.3]),box(.05,1.9,.14,'#f0e2c0',[0,1,.31]),box(2.2,.14,.9,'#a5452f',[0,2.12,.6]),label('ED. BOM SOSSEGO',2.6,.36,'#2f6f8a','#fff',56,[0,2.62,.33]));
  for(const x of[-2.1,2.1])P.add(box(1,.9,.06,'#20304f',[x,1.2,.32]));
  for(const x of[-3.9,3.9]){g.add(cyl(.13,.17,1.6,'#6b4526',[x,.8,.4]));g.add(mesh(new T.IcosahedronGeometry(1,1),'#4f8a45',[x,2.3,.4]),mesh(new T.IcosahedronGeometry(.7,1),'#5f9d50',[x+.4,3,.3]))}
  S.lua=new T.Mesh(new T.CircleGeometry(.8,28),new T.MeshBasicMaterial({color:'#fdf3cf'}));S.lua.position.set(2.7,12,-8.5);g.add(S.lua);
  S.estrelas=new T.Group();for(let i=0;i<60;i++){const e=new T.Mesh(new T.PlaneGeometry(.06,.06),new T.MeshBasicMaterial({color:'#fff'}));e.position.set(rnd(i)*22-11,6+rnd(i+90)*12,-8.8);S.estrelas.add(e)}g.add(S.estrelas);
  S.nuvens=new T.Group();for(const[x,y]of[[-4,10.8],[3.6,12.2],[0,14]])for(let i=0;i<4;i++){const e=sph(.8-.1*(i%2),new T.MeshBasicMaterial({color:'#fff'}),[x+i*.75,y+(i%2)*.25,-8.3],[1.2,.7,.3]);e.castShadow=false;S.nuvens.add(e)}g.add(S.nuvens);
  // caminhão de mudança
  const t=new T.Group();S.cam=t;t.add(box(2.7,1.75,1.5,'#f3ead2',[-.35,1.55,0]),box(1,1.25,1.45,'#2f6f8a',[1.6,1.2,0]),box(.05,.55,1.2,'#bfe0ea',[2.09,1.42,0]),box(.5,.5,.03,'#bfe0ea',[1.72,1.45,.73]),box(3.9,.2,1.3,'#333',[.1,.55,0]),label('MUDANÇAS',2.3,.55,'#a5452f','#fff',72,[-.35,1.65,.76]));
  S.rodas=[[-1.2,.65],[1.45,.65],[-1.2,-.65],[1.45,-.65]].map(([x,z])=>{const w=grp(cyl(.36,.36,.24,'#1f1c22',[0,0,0],[Math.PI/2,0,0],14),cyl(.15,.15,.26,'#c9c3cf',[0,0,0],[Math.PI/2,0,0],6));w.position.set(x,.36,z);t.add(w);return w});t.position.set(0,0,4.6);g.add(t);
  return S}

export function celular(){const g=new T.Group();g.add(box(.36,.74,.04,'#23232b'));
  g.add(plane(.33,.7,tex(660,1400,(x,W,H)=>{x.fillStyle='#1c3d3a';x.fillRect(0,0,W,H);x.fillStyle='#e8d5a8';x.fillRect(W/2-150,230,300,300);x.fillStyle='#7d4e8c';x.fillRect(W/2-90,410,180,120);x.fillStyle='#e3b08e';x.beginPath();x.arc(W/2,360,68,0,7);x.fill();x.fillStyle='#dcd8d0';x.beginPath();x.arc(W/2,325,72,Math.PI,0);x.fill();x.beginPath();x.arc(W/2,255,30,0,7);x.fill();
    x.fillStyle='#fff';x.textAlign='center';x.font='800 76px Poppins';x.fillText('Coral das',W/2,680);x.fillText('Senhoras',W/2,768);x.font='600 48px Poppins';x.fillStyle='#bcd9d2';x.fillText('chamando...',W/2,860);
    x.fillStyle='#d6453a';x.beginPath();x.arc(W/2,1160,95,0,7);x.fill();x.fillStyle='#fff';x.fillRect(W/2-52,1142,104,34)}),[0,0,.022]));g.children[1].material=new T.MeshBasicMaterial({map:g.children[1].material.map});return g}
