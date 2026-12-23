# Telas dos aparelhos (HTML -> PNG). python3 telas.py
import re, pathlib
from playwright.sync_api import sync_playwright
A=pathlib.Path(__file__).resolve().parent; R=A.parents[1]; T=A/"telas"
ZAP=re.search(r"const ZAP = `(.*?)`",(R/"filme/lib/kit.js").read_text(),re.S).group(1)
def zap(l): return f'<svg viewBox="-7 -7 38 38" style="width:{l}px;height:{l}px;flex:none"><rect x="-7" y="-7" width="38" height="38" rx="8.6" fill="#25d366"/><g fill="#fff">{ZAP}</g></svg>'
def ok(c,l,s=5): return f'<svg viewBox="0 0 40 40" style="width:{l}px;height:{l}px;flex:none" fill="none" stroke="{c}" stroke-width="{s}"><path d="M6 21L16 31L35 10"/></svg>'
F=f"""@font-face{{font-family:IT;font-weight:100 900;src:url(file://{R}/fonts/inter-tight-latin-wght-normal.woff2)}}
@font-face{{font-family:IT;font-weight:100 900;src:url(file://{R}/fonts/inter-tight-latin-ext-wght-normal.woff2);unicode-range:U+0100-02BA,U+1E00-1E9F}}
*{{box-sizing:border-box;margin:0}}body{{font-family:IT;overflow:hidden;-webkit-font-smoothing:antialiased;color:#161616;letter-spacing:-.01em}}.f{{display:flex;align-items:center}}"""
barra=lambda c,h="14:03": f'<div class="f" style="height:56px;padding:12px 34px 0;justify-content:space-between;font:650 17px IT;color:{c}"><span>{h}</span><span class="f" style="gap:6px"><svg width="19" height="12" fill="{c}"><rect y="8" width="3.4" height="4" rx="1"/><rect x="5" y="5.5" width="3.4" height="6.5" rx="1"/><rect x="10" y="3" width="3.4" height="9" rx="1"/><rect x="15" width="3.4" height="12" rx="1"/></svg><svg width="28" height="13" fill="none" stroke="{c}"><rect x=".6" y=".6" width="23" height="11.8" rx="3.6" opacity=".5"/><rect x="2.4" y="2.4" width="17" height="8.2" rx="2" fill="{c}" stroke="none"/><path d="M26 4.5v4" stroke-width="1.8" opacity=".5"/></svg></span></div>'
ilha='<div style="position:absolute;left:50%;top:13px;width:112px;height:33px;margin-left:-56px;background:#000;border-radius:20px;z-index:9"></div>'

