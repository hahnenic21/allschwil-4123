# Schritt 5: Fernsicht 14x14 km (Luftbild + Hoehen) und Tram-Schlaufe
import numpy as np, io, json, urllib.request, gzip, math
from PIL import Image
from scipy import ndimage as ndi
def get(u):
    for a in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'allschwil-game'}),timeout=90).read()
        except Exception as e: err=e
    print('ERR',u[:120],err)
X0,Y0,X1,Y1=2600000,1259000,2614400,1273400; PX=2048
def img(url): 
    b=get(url); return np.array(Image.open(io.BytesIO(b)).convert('RGB'))
n=2; o=np.zeros((PX,PX,3),'u1'); s=(X1-X0)/n
for i in range(n):
    for j in range(n):
        bb=f'{X0+i*s},{Y1-(j+1)*s},{X0+(i+1)*s},{Y1-j*s}'; q=PX//n
        f=img(f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=HR.ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:2056&BBOX={bb}&WIDTH={q}&HEIGHT={q}&FORMAT=image/jpeg')
        c=img(f'https://wms.geo.admin.ch/?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ch.swisstopo.swissimage-product&STYLES=&CRS=EPSG:2056&BBOX={bb}&WIDTH={q}&HEIGHT={q}&FORMAT=image/jpeg')
        w=(c>=250).all(-1)|(c<=3).all(-1); w=ndi.binary_dilation(ndi.binary_opening(w,iterations=1),iterations=2); c[w]=f[w]; o[j*q:(j+1)*q,i*q:(i+1)*q]=c
a=255*(o/255.)**.88; Image.fromarray(a.astype('u1')).save('../site/data/fern.webp',quality=78,method=6); Image.fromarray(o).resize((700,700)).save('t.png')
# Hoehen: offene Terrarium-Kacheln
from pyproj import Transformer
T=Transformer.from_crs(2056,4326,always_xy=True); z=13
g=np.arange(0,14401,100); E,N=np.meshgrid(X0+g,Y1-g); lo,la=T.transform(E,N)
fx=(lo+180)/360*2**z; fy=(1-np.log(np.tan(np.radians(la))+1/np.cos(np.radians(la)))/math.pi)/2*2**z
x0,x1,y0,y1=int(fx.min()),int(fx.max()),int(fy.min()),int(fy.max()); M=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),'f4')
for x in range(x0,x1+1):
    for y in range(y0,y1+1):
        t=np.array(Image.open(io.BytesIO(get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'))).convert('RGB')).astype('f4'); M[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=t[...,0]*256+t[...,1]+t[...,2]/256-32768
h=ndi.map_coordinates(ndi.gaussian_filter(M,1.5),[(fy-y0)*256-.5,(fx-x0)*256-.5],order=1)
G=np.load('grid.npy'); ix=lambda e:(e-2604400)/2.5
ins=(E>=2604400)&(E<=2610000)&(N>=1263600)&(N<=1268600); r=ndi.map_coordinates(G,[(1268600-N)/2.5,(E-2604400)/2.5],order=1,mode='nearest'); print('Versatz',np.median((h-r)[ins])); h-=np.median((h-r)[ins]); h[ins]=r[ins]
print(h.shape,h.min(),h.max()); open('../site/data/fern.bin','wb').write(gzip.compress(h.astype('<f4').tobytes(),9))
# Tram: Einfahrt -> Allschwil Dorf -> Ausfahrt
t=json.load(open('tram.json')); L=t['linien']; hin=L['Tram 6: Riehen, Grenze → Allschwil']; rueck=L['Tram 6: Allschwil → Riehen, Grenze']
import pickle, shapely.geometry as sg
Q=pickle.load(open('grenze.pkl','rb')).buffer(215); inn=lambda p:Q.contains(sg.Point(p[0]+2607200,1266100-p[1]))
i=next(k for k in range(len(hin)) if all(inn(p) for p in hin[k:])); j=next(k for k in range(len(rueck)) if not inn(rueck[k]))
a,b=hin[i:],rueck[:j]; print('hin',len(a),a[0],a[-1],'rueck',len(b),b[0],b[-1],'Spalt',math.dist(a[-1],b[0]))
P=[a[0]]
for p in a[1:]+b:
    if math.dist(p,P[-1])>.4: P.append(p)
seg=[math.dist(p,q) for p,q in zip(P,P[1:])]; print('laenge',sum(seg),'max',max(seg)); 
kn=[]
for k in range(1,len(P)-1):
    u=math.atan2(P[k][1]-P[k-1][1],P[k][0]-P[k-1][0]);v=math.atan2(P[k+1][1]-P[k][1],P[k+1][0]-P[k][0]); d=abs((v-u+math.pi)%(2*math.pi)-math.pi)
    if d>.8: kn.append((k,round(d,2),P[k]))
print('Knicke',kn)
l=sg.LineString(P); st=[]
for n,x,z in t['stops']:
    q=sg.Point(x,z)
    if l.distance(q)<3: st.append([n,round(l.project(q),1)])
st.sort(key=lambda s:s[1]); print(st)
json.dump({'pfad':P,'halt':st,'gleise':t['gleise']},open('../site/data/tram.json','w'),ensure_ascii=False,separators=(',',':'))
