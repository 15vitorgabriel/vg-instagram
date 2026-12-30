from gente import *
import numpy as np
# ---------- esposa
w=prepara(pessoa('esposa',(0,.54,.30,.42,.47),(.1,.8,.1),alvos={'torso-scale-horiz-decr':.55},expr={'eye-left-slit':.35,'eye-right-slit':.35,'eyebrows-left-inner-up':.5,'eyebrows-right-inner-up':.5,'mouth-compression':.3},pele='#cf9a7a'))
olhos(w,'#3b2416',dx=.0,dz=-.12);sobran(w,'#2a1713',.021,.006,-.4,.0036)
HC='#3a231c';cabelo(w,HC,'curto',vol=.012,n=0,mecha=.008);coque(w,HC)
mechas(w,HC,[[(-.055,-.005,.062),(-.074,-.004,.03),(-.080,.0,-.02),(-.072,-.002,-.07)],[(.058,.0,.060),(.076,.002,.02),(.080,.006,-.03),(.074,.0,-.085)],[(.050,-.008,.066),(.070,-.012,.035),(.077,-.010,.0)]])
faixa(w,'labio',lambda c,g:g.get('lips',0)>0,'#a65a52',.0006)
RO='#d9a441';camisa(w,RO,manga=.93,gola=False,q=.010,barra=-.05);calca(w,'#39405e',.008,topo=.0)
rb=w['rig'].data.bones
fecha(w)
w['rig'].location=(-.80,2.26,0);w['rig'].rotation_euler=(0,0,.26);C.view_layer.update()
aponta(w,'spine_03',(.03,.02,1));aponta(w,'head',(.10,-.10,1))
Zc=rb['spine_03'].head_local.z
M=w['rig'].matrix_world
Q=M.to_3x3()
braco(w,'r',V((-1.235,2.44,1.20)),cot=(-.5,-.2,-1),mao=(-.12,.25,1),palma=(-.35,1,0));dedos(w,'r',.18,.1)
braco(w,'l',M@V((.245,-.09,Zc-.44)),cot=Q@V((.35,.6,-.4)),mao=Q@V((.03,-.10,-1)),palma=Q@V((-1,.1,0)));dedos(w,'l',.35,.1)
# ---------- você: só braços e mãos
e=prepara(pessoa('eu',(1,.5,.5,.45,.55),(0,1,0),pele='#c48a68'));olhos(e);camisa(e,'#4b5d78',manga=.96,gola=False,q=.022);fecha(e,True)
for o in e['olho']:bpy.data.objects.remove(o)
hz=e['rig'].data.bones['head'].head_local.z
e['rig'].location=(.05,-.10,1.12-hz);e['rig'].rotation_euler=(0,0,math.pi);C.view_layer.update()
# ---------- notebook quase fechando
AB=math.radians(52);LX,LY=.07,.55
caixa((.34,.235,.016),(LX,LY,.752),'#8f98a8',bev=.004);caixa((.30,.11,.002),(LX,LY+.045,.761),'#23262f');caixa((.10,.065,.002),(LX,LY-.065,.761),'#737c8d')
hg=V((LX,LY+.118,.762));dt=V((0,-math.cos(AB),math.sin(AB)));nt=V((0,-math.sin(AB),-math.cos(AB)))
def tampa(u,k):return hg+dt*u+nt*k
rx=-(math.pi/2-AB)
def placa(dim,u,k,cor,emi=0,bev=0):
    bpy.ops.mesh.primitive_cube_add(size=1);o=C.object;o.data.materials.append(mat(cor,emi));X=V((1,0,0));R=Matrix((X,nt,dt)).transposed().to_4x4();o.matrix_world=Matrix.Translation(tampa(u,k))@R@Matrix.Diagonal((*dim,1));return o
