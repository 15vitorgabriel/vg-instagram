import bpy, math, os
from mathutils import Vector, Matrix
AQUI=os.path.dirname(os.path.abspath(__file__))
def lin(h):
    h=h.lstrip("#"); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
def limpa():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine="CYCLES"; s.cycles.device="CPU"; s.view_settings.view_transform="Standard"; s.view_settings.look="None"
    s.render.film_transparent=True; s.cycles.use_denoising=True; s.cycles.max_bounces=8; s.cycles.transparent_max_bounces=12
def mat(nome,cor,rough=.45,metal=0,coat=0,emis=0,spec=.5):
    m=bpy.data.materials.new(nome); m.use_nodes=True; b=m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value=lin(cor); b.inputs["Roughness"].default_value=rough; b.inputs["Metallic"].default_value=metal
    b.inputs["Coat Weight"].default_value=coat; b.inputs["Coat Roughness"].default_value=.06; b.inputs["Specular IOR Level"].default_value=spec
    if emis: b.inputs["Emission Color"].default_value=lin(cor); b.inputs["Emission Strength"].default_value=emis
    return m
def tela(arq,reflexo=.25,alfa=False):
    m=bpy.data.materials.new("tela"); m.use_nodes=True; t=m.node_tree; b=t.nodes["Principled BSDF"]
    i=t.nodes.new("ShaderNodeTexImage"); i.image=bpy.data.images.load(os.path.join(AQUI,arq)); i.interpolation="Cubic"
    b.inputs["Base Color"].default_value=(0,0,0,1); b.inputs["Roughness"].default_value=.12; b.inputs["Specular IOR Level"].default_value=reflexo
    t.links.new(i.outputs["Color"],b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value=1
    if alfa: t.links.new(i.outputs["Alpha"],b.inputs["Alpha"])
    return m
def papel(arq,rough=.8,alfa=False):
    m=bpy.data.materials.new("papel"); m.use_nodes=True; t=m.node_tree; b=t.nodes["Principled BSDF"]
    i=t.nodes.new("ShaderNodeTexImage"); i.image=bpy.data.images.load(os.path.join(AQUI,arq)); b.inputs["Roughness"].default_value=rough; b.inputs["Specular IOR Level"].default_value=.2
    t.links.new(i.outputs["Color"],b.inputs["Base Color"])
    if alfa: t.links.new(i.outputs["Alpha"],b.inputs["Alpha"])
    return m
def obj(nome,v,f,m=None,suave=True,pai=None):
    me=bpy.data.meshes.new(nome); me.from_pydata(v,[],f); me.validate(); me.update()
    o=bpy.data.objects.new(nome,me); bpy.context.collection.objects.link(o)
    if m: me.materials.append(m)
    if suave:
        for p in me.polygons: p.use_smooth=True
    if pai: o.parent=pai
    return o
def cantos(w,h,r,n=12):
    p=[]
    for cx,cy,a in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(n+1):
            t=math.radians(a+90*i/n); p.append((cx+r*math.cos(t),cy+r*math.sin(t)))
    return p
def placa(nome,w,h,e,r,m,z=0,bisel=.01,pai=None,n=12,x=0,y=0,seg=4):
    """placa deitada no plano XY, de z até z+e, cantos r"""
    pts=cantos(w,h,r,n); perfil=[]
    b=min(bisel,e/2-1e-5)
    for i in range(seg+1):
        a=math.pi/2*i/seg; perfil.append((b-b*math.sin(a), b-b*math.cos(a)))
    aneis=[(ins,z+dz) for ins,dz in perfil]+[(ins,z+e-dz) for ins,dz in reversed(perfil)]
    v=[];k=len(pts)
    for ins,zz in aneis:
        for (px,py) in cantos(w-2*ins,h-2*ins,max(r-ins,1e-4),n): v.append((px+x,py+y,zz))
    f=[]
    for a in range(len(aneis)-1):
        for i in range(k): j=(i+1)%k; f.append((a*k+i,a*k+j,(a+1)*k+j,(a+1)*k+i))
    f.append(tuple(reversed(range(k)))); f.append(tuple((len(aneis)-1)*k+i for i in range(k)))
    o=obj(nome,v,f,m,True,pai)
    for p in o.data.polygons[-2:]: p.use_smooth=False
    return o
def folha(nome,w,h,m,z=0,pai=None,x=0,y=0,r=None):
    """plano com UV 0..1, virado para +Z; r = canto arredondado"""
    if r: pts=cantos(w,h,r,16)
    else: pts=[(w/2,h/2),(-w/2,h/2),(-w/2,-h/2),(w/2,-h/2)]
    o=obj(nome,[(a+x,b+y,z) for a,b in pts],[tuple(range(len(pts)))],m,False,pai)
    u=o.data.uv_layers.new(name="uv")
    for l in o.data.loops:
        a,b=pts[l.vertex_index]; u.data[l.index].uv=(a/w+.5,b/h+.5)
    return o
def torno(nome,perfil,m,seg=96,pai=None,suave=True):
    v=[];f=[];n=len(perfil)
    for i in range(seg):
        a=2*math.pi*i/seg
        for r,z in perfil: v.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(seg):
        j=(i+1)%seg
        for k in range(n-1): f.append((i*n+k,j*n+k,j*n+k+1,i*n+k+1))
    o=obj(nome,v,f,m,suave,pai)
    mod=o.modifiers.new("s","SUBSURF"); mod.levels=mod.render_levels=2
    return o
def bola(r,m,loc=(0,0,0),esc=(1,1,1),pai=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=64,ring_count=32,location=loc); o=bpy.context.object; o.scale=esc
    bpy.ops.object.shade_smooth(); o.data.materials.append(m)
    if pai: o.parent=pai
    return o
def caixa(w,d,h,m,loc=(0,0,0),bisel=.1,seg=8,pai=None,sub=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc); o=bpy.context.object; o.scale=(w,d,h); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    b=o.modifiers.new("b","BEVEL"); b.width=bisel; b.segments=seg; b.limit_method="NONE"; bpy.ops.object.shade_smooth(); o.data.materials.append(m)
    if pai: o.parent=pai
    return o
def tubo(pts,r,m,pai=None,fecha=False,res=8):
    c=bpy.data.curves.new("t","CURVE"); c.dimensions="3D"; c.bevel_depth=r; c.bevel_resolution=res; c.use_fill_caps=True; c.resolution_u=24
    s=c.splines.new("NURBS" if len(pts)>2 else "POLY"); s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=(*q,1)
    if len(pts)>2: s.use_endpoint_u=True; s.order_u=min(4,len(pts))
    s.use_cyclic_u=fecha
    o=bpy.data.objects.new("t",c); bpy.context.collection.objects.link(o); c.materials.append(m)
    if pai: o.parent=pai
    return o
def vazio(loc=(0,0,0),rot=(0,0,0),pai=None):
    o=bpy.data.objects.new("e",None); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]
    if pai: o.parent=pai
    return o
