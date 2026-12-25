import sys,base64,subprocess,os,json
from playwright.sync_api import sync_playwright
from cap import abre
k=int(sys.argv[1]);n=int(sys.argv[2]);FPS=30
T=round(json.load(open('tempos.json'))['fim']*FPS);a,b=T*k//n,T*(k+1)//n
if len(sys.argv)>4:a,b=int(sys.argv[3]),int(sys.argv[4])
with sync_playwright() as pw:
    br,p=abre(pw,int(os.environ.get('BASE','8200'))+k)
    f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','mjpeg','-framerate',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','17','-threads','1','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',f'out/t{k}.mp4'],stdin=subprocess.PIPE)
    for i in range(a,b):
        f.stdin.write(base64.b64decode(p.evaluate('t=>jpg(t,.94)',i/FPS).split(',')[1]))
        if (i-a)%100==0:print(k,i-a,b-a,flush=True)
    f.stdin.close();f.wait();os.rename(f'out/t{k}.mp4',f'out/p{k}.mp4') if f.returncode==0 else print('FALHOU');print('ok',k)
