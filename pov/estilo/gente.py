# Pessoas do canal POV: corpo (CC0, MakeHuman), roupa, cabelo, expressão e pose feitos aqui.
import sys,math,random,glob,os
import bpy,bmesh,addon_utils
from mathutils import Vector as V,Matrix,noise
bpy.ops.wm.read_factory_settings(use_empty=True)
addon_utils.enable("bl_ext.user_default.mpfb",default_set=True)
from bl_ext.user_default.mpfb.services.humanservice import HumanService as HS
from bl_ext.user_default.mpfb.services.targetservice import TargetService as TS
DT='/home/claude/humanos/mpfb2/src/mpfb/data/targets/'
C=bpy.context;S=C.scene
def hexa(h):
    h=h.lstrip('#');return tuple(((int(h[i:i+2],16)/255)**2.2) for i in(0,2,4))+(1,)
_m={}
def mat(c,emi=0,tex=None):
    k=(c,emi)
    if k in _m:return _m[k]
    m=bpy.data.materials.new(str(k));m.use_nodes=True;n=m.node_tree;n.nodes.clear();o=n.nodes.new('ShaderNodeOutputMaterial')
    b=n.nodes.new('ShaderNodeEmission' if emi else 'ShaderNodeBsdfDiffuse');b.inputs['Color'].default_value=hexa(c)
    if emi:b.inputs['Strength'].default_value=emi
    n.links.new(b.outputs[0],o.inputs[0]);_m[k]=m;return m
def smooth(o):
    for p in o.data.polygons:p.use_smooth=True
def alvo(b,nome,w,race='caucasian'):
    f=glob.glob(DT+f'**/{nome}.target.gz',recursive=True);f=[x for x in f if '/units/' not in x or f'/{race}/' in x]
    if not f:print('SEM ALVO',nome);return
    TS.load_target(b,f[0],weight=w)
def pessoa(nome,macro,race=(0,1,0),alvos={},expr={},pele='#c98f6b'):
    g,a,mu,we,he=macro;r=dict(asian=race[0],caucasian=race[1],african=race[2]);rc=max(r,key=r.get)
    b=HS.create_human(macro_detail_dict=dict(gender=g,age=a,muscle=mu,weight=we,proportions=.6,height=he,cupsize=.5,firmness=.5,race=r))
    for k,w in {**alvos,**expr}.items():alvo(b,k,w,rc)
    rig=HS.add_builtin_rig(b,'game_engine');b.name=nome;rig.name=nome+'.rig'
    b.data.materials.clear();b.data.materials.append(mat(pele));smooth(b)
    return dict(b=b,rig=rig,nome=nome,pele=pele)
def grupos(o):
    n={g.index:g.name for g in o.vertex_groups};return [{n[g.group]:g.weight for g in v.groups} for v in o.data.vertices]
def _fixa(o):
    # junta os alvos numa malha só
    if o.data.shape_keys:
        C.view_layer.objects.active=o;o.shape_key_add(name='mix',from_mix=True);k=o.data.shape_keys.key_blocks
        co=[p.co.copy() for p in k['mix'].data];o.shape_key_clear()
        for v,c in zip(o.data.vertices,co):v.co=c
