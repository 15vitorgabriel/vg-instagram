import * as T from 'three';
export const V=(x,y,z)=>new T.Vector3(x,y,z);
const cache={};
export const mat=(c,o={})=>{const k=c+JSON.stringify(o);return cache[k]??=new T.MeshStandardMaterial({color:c,roughness:.85,flatShading:true,...o})};
export const mesh=(g,m,p=[0,0,0],r=[0,0,0],s=[1,1,1])=>{const o=new T.Mesh(g,typeof m==='object'?m:mat(m));o.position.set(...p);o.rotation.set(...r);o.scale.set(...s);o.castShadow=o.receiveShadow=true;return o};
export const box=(w,h,d,c,p,r)=>mesh(new T.BoxGeometry(w,h,d),c,p,r);
export const cyl=(a,b,h,c,p,r,n=10)=>mesh(new T.CylinderGeometry(a,b,h,n),c,p,r);
export const sph=(r,c,p,s,a=12,b=9)=>mesh(new T.SphereGeometry(r,a,b),c,p,[0,0,0],s);
export const grp=(...a)=>{const g=new T.Group();a.flat().forEach(x=>x&&g.add(x));return g};
export function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
export const plane=(w,h,t,p,r,o={})=>{const m=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.9,...o}),p,r);m.castShadow=false;return m};
export const label=(txt,w,h,bg,fg,size,p,r)=>plane(w,h,tex(512,Math.round(512*h/w),(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=fg;x.font=`800 ${size}px Poppins`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,W/2,H/2+size*.06)}),p,r);
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
export const lerp=(a,b,t)=>a+(b-a)*t;
export const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};

