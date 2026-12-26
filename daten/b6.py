# Basel 6: Kachel-Binaerdaten (Gebaeude, Mauern, Wasser, Bruecken, Schienen, Baeume, Hecken, Bodenklassen)
from bg import *
import csv,gzip,struct,random,sys,multiprocessing as mp,mapbox_earcut as earcut
from collections import defaultdict,Counter
from array import array
from scipy import ndimage as ndi
from PIL import Image
G=np.load('b/grid.npy',mmap_mode='r'); Hh=Gitter(G); LV=Gitter(np.load('b/lvl.npy',mmap_mode='r')); GRO=np.load('b/gross.npy'); C=np.load('b/chm.npy',mmap_mode='r'); MA=np.load('b/mask.npy',mmap_mode='r'); H=lambda e,n:np.atleast_1d(Hh(e,n)); OUT='../docs/data/c'; TMP='b/w'; os.makedirs(TMP,exist_ok=True); os.makedirs(OUT,exist_ok=True)
DORF=(2607330,1266700); MARKT=(2611260,1267320)
def laden():
    global gwr,ent
    gwr={};ent=defaultdict(list);adr=[]; PQ=P.buffer(120); from shapely.prepared import prep; pp=prep(PQ)
    for k in('bl','bs'):
        for r in csv.DictReader(open(f'raw/gwr_{k}/gebaeude_batiment_edificio.csv',encoding='utf-8-sig'),delimiter='\t'):
            if r['GKODE'] and E0<float(r['GKODE'])<E1 and N0<float(r['GKODN'])<N1: gwr[r['EGID']]={x:r[x] for x in('GKLAS','GBAUP','GBAUJ','GKAT','GASTW')}
    for k in('bl','bs'):
        for r in csv.DictReader(open(f'raw/gwr_{k}/eingang_entree_entrata.csv',encoding='utf-8-sig'),delimiter='\t'):
            if r['EGID'] in gwr and r['DKODE']:
                e,n=float(r['DKODE']),float(r['DKODN']); ent[r['EGID']].append((e,n))
                if r['DEINR'] and pp.contains(sg.Point(e,n)): adr.append((r['STRNAME'],r['DEINR'],round(e-OX),round(OZ-n),{'Allschwil':0,'Basel':1,'Binningen':2}.get(r['DPLZNAME'],3)))
    sn=sorted({(a[0],a[4]) for a in adr}); si={s:i for i,s in enumerate(sn)}; json.dump({'s':[s[0] for s in sn],'o':[s[1] for s in sn],'a':[[si[(a[0],a[4])],a[1],a[2],a[3]] for a in adr]},open('../docs/data/adressen.json','w'),ensure_ascii=False,separators=(',',':')); print('Adressen',len(adr),flush=True)
def style(d,h,area):
    g=gwr.get(d['egid']); art=d['art']; v=d['c']; city=math.dist(v,MARKT)<900 and v[0]>2610600
    if art in('Sakrales Gebaeude','Sakraler Turm','Kapelle'): return 8,0
    if g:
        kl=int(g['GKLAS'] or 0); p=int(g['GBAUP'] or 0); y=int(g['GBAUJ'] or 0) or {8011:1900,8012:1933,8013:1953,8014:1965,8015:1975,8016:1983,8017:1988,8018:1993,8019:1998,8020:2003,8021:2008,8022:2013,8023:2018}.get(p,1965)
        if kl==1272: return 8,y
        if h>42 and kl not in(1122,1130): return 12,y
        if y<1920 and h>8 and kl in(1220,1230,1211,1212,1263,1261,1262,1264): return 10,y
        if kl in(1263,1130,1261,1264,1265): return 11,y
        if kl in(1220,1211,1212): return (12 if h>30 else 5),y
        if kl in(1230,1251,1252,1241): return (6 if h<14 and not city else 5),y
        if kl in(1271,1276,1277,1278): return 9,y
        if kl==1242 or (int(g['GKAT'] or 0)==1060 and area<70): return 7,y
        near=math.dist(v,DORF)<430
        if near and y<1900: return 2,y
        if near and y<1920 and random.random()<.45: return 2,y
        if y<1920 and h>9: return 10,y
        if kl==1122 or (g['GASTW'] and int(g['GASTW'])>=4): return (1 if y<1946 else 3 if y<1991 else 4),y
        return (1 if y<1946 else 0 if y<1996 else 4),y
    if area<45 or h<3.4: return 7,1980
    if area>900: return (6 if h<20 else 5),1980
    return (0 if not city else 10),1970
