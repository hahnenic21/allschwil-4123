# CityGML -> pickle: je Gebaeude EGID, Art, Dach-/Wandpolygone
import xml.etree.ElementTree as ET, glob, pickle, numpy as np, sys
B='{http://www.opengis.net/citygml/building/2.0}';G='{http://www.opengis.net/gml}';N='{http://www.opengis.net/citygml/generics/2.0}'
out=[];far=[]
import pickle as pk, math, shapely.geometry as sg, shapely
P=pk.load(open('grenze.pkl','rb')); Q=P.buffer(230); E0,N1,S=2604400,1268600,200
CH=set((cx,cz) for cz in range(25) for cx in range(28) if Q.intersects(sg.box(E0+cx*S,N1-(cz+1)*S,E0+(cx+1)*S,N1-cz*S)))
def keep(d):
    if not d['S']: return
    v=np.concatenate([r[0] for k,r in d['S']]); c=v[:,:2].mean(0)
    if (int((c[0]-E0)//S),int((N1-c[1])//S)) in CH: out.append(d); return
    if not(E0-1500<c[0]<E0+7100 and N1-6500<c[1]<N1+1500): return
    g=[sg.Polygon(r[0][:,:2]) for k,r in d['S'] if k==2] or [sg.MultiPoint(v[:,:2]).convex_hull]
    r=shapely.unary_union([x.buffer(.01) for x in g]).minimum_rotated_rectangle
    if r.geom_type!='Polygon' or r.area<50: return
    q=list(r.exterior.coords); zt=v[:,2].max(); z0=v[:,2].min(); z0+=2 if zt-z0>5 else 0
    rf=[p for k,rr in d['S'] if k==0 for p in rr[0][:,2]]
    far.append((c[0]-2607200,1266100-c[1],math.dist(q[0],q[1]),math.dist(q[1],q[2]),math.atan2(q[1][1]-q[0][1],q[1][0]-q[0][0]),z0,np.mean(rf) if rf else zt))
for f in sorted(glob.glob('raw/gml/*.gml')):
    ctx=ET.iterparse(f,events=('start','end')); depth=0; root=None; n=0
    for ev,el in ctx:
        if root is None: root=el
        if el.tag==B+'Building':
            if ev=='start': continue
            d={'id':el.get(G+'id'),'egid':None,'art':None,'S':[]}
            for a in el.iter():
                if a.tag in(N+'intAttribute',N+'stringAttribute'):
                    nm=a.get('name')
                    if nm=='EGID' and d['egid'] is None: d['egid']=a[0].text
                    if nm=='OBJEKTART' and d['art'] is None: d['art']=a[0].text
            for kind,k in (('RoofSurface',0),('WallSurface',1),('GroundSurface',2),('ClosureSurface',3)):
                for s in el.iter(B+kind):
                    for p in s.iter(G+'Polygon'):
                        rings=[np.array(r.text.split(),float).reshape(-1,3) for r in p.iter(G+'posList')]
                        d['S'].append((k,rings))
            keep(d); n+=1; el.clear()
            if n%500==0: root.clear()
    print(f,n,flush=True)
pickle.dump(out,open('bld_in.pkl','wb')); pickle.dump(far,open('far.pkl','wb')); print(len(out),len(far))
