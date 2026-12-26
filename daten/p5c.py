import json,math,shapely.geometry as sg
t=json.load(open('../site/data/tram.json')); P=t['pfad']
if len(P)<300:
    i=min(range(len(P)),key=lambda i:math.hypot(P[i][0]-186.82,P[i][1]+628.56)); W=next(w for w in t['gleise'] if len(w)==27 and math.hypot(w[0][0]-186.8,w[0][1]+628.6)<1); P=P[:i+1]+W[1:-1]+P[i+1:]
raw=json.load(open('tram.json'))['stops']; hin=sg.LineString(P[:141]); cum=[0]
for a,b in zip(P,P[1:]): cum.append(cum[-1]+math.dist(a,b))
half=cum[i+13]; from bisect import bisect
def cut(a,b): return sg.LineString([p for p,c in zip(P,cum) if a<=c<=b])
st=[]
for a,b in((0,half),(half,cum[-1])):
    l=cut(a,b); o=next(c for c in cum if c>=a)
    for n,x,z in raw:
        q=sg.Point(x,z)
        if l.distance(q)<1.2 and l.project(q)>.1: st.append([n,round(o+l.project(q),1)])
st.sort(key=lambda s:s[1]); r=[]
for s in st:
    if not r or s[1]-r[-1][1]>20: r.append(s)
t['pfad']=P;t['halt']=r;print(len(P),cum[-1],r); json.dump(t,open('../site/data/tram.json','w'),ensure_ascii=False,separators=(',',':'))
