// Cenários, objetos e elenco do Natal
import * as T from 'three';
import {mat,mesh,box,cyl,sph,grp,tex,plane,label,rnd,person,senhora} from './kit.js';
const tab=c=>tex(1024,1024,(x,W,H)=>{for(let i=0;i<12;i++){x.fillStyle=c[i%c.length];x.fillRect(0,i*H/12,W,H/12+1);x.fillStyle='rgba(0,0,0,.16)';x.fillRect(0,i*H/12,W,3);x.fillRect((rnd(i)*.8+.1)*W,i*H/12,3,H/12)}});
const papel=(a,b)=>tex(1024,512,(x,W,H)=>{x.fillStyle=a;x.fillRect(0,0,W,H);x.fillStyle=b;for(let i=0;i<16;i++)for(let j=0;j<8;j++){const X=(i+(j%2)*.5)*W/16,Y=(j+.5)*H/8;x.beginPath();x.moveTo(X,Y-13);x.lineTo(X+9,Y);x.lineTo(X,Y+13);x.lineTo(X-9,Y);x.fill()}});
const LUZ=['#ff5a4d','#ffd24a','#5ad17a','#5ab4ff'];
export function pisca(n,f){const g=new T.Group(),b=[];for(let i=0;i<n;i++){const m=new T.MeshBasicMaterial({color:LUZ[i%4]});const s=new T.Mesh(new T.SphereGeometry(.035,8,6),m);s.position.set(...f(i/(n-1)));g.add(s);b.push([m,i])}
  g.pisca=t=>b.forEach(([m,i])=>m.color.set(LUZ[i%4]).multiplyScalar((Math.floor(t*2.2)+i)%2?1:.45));return g}
export function arvore(){const g=new T.Group();g.add(cyl(.09,.11,.3,'#6b4526',[0,.15,0]),cyl(.2,.15,.24,'#b5533c',[0,.12,0]));
  for(const[y,r,h]of[[.72,.62,.8],[1.15,.5,.7],[1.55,.36,.6]])g.add(mesh(new T.ConeGeometry(r,h,11),y>1.3?'#4b9155':'#3c7d49',[0,y,0]));
  for(let i=0;i<20;i++){const k=i/19,y=.45+k*1.2,r=.6*(1-k)+.09,a=i*2.4;g.add(sph(.045,mat(['#d6453a','#e0b542','#f3ead2'][i%3],{metalness:.2,roughness:.4}),[Math.cos(a)*r*.93,y,Math.sin(a)*r*.93]))}
  g.luz=pisca(26,k=>{const y=.42+k*1.35,r=.64*(1-k)+.1,a=k*26;return[Math.cos(a)*r,y,Math.sin(a)*r]});g.add(g.luz);
  const e=grp(mesh(new T.OctahedronGeometry(.13),mat('#f2c230',{emissive:'#b07a00',emissiveIntensity:.4}),[0,1.96,0],[0,0,0],[.8,1.2,.4]));g.add(e);
  for(const[x,z,c,f,s]of[[.5,.35,'#c5302b','#f3ead2',.26],[-.4,.5,'#2f6f8a','#e0b542',.2],[.1,.62,'#e0b542','#c5302b',.16]])g.add(box(s,s*.8,s,c,[x,s*.4,z]),box(s*1.02,s*.82,s*.16,f,[x,s*.4,z]),box(s*.16,s*.82,s*1.02,f,[x,s*.4,z]));return g}
