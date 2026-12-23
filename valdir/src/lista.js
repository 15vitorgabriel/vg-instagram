// Objetos e elenco do episódio "A lista da Sônia"
import * as T from 'three';
import {mat,mesh,box,cyl,sph,grp,tex,plane,label,rnd,person,senhora} from './kit.js';
// mordida: some com tudo que estiver dentro das esferas (coordenadas do mundo); B é um vetor vivo, dá para animar
export const bola=(n)=>Array.from({length:n},()=>new T.Vector4(0,-99,0,.001));
export function morde(g,B,plano=false){const c=new Map();g.traverse(o=>{if(!o.isMesh)return;let m=c.get(o.material);if(!m){m=o.material.clone();m.side=T.DoubleSide;const n=B.length;
  m.onBeforeCompile=s=>{s.uniforms.uB={value:B};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vWp;uniform vec4 uB[${n}];`).replace('#include <clipping_planes_fragment>',`for(int i=0;i<${n};i++)if(distance(${plano?'vWp.xy':'vWp'},uB[i].${plano?'xy':'xyz'})<uB[i].w)discard;`)};
  m.customProgramCacheKey=()=>'morde'+n+plano;c.set(o.material,m)}o.material=m});return g}
const met=(c,r=.35)=>mat(c,{metalness:.35,roughness:r});

// ---- comidas ----
export function rabanada(){const g=grp(cyl(.27,.2,.03,'#f3eddd',[0,.015,0],[0,0,0],20));for(let i=0;i<6;i++){const a=i/6*Math.PI*2,r=i<5?.13:0;const s=grp(cyl(.085,.085,.045,'#c67a2e',[0,0,0],[0,0,0],12),cyl(.07,.07,.05,'#efc77a',[0,0,0],[0,0,0],12));for(let k=0;k<7;k++)s.add(box(.01,.006,.01,'#fff',[(rnd(i*9+k)-.5)*.1,.028,(rnd(i*7+k+30)-.5)*.1]));s.position.set(Math.cos(a)*r,.055+(i%2)*.02+(i===5?.04:0),Math.sin(a)*r);s.rotation.set((rnd(i)-.5)*.3,0,(rnd(i+5)-.5)*.3);g.add(s)}return g}
export function farofa(){const g=grp(cyl(.24,.15,.13,'#a5452f',[0,.065,0],[0,0,0],18),sph(.21,'#e2b23f',[0,.13,0],[1,.45,1]));for(let i=0;i<60;i++){const a=i*2.4,r=.2*Math.sqrt(rnd(i));g.add(box(.02,.016,.02,['#f0c95a','#d99a2c','#f6dd8a','#8f3a26'][i%9===0?3:i%3],[Math.cos(a)*r,.13+.09*Math.sqrt(1-(r/.215)**2),Math.sin(a)*r],[rnd(i)*3,rnd(i+9)*3,0]))}return g}
export function maionese(){const g=grp(cyl(.25,.15,.12,'#3e62a8',[0,.06,0],[0,0,0],18),sph(.22,'#fbf3cf',[0,.12,0],[1,.5,1]));for(let i=0;i<26;i++){const a=i*2.4,r=.19*Math.sqrt(rnd(i+3)),y=.12+.105*Math.sqrt(1-(r/.225)**2);g.add(i%3===0?sph(.018,'#6fae4a',[Math.cos(a)*r,y,Math.sin(a)*r]):box(.028,.028,.028,i%3===1?'#e0762c':'#f4e2a0',[Math.cos(a)*r,y,Math.sin(a)*r],[rnd(i)*3,rnd(i+4)*3,0]))}g.add(sph(.03,'#5d7f35',[0,.24,0]));return g}
export function panetone(){const g=grp(cyl(.2,.175,.2,'#7a3b22',[0,.1,0],[0,0,0],18));for(let i=0;i<18;i++){const a=i/18*Math.PI*2;g.add(box(.02,.2,.012,'#93502f',[Math.cos(a)*.19,.1,Math.sin(a)*.19],[0,-a+Math.PI/2,0]))}g.add(sph(.215,'#c98238',[0,.2,0],[1,.72,1],14,10));for(let i=0;i<16;i++){const a=i*2.4,r=.17*Math.sqrt(rnd(i+1));g.add(sph(.018,['#b0202c','#3c7d49','#4a2414'][i%3],[Math.cos(a)*r,.2+.152*Math.sqrt(1-(r/.215)**2),Math.sin(a)*r]))}return g}
export function pratao(k=1){const g=grp(cyl(.2,.14,.03,'#fbf8f0',[0,.015,0],[0,0,0],20));const it=[['#f6e6b8',.09,0,0],['#e2b23f',.085,.09,.05],['#b8692e',.08,-.09,.04],['#fbf3cf',.075,.02,-.08],['#c98238',.07,-.03,.09]];if(k)for(const[c,r,x,z]of it)g.add(sph(r,c,[x,.06,z],[1,.8,1]));if(k>1)for(let i=0;i<12;i++)g.add(sph(.065-.0025*i,['#c98238','#f6e6b8','#e2b23f','#b8692e'][i%4],[Math.cos(i*2.4)*.085*(1-i/13),.1+i*.026,Math.sin(i*2.4)*.085*(1-i/13)]));return g}
export const garfo=()=>{const g=grp(cyl(.007,.007,.16,'#d2d2da'),box(.034,.012,.008,'#d2d2da',[0,.085,0]));for(const x of[-.013,0,.013])g.add(box(.005,.05,.007,'#d2d2da',[x,.115,0]));return g};
export const faca=()=>grp(cyl(.008,.008,.1,'#3a2618'),box(.022,.14,.005,'#d2d2da',[0,.12,0]));
export const coxa=()=>grp(sph(.06,'#b8692e',[0,.06,0],[1,1.35,1]),cyl(.014,.016,.12,'#f7f2e6',[0,-.05,0]),sph(.022,'#f7f2e6',[0,-.11,0]));

// ---- papéis ----
const folha=(w,h,f,W,H)=>{const g=grp(plane(w,h,tex(W,H,f),[0,0,.002]),box(w,h,.003,'#f4efe0'));return g};
const LI=['Rabanada','Farofa','Maionese','Panetone','Repetir'];
export const lista=()=>folha(.3,.4,(x,W,H)=>{x.fillStyle='#fbf8ee';x.fillRect(0,0,W,H);x.fillStyle='#c5302b';x.textAlign='center';x.font='800 92px Poppins';x.fillText('NÃO PODE',W/2,120);x.fillRect(50,150,W-100,8);x.textAlign='left';x.fillStyle='#2a2018';x.font='800 70px Poppins';LI.forEach((l,i)=>x.fillText(`${i+1}. ${l}`,64,258+i*98))},600,800);
export const certificado=()=>folha(.62,.44,(x,W,H)=>{x.fillStyle='#fbf3da';x.fillRect(0,0,W,H);x.strokeStyle='#c9a227';x.lineWidth=22;x.strokeRect(28,28,W-56,H-56);x.lineWidth=5;x.strokeRect(54,54,W-108,H-108);x.textAlign='center';x.fillStyle='#8a5a1c';x.font='800 92px Poppins';x.fillText('CERTIFICADO',W/2,186);x.fillStyle='#2a2018';x.font='600 54px Poppins';x.fillText('Curso de Nutrição',W/2,292);x.fillText('Aluna: Sônia',W/2,366);x.fillStyle='#c5302b';x.font='800 84px Poppins';x.fillText('40 MINUTOS',W/2,492);x.fillStyle='#2a2018';x.font='600 44px Poppins';x.fillText('(com 15 de intervalo)',W/2,560)},1000,710);

// ---- toalha mordida ----
export function pontaMesa(B){const g=new T.Group();g.add(box(1.7,.06,.9,'#8a5a32',[0,.7,0]),box(.09,.7,.09,'#7a4d2a',[-.62,.35,.32]),box(.09,.7,.09,'#7a4d2a',[.62,.35,.32]));
  const t=grp(box(1.74,.02,.94,'#c5302b',[0,.742,0]),box(1.74,.5,.016,'#c5302b',[0,.5,.47]),box(1.74,.045,.02,'#fbf7ec',[0,.31,.472]),box(1.74,.02,.02,'#fbf7ec',[0,.38,.472]));for(let i=0;i<8;i++)t.add(grp(...[0,1,2].map(k=>box(.11,.022,.02,'#fbf7ec',[-.76+i*.217,.58,.472],[0,0,k*Math.PI/3]))));g.add(box(1.6,.5,.02,'#2a1a14',[0,.42,.3]));g.add(morde(t,B));return g}
// ---- pisca-pisca arrebentado ----
export function fioRoido(){const g=new T.Group(),S={g};const fio=p=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q))),40,.009,6),'#1f4a2c');
  const E=[[-1.2,.12,0],[-.75,-.02,0],[-.42,.03,0],[-.3,-.1,.02],[-.27,-.34,.03]],D=[[1.2,.1,0],[.8,-.03,0],[.5,.04,0],[.36,-.08,.02],[.33,-.26,.03]];g.add(fio(E),fio(D));
  const cu=[new T.CatmullRomCurve3(E.map(q=>new T.Vector3(...q))),new T.CatmullRomCurve3(D.map(q=>new T.Vector3(...q)))];S.b=[];cu.forEach((c,k)=>{for(let i=0;i<7;i++){const p=c.getPoint(.2+i*.115),m=new T.MeshBasicMaterial({color:'#fff'});const s=new T.Mesh(new T.SphereGeometry(.036,10,8),m);s.position.copy(p);s.position.y-=.035;g.add(s);S.b.push(m)}
    const e=c.getPoint(1);for(let i=0;i<4;i++)g.add(cyl(.0025,.0025,.05,'#d98a3a',[e.x+(i-1.5)*.007,e.y-.022,e.z],[0,0,(i-1.5)*.35]))});
  const CO=['#ff5a4d','#ffd24a','#5ad17a','#5ab4ff'];S.pisca=t=>S.b.forEach((m,i)=>m.color.set(CO[i%4]).multiplyScalar((Math.floor(t*4)+i)%2?1:.35));return S}
// ---- presépio ----
export function camelo(){const c='#c99a5b',g=new T.Group();g.add(sph(.075,c,[0,.15,0],[1.5,.85,.85]),sph(.05,c,[-.01,.215,0],[1,1.1,.8]),cyl(.022,.03,.13,c,[.12,.2,0],[0,0,-.55]),sph(.036,c,[.165,.265,0],[1.35,.9,.85]),sph(.02,'#b5864a',[.205,.255,0]),sph(.007,'#1c1410',[.175,.278,.027]),sph(.007,'#1c1410',[.175,.278,-.027]),cyl(.004,.006,.08,c,[-.118,.13,0],[0,0,-.3]));
  for(const x of[-.065,.065])for(const z of[-.035,.035])g.add(cyl(.013,.011,.13,c,[x,.062,z]),sph(.015,'#7a5a34',[x,.006,z],[1.2,.6,1]));g.add(box(.09,.012,.13,'#b0202c',[-.01,.262,0],[0,0,0]));return g}
export function presepio(){const g=new T.Group(),S={g};const m='#8a5a32',h='#6b4526';
  g.add(plane(7,3.4,tex(64,64,x=>{x.fillStyle='#23756c';x.fillRect(0,0,64,64)}),[0,1.4,-.75]),box(2.4,.06,.95,'#7a4d2a',[0,.8,-.1]),box(2.4,.7,.05,'#6b4526',[0,.44,.3]),box(1.9,.012,.8,'#dcb45a',[0,.836,-.08]));
  for(const x of[-.5,.06])g.add(cyl(.02,.02,.52,h,[x,1.09,-.3]),cyl(.02,.02,.44,h,[x,1.05,.08]));g.add(box(.36,.02,.52,m,[-.38,1.4,-.12],[0,0,.55]),box(.36,.02,.52,m,[-.06,1.4,-.12],[0,0,-.55]),box(.56,.5,.02,h,[-.22,1.08,-.33]));
  const st=mesh(new T.OctahedronGeometry(.05),mat('#f2c230',{emissive:'#b07a00',emissiveIntensity:.5}),[-.22,1.56,.05],[0,0,0],[.8,1.3,.4]);g.add(st);
  const fig=(x,z,c,v,sk)=>grp(mesh(new T.ConeGeometry(.062,.2,9),c,[x,.94,z]),sph(.036,sk,[x,1.055,z]),sph(.041,v,[x,1.065,z-.012],[1,1,.95]));g.add(fig(-.37,-.12,'#3f6fb5','#dfe8f7','#d9a27c'),fig(-.07,-.12,'#7a5a3a','#5a3a22','#c98a62'));
  g.add(box(.13,.045,.08,m,[-.22,.875,.0]),sph(.04,'#e8c768',[-.22,.905,0],[1.4,.6,.9]),sph(.03,'#fff',[-.215,.92,0],[1.5,.7,.9]));
  for(let i=0;i<60;i++)g.add(box(.045,.004,.005,['#e8c768','#c99a3c'][i%2],[(rnd(i)-.5)*1.7,.846,(rnd(i+70)-.5)*.7-.08],[0,rnd(i+20)*3,0]));
  S.c1=camelo();S.c1.position.set(.3,.842,.02);S.c1.rotation.y=Math.PI-.25;S.c1.scale.setScalar(.95);g.add(S.c1);
  S.pegadas=grp(...[[-.065,-.035],[.065,-.035],[-.065,.035],[.065,.035]].map(([x,z])=>cyl(.021,.021,.006,'#6b4712',[x,0,z],[0,0,0],14)),...[0,1,2,3,4,5,6].map(i=>sph(.007,'#c99a5b',[(rnd(i)-.5)*.2,.003,(rnd(i+5)-.5)*.16])));S.pegadas.position.set(.7,.846,.05);S.pegadas.rotation.y=-.2;g.add(S.pegadas);return S}
// ---- carrinho antigo mordido ----
export function carro(B){const g=new T.Group(),S={g},c=met('#5aa7c9'),e='#d9dde2',v=mat('#22343f',{roughness:.2});
  const b=new T.Group();b.add(sph(.5,c,[0,.4,0],[1.75,.5,.72],22,14),sph(.42,c,[-.04,.66,0],[1.2,.88,.78],22,14),box(1.35,.16,.62,c,[0,.3,0]));
  b.add(sph(.36,v,[-.04,.7,0],[1.24,.78,.95],22,14));for(const s of[-1,1])b.add(box(.035,.36,.02,c,[.0,.76,s*.33],[s*-.32,0,0]));
  for(const x of[-.55,.55])for(const s of[-1,1])b.add(sph(.22,met('#4c93b3'),[x,.33,s*.26],[1.15,.95,.62],16,10));
  b.add(sph(.075,mat('#fff6cf',{emissive:'#ffe9a0',emissiveIntensity:.5}),[.77,.43,.22]),sph(.075,mat('#fff6cf',{emissive:'#ffe9a0',emissiveIntensity:.5}),[.77,.43,-.22]),box(.05,.05,.72,e,[.93,.24,0]),box(.05,.05,.72,e,[-.93,.24,0]),box(.6,.03,.02,e,[0,.42,.365]),box(.08,.02,.02,e,[-.02,.5,.36]));
  g.add(morde(b,B,true),box(.34,.13,.5,'#8a5a32',[-.12,.065,0]));for(const[x,s]of[[.55,1],[.55,-1],[-.55,1]]){const r=grp(cyl(.17,.17,.12,'#24242a',[0,0,0],[Math.PI/2,0,0],20),cyl(.09,.09,.13,e,[0,0,0],[Math.PI/2,0,0],16));r.position.set(x,.17,s*.3);if(x<0&&s>0){r.position.set(-.72,.065,.5);r.rotation.x=Math.PI/2;S.solta=r}g.add(r)}
  return S}
export function garagem(){const g=new T.Group();g.add(plane(8,4,tex(1024,512,(x,W,H)=>{x.fillStyle='#d8b48a';x.fillRect(0,0,W,H);x.fillStyle='#c9a276';for(let j=0;j<12;j++)for(let i=0;i<18;i++)x.fillRect(i*60+(j%2)*30+3,j*43+3,54,37)}),[0,2,-1.1]),plane(8,6,tex(16,16,x=>{x.fillStyle='#8f8a86';x.fillRect(0,0,16,16)}),[0,0,1],[-Math.PI/2,0,0]));
  for(let i=0;i<7;i++)g.add(box(2.6,.24,.05,i%2?'#eae4d4':'#ddd5c0',[.1,.13+i*.25,-1.05]));g.add(box(2.8,.1,.08,'#8a5a32',[.1,1.85,-1.04]));return g}
// ---- balança ----
export function balanca(B){const g=grp(box(.44,.06,.4,'#f2f4f6',[0,.03,0]),box(.4,.012,.36,'#6fc2c9',[0,.066,0]),cyl(.1,.1,.014,'#fbf8f0',[0,.074,-.08],[0,0,0],22),mesh(new T.TorusGeometry(.1,.01,6,22),'#8a8f96',[0,.08,-.08],[Math.PI/2,0,0]));
  const d=plane(.18,.18,tex(256,256,(x,W)=>{x.fillStyle='#fbf8f0';x.beginPath();x.arc(128,128,126,0,7);x.fill();x.strokeStyle='#2a2018';x.lineWidth=7;for(let i=0;i<13;i++){const a=Math.PI*(.8+i/12*1.4);x.beginPath();x.moveTo(128+Math.cos(a)*112,128+Math.sin(a)*112);x.lineTo(128+Math.cos(a)*90,128+Math.sin(a)*90);x.stroke()}x.fillStyle='#2a2018';x.font='800 62px Poppins';x.textAlign='center';x.fillText('KG',128,205);x.strokeStyle='#c5302b';x.lineWidth=12;x.beginPath();x.moveTo(128,128);x.lineTo(205,78);x.stroke()}),[0,.083,-.08],[-Math.PI/2,0,0],{transparent:true});g.add(d);for(const s of[-1,1])for(let i=0;i<4;i++)g.add(box(.1,.004,.012,'#4a9aa2',[s*.1,.074,.05+i*.03]));
  return B?morde(g,B):g}

// ---- elenco ----
export const sonia=()=>person({h:1.0,skin:'#e3b08e',shirt:'#d8578f',pants:'#3a3550',shoe:'#f2f2f2',sleeve:'long',wide:.92,leg:.82,headW:.96,brow:'#6b3a1c',extra(P){const H=P.head,c='#a5542a';H.add(sph(.203,c,[0,.285,-.05],[1,.94,1]),sph(.085,c,[0,.4,-.22]),mesh(new T.ConeGeometry(.085,.34,8),c,[0,.24,-.3],[Math.PI-.35,0,0]),sph(.09,c,[-.07,.39,.1],[1.5,.55,.7]));
  H.add(mesh(new T.CylinderGeometry(.199,.2,.05,18),'#c6e04a',[0,.335,-.02],[-.12,0,0],[1.0,1,1.02]));for(const s of[-1,1])H.add(mesh(new T.TorusGeometry(.03,.006,6,14),met('#f2c230'),[s*.185,.1,.0],[0,Math.PI/2,0]));
  P.torso.add(box(.36,.03,.02,'#fff',[0,.33,.142],[-.06,0,0]),mesh(new T.TorusGeometry(.085,.007,6,16),met('#f2c230'),[0,.53,.07],[1.2,0,0]));P.lista=lista();P.torso.add(P.lista);P.cert=certificado();P.torso.add(P.cert)}});
export const vo=()=>{const p=senhora(2);p.book.visible=false;const H=p.head;p.luzes=new T.Group();p.bulbos=[];const CO=['#ff5a4d','#ffd24a','#5ad17a','#5ab4ff','#ff9ad0'];for(let i=0;i<5;i++){const m=new T.MeshBasicMaterial({color:CO[i]});const s=new T.Mesh(new T.SphereGeometry(.017,10,8),m);s.position.set((i-2)*.027,.062+(i%2?.018:-.008),.196);p.luzes.add(s);p.bulbos.push([m,CO[i]])}
  const fio=mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[.05,.05,.19],[.09,.0,.23],[.1,-.12,.22],[.13,-.24,.2]].map(q=>new T.Vector3(...q))),20,.006,6),'#1f4a2c');p.luzes.add(fio);const pl=grp(box(.035,.04,.02,'#1f4a2c'),cyl(.003,.003,.03,'#d2d2da',[-.008,-.03,0]),cyl(.003,.003,.03,'#d2d2da',[.008,-.03,0]));pl.position.set(.133,-.26,.2);p.luzes.add(pl);H.add(p.luzes);return p};
export const cunhado=()=>person({h:1.1,skin:'#c98a62',shirt:'#3f6fa5',pants:'#2b2b33',belly:1.2,wide:1.22,leg:.84,headW:1.14,headH:1.02,brow:'#2a1a12',noseS:1.2,sleeve:'none',extra(P){const H=P.head,c='#2a1a12';H.add(sph(.215,c,[0,.3,-.05],[1.06,.86,1]),sph(.12,c,[0,.12,-.18],[1.3,1.6,.7]));H.add(mesh(new T.SphereGeometry(.186,16,10,0,Math.PI*2,Math.PI*.6,Math.PI*.4),'#7d5a44',[0,.205,.012],[0,0,0],[1.07,1.13,.98]));
  for(const s of[-1,1])P.torso.add(box(.06,.5,.03,'#2c4f7a',[s*.13,.3,.17],[-.04,0,0]));P.torso.add(box(.26,.22,.03,'#2c4f7a',[0,.3,.2],[-.04,0,0]));
  const gx=mat('#17130f',{roughness:.25});P.graxa=grp(sph(0.034,gx,[-0.075,0.06,0.1319],[1.5,0.7,.3]),sph(0.03,gx,[0.085,0.065,0.1307],[1.2,0.9,.3]),sph(0.026,gx,[0.015,0.02,0.1128],[1.6,0.7,.3]),sph(0.016,gx,[-0.12,0.105,0.1333],[1,1,.3]),sph(0.013,gx,[0.12,0.12,0.1403],[1,1,.3]),sph(0.014,gx,[-0.02,0.105,0.1713],[1.3,0.8,.3]));H.add(P.graxa);
  P.guard=grp(mesh(new T.ConeGeometry(.17,.3,3),'#fbf8f0',[0,.4,.17],[Math.PI-.1,0,0],[1,1,.12]),mesh(new T.TorusGeometry(.105,.016,6,16),'#fbf8f0',[0,.55,.03],[Math.PI/2,0,0]));P.torso.add(P.guard);P.smK=1.1}});
export const volante=()=>{const g=grp(mesh(new T.TorusGeometry(.12,.013,8,24),'#23232b'),cyl(.03,.03,.02,'#8a8f96',[0,0,0],[Math.PI/2,0,0],14));for(let i=0;i<3;i++)g.add(box(.016,.11,.01,'#8a8f96',[Math.sin(i*2.094)*.06,Math.cos(i*2.094)*.06,0],[0,0,-i*2.094]));return g};
