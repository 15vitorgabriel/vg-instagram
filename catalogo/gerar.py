# Imagens do catálogo do WhatsApp Business da VG (1600x1600). Rodar: python3 gerar.py
import re, pathlib
from playwright.sync_api import sync_playwright
A = pathlib.Path(__file__).resolve().parent
R = A.parent
kit = (R/"filme/lib/kit.js").read_text()
ZAP = re.search(r"const ZAP = `(.*?)`", kit, re.S).group(1)
Y, K, W = "#ffcc00", "#161616", "#ffffff"
def zap(l, extra=""): return f'<svg viewBox="-7 -7 38 38" style="width:{l}px;height:{l}px;flex:none;{extra}"><rect x="-7" y="-7" width="38" height="38" rx="8.6" fill="#25d366"/><g fill="#fff">{ZAP}</g></svg>'
def vg(c): return f'<svg class="vg" viewBox="0 0 181 101" fill="{c}"><path d="M0 42L27 42L59 74L133 0L175 42L148 42L133 27L109.5 50.5L130 71L130 53L181 53L133 101L96 64L59 101Z"/></svg>'
ok = lambda c, l=64, s=9: f'<svg viewBox="0 0 40 40" style="width:{l}px;height:{l}px;flex:none" fill="none" stroke="{c}" stroke-width="{s*40/l:.2f}"><path d="M4 21L15 32L37 9"/></svg>'

CSS = f"""
@font-face {{ font-family:"IT"; font-weight:100 900; src:url(file://{R}/fonts/inter-tight-latin-wght-normal.woff2); }}
@font-face {{ font-family:"IT"; font-weight:100 900; src:url(file://{R}/fonts/inter-tight-latin-ext-wght-normal.woff2); unicode-range:U+0100-02BA,U+1E00-1E9F; }}
*{{box-sizing:border-box;margin:0}} body{{word-spacing:.045em;width:1600px;height:1600px;overflow:hidden;font-family:IT,sans-serif;position:relative;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}}
h1{{position:absolute;left:96px;top:84px;font-size:172px;font-weight:800;line-height:.94;letter-spacing:-.045em;word-spacing:.05em;white-space:nowrap}}
.vg{{position:absolute;right:96px;top:104px;width:190px}} .a{{position:absolute}}
"""
def pagina(fundo, tinta, titulo, logo, corpo): return f'<!doctype html><meta charset="utf-8"><style>{CSS}body{{background:{fundo};color:{tinta}}}</style><h1>{titulo}</h1>{vg(logo)}{corpo}'

def foto(n): return f"file://{R}/filme/fotos/{n}"

# 1. Site: dois sites de clientes, no ar de verdade
site = pagina(Y, K, "Site feito<br>do zero.", K, f"""
<div class="a" style="left:96px;top:520px;width:1620px;border:10px solid {K};border-bottom:0;background:{K}">
 <div style="height:66px;display:flex;align-items:center;color:#fff;font:600 34px IT;padding:0 20px 8px">estacao-fitness.com</div>
 <img src="{foto('estacao-d0.jpg')}" style="display:block;width:1600px;border-bottom:40px solid #0a0e1a"></div>
<div class="a" style="right:96px;top:760px;width:470px;height:1000px;border:14px solid {K};border-radius:62px;overflow:hidden;background:#fff;outline:12px solid {Y}">
 <img src="{foto('randi-m0.jpg')}" style="display:block;width:442px"></div>""")