export function pave(){const g=new T.Group();const L=[['#6b3f22',.028],['#f6e6b8',.03],['#8a5630',.022],['#f6e6b8',.03],['#5a3018',.012]];let y=.012;
  for(const[c,h]of L){g.add(box(.4,h,.26,c,[0,y+h/2,0]));y+=h}
  for(let i=0;i<26;i++)g.add(box(.035,.008,.012,i%3?'#3a1d0e':'#7a4a2a',[(rnd(i)-.5)*.35,y+.004,(rnd(i+40)-.5)*.21],[0,rnd(i+9)*3,.2]));
  for(const x of[-.13,0,.13])g.add(sph(.028,mat('#d6212a',{roughness:.3}),[x,y+.025,0]));
  const v=new T.MeshStandardMaterial({color:'#dff2f7',transparent:true,opacity:.28,roughness:.1});const b=(w,h,d,p)=>{const m=mesh(new T.BoxGeometry(w,h,d),v,p);m.castShadow=false;g.add(m)};
  b(.45,.15,.012,[0,.075,.145]);b(.45,.15,.012,[0,.075,-.145]);b(.012,.15,.29,[.225,.075,0]);b(.012,.15,.29,[-.225,.075,0]);g.add(box(.45,.008,.3,'#e8f4f7',[0,.004,0]));return g}
export function prato(){const g=grp(cyl(.085,.05,.018,'#fbf8f0',[0,0,0],[0,0,0],16));g.bolo=grp(box(.07,.02,.05,'#6b3f22',[0,.02,0]),box(.07,.02,.05,'#f6e6b8',[0,.04,0]),box(.07,.012,.05,'#5a3018',[0,.055,0]));g.add(g.bolo);return g}
export const colher=()=>grp(cyl(.006,.006,.13,'#c9c9d2'),sph(.018,'#c9c9d2',[0,.075,0],[1,1.4,.4]));

export function jantar(){const g=new T.Group(),S={g};const p='#1f6b63';
  g.add(plane(7,3,papel('#23756c','#2c847a'),[0,1.5,-1.75]),plane(7,6,tab(['#9a6a42','#a57349','#8f613b']),[0,0,1],[-Math.PI/2,0,0]),box(7,.8,.05,'#f1ead9',[0,.4,-1.72]),box(7,.06,.08,'#e2d6b8',[0,.82,-1.71]));
  for(let i=-6;i<7;i++)g.add(box(.03,.7,.02,'#ddd2b6',[i*.5,.4,-1.685]));
  // janela com noite
  g.add(box(1.15,1.05,.05,'#f1ead9',[-.95,1.62,-1.72]),plane(1,.9,tex(400,360,(x,W,H)=>{x.fillStyle='#17204a';x.fillRect(0,0,W,H);x.fillStyle='#fdf3cf';x.beginPath();x.arc(310,80,30,0,7);x.fill();for(let i=0;i<30;i++)x.fillRect(rnd(i)*W,rnd(i+50)*H*.6,4,4);x.fillStyle='#0d1430';for(let i=0;i<7;i++)x.fillRect(i*60,H-70-rnd(i)*80,52,200)}),[-.95,1.62,-1.69]),box(.04,.92,.03,'#f1ead9',[-.95,1.62,-1.68]),box(1.02,.04,.03,'#f1ead9',[-.95,1.62,-1.68]));
  // guirlanda
  const gu=new T.Group();for(let i=0;i<18;i++){const a=i/18*Math.PI*2;gu.add(sph(.07,i%2?'#3c7d49':'#4b9155',[Math.cos(a)*.24,Math.sin(a)*.24,0]));if(i%3===0)gu.add(sph(.03,'#d6212a',[Math.cos(a)*.24,Math.sin(a)*.24,.06]))}gu.add(box(.2,.09,.05,'#d6212a',[0,-.25,.06]));gu.position.set(.35,1.72,-1.66);g.add(gu);
  S.varal=pisca(34,k=>[-3+k*6,2.42-.16*Math.abs(Math.sin(k*Math.PI*4)),-1.62]);g.add(S.varal);
  S.arv=arvore();S.arv.position.set(1.75,0,-1.05);S.arv.scale.setScalar(1.05);g.add(S.arv);
  // mesa
  const m=new T.Group();S.mesa=m;m.add(box(2.7,.7,.92,'#f3eddd',[0,.36,0]),box(2.76,.04,.98,'#fbf7ec',[0,.72,0]),box(2.77,.045,.34,'#c5302b',[0,.722,0]),box(.42,.012,.985,'#c5302b',[0,.735,0]));for(let i=0;i<14;i++)m.add(box(.02,.66,.015,'#dcd3bd',[-1.3+i*.2,.36,.462]));
  // peru, arroz com passas, copos
  const pe=grp(cyl(.24,.2,.03,'#e8e2cf',[0,0,0],[0,0,0],18),sph(.15,'#b8692e',[0,.12,0],[1.25,.85,1]),sph(.06,'#c67a3a',[-.13,.12,.1],[1.6,1,1]),sph(.06,'#c67a3a',[.13,.12,.1],[1.6,1,1]),cyl(.018,.018,.09,'#f7f2e6',[.22,.14,.13],[0,0,1.2]),cyl(.018,.018,.09,'#f7f2e6',[-.22,.14,.13],[0,0,-1.2]));for(let i=0;i<8;i++)pe.add(sph(.035,i%2?'#5b9a4a':'#d6212a',[Math.cos(i*.8)*.2,.03,Math.sin(i*.8)*.17]));pe.position.set(-.72,.755,-.02);m.add(pe);
  const ar=grp(cyl(.15,.1,.07,'#3e62a8',[0,.03,0],[0,0,0],16),sph(.13,'#fbf6e8',[0,.065,0],[1,.45,1]));for(let i=0;i<14;i++)ar.add(sph(.012,'#3a1d2a',[Math.cos(i*2.4)*.09*rnd(i),.12-.03*rnd(i),Math.sin(i*2.4)*.09]));ar.position.set(.85,.755,.05);m.add(ar);
  const cp=mat('#e6f3f7',{transparent:true,opacity:.5});for(const x of[-1.1,-.35,.4,1.15])m.add(cyl(.035,.028,.11,cp,[x,.81,.3],[0,0,0],12),cyl(.032,.027,.06,'#e0852f',[x,.79,.3],[0,0,0],12));
  g.add(m,box(.05,3,6,'#23756c',[-2.9,1.5,1]),box(.05,3,6,'#23756c',[2.9,1.5,1]));return S}