def copia(p,nome,cond,cor):
    b=p['b'];o=b.copy();o.data=b.data.copy();o.name=p['nome']+'.'+nome;C.collection.objects.link(o)
    for m in list(o.modifiers):
        if m.type!='ARMATURE':o.modifiers.remove(m)
    G=p['G'];bm=bmesh.new();bm.from_mesh(o.data);bm.verts.ensure_lookup_table()
    k=[cond(v.co,G[v.index]) for v in bm.verts];bmesh.ops.delete(bm,geom=[f for f in bm.faces if not all(k[v.index] for v in f.verts)],context='FACES')
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');bm.to_mesh(o.data);bm.free();o.data.materials.clear();o.data.materials.append(mat(cor));smooth(o);return o
TR={'spine_01','spine_02','spine_03','clavicle_l','clavicle_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','pelvis','Root','breast_l','breast_r'}
def dom(g,s):return sum(w for k,w in g.items() if k in s)
def folga(o,q,ruga=.020,it=12,sub=3,esp=.004,esc=.15):
    m=o.modifiers.new('fora','DISPLACE');m.strength=q;m.mid_level=0
    m=o.modifiers.new('liso','SMOOTH');m.factor=.5;m.iterations=it
    m=o.modifiers.new('sub','SUBSURF');m.levels=m.render_levels=sub
    t=bpy.data.textures.new(o.name,'CLOUDS');t.noise_scale=esc;t.noise_depth=3
    m=o.modifiers.new('ruga','DISPLACE');m.texture=t;m.strength=ruga;m.mid_level=.5;m.texture_coords='GLOBAL'
    m=o.modifiers.new('esp','SOLIDIFY');m.thickness=esp;m.offset=1
def camisa(p,cor,manga=.93,gola=True,q=.014,barra=0,corgola=None):
    if gola:
        gola=False;colarinho(p,corgola or cor)
    b=p['b'];G=p['G'];rb=p['rig'].data.bones
    el=rb['lowerarm_l'];z0=rb['thigh_l'].head_local.z-.02+barra;nz=rb['neck_01'].head_local
    def cond(co,g):
        if g.get('body',0)==0 or co.z<z0:return False
        nk=g.get('neck_01',0)+g.get('head',0)
        if nk>(.45 if gola else .8):return False
        for s in 'lr':
            e=rb['lowerarm_'+s];t=(co-e.head_local).dot(e.tail_local-e.head_local)/(e.length**2)
            if dom(g,{'hand_'+s,'lowerarm_'+s}|{k for k in g if k.endswith('_'+s) and k.split('_')[0] in('thumb','index','middle','ring','pinky')})>.5:
                return t<manga
            u=rb['upperarm_'+s];
            if manga<0 and g.get('upperarm_'+s,0)>.5 and (co-u.head_local).dot(u.tail_local-u.head_local)/(u.length**2)>1+manga:return False
        return dom(g,{'hand_l','hand_r'})<.3
    o=copia(p,'camisa',cond,cor)
    if gola:
        bm=bmesh.new();bm.from_mesh(o.data);ed=[e for e in bm.edges if e.is_boundary and all(v.co.z>nz.z-.09 and abs(v.co.x)<.12 for v in e.verts)]
        c=sum((v.co for e in ed for v in e.verts),V())/max(1,2*len(ed));dl=bm.verts.layers.deform.verify()
        for dz,dr in((.028,-.004),(.012,.006),(-.012,.018),(-.026,.016)):
            r=bmesh.ops.extrude_edge_only(bm,edges=ed);nv=[x for x in r['geom'] if isinstance(x,bmesh.types.BMVert)];ed=[x for x in r['geom'] if isinstance(x,bmesh.types.BMEdge) and x.is_boundary]
            for v in nv:
                h=V((v.co.x-c.x,v.co.y-c.y,0));v.co+=h.normalized()*dr;v.co.z+=dz*(1 if h.y<.0 or dz<0 else 1)
            ed=[e for e in ed if all(v in nv for v in e.verts)]
        bm.to_mesh(o.data);bm.free();smooth(o)
    folga(o,q);p['tapa'].append(cond);return o
def calca(p,cor,q=.012,topo=.07):
    rb=p['rig'].data.bones;z1=rb['thigh_l'].head_local.z+topo;z0=rb['foot_l'].head_local.z+.0
    c=lambda co,g:g.get('body',0)>0 and z0<co.z<z1 and dom(g,{'pelvis','thigh_l','thigh_r','calf_l','calf_r','spine_01'})>.5;o=copia(p,'calca',c,cor);folga(o,q,.005,20);p['tapa'].append(c);return o
