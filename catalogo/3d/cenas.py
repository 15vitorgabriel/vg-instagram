# Cenas 3D do catálogo. python3 cenas.py [nome|todas] [lado] [amostras]
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *
from telas import teclado
CORES={"agendamento":"#1f55c4","loja":"#ffcc00","processos":"#161616","atendimento":"#0f8f4f","site":"#f3f1ec"}
def notebook(arq,loc=(0,0,0),giro=0,abre=108,corpo="#c9cacc"):
    e=vazio(loc,(0,0,giro)); al=mat("al",corpo,.34,.92); pr=mat("pr","#101010",.5); tc=mat("tc","#1b1b1c",.42); bo=mat("bo","#060606",.25)
    placa("base",3.2,2.2,.1,.13,al,.035,.03,e)
    for x in (-1.3,1.3):
        for y in (-.85,.85): placa("pe",.3,.08,.036,.039,pr,0,.005,e,x=x,y=y)
    placa("leito",2.8,1.04,.004,.05,pr,.1335,.001,e,y=.42)
    for t,x,y,w,h in teclado(): placa("k",w,h,.018,.022,tc,.136,.006,e,4,x,y+.42,2)
    folha("letras",2.74,.98,papel("telas/letras.png",.6,True),.1546,e,y=.42)
    placa("trackpad",1.15,.72,.0025,.05,mat("tp",corpo,.22,.85),.1345,.001,e,y=-.56)
    d=vazio((0,1.07,.12),(180-abre,0,0),e)
    # tampa deitada para +Y; a tela olha para +Z
    placa("tampa",3.2,2.09,.055,.13,al,-.055,.022,d,y=1.045); placa("vidro",3.14,2.03,.004,.1,bo,-.001,.001,d,y=1.045)
    folha("tela",3.04,1.9,tela(arq,.12),.0036,d,y=1.065,r=.045)
    c=tubo([(-1.2,1.085,.115),(1.2,1.085,.115)],.045,pr,e); return e,d
def celular(arq,loc=(0,0,0),giro=0,inclina=8,esc=1,corpo="#3a3a3c",deita=0):
    e=vazio(loc,(0,0,giro)); e.scale=(esc,)*3; p=vazio((0,0,0),(90-inclina,0,deita),e)
    m=mat("ti",corpo,.3,.95); placa("corpo",.72,1.5,.085,.128,m,-.085,.02,p,y=.752); placa("vid",.7,1.48,.004,.118,mat("vd","#050505",.12),-.002,.0015,p,y=.752)
    folha("tela",.672,1.4577,tela(arq,.12),.0026,p,y=.752,r=.1)
    for y,h in ((1.13,.17),(.93,.17)): placa("b",.012,h,.03,.005,m,-.06,.003,p,x=-.364,y=y)
    placa("b",.012,.26,.03,.005,m,-.06,.003,p,x=.364,y=1.02); return e
def toldo(d,larg=3.36,n=11,c1="#ffffff",c2="#161616"):
    a=[mat("t1",c1,.7),mat("t2",c2,.7)]; w=larg/n; topo,frente,fundo=(2.62,2.2),.62,-.03
    for i in range(n):
        x0=-larg/2+i*w; v=[];f=[]; linha=[]
        for k in range(9):
            t=k/8; z=fundo+(frente-fundo)*t; y=topo[0]+(topo[1]-topo[0])*t-.05*math.sin(math.pi*t); linha.append((y,z))
        for y,z in linha: v+= [(x0,y,z),(x0+w,y,z)]
        for k in range(8): f.append((2*k,2*k+1,2*k+3,2*k+2))
        yb=topo[1]; m=len(v); arco=[(x0,yb-.13),]+[(x0+w/2-w/2*math.cos(math.pi*j/16),yb-.13-w/2*.75*math.sin(math.pi*j/16)) for j in range(1,16)]+[(x0+w,yb-.13)]
        v+=[(x,y,frente) for x,y in arco]; f.append(tuple([16]+list(range(m,len(v)))+[17]))
        o=obj("listra",v,f,a[i%2],False,d); s=o.modifiers.new("s","SOLIDIFY"); s.thickness=.022
    placa("fundo",larg,.62,.03,.01,a[1],-.06,.004,d,y=2.36)
def caixote(loc,giro,w=.95,h=.7,p=.75):
    e=vazio(loc,(0,0,giro)); caixa(w,p,h,mat("pap","#c49a6c",.85),(0,0,h/2),.012,3,e)
    caixa(.17,p+.006,h+.006,mat("fita","#e8dcc4",.4),(0,0,h/2),.012,3,e); f=vazio((0,-p/2-.0045,h*.5),(90,0,0),e); 
    folha("s",.34,.19,papel("telas/vg-preto.png",.8,True),0,f,x=-.27,y=-.16); return e
def produtos(n,loc,esc=1,giro=0):
    e=vazio(loc,(0,0,giro)); e.scale=(esc,)*3
    for o in produto(n): o.parent=e
    return e
