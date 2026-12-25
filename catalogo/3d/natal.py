# Post de Natal: robô da VG com gorro e presentes. python3 natal.py lado amostras saida
import sys
from cenas import *
FUNDO="#0b4a33"
def gorro(pai):
    h=vazio((.03,-.01,1.40),(-6,9,0),pai); v=mat("gv","#d3202a",.75); b=mat("gb","#ffffff",.95)
    N=30;S=64;vs=[];fs=[]
    for i in range(N+1):
        t=i/N; r=.385*(1-t)**.85+.045; a=t*t*1.9            # a ponta cai para o lado
        cx=.42*(1-math.cos(a))*1.15; cz=.62*math.sin(min(a*.55+t*.75,1.5))
        for j in range(S):
            w=2*math.pi*j/S; vs.append((cx+r*math.cos(w)*math.cos(a*.8),r*math.sin(w)*.86,cz-r*math.cos(w)*math.sin(a*.8)))
    for i in range(N):
        for j in range(S): k=(j+1)%S; fs.append((i*S+j,i*S+k,(i+1)*S+k,(i+1)*S+j))
    fs.append(tuple(N*S+j for j in range(S))); obj("gorro",vs,fs,v,True,h)
    tx=bpy.data.textures.new("pelo","CLOUDS"); tx.noise_scale=.045
    def pelo(o,f):
        s=o.modifiers.new("s","SUBSURF"); s.levels=s.render_levels=2; d=o.modifiers.new("d","DISPLACE"); d.texture=tx; d.strength=f; d.mid_level=.5
    bpy.ops.mesh.primitive_torus_add(major_radius=.4,minor_radius=.088,major_segments=96,minor_segments=24); o=bpy.context.object; o.scale=(1,.87,.95); bpy.ops.object.shade_smooth(); o.data.materials.append(b); o.parent=h; pelo(o,.05)
    p=[vs[N*S+j] for j in range(S)]; c=[sum(x[k] for x in p)/S for k in range(3)]; o=bola(.115,b,(c[0]+.03,c[1],c[2]-.05),pai=h); pelo(o,.05)
def presente(loc,giro,l,h,cor,fita,laco=True):
    e=vazio(loc,(0,0,giro)); a=mat("p",cor,.45,coat=.2); f=mat("f",fita,.35,coat=.4)
    caixa(l,l,h,a,(0,0,h/2),.015,3,e); caixa(l*1.05,l*1.05,h*.2,a,(0,0,h*.93),.015,3,e)
    for w,d in ((.13*l,l*1.062),(l*1.062,.13*l)): caixa(w,d,h*1.045,f,(0,0,h*.522),.006,2,e)
    for s in (-1,1) if laco else ():
        t=l*.3; tubo([(0,0,h*1.03),(s*t*.6,-.02,h*1.03+t*.95),(s*t*1.45,-.03,h*1.03+t*.75),(s*t*1.2,-.02,h*1.03+t*.08),(0,0,h*1.04)],l*.045,f,e)
    if laco: bola(l*.075,f,(0,-.01,h*1.06),pai=e)
if __name__=="__main__":
    lado,am,saida=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
    limpa(); luz(FUNDO,.62,.5); chao(); r=robo((.28,0,0),-8,1.12); gorro(r)
    presente((-.98,-.1,0),16,.78,.62,"#ffcc00","#161616",False); presente((-.9,-.12,.665),-14,.46,.36,"#ffffff","#d3202a")
    camera((0,-8.6,2.0),(0,0,1.02),86); render(saida,lado,am)