AM={'restaurant':'restaurant','cafe':'cafe','bar':'bar','pub':'bar','fast_food':'imbiss','pharmacy':'apotheke','bank':'bank','post_office':'post'}
def poi():
    o=[]; seen=set()
    for e in osm('knoten')+osm('orte'):
        t=e.get('tags',{}); k=t.get('shop') or AM.get(t.get('amenity'))
        if not k or k in('vacant','no') or e['type']=='relation' or e['id'] in seen: continue
        seen.add(e['id'])
        if e['type']=='node': x,y=T.transform(e['lon'],e['lat'])
        elif e.get('geometry'): g=e['geometry']; x,y=T.transform(np.mean([p['lon'] for p in g]),np.mean([p['lat'] for p in g]))
        else: continue
        if P.buffer(60).contains(sg.Point(x,y)): o.append({'x':x,'y':y,'art':k,'name':t.get('name') or t.get('brand') or t.get('operator') or '','zeit':t.get('opening_hours','')})
    return o
def phase1(kk):
    cx,cz=kk; random.seed(cx*1000+cz); out={'v':array('f'),'segs':[]}; WG=[];stat=Counter();foot=[]; f=f'b/bld/{cx}_{cz}.pkl'; ox,oz=E0+cx*S+100,N1-cz*S-100; Bl=[]
    if os.path.exists(f):
        with open(f,'rb') as fh:
            while True:
                try: Bl.append(pickle.load(fh))
                except EOFError: break
    for d in Bl:
        allv=np.concatenate([r[0] for k,r in d['S']]); c=allv[:,:2].mean(0); d['c']=c
        grd=[sg.Polygon(r[0][:,:2]).buffer(.02) for k,r in d['S'] if k==2 and len(r[0])>3]; fp=shapely.unary_union(grd) if grd else None
        if fp is not None: foot.append(fp)
        pts=np.concatenate([r[0][:,:2] for k,r in d['S'] if k==2] or [allv[:,:2]]); gh=H(pts[:,0],pts[:,1]); base=float(np.percentile(gh,40)); top=float(allv[:,2].max()); h=top-base
        if h<1.2: continue
        st,yr=style(d,h,fp.area if fp is not None else 50); stat[st]+=1; g=gwr.get(d['egid']); seed=random.randrange(256); eg_laden=bool(g and st in(1,3,4,5,10) and h>7 and (int(g['GKLAS'] or 0) in(1230,1211) or int(g['GKAT'] or 0) in(1040,) and random.random()<(.85 if math.dist(c,MARKT)<1100 else .45)))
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
        BW={0:3.1,1:2.7,2:2.4,3:3.2,4:3.4,5:3.0,6:5.0,7:3.0,8:4.2,9:4.0,11:3.2,10:2.9,12:3.0}.get(st,3); FH={5:3.4,6:4.8,7:2.7,8:7.5,9:4.2,11:3.5,10:3.25,12:3.5}.get(st,2.85)
        tint=random.randrange(255)
        if st==8: tint=255 if math.dist(c,(2611560,1267310))<90 or math.dist(c,(2610490,1267540))<60 or math.dist(c,(2610950,1266800))<60 else random.randrange(200)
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
                    emit(t,(w['n'][0],w['n'][1],0),U,V,fl,3 if eg_laden and L>4 and w['bot']<base+1.5 else 0,st,tint,bays,db)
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

    pickle.dump({'v':np.frombuffer(out['v'],'<f4').reshape(-1,16).copy() if len(out['v']) else np.zeros((0,16),'f4'),'segs':out['segs'],'WG':[(A,Z,{k:w[k] for k in('n','bays','fh','idx0','idx1')},b,s) for A,Z,w,_,b,s in WG],'foot':foot},open(f'{TMP}/{cx}_{cz}.pkl','wb'),protocol=5)
    # Laeden: beste Wand in dieser Kachel
    bx=sg.box(ox-100,oz_(cz)-0,ox+100,oz_(cz)+200).buffer(30) if 0 else sg.box(E0+cx*S-28,N1-cz*S-S-28,E0+cx*S+S+28,N1-cz*S+28); r=[]
    if WG:
        tr=STRtree([sg.LineString([a,z]) for a,z,*_ in WG])
        for pi,p in enumerate(POI):
            if not(bx.bounds[0]<p['x']<bx.bounds[2] and bx.bounds[1]<p['y']<bx.bounds[3]): continue
            pt=sg.Point(p['x'],p['y']); best=None
            for i in tr.query(pt.buffer(28)):
                a,z,w,ck_,base,st=WG[i]; l=sg.LineString([a,z]); d=l.distance(pt)
                if d>28: continue
                mid=l.interpolate(l.project(pt)); o=sg.Point(mid.x+w['n'][0]*3-OX,OZ-mid.y-w['n'][1]*3); rd=RG[RL.nearest(o)].distance(o); cost=d+rd*.8+(6 if l.length<4 else 0)
                if best is None or cost<best[0]: best=(cost,int(i),l.project(pt),l.length)
            if best: r.append((pi,best[0],kk,best[1],best[2],best[3]))
    return stat,r
