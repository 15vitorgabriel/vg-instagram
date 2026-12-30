import json,sys,base64,functools,http.server,threading,numpy as np,cv2,os,time
from playwright.sync_api import sync_playwright
os.makedirs('out',exist_ok=True)
h=type('H',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None})
s=http.server.ThreadingHTTPServer(('127.0.0.1',8301),h);threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    ex=next(p for p in ['/opt/pw-browsers/chromium','/opt/pw-browsers/chromium-1243/chrome-linux/chrome','/usr/bin/google-chrome'] if os.path.isfile(p)) if any(os.path.isfile(p) for p in ['/opt/pw-browsers/chromium','/opt/pw-browsers/chromium-1243/chrome-linux/chrome','/usr/bin/google-chrome']) else None
    b=pw.chromium.launch(executable_path=ex,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    p=b.new_page();p.set_default_timeout(180000);p.on('console',lambda m:print('js:',m.text[:300]) if m.type=='error' else None);p.on('pageerror',lambda e:print('ERRO',e))
    p.goto('http://127.0.0.1:8301/pagina.html');p.wait_for_function('window.pronto');q=sys.argv[1:] or p.evaluate('nomes')
    for k in q:
        t=time.time();p.evaluate('k=>faz(k)',k);im=cv2.imdecode(np.frombuffer(base64.b64decode(p.evaluate('jpg()').split(',')[1]),np.uint8),1)
        im=cv2.resize(im,(2560,1440),interpolation=cv2.INTER_AREA);cv2.imwrite(f'out/{k}.jpg',im,[1,97]);(k=='aqui' and json.dump(p.evaluate('cantos()'),open('cantos.json','w')));print(k,round(time.time()-t,1),flush=True)
