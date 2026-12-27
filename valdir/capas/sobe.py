# python3 capas/sobe.py NN : põe tiktok.mp4 ao lado do video.mp4 no ramo do vídeo
import subprocess as sp,sys,os,hashlib,urllib.request
R=os.environ.get('REPO','/home/claude/vg-instagram');E=dict(os.environ,**{k:v for a in('AUTHOR','COMMITTER') for k,v in{f'GIT_{a}_NAME':'vg-bot',f'GIT_{a}_EMAIL':'41898282+github-actions[bot]@users.noreply.github.com'}.items()})
g=lambda *a,**k:sp.run(['git','-C',R,*a],check=True,capture_output=True,text=True,env=E,**k).stdout.strip()
for n in sys.argv[1:]:
    g('fetch','-q','--depth','1','origin',f'valdir-video-{n}');v=g('rev-parse','FETCH_HEAD:video.mp4');T=f'/home/claude/valdir/capas/tk/{n}.mp4'
    b=g('hash-object','-w',T);t=g('mktree',input=f'100644 blob {b}\ttiktok.mp4\n100644 blob {v}\tvideo.mp4\n');c=g('commit-tree',t,'-m',f'Valdir {n}: video e copia do TikTok com capa');g('push','-f','-q','origin',f'{c}:refs/heads/valdir-video-{n}')
    u=f'https://raw.githubusercontent.com/15vitorgabriel/vg-instagram/valdir-video-{n}/tiktok.mp4';print(n,'no ar igual:',hashlib.md5(urllib.request.urlopen(u).read()).hexdigest()==hashlib.md5(open(T,'rb').read()).hexdigest())