def olhos(p,iris='#4a2f1c',dx=0,dz=0):
    # troca o olho original por globo com íris própria, virado para onde a pessoa olha
    b=p['b'];G=p['G'];p['olho']=[]
    for s in 'lr':
        vs=[v.co for v,g in zip(b.data.vertices,G) if g.get(f'helper-{s}-eye',0)>0];c=(V(map(min,zip(*vs)))+V(map(max,zip(*vs))))/2;r=(max(v.x for v in vs)-min(v.x for v in vs))/2
        me=bpy.data.meshes.new('olho');bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=48,v_segments=48,radius=r*1.0);bm.to_mesh(me);bm.free();o=bpy.data.objects.new(p['nome']+'.olho'+s,me);C.collection.objects.link(o)
        for h in('#efe6da',iris,'#0c0a0c'):me.materials.append(mat(h))
        me.materials.append(mat('#ffffff',2.2))
        for f in me.polygons:
            d=f.center.normalized();a=math.acos(max(-1,min(1,d.z)));f.material_index=2 if a<.20 else 1 if a<.46 else 0;f.use_smooth=True
        o['c']=c;d=V((math.sin(dx),-math.cos(dx)*math.cos(dz),math.sin(dz)));o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y');o.location=c;p['olho'].append(o)
        o.parent=p['rig'];o.parent_type='BONE';o.parent_bone='head';bo=p['rig'].data.bones['head'];o.matrix_parent_inverse=(bo.matrix_local@Matrix.Translation((0,bo.length,0))).inverted()
def fios(p,nome,cond,cor,n,comp,filhos=60,rad=.0009,tang=0,cai=0,ale=.03,junta=.2,puxa=(0,0,0),freq=0):
    b=p['b'];o=copia(p,nome,cond,cor);o.data.materials.clear();o.data.materials.append(mat(p['pele']));o.data.materials.append(mat(cor))
    m=o.modifiers.new('s','SUBSURF');m.levels=m.render_levels=1
    o.modifiers.new('fio','PARTICLE_SYSTEM');s=o.particle_systems[-1].settings;s.type='HAIR';s.count=n;s.hair_length=comp;s.hair_step=5;s.render_step=4;s.display_step=3;s.material=2
    s.child_type='INTERPOLATED';s.rendered_child_count=filhos;s.child_percent=filhos if hasattr(s,'child_percent') else 0;s.use_modifier_stack=True
    s.normal_factor=.5;s.object_align_factor=puxa;s.factor_random=ale;s.clump_factor=junta;s.roughness_2=.006;s.roughness_endpoint=.01;s.length_random=.35;s.root_radius=rad*1000;s.tip_radius=.15*rad*1000;s.radius_scale=.001;s.emit_from='FACE';s.use_emit_random=True;s.distribution='RAND'
    o.show_instancer_for_render=False;return o
def prepara(p):
    _fixa(p['b']);p['G']=grupos(p['b']);p['tapa']=[];p['b'].modifiers.update() if hasattr(p['b'].modifiers,'update') else 0;return p
def fecha(p,semcabeca=False):
    # tira a pele coberta pela roupa e as peças auxiliares
    b=p['b'];G=p['G'];rb=p['rig'].data.bones;bm=bmesh.new();bm.from_mesh(b.data);bm.verts.ensure_lookup_table()
    k=[g.get('body',0)>0 for g in G];cob=[any(c(v.co,g) for c in p['tapa']) or (semcabeca and g.get('neck_01',0)+g.get('head',0)>.3) for v,g in zip(b.data.vertices,G)]
    bmesh.ops.delete(bm,geom=[f for f in bm.faces if not all(k[v.index] for v in f.verts) or all(cob[v.index] and all(cob[e.other_vert(v).index] for e in v.link_edges) for v in f.verts)],context='FACES');bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');bm.to_mesh(b.data);bm.free()
    for m in list(b.modifiers):
        if m.type=='MASK':b.modifiers.remove(m)
    m=b.modifiers.new('s','SUBSURF');m.levels=m.render_levels=2
