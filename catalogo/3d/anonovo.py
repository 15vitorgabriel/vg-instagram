# Post de Ano Novo: robô da VG em cima do 2027. python3 anonovo.py lado amostras saida
import sys, random, os
from cenas import *
FUNDO="#1b3f9c"
def fonte():
    f="/tmp/it800.ttf"
    if not os.path.exists(f):
        from fontTools.ttLib import TTFont
        from fontTools.varLib import instancer
        t=TTFont(os.path.join(AQUI,"../../fonts/inter-tight-latin-wght-normal.woff2")); t.flavor=None; instancer.instantiateVariableFont(t,{"wght":850},inplace=True); t.save(f)
    return bpy.data.fonts.load(f)
def numeros(txt,larg,m):
    c=bpy.data.curves.new("n","FONT"); c.body=txt; c.font=fonte(); c.size=1.6; c.extrude=.2; c.bevel_depth=.022; c.bevel_resolution=5; c.space_character=.97; c.align_x="CENTER"; c.resolution_u=24
    o=bpy.data.objects.new("n",c); bpy.context.collection.objects.link(o); c.materials.append(m); o.rotation_euler=(math.pi/2,0,0); bpy.context.view_layer.update()
    k=larg/o.dimensions.x; o.scale=(k,)*3; bpy.context.view_layer.update()
    zs=[(o.matrix_world@Vector(b)).z for b in o.bound_box]; o.location.z=-min(zs); return max(zs)-min(zs)
def chapeu(pai):
    h=vazio((.02,-.01,1.40),(-5,11,0),pai); cs=[mat("c1","#ffcc00",.5),mat("c2","#ffffff",.6)]; n=7;H=.74;R=.31
    for i in range(n):
        a,b=i/n,(i+1)/n; torno("f",[(R*(1-a)+.004,H*a),(R*(1-b)+.004,H*b)],cs[i%2],pai=h)
    torno("aba",[(R-.02,-.02),(R+.035,-.02),(R+.035,.02),(R-.02,.02)],cs[1],pai=h)
    tx=bpy.data.textures.new("pelo","CLOUDS"); tx.noise_scale=.04
    p=bola(.095,mat("pp","#ffffff",.95),(0,0,H+.03),pai=h); s=p.modifiers.new("s","SUBSURF"); s.render_levels=1; d=p.modifiers.new("d","DISPLACE"); d.texture=tx; d.strength=.06; d.mid_level=.5
def confete(q,semente,livre):
    random.seed(semente); ms=[mat("a",c,.55) for c in ("#ffcc00","#ffcc00","#ffffff","#ffffff","#161616","#7fb0ff")]; k=0
    while k<q:
        x,z,y=random.uniform(-2.15,2.15),random.uniform(1.25,3.75),random.uniform(-.7,1.0)
        if livre(x,z): continue
        k+=1; w,h=random.uniform(.05,.075),random.uniform(.1,.17); m=random.choice(ms); c=random.uniform(-3,3); vs=[];fs=[]
        for i in range(9):
            t=(i/8-.5)*h; vs+=[(-w/2,t,c*t*t),(w/2,t,c*t*t)]
        fs=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(8)]; o=obj("cf",vs,fs,m,True); o.location=(x,y,z); o.rotation_euler=[random.uniform(0,6.28) for _ in range(3)]
if __name__=="__main__":
    lado,am,saida=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
    limpa(); luz(FUNDO,.62,.5); chao(); alt=numeros("2027",3.2,mat("num","#ffcc00",.32,coat=.5)); print("altura",alt)
    r=robo((.62,.0,alt-.012),-10,1.06); chapeu(r)
    confete(120,11,lambda x,z:(x<.3 and z>2.75) or (-.12<x<1.32 and z<3.75))
    camera((0,-10.2,2.6),(0,0,1.72),84); render(saida,lado,am)