export function vitrine(){const g=new T.Group(),S={g};
  g.add(cyl(.36,.36,.06,'#e9e4d6',[0,.03,0],[0,0,0],20),box(.6,.82,.42,'#f7f3e8',[0,.47,0]),box(.66,.05,.48,'#fff',[0,.9,0]));
  g.add(plane(.46,.27,tex(690,405,(x,W,H)=>{x.fillStyle='#d9b45a';x.fillRect(0,0,W,H);x.fillStyle='#2a2018';x.textAlign='center';x.font='800 96px Poppins';x.fillText('PAVÊ, 2026',W/2,135);x.font='600 50px Poppins';x.fillText('Biscoito sobre creme',W/2,230);x.fillText('Autora: tia Neide',W/2,310)}),[0,.63,.213]));
  const v=new T.MeshStandardMaterial({color:'#cfeaf5',transparent:true,opacity:.17,roughness:.05,depthWrite:false});const q=new T.Group();S.vidro=q;const b=(w,h,d,p)=>{const m=mesh(new T.BoxGeometry(w,h,d),v,p);m.castShadow=m.receiveShadow=false;q.add(m)};
  b(.58,.38,.008,[0,.19,.2]);b(.58,.38,.008,[0,.19,-.2]);b(.008,.38,.4,[.29,.19,0]);b(.008,.38,.4,[-.29,.19,0]);b(.58,.008,.4,[0,.38,0]);
  const e='#e0b542';for(const x of[-.29,.29])for(const z of[-.2,.2])q.add(box(.014,.38,.014,e,[x,.19,z]));for(const y of[.004,.38])for(const z of[-.2,.2])q.add(box(.59,.014,.014,e,[0,y,z]));for(const y of[.004,.38])for(const x of[-.29,.29])q.add(box(.014,.014,.41,e,[x,y,0]));
  S.cad=grp(box(.06,.05,.03,'#e0b542'),mesh(new T.TorusGeometry(.02,.006,6,12),'#9a9aa2',[0,.03,0]));S.cad.position.set(0,.03,.222);q.add(S.cad);q.position.y=.925;g.add(q);
  S.alarme=mat('#d6212a',{emissive:'#ff2020',emissiveIntensity:0});g.add(sph(.03,S.alarme,[.24,.94,.18]));
  // cordinha
  const c=new T.Group();S.corda=c;const P=[[-.85,.75],[.85,.75],[-.85,-.35],[.85,-.35]];for(const[x,z]of P)c.add(cyl(.09,.11,.03,e,[x,.015,z],[0,0,0],14),cyl(.018,.018,.75,e,[x,.38,z]),sph(.04,e,[x,.78,z]));
  const co=(a,b)=>{const A=new T.Vector3(a[0],.72,a[1]),B=new T.Vector3(b[0],.72,b[1]),M=A.clone().lerp(B,.5);M.y=.36;c.add(mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(A,M,B),16,.022,7),'#b0202c'))};co(P[0],P[1]);co(P[0],P[2]);co(P[1],P[3]);g.add(c);
  S.placa=grp(cyl(.014,.014,.95,'#8a8a92',[0,.47,0]),cyl(.12,.13,.025,'#8a8a92',[0,.012,0],[0,0,0],14),box(.52,.34,.03,'#fbf8f0',[0,1.05,0]),label('NÃO TOQUE',.46,.12,'#c5302b','#fff',86,[0,1.11,.02]),label('NA OBRA',.46,.12,'#fbf8f0','#2a2018',92,[0,.98,.02]));g.add(S.placa);return S}