def faixa(p,nome,cond,cor,dz=.0,nivel=2):
    # peça colada na pele (lábio, barba rente)
    o=copia(p,nome,cond,cor);m=o.modifiers.new('f','DISPLACE');m.strength=dz;m.mid_level=0;m=o.modifiers.new('s','SUBSURF');m.levels=m.render_levels=nivel;return o
def cabelo(p,cor,tipo='curto',vol=.018,frente=0,n=2600,comp=.03,puxa=(0,.02,-.01),mecha=.02):
    ez=p['olho'][0]['c'].z if False else V(p['olho'][0]['c'])
    if tipo=='longo':
        ch=ez.z-.215 # altura das pontas
        esc=bpy.data.objects.new('esc',None);C.collection.objects.link(esc);esc.scale=(.9,.9,7);preso(p,esc)
        t=bpy.data.textures.new('mecha','CLOUDS');t.noise_scale=.016;t.noise_depth=2
        for nm,cond,f in(('cabelo',lambda c,g:g.get('scalp',0)>0 and (c.z>ez.z+.050+frente or c.y>ez.y+.05),vol),('cabelo2',lambda c,g:g.get('helper-hair',0)>0 and c.z>ch and (c.y>ez.y+.045 and abs(c.x)>.055 or c.y>ez.y+.085),.004)):
            o=copia(p,nm,cond,cor);m=o.modifiers.new('l','SMOOTH');m.iterations=6;m.factor=.5
            m=o.modifiers.new('s','SUBSURF');m.levels=m.render_levels=3;m=o.modifiers.new('v','DISPLACE');m.strength=f;m.mid_level=0
            m=o.modifiers.new('m','DISPLACE');m.texture=t;m.texture_coords='OBJECT';m.texture_coords_object=esc;m.strength=mecha;m.mid_level=.45
            m=o.modifiers.new('e','SOLIDIFY');m.thickness=.012;m.offset=-1
    else:
        o=copia(p,'cabelo',lambda c,g:g.get('scalp',0)>0 and (c.z>ez.z+.052+frente or c.y>ez.y+.055),cor)
        m=o.modifiers.new('s','SUBSURF');m.levels=m.render_levels=3
        m=o.modifiers.new('v','DISPLACE');m.strength=vol*.7;m.mid_level=0
        t=bpy.data.textures.new('mecha','CLOUDS');t.noise_scale=.025;t.noise_depth=3
        m=o.modifiers.new('m','DISPLACE');m.texture=t;m.texture_coords='LOCAL';m.strength=mecha;m.mid_level=.4
    if n and tipo!='longo':
        f=fios(p,'fiosc',lambda c,g:g.get('scalp',0)>0 and (c.z>ez.z+.050+frente or c.y>ez.y+.055),cor,n,comp,40,puxa=puxa);p['fios']=f
    return o
def coque(p,cor,r=.052,alto=.075,tras=.12):
    e=V(p['olho'][0]['c']);bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=32,radius=r,location=(0,e.y+tras+.05,e.z+alto));o=C.object;o.scale=(1.05,.9,.92);o.data.materials.append(mat(cor));smooth(o)
    t=bpy.data.textures.new('q','WOOD');t.noise_scale=.03;t.wood_type='BANDNOISE';t.turbulence=6;m=o.modifiers.new('m','DISPLACE');m.texture=t;m.texture_coords='LOCAL';m.strength=.014;m.mid_level=.5
    M=o.matrix_world.copy();C.view_layer.update();M=o.matrix_world.copy();preso(p,o);R=p['rig'].matrix_world.copy();C.view_layer.update();o.matrix_basis=M
