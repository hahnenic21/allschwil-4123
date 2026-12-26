from bg import *
import random,heapq,sys
from collections import Counter,defaultdict
import shapely.ops as so
random.seed(4123)
P0=P; osm=osm('strassen')+osm('schienen')+osm('knoten')+[e for e in osm('flaechen') if e['type']=='way' and e.get('tags',{}).get('amenity')=='parking']
m=np.load('b/mask.npy',mmap_mode='r'); Hh=Gitter(np.load('b/grid.npy'))
def cls(e,n):
    c,r=int((e-E0)*2),int((N1-n)*2)
    return int(m[r,c]) if 0<=r<m.shape[0] and 0<=c<m.shape[1] else 0
nodes={}
for e in osm:
    if e['type']=='node': nodes[e['id']]=(e.get('tags',{}),T.transform(e['lon'],e['lat']))
DR={'motorway':0,'trunk':0,'primary':0,'secondary':1,'tertiary':2,'residential':3,'unclassified':3,'living_street':4,'service':5,'track':6}
FT={'footway':7,'path':7,'pedestrian':7,'cycleway':7,'steps':7}
W=[e for e in osm if e['type']=='way' and 'geometry' in e and (e['tags'].get('highway') in DR or e['tags'].get('highway') in FT or e['tags'].get('highway') in('motorway_link','trunk_link','primary_link','secondary_link','tertiary_link'))]
def width(pts,isroad):
    Ls=[];Rs=[]
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        L=math.hypot(x1-x0,y1-y0)
        if L<.5: continue
        nx,ny=-(y1-y0)/L,(x1-x0)/L
        for k in range(max(1,int(L/6))):
            t=(k+.5)/max(1,int(L/6)); x,y=x0+(x1-x0)*t,y0+(y1-y0)*t
            if cls(x,y) not in(1,8,11,12): continue
            def go(s):
                d=0
                while d<11 and cls(x+nx*s*d,y+ny*s*d) in(1,8,11,12): d+=.5
                return d
            Ls.append(go(1));Rs.append(go(-1))
    if not Ls: return None
    return float(np.median(Ls)),float(np.median(Rs))
use=Counter()
R=[]
for e in W:
    t=e['tags'];h=t['highway'].replace('_link',''); c=DR.get(h,7); p=xy(e)
    if not Q.intersects(sg.LineString(p)): continue
    if t.get('area')=='yes' or (h=='service' and t.get('service')=='parking_aisle' and 0): continue
    un=t.get('layer','0') if t.get('tunnel') in('yes','building_passage') else None
    d={'n':e['nodes'],'p':p,'c':c,'t':t,'tun':t.get('tunnel')=='yes','br':t.get('bridge') not in(None,'no')}
    w=width(p,1) if c<7 else None
    dw={0:9 if h!='motorway' else 11,1:7.5,2:6.5,3:5.5,4:5,5:3.5,6:3,7:2}[c]
    if w:
        tot=w[0]+w[1]
        if tot<dw*2.2 and tot>2: d['w']=tot; d['sh']=(w[0]-w[1])/2 if abs(w[0]-w[1])/2<1.6 else 0
        else: d['w']=dw; d['sh']=0
    else: d['w']=dw; d['sh']=0
    R.append(d)
    for i,n in enumerate(e['nodes']): use[n]+=1 if 0<i<len(e['nodes'])-1 else 1.001
print(len(R),'Wege; mittlere Breite je Klasse',{c:round(np.mean([d['w'] for d in R if d['c']==c]),1) for c in range(8)})
deg=Counter()
for d in R:
    if d['c']<6:
        for i,n in enumerate(d['n']): deg[n]+=1 if i in(0,len(d['n'])-1) else 2
names=['']; nidx={'':0}; nd={}; ndl=[]; edges=[]
def N(i,p):
    if i not in nd: nd[i]=len(ndl); ndl.append([round(p[0]-2607200,1),round(1266100-p[1],1)])
    return nd[i]
