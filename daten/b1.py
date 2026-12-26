# Basel 1: Gebiet festlegen, alle Rohdaten holen
import netz4
import os,json,urllib.request,urllib.parse,re,time,pickle,shutil,subprocess,gc
from concurrent.futures import ThreadPoolExecutor
import shapely.geometry as sg, shapely.ops as so, shapely
from pyproj import Transformer
T=Transformer.from_crs(4326,2056,always_xy=True); os.makedirs('b',exist_ok=True); R='raw/'
def get(u,data=None,t=200,n=5):
    for a in range(n):
        try: return urllib.request.urlopen(urllib.request.Request(u,data=data,headers={'User-Agent':'allschwil-game-build/0.2'}),timeout=t).read()
        except Exception as e: err=e; time.sleep(3*(a+1))
    raise err
HO=['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']
def op(q):
    for k in range(8):
        try:
            r=get(HO[k%2],urllib.parse.urlencode({'data':q}).encode(),300,1); j=json.loads(r)
            if j.get('elements'): return j['elements']
        except Exception as e: print('op',repr(e)[:90],flush=True)
        time.sleep(15)
    raise SystemExit('overpass')
if not os.path.exists('b/gebiet.pkl'):
    els=op('[out:json][timeout:90];rel["boundary"="administrative"]["admin_level"="8"]["name"~"^(Basel|Allschwil|Binningen)$"](47.51,7.50,47.60,7.65);out geom;')
    G={}
    for e in els:
        L=[sg.LineString([T.transform(p['lon'],p['lat']) for p in m['geometry']]) for m in e['members'] if m['type']=='way' and m.get('geometry') and m.get('role')!='inner']
        G[e['tags']['name']]=max(so.polygonize(so.linemerge(L)),key=lambda p:p.area)
    P=so.unary_union([g.buffer(2) for g in G.values()]).buffer(-2); Q=P.buffer(230).buffer(400).buffer(-400)
    if Q.geom_type!='Polygon': Q=max(Q.geoms,key=lambda g:g.area)
    Q=sg.Polygon(Q.exterior)
    b=Q.bounds; S=200; E0=2604400; N1=1268600+S*(int((b[3]-1268600)//S)+1); nx=int((b[2]-E0)//S)+1; nz=int((N1-b[1])//S)+1
    CH=[(cx,cz) for cz in range(nz) for cx in range(nx) if Q.intersects(sg.box(E0+cx*S,N1-(cz+1)*S,E0+(cx+1)*S,N1-cz*S))]
    pickle.dump({'G':G,'P':P,'Q':Q,'E0':E0,'N1':N1,'nx':nx,'nz':nz,'CH':CH},open('b/gebiet.pkl','wb'))
g=pickle.load(open('b/gebiet.pkl','rb')); E0,N1,nx,nz=g['E0'],g['N1'],g['nx'],g['nz']; E1,N0=E0+nx*200,N1-nz*200
print({k:round(v.area/1e6,1) for k,v in g['G'].items()},'E',E0,E1,'N',N0,N1,'Kacheln',len(g['CH']),nx,nz,flush=True)
# Raster
km=set()
for cx,cz in g['CH']:
    for a in(-1,1):
        for b in(-1,1): km.add((int((E0+cx*200+100+a*110)//1000),int((N1-cz*200-100+b*110)//1000)))
def items(c):
    u=f'https://data.geo.admin.ch/api/stac/v0.9/collections/{c}/items?bbox=7.485,47.505,7.66,47.605&limit=100'; F=[]
    while u: r=json.loads(get(u)); F+=r['features']; u=next((l['href'] for l in r.get('links',[]) if l['rel']=='next'),None)
    return F
jobs=[]; img={}
for c,pat,k in(('ch.swisstopo.swissalti3d',r'_2_2056_5728\.tif$','dtm'),('ch.swisstopo.swisssurface3d-raster',r'_0\.5_2056_5728\.tif$','dsm'),('ch.swisstopo.swissimage-dop10',r'_0\.1_2056\.tif$','img')):
    best={}
    for f in items(c):
        m=re.search(r'_(\d{4})_(\d{4}-\d{4})$',f['id'])
        if not m: continue
        for n,v in f['assets'].items():
            if re.search(pat,n) and (m[2] not in best or m[1]>best[m[2]][0]): best[m[2]]=(m[1],v['href'])
    for t,(y,h) in best.items():
        if tuple(map(int,t.split('-'))) in km: jobs.append((h,f'{R}{k}_{t}.tif'))
    print(k,len(best),flush=True)
for t,y in(('1047-43','2024'),('1067-21','2024'),('1047-32','2021'),('1047-41','2021')):
    jobs.append((f'https://data.geo.admin.ch/ch.swisstopo.swissbuildings3d_3_0/swissbuildings3d_3_0_{y}_{t}/swissbuildings3d_3_0_{y}_{t}_2056_5728.citygml.zip',f'{R}gml_{t}.zip'))
def one(j):
    u,p=j
    if os.path.exists(p): return
    for a in range(8):
        if subprocess.run(['curl','-4sfL','--connect-timeout','15','--speed-limit','50000','--speed-time','12','-o',p+'.t',u]).returncode==0: os.rename(p+'.t',p); return
        time.sleep(1)
    print('FAIL',u,flush=True)
with ThreadPoolExecutor(5) as ex: list(ex.map(one,jobs))
print('Raster',len(jobs),flush=True)
for t in('1047-43','1067-21','1047-32','1047-41'): subprocess.run(['unzip','-oq',f'{R}gml_{t}.zip','-d',R+'gml'])
# OSM nach Themen
bb='[bbox:47.508,7.485,47.602,7.662]'
TH={'strassen':'way["highway"];','schienen':'way["railway"];rel["route"="tram"];','flaechen':'way["landuse"];way["natural"~"wood|water|scrub"];way["leisure"];way["amenity"="parking"];way["water"];rel["natural"="water"];rel["water"];','haus':'way["building"];',
 'knoten':'node["highway"~"crossing|give_way|stop|bus_stop|traffic_signals"];node["amenity"];node["shop"];node["tourism"];node["leisure"];node["barrier"="bollard"];node["railway"="tram_stop"];','orte':'way["shop"];way["amenity"~"restaurant|cafe|bar|pub|fast_food|pharmacy|bank|post_office|fuel|theatre|cinema"];way["tourism"];way["historic"];way["man_made"="bridge"];'}
for k,q in TH.items():
    f=f'b/osm_{k}.json'
    if os.path.exists(f): continue
    e=op(f'[out:json][timeout:280]{bb};({q});out body geom;'); json.dump(e,open(f,'w')); print(k,len(e),os.path.getsize(f)//1e6,'MB',flush=True); del e; gc.collect(); time.sleep(6)
# Amtliche Vermessung
def av(l,step=600):
    f=f'b/av_{l}.json'
    if os.path.exists(f): return
    cells=[(x,y) for x in range(E0,E1,step) for y in range(N0,N1,step) if g['Q'].buffer(60).intersects(sg.box(x,y,x+step,y+step))]; seen={}
    def one(c):
        x,y=c; u=f'https://geodienste.ch/db/av_0/deu?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=ms:{l}&SRSNAME=urn:ogc:def:crs:EPSG::2056&BBOX={x},{y},{x+step},{y+step},urn:ogc:def:crs:EPSG::2056&COUNT=60000&OUTPUTFORMAT=geojson'
        for a in range(5):
            try: return json.loads(get(u,None,180,2))['features']
            except Exception as e: err=e; time.sleep(4)
        print('ERR',l,c,repr(err)[:100],flush=True); return []
    with ThreadPoolExecutor(3) as ex:
        for fs in ex.map(one,cells):
            for q in fs:
                if q['geometry']: seen[json.dumps(q['geometry']['coordinates'])[:300]]={'a':q['properties'].get('Art'),'e':q['properties'].get('GWR_EGID'),'g':q['geometry']}
    json.dump(list(seen.values()),open(f,'w')); print(l,len(seen),flush=True)
for l in('LCSF','SOSF'): av(l); gc.collect()
print('fertig',flush=True)
