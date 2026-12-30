import * as T from 'three';
export const V=(x,y,z)=>new T.Vector3(x,y,z);
const cache={};const GR=(()=>{const d=new Uint8Array([70,70,150,150,255,255,255,255]);const t=new T.DataTexture(d,8,1,T.RedFormat);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})();
export const mat=(c,o={})=>{const k=c+JSON.stringify(o);delete o.roughness;delete o.metalness;delete o.flatShading;return cache[k]??=new T.MeshToonMaterial({color:c,gradientMap:GR,...o})};
export const mesh=(g,m,p=[0,0,0],r=[0,0,0],s=[1,1,1])=>{const o=new T.Mesh(g,typeof m==='object'?m:mat(m));o.position.set(...p);o.rotation.set(...r);o.scale.set(...s);o.castShadow=o.receiveShadow=true;return o};
export const box=(w,h,d,c,p,r)=>mesh(new T.BoxGeometry(w,h,d),c,p,r);
export const cyl=(a,b,h,c,p,r,n=32)=>mesh(new T.CylinderGeometry(a,b,h,n),c,p,r);
export const sph=(r,c,p,s,a=36,b=26)=>mesh(new T.SphereGeometry(r,a,b),c,p,[0,0,0],s);
export const grp=(...a)=>{const g=new T.Group();a.flat().forEach(x=>x&&g.add(x));return g};
export function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
export const plane=(w,h,t,p,r,o={})=>{const m=mesh(new T.PlaneGeometry(w,h),new T.MeshToonMaterial({map:t,gradientMap:GR,...o}),p,r);m.castShadow=false;return m};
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
  hips.add(mesh(new T.CylinderGeometry(.175*o.wide,.17*o.wide,.16,32),o.pants,[0,0,0],[0,0,0],[1,1,1]));
  P.legs=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.095*o.wide,-.04,0);
    const c=o.bareLeg?o.skin:o.pants;
    a.add(cyl(.085,.07,L,o.pants,[0,-L/2,0]));const k=new T.Group();k.position.y=-L;a.add(k);
    k.add(sph(.068,c,[0,0,0]));k.add(cyl(.065,.055,L-.02,c,[0,-L/2,0]));
    if(o.sock)k.add(cyl(.062,.058,.16,o.sock,[0,-L+.12,0]));
    const f=grp(box(.11,.06,.24,o.shoe,[0,-L+.01,.05]));if(o.sandal){f.add(box(.116,.05,.05,o.sandal,[0,-L+.045,.08]));f.add(box(.09,.05,.14,o.sock||o.skin,[0,-L+.055,.06]))}
    k.add(f);hips.add(a);return{a,k}});
  if(o.skirt){P.skirt=mesh(new T.CylinderGeometry(.17*o.wide,.3*o.wide,.52,32),o.skirt,[0,-.22,0],[0,0,0],[1,1,.85]);hips.add(P.skirt)}
  const t=new T.Group();t.position.y=.05;hips.add(t);P.torso=t;
  const W=.205*o.wide;
  t.add(mesh(new T.CylinderGeometry(W,.175*o.wide,.5,32),o.shirt,[0,.27,0],[0,0,0],[1,1,.72]));
  t.add(mesh(new T.CylinderGeometry(.09,W,.07,32),o.shirt,[0,.555,0],[0,0,0],[1,1,.72]));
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
  H.add(sph(.2,o.skin,[0,.2*hh,0],[.92*hw,1.12*hh,.95],48,36));
  H.add(sph(.045,o.skin,[-.185*hw,.18,0],[.6,1.2,1]),sph(.045,o.skin,[.185*hw,.18,0],[.6,1.2,1]));
  H.add(sph(.048,o.nose||o.skin,[0,.165,.2],[1,.95,1.1].map(v=>v*(o.noseS||1))));
  P.eyes=[-1,1].map(s=>{const e=new T.Group();e.position.set(s*.072,.235,.158);e.rotation.y=s*.18;
    e.scale.set(1,1,.74);e.add(sph(.044,mat('#fbf8f0',{flatShading:false}),[0,0,0],[1,1,1],24,18));
    const pu=sph(.021,mat('#1c1410',{flatShading:false}),[0,0,.034],[1,1,.65],16,12);e.add(pu);
    const lg=new T.SphereGeometry(.0485,24,12,0,Math.PI*2,0,Math.PI/2);
    const up=mesh(lg,mat(o.lid||o.skin,{side:T.DoubleSide,flatShading:false}),[0,0,0],[0,0,0],[1,1,1]);const lo=mesh(lg,mat(o.lid||o.skin,{side:T.DoubleSide,flatShading:false}),[0,0,0],[Math.PI,0,0],[1,1,1]);
    e.add(up,lo);H.add(e);
    const b=box(.085,.02,.025,o.brow||o.hair||'#5a4632',[s*.075,.315,.17],[0,s*.3,0]);H.add(b);return{pu,up,lo,b,s}});
  P.mouth=grp(sph(.05,mat('#5a1f1c'),[0,0,0],[1,1,.35],24,18));P.mouth.position.set(0,.07,.165);H.add(P.mouth);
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