def robo(loc,giro=0,esc=1):
    e=vazio(loc,(0,0,giro)); e.scale=(esc,)*3
    b=mat("b","#f4f4f2",.24,coat=.6); k=mat("k","#0c0c0d",.1,coat=1); y=mat("y","#ffcc00",.35,coat=.3); g=mat("g","#2b2b2d",.45); o=mat("o","#ffcc00",.6,emis=1); o.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value=(0,0,0,1); o.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value=0
    torno("c",[(0,.09),(.17,.09),(.26,.13),(.31,.26),(.3,.42),(.24,.56),(.15,.63),(0,.64)],b,pai=e)
    torno("p",[(0,.6),(.1,.6),(.1,.74),(0,.74)],g,pai=e)
    for x in (-.14,.14): bola(.13,g,(x,-.05,.055),(1,1.35,.45),e)
    h=vazio((0,0,.72),(-4,0,0),e); caixa(.96,.7,.7,b,(0,0,.35),.27,14,h); caixa(.76,.12,.46,k,(0,-.32,.35),.058,8,h)
    for x in (-.17,.17): tubo([(x-.075,-.386,.36),(x-.055,-.388,.445),(x+.055,-.388,.445),(x+.075,-.386,.36)],.023,o,h)
    tubo([(-.075,-.386,.265),(-.04,-.388,.225),(.04,-.388,.225),(.075,-.386,.265)],.016,o,h)
    for x in (-.5,.5): caixa(.13,.3,.32,y,(x,0,.35),.06,8,h)
    tubo([(.51,0,.45),(.545,0,.68),(.37,0,.79),(0,0,.765),(-.37,0,.79),(-.545,0,.68),(-.51,0,.45)],.036,g,h)
    tubo([(.53,-.08,.26),(.55,-.3,.1),(.42,-.46,.06),(.26,-.5,.09)],.018,g,h); bola(.045,g,(.25,-.5,.095),(1.3,1,1),h)
    v=vazio((0,-.318,.34),(90,0,0),e); folha("s",.24,.134,papel("telas/vg-preto.png",.6,True),0,v)
    # braço direito acenando, esquerdo apontando para o celular
    tubo([(.1,0,.44),(.3,0,.45),(.44,-.03,.42),(.56,-.09,.52),(.6,-.14,.72)],.062,b,e); bola(.098,y,(.6,-.15,.79),(1,.9,1),e)
    tubo([(-.1,0,.44),(-.28,0,.45),(-.42,-.04,.38),(-.52,-.12,.4),(-.62,-.18,.47)],.062,b,e); bola(.098,y,(-.67,-.2,.5),(1,.9,1),e)
    return e
def calendario(loc,giro=0,esc=1):
    e=vazio(loc,(0,0,giro)); e.scale=(esc,)*3; br=mat("br","#fbfbf9",.7); pt=mat("pt","#161616",.5); me=mat("me","#bfc0c2",.25,1)
    p=vazio((0,-.32,.0),(76,0,0),e); placa("base",1.16,1.3,.03,.03,pt,-.06,.006,p,y=.65)
    for i in range(4): placa("fl",1.08,1.176,.006,.012,br,-.03+i*.0075,.002,p,y=.66-.004*i)
    folha("fl",1.08,1.176,papel("telas/folhinha.png",.7),.0015,p,y=.648)
    t=vazio((0,.32,.0),(104,0,0),e); placa("tras",1.16,1.3,.03,.03,pt,0,.006,t,y=.65)
    for i in range(11):
        bpy.ops.mesh.primitive_torus_add(major_radius=.062,minor_radius=.0105,major_segments=40,minor_segments=12); o=bpy.context.object; bpy.ops.object.shade_smooth(); o.data.materials.append(me)
        o.rotation_euler=(0,math.pi/2,0); o.location=(-.5+i*.1,0,1.262); o.parent=e
    return e
def cena(n):
    limpa(); luz(CORES[n],.62 if n!="processos" else .7,.5); chao()
    if n=="site":
        notebook("telas/vg-note-logo.png",(-.25,.35,0),14); celular("telas/vg-cel.png",(1.36,-1.1,0),-14,9,1.22)
        for m in bpy.data.materials:  # telas pretas: sem reflexo, senão o celular vira mancha no notebook
            if m.name.startswith("tela"): m.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value=0
        camera((.1,-9.2,3.1),(.12,0,1.5),70)
    if n=="loja":
        e,d=notebook("telas/loja.png",(-.3,.4,0),-10); toldo(d); celular("telas/pedido.png",(-1.72,-1.1,0),12,9,1.12)
        caixote((1.75,-.55,0),-16); produtos("vaso",(1.95,-.6,.7),.62); produtos("garrafa",(1.5,-.5,.7),.62)
        camera((.0,-9.4,3.0),(.03,0,1.74),64)
    if n=="processos":
        notebook("telas/auto.png",(.35,.1,0),-24,106,"#d3d4d6"); camera((-.5,-7.4,2.7),(.34,0,1.44),67)
    if n=="atendimento":
        celular("telas/wpp.png",(-.6,.05,0),10,7,1.6); robo((.96,-.35,0),-12,1.16); camera((.1,-8.6,2.0),(.12,0,1.6),81)
    if n=="agendamento":
        calendario((.62,.45,0),-16,1.32); celular("telas/agenda.png",(-.62,-.45,0),12,8,1.42); camera((.1,-8.6,2.4),(.08,0,1.34),86)
if __name__=="__main__":
    q=sys.argv[1] if len(sys.argv)>1 else "todas"; lado=int(sys.argv[2]) if len(sys.argv)>2 else 1600; am=int(sys.argv[3]) if len(sys.argv)>3 else 128
    for n in (CORES if q=="todas" else q.split(",")): cena(n); render(f"{'final' if lado>1000 else 'teste'}-{n}.png",lado,am)
