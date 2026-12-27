# Sem --aprovado no fim, o post fica com "aprovado": false e só sai quando o Vitor disser "pode postar". REPO = pasta do clone no ramo valdir-voz
# python3 guarda.py NN id data "titulo" capa_ms '{"instagram":"12:00",...}' "legenda" : sobe o vídeo num ramo próprio, cria o post e guarda a fonte
import sys,json,subprocess as sp,glob,shutil,os
n,ident,data,titulo,capa,horas,leg=sys.argv[1:8];V=glob.glob(f'/home/claude/valdir/w/{n}/Valdir Resolve {n} - *.mp4')[0]
R=os.environ.get('REPO','/home/claude/vg-instagram');E=dict(os.environ,GIT_AUTHOR_NAME='vg-bot',GIT_COMMITTER_NAME='vg-bot',GIT_AUTHOR_EMAIL='41898282+github-actions[bot]@users.noreply.github.com',GIT_COMMITTER_EMAIL='41898282+github-actions[bot]@users.noreply.github.com')
g=lambda *a,**k:sp.run(['git','-C',R,*a],check=True,capture_output=True,text=True,env=E,**k).stdout.strip()
b=g('hash-object','-w',V);t=g('mktree',input=f'100644 blob {b}\tvideo.mp4\n');c=g('commit-tree',t,'-m',f'Valdir {n}: video');g('push','-f','-q','origin',f'{c}:refs/heads/valdir-video-{n}')
g('pull','-q','--rebase','--autostash','origin','valdir-voz')
json.dump(dict(data=data,hora=json.loads(horas)['instagram'],horas=json.loads(horas),aprovado='--aprovado' in sys.argv,titulo=titulo,video=f'valdir-video-{n}',capa_ms=int(capa),**(dict(capa=f'valdir/capas/{n}.jpg',capa_tiktok_ms=int(open(f'/home/claude/valdir/capas/tk/{n}.txt').read().split()[1])) if os.path.exists(f'/home/claude/valdir/capas/tk/{n}.txt') else {}),legenda=leg.replace('\\n','\n')),open(f'{R}/valdir/posts/{n}-{ident}.json','w'),ensure_ascii=False,indent=2)
os.makedirs(R+'/valdir/src',exist_ok=True)
if os.path.exists(f'/home/claude/valdir/capas/fim/{n}.jpg'):shutil.copy(f'/home/claude/valdir/capas/fim/{n}.jpg',f'{R}/valdir/capas/{n}.jpg')
for f in ('base.sh','capa.py','sobe.py','tiktok.sh'):shutil.copy('/home/claude/valdir/capas/'+f,R+'/valdir/capas/')
for f in glob.glob('/home/claude/valdir/src/*.js'):shutil.copy(f,R+'/valdir/src/')
for f in ['efeitos.py','som.py','fala.py','cap.py','planos.py','previa.py','render.py','aj.py','guarda.py','ver.sh','pasta.sh','monta.sh','fila.sh','pagina.html','package.json']+[os.path.basename(x) for x in glob.glob('/home/claude/valdir/audio*.py')]:shutil.copy('/home/claude/valdir/'+f,R+'/valdir/')
for f in glob.glob('/home/claude/valdir/fala-*.json'):shutil.copy(f,R+'/valdir/')
g('add','-A','valdir');g('commit','-qm',f'Valdir {n}: {titulo}, programado para {data}');g('push','-q','origin','HEAD:valdir-voz')
import urllib.request,hashlib
u=f'https://raw.githubusercontent.com/15vitorgabriel/vg-instagram/valdir-video-{n}/video.mp4';print('programado',data,horas,'| vídeo público igual:',hashlib.md5(urllib.request.urlopen(u).read()).hexdigest()==hashlib.md5(open(V,'rb').read()).hexdigest())