for d in R:
    t=d['t']; nm=t.get('name','')
    if nm not in nidx: nidx[nm]=len(names); names.append(nm)
    ow=1 if t.get('oneway')=='yes' or t.get('junction')=='roundabout' else -1 if t.get('oneway')=='-1' else 0
    dv=0 if d['c']>=7 or t.get('motor_vehicle') in('no','private') and d['c']>=5 or t.get('access') in('no',) else 1
    sp=t.get('maxspeed','');sp=int(sp) if sp.isdigit() else {0:80 if t['highway'].startswith('motor') else 50,1:50,2:50,3:30,4:20,5:20,6:30,7:5}[d['c']]
    s=0
    for i in range(1,len(d['n'])):
        if i==len(d['n'])-1 or use[d['n'][i]]>1.5:
            pts=d['p'][s:i+1]
            if sg.LineString(pts).length>.3:
                a,b=N(d['n'][s],pts[0]),N(d['n'][i],pts[-1])
                edges.append([a,b,d['c'],ow,sp,nidx[nm],round(d['w'],1),round(d['sh'],1),dv|(2 if d['tun'] else 0)|(4 if d['br'] else 0),[round(v,1) for q in pts[1:-1] for v in (q[0]-2607200,1266100-q[1])]])
            s=i
print('Knoten',len(ndl),'Kanten',len(edges))
# ---- Tramlinien
BK=pickle.load(open('b/bruecken.pkl','rb')); bt=STRtree([x['l'] for x in BK['lines']])
def hoch(e,n,br=False):
    g=float(Hh(e,n)); q=sg.Point(e,n); b=None
    for i in bt.query(q.buffer(12)):
        x=BK['lines'][i]; d=x['l'].distance(q)-x['w']/2
        if d<(1.5 if not br else 8) and (b is None or d<b[0]): b=(d,x)
    if b is None: return g
    y=float(np.interp(b[1]['l'].project(q),b[1]['s'],b[1]['h'])); return y if br or b[1]['l'].distance(q)<.4 else g
tg={}; tracks=[]; GL=[]
for e in osm:
    t=e.get('tags',{}) 
    if e['type']=='way' and t.get('railway') in('tram','rail','light_rail') and t.get('tunnel')!='yes':
        q=xy(e)
        if not Q.intersects(sg.LineString(q)): continue
        br=t.get('bridge') not in(None,'no'); GL.append((q,br,t['railway']))
        if t['railway']=='tram': tracks.append(q)
    if e['type']=='way' and t.get('railway')=='tram':
        q=xy(e)
        for (n0,a),(n1,b) in zip(zip(e['nodes'],q),list(zip(e['nodes'],q))[1:]):
            d=math.dist(a,b); tg.setdefault(n0,[a,[]])[1].append((n1,d)); tg.setdefault(n1,[b,[]])[1].append((n0,d))
def link(A,B,hd,mx=1600):                       # kuerzester Gleisweg ohne scharfe Wende
    na=min(tg,key=lambda k:math.dist(tg[k][0],A)); nb=min(tg,key=lambda k:math.dist(tg[k][0],B)); Dd={};pr={};h=[(0,0,na,None)]; c=0
    while h:
        d,_,u,v=heapq.heappop(h)              # v = vorheriger Knoten
        if (u,v) in Dd: continue
        Dd[(u,v)]=1
        if u==nb and d>0: 
            r=[u]; k=(u,v)
            while k in pr: k=pr[k]; r.append(k[0])
            return [tg[x][0] for x in r[::-1]]
        if d>mx: return None
        pu=tg[u][0]; di=(pu[0]-tg[v][0][0],pu[1]-tg[v][0][1]) if v else hd
        for w,l in tg[u][1]:
            dv=(tg[w][0][0]-pu[0],tg[w][0][1]-pu[1]); cs=(di[0]*dv[0]+di[1]*dv[1])/((math.hypot(*di) or 1)*(math.hypot(*dv) or 1))
            if cs<.2 or (w,u) in Dd: continue
            c+=1
            if (w,u) not in pr: pr[(w,u)]=(u,v)
            heapq.heappush(h,(d+l,c,w,u))
    return None
