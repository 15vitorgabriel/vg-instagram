import sys, pathlib
from playwright.sync_api import sync_playwright
A=pathlib.Path(__file__).resolve().parent; R=A.parents[1]; img=sys.argv[1]; out=pathlib.Path(sys.argv[2])
logo='<svg class="vg" viewBox="0 0 181 101" fill="#ffcc00"><path d="M0 42L27 42L59 74L133 0L175 42L148 42L133 27L109.5 50.5L130 71L130 53L181 53L133 101L96 64L59 101Z"/></svg>'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
    for n,w,h,top,im,it,tx in (("Natal VG - feed",1080,1350,84,1010,325,1168),("Natal VG - story",1080,1920,250,1160,530,1560)):
        pg=b.new_page(viewport={"width":w,"height":h}); t=A/"_n.html"
        t.write_text(f'''<!doctype html><meta charset="utf-8"><style>@font-face{{font-family:IT;font-weight:100 900;src:url(file://{R}/fonts/inter-tight-latin-wght-normal.woff2)}}*{{margin:0;box-sizing:border-box}}body{{width:{w}px;height:{h}px;background:#0b4a33;color:#fff;font-family:IT;position:relative;overflow:hidden}}h1{{position:absolute;left:72px;top:{top}px;font-size:236px;font-weight:800;line-height:.84;letter-spacing:-.055em}}img{{position:absolute;left:{(w-im)//2}px;top:{it}px;width:{im}px;-webkit-mask:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent),linear-gradient(#000 84%,transparent 98%);-webkit-mask-composite:source-in;mask-composite:intersect}}p{{position:absolute;left:76px;top:{tx}px;width:760px;font-size:43px;line-height:1.2;font-weight:600;letter-spacing:-.022em}}.vg{{position:absolute;right:76px;top:{tx+12}px;width:150px}}</style><h1>Feliz<br>Natal</h1><img src="file://{A}/{img}"><p>Aos nossos clientes e aos que vêm aí:<br>que 2027 leve a sua empresa<br>ao próximo nível.</p>{logo}''')
        pg.goto(f"file://{t}"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(250); pg.screenshot(path=str(out/f"{n}.png")); t.unlink()
    b.close()