def mechas(p,cor,L):
    # fios soltos: listas de pontos relativos ao olho esquerdo (x espelhado se s=-1)
    e=V(p['olho'][0]['c']);cx=abs(e.x)
    for P in L:
        cu=bpy.data.curves.new('mx','CURVE');cu.dimensions='3D';sp=cu.splines.new('NURBS');sp.points.add(len(P)-1);sp.use_endpoint_u=True;sp.order_u=4
        for q,(k,(x,y,z)) in zip(sp.points,enumerate(P)):q.co=(x,e.y+y,e.z+z,1);q.radius=1-.8*k/(len(P)-1)
        cu.bevel_depth=.0045;cu.bevel_resolution=2;o=bpy.data.objects.new('mx',cu);C.collection.objects.link(o);cu.materials.append(mat(cor));preso(p,o)
def colarinho(p,cor,abre=.20,ponta=.036,alt=.034,dz=.0):
    # gola de camisa: contorna o pescoço por medição e dobra para fora, com as pontas na frente
    b=p['b'];rb=p['rig'].data.bones;nk=rb['neck_01'].head_local.copy();me=bpy.data.meshes.new('x');me.from_pydata([v.co for v in b.data.vertices],[],[f.vertices for f in b.data.polygons if all(p['G'][i].get('body',0)>0 for i in f.vertices)]);x=bpy.data.objects.new('x',me);C.collection.objects.link(x);C.view_layer.update()
    N=64;VV=[];z0=nk.z+.012+dz;pr=[(0,.007,0),(alt*.6,.009,0),(alt,.012,0),(alt*.75,.022,.1),(alt*.1,.030,.55),(-alt*.45,.034,1.)]
    ctr=V((0,nk.y-.012,0))
    for i in range(N+1):
        a=abre+(2*math.pi-2*abre)*i/N;d=V((math.sin(a),-math.cos(a),0));af=min(a,2*math.pi-a)-abre;tp=ponta*math.exp(-(af/.42)**2);inc=.030*(-d.y) # frente mais baixa
        zb=z0-max(0,inc)-.004;R=[]
        for zz in(zb,zb+alt):
            ok,q,_,_=x.ray_cast(V((ctr.x+d.x*.4,ctr.y+d.y*.4,zz)),-d);R.append((q-V((ctr.x,ctr.y,zz))).length if ok else .06)
        r=min(R[0],R[1]+.012)
        for h,dr,k in pr:VV.append(V((ctr.x,ctr.y,zb+h))+d*(r+dr)+V((0,-tp*k*.25,-tp*k)))
    n=len(pr);F=[(i*n+j,(i+1)*n+j,(i+1)*n+j+1,i*n+j+1) for i in range(N) for j in range(n-1)]
    m=bpy.data.meshes.new('gola');m.from_pydata(VV,[],F);o=bpy.data.objects.new('gola',m);C.collection.objects.link(o);m.materials.append(mat(cor));smooth(o);q=o.modifiers.new('s','SUBSURF');q.levels=q.render_levels=2;q=o.modifiers.new('e','SOLIDIFY');q.thickness=.0035
    bpy.data.objects.remove(x);o.parent=p['rig'];o.parent_type='BONE';o.parent_bone='spine_03';bo=rb['spine_03'];o.matrix_parent_inverse=(bo.matrix_local@Matrix.Translation((0,bo.length,0))).inverted();return o
def botoes(p,cor,n=4,passo=.085,topo=-.05):
    o0=[o for o in bpy.data.objects if o.name.startswith(p['nome']+'.camisa')][0]
def preso(p,o):
    o.parent=p['rig'];o.parent_type='BONE';o.parent_bone='head';bo=p['rig'].data.bones['head'];o.matrix_parent_inverse=(bo.matrix_local@Matrix.Translation((0,bo.length,0))).inverted()
