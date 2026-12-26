// Motor comum dos episódios: câmera, luz, legenda e linha do tempo.
import * as T from 'three';import {cl,ss,lerp,rnd,box,grp,sph} from './kit.js';
export const W=1080,H=1920;
export const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.appendChild(cv);export const cx=cv.getContext('2d');
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
export const sc=new T.Scene();export const cam=new T.PerspectiveCamera(38,W/H,.05,80);
export const hemi=new T.HemisphereLight('#fff','#777',1);export const dir=new T.DirectionalLight('#fff',2);dir.castShadow=true;dir.shadow.mapSize.set(2048,2048);dir.shadow.bias=-.0006;dir.shadow.normalBias=.02;export const pt=new T.PointLight('#fff',0,8,1.4);sc.add(hemi,dir,dir.target,pt);
export const luz=(h1,h2,hi,dc,di,dp,dt,ext=4,pc='#fff',pi=0,pp=[0,0,0])=>{hemi.color.set(h1);hemi.groundColor.set(h2);hemi.intensity=hi*1.75;dir.color.set(dc);dir.intensity=di*1.45;dir.position.set(...dp);dir.target.position.set(...dt);const c=dir.shadow.camera;c.left=c.bottom=-ext;c.right=c.top=ext;c.near=.1;c.far=30;c.updateProjectionMatrix();pt.color.set(pc);pt.intensity=pi;pt.position.set(...pp)};
export const C=(p,l,f=38)=>{cam.fov=f;cam.position.set(...p);cam.up.set(0,1,0);cam.lookAt(...l);cam.updateProjectionMatrix()};
export const show=(p,x,y,z,ry,pose)=>{p.g.visible=true;p.g.position.set(x,y,z);p.g.rotation.set(0,ry,0);p.pose(pose);return p};
export const blink=(t,k=0)=>{const x=(t+k)%2.7;return x<.14?Math.abs(x-.07)/.07:1};
export function episodio({FR,SH,limpa,depois,cor='#7fe3c0'}){
  const TM=window.TEMPOS||(()=>{let t=.25;const a=FR.map(f=>{const d=f.length*.062+.25,s=t;t+=d+.25;return{s,e:s+d}});return{frases:a,fim:t+2.4}})();
  const FIM=TM.fim,F=TM.frases;
  const planos=SH.map(([f,a],i)=>i===0?0:a>=1?F[f].e+(a-1)*2:lerp(F[f].s,F[f].e,a)-.06);
  const talk=(t,f,k=9)=>{const q=F[f];return t>q.s&&t<q.e?.25+.6*Math.abs(Math.sin(t*k)*Math.sin(t*k*.61+1)):0};
  function legenda(t){let i=F.findIndex(q=>t>=q.s-.04&&t<q.e+.12);if(i<0)return;const ps=FR[i].split(' '),q=F[i];let w=q.p;if(!w){const n=ps.map(x=>x.length+1.5),tt=n.reduce((a,b)=>a+b);let c=q.s;w=n.map(x=>{const s=c;c+=x/tt*(q.e-q.s);return s})}
    let at=0;ps.forEach((_,k)=>{if(t>=w[k]-.03)at=k});const bl=[];let b=[];ps.forEach((p,k)=>{const l=b.map(j=>ps[j]).join(' ').length+p.length;if(b.length&&(b.length>=4||l>18)){bl.push(b);b=[]}b.push(k);if(/[,.:!?]$/.test(p)&&b.length>1){bl.push(b);b=[]}});if(b.length)bl.push(b);
    const cur=bl.find(z=>z.includes(at));const pop=1+.1*(1-ss(0,.1,t-w[cur[0]]));cx.save();cx.translate(W/2,1395);cx.scale(pop,pop);let fs=78;cx.font=`800 ${fs}px Poppins`;const sp=20;let tw=cur.reduce((a,k)=>a+cx.measureText(ps[k]).width,0)+sp*(cur.length-1);if(tw>960){fs*=960/tw;cx.font=`800 ${fs}px Poppins`;tw=960}
    cx.textBaseline='middle';cx.textAlign='left';cx.lineJoin='round';let x=-tw/2;for(const k of cur){const m=cx.measureText(ps[k]).width;cx.lineWidth=17;cx.strokeStyle='#17110d';cx.strokeText(ps[k],x,0);cx.fillStyle=k===at?cor:'#fff';cx.fillText(ps[k],x,0);x+=m+sp}cx.restore()}
  window.quadro=t=>{limpa();let i=0;planos.forEach((s,k)=>{if(t>=s)i=k});const s=planos[i],e=planos[i+1]??FIM;SH[i][2](t-s,cl((t-s)/(e-s)),t,talk);window.antes&&window.antes();if(window.vista){const[a,b,z]=window.vista;cam.setViewOffset(W,H,-a+W*(1-1/z)/2,-b+H*(1-1/z)/2,W/z,H/z)}R.render(sc,cam);cx.drawImage(R.domElement,0,0);if(window.limpo)return i;depois&&depois(i,t-s,t);legenda(t);return i};
  window.jpg=(t,q=.93)=>{window.quadro(t);return cv.toDataURL('image/jpeg',q)};
  window.info={FIM,planos,FR};window.pronto=document.fonts.load('800 78px Poppins').then(()=>document.fonts.load('600 48px Poppins')).then(()=>true)}