// ---------- boneco ----------
const D=V(0,-1,0);
export function person(o){
  o={h:1,skin:'#d9a27c',shirt:'#7fb2d6',pants:'#6b5138',shoe:'#3a2a20',sleeve:'short',belly:0,wide:1,leg:.8,...o};
  const g=new T.Group(),P={g,o};
  const L=o.leg/2; P.hipY=o.leg+.06;
  const hips=new T.Group();hips.position.y=P.hipY;g.add(hips);P.hips=hips;
  hips.add(mesh(new T.CylinderGeometry(.175*o.wide,.17*o.wide,.16,10),o.pants,[0,0,0],[0,0,0],[1,1,1]));
  P.legs=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.095*o.wide,-.04,0);
    const c=o.bareLeg?o.skin:o.pants;
    a.add(cyl(.085,.07,L,o.pants,[0,-L/2,0]));const k=new T.Group();k.position.y=-L;a.add(k);
    k.add(sph(.068,c,[0,0,0]));k.add(cyl(.065,.055,L-.02,c,[0,-L/2,0]));
    if(o.sock)k.add(cyl(.062,.058,.16,o.sock,[0,-L+.12,0]));
    const f=grp(box(.11,.06,.24,o.shoe,[0,-L+.01,.05]));if(o.sandal){f.add(box(.116,.05,.05,o.sandal,[0,-L+.045,.08]));f.add(box(.09,.05,.14,o.sock||o.skin,[0,-L+.055,.06]))}
    k.add(f);hips.add(a);return{a,k}});
  if(o.skirt){P.skirt=mesh(new T.CylinderGeometry(.17*o.wide,.3*o.wide,.52,12),o.skirt,[0,-.22,0],[0,0,0],[1,1,.85]);hips.add(P.skirt)}
  const t=new T.Group();t.position.y=.05;hips.add(t);P.torso=t;
  const W=.205*o.wide;
  t.add(mesh(new T.CylinderGeometry(W,.175*o.wide,.5,10),o.shirt,[0,.27,0],[0,0,0],[1,1,.72]));
  t.add(mesh(new T.CylinderGeometry(.09,W,.07,10),o.shirt,[0,.555,0],[0,0,0],[1,1,.72]));
  if(o.belly)t.add(sph(.21,o.shirt,[0,.17,.035+o.belly*.03],[1.02*o.wide,.95,.8+o.belly*.25]));
  if(o.belt)t.add(mesh(new T.CylinderGeometry(.186*o.wide,.186*o.wide,.045,12),o.belt,[0,.0,.01],[0,0,0],[1.02,1,.9]));
  P.arms=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*(W+.035),.49,0);const A=.27,B=.25;
    const up=o.sleeve==='none'?o.skin:o.shirt,lo=o.sleeve==='long'?o.shirt:o.skin;
    a.add(sph(.07,up,[0,0,0]));a.add(cyl(o.sleeve==='short'?.074:.06,o.sleeve==='short'?.078:.052,o.sleeve==='short'?.17:A,up,[0,o.sleeve==='short'?-.085:-A/2,0]));
    if(o.sleeve==='short')a.add(cyl(.05,.05,A,o.skin,[0,-A/2,0]));
    const e=new T.Group();e.position.y=-A;a.add(e);e.add(sph(.052,lo,[0,0,0]));e.add(cyl(.05,.042,B,lo,[0,-B/2,0]));
    const h=new T.Group();h.position.y=-B-.03;e.add(h);h.add(sph(.058,o.skin,[0,0,0],[.9,1.1,.75]));h.add(sph(.024,o.skin,[-s*.045,.01,.02],[1,1.6,1]));
    t.add(a);return{a,e,h,s,A,B:B+.03}});
  const n=new T.Group();n.position.y=.58;t.add(n);P.neck=n;n.add(cyl(.062,.07,.12,o.skin,[0,.03,0]));
  const H=new T.Group();H.position.y=.07;n.add(H);P.head=H;
  const hw=o.headW||1,hh=o.headH||1;
  H.add(sph(.2,o.skin,[0,.2*hh,0],[.92*hw,1.12*hh,.95],14,11));
  H.add(sph(.045,o.skin,[-.185*hw,.18,0],[.6,1.2,1]),sph(.045,o.skin,[.185*hw,.18,0],[.6,1.2,1]));
  H.add(sph(.048,o.nose||o.skin,[0,.165,.2],[1,.95,1.1].map(v=>v*(o.noseS||1))));
  P.eyes=[-1,1].map(s=>{const e=new T.Group();e.position.set(s*.072,.235,.158);e.rotation.y=s*.18;
    e.scale.set(1,1,.74);e.add(sph(.044,mat('#fbf8f0',{flatShading:false}),[0,0,0],[1,1,1],24,18));
    const pu=sph(.021,mat('#1c1410',{flatShading:false}),[0,0,.034],[1,1,.65],16,12);e.add(pu);
    const lg=new T.SphereGeometry(.0485,24,12,0,Math.PI*2,0,Math.PI/2);
    const up=mesh(lg,mat(o.lid||o.skin,{side:T.DoubleSide,flatShading:false}),[0,0,0],[0,0,0],[1,1,1]);const lo=mesh(lg,mat(o.lid||o.skin,{side:T.DoubleSide,flatShading:false}),[0,0,0],[Math.PI,0,0],[1,1,1]);
    e.add(up,lo);H.add(e);
    const b=box(.085,.02,.025,o.brow||o.hair||'#5a4632',[s*.075,.315,.17],[0,s*.3,0]);H.add(b);return{pu,up,lo,b,s}});
  P.mouth=grp(sph(.05,mat('#5a1f1c'),[0,0,0],[1,1,.35],12,8));P.mouth.position.set(0,.07,.165);H.add(P.mouth);
  P.teeth=box(.06,.014,.012,'#f7f2e6',[0,.028,.012]);P.mouth.add(P.teeth);
  P.smile=mesh(new T.TorusGeometry(.062,.0085,6,14,Math.PI*.8),'#5a1f1c',[0,.115,.178],[.25,0,-Math.PI*.9]);H.add(P.smile);
  P.bags=[-1,1].map(s=>{const b=sph(.045,mat('#6e4a63'),[s*.072,.19,.158],[1,.35,.5]);b.visible=false;H.add(b);return b});
  if(o.extra)o.extra(P);
  P.pose=(p={})=>{ // olhos 0..1, boca 0..1, sorriso, sobrancelha, etc.
    const {eye=1,mouth=0,smile=0,brow=0,angry=0,lx=0,ly=0,bags=0,wide=0}=p;
    P.eyes.forEach(e=>{const c=1-cl(eye);e.up.rotation.x=lerp(-.75,1.25,c)+(eye<1?0:-wide*.4);e.lo.rotation.x=Math.PI+lerp(.95+wide*.3,.1,c);e.pu.position.set(lx*.016,ly*.014,.034);e.pu.scale.set(1-wide*.35,1-wide*.35,.65);e.b.position.y=.315+brow*.03+wide*.02;e.b.rotation.z=-e.s*angry*.5});
    P.mouth.scale.set(1-mouth*.15,.12+mouth*.95,1);P.mouth.visible=smile<.3||mouth>.05;P.teeth.visible=mouth>.3;
    P.smile.visible=smile>=.3&&mouth<=.05;{const q=P.smK||.85;P.smile.scale.set((.75+smile*.4)*q,(.5+smile*.55)*q,1)}
    P.bags.forEach(b=>b.visible=bags>0);
    H.rotation.set(p.nod||0,p.turn||0,p.tilt||0);t.rotation.set(p.lean||0,p.twist||0,p.side||0);
    hips.position.y=P.hipY+(p.up||0)-(p.crouch||0);
    P.legs.forEach((l,i)=>{const w=p.walk!=null?Math.sin(p.walk+i*Math.PI):0;const sit=p.sit||0;l.a.rotation.x=-w*.5-sit*1.5;l.k.rotation.x=Math.max(0,-Math.sin(p.walk!=null?p.walk+i*Math.PI-.9:0))*.8*(p.walk!=null?1:0)+sit*1.5;
      if(p.walk!=null&&!p.R&&!p.L){}});
    P.arms.forEach((a,i)=>{const tg=i?p.L:p.R;
      if(tg)reach(a,tg);else{const w=p.walk!=null?Math.sin(p.walk+i*Math.PI+Math.PI):0;a.a.quaternion.setFromEuler(new T.Euler(-w*.45,0,a.s*(.1+(o.belly?.08:0))));a.e.quaternion.setFromEuler(new T.Euler(-.2-Math.abs(w)*.3,0,0))}});
    return P};
  function reach(a,tg){ // cinemática inversa de dois ossos; alvo em coordenadas do tronco
    const s=a.a.position,d=V(...tg).sub(s);let l=cl(d.length(),.08,(a.A+a.B)*.995);d.normalize();
    const pole=V(a.s*.55,-1,-.35);pole.addScaledVector(d,-pole.dot(d)).normalize();
    const ca=(a.A*a.A+l*l-a.B*a.B)/(2*a.A*l),an=Math.acos(cl(ca,-1,1));
    const el=d.clone().multiplyScalar(Math.cos(an)*a.A).addScaledVector(pole,Math.sin(an)*a.A);
    const q1=new T.Quaternion().setFromUnitVectors(D,el.clone().normalize());a.a.quaternion.copy(q1);
    const fd=d.clone().multiplyScalar(l).sub(el).normalize().applyQuaternion(q1.clone().invert());
    a.e.quaternion.setFromUnitVectors(D,fd)}
  g.scale.setScalar(o.h*.81);P.pose();return P}