BB=pickle.load(open('b/bruecken.pkl','rb')); BL,BP=BB['lines'],BB['poly']; tl=STRtree([x['l'] for x in BL]); tp=STRtree(BP)
def deck(e,n):
    p=sg.Point(e,n); b=None
    for i in tl.query(p.buffer(16)):
        x=BL[i]; d=x['l'].distance(p)-x['w']/2
        if b is None or d<b[0]: b=(d,x)
    if b is None: return None
    x=b[1]; return float(np.interp(x['l'].project(p),x['s'],x['h']))
def phase2(kk):
    cx,cz=kk; k=kk; rng=np.random.default_rng(cx*100+cz); random.seed(cx*77+cz); D=pickle.load(open(f'{TMP}/{cx}_{cz}.pkl','rb')); a=D['v'].copy(); segs=D['segs']; foot=D['foot']; ox,oz=E0+cx*S+100,N1-cz*S-100; X0,Y0=E0+cx*S,N1-cz*S-S; bx=sg.box(X0,Y0,X0+S,Y0+S); base=240.
    for i0,i1,b in SH.get(kk,[]): a[i0:i1,8]=2; a[i0:i1,13]=b
    FT=STRtree(foot); mau=[]; wat=[]; dk=[]
    chh=lambda e,n:(lambda q:q.max()/5 if q.size else 0)(C[max(0,int((N1-n)*2)-1):max(0,int((N1-n)*2)+2),max(0,int((e-E0)*2)-1):max(0,int((e-E0)*2)+2)])
    def quader(L,x0,y0,x1,y1,z0,z1,t):              # duenne Wand/Platte
        l=math.dist((x0,y0),(x1,y1)) or 1; nx,ny=(y1-y0)/l*t/2,-(x1-x0)/l*t/2; p=[(x0+nx,y0+ny),(x1+nx,y1+ny),(x1-nx,y1-ny),(x0-nx,y0-ny)]; sx,sy=nx/(t/2),ny/(t/2)
        for (u,v),(n0,n1) in(((0,1),(sx,sy)),((2,3),(-sx,-sy)),((3,0),(-(x1-x0)/l,-(y1-y0)/l)),((1,2),((x1-x0)/l,(y1-y0)/l))):
            for q,y in((p[u],0),(p[v],0),(p[v],1),(p[u],0),(p[v],1),(p[u],1)): e1=(q is p[1] or q is p[2]); L.append((q[0]-ox,(z1 if y else z0)[1 if e1 else 0],oz-q[1],n0,0,-n1))
        for i in(0,1,2,0,2,3): L.append((p[i][0]-ox,z1[1 if i in(1,2) else 0],oz-p[i][1],0,1,0))
    for i in tS.query(bx):
        art,g=SO[i]; rp=g.representative_point()
        if not bx.contains(rp) or g.area<.05: continue
        if any(foot[j].intersection(g).area>.5*g.area for j in FT.query(g)): continue
        t=tri(g,.04)
        if not t: continue
        rs,fl,ix=t; hh=np.median([chh(*p) for p in fl[:12]]); h=.75 if art!='Mauer' else min(1.9,max(.35,hh if hh>.3 else .5)); hv=H(fl[:,0],fl[:,1])
        for i in ix[::-1]: mau.append((fl[i][0]-ox,hv[i]+h,oz-fl[i][1],0,1,0))
        o=0
        for r in rs:
            m_=len(r); ar=sum(r[i][0]*r[(i+1)%m_][1]-r[(i+1)%m_][0]*r[i][1] for i in range(m_))
            for i in range(m_):
                p,q=r[i],r[(i+1)%m_]; hp,hq=hv[o+i],hv[o+(i+1)%m_]; l=math.dist(p,q)
                if l<.02: continue
                nx,ny=(q[1]-p[1])/l,-(q[0]-p[0])/l
                if ar<0: nx,ny=-nx,-ny
                q4=[(p,hp-.8),(q,hq-.8),(q,hq+h),(p,hp-.8),(q,hq+h),(p,hp+h)]
                if ar<0: q4=[q4[0],q4[2],q4[1],q4[3],q4[5],q4[4]]
                for s,y in q4: mau.append((s[0]-ox,y,oz-s[1],nx,0,-ny))
                if l>.5 and h>.3: segs.append((p[0]-OX,OZ-p[1],q[0]-OX,OZ-q[1],min(hp,hq)-1,max(hp,hq)+h))
            o+=m_
    for i in tW.query(bx):
        art,g=WA[i]; g2=g.intersection(bx) if art!='Wasserbecken' else (g if bx.contains(g.representative_point()) else None)
        if g2 is None: continue
        for q in polys(g2):
            if q.area<4: continue
            t=tri(q,.1)
            if not t: continue
            rs,fl,ix=t; cc=np.clip(((fl[:,0]-E0)/2.5).astype(int),0,GRO.shape[1]-1),np.clip(((N1-fl[:,1])/2.5).astype(int),0,GRO.shape[0]-1); fluss=art=='Gewaesser_fliessendes' and (g.area>2500 or GRO[cc[1],cc[0]].any())
            if art=='Gewaesser_fliessendes' and not fluss: ys=H(fl[:,0],fl[:,1])+.12
            elif fluss: ys=LV(fl[:,0],fl[:,1])-.12
            else: ys=np.full(len(fl),float(np.percentile(H(fl[:,0],fl[:,1]),50 if art=='Wasserbecken' else 20))+(.06 if art=='Wasserbecken' else .25))
            for i in ix[::-1]: wat.append((fl[i][0]-ox,ys[i],oz-fl[i][1],1 if art=='Wasserbecken' else 2 if fluss else 0))
    # Bruecken
    dr=None; cand=[BP[i] for i in tp.query(bx.buffer(2)) if BP[i].intersects(bx.buffer(2))]
    if cand:
        dr=np.full((201,201),-32768,'<i2'); U=shapely.unary_union(cand); gx,gy=np.meshgrid(X0+np.arange(201),Y0+S-np.arange(201)); ins=shapely.contains_xy(U.buffer(.6),gx,gy)
        for j,i in zip(*np.nonzero(ins)):
            y=deck(gx[j,i],gy[j,i])
            if y is not None: dr[j,i]=round((y-base)*100)
        for g in cand:
            gi=g.intersection(bx)
            for q0 in polys(gi):
                x0,y0,x1,y1=q0.bounds; st=5
                for ii in range(int(x0//st),int(x1//st)+1):
                    for jj in range(int(y0//st),int(y1//st)+1):
                        for q in polys(q0.intersection(sg.box(ii*st,jj*st,ii*st+st,jj*st+st))):
                            t=tri(q,.02)
                            if not t: continue
                            rs,fl,ix=t; ys=[deck(*p) for p in fl]
                            if None in ys: continue
                            for i in ix[::-1]: dk.append((fl[i][0]-ox,ys[i]+.05,oz-fl[i][1],0,1,0,0))
                            for i in ix: dk.append((fl[i][0]-ox,ys[i]-.9,oz-fl[i][1],0,-1,0,1))
            for ring in [g.exterior,*g.interiors]:
                l=ring.intersection(bx)
                for ls in getattr(l,'geoms',[l]):
                    if ls.geom_type!='LineString' or ls.length<.3: continue
                    n=max(1,round(ls.length/4)); pt=[ls.interpolate(i/n,True) for i in range(n+1)]
                    for p,q in zip(pt,pt[1:]):
                        ya,yb=deck(p.x,p.y),deck(q.x,q.y)
                        if ya is None or yb is None: continue
                        mx,my=(p.x+q.x)/2,(p.y+q.y)/2; L=math.dist((p.x,p.y),(q.x,q.y)) or 1; nx,ny=(q.y-p.y)/L,-(q.x-p.x)/L
                        if g.contains(sg.Point(mx+nx*.3,my+ny*.3)): nx,ny=-nx,-ny
                        gr=float(Hh(mx+nx*1.5,my+ny*1.5)); fall=(ya+yb)/2-gr
                        if fall<.25: continue
                        o=[]; quader(o,p.x-nx*.12,p.y-ny*.12,q.x-nx*.12,q.y-ny*.12,(ya-.95,yb-.95),(ya+.1,yb+.1),.24)
                        if fall>1.1:                    # Gelaender
                            quader(o,p.x-nx*.14,p.y-ny*.14,q.x-nx*.14,q.y-ny*.14,(ya+.98,yb+.98),(ya+1.08,yb+1.08),.1); m_=max(1,int(L/1.0))
                            for i in range(m_): f=i/m_; f2=f+.05/L; quader(o,p.x+(q.x-p.x)*f-nx*.14,p.y+(q.y-p.y)*f-ny*.14,p.x+(q.x-p.x)*f2-nx*.14,p.y+(q.y-p.y)*f2-ny*.14,(ya+(yb-ya)*f,)*2,(ya+(yb-ya)*f+1,)*2,.05)
                            segs.append((p.x-OX,OZ-p.y,q.x-OX,OZ-q.y,min(ya,yb)-.9,max(ya,yb)+1.05))
                        dk+=[(*v,1) for v in o]
        for i in tl.query(bx):
            x=BL[i]
            if x['l'].length<45 or x['foot'] and x['l'].length<90: continue
            n=max(1,round(x['l'].length/34))
            for j in range(1,n):
                p=x['l'].interpolate(j/n,True); q=x['l'].interpolate(min(1,j/n+.01),True)
                if not bx.contains(p): continue
                y=float(np.interp(x['l'].project(p),x['s'],x['h'])); g0=float(Hh(p.x,p.y))
                if y-g0<4: continue
                L=math.dist((p.x,p.y),(q.x,q.y)) or 1; ux,uy=-(q.y-p.y)/L,(q.x-p.x)/L; w=x['w']*.42; o=[]; quader(o,p.x-ux*w,p.y-uy*w,p.x+ux*w,p.y+uy*w,(g0-1,)*2,(y-.8,)*2,1.7); dk+=[(*v,1) for v in o]; segs.append((p.x-ux*w-OX,OZ-p.y+uy*w,p.x+ux*w-OX,OZ-p.y-uy*w,g0-1,y-.8))
    # Schienen
    rp=[]
    for i in tG.query(bx):
        art,pt=GL[i]; an=False
        for j,p in enumerate(pt):
            d=X0-.1<=p[0]<X0+S+.1 and Y0-.1<=p[1]<Y0+S+.1; d2=d or (j+1<len(pt) and X0<=pt[j+1][0]<X0+S and Y0<=pt[j+1][1]<Y0+S) or (j and X0<=pt[j-1][0]<X0+S and Y0<=pt[j-1][1]<Y0+S)
            if d2: rp.append((round((p[0]-ox)*100),round((p[2]-base)*100),round((oz-p[1])*100),0 if an else (1 if art=='tram' else 2))); an=True
            else: an=False
    # Baeume, Hecken
    PAD=24; r0,c0=int((N1-(Y0+S))*2)-PAD,int((X0-E0)*2)-PAD; r1,c1=r0+400+2*PAD,c0+400+2*PAD; R0,C0=max(0,r0),max(0,c0); c=np.zeros((r1-r0,c1-c0),'u1'); ms=np.zeros_like(c); s=np.s_[R0:min(r1,C.shape[0]),C0:min(c1,C.shape[1])]; q=C[s]; t_=np.s_[R0-r0:R0-r0+q.shape[0],C0-c0:C0-c0+q.shape[1]]; c[t_]=q; ms[t_]=MA[s]
    from rasterio.features import rasterize; from rasterio.transform import from_origin
    bl=ndi.binary_dilation(ms==7,iterations=2); tr=from_origin(E0+c0/2,N1-r0/2,.5,.5); z=[(g.buffer(1),1) for g in foot]+[(g.buffer(1.5),1) for g in cand]
    if z: b8=np.zeros_like(c); rasterize(z,out=b8,transform=tr); bl|=b8==1
    c[bl]=0; sm=ndi.gaussian_filter(c.astype('f4')/5,1.6); mx=np.zeros(sm.shape,bool)
    for lo,hi,rr in((3.2,8,5),(8,15,8),(15,60,11)): fm=ndi.maximum_filter(sm,size=rr); mx|=(fm==sm)&(sm>=lo)&(sm<hi)
    hm=ndi.maximum_filter(c,5)/5.; ys,xs=np.nonzero(mx); im=np.array(Image.open(f'../docs/data/g/{cx}_{cz}s.webp').convert('RGB')).astype('f4'); im=255*(im/255)**(1/.86)
    def col(e,n): x=int((e-X0+2.4)/204.8*384);y=int((Y0+S-n+2.4)/204.8*384); return im[max(0,y-2):y+3,max(0,x-2):x+3].reshape(-1,3).mean(0)
    tre=[];occ={}
    for i in np.argsort(-hm[ys,xs]):
        yy,xx=ys[i],xs[i]; e,n=E0+(c0+xx+.5)/2,N1-(r0+yy+.5)/2; h=hm[yy,xx]
        if not(X0<=e<X0+S and Y0<n<=Y0+S) or h<3.2: continue
        kl=ms[yy,xx]
        if h<4 and kl in(1,2) or kl in(6,9,13): continue
        g=col(e,n); gr=g[1]-max(g[0],g[2])
        if gr<-6 and kl!=5: continue
        R=1.6+.17*h; key=(int(e/3),int(n/3))
        if any(math.hypot(e-u,n-v)<max(1.8,.42*R) for dx in(-1,0,1) for dy in(-1,0,1) for u,v in occ.get((key[0]+dx,key[1]+dy),[])): continue
        occ.setdefault(key,[]).append((e,n)); con=1 if (gr<14 and g.mean()<82 and random.random()<.55) else 0; tre.append((e-ox,float(H(e,n)[0]),oz-n,h,R*(.75 if kl==5 else 1),con,*g))
    cs=c[PAD:-PAD:3,PAD:-PAD:3]; yb,xb=np.nonzero((cs>2)&(cs<=16)&~np.isin(ms[PAD:-PAD:3,PAD:-PAD:3],(1,2,7,4,6,9,11,12,13))); bu=[]
    for y,x in zip(yb*3+PAD,xb*3+PAD):
        e,n=E0+(c0+x+.5)/2+rng.uniform(-.35,.35),N1-(r0+y+.5)/2+rng.uniform(-.35,.35); g=col(e,n)
        if g[1]-max(g[0],g[2])<5 or not(X0<=e<X0+S and Y0<n<=Y0+S) or (ms[y,x]==5 and rng.random()<.8): continue
        bu.append((e-ox,float(H(e,n)[0]),oz-n,c[y,x]/5.,*g))
    # Schreiben
    i2=lambda A,n:np.clip(np.array(A,'f8').reshape(-1,n),-32767,32767).astype('<i2'); nv=len(a); pos=np.zeros((nv,4),'<i2'); pos[:,:3]=np.clip(np.stack([a[:,0],a[:,1]+a[:,15]-base,a[:,2]],1)*100,-32767,32767); Nn=np.zeros((nv,4),'i1'); Nn[:,:3]=a[:,3:6]*127
    UV=np.clip(a[:,6:8]*256,-32000,32000).astype('<i2'); I1=a[:,[8,9,10,14]].astype('u1'); I2=np.zeros((nv,4),'u1'); I2[:,:3]=np.clip(a[:,11:14],0,255); sgm=np.array(segs,'<f4').reshape(-1,6)
    def pn(A,w=None):
        A=np.array(A,'f8').reshape(-1,7 if w else 6); p=np.zeros((len(A),4),'<i2'); p[:,:3]=np.clip((A[:,:3]-[0,base,0])*100,-32767,32767); n=np.zeros((len(A),4),'i1'); n[:,:3]=A[:,3:6]*127
        if w: n[:,3]=A[:,6]*127
        return p.tobytes()+n.tobytes()
    wt=np.array(wat,'<f4').reshape(-1,4); fc=lambda t:int(t[0])|(int(t[1])<<8) if int(t[1])<128 else (int(t[0])|(int(t[1])<<8))-65536
    TA=i2([[t[0]*100,(t[1]-base)*100,t[2]*100,t[3]*100,t[4]*100,t[5],fc(t[6:]),int(t[8])] for t in tre],8); BA=i2([[t[0]*100,(t[1]-base)*100,t[2]*100,t[3]*100,fc(t[4:]),int(t[6])] for t in bu],6)
    flus=bool(len(wt) and (wt[:,3]==2).any()); u=np.linspace(0,S,21); wl=LV(*[g.ravel() for g in np.meshgrid(X0+u,Y0+S-u)]).astype('<f4')-.12 if flus else np.zeros(0,'<f4')
    hd=struct.pack('<16I',nv,len(sgm),len(mau),len(wt),len(TA),len(BA),len(dk),len(rp),1 if dr is not None else 0,1 if flus else 0,0,0,0,0,0,0)
    b=hd+pos.tobytes()+Nn.tobytes()+UV.tobytes()+I1.tobytes()+I2.tobytes()+sgm.tobytes()+pn(mau)+wt.tobytes()+TA.tobytes()+BA.tobytes()+pn(dk,1)+i2(rp,4).tobytes()+np.load(f'b/t/{cx}_{cz}.npy').tobytes()+(dr.tobytes() if dr is not None else b'')+(wl.tobytes() if flus else b'')
    open(f'{OUT}/{cx}_{cz}.bin','wb').write(z:=gzip.compress(b,9)); return len(z),len(tre),len(bu),nv//3,len(dk)//3
if __name__=='__main__':
    ctx=mp.get_context('fork'); laden(); POI=poi(); print('POI',len(POI),flush=True)
    net=json.load(open('../docs/data/netz.json')); RG=[sg.LineString([net['n'][e[0]]]+[e[9][i:i+2] for i in range(0,len(e[9]),2)]+[net['n'][e[1]]]) for e in net['e'] if e[2]<=5 or e[2]==7]; RL=STRtree(RG); del net
    if '2' not in sys.argv:
        cand=defaultdict(list); stat=Counter()
        with ctx.Pool(2,maxtasksperchild=80) as p:
            for i,(s,r) in enumerate(p.imap_unordered(phase1,CH)):
                stat+=s
                for x in r: cand[x[0]].append(x[1:])
                if i%200==0: print('Haus',i,flush=True)
        print('Stile',dict(stat),flush=True); pickle.dump(dict(cand),open('b/cand.pkl','wb'))
    cand=pickle.load(open('b/cand.pkl','rb')); used=defaultdict(list); SH=defaultdict(list); shops=[]; WC={}
    for pi in sorted(cand):
        p=POI[pi]; _,kk,i,s,L=min(cand[pi]); 
        if kk not in WC: WC[kk]=pickle.load(open(f'{TMP}/{kk[0]}_{kk[1]}.pkl','rb'))['WG']
        a,z,w,base,st=WC[kk][i]; u=used[(kk,i)]; s=min(max(s,1.6),max(L-1.6,1.6)); k=0
        while any(abs(s-q)<4.5 for q in u) and k<8: k+=1; s=(s+4.7)%max(L-1.5,2)
        if any(abs(s-q)<2.5 for q in u): continue
        u.append(s); b=min(w['bays']-1,int(s/L*w['bays'])) if w['bays'] else 0; s=(b+.5)/max(1,w['bays'])*L; x=a[0]+(z[0]-a[0])*s/L;y=a[1]+(z[1]-a[1])*s/L
        if len(u)==1: SH[kk].append((w['idx0'],w['idx1'],b))
        shops.append({'n':p['name'],'a':p['art'],'x':round(x-OX,2),'z':round(OZ-y,2),'nx':round(w['n'][0],3),'nz':round(-w['n'][1],3),'y':round(float(H(x+w['n'][0],y+w['n'][1])[0]),2),'fh':round(w['fh'],2),'yb':round(base,2),'zeit':p['zeit'][:60]})
    json.dump(shops,open('../docs/data/laeden.json','w'),ensure_ascii=False,separators=(',',':')); print('Laeden',len(shops),flush=True); del WC
    so=json.load(open('b/av_SOSF.json')); SO=[(a['a'],g) for a in so if a['a'] in('Mauer','Brunnen','massiver_Sockel') for g in polys(shapely.make_valid(sg.shape(a['g'])))]; tS=STRtree([s[1] for s in SO]); del so
    lc=json.load(open('b/av_LCSF.json')); WA=[(a['a'],g) for a in lc if a['a'] in('Wasserbecken','Gewaesser_stehendes','Gewaesser_fliessendes') for g in polys(shapely.make_valid(sg.shape(a['g'])))]; del lc; tW=STRtree([s[1] for s in WA])
    GL=pickle.load(open('b/gleise.pkl','rb')); tG=STRtree([sg.LineString([p[:2] for p in g[1]]) for g in GL]); tot=[0]*5; todo=CH if len(sys.argv)<3 else [tuple(map(int,s.split(','))) for s in sys.argv[2:]]
    with ctx.Pool(2,maxtasksperchild=60) as p:
        for i,r in enumerate(p.imap_unordered(phase2,todo)):
            tot=[x+y for x,y in zip(tot,r)]
            if i%200==0: print('Kachel',i,flush=True)
    print('Bytes, Baeume, Buesche, Dreiecke, Deck',tot)