# 2. Loja: catálogo, pedido e estoque
def camisa(c, b="none"): return f'<svg viewBox="0 0 120 110" style="width:100%;display:block"><path fill="{c}" stroke="{b}" stroke-width="2.5" stroke-linejoin="round" d="M42 6 L10 20 L2 50 L22 55 L25 44 L25 104 L95 104 L95 44 L98 55 L118 50 L110 20 L78 6 C74 17 46 17 42 6Z"/></svg>'
pecas = [("Preta","#161616","none","59,90"),("Branca","#ffffff","#bdbdbd","59,90"),("Verde","#1f5c3f","none","64,90"),("Vermelha","#c9281c","none","64,90"),("Azul","#1d3f8f","none","64,90"),("Areia","#cdb48b","none","64,90")]
grade = "".join(f'<div style="background:#f1f1ef;padding:32px 44px 24px;position:relative">{camisa(c,b)}<div style="margin:24px -14px 0;font:700 42px IT;letter-spacing:-.02em;display:flex;justify-content:space-between"><span>{n}</span><span style="font-weight:500">{p}</span></div></div>' for n,c,b,p in pecas)
def it(q,n,v,f=""): return f'<div style="display:flex;justify-content:space-between;gap:20px;{f}"><span>{q}{n}</span><span>{v}</span></div>'
serra = "M0 0H560V640" + "".join(f"L{560-20*i-10} {662 if i%2==0 else 640}" for i in range(0,56)) + "Z"
loja = pagina(Y, K, "Vende, cobra<br>e dá baixa.", K, f"""
<div class="a" style="left:96px;top:520px;width:828px;height:1200px;background:#fff;border:10px solid {K};border-bottom:0;padding:24px;display:grid;grid-template-columns:370px 370px;gap:20px;align-content:start">{grade}</div>
<div class="a" style="right:96px;top:730px;width:620px;background:#fff;padding:52px 46px 60px;box-shadow:0 0 0 12px {Y};font:500 42px/1.5 IT;letter-spacing:-.015em">
 <div style="font:800 74px/1 IT;letter-spacing:-.04em;margin-bottom:34px">Pedido 214</div>
 {it("2 ","Preta M","119,80")}{it("1 ","Verde P","64,90")}
 <div style="border-top:6px solid {K};margin:28px 0 22px"></div>
 {it("","Total","184,70","font-weight:800;font-size:58px;letter-spacing:-.035em;line-height:1.2")}
 <div style="border-top:6px solid {K};margin:24px 0 30px"></div>
 <div style="display:flex;gap:22px;align-items:center;font-weight:700">{ok(K,46,9)}Pagamento no Pix</div>
 <div style="display:flex;gap:22px;align-items:center;font-weight:700">{ok(K,46,9)}Estoque atualizado</div>
</div>""")

# 3. Processos internos: a rotina do dia rodando
tarefas = [("07:00","Relatório de vendas",1),("08:30","Cobrança dos atrasados",1),("12:00","Planilha atualizada",1),("15:00","Pedido ao fornecedor",1),("18:00","Fechamento do caixa",0)]
linhas = "".join(f'<div style="height:206px;display:flex;align-items:center;padding:0 96px;border-top:7px solid {K};{"background:"+Y if not f else ""}"><span style="width:310px;font:500 84px IT;letter-spacing:-.035em">{h}</span><span style="flex:1;font:700 84px IT;letter-spacing:-.04em;white-space:nowrap">{t}</span>{ok(K,88,15) if f else ""}</div>' for h,t,f in tarefas)
proc = pagina(W, K, "A rotina roda<br>sozinha.", K, f'<div class="a" style="left:0;right:0;top:570px">{linhas}</div>')

# 4. WhatsApp: conversa às 23:47
def bal(t, meu, larg, h="23:47"):
    fundo = "#005c4b" if meu else "#202c33"
    tic = '<svg viewBox="0 0 18 11" style="width:44px;margin-left:10px" fill="none" stroke="#53bdeb" stroke-width="1.6"><path d="M1 6L4.5 9.5L11.5 1.5M7.5 8.2L8.8 9.5L16 1.5"/></svg>' if meu else ""
    return f'<div style="align-self:{"flex-end" if meu else "flex-start"};max-width:{larg}px;background:{fundo};border-radius:26px;border-top-{"right" if meu else "left"}-radius:4px;padding:26px 34px 20px;font:450 58px/1.22 IT;letter-spacing:-.018em">{t}<div style="display:flex;justify-content:flex-end;align-items:center;font-size:36px;color:rgba(255,255,255,.62);margin-top:4px">{h}{tic}</div></div>'
