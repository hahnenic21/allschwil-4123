# Basel 5f: Haeuser jenseits der Grenze (OSM) fuer Randkacheln und Fernsicht
from bg import *
import random
random.seed(5); Hh=Gitter(np.load('b/grid.npy',mmap_mode='r')); far=pickle.load(open('b/far.pkl','rb')); A=np.array([f[:2] for f in far]); tr=shapely.STRtree(shapely.points(A)); G2={}; nn=0; ff=0
for e in osm('haus'):
    if len(e.get('geometry',[]))<4: continue
    g=sg.Polygon(xy(e)).buffer(0)
    if g.geom_type!='Polygon' or g.area<30: continue
    c=g.centroid; x,z=c.x-OX,OZ-c.y; r=max(14,math.sqrt(g.area)*.7)
    if len(tr.query(sg.Point(x,z),predicate='dwithin',distance=r)): continue
    t=e['tags']
    try: h=float(t.get('height','0').split()[0]) or float(t.get('building:levels','0').split(';')[0])*3
    except Exception: h=0
    h=h or (6 if g.area<260 else 9 if g.area<900 else 8); k=(int((c.x-E0)//S),int((N1-c.y)//S)); base=float(Hh(c.x,c.y))
    if k in CHS:
        o=np.array(sg.polygon.orient(g.simplify(.15),1).exterior.coords)[:-1]; n=len(o)
        if n<3: continue
        R=lambda P:[np.array(P+[P[0]],'f8')]; S_=[(2,R([(*p,base-.3) for p in o[::-1]]))]; q=list(g.minimum_rotated_rectangle.exterior.coords)[:4]; L0,L1=math.dist(q[0],q[1]),math.dist(q[1],q[2])
        if n==4 or (g.area>.93*L0*L1 and g.area<420):
            if L0<L1: q=q[1:]+q[:1]; L0,L1=L1,L0
            if sg.Polygon(q).exterior.is_ccw is False: q=[q[1],q[0],q[3],q[2]]
            t0=base+h; f=t0+L1*.36; m1=((q[1][0]+q[2][0])/2,(q[1][1]+q[2][1])/2); m0=((q[3][0]+q[0][0])/2,(q[3][1]+q[0][1])/2); b0=base-.3
            S_+=[(0,R([(*q[0],t0),(*q[1],t0),(*m1,f),(*m0,f)])),(0,R([(*q[2],t0),(*q[3],t0),(*m0,f),(*m1,f)])),(1,R([(*q[0],b0),(*q[1],b0),(*q[1],t0),(*q[0],t0)])),(1,R([(*q[2],b0),(*q[3],b0),(*q[3],t0),(*q[2],t0)])),(1,R([(*q[1],b0),(*q[2],b0),(*q[2],t0),(*m1,f),(*q[1],t0)])),(1,R([(*q[3],b0),(*q[0],b0),(*q[0],t0),(*m0,f),(*q[3],t0)]))]
        else:
            t0=base+h; S_.append((0,R([(*p,t0) for p in o])))
            for i in range(n): p,q2=o[i],o[(i+1)%n]; S_.append((1,R([(*p,base-.3),(*q2,base-.3),(*q2,t0),(*p,t0)])))
        G2.setdefault(k,[]).append({'id':str(e['id']),'egid':None,'art':'OSM','S':S_}); nn+=1
    if g.area>=50:
        q=list(g.minimum_rotated_rectangle.exterior.coords); far.append((x,z,math.dist(q[0],q[1]),math.dist(q[1],q[2]),math.atan2(q[1][1]-q[0][1],q[1][0]-q[0][0]),base,base+h+1.5,1. if k in CHS else 0.)); ff+=1
for k,l in G2.items():
    with open(f'b/bld/{k[0]}_{k[1]}.pkl','ab') as f:
        for d in l: pickle.dump(d,f,protocol=5)
import gzip
fa=np.array(far,'<f4'); fa[:,5]=np.where((abs(fa[:,0]-2500)<5200)&(abs(fa[:,1]+1000)<4200),np.minimum(fa[:,5],fa[:,6]-3),fa[:,5]); open('../docs/data/kulisse.bin','wb').write(gzip.compress(fa.tobytes(),9)); print('Haeuser jenseits',nn,'Kulisse',len(fa),ff)