rel=[e for e in osm if e['type']=='relation' and e['tags'].get('route')=='tram' and e['tags'].get('ref')]
def chain(r):
    segs=[[T.transform(p['lon'],p['lat']) for p in mm['geometry']] for mm in r['members'] if mm['type']=='way' and mm.get('role','') in('','forward') and mm.get('geometry')]
    out=[]
    for i,s in enumerate(segs):
        if not out:
            if i+1<len(segs):
                nx=segs[i+1]
                if min(math.dist(s[0],nx[0]),math.dist(s[0],nx[-1]))<min(math.dist(s[-1],nx[0]),math.dist(s[-1],nx[-1])): s=s[::-1]
            out=list(s); continue
        if math.dist(out[-1],s[-1])<math.dist(out[-1],s[0]): s=s[::-1]
        if math.dist(out[-1],s[0])>4:
            k=link(out[-1],s[0],(out[-1][0]-out[-2][0],out[-1][1]-out[-2][1])); out+=k[1:] if k else [None]
        out+=s[1:] if out[-1] and math.dist(out[-1],s[0])<1 else s
    # laengstes zusammenhaengendes Stueck im Gebiet
    best=[];cur=[]
    for q in out+[None]:
        if q is None or not Q.contains(sg.Point(q)):
            if len(cur)>len(best): best=cur
            cur=[]
        else: cur.append(q)
    return best
ln=lambda p:sum(math.dist(a,b) for a,b in zip(p,p[1:]))
stn=[(t.get('name',''),p) for t,p in nodes.values() if t.get('railway')=='tram_stop']; TL=[]
for ref in sorted({r['tags']['ref'] for r in rel},key=lambda s:(len(s),s)):
    C=sorted([c for c in (chain(r) for r in rel if r['tags']['ref']==ref) if len(c)>10],key=ln,reverse=True)
    if not C or ln(C[0])<1500: continue
    A=C[0]; bk=[c for c in C[1:] if math.dist(c[0],A[-1])<900 and math.dist(c[-1],A[0])<900 and ln(c)>.6*ln(A)]
    if not bk: print('Linie',ref,'keine Rueckfahrt',round(ln(A))); continue
    B=bk[0]; hd=lambda q:(q[-1][0]-q[-2][0],q[-1][1]-q[-2][1]); k1=link(A[-1],B[0],hd(A)); k2=link(B[-1],A[0],hd(B))
    if not k1 and not k2: print('Linie',ref,'keine Schlaufe'); 
    if k1: Pt=A+k1[1:]+B
    elif k2: Pt=B+k2[1:]+A
    else: Pt=A
    zu=bool(k1 and k2)
    if zu: Pt=Pt+k2[1:]
    q=[Pt[0]]
    for z in Pt[1:]:
        if math.dist(z,q[-1])>.4: q.append(z)
    mx=max(math.dist(a,b) for a,b in zip(q,q[1:]))
    # Hoehen: auf Bruecken Deckhoehe
    c=[0]
    for a,b in zip(q,q[1:]): c.append(c[-1]+math.dist(a,b))
    l=sg.LineString(q); L=c[-1]; ss=np.arange(0,L,6.); pt=[l.interpolate(s) for s in ss]; y=np.array([hoch(p.x,p.y,True) if any(BK['lines'][i]['l'].distance(p)<2.6 for i in bt.query(p.buffer(3))) else float(Hh(p.x,p.y)) for p in pt]); 
    for i in range(1,len(y)): y[i]=np.clip(y[i],y[i-1]-.55,y[i-1]+.55)
    for i in range(len(y)-2,-1,-1): y[i]=np.clip(y[i],y[i+1]-.55,y[i+1]+.55)
    H_=[]                                       # Halte entlang des Weges (jede Durchfahrt)
    for nm,pp in stn:
        i=0
        while i<len(q)-1:
            a,b=q[i],q[i+1]; dx,dy=b[0]-a[0],b[1]-a[1]; t=max(0,min(1,((pp[0]-a[0])*dx+(pp[1]-a[1])*dy)/(dx*dx+dy*dy or 1)))
            if math.dist(pp,(a[0]+dx*t,a[1]+dy*t))<1.0: H_.append([nm,round(c[i]+t*math.dist(a,b),1)]); i+=1
            i+=1
    H_.sort(key=lambda s:s[1]); h2=[]
    for s in H_:
        if not h2 or s[1]-h2[-1][1]>40: h2.append(s)
    TL.append({'nr':ref,'zu':zu,'p':[[round(p.x-OX,2),round(OZ-p.y,2),round(float(h),2)] for p,h in zip(pt,y)],'halt':h2}); print('Linie',ref,round(L),'m Halte',len(h2),'geschlossen',zu,'max Stueck',round(mx),flush=True)
