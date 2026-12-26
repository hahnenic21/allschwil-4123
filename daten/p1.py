# Schritt 1: Hoehen, Vegetationshoehe, Bodenbedeckungsmaske
import numpy as np, rasterio, glob, json, pickle, io, urllib.request, gzip, os, math
from rasterio.merge import merge
from rasterio.features import rasterize
from rasterio.transform import from_origin
from PIL import Image
import shapely.geometry as sg, shapely, shapely.ops as so
from scipy import ndimage as ndi
from pyproj import Transformer
E0,E1,N0,N1=2604400,2610000,1263600,1268600
OUT='../site/data'; os.makedirs(OUT,exist_ok=True)
P=pickle.load(open('grenze.pkl','rb'))
def get(u,t=90):
    for a in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'allschwil-game'}),timeout=t).read()
        except Exception as e: err=e
    raise err
def mg(kind,res,pad=0,rs=None):
    fs=[rasterio.open(f) for f in sorted(glob.glob(f'raw/{kind}_*.tif'))]
    a,_=merge(fs,bounds=(E0-pad,N0-pad,E1+pad,N1+pad),res=res,nodata=-9999,resampling=rasterio.enums.Resampling.bilinear)
    return a[0]
dtm=mg('dtm',2)                      # 2800x2500, Zellmitte
hole=dtm<0
# Frankreich: IGN-Hoehen
S=1000; ign=np.full(dtm.shape,np.nan,'f4')
for x in range(E0,E1,S):
    for y in range(N0,N1,S):
        r0,c0=(N1-y-S)//2,(x-E0)//2
        if not hole[r0:r0+S//2,c0:c0+S//2].any(): continue
        try:
            b=get(f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES&STYLES=&CRS=EPSG:2056&BBOX={x},{y},{x+S},{y+S}&WIDTH={S//2}&HEIGHT={S//2}&FORMAT=image/x-bil;bits=32')
            a=np.frombuffer(b,'<f4').reshape(S//2,S//2); ign[r0:r0+S//2,c0:c0+S//2]=np.where((a>150)&(a<900),a,np.nan)
        except Exception as e: print('IGN',x,y,e)
ov=(~hole)&np.isfinite(ign); off=np.median((dtm-ign)[ov]) if ov.sum()>100 else 0
print('Loch',hole.mean(),'IGN ok',np.isfinite(ign[hole]).mean(),'Versatz',off)
dtm[hole]=np.where(np.isfinite(ign[hole]),ign[hole]+off,-9999)
bad=dtm<0
if bad.any():
    i=ndi.distance_transform_edt(bad,return_distances=False,return_indices=True); dtm=dtm[tuple(i)]
np.save('dtm2.npy',dtm)
# 2.5-m-Gitter fuer das Spiel (Gitterpunkte inkl. Rand)
gx=np.arange(0,5600.01,2.5); gz=np.arange(0,5000.01,2.5)
G=ndi.map_coordinates(dtm,np.meshgrid((gz-1)/2,(gx-1)/2,indexing='ij'),order=1,mode='nearest').astype('f4')
np.save('grid.npy',G); print('Gitter',G.shape,G.min(),G.max())
q=np.round((G-240)*100).astype('i4').astype('u2')         # cm ueber 240 m
d=q.copy(); d[:,1:]=q[:,1:]-q[:,:-1]; d[1:,0]=q[1:,0]-q[:-1,0]
zz=((d.astype('i2').astype('i4')<<1)^(d.astype('i2').astype('i4')>>15)).astype('u2')
b=zz.astype('<u2').tobytes(); b=b[0::2]+b[1::2]
open(OUT+'/hoehe.bin','wb').write(gzip.compress(b,9)); print('hoehe.bin',os.path.getsize(OUT+'/hoehe.bin')/1e6)
# Vegetations-/Objekthoehe 0.5 m
dsm=mg('dsm',0.5); big=np.kron(dtm.astype('f4'),np.ones((1,1),'f4'))
chm=np.empty(dsm.shape,'u1')
for r in range(0,dsm.shape[0],500):
    rr=np.arange(r,min(r+500,dsm.shape[0])); cc=np.arange(dsm.shape[1])
    t=ndi.map_coordinates(dtm,np.meshgrid((rr+.5)/4-.5,(cc+.5)/4-.5,indexing='ij'),order=1,mode='nearest')
    h=dsm[rr]-t; h[dsm[rr]<0]=0; chm[rr]=np.clip(h*5,0,255)     # 20-cm-Schritte
np.save('chm.npy',chm); del dsm; print('chm',(chm>15).mean())
# Bodenbedeckung 0.5 m -> Spielmaske 1 m
T=Transformer.from_crs(4326,2056,always_xy=True)
osm=json.load(open('raw/osm.json'))['elements']
av=json.load(open('raw/av_LCSF.json'))
cl={'Gebaeude':7,'Strasse_Weg':1,'Trottoir':2,'Verkehrsinsel':2,'uebrige_befestigte':10,'Bahn':1,'Gartenanlage':3,'uebrige_humusierte':3,'uebrige_bestockte':5,'Acker_Wiese_Weide':4,'Reben':4,'uebrige_Intensivkultur':4,'geschlossener_Wald':5,'Wasserbecken':9,'Gewaesser_stehendes':6,'Gewaesser_fliessendes':6,'uebrige_vegetationslose':8}
order=[4,3,5,10,8,1,2,6,9,7]
tr=from_origin(E0,N1,.5,.5); sh=((N1-N0)*2,(E1-E0)*2)
m=np.zeros(sh,'u1')
def ways(f):
    for e in osm:
        if e['type']=='way' and 'geometry' in e and f(e.get('tags',{})):
            g=e['geometry']; x,y=T.transform([p['lon'] for p in g],[p['lat'] for p in g]); yield e,list(zip(x,y))
# Frankreich / Luecken aus OSM
lu={'forest':5,'farmland':4,'meadow':4,'orchard':4,'residential':3,'allotments':3,'grass':3,'vineyard':4}
sh_=[]
for e,c in ways(lambda t:t.get('landuse') in lu or t.get('natural') in('wood','water')):
    if len(c)>3:
        t=e['tags']; sh_.append((sg.Polygon(c),lu.get(t.get('landuse'),5 if t.get('natural')=='wood' else 6)))
sh_.sort(key=lambda s:-s[0].area); rasterize(sh_,out=m,transform=tr)
w={'motorway':10,'primary':9,'secondary':8,'tertiary':7,'residential':5.5,'unclassified':5,'living_street':5,'service':3.5}
rasterize([(sg.LineString(c).buffer(w[e['tags']['highway']]/2),1) for e,c in ways(lambda t:t.get('highway') in w and t.get('tunnel')!='yes') if len(c)>1],out=m,transform=tr)
rasterize([(sg.Polygon(c),7) for e,c in ways(lambda t:'building' in t) if len(c)>3],out=m,transform=tr)
for k in order:
    s=[(f['geometry'],k) for f in av if cl.get(f['properties']['Art'])==k]
    if s: rasterize(s,out=m,transform=tr)
# unbefestigte Wege
pav=np.zeros(sh,'u1'); unp=np.zeros(sh,'u1')
UN=('gravel','fine_gravel','compacted','ground','dirt','unpaved','grass','earth','pebblestone','grass_paver','wood','mud')
PV=('primary','secondary','tertiary','residential','unclassified','living_street','service','pedestrian','cycleway')
def is_un(t): return t.get('surface') in UN or (t.get('highway') in('track','path') and t.get('surface') not in('asphalt','paved','concrete','paving_stones') and t.get('tracktype')!='grade1')
A=[(sg.LineString(c),is_un(e['tags']),e['tags']['highway']) for e,c in ways(lambda t:'highway' in t) if len(c)>1]
rasterize([(l.buffer(9 if h in PV else 3.5),1) for l,u,h in A if not u and h not in('footway','steps')],out=pav,transform=tr)
rasterize([(l.buffer(4),1) for l,u,h in A if u],out=unp,transform=tr)
m[(m==1)&((unp==1)|(pav==0))&~((pav==1)&(unp==0))]=8
np.save('mask.npy',m); print('Maske',np.bincount(m.ravel(),minlength=11)/m.size)
g=m[::2,::2]; im=Image.fromarray(g*16); im.save(OUT+'/maske.png',optimize=True); print('maske.png',os.path.getsize(OUT+'/maske.png')/1e6,g.shape)
