import json,math,heapq,numpy as np
from PIL import Image
t=json.load(open('../site/data/tram.json')); g={}
def k(p): return (round(p[0]),round(p[1]))
for w in t['gleise']:
    for a,b in zip(w,w[1:]):
        d=math.dist(a,b); g.setdefault(k(a),[]).append((k(b),d,b)); g.setdefault(k(b),[]).append((k(a),d,a))
# Gleisknoten nahe Dorf
P=t['pfad']; i=max(range(1,len(P)-1),key=lambda i:-math.hypot(P[i][0]-186.82,P[i][1]+628.56)); A,B=P[i],P[i+1]; print(A,B)
near=lambda p:min(g,key=lambda q:math.dist(q,p))
def path(s,e,ban):
    D={s:0};pr={};h=[(0,s)]
    while h:
        d,u=heapq.heappop(h)
        if u==e: break
        for v,w,_ in g[u]:
            if (u,v)==ban or (v,u)==ban: continue
            if d+w<D.get(v,1e9): D[v]=d+w;pr[v]=u;heapq.heappush(h,(d+w,v))
    if e not in D: return None
    r=[e]
    while r[-1]!=s: r.append(pr[r[-1]])
    return D[e],r[::-1]
s,e=near(A),near(B); r=path(s,e,None); print(s,e,r)
for q in t['gleise']:
    if min(math.hypot(p[0]-190,p[1]+640) for p in q)<90: print(len(q),q[0],q[-1])
im=Image.open('../site/data/fern.webp').convert('RGB'); a=np.array(im).astype('f4'); E,N=np.meshgrid(2600000+(np.arange(2048)+.5)*14400/2048,2614400*0+1273400-(np.arange(2048)+.5)*14400/2048)
w=(a>=250).all(-1); a[w]=np.roll(a,-420,0)[w]; a[(a>=250).all(-1)]=(95,110,75)
sat=a.max(-1)-a.min(-1)
from scipy import ndimage as ndi
fr=(ndi.uniform_filter(sat,60)<26)&(E<2606500); L=a.mean(-1,keepdims=True); ref=np.array([112,122,86.]); m=ndi.gaussian_filter(fr.astype('f4'),6)[...,None]; sw=a[(E<2607500)&(E>2604500)&(N<1265500)]; fm=a[fr]
b=(a-fm.mean(0))/fm.std(0)*sw.std(0)*.9+sw.mean(0); a=a*(1-m)+b*m; Image.fromarray(np.clip(a,0,255).astype('u1')).save('../site/data/fern.webp',quality=78,method=6); print(fr.mean())
