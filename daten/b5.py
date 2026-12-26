# CityGML -> pickle: je Gebaeude EGID, Art, Dach-/Wandpolygone
import xml.etree.ElementTree as ET, glob, pickle, numpy as np, sys
BB='{http://www.opengis.net/citygml/building/2.0}';GG='{http://www.opengis.net/gml}';NN='{http://www.opengis.net/citygml/generics/2.0}'
import pickle as pk
from bg import *
os.makedirs('b/bld',exist_ok=True); far=[]; buf={}; N=[0]
for f in glob.glob('b/bld/*'): os.remove(f)
def spuel():
    for k,l in buf.items():
        with open(f'b/bld/{k[0]}_{k[1]}.pkl','ab') as f:
            for d in l: pk.dump(d,f,protocol=5)
    buf.clear()
def keep(d):
    if not d['S']: return
    v=np.concatenate([r[0] for k,r in d['S']]); c=v[:,:2].mean(0); k=(int((c[0]-E0)//S),int((N1-c[1])//S))
    if k in CHS:
        buf.setdefault(k,[]).append(d); N[0]+=1
        if N[0]%800==0: spuel()
    if not(2600200<c[0]<2619800 and 1257200<c[1]<1276800): return
    g=[sg.Polygon(r[0][:,:2]) for k,r in d['S'] if k==2] or [sg.MultiPoint(v[:,:2]).convex_hull]
    r=shapely.unary_union([x.buffer(.01) for x in g]).minimum_rotated_rectangle
    if r.geom_type!='Polygon' or r.area<50: return
    q=list(r.exterior.coords); zt=v[:,2].max(); z0=v[:,2].min(); z0+=2 if zt-z0>5 else 0
    rf=[p for k,rr in d['S'] if k==0 for p in rr[0][:,2]]
    far.append((c[0]-2607200,1266100-c[1],math.dist(q[0],q[1]),math.dist(q[1],q[2]),math.atan2(q[1][1]-q[0][1],q[1][0]-q[0][0]),z0,np.mean(rf) if rf else zt,1. if k in CHS else 0.))
for f in sorted(glob.glob('raw/gml/*.gml')):
    ctx=ET.iterparse(f,events=('start','end')); depth=0; root=None; n=0
    for ev,el in ctx:
        if root is None: root=el
        if el.tag==BB+'Building':
            if ev=='start': continue
            d={'id':el.get(GG+'id'),'egid':None,'art':None,'S':[]}
            for a in el.iter():
                if a.tag in(NN+'intAttribute',NN+'stringAttribute'):
                    nm=a.get('name')
                    if nm=='EGID' and d['egid'] is None: d['egid']=a[0].text
                    if nm=='OBJEKTART' and d['art'] is None: d['art']=a[0].text
            for kind,k in (('RoofSurface',0),('WallSurface',1),('GroundSurface',2),('ClosureSurface',3)):
                for s in el.iter(BB+kind):
                    for p in s.iter(GG+'Polygon'):
                        rings=[np.array(r.text.split(),'f8').reshape(-1,3) for r in p.iter(GG+'posList')]
                        d['S'].append((k,rings))
            keep(d); n+=1; el.clear()
            if n%500==0: root.clear()
    print(f,n,flush=True)
spuel(); pickle.dump(far,open('b/far.pkl','wb')); print(N[0],len(far))
