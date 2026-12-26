# Schritt 3: Gebaeude je Kachel, Tueren, Laeden, Mauern, Becken, Baeume, Hecken, Kulisse
import numpy as np, json, pickle, math, gzip, os, struct, csv, random
import shapely.geometry as sg, shapely
from shapely.strtree import STRtree
from collections import defaultdict,Counter
from pyproj import Transformer
from scipy import ndimage as ndi
import mapbox_earcut as earcut
from array import array
random.seed(1); rng=np.random.default_rng(1)
E0,N1,OX,OZ=2604400,1268600,2607200,1266100; S=200
P=pickle.load(open('grenze.pkl','rb')); Q=P.buffer(230)
CH=set((cx,cz) for cz in range(25) for cx in range(28) if Q.intersects(sg.box(E0+cx*S,N1-(cz+1)*S,E0+(cx+1)*S,N1-cz*S)))
G=np.load('grid.npy')
def H(e,n):
    x=(np.asarray(e)-E0)/2.5; z=(N1-np.asarray(n))/2.5
    return ndi.map_coordinates(G,[np.atleast_1d(z),np.atleast_1d(x)],order=1,mode='nearest')
OUT='../site/data/c'; os.makedirs(OUT,exist_ok=True)
gwr={}
for k in('bl','bs'):
    for r in csv.DictReader(open(f'raw/gwr_{k}/gebaeude_batiment_edificio.csv',encoding='utf-8-sig'),delimiter='\t'):
        if r['GGDENR'] in('2762','2701','2765','2774','2771'): gwr[r['EGID']]=r
ent=defaultdict(list); adr=[]
for k in('bl','bs'):
    for r in csv.DictReader(open(f'raw/gwr_{k}/eingang_entree_entrata.csv',encoding='utf-8-sig'),delimiter='\t'):
        if r['EGID'] in gwr and r['DKODE']:
            e,n=float(r['DKODE']),float(r['DKODN']); ent[r['EGID']].append((e,n))
            if r['DPLZ4']=='4123' and r['DEINR'] and P.contains(sg.Point(e,n)): adr.append((r['STRNAME'],r['DEINR'],round(e-OX),round(OZ-n)))
T=Transformer.from_crs(4326,2056,always_xy=True)
osm=json.load(open('raw/osm.json'))['elements']
pois=[]
SH={'shop','amenity'}
AM={'restaurant':'restaurant','cafe':'cafe','bar':'bar','pub':'bar','fast_food':'imbiss','pharmacy':'apotheke','bank':'bank','post_office':'post','fuel':'tankstelle'}
for e in osm:
    t=e.get('tags',{}); k=t.get('shop') or AM.get(t.get('amenity'))
    if not k or k in('vacant','no') or e['type']=='relation': continue
    if e['type']=='node': x,y=T.transform(e['lon'],e['lat'])
    else:
        g=e['geometry']; x,y=T.transform(np.mean([p['lon'] for p in g]),np.mean([p['lat'] for p in g]))
    if P.buffer(60).contains(sg.Point(x,y)): pois.append({'x':x,'y':y,'art':k,'name':t.get('name') or t.get('brand') or t.get('operator') or '', 'zeit':t.get('opening_hours','')})