// ---------- elenco ----------
export const valdir=()=>person({h:.98,skin:'#e0a684',shirt:'#8fc1b5',pants:'#8a6b45',belt:'#4a2f1c',shoe:'#5b3a22',sandal:'#7a4d2c',sock:'#f1ede2',belly:1.25,wide:1.12,leg:.72,headW:1.06,brow:'#8d8880',noseS:1.25,nose:'#d98f72',
  extra(P){const H=P.head,g='#9a958c';
    // careca com cabelo do lado, bigodão e óculos na testa
    for(const s of[-1,1]){H.add(sph(.075,g,[s*.165,.2,-.05],[.7,1.25,1.25]));H.add(mesh(new T.SphereGeometry(.05,10,8),g,[s*.05,.112,.205],[0,0,-s*.42],[1.35,.72,.75]));H.add(mesh(new T.SphereGeometry(.035,10,8),g,[s*.108,.088,.19],[0,0,-s*.1],[1.25,.62,.7]))}
    H.add(sph(.15,g,[0,.17,-.09],[1.15,.9,.9]));
    P.smile.position.set(0,.085,.176);P.smK=.72;P.mouth.position.set(0,.05,.16);P.mouth.scale.multiplyScalar(.8);
    const T0=P.torso;T0.add(box(.1,.09,.02,'#79ab9f',[.09,.38,.155],[-.05,.15,0]));
    T0.add(cyl(.008,.008,.09,'#c0392b',[.075,.43,.165]),cyl(.008,.008,.09,'#2c4f9e',[.1,.43,.163]));
    for(let i=0;i<4;i++)T0.add(sph(.011,'#f5f1e6',[0,.47-i*.11,.15+Math.sin(i/3*2.6)*.075+(i>1?.03:0)]));
    for(const s of[-1,1])T0.add(box(.1,.035,.05,'#a5d3c7',[s*.05,.575,.075],[.5,s*.4,s*-.5]))}});
