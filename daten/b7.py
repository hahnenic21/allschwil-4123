# Basel 7: Fernsicht 20x20 km (Luftbild + Hoehen)
from bg import *
import io,urllib.request,gzip
from PIL import Image
from scipy import ndimage as ndi
def get(u):
    for a in range(5):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'allschwil-game'}),timeout=90).read()
        except Exception as e: err=e
    print('ERR',u[:120],err)
X0,Y0,X1,Y1=2600000,1257000,2620000,1277000; PX=4096
img=lambda u: np.array(Image.open(io.BytesIO(get(u))).convert('RGB'))
n=4; o=np.zeros((PX,PX,3),'u1'); s=(X1-X0)/n; q=PX//n; fr=np.zeros((PX,PX),bool)
for i in range(n):
    for j in range(n):
        bb=f'{X0+i*s},{Y1-(j+1)*s},{X0+(i+1)*s},{Y1-j*s}'
        f=img(f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=HR.ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:2056&BBOX={bb}&WIDTH={q}&HEIGHT={q}&FORMAT=image/jpeg')
        c=img(f'https://wms.geo.admin.ch/?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ch.swisstopo.swissimage-product&STYLES=&CRS=EPSG:2056&BBOX={bb}&WIDTH={q}&HEIGHT={q}&FORMAT=image/jpeg')
        w=(c>=250).all(-1)|(c<=3).all(-1); w=ndi.binary_dilation(ndi.binary_opening(w,iterations=2),iterations=3); c[w]=f[w]; o[j*q:(j+1)*q,i*q:(i+1)*q]=c; fr[j*q:(j+1)*q,i*q:(i+1)*q]=w
a=o.astype('f4'); leer=(a>=250).all(-1)|(a<=2).all(-1); leer=ndi.binary_opening(leer,iterations=3)
if leer.any(): # Deutschland ohne Bild: Nachbarwerte plus Rauschen
    leer=ndi.binary_dilation(leer,iterations=3); print('leer',leer.mean()); src=np.array([(88,104,62),(112,122,78),(58,78,46),(120,116,100)],'f4'); r=np.random.default_rng(1); z=ndi.zoom(r.normal(size=(PX//32,PX//32)),32,order=1)[:PX,:PX]; z2=ndi.zoom(r.normal(size=(PX//8,PX//8)),8,order=1)[:PX,:PX]; k=np.clip(((z+z2*.5)*1.1+1.6),0,2.99); i=k.astype(int); f=(k-i)[...,None]; b=src[i]*(1-f)+src[i+1]*f; a[leer]=b[leer]
m=ndi.gaussian_filter((fr&~leer).astype('f4'),6)[...,None]; ff=a[fr&~leer]; sw=a[~fr&~leer]
if len(ff): a=a*(1-m)+((a-ff.mean(0))/ff.std(0)*sw.std(0)*.9+sw.mean(0))*m
a=255*(np.clip(a,0,255)/255)**.88; Image.fromarray(a.astype('u1')).save('../docs/data/fern.webp',quality=70,method=6); Image.fromarray(a.astype('u1')).resize((800,800)).save('tf.png')
z=13; TT=Transformer.from_crs(2056,4326,always_xy=True); g=np.arange(0,20001,100); E,N=np.meshgrid(X0+g,Y1-g); lo,la=TT.transform(E,N)
fx=(lo+180)/360*2**z; fy=(1-np.log(np.tan(np.radians(la))+1/np.cos(np.radians(la)))/math.pi)/2*2**z; x0,x1,y0,y1=int(fx.min()),int(fx.max()),int(fy.min()),int(fy.max()); M=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),'f4')
for x in range(x0,x1+1):
    for y in range(y0,y1+1): t=np.array(Image.open(io.BytesIO(get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'))).convert('RGB')).astype('f4'); M[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=t[...,0]*256+t[...,1]+t[...,2]/256-32768
h=ndi.map_coordinates(ndi.gaussian_filter(M,1.5),[(fy-y0)*256-.5,(fx-x0)*256-.5],order=1); H=Gitter(np.load('b/grid.npy')); ins=(E>E0)&(E<E1)&(N>N0)&(N<N1); r=H(E,N); v=np.median((h-r)[ins]); print('Versatz',v); h-=v; open('../docs/data/fern.bin','wb').write(gzip.compress(h.astype('<f4').tobytes(),9)); print(h.shape,h.min(),h.max(),os.path.getsize('../docs/data/fern.webp'))