# notebook: loja
P=[("garrafa","Garrafa térmica","89,90",58,2.1),("vaso","Vaso de barro","74,90",66,2.4),("luminaria","Luminária","189,90",56,2.1),("caneca","Caneca","39,90",64,2.9),("tigela","Tigela","54,90",60,2.3),("vela","Vela","46,90",68,3.2)]
card=lambda n,t,p,y,z: f'<div><div style="height:318px;overflow:hidden;border-radius:10px"><img src="file://{T}/p-{n}.png" style="width:100%;height:100%;object-fit:cover;transform:scale({z*.62:.2f});transform-origin:50% {y}%"></div><div class="f" style="justify-content:space-between;margin-top:14px;font:650 27px IT"><span>{t}</span><span style="font-weight:500">R$ {p}</span></div></div>'
loja=f"""<div class="f" style="height:92px;padding:0 48px;gap:44px;font:550 25px IT;border-bottom:2px solid #ececea"><b style="font:800 38px IT;letter-spacing:-.04em;margin-right:auto">Sua Loja</b><span>Cozinha</span><span>Sala</span><span>Presentes</span><span style="background:#161616;color:#fff;padding:13px 22px;border-radius:8px;font-weight:700">Carrinho 3</span></div>
<div style="padding:34px 48px;display:grid;grid-template-columns:repeat(3,1fr);gap:34px 30px">{''.join(card(*x) for x in P)}</div>"""
# celular: pedido novo
lin=lambda n,t,q,p,y,z: f'<div class="f" style="gap:14px;padding:11px 0;border-top:1.5px solid #ececea"><div style="width:62px;height:62px;border-radius:10px;overflow:hidden"><img src="file://{T}/p-{n}.png" style="width:100%;transform:scale({z*.62:.2f});transform-origin:50% {y}%"></div><div style="flex:1;font:650 19px/1.25 IT">{t}<div style="font-weight:500;color:#77776f;font-size:16px">{q}</div></div><span style="font:600 19px IT">{p}</span></div>'
pedido=f"""{ilha}{barra('#161616','10:24')}<div style="padding:26px 24px"><div style="font:600 18px IT;color:#77776f">Pedido novo</div><div style="font:800 46px/1.05 IT;letter-spacing:-.045em;margin-bottom:18px">Nº 214</div>
{lin('garrafa','Garrafa térmica','1 unidade','89,90',58,2.1)}{lin('vaso','Vaso de barro','1 unidade','74,90',66,2.4)}{lin('vela','Vela','1 unidade','46,90',68,3.2)}
<div class="f" style="justify-content:space-between;border-top:1.5px solid #ececea;padding:18px 0 22px;font:800 30px IT;letter-spacing:-.03em"><span>Total</span><span>R$ 211,70</span></div>
{''.join(f'<div class="f" style="gap:12px;font:650 20px IT;padding:9px 0">{ok("#0a8f4d",26,6)}{t}</div>' for t in ("Pago no Pix","Estoque atualizado","Cliente avisado"))}
<div style="background:#ffcc00;border-radius:14px;text-align:center;font:750 22px IT;padding:21px;margin-top:26px">Separar pedido</div></div>"""
# notebook: automação
def no(x,y,w,t,s,ic,cor="#fff"): return f'<div class="f" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:148px;background:{cor};border:3px solid #161616;border-radius:14px;padding:0 26px;gap:22px">{ic}<div style="font:750 33px/1.1 IT;letter-spacing:-.03em">{t}<div style="font:500 24px IT;letter-spacing:-.01em;color:#5d5d57;margin-top:7px">{s}</div></div></div>'
i=lambda p: f'<svg viewBox="0 0 48 48" style="width:62px;height:62px;flex:none" fill="none" stroke="#161616" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">{p}</svg>'
sac=i('<path d="M9 15h30l3 27H6zM16 20v-6a8 8 0 0 1 16 0v6"/>'); nota=i('<path d="M11 5h26v38l-6.5-4-6.5 4-6.5-4-6.5 4zM18 15h12M18 23h12"/>'); cx=i('<path d="M5 14L24 5l19 9v20l-19 9-19-9zM5 14l19 9 19-9M24 23v20"/>'); gr=i('<path d="M6 42h36M12 35V22M24 35V9M36 35V16"/>'); cam=i('<path d="M3 11h26v23H3zM29 19h9l7 8v7H29"/><circle cx="13" cy="36" r="4.5" fill="#fff"/><circle cx="37" cy="36" r="4.5" fill="#fff"/>')
selo=lambda x,y: f'<div class="f" style="position:absolute;left:{x}px;top:{y}px;width:46px;height:46px;border-radius:50%;background:#0a8f4d;justify-content:center">{ok("#fff",27,7)}</div>'
nos=[(56,390,390,"Pedido chegou","pelo site",sac,"#ffcc00"),(600,180,410,"Nota emitida","na hora",nota),(600,390,410,"Estoque baixado","3 itens",cx),(600,600,410,"Cliente avisado","no WhatsApp",zap(62)),(1150,285,394,"Envio agendado","coleta às 16:00",cam),(1150,495,394,"Relatório pronto","todo dia, às 18:00",gr)]
fio=lambda d: f'<path d="{d}"/>'
auto=f"""<div style="position:absolute;inset:0;background:#f4f4f1"></div><div class="f" style="position:absolute;left:0;right:0;top:0;height:104px;background:#fff;border-bottom:3px solid #161616;padding:0 56px;justify-content:space-between"><b style="font:800 42px IT;letter-spacing:-.04em">Automação de pedidos</b><span class="f" style="gap:14px;font:700 28px IT;color:#0a8f4d"><i style="width:18px;height:18px;border-radius:50%;background:#0a8f4d"></i>Ligada</span></div>
<svg style="position:absolute;inset:0" width="1600" height="1000" fill="none" stroke="#161616" stroke-width="5">{fio("M446 464H600")}{fio("M446 464C530 464 516 254 600 254")}{fio("M446 464C530 464 516 674 600 674")}{fio("M1010 254C1090 254 1070 359 1150 359")}{fio("M1010 464C1090 464 1070 359 1150 359")}{fio("M1010 674C1090 674 1070 569 1150 569")}{fio("M1010 464C1090 464 1070 569 1150 569")}</svg>
{''.join(no(*n) for n in nos)}{''.join(selo(n[0]+n[2]-30,n[1]-18) for n in nos)}
<div class="f" style="position:absolute;left:56px;right:56px;bottom:50px;height:110px;background:#161616;color:#fff;border-radius:14px;padding:0 40px;justify-content:space-between;font:700 36px IT;letter-spacing:-.03em"><span>Pedido 214 concluído</span><span style="color:#ffcc00">em 4 segundos</span></div>"""
# celular: WhatsApp
def bal(t,meu,h,l=290):
    tic='<svg viewBox="0 0 18 11" style="width:17px;margin-left:4px" fill="none" stroke="#53bdeb" stroke-width="1.7"><path d="M1 6L4.5 9.5L11.5 1.5M7.5 8.2L8.8 9.5L16 1.5"/></svg>' if meu else ""
    return f'<div style="align-self:{"flex-end" if meu else "flex-start"};max-width:{l}px;background:{"#d9fdd3" if meu else "#fff"};border-radius:12px;border-top-{"right" if meu else "left"}-radius:2px;padding:10px 13px 7px;font:480 20.5px/1.28 IT;letter-spacing:-.012em;box-shadow:0 1px 1px rgba(0,0,0,.12)">{t}<div class="f" style="justify-content:flex-end;font-size:13.5px;color:#667781;margin-top:1px">{h}{tic}</div></div>'
