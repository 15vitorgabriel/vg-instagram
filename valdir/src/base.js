// Base comum dos episódios: elenco, bichos, fumaça, notas, mãos que alcançam e limpeza automática a cada quadro
import * as T from 'three';import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as K from './kit.js';import * as N from './natal.js';import * as L3 from './lista.js';import * as M4 from './moto.js';
import {sc,cam,luz,C,show} from './motor.js';
export const PI=Math.PI,{ss,cl,lerp,rnd,box,cyl,grp,sph,mesh,mat,plane,tex,label,V}=K;export {T,K,N,L3,M4,sc,cam,luz,C,show};
const FAB={val:K.valdir,pij:M4.valdirPijama,cle:M4.cleitinho,vo:L3.vo,nor:N.sobrinho,tio:N.tio,pri:N.prima,son:L3.sonia,cun:L3.cunhado,sin:K.sindico,nei:N.neide,s2:()=>K.senhora(4),s3:()=>K.senhora(7),s4:()=>K.senhora(1),nov:K.novato,viz:K.vizinho,gua:N.guarda,gui:N.guia,...Object.fromEntries([0,1,2,3].map(i=>['c'+i,()=>N.crianca(i)]))};
export const A={},set={},som=[];const lig=[];
export const elenco=(...n)=>n.forEach(k=>{const p=A[k]=FAB[k]();sc.add(p.g);for(const q of['luzes','graxa','guard'])if(p[q]){p[q].visible=false;som.push(p[q])}for(const q of['lista','cert'])if(p[q]){p[q].visible=false;som.push(p[q])}if(p.book)p.book.visible=false;if(k==='cun')vira(p,-1)});
export const vira=()=>{};
export const cenario=o=>{Object.assign(set,o);Object.values(o).forEach(s=>sc.add(s.g))};
export const add=(o,p=sc)=>{p.add(o);som.push(o);return o};
export const use=k=>{set[k].g.visible=true;return set[k]};
export const vai=(o,x,y,z,ry=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(0,ry,0);if(typeof s==='number')o.scale.setScalar(s);return o};
// prende um objeto na mão (0 direita, 1 esquerda)
export const mao=(p,i,o,pos=[0,-.03,.04],r=[0,0,0],s=1)=>{add(o,p.arms[i].h);o.position.set(...pos);o.rotation.set(...r);o.scale.setScalar(s);return o};
export const cabeca=(p,o,pos,r=[0,0,0])=>{add(o,p.head);o.position.set(...pos);o.rotation.set(...r);return o};
export const tronco=(p,o,pos,r=[0,0,0])=>{add(o,p.torso);o.position.set(...pos);o.rotation.set(...r);return o};
export const wpos=o=>{o.updateWorldMatrix(true,false);const v=new T.Vector3();o.getWorldPosition(v);return[v.x,v.y,v.z]};
export function mira(p,i,w){const a=p.arms[i];p.torso.updateWorldMatrix(true,false);const d=p.torso.worldToLocal(Array.isArray(w)?new T.Vector3(...w):w.clone()).sub(a.a.position);let l=Math.min(d.length(),(a.A+a.B)*.995);d.normalize();const D=new T.Vector3(0,-1,0),pole=new T.Vector3(a.s*.55,-1,-.35);pole.addScaledVector(d,-pole.dot(d)).normalize();const ca=(a.A*a.A+l*l-a.B*a.B)/(2*a.A*l),an=Math.acos(cl(ca,-1,1));const el=d.clone().multiplyScalar(Math.cos(an)*a.A).addScaledVector(pole,Math.sin(an)*a.A);const q=new T.Quaternion().setFromUnitVectors(D,el.clone().normalize());a.a.quaternion.copy(q);a.e.quaternion.setFromUnitVectors(D,d.multiplyScalar(l).sub(el).normalize().applyQuaternion(q.clone().invert()))}
export function pega(p,o,r,dy=0){const c=new T.Vector3(...wpos(o));c.y+=dy;const ry=p.g.rotation.y,e=new T.Vector3(Math.cos(ry),0,-Math.sin(ry));mira(p,0,c.clone().addScaledVector(e,-r));mira(p,1,c.clone().addScaledVector(e,r))}
export const chao=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.25}));chao.rotation.x=-PI/2;chao.receiveShadow=true;add(chao);
export const liso=(c,sombra=true)=>{sc.background=new T.Color(c);chao.visible=sombra;luz('#ffffff','#cfc4b8',1.35,'#fff3dc',2.3,[1.4,2.6,1.6],[0,.1,0],1.6)};
export const fundo=c=>{sc.background=new T.Color(c)};
export const nota4=Array.from({length:30},(_,i)=>add(M4.nota(['#ffd45a','#fff3c4','#7fe3c0','#ffb0a0'][i%4])));
export const voa=(p,t,n,sp,e=1,vz=.3)=>{for(let i=0;i<n;i++){const o=nota4[i],u=(t*.42+i/n)%1;o.visible=true;o.position.set(p[0]+Math.sin(i*2.4+u*3)*sp*(.25+u),p[1]+u*sp*2.1,p[2]+vz*u);o.rotation.set(0,0,Math.sin(t*3+i)*.25);o.scale.setScalar(e*Math.min(1,u*6)*(1-ss(.8,1,u)))}};
export const fum=add(M4.fumacas(20));
export const solta=(p,t,d=[0,1,0],e=1,v=1.2,n=14,cor='#cfc9d6',esp=.35)=>{fum.visible=true;fum.children.forEach((o,i)=>{o.visible=i<n;const u=(t*v+i/n)%1,r=u*1.3;o.material.color.set(cor);o.position.set(p[0]+d[0]*r+(rnd(i)-.5)*esp*(.3+u),p[1]+d[1]*r+(rnd(i+20)-.5)*esp*u,p[2]+d[2]*r+(rnd(i+40)-.5)*esp*u);o.scale.setScalar(e*(.4+u*1.9));o.material.opacity=.75*(1-u)})};
// nuvem única (puf!)
export const puf=(p,t,e=1,cor='#efeaf4',d=.6)=>{if(t<0||t>d)return;fum.visible=true;const u=t/d;fum.children.forEach((o,i)=>{o.visible=true;const a=i*2.4,y=1-i/19*2,r=Math.sqrt(1-y*y),k=(1-Math.pow(1-u,3))*.75*e;o.material.color.set(cor);o.position.set(p[0]+Math.cos(a)*r*k,p[1]+y*k*.8,p[2]+Math.sin(a)*r*k);o.scale.setScalar(e*(1.9-u*1.1));o.material.opacity=.95*(1-u*u)})};
// junta um grupo parado em poucas malhas (para multidões)
export function achata(g){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),m=new Map();g.traverseVisible(o=>{if(!o.isMesh)return;let q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(inv.clone().multiply(o.matrixWorld));for(const k of Object.keys(q.attributes))if(!['position','normal','uv'].includes(k))q.deleteAttribute(k);(m.get(o.material)??m.set(o.material,[]).get(o.material)).push(q)});
  const r=new T.Group();for(const[mt,l]of m){const o=new T.Mesh(mergeGeometries(l),mt);o.castShadow=o.receiveShadow=true;r.add(o)}return r}