json.dump(TL,open('../docs/data/tram.json','w'),ensure_ascii=False,separators=(',',':')); 
def dicht(q,st):
    l=sg.LineString(q); n=max(1,round(l.length/st)); return [l.interpolate(i/n,True) for i in range(n+1)]
RA=[]
for q,br,art in GL:
    pt=dicht(q,2.5); RA.append((art,[(p.x,p.y,hoch(p.x,p.y,True) if br else float(Hh(p.x,p.y))) for p in pt]))
pickle.dump(RA,open('b/gleise.pkl','wb'))
# ---- Markierungen (LV95) fuer das Bemalen
mk={'dash':[],'zebra':[],'giveway':[],'stop':[],'cycle':[],'rail':tracks,'park':[],'thirty':[]}
wayof=defaultdict(list)
for d in R:
    if d['c']<6:
        for i,n in enumerate(d['n']): wayof[n].append((d,i))
def dirat(d,i):
    p=d['p']; a=p[max(0,i-1)];b=p[min(len(p)-1,i+1)];L=math.dist(a,b) or 1; return (b[0]-a[0])/L,(b[1]-a[1])/L
zn=[]
for i,(t,p) in nodes.items():
    h=t.get('highway')
    if h in('crossing','give_way','stop') and i in wayof:
        d,k=min(wayof[i],key=lambda q:q[0]['c']); dx,dy=dirat(d,k); w=d['w']; cx,cy=p[0]-dy*d['sh'],p[1]+dx*d['sh']
        if h=='crossing' and t.get('crossing')!='unmarked' and t.get('crossing:markings') not in('no',) and d['c']<=4:
            mk['zebra'].append((cx,cy,dx,dy,w)); zn.append((cx,cy))
        elif h!='crossing': mk['giveway' if h=='give_way' else 'stop'].append((cx,cy,dx,dy,w,t.get('direction','forward')))
jn=[p for i,p in ((n,d['p'][k]) for d in R if d['c']<5 for k,n in enumerate(d['n'])) if deg[i]>=3]
Jt=STRtree([sg.Point(p) for p in jn]+[sg.Point(p) for p in zn]); JP=jn+zn
def nearj(x,y,r): return len(Jt.query(sg.Point(x,y).buffer(r)))>0 and any(math.dist((x,y),JP[k])<r for k in Jt.query(sg.Point(x,y).buffer(r)))
def samp(p,step):
    L=sg.LineString(p); k=0
    while k<L.length:
        a=L.interpolate(k);b=L.interpolate(min(L.length,k+step)); yield k,a.x,a.y,b.x,b.y; k+=step