export const vizinho=()=>person({h:1.06,skin:'#c98a62',shirt:'#e8623d',pants:'#2f3b57',bareLeg:true,shoe:'#f2f2f2',sleeve:'none',wide:.86,leg:.86,headW:.9,headH:1.08,hair:'#e9c94f',brow:'#6b4a1c',
  extra(P){const H=P.head,c='#e9c94f';H.add(sph(.19,c,[0,.3,-.035],[.93,.7,.98]));
    for(let i=0;i<9;i++)H.add(mesh(new T.ConeGeometry(.045,.13,5),c,[Math.sin(i*2.4)*.1,.43+(i%3)*.012,Math.cos(i*2.4)*.09-.02],[Math.cos(i*2.4)*.4,0,-Math.sin(i*2.4)*.5]));
    P.torso.add(mesh(new T.TorusGeometry(.1,.012,6,16),mat('#f2c230',{metalness:.4,roughness:.4}),[0,.5,.075],[1.15,0,0],[1,1.35,1]));
    P.torso.add(sph(.028,mat('#f2c230',{metalness:.4,roughness:.4}),[0,.385,.15]))}});
const DR=['#7d4e8c','#2f7d6b','#b8475a','#3e62a8','#c98a2b','#86543a','#5b7f3a','#a34a86','#466b7d','#94403a','#6a5aa8'],HR=['#dcd8d0','#b9b4ac','#c9b6d8','#8f8a84','#e6dfcf'];
export const senhora=i=>person({h:.86+rnd(i)*.12,skin:['#e3b08e','#b97a55','#8d5a3b','#d79a76'][i%4],shirt:DR[i%11],skirt:DR[(i+4)%11],pants:'#cbb49a',shoe:'#4a2f33',sleeve:'long',wide:1.05+rnd(i+9)*.16,belly:.5,leg:.7,hair:HR[i%5],brow:HR[(i+1)%5],
  extra(P){const H=P.head,c=HR[i%5];H.add(sph(.2,c,[0,.27,-.04],[1.02,.92,1]));H.add(sph(.09,c,[0,.47,-.05],[1,.9,1]));
    for(const s of[-1,1])H.add(sph(.08,c,[s*.155,.27,.02],[.8,1.1,1]));
    if(i%2===0){const gm=mat(['#c0392b','#2b2b2b','#c9a227'][i%3]);for(const s of[-1,1])H.add(mesh(new T.TorusGeometry(.056,.008,5,14),gm,[s*.072,.232,.205],[0,s*.15,0]));H.add(box(.03,.01,.01,gm,[0,.235,.215]))}
    for(let k=0;k<9;k++){const a=(k/8-.5)*2.4;P.torso.add(sph(.017,'#f6f0e2',[Math.sin(a)*.12,.54-Math.cos(a)*.075,.085+Math.cos(a)*.07]))}
    const b=grp(box(.13,.17,.012,'#7a1f2b',[-.066,0,0],[0,.25,0]),box(.13,.17,.012,'#7a1f2b',[.066,0,0],[0,-.25,0]),box(.12,.155,.012,'#fbf6e8',[-.062,0,-.012],[0,.25,0]),box(.12,.155,.012,'#fbf6e8',[.062,0,-.012],[0,-.25,0]));
    b.position.set(0,.3,.36);b.rotation.x=.55;P.torso.add(b);P.book=b}});
export const novato=()=>person({h:1.02,skin:'#8d5a3b',shirt:'#2b2b33',pants:'#47618f',shoe:'#d63b3b',sleeve:'short',wide:.98,leg:.82,hair:'#2a1a12',
  extra(P){const H=P.head;for(let i=0;i<22;i++){const a=i*2.4,y=1-i/21*1.05,r=Math.sqrt(Math.max(0,1-y*y));H.add(sph(.085,'#2a1a12',[Math.cos(a)*r*.17,.27+y*.17,Math.sin(a)*r*.17-.055]))}
    H.add(mesh(new T.CylinderGeometry(.196,.196,.045,16),'#d63b3b',[0,.31,0],[-.08,0,0],[.96,1,1]))}});
export const sindico=()=>person({h:1,skin:'#d79a76',shirt:'#e9e4d6',pants:'#3b3b45',sleeve:'long',belly:.4,leg:.8,hair:'#3b2a20',
  extra(P){P.head.add(sph(.195,'#3b2a20',[0,.27,-.045],[.97,.85,1]));P.torso.add(box(.05,.3,.02,'#a02c2c',[0,.38,.15],[-.06,0,0]));
    const p=grp(box(.2,.28,.015,'#8a5a32'),box(.17,.23,.018,'#fdfaf0',[0,-.01,-.004]),box(.07,.03,.03,'#999',[0,.13,0]));p.position.set(-.08,.24,.34);p.rotation.x=.5;P.torso.add(p)}});
