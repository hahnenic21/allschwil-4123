# Basel 2: Hoehengitter, Fluesse, Bodenmaske, Bruecken
from bg import *
import urllib.request,gzip,gc
from scipy import ndimage as ndi
from rasterio.features import rasterize
from rasterio.transform import from_origin
from collections import defaultdict,Counter
D='../docs/data'; H_,W_=(N1-N0),(E1-E0)
# --- Hoehen 2 m
if not os.path.exists('b/dtm.npy'):
    dtm=np.full((H_//2,W_//2),np.nan,'f4')
    for x in range(E0//1000,E1//1000+1):
        for y in range(N0//1000,N1//1000+1):
            f=f'raw/dtm_{x}-{y}.tif'
            if not os.path.exists(f): continue
            a=rasterio.open(f).read(1); a=np.where(a<0,np.nan,a); r0,c0=(N1-(y+1)*1000)//2,(x*1000-E0)//2
            r1,c1=max(0,-r0),max(0,-c0); A=a[r1:,c1:]; q=dtm[max(0,r0):max(0,r0)+A.shape[0],max(0,c0):max(0,c0)+A.shape[1]]; q[:]=A[:q.shape[0],:q.shape[1]]
    loch=np.isnan(dtm); ign=np.full(dtm.shape,np.nan,'f4'); st=1000
    for x in range(E0,E1,st):
        for y in range(N0,N1,st):
            r0,c0=(N1-y-st)//2,(x-E0)//2; rs=slice(max(0,r0),r0+st//2)
            if not Q.buffer(700).intersects(sg.box(x,y,x+st,y+st)) or not loch[rs,c0:c0+st//2].any(): continue
            for k in range(3):
                try:
                    b=urllib.request.urlopen(f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES&STYLES=&CRS=EPSG:2056&BBOX={x},{y},{x+st},{y+st}&WIDTH={st//2}&HEIGHT={st//2}&FORMAT=image/x-bil;bits=32',timeout=60).read()
                    a=np.frombuffer(b,'<f4').reshape(st//2,st//2); a=np.where((a>150)&(a<900),a,np.nan)[max(0,-r0):]; q=ign[rs,c0:c0+st//2]; q[:]=a[:q.shape[0],:q.shape[1]]; break
                except Exception as e: err=e
            else: print('IGN',x,y,err)
    ov=~loch&np.isfinite(ign); off=float(np.nanmedian((dtm-ign)[ov])) if ov.sum()>100 else -.29; print('Loch',loch.mean(),'Versatz',off)
    dtm[loch]=ign[loch]+off; bad=np.isnan(dtm); i=ndi.distance_transform_edt(bad,return_distances=False,return_indices=True); dtm=dtm[tuple(i)]; np.save('b/dtm.npy',dtm)
dtm=np.load('b/dtm.npy'); print('dtm',dtm.shape,dtm.min(),dtm.max(),flush=True)
gx=np.arange(W_//2.5+1)*2.5; gz=np.arange(H_//2.5+1)*2.5
G=ndi.map_coordinates(dtm,np.meshgrid((gz-1)/2,(gx-1)/2,indexing='ij'),order=1,mode='nearest').astype('f4'); del dtm
# --- Maske 0.5 m (memmap), blockweise
KLA={'Gebaeude':7,'Strasse_Weg':1,'Trottoir':2,'Verkehrsinsel':2,'uebrige_befestigte':10,'Bahn':13,'Gartenanlage':3,'uebrige_humusierte':3,'uebrige_bestockte':5,'Acker_Wiese_Weide':4,'Reben':4,'uebrige_Intensivkultur':4,'geschlossener_Wald':5,'Wasserbecken':9,'Gewaesser_stehendes':6,'Gewaesser_fliessendes':6,'uebrige_vegetationslose':8,'Flugplatz':10,'Schilfguertel':5,'Fels':8,'Abbau_Deponie':8,'Geroell_Sand':8,'Hafen':10}
ORD=[4,3,5,10,8,13,1,2,6,9,7]
av=json.load(open('b/av_LCSF.json')); print('AV',len(av),Counter(a['a'] for a in av if a['a'] not in KLA)); AG=[];AK=[]
for a in av:
    k=KLA.get(a['a'])
    if k: AG.append(shapely.make_valid(sg.shape(a['g']))); AK.append(k)
del av; gc.collect()
i=sorted(range(len(AG)),key=lambda i:ORD.index(AK[i])); AG=[AG[k] for k in i];AK=[AK[k] for k in i]
st=osm('strassen'); w={'motorway':12,'trunk':10,'motorway_link':6,'primary':9,'secondary':8,'tertiary':7,'residential':5.5,'unclassified':5,'living_street':5,'service':3.5}
UN=('gravel','fine_gravel','compacted','ground','dirt','unpaved','grass','earth','pebblestone','wood','mud'); KP=('sett','cobblestone','unhewn_cobblestone'); PL=('paving_stones','paved_stones','stone')
def is_un(t): return t.get('surface') in UN or (t.get('highway') in('track','path') and t.get('surface') not in('asphalt','paved','concrete','paving_stones') and t.get('tracktype')!='grade1')
OS=[]                                       # (Prio, geom, klasse) aus OSM fuer Luecken
FL=[]                                       # Belag-Ueberschreibung
for e in st:
    t=e['tags']; h=t['highway']; c=xy(e)
    if len(c)<2: continue
    if t.get('area')=='yes' and len(c)>3:
        pg=sg.Polygon(c).buffer(0); FL.append((pg,11 if t.get('surface') in KP else 12 if t.get('surface') in PL or h=='pedestrian' else 0)); continue
    if t.get('tunnel') in('yes','building_passage'): continue
    l=sg.LineString(c)
    if h in w and t.get('bridge')!='yes': OS.append((l.buffer(w[h]/2),1))
    k=8 if is_un(t) else 11 if t.get('surface') in KP else 12 if t.get('surface') in PL and h in('pedestrian','living_street','footway') else 0
    if k: FL.append((l.buffer(4 if k==8 else 5 if h!='footway' else 1.6),k))
FL=[f for f in FL if f[1]]
lu={'forest':5,'farmland':4,'meadow':4,'orchard':4,'residential':3,'allotments':3,'grass':3,'vineyard':4,'railway':13,'industrial':10,'cemetery':3,'recreation_ground':3}
fl=osm('flaechen'); LU=[]
for e in fl:
    t=e.get('tags',{}); k=lu.get(t.get('landuse')) or {'wood':5,'water':6,'scrub':5}.get(t.get('natural')) or (3 if t.get('leisure') in('park','garden','pitch') else None)
    if e['type']=='way' and k and 'geometry' in e and len(e['geometry'])>3:
        g=sg.Polygon(xy(e)).buffer(0); LU.append((g,k))
LU.sort(key=lambda s:-s[0].area); hs=[(sg.Polygon(xy(e)).buffer(0),7) for e in osm('haus') if len(e.get('geometry',[]))>3]
tA=STRtree(AG); L2=LU+OS+hs; L2=[x for x in L2 if not x[0].is_empty]; tL=STRtree([x[0] for x in L2]); tF=STRtree([f[0] for f in FL])
pickle.dump({'AG':AG,'AK':AK,'L2':L2,'FL':FL},open('b/flaechen.pkl','wb'))
M=np.lib.format.open_memmap('b/mask.npy','w+','u1',(H_*2,W_*2)); C=np.lib.format.open_memmap('b/chm.npy','w+','u1',(H_*2,W_*2)); DT=np.load('b/dtm.npy',mmap_mode='r'); BL=400
for z in range(0,H_,BL):
    for x in range(0,W_,BL):
        bx=sg.box(E0+x,N1-z-BL,E0+x+BL,N1-z)
        if not Q.buffer(60).intersects(bx): continue
        tr=from_origin(E0+x,N1-z,.5,.5); m=np.zeros((BL*2,BL*2),'u1')
        s=[L2[i] for i in sorted(tL.query(bx))]
        if s: rasterize(s,out=m,transform=tr)
        s=[(AG[i],AK[i]) for i in sorted(tA.query(bx))]
        if s: rasterize(s,out=m,transform=tr)
        s=[FL[i] for i in tF.query(bx)]
        if s:
            f=np.zeros_like(m); rasterize(s,out=f,transform=tr); q=(f>0)&((m==1)|((m==2)&(f!=8))|(m==10)); m[q]=f[q]
        q=M[z*2:(z+BL)*2,x*2:(x+BL)*2]; q[:]=m[:q.shape[0],:q.shape[1]]
        # Objekthoehen
        d=np.full((BL*2,BL*2),-9999,'f4')
        for ex in range((E0+x)//1000,(E0+x+BL-1)//1000+1):
            for ny in range((N1-z-BL)//1000,(N1-z-1)//1000+1):
                fn=f'raw/dsm_{ex}-{ny}.tif'
                if not os.path.exists(fn): continue
                a0,b0,a1,b1=max(E0+x,ex*1000),max(N1-z-BL,ny*1000),min(E0+x+BL,ex*1000+1000),min(N1-z,ny*1000+1000)
                with rasterio.open(fn) as r: a=r.read(1,window=((int((ny*1000+1000-b1)*2),int((ny*1000+1000-b0)*2)),(int((a0-ex*1000)*2),int((a1-ex*1000)*2))))
                d[int((N1-z-b1)*2):int((N1-z-b0)*2),int((a0-E0-x)*2):int((a1-E0-x)*2)]=a
        rr=z+(np.arange(BL*2)+.5)/2; cc=x+(np.arange(BL*2)+.5)/2; r0,c0=max(0,z//2-1),max(0,x//2-1); sub=np.asarray(DT[r0:z//2+BL//2+2,c0:x//2+BL//2+2])
        t=ndi.map_coordinates(sub,np.meshgrid(rr/2-.5-r0,cc/2-.5-c0,indexing='ij'),order=1,mode='nearest'); h=np.where(d<0,0,d-t); q=C[z*2:(z+BL)*2,x*2:(x+BL)*2]; q[:]=np.clip(h*5,0,255).astype('u1')[:q.shape[0],:q.shape[1]]
M.flush();C.flush(); print('Maske fertig',flush=True)
# --- Fluesse: Bett absenken, Wasserspiegel merken
m5=np.zeros(G.shape,'f4'); idx=np.clip((gz*2).astype(int),0,M.shape[0]-1),np.clip((gx*2).astype(int),0,M.shape[1]-1); w6=np.asarray(M[np.ix_(*idx)])==6
lab,n=ndi.label(w6); gr=np.bincount(lab.ravel()); gross=np.isin(lab,np.nonzero(gr>400)[0])&w6   # > 2500 m2
lvl=G.copy(); ker=ndi.uniform_filter(gross.astype('f4'),13); sm=ndi.uniform_filter(np.where(gross,G,0),13); lvl=np.where(ker>1e-3,sm/np.maximum(ker,1e-3),G)
tief=np.minimum(ndi.distance_transform_edt(gross)*2.5*.35,3.2); G=np.where(gross,np.minimum(G,lvl)-tief,G).astype('f4'); print('Fluss',gross.sum()*6.25/1e6,'km2')
np.save('b/lvl.npy',lvl.astype('f4')); np.save('b/gross.npy',gross); np.save('b/grid.npy',G)
q=np.round((G-200)*100).astype('i4').astype('u2'); d=q.copy(); d[:,1:]=q[:,1:]-q[:,:-1]; d[1:,0]=q[1:,0]-q[:-1,0]; i=d.astype('i2').astype('i4'); zz=((i<<1)^(i>>15)).astype('u2')
# ausserhalb der Kacheln nur grob (spart Ladezeit)
b=zz.astype('<u2').tobytes(); open(D+'/hoehe.bin','wb').write(gzip.compress(b[0::2]+b[1::2],9)); print('hoehe.bin',os.path.getsize(D+'/hoehe.bin')/1e6,G.shape,flush=True)
# --- Bruecken
Hh=Gitter(G); BR=[]; nonbr=Counter()
sch=osm('schienen'); W=[e for e in st if 'nodes' in e]+[e for e in sch if e['type']=='way' and e['tags'].get('railway') in('tram','rail','light_rail')]
isb=lambda t:t.get('bridge') not in(None,'no') and t.get('tunnel')!='yes'
for e in W:
    if not isb(e['tags']) and e['tags'].get('tunnel')!='yes':
        for n in e['nodes']: nonbr[n]+=1
HD={}   # Knotenhoehe
lines=[]
for e in W:
    t=e['tags']
    if not isb(t): continue
    c=xy(e); l=sg.LineString(c)
    if not Q.buffer(50).intersects(l) or l.length<2: continue
    h=t.get('highway'); wd={'motorway':12,'trunk':10,'motorway_link':6,'primary':10,'secondary':9,'tertiary':8,'residential':6.5,'unclassified':6,'service':4.5,'track':3.5,'living_street':6,'pedestrian':5}.get(h,3 if h else 4.2)
    n=max(2,int(l.length/4)+1); s=np.linspace(0,l.length,n); pt=[l.interpolate(q) for q in s]; hh=[]
    for k,p in enumerate(pt):
        a=l.interpolate(max(0,s[k]-1));b=l.interpolate(min(l.length,s[k]+1)); L=math.dist((a.x,a.y),(b.x,b.y)) or 1; nx,ny=-(b.y-a.y)/L,(b.x-a.x)/L
        v=[dsm(p.x+nx*o,p.y+ny*o) for o in np.linspace(-wd/2+.5,wd/2-.5,7)]; v=[x for x in v if x>0]; hh.append(np.percentile(v,35) if v else float(Hh(p.x,p.y)))
    hh=np.array(hh); hh=ndi.median_filter(hh,min(5,n),mode='nearest') if n>4 else hh
    g0,g1=float(Hh(*c[0])),float(Hh(*c[-1])); f0,f1=nonbr[e['nodes'][0]]>0,nonbr[e['nodes'][-1]]>0
    if f0: hh[0]=g0
    if f1: hh[-1]=g1
    ds=l.length/(n-1)
    for _ in range(2):                      # Steigung begrenzen
        for k in range(1,n): hh[k]=np.clip(hh[k],hh[k-1]-.09*ds,hh[k-1]+.09*ds) if f0 or not f1 else hh[k]
        for k in range(n-2,-1,-1): hh[k]=np.clip(hh[k],hh[k+1]-.09*ds,hh[k+1]+.09*ds) if f1 or not f0 else hh[k]
    hh=ndi.uniform_filter1d(hh,3,mode='nearest') if n>3 else hh
    if f0: hh[0]=g0
    if f1: hh[-1]=g1
    lines.append({'l':l,'s':s,'h':hh,'w':wd,'rail':h is None and t.get('railway')=='rail','foot':h in('footway','cycleway','path','steps'),'n':t.get('name','') or t.get('bridge:name','')})
print('Bruecken',len(lines),flush=True)
ou=[sg.Polygon(xy(e)).buffer(0) for e in osm('orte') if e['type']=='way' and e['tags'].get('man_made')=='bridge' and len(e.get('geometry',[]))>3]
sosf=json.load(open('b/av_SOSF.json')); ou+=[p for a in sosf if a['a']=='Bruecke_Passerelle' for p in polys(shapely.make_valid(sg.shape(a['g'])))]; del sosf
U=[x['l'].buffer(x['w']/2,cap_style='flat') for x in lines]; tO=STRtree(ou); ges=list(U)
for i,u in enumerate(U):
    for k in tO.query(u):
        o=ou[k].intersection(u.buffer(9,cap_style='flat'))
        if o.area>0 and ou[k].intersection(u).area>.3*min(u.area,ou[k].area): ges.append(o)
un=shapely.unary_union([shapely.make_valid(x).buffer(.15) for x in ges]).buffer(-.1); tl=STRtree([x['l'] for x in lines])
def deck(e,n):
    p=sg.Point(e,n); c=tl.query(p.buffer(22)); b=None
    for i in c:
        x=lines[i]; d=x['l'].distance(p)-x['w']/2
        if b is None or d<b[0]: b=(d,x)
    if b is None: return None
    x=b[1]; return float(np.interp(x['l'].project(p),x['s'],x['h']))
pickle.dump({'lines':lines,'poly':polys(un)},open('b/bruecken.pkl','wb')); print('Deckflaechen',len(polys(un)),round(un.area),'m2')
big=sorted(lines,key=lambda x:-x['l'].length)[:12]
for x in big: print(x['n'],round(x['l'].length),x['h'].min().round(1),x['h'].max().round(1),'Boden',Hh(*x['l'].interpolate(.5,True).coords[0]).round(1))