export function banheiro(){const g=new T.Group(),S={g};
  const az=tex(1024,1024,(x,W,H)=>{x.fillStyle='#8fb9c4';x.fillRect(0,0,W,H);for(let i=0;i<12;i++)for(let j=0;j<12;j++){x.fillStyle=['#cfe6ec','#c3dee6','#d8ecf0'][Math.floor(rnd(i*13+j*5)*3)];x.fillRect(i*W/12+4,j*H/12+4,W/12-8,H/12-8)}});
  g.add(plane(4,2.9,az,[0,1.45,-.6]),box(.05,2.9,4,'#c3dee6',[-1.1,1.45,1.2]),box(.05,2.9,4,'#c3dee6',[1.1,1.45,1.2]),box(4,.05,4,'#7aa3ad',[0,-.02,1.2]));
  g.add(cyl(.02,.02,.5,'#b9bcc4',[0,2.2,-.36],[Math.PI/2.4,0,0]),cyl(.05,.13,.09,'#d5d8de',[0,2.12,-.12],[.15,0,0],16));
  g.add(cyl(.014,.014,2.2,'#d5d8de',[0,1.17,.42],[0,0,Math.PI/2]));
  const co=new T.Group();for(let i=0;i<20;i++)co.add(cyl(.062,.062,1.14,i%2?'#e0a92a':'#f2c95a',[-1.05+i*.11,.58,.42+(i%2?.02:-.02)],[0,0,0],8));S.cortina=co;g.add(co);
  const am=new T.MeshBasicMaterial({color:'#4fb4ea',transparent:true,opacity:.8});S.gotas=[];for(let i=0;i<70;i++){const d=new T.Mesh(new T.CylinderGeometry(.005,.005,.12,5),am);g.add(d);S.gotas.push(d)}
  S.agua=(t,k=1)=>S.gotas.forEach((d,i)=>{const u=(t*2.1+rnd(i))%1;d.visible=rnd(i+300)<k;d.position.set((rnd(i+7)-.5)*(.2+u*.3),2.08-u*1.6,-.1+(rnd(i+31)-.5)*(.2+u*.25))});
  S.pingo=sph(.018,new T.MeshBasicMaterial({color:'#3fa8e4'}),[0,2,-.1],[1,1.5,1]);g.add(S.pingo);return S}