def chao(z=0):
    m=mat("chao","#ffffff",.9); o=obj("chao",[(-40,-40,z),(40,-40,z),(40,40,z),(-40,40,z)],[(0,1,2,3)],m,False); o.is_shadow_catcher=True; return o
def area(loc,alvo,tam,forca,cor="#ffffff",tamy=None):
    l=bpy.data.lights.new("l","AREA"); l.energy=forca; l.size=tam; l.color=lin(cor)[:3]
    if tamy: l.shape="RECTANGLE"; l.size_y=tamy
    o=bpy.data.objects.new("l",l); bpy.context.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(alvo)-Vector(loc)).to_track_quat("-Z","Y").to_euler(); return o
def luz(fundo,f=1,mundo=.55):
    """mundo: branco em cima, cor do fundo embaixo (rebate da cor do cenário nos objetos)"""
    w=bpy.data.worlds.new("w"); bpy.context.scene.world=w; w.use_nodes=True; t=w.node_tree; bg=t.nodes["Background"]
    g=t.nodes.new("ShaderNodeNewGeometry"); s=t.nodes.new("ShaderNodeSeparateXYZ"); r=t.nodes.new("ShaderNodeValToRGB"); mr=t.nodes.new("ShaderNodeMapRange")
    t.links.new(g.outputs["Incoming"],s.inputs[0]); t.links.new(s.outputs["Z"],mr.inputs[0]); mr.inputs[1].default_value=1; mr.inputs[2].default_value=-1
    t.links.new(mr.outputs[0],r.inputs[0]); r.color_ramp.elements[0].position=.42; r.color_ramp.elements[0].color=lin(fundo); r.color_ramp.elements[1].position=.62; r.color_ramp.elements[1].color=(1,1,1,1)
    t.links.new(r.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=mundo
    area((-5,-3.5,7.5),(0,0,.6),3.2,620*f); area((6,-2,4),(0,0,.8),4,160*f); area((1,6,5),(0,0,1),4,240*f)
def camera(loc,alvo,lente=60,desl=(0,0),orto=None):
    c=bpy.data.cameras.new("c"); c.lens=lente; c.shift_x,c.shift_y=desl
    if orto: c.type="ORTHO"; c.ortho_scale=orto
    o=bpy.data.objects.new("c",c); bpy.context.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(alvo)-Vector(loc)).to_track_quat("-Z","Y").to_euler(); bpy.context.scene.camera=o; return o
