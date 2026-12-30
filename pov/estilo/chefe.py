from gente import *
import sys
def homem(nome,macro,race,pele,expr,cab,cor,iris,alvos={}):
    p=prepara(pessoa(nome,macro,race,alvos=alvos,expr=expr,pele=pele));olhos(p,iris);return p
c=homem('chefe',(1,.70,.45,.70,.55),(0,1,0),'#cf9675',{'mouth-corner-puller':.75,'mouth-open':.30,'mouth-elevation':.2,'eyebrows-left-up':.7,'eyebrows-right-up':.7,'eye-left-opened-up':.3,'eye-right-opened-up':.3},0,0,'#3d5a5e')
e=V(c['olho'][0]['c']);G='#b9b2a8'
for o in c['olho']:o.rotation_quaternion=V((.32,-1,-.12)).to_track_quat('Z','Y')
sobran(c,'#7d746a',.030,.007,0,.0056);cabelo(c,G,'curto',vol=.020,n=0,frente=.008,mecha=.024)
faixa(c,'barba',lambda q,g:g.get('head',0)>.5 and g.get('body',0)>0 and g.get('lips',0)==0 and q.y<e.y+.088 and e.z-.155<q.z<e.z-.052-.10*max(0,.052-abs(q.x))-.25*max(0,.045-abs(q.x))*(abs(q.x)>.012),'#a89a8c',.0012,3)
faixa(c,'labio',lambda q,g:g.get('lips',0)>0,'#a8655a',.0006)
camisa(c,'#7fa6bd',q=.012,corgola='#8fb4c9');calca(c,'#2b3048');fecha(c)
def colega(nome,mac,race,pele,expr,cor,hc,pos,ry,tipo='curto',olh=(0,0)):
    p=prepara(pessoa(nome,mac,race,expr=expr,pele=pele));olhos(p);sobran(p,hc,.024,.006,0,.0042);cabelo(p,hc,'curto',vol=.018,n=0,mecha=.02)
    if tipo=='coque':coque(p,hc)
    faixa(p,'labio',lambda q,g:g.get('lips',0)>0,'#8a4a44',.0006);camisa(p,cor,gola=tipo!='coque',q=.013);calca(p,'#3a3f55');fecha(p);p['rig'].location=pos;p['rig'].rotation_euler=(0,0,ry);C.view_layer.update();return p
H=e.z
c['rig'].location=(-.02,.0,0);c['rig'].rotation_euler=(0,0,.10);C.view_layer.update();aponta(c,'spine_03',(.05,-.10,1));aponta(c,'neck_01',(.04,-.28,1));aponta(c,'head',(.10,-.05,1))
# celular na mão direita (esquerda da tela)
pc=V((-.215,-.40,H-.10));dz=V((.10,-.18,1)).normalized();dn=V((.42,-.9,-.12));dn=(dn-dz*dn.dot(dz)).normalized();dx=dz.cross(dn)*-1
R=Matrix((dx,dn,dz)).transposed().to_4x4()
def cx(dim,off,cor,emi=0,bev=0):
    bpy.ops.mesh.primitive_cube_add(size=1);o=C.object;o.data.materials.append(mat(cor,emi));o.scale=dim;bpy.ops.object.transform_apply(scale=True)
    if bev:m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=4
    o.matrix_world=Matrix.Translation(pc+dx*off[0]+dn*off[1]+dz*off[2])@R
    return o
cx((.078,.009,.160),(0,0,0),'#191c26',bev=.004)
s=1 if dx.x>0 else -1
def q(a,b):return pc+dx*(s*a)+dn*.0052+dz*b
tela([q(-.035,.074),q(.035,.074),q(.035,-.074),q(-.035,-.074)],'cel19.png',1.1)
braco(c,'r',pc-dz*.118-dn*.070+dx*(-s*.036),cot=(-.8,.2,-1),mao=dz*1+dn*.12+dx*(s*.16),palma=dn+dx*(s*.25));dedos(c,'r',[.16,.18,.22,.28],.1)
braco(c,'l',(.27,-.22,H-.58),cot=(.6,.4,-1),mao=(-.5,-.7,.35),palma=(-.3,.1,1));dedos(c,'l',.3)
colega('ana',(0,.52,.45,.42,.5),(.0,.1,.9),'#7a4b34',{'mouth-open':.25,'eyebrows-left-up':.8,'eyebrows-right-up':.8,'mouth-corner-puller':.4},'#3f8f86','#1d1412',(.55,.62,-.02),-.45,'coque')
colega('leo',(1,.5,.5,.4,.62),(.9,.1,0),'#d7a583',{'mouth-corner-puller':.6,'eyebrows-left-up':.6,'eyebrows-right-up':.6},'#c96f3a','#171418',(-.98,.95,-.03),.62)
# sala
caixa((8,.1,4),(0,2.6,1.6),'#7e97a0');caixa((8,.12,1.0),(0,2.55,.5),'#4c6672')
for x in(-1.9,.15,2.2):
    caixa((1.45,.04,1.25),(x,2.53,1.95),'#ffe9c4',emi=1.0)
    for a in(-.74,0,.74):caixa((.07,.10,1.35),(x+a,2.50,1.95),'#e8dcc4')
    for a in(1.31,2.6):caixa((1.62,.12,.09),(x,2.50,a),'#e8dcc4')
mundo('#9db4d6',.30)
luz('AREA',(1.7,-.9,H+.75),(0,0,H-.05),46,'#ffd9a6',.45);luz('AREA',(-1.5,1.3,H+.5),(0,0,H-.05),30,'#ffcf94',.4);luz('AREA',(-1.6,-1.2,H-.2),(0,0,H-.1),7,'#86a8ff',.6);luz('AREA',(0,1.2,3.2),(0,2.4,1),40,'#ffe3bd',1.5)
camera((.10,-1.28,H-.03),(-.03,0,H-.12),40)
W=int(sys.argv[1]) if len(sys.argv)>1 else 960
render('chefe',W,W*9//16,int(sys.argv[2]) if len(sys.argv)>2 else 24)
