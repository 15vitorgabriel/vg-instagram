// Imagem parada com traço de quadrinho: cor em 3 tons + contorno preto (profundidade, dobra e troca de material)
import * as T from 'three';
export const W=3840,H=2160;
const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.outputColorSpace=T.LinearSRGBColorSpace;document.body.appendChild(R.domElement);R.domElement.style.width='1280px';
export const cam=new T.PerspectiveCamera(50,W/H,.02,60);
const rt=(o={})=>new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,...o});
const A=rt(),B=rt({minFilter:T.NearestFilter,magFilter:T.NearestFilter}),I=rt({minFilter:T.NearestFilter,magFilter:T.NearestFilter});
const nd=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'varying vec3 n;varying float z;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;z=-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n;varying float z;void main(){gl_FragColor=vec4(normalize(n),z);}'});
const ids=new Map();const idm=m=>{if(!ids.has(m)){const k=ids.size+1;ids.set(m,new T.MeshBasicMaterial({side:T.DoubleSide,color:new T.Color(((k*37)%101)/101,((k*61)%103)/103,((k*17)%97)/97)}))}return ids.get(m)};
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);
const pm=new T.ShaderMaterial({uniforms:{a:{value:A.texture},b:{value:B.texture},i:{value:I.texture},px:{value:new T.Vector2(1/W,1/H)},ink:{value:new T.Color('#0b0a14')},esp:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`varying vec2 u;uniform sampler2D a,b,i;uniform vec2 px;uniform vec3 ink;uniform float esp;
float ed(vec2 o,float w){vec4 c=texture2D(b,u),p=texture2D(b,u+o*px*w),q=texture2D(b,u-o*px*w);vec3 ic=texture2D(i,u).rgb,ip=texture2D(i,u+o*px*w).rgb;
 float cz=c.a<=0.?60.:c.a,pz=p.a<=0.?60.:p.a,qz=q.a<=0.?60.:q.a;float d=abs(pz+qz-2.*cz)/min(cz,min(pz,qz));float e=smoothstep(.018,.05,d);e=max(e,smoothstep(.45,.9,1.-dot(c.xyz,p.xyz)));e=max(e,step(.004,distance(ic,ip)));return e;}
void main(){float e=0.;for(int k=0;k<8;k++){float t=float(k)*.785398;vec2 o=vec2(cos(t),sin(t));e=max(e,ed(o,3.4*esp));}
 vec3 c=texture2D(a,u).rgb;c=c/(1.+max(c.r,max(c.g,c.b))*.18);c=pow(clamp(c,0.,1.),vec3(1./2.2));
 float l=dot(c,vec3(.3,.59,.11));vec2 g=gl_FragCoord.xy/15.;g=mat2(.7071,-.7071,.7071,.7071)*g;vec2 f=fract(g)-.5;float r=.42*smoothstep(.34,.08,l);float dot_=smoothstep(r,r-.09,length(f))*step(.03,r);c*=1.-.28*dot_;
 gl_FragColor=vec4(mix(c,ink,e*.96),1.);}`});
qs.add(new T.Mesh(new T.PlaneGeometry(2,2),pm));
export function pinta(sc,esp=1){pm.uniforms.esp.value=esp;const bg=sc.background;R.setRenderTarget(A);R.render(sc,cam);
  sc.background=null;R.setClearColor(0,0);const esc=[];sc.traverse(o=>{if(o.isMesh&&o.userData.semtraco){esc.push([o,o.visible]);o.visible=false}});
  sc.overrideMaterial=nd;R.setRenderTarget(B);R.clear();R.render(sc,cam);sc.overrideMaterial=null;
  const vo=[];sc.traverse(o=>{if(o.isMesh){vo.push([o,o.material]);o.material=idm(Array.isArray(o.material)?o.material[0]:o.material)}});R.setRenderTarget(I);R.clear();R.render(sc,cam);vo.forEach(([o,m])=>o.material=m);esc.forEach(([o,v])=>o.visible=v);
  sc.background=bg;R.setRenderTarget(null);R.render(qs,qc)}
window.jpg=()=>R.domElement.toDataURL('image/jpeg',.96);