def render(arq,lado=1600,am=96,fundo=None):
    s=bpy.context.scene; s.render.resolution_x=s.render.resolution_y=lado; s.cycles.samples=am; s.cycles.adaptive_threshold=.02
    s.render.image_settings.file_format="PNG"; s.render.image_settings.color_mode="RGBA"; s.render.filepath=os.path.join(AQUI,arq)
    bpy.ops.render.render(write_still=True)
    if fundo:
        from PIL import Image
        i=Image.open(os.path.join(AQUI,arq)).convert("RGBA"); b=Image.new("RGBA",i.size,fundo); b.alpha_composite(i); b.convert("RGB").save(os.path.join(AQUI,arq))

# ---------- produtos ----------
def produto(n,pai=None):
    if n=="garrafa":
        a=torno("g",[(0,0),(.27,0),(.3,.02),(.3,.05),(.3,.8),(.29,.9),(.2,1.02),(.15,1.08),(.15,1.12),(0,1.12)],mat("g","#2f6b57",.38),pai=pai)
        b=torno("t",[(0,1.12),(.165,1.12),(.17,1.14),(.17,1.3),(.155,1.32),(0,1.32)],mat("t","#d8b48a",.5),pai=pai); return [a,b]
    if n=="caneca":
        m=mat("c","#f6f3ec",.22,coat=.5); a=torno("c",[(0,0),(.3,0),(.34,.02),(.35,.06),(.35,.68),(.345,.7),(.32,.7),(.315,.68),(.315,.1),(.28,.06),(0,.06)],m,pai=pai)
        b=tubo([(.33,0,.56),(.5,0,.6),(.6,0,.46),(.58,0,.26),(.46,0,.14),(.33,0,.18)],.042,m,pai); return [a,b]
    if n=="vaso":
        m=mat("v","#c4623f",.7); a=torno("v",[(0,0),(.2,0),(.24,.02),(.4,.28),(.44,.5),(.36,.76),(.2,.92),(.15,1.02),(.2,1.14),(.18,1.15),(.12,1.02),(.14,.92),(0,.8)],m,pai=pai); return [a]
    if n=="vela":
        a=torno("v",[(0,0),(.31,0),(.34,.02),(.34,.06),(.34,.52),(.33,.54),(.3,.54),(.3,.44),(0,.44)],mat("v","#5b4a78",.3,coat=.4),pai=pai)
        b=torno("p",[(0,.46),(.29,.46),(.29,.44)],mat("p","#f3e9d6",.6),pai=pai); c=tubo([(0,0,.45),(.01,0,.53),(.03,0,.58)],.01,mat("f","#222222",.9),pai); return [a,b,c]
    if n=="luminaria":
        k=mat("k","#1d3557",.4); a=torno("b",[(0,0),(.27,0),(.3,.015),(.3,.05),(.27,.07),(.03,.08),(.025,.2),(.025,.85),(0,.85)],k,pai=pai)
        b=torno("c",[(.16,1.25),(.18,1.25),(.44,.8),(.45,.78),(.43,.78),(.16,1.24),(0,1.25)],k,pai=pai); c=bola(.12,mat("l","#fff1c9",.3,emis=2.2),(0,0,.86),pai=pai); return [a,b,c]
    if n=="tigela":
        m=mat("t","#e0a92e",.3,coat=.4); a=torno("t",[(0,0),(.18,0),(.2,.02),(.2,.06),(.4,.2),(.52,.44),(.53,.5),(.51,.5),(.49,.45),(.38,.24),(.18,.1),(0,.09)],m,pai=pai); return [a]