wpp=f"""{ilha}<div style="position:absolute;inset:0;background:#efeae2"></div><div style="position:relative;background:#fff">{barra('#161616','23:47')}<div class="f" style="gap:13px;padding:12px 20px 14px"><svg width="13" height="22" fill="none" stroke="#161616" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2L2 11l9 9"/></svg>{zap(46)}<div style="font:700 21px/1.15 IT;letter-spacing:-.02em">Sua Empresa<div style="font:450 15.5px IT;color:#667781;letter-spacing:0">online</div></div></div></div>
<div style="position:relative;display:flex;flex-direction:column;gap:11px;padding:20px 16px">{bal("Oi! Vocês ainda têm horário pra amanhã?",0,"23:47")}{bal("Oi, tudo bem? Tenho sim! Amanhã estão livres 10:00, 14:00 e 16:30. Qual fica melhor?",1,"23:47",310)}{bal("14:00",0,"23:47")}{bal("Marcado! Amanhã, às 14:00. Eu te lembro uma hora antes.",1,"23:47",300)}{bal("Nossa, que rápido 😄",0,"23:48")}</div>
<div class="f" style="position:absolute;left:12px;right:12px;bottom:30px;gap:9px"><div class="f" style="flex:1;height:50px;background:#fff;border-radius:25px;padding:0 20px;font:450 19px IT;color:#8696a0">Mensagem</div><div class="f" style="width:50px;height:50px;border-radius:50%;background:#1daa61;justify-content:center"><svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M12 14.5a3.2 3.2 0 0 0 3.2-3.2V5.7a3.2 3.2 0 1 0-6.4 0v5.6a3.2 3.2 0 0 0 3.2 3.2zM18 11.3a6 6 0 0 1-12 0H4.3a7.7 7.7 0 0 0 6.8 7.6V22h1.8v-3.1a7.7 7.7 0 0 0 6.8-7.6z"/></svg></div></div>"""
# celular: agendamento (janeiro de 2027 começa numa sexta)
dias="".join(f'<span class="f" style="height:46px;justify-content:center;border-radius:12px;{"background:#ffcc00;font-weight:800" if d==14 else ("color:#b9b9b2" if (d<1 or (d+4)%7==0) else "")}">{d if d>0 else ""}</span>' for d in range(-4,32))
hor=lambda h,s=0,x=0: f'<span class="f" style="height:60px;justify-content:center;border-radius:12px;font:700 22px IT;border:2.5px solid {"#161616" if not x else "#e3e3de"};{"background:#161616;color:#fff" if s else ""}{"color:#b9b9b2;text-decoration:line-through" if x else ""}">{h}</span>'
agenda=f"""{ilha}{barra('#161616','09:12')}<div style="padding:22px 24px"><div style="font:800 40px/1.02 IT;letter-spacing:-.045em">Escolha o dia</div>
<div style="font:650 20px IT;margin:20px 0 10px">Janeiro de 2027</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;font:600 20px IT">{''.join(f'<span class="f" style="height:30px;justify-content:center;font-size:15px;color:#77776f">{d}</span>' for d in "DSTQQSS")}{dias}</div>
<div style="font:650 20px IT;margin:22px 0 12px">Quinta, 14</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">{hor("09:00",0,1)}{hor("10:00")}{hor("11:00",0,1)}{hor("14:00",1)}{hor("15:30")}{hor("17:00")}</div>
<div style="background:#ffcc00;border-radius:14px;text-align:center;font:750 23px IT;padding:21px;margin-top:24px">Confirmar às 14:00</div></div>"""
folhinha='<div style="position:absolute;inset:0;background:#fff"></div><div style="position:absolute;left:0;right:0;top:0;height:250px;background:#ffcc00"></div><div style="position:absolute;left:0;right:0;top:108px;text-align:center;font:800 96px/1 IT;letter-spacing:-.04em">Janeiro</div><div style="position:absolute;left:0;right:0;top:262px;text-align:center;font:800 520px/1 IT;letter-spacing:-.025em">14</div><div style="position:absolute;left:0;right:0;bottom:62px;text-align:center;font:600 80px/1 IT;letter-spacing:-.035em">quinta-feira</div>'
foto=lambda n: f'<img src="file://{R}/filme/fotos/{n}" style="width:100%;display:block">'
site=foto("estacao-d0.jpg"); randi=f'{ilha}<div style="height:44px;background:#fdfbf7"></div>{foto("randi-m0.jpg")}'
# vg-cel-texto.png e vg-note-logo.png: capturas do site da VG (vg-motion-reveal)
vgcel=f'{ilha}{barra("#fff","09:41")}<img src="file://{T}/vg-cel-texto.png" style="position:absolute;left:0;top:46px;width:402px;display:block">'
vg=lambda c: f'<svg viewBox="0 0 181 101" style="width:100%" fill="{c}"><path d="M0 42L27 42L59 74L133 0L175 42L148 42L133 27L109.5 50.5L130 71L130 53L181 53L133 101L96 64L59 101Z"/></svg>'
# letras do teclado: mesmas medidas de cenas.py (1000 px = 1 unidade)
TECLAS=[[("esc",1.3)]+[(f"F{k}",1) for k in range(1,13)]+[("",1.2)],[("'",1)]+[(c,1) for c in "1234567890-="]+[("⌫",1.5)],[("tab",1.5)]+[(c,1) for c in "QWERTYUIOP´["]+[("]",1)],[("caps",1.8)]+[(c,1) for c in "ASDFGHJKLÇ~"]+[("enter",1.7)],[("shift",2.3)]+[(c,1) for c in "ZXCVBNM,.;"]+[("shift",2.2)],[("ctrl",1.2),("fn",1),("alt",1.2),("",5.8),("alt",1.2),("ctrl",1.1),("←",1),("→",1)]]
def teclado(W=2.74,H=.98,g=.032):
    r=[];hs=[.6]+[1]*5;u=(H-g*5)/sum(hs);y=H/2
    for ln,h in zip(TECLAS,hs):
        s=sum(w for _,w in ln);k=(W-g*(len(ln)-1))/s;x=-W/2;hh=h*u
        for t,w in ln: r.append((t,x+w*k/2,y-hh/2,w*k,hh)); x+=w*k+g
        y-=hh+g
    return r