print('Laeden/Lokale',len(pois))
DORF=(2607330,1266700)
B=pickle.load(open('bld_in.pkl','rb')); B.reverse(); chunk=defaultdict(lambda:{'v':array('f'),'segs':[]}); far=pickle.load(open('far.pkl','rb')); WG=[]; stat=Counter(); foot=[]
def style(d,h,area):
    g=gwr.get(d['egid']); art=d['art']
    if art in('Sakrales Gebaeude','Sakraler Turm','Kapelle'): return 8,0
    if g:
        kl=int(g['GKLAS'] or 0); p=int(g['GBAUP'] or 0); y=int(g['GBAUJ'] or 0) or {8011:1900,8012:1933,8013:1953,8014:1965,8015:1975,8016:1983,8017:1988,8018:1993,8019:1998,8020:2003,8021:2008,8022:2013,8023:2018}.get(p,1965)
        if kl==1272: return 8,y
        if kl in(1263,1130,1261,1264,1265): return 11,y
        if kl in(1220,1211,1212): return 5,y
        if kl in(1230,1251,1252,1241): return 6 if h<14 else 5,y
        if kl in(1271,1276,1277,1278): return 9,y
        if kl==1242 or (int(g['GKAT'] or 0)==1060 and area<70): return 7,y
        v=d['c']; near=math.dist(v,DORF)<430
        if near and y<1900: return 2,y
        if near and y<1920 and random.random()<.45: return 2,y
        if kl in(1122,) or (g['GASTW'] and int(g['GASTW'])>=4): return (1 if y<1946 else 3 if y<1991 else 4),y
        return (1 if y<1946 else 0 if y<1996 else 4),y
    if area<45 or h<3.4: return 7,1980
    if area>900: return 6,1980
    return 0,1970