for d in R:
    t=d['t']
    if d['tun']: continue
    if d['c']<=2 and not t.get('oneway')=='yes' and t.get('lane_markings')!='no' and d['w']>=5.6 and t.get('junction')!='roundabout':
        for k,x0,y0,x1,y1 in samp(d['p'],1.5):
            if int(k/1.5)%5 in(0,1) and not nearj(x0,y0,7):
                L=math.hypot(x1-x0,y1-y0)
                if L<.8: continue
                nx,ny=-(y1-y0)/L*d['sh'],(x1-x0)/L*d['sh']; mk['dash'].append((x0+nx,y0+ny,x1+nx,y1+ny))
    cy=[t.get('cycleway:both')=='lane' or t.get('cycleway')=='lane' or t.get('cycleway:left')=='lane',t.get('cycleway:both')=='lane' or t.get('cycleway')=='lane' or t.get('cycleway:right')=='lane']
    if d['c']<=3 and any(cy) and d['w']>6.5:
        for k,x0,y0,x1,y1 in samp(d['p'],1):
            L=math.hypot(x1-x0,y1-y0)
            if int(k)%2 or L<.6 or nearj(x0,y0,6): continue
            for s,on in((1,cy[0]),(-1,cy[1])):
                if on: o=d['sh']+s*(d['w']/2-1.5); nx,ny=-(y1-y0)/L*o,(x1-x0)/L*o; mk['cycle'].append((x0+nx,y0+ny,x1+nx,y1+ny))
# ---- parkierte Autos entlang Quartierstrassen
from shapely.prepared import prep
PP=prep(P); QP=prep(Q)
cars=[]
for d in R:
    if d['c']!=3 or d['w']<5.6 or d['tun']: continue
    side=random.choice((1,-1)); L=sg.LineString(d['p']); k=6; run=0
    while k<L.length-6:
        a=L.interpolate(k-2.6);b=L.interpolate(k+2.6); x,y=(a.x+b.x)/2,(a.y+b.y)/2; l=math.dist((a.x,a.y),(b.x,b.y))
        ux,uy=(b.x-a.x)/l,(b.y-a.y)/l; o=d['sh']+side*(d['w']/2-1.05); px,py=x-uy*o,y+ux*o
        o2=d['sh']+side*(d['w']/2+.8); o3=d['sh']+side*(d['w']/2+3)
        free=not nearj(x,y,13) and PP.contains(sg.Point(px,py)) and all(cls(x+ux*q-uy*o,y+uy*q+ux*o)in(1,11) for q in(-2.3,0,2.3)) and all(cls(x+ux*q-uy*oo,y+uy*q+ux*oo) in(2,3,7,4,5) for q in(-2,0,2) for oo in(o2,o3))
        if free and run<6:
            ang=math.atan2(ux,-uy)+(math.pi if side>0 else 0)   # Fahrtrichtung in Spielkoordinaten (x, z=-N)
            mk['park'].append((px,py,ux,uy,5.2,2.0,1)); run+=1
            if random.random()<.62: cars.append([round(px-2607200,2),round(1266100-py,2),round(math.atan2(ux*side*-1,-uy*side*-1),3)])
            k+=5.4
        else:
            if run>=6: k+=16
            else: k+=2.5
            if run: side=random.choice((side,side,-side))
            run=0
lots=[]
for e in osm:
    if e['type']=='way' and e['tags'].get('amenity')=='parking' and e['tags'].get('parking','surface') in('surface','street_side','lane') and len(e.get('geometry',[]))>3:
        g=sg.Polygon(xy(e)).buffer(0)
        if not P.buffer(100).contains(g.centroid) or g.area<40: continue
        ang=[cls(p[0],p[1]) for p in [g.representative_point().coords[0]]][0]
        if ang==7: continue
        r=list(g.minimum_rotated_rectangle.exterior.coords); a,b,c=r[0],r[1],r[2]
        if math.dist(a,b)<math.dist(b,c): a,b,c=b,c,r[3]
        LL=math.dist(a,b);D=math.dist(b,c); u=((b[0]-a[0])/LL,(b[1]-a[1])/LL); v=((c[0]-b[0])/D,(c[1]-b[1])/D)
        if D<4.2:                                   # Laengsparkplaetze
            rows=[(D/2,'l')]
        else:
            rows=[];q=0
            while q+5<=D+.3:
                rows.append((q+2.5,'q')); q+=5 if len(rows)%2==0 else 11
        n=0
        for q,k in rows:
            s=.2; st=5.4 if k=='l' else 2.5
            while s+st<=LL:
                x=a[0]+u[0]*(s+st/2)+v[0]*q;y=a[1]+u[1]*(s+st/2)+v[1]*q
                bx=[(x+u[0]*i*st*.45+v[0]*j*(1 if k=='l' else 2.3),y+u[1]*i*st*.45+v[1]*j*(1 if k=='l' else 2.3)) for i in(-1,1) for j in(-1,1)]
                if all(g.buffer(.4).contains(sg.Point(z)) and cls(*z) in(1,10,0,3) for z in bx):
                    dd=u if k=='l' else v; mk['park'].append((x,y,dd[0],dd[1],st if k=='l' else 5.0,2.0 if k=='l' else 2.5,0)); n+=1
                    if random.random()<.45:
                        f=random.choice((1,-1)); cars.append([round(x-2607200,2),round(1266100-y,2),round(math.atan2(dd[0]*f,-dd[1]*f),3)])
                s+=st
        if n: lots.append([list(g.exterior.coords)])