export function registro(){const g=new T.Group();g.add(plane(3,3,tex(512,512,(x,W,H)=>{x.fillStyle='#b8a07a';x.fillRect(0,0,W,H);x.strokeStyle='#a48c67';x.lineWidth=5;for(let j=0;j<9;j++){x.beginPath();x.moveTo(0,j*57);x.lineTo(W,j*57);x.stroke();for(let i=0;i<5;i++){x.beginPath();x.moveTo(i*110+(j%2)*55,j*57);x.lineTo(i*110+(j%2)*55,j*57+57);x.stroke()}}}),[0,1.2,-.2]));
  g.add(cyl(.045,.045,3,'#8f979f',[0,1.2,-.09],[0,0,0],14),cyl(.07,.07,.12,'#a8b0b8',[0,1.2,-.09],[0,0,0],14),cyl(.022,.022,.16,'#c9a227',[0,1.2,-.02],[Math.PI/2,0,0]));
  const r=new T.Group();r.add(mesh(new T.TorusGeometry(.11,.02,9,24),'#d6212a'));for(let i=0;i<4;i++)r.add(box(.2,.022,.018,'#d6212a',[0,0,0],[0,0,i*Math.PI/4]));r.add(sph(.03,'#e0b542'));r.position.set(0,1.2,.07);g.add(r);g.add(label('ÁGUA',.3,.1,'#2f6f8a','#fff',118,[0,1.47,-.03]));return{g,r}}
export function fogos(){const g=new T.Group(),F=[];const CO=['#ffd24a','#ff6a5a','#7fe3c0','#8ab8ff','#ff9ad0'];for(let k=0;k<6;k++){const f=new T.Group(),m=new T.MeshBasicMaterial({color:CO[k%5],transparent:true});for(let i=0;i<34;i++){const s=new T.Mesh(new T.SphereGeometry(.07,6,5),m);const a=i*2.399,y=1-i/33*2,r=Math.sqrt(1-y*y);s.userData.d=[Math.cos(a)*r,y,Math.sin(a)*r];f.add(s)}f.position.set([-2.6,2.3,.2,-1.2,3,1.2][k],[11.2,12.4,13.6,14.6,10.6,11.6][k],-6);g.add(f);F.push([f,m,k*.31])}
  g.anima=t=>F.forEach(([f,m,o])=>{const u=((t-o)/1.35);const v=u<0?0:u%1;f.visible=u>=0;const r=2.1*(1-Math.pow(1-v,3));f.children.forEach(s=>{const d=s.userData.d;s.position.set(d[0]*r,d[1]*r-v*v*.9,d[2]*r)});m.opacity=1-v*v});return g}

// ---- elenco ----
const chifre=H=>{const g=new T.Group();g.add(mesh(new T.TorusGeometry(.2,.012,6,18,Math.PI),'#c5302b',[0,.24,-.02]));for(const s of[-1,1]){g.add(cyl(.016,.022,.24,'#8a5a32',[s*.12,.52,-.02],[0,0,-s*.35]),cyl(.012,.014,.12,'#8a5a32',[s*.2,.55,-.02],[0,0,-s*1.1]),cyl(.01,.013,.1,'#8a5a32',[s*.11,.6,-.02],[0,0,s*.5]))}g.scale.setScalar(1.05);H.add(g);return g};
const TIO={h:1.03,skin:'#e8a988',belly:1.5,wide:1.24,leg:.8,headW:1.12,brow:'#4a3a30',noseS:1.35,nose:'#e2705a',hair:'#4a3a30'};
const rostoTio=P=>{const H=P.head,c='#4a3a30';for(const s of[-1,1])H.add(sph(.07,c,[s*.17,.23,-.05],[.7,1.3,1.3]));H.add(sph(.15,c,[0,.18,-.1],[1.2,.9,.8]));
  P.calvo=grp(...[-.09,-.045,0,.045,.09].map((z,i)=>mesh(new T.TorusGeometry(.185,.007,5,14,Math.PI*.9),c,[0,.235,z+.02],[0,0,.16],[1.02,1.05,1])));H.add(P.calvo);
  P.jovem=grp(sph(.205,'#2a1a12',[0,.29,-.04],[1.12,.92,1.05]),sph(.12,'#2a1a12',[0,.08,-.17],[1.3,1.5,.7]),sph(.07,'#2a1a12',[0,.41,.1],[1.7,.7,.9]));P.jovem.visible=false;H.add(P.jovem);
  H.add(mesh(new T.SphereGeometry(.06,10,7),c,[0,-.012,.12],[0,0,0],[1.1,.8,.8]));P.smK=1.15};
