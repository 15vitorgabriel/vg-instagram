# Produtos da loja de exemplo (torneados), foto de cada um para a tela e reuso na cena
import bpy, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *
FUNDOS={"garrafa":"#e9e4da","caneca":"#dfe6e2","vaso":"#efe1d3","vela":"#e6e3ea","luminaria":"#dde5ec","tigela":"#ece8d8"}
if __name__=="__main__":
    for n,f in FUNDOS.items():
        limpa(); luz(f, 1.0); chao()
        o=produto(n); 
        z=max((v[2] for ob in o for v in [ob.matrix_world@__import__("mathutils").Vector(c) for c in ob.bound_box]),default=1)
        camera((0,-7,2.0),(0,0,z*0.47),lente=85 if z<1.1 else 66)
        render(f"telas/p-{n}.png",560,40,f)