def sobran(p,cor,alt=.026,arco=.006,brava=0,esp=.0046,comp=1.):
    # projeta o arco da sobrancelha na testa
    b=p['b'];C.view_layer.update();dg=C.evaluated_depsgraph_get();me=bpy.data.meshes.new('x');me.from_pydata([v.co for v in b.data.vertices],[],[f.vertices for f in b.data.polygons if all(p['G'][i].get('body',0)>0 for i in f.vertices)]);x=bpy.data.objects.new('x',me);C.collection.objects.link(x);C.view_layer.update()
    for e in p['olho']:
        c=V(e['c']);sg=1 if c.x>0 else -1;cu=bpy.data.curves.new('sob','CURVE');cu.dimensions='3D';sp=cu.splines.new('POLY');P=[]
        for k in range(13):
            u=k/12;xx=c.x+sg*(-.017+.044*u*comp);z=c.z+alt+arco*math.sin(math.pi*min(1,u*1.05)**.9)-.006*max(0,u-.6)+brava*(.5-u)*-.016;ok,q,nn,_=x.ray_cast(V((xx,c.y-.2,z)),V((0,1,0)))
            if ok:P.append((q+nn*.0008,(.35+.65*math.sin(math.pi*(.18+.82*u)**.8))*(1 if u<.8 else 1-(u-.8)*3.2)))
        sp.points.add(len(P)-1)
        for pt,(q,r) in zip(sp.points,P):pt.co=(*q,1);pt.radius=max(.15,r)
        cu.bevel_depth=esp;cu.bevel_resolution=3;o=bpy.data.objects.new('sob',cu);C.collection.objects.link(o);cu.materials.append(mat(cor));preso(p,o)
    bpy.data.objects.remove(x)
def telamat(png,forca=1.):
    m=bpy.data.materials.new(png);m.use_nodes=True;n=m.node_tree;n.nodes.clear();o=n.nodes.new('ShaderNodeOutputMaterial');b=n.nodes.new('ShaderNodeEmission');t=n.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(os.path.abspath(png));b.inputs['Strength'].default_value=forca;n.links.new(t.outputs[0],b.inputs[0]);n.links.new(b.outputs[0],o.inputs[0]);return m
def tela(P,png,forca=1.):
    # quatro cantos: cima-esq, cima-dir, baixo-dir, baixo-esq (vistos de frente)
    me=bpy.data.meshes.new('tela');me.from_pydata([V(q) for q in P],[],[(3,2,1,0)]);u=me.uv_layers.new();[setattr(u.data[i],'uv',c) for i,c in enumerate(((0,0),(1,0),(1,1),(0,1)))];o=bpy.data.objects.new('tela',me);C.collection.objects.link(o);me.materials.append(telamat(png,forca));return o
# ---- pose
def vira(p,osso,x=0,y=0,z=0):
    b=p['rig'].pose.bones[osso];b.rotation_mode='XYZ';M=p['rig'].matrix_world@b.matrix;C.view_layer.update();h=b.matrix.translation.copy();R=Matrix.Rotation(z,4,'Z')@Matrix.Rotation(y,4,'Y')@Matrix.Rotation(x,4,'X');b.matrix=Matrix.Translation(h)@R@Matrix.Translation(-h)@b.matrix;C.view_layer.update()
def aponta(p,osso,d):
    # gira o osso para apontar na direção d (coordenadas do corpo)
    b=p['rig'].pose.bones[osso];C.view_layer.update();h=b.head.copy();a=(b.tail-b.head).normalized();q=a.rotation_difference(V(d).normalized()).to_matrix().to_4x4();b.matrix=Matrix.Translation(h)@q@Matrix.Translation(-h)@b.matrix;C.view_layer.update()