while B:
    d=B.pop()
    if not d['S']: continue
    allv=np.concatenate([r[0] for k,r in d['S']]); c=allv[:,:2].mean(0); d['c']=c
    cx,cz=int((c[0]-E0)//S),int((N1-c[1])//S)
    grd=[sg.Polygon(r[0][:,:2]).buffer(.02) for k,r in d['S'] if k==2 and len(r[0])>3]
    fp=shapely.unary_union(grd) if grd else None
    if fp is not None: foot.append(fp)
    pts=np.concatenate([r[0][:,:2] for k,r in d['S'] if k==2] or [allv[:,:2]])
    gh=H(pts[:,0],pts[:,1]); base=float(np.percentile(gh,40)); top=float(allv[:,2].max()); h=top-base
    st,yr=style(d,h,fp.area if fp is not None else 50); d['st']=st; stat[st]+=1
    g=gwr.get(d['egid']); seed=random.randrange(256)
    # Wandgruppen
    groups=defaultdict(list)
    for k,r in d['S']:
        if k!=1: continue
        p=r[0][:-1]; 
        if len(p)<3: continue
        n=np.zeros(3); q=np.roll(p,-1,0)
        n[0]=((p[:,1]-q[:,1])*(p[:,2]+q[:,2])).sum(); n[1]=((p[:,2]-q[:,2])*(p[:,0]+q[:,0])).sum(); n[2]=((p[:,0]-q[:,0])*(p[:,1]+q[:,1])).sum()
        L=np.linalg.norm(n)
        if L<1e-3: continue
        n/=L
        if abs(n[2])>.6: groups[('r',)].append((p,r,n)); continue
        a=math.atan2(n[1],n[0]); o=(n[0]*(p[:,0].mean()-c[0])+n[1]*(p[:,1].mean()-c[1]))/max(.2,math.hypot(n[0],n[1]))
        groups[(round(a/.0873)%72,round(o/.35))].append((p,r,n))
    out=chunk[(cx,cz)]; ox,oz=E0+cx*S+100,N1-cz*S-100
    def emit(tri,nn,u,v,fl,kind,s2,tint,bays,door):
        for i in tri: out['v'].extend((i[0]-ox,i[2]-base,oz-i[1],nn[0],nn[2],-nn[1],u(i),v(i),kind,s2,tint,fl,bays,door,seed,base))
    walls=[]
    for key,W in groups.items():
        if key[0]=='r': continue
        n=np.mean([w[2] for w in W],0); l=math.hypot(n[0],n[1]); tx,ty=-n[1]/l,n[0]/l
        us=[((w[0][:,0]-c[0])*tx+(w[0][:,1]-c[1])*ty) for w in W]; iv=sorted((u.min(),u.max(),i) for i,u in enumerate(us)); cur=[];end=None
        def flush(cur):
            u0=min(us[i].min() for i in cur);u1=max(us[i].max() for i in cur)
            zz=np.concatenate([W[i][0][:,2] for i in cur]); uu=np.concatenate([us[i] for i in cur])
            e0=zz[uu<u0+.4].max();e1=zz[uu>u1-.4].max(); eav=min(e0,e1)
            walls.append({'i':[W[i] for i in cur],'u0':u0,'u1':u1,'t':(tx,ty),'n':(n[0]/l,n[1]/l),'eave':eav,'top':zz.max(),'bot':zz.min()})
        for a,b,i in iv:
            if end is not None and a>end+.35: flush(cur);cur=[];end=None
            cur.append(i); end=b if end is None else max(end,b)
        if cur: flush(cur)
    if walls:
        eavH=np.median([w['eave'] for w in walls if w['u1']-w['u0']>3] or [w['eave'] for w in walls])-base
    # Eingang auf naechster Wand
    dl=[]
    for (ex,ey) in ent.get(d['egid'],[])[:6]:
        best=None
        for wi,w in enumerate(walls):
            if w['u1']-w['u0']<1.6 or w['bot']>base+1.2: continue
            u=(ex-c[0])*w['t'][0]+(ey-c[1])*w['t'][1]; uc=min(max(u,w['u0']+.8),w['u1']-.8)
            p0=w['i'][0][0][0]; dist=abs((ex-p0[0])*w['n'][0]+(ey-p0[1])*w['n'][1])+abs(u-uc)
            if best is None or dist<best[0]: best=(dist,wi,uc)
        if best: dl.append(best)
    doors={wi:u for _,wi,u in dl}
    if not doors and walls and st in(6,7,9,0):
        wi=max(range(len(walls)),key=lambda i:walls[i]['u1']-walls[i]['u0']); doors={wi:(walls[wi]['u0']+walls[wi]['u1'])/2}
    BW={0:3.1,1:2.7,2:2.4,3:3.2,4:3.4,5:3.0,6:5.0,7:3.0,8:4.2,9:4.0,11:3.2}[st]; FH={5:3.4,6:4.8,7:2.7,8:7.5,9:4.2,11:3.5}.get(st,2.85)
    tint=random.randrange(256)
    for wi,w in enumerate(walls):
        L=w['u1']-w['u0']; bays=max(1,round(L/BW)); eh=max(w['eave']-base,1.0) if w['bot']<base+1.5 else max(w['eave']-base,1)
        fl=max(1,round(eh/FH)); gs=int(g['GASTW']) if g and g['GASTW'] else 0
        if gs and 2.3<eh/gs<3.9 and st not in(8,): fl=gs
        fh=eh/fl if eh/fl<FH*1.5 else FH
        if eh<2: fl=0; fh=2.8
        if L<1.3: bays=0
        db=255
        if wi in doors: db=min(bays-1,int((doors[wi]-w['u0'])/L*bays)) if bays else 255
        w.update(bays=bays,fl=fl,fh=fh,idx0=len(out['v'])//16)
        for p,r,n in w['i']:
            rings=[q[:-1] for q in r]; flat=np.concatenate(rings); uu=(flat[:,0]-c[0])*w['t'][0]+(flat[:,1]-c[1])*w['t'][1]
            if len(flat)==3: ix=[0,1,2]
            else:
                ends=np.cumsum([len(q) for q in rings]).astype('u4'); ix=earcut.triangulate_float64(np.stack([uu,flat[:,2]],1),ends)
            U=lambda i:((i[0]-c[0])*w['t'][0]+(i[1]-c[1])*w['t'][1]-w['u0'])/L*max(bays,1); V=lambda i:(i[2]-base)/fh
            for a in range(0,len(ix),3):
                t=[flat[ix[a]],flat[ix[a+1]],flat[ix[a+2]]]; nn=np.cross(t[1]-t[0],t[2]-t[0])
                if np.linalg.norm(nn)<1e-4: continue
                if nn@n<0: t=[t[0],t[2],t[1]]
                emit(t,(w['n'][0],w['n'][1],0),U,V,fl,0,st,tint,bays,db)
        w['idx1']=len(out['v'])//16
        a=(c[0]+w['t'][0]*w['u0']+0,0); p0=w['i'][0][0][0]; o=(p0[0]-c[0])*w['n'][0]+(p0[1]-c[1])*w['n'][1]
        A=(c[0]+w['t'][0]*w['u0']+w['n'][0]*o,c[1]+w['t'][1]*w['u0']+w['n'][1]*o); Z=(c[0]+w['t'][0]*w['u1']+w['n'][0]*o,c[1]+w['t'][1]*w['u1']+w['n'][1]*o)
        w['A'],w['Z']=A,Z; del w['i']
        if L>.3: out['segs'].append((A[0]-OX,OZ-A[1],Z[0]-OX,OZ-Z[1],w['bot'] if w['bot']>base+1.7 else base-3,w['top'])); 
        if L>2.5 and w['bot']<base+1.5: WG.append((A,Z,w,(cx,cz),base,st))
    # Daecher
    for k,r in d['S']:
        if k!=0 : continue
        rings=[q[:-1] for q in r]; flat=np.concatenate(rings)
        if len(flat)<3: continue
        if len(flat)==3: ix=[0,1,2]
        else: ix=earcut.triangulate_float64(flat[:,:2].copy(),np.cumsum([len(q) for q in rings]).astype('u4'))
        for a in range(0,len(ix),3):
            t=[flat[ix[a]],flat[ix[a+1]],flat[ix[a+2]]]; nn=np.cross(t[1]-t[0],t[2]-t[0]); l=np.linalg.norm(nn)
            if l<1e-4: continue
            nn/=l
            if nn[2]<0: nn=-nn; t=[t[0],t[2],t[1]]
            flat_=nn[2]>.985
            emit(t,nn,lambda i:0,lambda i:0,0,1,1 if flat_ else 0,tint,0,255)
print('Stile',dict(stat),'Kulisse',len(far),'Dreiecke',sum(len(c['v']) for c in chunk.values())//48)
# ---- Laeden an Waende
tree=STRtree([sg.LineString([a,z]) for a,z,*_ in WG]); used=defaultdict(list); net=json.load(open('../site/data/netz.json'))
RL=STRtree([sg.LineString([net['n'][e[0]]]+[e[9][i:i+2] for i in range(0,len(e[9]),2)]+[net['n'][e[1]]]) for e in net['e'] if e[2]<=5 or e[2]==7])
RG=RL.geometries; shops=[]
for p in pois:
    pt=sg.Point(p['x'],p['y']); best=None
    for i in tree.query(pt.buffer(28)):
        a,z,w,ck,base,st=WG[i]; l=sg.LineString([a,z]); d=l.distance(pt); mid=l.interpolate(l.project(pt)); o=sg.Point(mid.x+w['n'][0]*3-OX,OZ-mid.y-w['n'][1]*3)
        rd=RG[RL.nearest(o)].distance(o); fr=sg.Point(mid.x+w['n'][0]*1.2,mid.y+w['n'][1]*1.2)
        cost=d+rd*.8+(6 if l.length<4 else 0)+(p['art']=='x')
        if best is None or cost<best[0]: best=(cost,i,l.project(pt),l.length)
    if not best or p['art']=='tankstelle': continue
    _,i,s,L=best; a,z,w,ck,base,st=WG[i]; s=min(max(s,1.6),max(L-1.6,1.6)); 
    k=0
    while any(abs(s-q)<4.5 for q in used[i]) and k<8: k+=1; s=(s+4.7)%max(L-1.5,2)
    if any(abs(s-q)<2.5 for q in used[i]): continue
    used[i].append(s); b=min(w['bays']-1,int(s/L*w['bays'])) if w['bays'] else 0
    s=(b+.5)/max(1,w['bays'])*L
    x=a[0]+(z[0]-a[0])*s/L;y=a[1]+(z[1]-a[1])*s/L
    V=chunk[ck]['v']; lo,hi=max(0,b-1),b+1
    for q in range(w['idx0'],w['idx1']):
        V[q*16+8]=2; V[q*16+13]=b if V[q*16+13]==255 or len(used[i])==1 else V[q*16+13]
    shops.append({'n':p['name'],'a':p['art'],'x':round(x-OX,2),'z':round(OZ-y,2),'nx':round(w['n'][0],3),'nz':round(-w['n'][1],3),'y':round(float(H(x+w['n'][0],y+w['n'][1])[0]),2),'fh':round(w['fh'],2),'yb':round(base,2),'zeit':p['zeit']})
print('Laeden platziert',len(shops),Counter(s['a'] for s in shops).most_common(30))
json.dump(shops,open('../site/data/laeden.json','w'),ensure_ascii=False,separators=(',',':'))
sn=sorted(set(a[0] for a in adr)); si={s:i for i,s in enumerate(sn)}
json.dump({'s':sn,'a':[[si[a[0]],a[1],a[2],a[3]] for a in adr]},open('../site/data/adressen.json','w'),ensure_ascii=False,separators=(',',':')); print('Adressen',len(adr))
# ---- Mauern, Brunnen, Becken
chm=np.load('chm.npy'); FT=STRtree(foot)
def ch(e,n):
    c,r=int((e-E0)*2),int((N1-n)*2); return chm[max(0,r-1):r+2,max(0,c-1):c+2].max()/5 if 0<r<chm.shape[0]-1 and 0<c<chm.shape[1]-1 else 0
mau=defaultdict(list); wat=defaultdict(list); so=json.load(open('raw/av_SOSF.json')); lc=json.load(open('raw/av_LCSF.json')); nm=0
def polys(f):
    g=sg.shape(f['geometry']); return list(getattr(g,'geoms',[g]))
def ck(g): c=g.representative_point(); return (int((c.x-E0)//S),int((N1-c.y)//S))
def tri(g):
    g=shapely.simplify(g,.04); rs=[np.array(r.coords)[:-1,:2] for r in [g.exterior,*g.interiors]]; f=np.concatenate(rs); return rs,f,earcut.triangulate_float64(f,np.cumsum([len(r) for r in rs]).astype('u4'))
for f in so:
    a=f['properties']['Art']
    if a not in('Mauer','Brunnen','massiver_Sockel'): continue
    for g in polys(f):
        k=ck(g)
        if k not in CH or g.area<.05 or not g.is_valid: continue
        if any(foot[i].intersection(g).area>.5*g.area for i in FT.query(g)): continue
        rs,fl,ix=tri(g); ox,oz=E0+k[0]*S+100,N1-k[1]*S-100
        hh=np.median([ch(*p) for p in fl[:12]]); h=.75 if a!='Mauer' else min(1.9,max(.35,hh if hh>.3 else .5)); hv=H(fl[:,0],fl[:,1]); nm+=1
        for i in ix[::-1] if len(ix) else []: mau[k].append((fl[i][0]-ox,hv[i]+h,oz-fl[i][1],0,1,0))
        o=0
        for r in rs:
            m_=len(r); ar=sum(r[i][0]*r[(i+1)%m_][1]-r[(i+1)%m_][0]*r[i][1] for i in range(m_))
            for i in range(m_):
                p,q=(r[i],r[(i+1)%m_]); hp,hq=hv[o+i],hv[o+(i+1)%m_]; l=math.dist(p,q)
                if l<.02: continue
                nx,ny=(q[1]-p[1])/l,-(q[0]-p[0])/l
                if ar<0: nx,ny=-nx,-ny
                q4=[(p,hp-.4),(q,hq-.4),(q,hq+h),(p,hp-.4),(q,hq+h),(p,hp+h)]
                if ar<0: q4=[q4[0],q4[2],q4[1],q4[3],q4[5],q4[4]]
                for s,y in q4: mau[k].append((s[0]-ox,y,oz-s[1],nx,0,-ny))
                if l>.5 and h>.3: chunk[k]['segs'].append((p[0]-OX,OZ-p[1],q[0]-OX,OZ-q[1],min(hp,hq)-1,max(hp,hq)+h))
            o+=m_
for f in lc:
    a=f['properties']['Art']
    if a not in('Wasserbecken','Gewaesser_stehendes'): continue
    for g in polys(f):
        k=ck(g)
        if k not in CH or g.area<4 or not g.is_valid: continue
        rs,fl,ix=tri(g); ox,oz=E0+k[0]*S+100,N1-k[1]*S-100; y=float(np.percentile(H(fl[:,0],fl[:,1]),50 if a=='Wasserbecken' else 20))+(.06 if a=='Wasserbecken' else .25)
        for i in ix[::-1]: wat[k].append((fl[i][0]-ox,y,oz-fl[i][1],1 if a=='Wasserbecken' else 0))
print('Mauern',nm,'Wasser',sum(map(len,wat.values()))//3)
# ---- Baeume und Hecken aus dem Laser-Oberflaechenmodell
mask=np.load('mask.npy'); bl=np.zeros(mask.shape,bool)
from rasterio.features import rasterize; from rasterio.transform import from_origin
rasterize([(g.buffer(1.0),1) for g in foot],out=(b8:=np.zeros(mask.shape,'u1')),transform=from_origin(E0,N1,.5,.5)); bl=(b8==1)|(mask==7)
bl=ndi.binary_dilation(mask==7,iterations=1)|(b8==1)
c=chm; c[bl]=0; sm=np.zeros(c.shape,'u2')
for r in range(0,c.shape[0],1000):
    a=max(0,r-12); q=ndi.gaussian_filter(c[a:r+1012].astype('f4')*40,1.6); sm[r:r+1000]=q[r-a:r-a+1000]
del bl
trees=defaultdict(list); bush=defaultdict(list); allt=0
mx=np.zeros(sm.shape,bool)
for lo,hi,r in((3.2,8,5),(8,15,8),(15,60,11)):
    fmx=ndi.maximum_filter(sm,size=r); fmx=(fmx==sm); fmx&=(sm>=lo*200); fmx&=(sm<hi*200); mx|=fmx; del fmx
ys,xs=np.nonzero(mx); hts=ndi.maximum_filter(c,5)[ys,xs]/5.; del sm,mx; order=np.argsort(-hts)
from PIL import Image
ti={}
def col(e,n):
    k=(int((e-E0)//S),int((N1-n)//S))
    if k not in ti:
        f=f'../site/data/g/{k[0]}_{k[1]}s.webp'; ti[k]=np.array(Image.open(f)) if os.path.exists(f) else None
    a=ti[k]
    if a is None: return (90,110,70)
    x=int((e-E0-k[0]*S+2.4)/204.8*512);y=int((N1-n-k[1]*S+2.4)/204.8*512); return a[max(0,y-3):y+4,max(0,x-3):x+4].reshape(-1,3).mean(0)
import time,sys
n3=len(CH)
while len([1 for f in os.listdir('../site/data/g') if f.endswith('s.webp')])<n3: time.sleep(5)
occ={}
for i in order:
    e,n=E0+(xs[i]+.5)/2,N1-(ys[i]+.5)/2; k=(int((e-E0)//S),int((N1-n)//S))
    if k not in CH or hts[i]<3.2: continue
    ms=mask[ys[i],xs[i]]
    if hts[i]<4 and ms in(1,2): continue
    g=col(e,n); gr=g[1]-max(g[0],g[2])
    if gr<-6 and ms!=5: continue                      # Kran, Mast, Silo ...
    R=1.6+.17*hts[i]; key=(int(e/3),int(n/3)); 
    if any(math.hypot(e-a,n-b)<max(1.8,.42*R) for dx in(-1,0,1) for dy in(-1,0,1) for a,b in occ.get((key[0]+dx,key[1]+dy),[])): continue
    occ.setdefault(key,[]).append((e,n))
    y0=float(H(e,n)[0]); con=1 if (gr<14 and g.mean()<82 and random.random()<.55) else 0
    trees[k].append((e-E0-k[0]*S-100,y0,N1-k[1]*S-100-n,hts[i],R*(.75 if ms==5 else 1),con,*g)); allt+=1
yb,xb=np.nonzero((c[::3,::3]>2)&(c[::3,::3]<=16)&(~np.isin(mask[::3,::3],(1,2,7,4,6,9)))); nb=0
for y,x in zip(yb*3,xb*3):
    e,n=E0+(x+.5)/2+rng.uniform(-.35,.35),N1-(y+.5)/2+rng.uniform(-.35,.35); k=(int((e-E0)//S),int((N1-n)//S))
    if k not in CH: continue
    g=col(e,n)
    if g[1]-max(g[0],g[2])<5: continue
    if mask[y,x]==5 and rng.random()<.8: continue
    bush[k].append((e-E0-k[0]*S-100,float(H(e,n)[0]),N1-k[1]*S-100-n,c[y,x]/5.,*g)); nb+=1
print('Baeume',allt,'Hecken/Buesche',nb)
# ---- Schreiben
tot=0
for k in sorted(CH):
    d=chunk[k]; v=d['v']; base=240.
    a=np.frombuffer(v,'<f4').reshape(-1,16) if len(v) else np.zeros((0,16),'f4'); nv=len(a)
    pos=np.zeros((nv,4),'<i2'); pos[:,:3]=np.clip(np.stack([a[:,0],a[:,1]+a[:,15]-base,a[:,2]],1)*100,-32767,32767)
    Nn=np.zeros((nv,4)); Nn[:,:3]=a[:,3:6]*127
    UV=np.clip(a[:,6:8]*256,-32000,32000); I1=a[:,[8,9,10,14]]; I2=np.zeros((nv,4)); I2[:,:3]=np.clip(a[:,11:14],0,255)
    sgm=np.array(d['segs'],'<f4').reshape(-1,6)
    M_=np.array(mau[k],'<f4').reshape(-1,6); mp=np.zeros((len(M_),4),'<i2'); mp[:,:3]=np.clip((M_[:,:3]-[0,base,0])*100,-32767,32767); mp[:,3]=0; mn=np.zeros((len(M_),4),'i1'); mn[:,:3]=M_[:,3:]*127
    Wt=np.array(wat[k],'<f4').reshape(-1,4)
    tr=trees[k]; TA=np.zeros((len(tr),8),'<i2')
    for i,t in enumerate(tr): TA[i]=[t[0]*100,(t[1]-base)*100,t[2]*100,t[3]*100,t[4]*100,t[5],int(t[6])|(int(t[7])<<8) if int(t[7])<128 else (int(t[6])|(int(t[7])<<8))-65536,int(t[8])]
    bu=bush[k]; BA=np.zeros((len(bu),6),'<i2')
    for i,t in enumerate(bu): BA[i]=[t[0]*100,(t[1]-base)*100,t[2]*100,t[3]*100,int(t[4])|(int(t[5])<<8) if int(t[5])<128 else (int(t[4])|(int(t[5])<<8))-65536,int(t[6])]
    hd=struct.pack('<8I',nv,len(sgm),len(M_),len(Wt),len(tr),len(bu),0,0)
    b=hd+pos.tobytes()+Nn.astype('i1').tobytes()+UV.astype('<i2').tobytes()+I1.astype('u1').tobytes()+I2.astype('u1').tobytes()+sgm.tobytes()+mp.tobytes()+mn.tobytes()+Wt.tobytes()+TA.tobytes()+BA.tobytes()
    z=gzip.compress(b,9); tot+=len(z); open(f'{OUT}/{k[0]}_{k[1]}.bin','wb').write(z)
fa=np.array(far,'<f4'); open('../site/data/kulisse.bin','wb').write(gzip.compress(fa.tobytes(),9)); json.dump(sorted(CH),open('../site/data/kacheln.json','w'),separators=(',',':'))
print('Kacheln MB',tot/1e6,'max Baeume/Kachel',max(len(t) for t in trees.values()))