export const tio=()=>person({...TIO,shirt:'#d9473c',pants:'#d8c7a0',shoe:'#5b3a22',belt:'#3a2618',extra(P){rostoTio(P);P.chif=chifre(P.head);
  for(const y of[.12,.24,.36,.46])P.torso.add(mesh(new T.CylinderGeometry(.262-(y>.3?(y-.3)*.1:0),.262-(y>.3?(y-.3)*.1:0),.03,14),'#f3ead2',[0,y,y<.3?.035:.0],[0,0,0],[y<.3?1.03:.98,1,y<.3?1.02:.76]))}});
export const tioRoupao=()=>person({...TIO,shirt:'#7fa8d9',pants:'#7fa8d9',skirt:'#7fa8d9',sleeve:'long',shoe:'#d6453a',belt:'#f3ead2',extra(P){rostoTio(P);for(const s of[-1,1])P.torso.add(box(.05,.34,.03,'#f3ead2',[s*.06,.42,.165],[-.1,0,s*-.3]));const to=box(.4,.05,.2,'#f7dc74',[0,.57,-.02]);P.torso.add(to)}});
export const tioBanho=()=>person({...TIO,shirt:'#e8a988',pants:'#7a5a86',sleeve:'none',extra(P){rostoTio(P);const e=mat('#ffffff',{roughness:.6});P.espuma=new T.Group();for(let i=0;i<34;i++){const a=i*2.4,y=1-i/33*.95,r=Math.sqrt(Math.max(0,1-y*y));if(Math.sin(a)>-.1&&y<.45)continue;P.espuma.add(sph(.05+.03*rnd(i),e,[Math.cos(a)*r*.2,.27+y*.19,Math.sin(a)*r*.18-.03]))}P.head.add(P.espuma);
  for(let i=0;i<12;i++)P.torso.add(sph(.05+.035*rnd(i+3),e,[(rnd(i)-.5)*.46,.53+rnd(i+9)*.05,.05+.09*rnd(i+5)]))}});
export const neide=()=>{const p=senhora(1);p.book.visible=false;p.torso.add(box(.26,.3,.02,'#f3ead2',[0,.28,.2],[-.06,0,0]),box(.12,.1,.02,'#c5302b',[0,.22,.217],[-.06,0,0]));p.hips.add(box(.3,.36,.02,'#f3ead2',[0,-.18,.235],[-.16,0,0]));return p};
export const guarda=()=>person({h:1.12,skin:'#6e4630',shirt:'#23232b',pants:'#1a1a21',sleeve:'long',wide:1.14,leg:.88,brow:'#1c1410',extra(P){const H=P.head;H.add(sph(.194,'#1c1410',[0,.29,-.03],[.96,.78,1]));H.add(box(.13,.075,.03,'#101014',[-.075,.235,.195],[0,-.15,0]),box(.13,.075,.03,'#101014',[.075,.235,.195],[0,.15,0]),box(.05,.015,.02,'#101014',[0,.25,.205]));
  P.torso.add(box(.14,.28,.02,'#f7f3e8',[0,.42,.145],[-.06,0,0]),box(.045,.26,.02,'#c5302b',[0,.4,.16],[-.06,0,0]),label('SEGURANÇA',.15,.05,'#e0b542','#1c1410',66,[.13,.43,.158],[-.06,0,0]));H.add(cyl(.006,.006,.2,'#e6e6ea',[.18,.06,0]))}});