mk['lots']=lots
print('parkierte Autos',len(cars),'Parkflaechen',len(lots),{k:len(v) for k,v in mk.items()})
# ---- Moebel
F=defaultdict(list)
def add(k,x,y,rot=0,*a): F[k].append([round(x-2607200,1),round(1266100-y,1),round(rot,2),*a])
def nearest_road(x,y):
    q=sg.Point(x,y); i=RT.nearest(q); return RL[i]
RL=[d for d in R if d['c']<6]; RT=STRtree([sg.LineString(d['p']) for d in RL])
mp={('amenity','bench'):'bank',('amenity','waste_basket'):'abfall',('highway','bus_stop'):'bus',('highway','traffic_signals'):'ampel',('amenity','post_box'):'post',('amenity','fountain'):'brunnen',('amenity','drinking_water'):'brunnen',('barrier','bollard'):'poller',('leisure','picnic_table'):'tisch',('leisure','playground'):'spiel',('amenity','recycling'):'recycling',('amenity','charging_station'):'laden',('amenity','clock'):'uhr'}
for i,(t,p) in nodes.items():
    if not QP.contains(sg.Point(p)): continue
    for (k,v),nm in mp.items():
        if t.get(k)==v:
            d=nearest_road(*p); l=sg.LineString(d['p']); s=l.project(sg.Point(p)); a=l.interpolate(s); 
            add(nm,p[0],p[1],math.atan2(a.x-p[0],-(a.y-p[1])),*( [t.get('name','')] if nm=='bus' else []))
# Laternen abwechselnd, auf Trottoir- oder Strassenrand
occ=set()
for d in R:
    if d['c']>4 or d['tun']: continue
    L=sg.LineString(d['p']);k=12;s=1
    while k<L.length:
        a=L.interpolate(k);b=L.interpolate(min(L.length,k+.5));l=math.dist((a.x,a.y),(b.x,b.y)) or 1;ux,uy=(b.x-a.x)/l,(b.y-a.y)/l
        for sd in(s,-s):
            o=d['sh']+sd*(d['w']/2+.45);x,y=a.x-uy*o,a.y+ux*o; key=(int(x/14),int(y/14))
            if cls(x,y) in(2,3,10,4,12) and key not in occ and QP.contains(sg.Point(x,y)):
                occ.add(key); add('laterne',x,y,math.atan2(a.x-x,-(a.y-y))); break
        s=-s;k+=30
print({k:len(v) for k,v in F.items()})
pickle.dump(mk,open('b/mk.pkl','wb'))
json.dump({'n':ndl,'e':edges,'names':names,'zebra':[[round(z[0]-2607200,1),round(1266100-z[1],1),round(z[2],2),round(-z[3],2),round(z[4],1)] for z in mk['zebra']]},open('../docs/data/netz.json','w'),ensure_ascii=False,separators=(',',':'))
gr={k:[[round(x-OX,1),round(OZ-y,1)] for x,y in g.simplify(1.5).exterior.coords] for k,g in G_.items()}
json.dump({'autos':cars,'grenze':gr,**F},open('../docs/data/moebel.json','w'),ensure_ascii=False,separators=(',',':'))
