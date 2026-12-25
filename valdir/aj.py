# uso: from aj import R; r=R('src/ep05.js'); r(a,b); r.fim()
class R:
    def __init__(s,p):s.p=p;s.t=open(p).read()
    def __call__(s,a,b,n=1):
        assert s.t.count(a)>=1,('NAO ACHEI',a);s.t=s.t.replace(a,b,n) if n else s.t.replace(a,b)
    def fim(s):open(s.p,'w').write(s.t)