placa((.34,.008,.228),.114,-.004,'#8f98a8');placa((.322,.001,.206),.116,.0004,'#0c0f18')
hx=.157;tela([tampa(.214,.0022)+V((-hx,0,0)),tampa(.214,.0022)+V((hx,0,0)),tampa(.018,.0022)+V((hx,0,0)),tampa(.018,.0022)+V((-hx,0,0))],'video11.png',1.15)
topo=tampa(.228,-.004)
braco(e,'r',topo+V((.075,-.115,.055)),cot=(.7,-.3,-1),mao=(-.10,1,-.22),palma=(0,-.15,-1));dedos(e,'r',[.32,.36,.40,.42],.1)
braco(e,'l',V((-.13,.36,.785)),cot=(-.7,-.2,-1),mao=(.30,1,-.05),palma=(.1,0,-1));dedos(e,'l',[.35,.4,.45,.5],.1)
# ---------- cozinha
caixa((1.5,.95,.04),(0,.82,.722),'#8a5f42',bev=.008)
P='#5d6f86'
caixa((2.6,.12,2.8),(-2.62,2.75,1.4),P);caixa((4.2,.12,2.8),(1.78,2.75,1.4),P);caixa((1.0,.12,.72),(-.82,2.75,2.44),P)
for x in(-1.30,-.34):caixa((.09,.18,2.1),(x,2.74,1.05),'#c7b493')
caixa((1.05,.18,.09),(-.82,2.74,2.12),'#c7b493');caixa((9,9,.05),(0,3,-.025),'#6a5a55')
caixa((3,.1,2.8),(-.9,4.6,1.4),'#d2ab7c');caixa((.5,.03,.66),(-1.02,4.53,1.55),'#7a5136');caixa((.42,.035,.58),(-1.02,4.525,1.55),'#d8c7a3')
caixa((.72,.68,1.86),(.62,2.38,.93),'#a9b7c0',bev=.03);caixa((.70,.012,.01),(.62,2.035,1.28),'#56646e');caixa((.025,.05,.34),(.33,2.0,1.52),'#dfe6ea',bev=.01);caixa((.025,.05,.42),(.33,2.0,.98),'#dfe6ea',bev=.01)
for (x,z,c,r) in((.62,1.60,'#e6b04a',.1),(.80,1.52,'#7fb7a6',-.15),(.70,1.40,'#e8e0cc',.05)):caixa((.11,.004,.13),(x,2.035,z),c,(0,r,0))
caixa((2.4,.62,.88),(2.25,2.42,.44),'#7d8f8a');caixa((2.46,.68,.05),(2.25,2.40,.905),'#cfc7b6')
for i in range(3):caixa((.54,.02,.70),(1.42+i*.58,2.10,.46),'#8d9f99',bev=.006);caixa((.02,.03,.14),(1.62+i*.58,2.08,.66),'#d9d2c2')
caixa((1.1,.06,.9),(2.05,2.70,1.62),'#0f1a38');[caixa((.05,.09,.98),(x,2.68,1.62),'#c7b493') for x in(1.5,2.05,2.6)];[caixa((1.15,.09,.05),(2.05,2.68,z),'#c7b493') for z in(1.15,2.10)]
def roda(r,h,pos,cor,r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=r,radius2=r2 or r,depth=h,location=pos);o=C.object;o.data.materials.append(mat(cor));smooth(o);m=o.modifiers.new('b','BEVEL');m.width=.004;m.segments=2;return o
roda(.036,.09,(-.44,.84,.787),'#d99a3a',.042);roda(.037,.003,(-.44,.84,.8315),'#3a2318');bpy.ops.mesh.primitive_torus_add(location=(-.485,.84,.79),rotation=(math.pi/2,0,0),major_radius=.024,minor_radius=.006);C.object.data.materials.append(mat('#d99a3a'));smooth(C.object)
roda(.03,.20,(1.35,2.38,1.03),'#5f8f80');roda(.10,.14,(2.6,2.4,1.0),'#c9824a',.11)
caixa((.21,.29,.002),(.42,.62,.743),'#e9e2d0',(0,0,-.25))
roda(.16,.18,(.1,1.15,2.05),'#c08a3a',.05);roda(.006,.7,(.1,1.15,2.45),'#2b2b33')
# ---------- luz
mundo('#5a74b8',.13)
luz('AREA',(-.9,3.9,2.45),(-.85,2.3,.9),62,'#ffc98a',.5);luz('AREA',(-1.5,3.3,1.9),(-.8,2.4,1.3),16,'#ffd9a8',.4)
luz('AREA',tampa(.115,.03),tampa(.0,.2)+V((0,-.3,.1)),4.6,'#8fd0ff',.2)
luz('AREA',(2.2,.5,2.5),(.2,2.2,.9),15,'#7f9fff',.6);luz('AREA',(.35,.75,1.55),(-.80,2.26,1.40),16,'#c4dcff',.22)
luz('AREA',(-.15,.15,1.75),(.18,.62,.95),2.2,'#ffd3a3',.25)
camera((.02,-.12,1.25),(-.13,1.0,1.005),26)
import sys
W=int(sys.argv[1]) if len(sys.argv)>1 else 960
render('cozinha',W,W*9//16,int(sys.argv[2]) if len(sys.argv)>2 else 24)
