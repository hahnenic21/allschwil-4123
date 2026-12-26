# Gemeinsames fuer die Basel-Skripte
import netz4
import pickle,json,numpy as np,math,os,glob,rasterio
import shapely.geometry as sg, shapely
from shapely.strtree import STRtree
from pyproj import Transformer
g_=pickle.load(open('b/gebiet.pkl','rb')); G_,P,Q,E0,N1,NX,NZ,CH=[g_[k] for k in('G','P','Q','E0','N1','nx','nz','CH')]
E1,N0=E0+NX*200,N1-NZ*200; S=200; OX,OZ=2607200,1266100; CHS=set(CH)
T=Transformer.from_crs(4326,2056,always_xy=True)
def osm(k): return json.load(open(f'b/osm_{k}.json'))
def xy(e):
    g=e['geometry']; x,y=T.transform([p['lon'] for p in g],[p['lat'] for p in g]); return list(zip(x,y))
_c={}
def dsm(e,n):
    k=(int(e//1000),int(n//1000))
    if k not in _c:
        if len(_c)>5: _c.pop(next(iter(_c)))
        f=f'raw/dsm_{k[0]}-{k[1]}.tif'; _c[k]=rasterio.open(f).read(1) if os.path.exists(f) else None
    a=_c[k]
    if a is None: return -1
    return float(a[min(1999,int((k[1]*1000+1000-n)*2)),min(1999,int((e-k[0]*1000)*2))])
class Gitter:
    def __init__(s,a): s.a=a
    def __call__(s,e,n):
        x=np.clip((np.asarray(e,float)-E0)/2.5,0,s.a.shape[1]-1.001); z=np.clip((N1-np.asarray(n,float))/2.5,0,s.a.shape[0]-1.001); i=x.astype(int);j=z.astype(int);a=x-i;b=z-j; A=s.a
        h00,h10,h01,h11=A[j,i],A[j,i+1],A[j+1,i],A[j+1,i+1]
        return np.where(a+b<=1,h00+(h10-h00)*a+(h01-h00)*b,h11+(h01-h11)*(1-a)+(h10-h11)*(1-b))
def tri(g,eps=.03):
    import mapbox_earcut as ec
    g=shapely.simplify(g,eps) if eps else g
    if g.is_empty or g.geom_type!='Polygon': return None
    rs=[np.array(r.coords)[:-1,:2] for r in [g.exterior,*g.interiors]]; rs=[r for r in rs if len(r)>2]
    if not rs: return None
    f=np.concatenate(rs); return rs,f,ec.triangulate_float64(f,np.cumsum([len(r) for r in rs]).astype('u4'))
def polys(g): return [x for x in getattr(g,'geoms',[g]) if x.geom_type=='Polygon' and x.area>0]