if __name__=="__main__":
    letras="".join(f'<span class="f" style="position:absolute;left:{(x-w/2+1.37)*1000:.1f}px;top:{(.49-y-h/2)*1000:.1f}px;width:{w*1000:.1f}px;height:{h*1000:.1f}px;justify-content:center;color:#f2f2f0;font:550 {50 if len(t)==1 else 32}px IT">{t}</span>' for t,x,y,w,h in teclado())
    L={"loja":(1600,1000,2,loja,"#fff"),"auto":(1600,1000,2,auto,"#fff"),"pedido":(402,872,4,pedido,"#fff"),"wpp":(402,872,4,wpp,"#efeae2"),"agenda":(402,872,4,agenda,"#fff"),"vg-cel":(402,872,4,vgcel,"#000"),"folhinha":(900,980,1.5,folhinha,"#fff"),"letras":(2740,980,1,letras,"transparent"),"vg-preto":(724,404,1,vg("#161616"),"transparent"),"vg-branco":(724,404,1,vg("#ffffff"),"transparent")}
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        for n,(w,h,e,c,f) in L.items():
            pg=b.new_page(viewport={"width":w,"height":h},device_scale_factor=e); t=T/"_t.html"
            t.write_text(f'<!doctype html><meta charset="utf-8"><style>{F}body{{background:{f};width:{w}px;height:{h}px;position:relative}}</style>{c}'); pg.goto(f"file://{t}"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(200)
            pg.screenshot(path=str(T/f"{n}.png"),omit_background=f=="transparent"); pg.close(); t.unlink()
        b.close()