def braco(p,s,alvo,cot=(0,.5,-1),mao=None,palma=None):
    I=p['rig'].matrix_world.inverted();I3=I.to_3x3();alvo=I@V(alvo);cot=I3@V(cot);mao=mao and I3@V(mao);palma=palma and I3@V(palma)
    r=p['rig'].pose.bones;C.view_layer.update();u,l=r['upperarm_'+s],r['lowerarm_'+s];o=u.head.copy();A,B=u.length,l.length;t=V(alvo)-o;L=min(t.length,(A+B)*.995);d=t.normalized();po=V(cot);po=(po-d*po.dot(d)).normalized();c=(A*A+L*L-B*B)/(2*A*L);an=math.acos(max(-1,min(1,c)))
    aponta(p,'upperarm_'+s,d*math.cos(an)+po*math.sin(an));aponta(p,'lowerarm_'+s,o+d*L-r['lowerarm_'+s].head)
    if mao:
        aponta(p,'hand_'+s,mao)
        if palma: # gira em torno do próprio eixo até a palma olhar para o alvo
            h=r['hand_'+s];ax=(h.tail-h.head).normalized();i,m=r['index_01_'+s].head,r['pinky_01_'+s].head;n=ax.cross((m-i).normalized())*(-1 if s=='l' else 1);n=(n-ax*n.dot(ax)).normalized();q=V(palma);q=(q-ax*q.dot(ax)).normalized();an=math.atan2(ax.dot(n.cross(q)),n.dot(q));M=Matrix.Rotation(an,4,ax);hh=h.head.copy()
            f=r['lowerarm_'+s];M2=Matrix.Rotation(an*.5,4,(f.tail-f.head).normalized());f.matrix=Matrix.Translation(f.head)@M2@Matrix.Translation(-f.head)@f.matrix;C.view_layer.update();aponta(p,'hand_'+s,mao)
            i,m=r['index_01_'+s].head,r['pinky_01_'+s].head;ax=(h.tail-h.head).normalized();n=ax.cross((m-i).normalized())*(-1 if s=='l' else 1);n=(n-ax*n.dot(ax)).normalized();an=math.atan2(ax.dot(n.cross(q)),n.dot(q));hh=h.head.copy();h.matrix=Matrix.Translation(hh)@Matrix.Rotation(an,4,ax)@Matrix.Translation(-hh)@h.matrix;C.view_layer.update()
def dedos(p,s,v,polegar=.3):
    r=p['rig'].pose.bones
    for i,d in enumerate(('index','middle','ring','pinky')):
        q=v[i] if isinstance(v,(list,tuple)) else v
        for k in(1,2,3):
            C.view_layer.update();b=r[f'{d}_0{k}_{s}'];ax=(r['pinky_01_'+s].head-r['index_01_'+s].head).normalized()*(1 if s=='l' else -1);h=b.head.copy();b.matrix=Matrix.Translation(h)@Matrix.Rotation(q*(.8 if k==1 else 1),4,ax)@Matrix.Translation(-h)@b.matrix
    C.view_layer.update()
    for k in(2,3):
        b=r[f'thumb_0{k}_{s}'];b.rotation_mode='XYZ';b.rotation_euler.x+=polegar
    C.view_layer.update()
