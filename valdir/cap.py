import sys,base64,asyncio,json,subprocess,os,http.server,threading,functools
from playwright.sync_api import sync_playwright
def abre(pw,porta):
    h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='.');h.log_message=lambda *a:None
    s=http.server.ThreadingHTTPServer(('127.0.0.1',porta),type('H',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None}));threading.Thread(target=s.serve_forever,daemon=True).start()
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    p=b.new_page();p.on('console',lambda m:print('js:',m.text) if m.type=='error' else None);p.on('pageerror',lambda e:print('ERRO',e))
    p.goto(f'http://127.0.0.1:{porta}/pagina.html');p.wait_for_function('window.pronto',timeout=60000);p.evaluate('window.pronto');return b,p
