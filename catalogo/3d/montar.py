# Junta render + cor lisa + nome do serviço. python3 montar.py [teste|final]
import sys, pathlib
from playwright.sync_api import sync_playwright
A=pathlib.Path(__file__).resolve().parent; R=A.parents[1]; pre=sys.argv[1] if len(sys.argv)>1 else "final"
C={"agendamento":("1 Sistema de Agendamento","#1f55c4","#fff","#ffcc00","Sistema de<br>agendamento"),"loja":("2 Sistema para Lojas","#ffcc00","#161616","#161616","Sistema<br>para lojas"),"processos":("3 Automacao de Processos","#161616","#fff","#ffcc00","Automação<br>de processos"),"atendimento":("4 Automacao de Atendimento","#0f8f4f","#fff","#fff","Atendimento<br>automático"),"site":("5 Criacao de Site","#f3f1ec","#161616","#161616","Site<br>profissional")}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"]); pg=b.new_page(viewport={"width":1280,"height":1280})
    for n,(nome,cor,tinta,logo,tit) in C.items():
        h=f'''<!doctype html><meta charset="utf-8"><style>@font-face{{font-family:IT;font-weight:100 900;src:url(file://{R}/fonts/inter-tight-latin-wght-normal.woff2)}}*{{margin:0}}body{{width:1280px;height:1280px;overflow:hidden;background:{cor};position:relative}}h1{{position:absolute;left:78px;top:62px;font:800 126px/.95 IT;letter-spacing:-.045em;word-spacing:.05em;color:{tinta}}}svg{{position:absolute;right:78px;top:80px;width:148px}}img{{position:absolute;inset:0;width:1280px;height:1280px}}</style><img src="file://{A}/{pre}-{n}.png"><h1>{tit}</h1><svg viewBox="0 0 181 101" fill="{logo}" style="{"display:none" if n=="site" else ""}"><path d="M0 42L27 42L59 74L133 0L175 42L148 42L133 27L109.5 50.5L130 71L130 53L181 53L133 101L96 64L59 101Z"/></svg>'''
        t=A/"_t.html"; t.write_text(h); pg.goto(f"file://{t}"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(250); pg.screenshot(path=str((A.parent if pre=="final" else pathlib.Path("/tmp"))/f"{nome}.png")); t.unlink()
    b.close()
