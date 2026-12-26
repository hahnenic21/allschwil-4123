import os,urllib.request,concurrent.futures as c,shutil
def one(l):
    u,p=l.split()
    r=urllib.request.urlopen(urllib.request.Request(u,method='HEAD'),timeout=30); n=int(r.headers['Content-Length'])
    if os.path.exists(p) and os.path.getsize(p)==n: return
    for a in range(4):
        try:
            with urllib.request.urlopen(u,timeout=40) as r,open(p,'wb') as f: shutil.copyfileobj(r,f,1<<20)
            if os.path.getsize(p)==n: return
        except Exception as e: err=e
    print('FAIL',u,err)
with c.ThreadPoolExecutor(5) as ex: list(ex.map(one,open('jobs.txt').read().split('\n')))