wpp = pagina(K, W, "Responde<br>na hora.", Y, f"""
<div class="a" style="left:96px;right:96px;top:520px;height:1200px;background:#0b141a;border-radius:56px 56px 0 0;overflow:hidden">
 <div style="height:168px;background:#202c33;display:flex;align-items:center;gap:32px;padding:0 44px">{zap(104)}<div style="font:700 60px/1.05 IT;letter-spacing:-.03em">Sua empresa<div style="font:450 40px IT;letter-spacing:-.01em;color:#8fa3ad;margin-top:4px">online</div></div></div>
 <div style="display:flex;flex-direction:column;gap:26px;padding:40px 44px">
 {bal("Oi, tem horário amanhã?",0,1000)}{bal("Tem sim! Amanhã estão livres 10:00, 14:00 e 16:30. Qual fica melhor?",1,1080)}{bal("14:00",0,600)}{bal("Marcado para amanhã, às 14:00.",1,1080)}</div></div>""")

# 5. Sob medida: a trena amarela medindo a tela
def trena(n, passo=52, larg=150, vert=False, ini=0):
    s = ""
    for i in range(n*2+1):
        p = i*passo/1; inteiro = i%2==0
        c = 74 if inteiro else 42
        s += (f'<rect x="{p-3}" y="0" width="6" height="{c}"/>' if not vert else f'<rect x="0" y="{p-3}" width="{c}" height="6"/>')
        if inteiro and i>0:
            num = ini+i//2
            s += (f'<text x="{p-12}" y="{larg-18}" text-anchor="end">{num}</text>' if not vert else f'<text x="{larg-16}" y="{p-14}" text-anchor="end">{num}</text>')
    L = n*2*passo
    w,h = (L,larg) if not vert else (larg,L)
    return f'<svg viewBox="0 0 {w} {h}" style="width:{w}px;height:{h}px;display:block" fill="{K}" font-family="IT" font-weight="800" font-size="60" letter-spacing="-2"><rect width="{w}" height="{h}" fill="{Y}"/>{s}</svg>'
ag = [("09:00","Marina","Orçamento"),("10:30","Paulo","Entrega"),("13:00","Livre",""),("15:00","Renata","Visita"),("16:30","Carlos","Retirada")]
agenda = "".join(f'<div style="display:flex;align-items:center;gap:34px;height:122px;border-top:4px solid #dcdcd8;font:500 50px IT;letter-spacing:-.025em;{"color:#9a9a95" if n=="Livre" else ""}"><span style="width:150px">{h}</span><b style="font-weight:750;flex:1">{n}</b><span style="color:#6d6d69">{t}</span></div>' for h,n,t in ag)
medida = pagina(K, W, "Sistema<br>sob medida.", Y, f"""
<div class="a" style="left:246px;top:520px;width:1258px;height:852px;background:#fff;color:{K};padding:46px 56px;overflow:hidden">
 <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:38px"><b style="font:800 78px IT;letter-spacing:-.045em">Agenda de hoje</b><span style="font:500 46px IT;letter-spacing:-.02em;color:#6d6d69">4 marcados</span></div>
 {agenda}<div style="border-top:4px solid #dcdcd8;height:20px"></div></div>
<div class="a" style="left:96px;top:520px">{trena(9,47.4,150,True)}</div>
<div class="a" style="left:96px;top:1372px">{trena(15,50,150)+f'<div class="a" style="left:1499px;top:0;width:20px;height:150px;background:{Y}"></div>'}</div>""")

saidas = {"1 Solucoes Digitais Personalizadas":medida,"2 Sistema para Lojas":loja,"3 Automacao de Processos":proc,"4 Atendimento no WhatsApp":wpp,"5 Criacao de Site":site}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
    pg = b.new_page(viewport={"width":1600,"height":1600})
    for n,h in saidas.items():
        t = A/"_t.html"; t.write_text(h); pg.goto(f"file://{t}"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(250)
        pg.screenshot(path=str(A/f"{n}.png")); t.unlink()
    b.close()
