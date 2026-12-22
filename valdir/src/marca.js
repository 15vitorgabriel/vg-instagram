import * as T from 'three';import * as K from './kit.js';import * as N from './natal.js';
const box=K.box;
function cena(w,h,f){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(w,h,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;const s=new T.Scene(),c=new T.PerspectiveCamera(30,w/h,.05,60);
 s.add(new T.HemisphereLight('#fff6e8','#9a7a5a',2.7));const d=new T.DirectionalLight('#fff0d8',3.1);d.position.set(-2,3.4,4);d.castShadow=true;d.shadow.mapSize.set(2048,2048);d.shadow.normalBias=.02;const k=d.shadow.camera;k.left=k.bottom=-4;k.right=k.top=4;s.add(d);f(s,c);R.render(s,c);const x=cv.getContext('2d');x.drawImage(R.domElement,0,0);return[cv,x]}
window.perfil=()=>{const[cv]=cena(1080,1080,(s,c)=>{s.background=new T.Color('#f2b632');const v=K.valdir();v.pose({smile:1,eye:.72,brow:.75,angry:-.3,nod:.03,tilt:.05});s.add(v.g);c.position.set(.03,1.3,1.42);c.lookAt(0,1.27,0)});return cv.toDataURL('image/png')};
window.capa=()=>{const[cv,x]=cena(1640,624,(s,c)=>{s.background=new T.Color('#f2b632');
  const p=(o,X,Z,r,q)=>{o.g.position.set(X,0,Z);o.g.rotation.y=r;o.pose(q);s.add(o.g)};
  p(K.valdir(),1.0,.25,-.1,{smile:1,eye:.72,brow:.75,angry:-.3,R:[-.14,.38,.29],L:[.14,.32,.27]});
  p(N.tio(),1.72,-.35,-.25,{mouth:.6,smile:1,brow:1,R:[-.42,.4,.26],L:[.42,.4,.26]});p(K.vizinho(),.46,-.45,.15,{wide:.9,brow:.6,angry:.7,bags:1});
  c.fov=24;c.position.set(0,1.22,4.1);c.lookAt(0,1.12,0);c.updateProjectionMatrix()});
  x.fillStyle='#2a1c10';x.textBaseline='alphabetic';x.font='800 140px Poppins';x.fillText('Valdir',190,300);x.fillStyle='#c5302b';x.fillText('Resolve',190,430);return cv.toDataURL('image/png')};
window.pronto=document.fonts.load('800 78px Poppins').then(()=>true);