export const copia=g=>{const r=new T.Group();g.children.forEach(o=>{const c=new T.Mesh(o.geometry,o.material);c.castShadow=c.receiveShadow=true;r.add(c)});return r};
export const tremor=(T_,s)=>[s*Math.sin(T_*63),s*Math.sin(T_*71)];
export const limpa=()=>{sc.background=null;Object.values(set).forEach(s=>{s.g.visible=false;s.zera?.()});Object.values(A).forEach(p=>{p.g.visible=false});som.forEach(o=>o.visible=false);cam.up.set(0,1,0)};
export const melo=t=>.35+.55*Math.abs(Math.sin(t*3.1));
export const texto=(t,w,h,bg,fg,s,W=1024)=>label(t,w,h,bg,fg,s);
// tela/papel com desenho próprio
export const papel=(w,h,W,H,f,bg='#fbf8ee')=>grp(plane(w,h,tex(W,H,(x)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);f(x,W,H)}),[0,0,.004]),box(w,h,.006,bg));
export const tela=(w,h,W,H,f)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex(W,H,f)}));return m};
// quarto genérico de cor lisa: parede do fundo, laterais e piso
export function sala3(cp,cf,w=5,h=2.9,d=5,rod='#f1ead9'){const g=new T.Group();g.add(box(w,h,.06,cp,[0,h/2,-1.5]),box(.06,h,d,cp,[-w/2,h/2,d/2-1.5]),box(.06,h,d,cp,[w/2,h/2,d/2-1.5]),box(w,.06,d,cf,[0,-.03,d/2-1.5]),box(w,.12,.04,rod,[0,.06,-1.45]),box(.04,.12,d,rod,[-w/2+.05,.06,d/2-1.5]),box(.04,.12,d,rod,[w/2-.05,.06,d/2-1.5]));return g}
// muitas cópias iguais numa malha só: inst(grupo, n) -> {g, poe(i,x,y,z,rx,ry,rz,s)}
export function inst(gr,n){const a=achata(gr),g=new T.Group(),L=a.children.map(o=>{const m=new T.InstancedMesh(o.geometry,o.material,n);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;g.add(m);return m}),M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();return{g,n:k=>L.forEach(m=>m.count=k),poe:(i,x,y,z,rx=0,ry=0,rz=0,s=1)=>{M.compose(V(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),V(s,s,s));L.forEach(m=>{m.setMatrixAt(i,M);m.instanceMatrix.needsUpdate=true})}}}
export function tinge(p,m){const c=new Map(Object.entries(m).map(([a,b])=>[mat(a),mat(b)]));p.g.traverse(o=>{if(o.isMesh&&c.has(o.material))o.material=c.get(o.material)});return p}