# ---- render em duas camadas: luz pura e cor pura
def render(nome,w=1280,h=720,am=48):
    S.render.engine='CYCLES';S.cycles.device='CPU';S.render.resolution_x=w;S.render.resolution_y=h;S.render.resolution_percentage=100;S.view_settings.view_transform='Raw';S.display_settings.display_device='sRGB'
    S.cycles.use_denoising=True;S.cycles.denoiser='OPENIMAGEDENOISE';S.cycles.max_bounces=4;S.cycles.samples=am;S.cycles.use_adaptive_sampling=True
    vl=C.view_layer;S.render.image_settings.file_format='OPEN_EXR_MULTILAYER' if False else 'OPEN_EXR';S.render.image_settings.color_depth='16'
    try:S.cycles_curves.shape='RIBBONS'
    except Exception:pass
    w1=bpy.data.materials.get('branco') or mat('#e8e8e8');vl.material_override=mat('#dcdcdc');S.render.filepath=os.path.abspath(f'out/{nome}_luz.exr');bpy.ops.render.render(write_still=True)
    vl.material_override=None;S.render.filepath=os.path.abspath(f'out/{nome}_full.exr');bpy.ops.render.render(write_still=True)
    # cor pura: mundo branco e sem lâmpadas, cada material vira luz
    tr=[]
    for m in bpy.data.materials:
        if m.use_nodes:
            for n in m.node_tree.nodes:
                if n.type=='BSDF_DIFFUSE':tr.append((m,n))
    for m,n in tr:
        nt=m.node_tree;e=nt.nodes.new('ShaderNodeEmission');e.name='zz';l=n.inputs['Color'].links
        if l:nt.links.new(l[0].from_socket,e.inputs['Color'])
        else:e.inputs['Color'].default_value=n.inputs['Color'].default_value
        nt.links.new(e.outputs[0],[x for x in nt.nodes if x.type=='OUTPUT_MATERIAL'][0].inputs[0])
    S.cycles.samples=12;S.cycles.use_denoising=False;S.cycles.max_bounces=0;S.render.filepath=os.path.abspath(f'out/{nome}_cor.exr');bpy.ops.render.render(write_still=True)
    ems=[]
    for m in bpy.data.materials:
        if m.use_nodes:
            for n in m.node_tree.nodes:
                if n.type=='EMISSION':
                    c=n.inputs['Color'];l=c.links[0].from_socket if c.links else None;ems.append((m,n,l,tuple(c.default_value),n.inputs['Strength'].default_value))
                    if l:m.node_tree.links.remove(c.links[0])
                    k=0 if n.name=='zz' else 1;c.default_value=(k,k,k,1);n.inputs['Strength'].default_value=1
    wb=S.world.node_tree.nodes['Background'].inputs[1];wv=wb.default_value;wb.default_value=0
    S.cycles.samples=8;S.render.filepath=os.path.abspath(f'out/{nome}_masc.exr');bpy.ops.render.render(write_still=True);wb.default_value=wv
    for m,n,l,c,f in ems:
        n.inputs['Color'].default_value=c;n.inputs['Strength'].default_value=f
        if l:m.node_tree.links.new(l,n.inputs['Color'])
    for m,n in tr:
        nt=m.node_tree;nt.links.new(n.outputs[0],[x for x in nt.nodes if x.type=='OUTPUT_MATERIAL'][0].inputs[0]);nt.nodes.remove(nt.nodes['zz'])
def luz(tipo,pos,alvo,e,cor,tam=.5,ang=1.2):
    d=bpy.data.lights.new('l',tipo);d.energy=e;d.color=hexa(cor)[:3]
    if tipo=='AREA':d.size=tam
    elif tipo=='SPOT':d.spot_size=ang;d.shadow_soft_size=tam
    elif tipo=='SUN':d.angle=tam
    else:d.shadow_soft_size=tam
    o=bpy.data.objects.new('l',d);C.collection.objects.link(o);o.location=pos;o.rotation_euler=(V(alvo)-V(pos)).to_track_quat('-Z','Y').to_euler();return o
def camera(pos,alvo,lente=35):
    d=bpy.data.cameras.new('c');d.lens=lente;o=bpy.data.objects.new('c',d);C.collection.objects.link(o);o.location=pos;o.rotation_euler=(V(alvo)-V(pos)).to_track_quat('-Z','Y').to_euler();S.camera=o;d.clip_start=.01;return o
def mundo(c,f):
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=hexa(c);b.inputs[1].default_value=f
def caixa(dim,pos,cor,rot=(0,0,0),bev=.0,emi=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos,rotation=rot);o=C.object;o.scale=dim;o.data.materials.append(mat(cor,emi))
    if bev:bpy.ops.object.transform_apply(location=False,rotation=False);m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=3
    return o