export const guia=()=>person({h:.98,skin:'#c98a62',shirt:'#2f7d6b',pants:'#e9dcb8',skirt:'#e9dcb8',shoe:'#5b3a22',sleeve:'long',leg:.8,brow:'#5a2f1c',extra(P){const H=P.head,c='#8a3f22';H.add(sph(.2,c,[0,.28,-.045],[1,.94,1]));H.add(sph(.1,c,[0,.3,-.24],[.9,1.6,.8]));P.torso.add(label('GUIA',.12,.06,'#fff','#2f7d6b',150,[.09,.42,.152],[-.06,0,0]));
  const b=grp(cyl(.008,.008,.42,'#8a5a32',[0,.14,0]),box(.2,.13,.01,'#e0852f',[.1,.29,0]));P.bandeira=b;P.arms[1].h.add(b);b.rotation.x=Math.PI*.95;b.position.set(0,-.03,.03)}});
export const crianca=i=>person({h:.6+rnd(i+2)*.06,skin:['#e3b08e','#b97a55','#7a4a32','#d79a76'][i%4],shirt:'#f5f1e6',pants:'#2f5f9a',bareLeg:true,sock:'#fff',shoe:['#d63b3b','#2b2b33'][i%2],leg:.62,wide:.98,brow:'#3b2a20',extra(P){const H=P.head,c=['#3b2418','#8a5a2a','#1c1410','#c98a2b'][(i*3+1)%4];H.scale.setScalar(1.42);H.position.y=.04;H.add(sph(.2,c,[0,.27,-.04],[.98,.86,1]));if(i%2){for(const s of[-1,1])H.add(sph(.075,c,[s*.21,.16,-.03],[.8,1.4,.9]))}
  H.add(sph(.2,'#f2c230',[0,.33,-.02],[1.03,.62,1.05]),box(.26,.018,.16,'#f2c230',[0,.345,.2],[.1,0,0]));P.torso.add(box(.32,.36,.16,['#d6453a','#2f7d6b','#e0852f','#7d4e8c'][i%4],[0,.3,-.2]));for(const s of[-1,1])P.torso.add(box(.045,.34,.02,'#2f5f9a',[s*.12,.38,.13]))}});
export const prima=()=>person({h:.98,skin:'#b97a55',shirt:'#e0b542',pants:'#5a3a50',skirt:'#5a3a50',shoe:'#3a2a30',sleeve:'long',leg:.78,brow:'#2a1a12',extra(P){const H=P.head,c='#2a1a12';H.add(sph(.205,c,[0,.28,-.05],[1.05,.95,1]));for(const s of[-1,1])H.add(sph(.1,c,[s*.17,.08,-.05],[.8,1.7,.9]));for(const s of[-1,1])H.add(sph(.025,'#d6212a',[s*.19,.1,.05]))}});
export const sobrinho=()=>person({h:.97,skin:'#e3b08e',shirt:'#5b6ea8',pants:'#2b2b33',sleeve:'long',wide:.88,leg:.8,brow:'#7a4a22',extra(P){const H=P.head,c='#a5622a';H.add(sph(.2,c,[0,.29,-.04],[1,.85,1.02]),sph(.09,c,[-.06,.4,.13],[1.7,.6,.7]));for(const s of[-1,1])H.add(mesh(new T.TorusGeometry(.055,.009,5,14),'#1c1410',[s*.072,.235,.2],[0,s*.15,0]))}});

export const tioNoivo=()=>person({...TIO,shirt:'#26262e',pants:'#26262e',sleeve:'long',shoe:'#141418',extra(P){rostoTio(P);P.torso.add(box(.17,.34,.03,'#fbf8f0',[0,.4,.155],[-.08,0,0]));for(const s of[-1,1])P.torso.add(box(.07,.36,.03,'#33333d',[s*.1,.4,.165],[-.08,0,s*-.22]),mesh(new T.ConeGeometry(.04,.07,6),'#c5302b',[s*.04,.535,.16],[0,0,s*Math.PI/2]));P.torso.add(sph(.03,'#e2637a',[.15,.44,.18]))}});
