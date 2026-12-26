# Schritt 2b: Bodentexturen je 200-m-Kachel (Luftbild + neu gemalte Strassen)
import numpy as np, rasterio, glob, json, pickle, io, urllib.request, os, sys, math
from rasterio.windows import from_bounds
from rasterio.features import rasterize
from rasterio.transform import from_origin
from PIL import Image, ImageDraw, ImageFilter
import shapely.geometry as sg
from scipy import ndimage as ndi
from multiprocessing import Pool
E0,N1=2604400,1268600; S=200; M=2.4; PX=2048; RES=(S+2*M)/PX
P=pickle.load(open('grenze.pkl','rb')); Q=P.buffer(230)
OUT='../site/data/g'; os.makedirs(OUT,exist_ok=True)
CH=[(cx,cz) for cz in range(25) for cx in range(28) if Q.intersects(sg.box(E0+cx*S,N1-(cz+1)*S,E0+(cx+1)*S,N1-cz*S))]
G={}
def init():
    global G
    G['img']={os.path.basename(f)[4:-4]:f for f in glob.glob('raw/img_*.tif')}
    G['m']=np.load('mask.npy',mmap_mode='r'); G['mk']=pickle.load(open('mk.pkl','rb'))
    av=json.load(open('raw/av_LCSF.json'))
    G['av']=[(sg.shape(f['geometry']),{'Strasse_Weg':1,'Bahn':1,'Trottoir':2,'Verkehrsinsel':3}[f['properties']['Art']]) for f in av if f['properties']['Art'] in('Strasse_Weg','Bahn','Trottoir','Verkehrsinsel')]
    r=np.random.default_rng(7)
    def oct(s): return ndi.zoom(r.normal(size=(PX//s+3,PX//s+3)).astype('f4'),s,order=1)[:PX,:PX]
    G['noise']=oct(256)*2.5+oct(64)*2+oct(16)*1.2+r.normal(size=(PX,PX)).astype('f4')*4.5+oct(4)*1.5
def one(c):
    cx,cz=c; x0=E0+cx*S-M; y1=N1-cz*S+M; x1=x0+S+2*M; y0=y1-S-2*M
    a=np.zeros((PX,PX,3),'f4'); ok=np.zeros((PX,PX),bool)
    for i in range(int(x0//1000),int(x1//1000)+1):
        for j in range(int(y0//1000),int(y1//1000)+1):
            f=G['img'].get(f'{i}-{j}')
            if not f: continue
            bx0,by0,bx1,by1=max(x0,i*1000),max(y0,j*1000),min(x1,i*1000+1000),min(y1,j*1000+1000)
            c0,c1=round((bx0-x0)/RES),round((bx1-x0)/RES); r0,r1=round((y1-by1)/RES),round((y1-by0)/RES)
            if c1<=c0 or r1<=r0: continue
            with rasterio.open(f) as s:
                b=s.read([1,2,3],window=from_bounds(bx0,by0,bx1,by1,s.transform),out_shape=(3,r1-r0,c1-c0),resampling=rasterio.enums.Resampling.bilinear)
            b=np.moveaxis(b,0,-1).astype('f4'); v=~((b>=254).all(-1)|(b<=0).all(-1))
            a[r0:r1,c0:c1][v]=b[v]; ok[r0:r1,c0:c1]|=v
    miss=ndi.binary_opening(~ok,iterations=2)
    if miss.mean()>.0005:
        for k in range(4):
            try:
                u=f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=HR.ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:2056&BBOX={x0},{y0},{x1},{y1}&WIDTH={PX}&HEIGHT={PX}&FORMAT=image/jpeg'
                b=np.array(Image.open(io.BytesIO(urllib.request.urlopen(u,timeout=60).read())).convert('RGB')).astype('f4'); a[~ok]=b[~ok]; break
            except Exception as e: print('IGN',c,e)
    # Schatten etwas anheben, leicht saettigen
    L=a.mean(-1,keepdims=True); a=L+(a-L)*1.1; a=255*np.clip(a/255,0,1)**.88
    tr=from_origin(x0,y1,RES,RES); box=sg.box(x0,y0,x1,y1)
    # Maskenklassen (0.5 m) grob, AV-Polygone fein
    rr=((np.arange(PX)+.5)*RES); C=np.clip(((x0-E0+rr)*2).astype(int),0,G['m'].shape[1]-1); Rw=np.clip(((N1-y1+rr)*2).astype(int),0,G['m'].shape[0]-1)
    m=np.asarray(G['m'][np.ix_(Rw,C)])
    s=[(g,k) for g,k in G['av'] if g.intersects(box)]
    f=np.zeros((PX,PX),'u1')
    if s: rasterize(s,out=f,transform=tr)
    m1=ndi.maximum_filter(m==1,3)
    road=((f==1)&m1)|((f==0)&(m==1)&(y1>0)&~ok) ; wh=(f==1)&(m==8)
    trot=(f==2); isl=(f==3)
    n=G['noise']; n=np.roll(n,(cz*311%PX,cx*197%PX),(0,1))
    im1=Image.new('L',(PX,PX)); d=ImageDraw.Draw(im1)
    def px(x,y): return ((x-x0)/RES,(y1-y)/RES)
    mk=G['mk']
    lot=np.zeros((PX,PX),bool)
    for l in mk['lots']:
        g=sg.Polygon(l[0])
        if g.intersects(box): d.polygon([px(*p) for p in l[0]],fill=255)
    lot=(np.array(im1)>0)&(m!=7)&(m!=5)
    road|=lot
    def soft(b,s=.6): return ndi.gaussian_filter(b.astype('f4'),s)[...,None]
    lum=ndi.gaussian_filter(a.mean(-1),14)
    def paint(a,mask,col,amp=1,keep=.12):
        w=soft(mask); t=np.array(col,'f4')+(n*amp)[...,None]+((lum-110)*keep)[...,None]; return a*(1-w)+t*w
    if road.any(): a=paint(a,road,(107,105,101),.62)
    if trot.any(): a=paint(a,trot,(134,131,125),.55)
    if isl.any(): a=paint(a,isl,(140,137,131),.8,.3)
    # Randsteine
    e=ndi.binary_dilation(trot|isl,iterations=2)&road
    a=paint(a,e,(172,169,162),.6)
    gr=ndi.binary_dilation((f==0)&(m!=10)&(m!=1),iterations=1)&(road|trot); a=paint(a,gr,(140,138,132),.6)
    # Markierungen mit Kantenglaettung
    K=2; Wt=Image.new('L',(PX*K,PX*K)); Ye=Image.new('L',(PX*K,PX*K)); Bl=Image.new('L',(PX*K,PX*K)); St=Image.new('L',(PX*K,PX*K)); Dk=Image.new('L',(PX*K,PX*K))
    dw,dy,db,ds,dk=map(ImageDraw.Draw,(Wt,Ye,Bl,St,Dk))
    def p2(x,y): return ((x-x0)/RES*K,(y1-y)/RES*K)
    def near(x,y,r=12): return x0-r<x<x1+r and y0-r<y<y1+r
    lw=lambda w:max(1,int(round(w/RES*K)))
    for t in mk['rail']:
        L=sg.LineString(t)
        if not L.intersects(box.buffer(3)): continue
        for o in(.5,-.5):
            g=L.parallel_offset(abs(o),'left' if o>0 else 'right')
            for q in getattr(g,'geoms',[g]):
                if len(q.coords)>1: dk.line([p2(*z) for z in q.coords],fill=255,width=lw(.24)); ds.line([p2(*z) for z in q.coords],fill=255,width=lw(.11))
    for x,y,X,Y in mk['dash']:
        if near(x,y): dw.line([p2(x,y),p2(X,Y)],fill=235,width=lw(.14))
    for x,y,X,Y in mk['cycle']:
        if near(x,y): dy.line([p2(x,y),p2(X,Y)],fill=235,width=lw(.13))
    def quad(d,x,y,ux,uy,l,w,fill=235): d.polygon([p2(x+ux*l/2*i-uy*w/2*j,y+uy*l/2*i+ux*w/2*j) for i,j in((1,1),(1,-1),(-1,-1),(-1,1))],fill=fill)
    for x,y,ux,uy,w in mk['zebra']:
        if near(x,y,20):
            k=-w/2+.35
            while k<w/2-.2: quad(dy,x-uy*(k+.25),y+ux*(k+.25),ux,uy,3.6,.5); k+=1.0
    for x,y,ux,uy,w,dr in mk['stop']+mk['giveway']:
        if not near(x,y,20): continue
        s=1 if dr!='backward' else -1; ux,uy=ux*s,uy*s        # Fahrtrichtung; rechte Haelfte
        if (x,y) and any(z[0]==x and z[1]==y for z in mk['giveway']):
            k=.4
            while k<w/2-.2:
                bx,by=x+uy*k,y-ux*k; dw.polygon([p2(bx+uy*.25,by-ux*.25),p2(bx-uy*.25,by+ux*.25),p2(bx-ux*.6,by-uy*.6)],fill=235); k+=.75
        else: quad(dw,x+uy*w/4,y-ux*w/4,-uy,ux,w/2-.3,.45)
    for x,y,ux,uy,l,w,bz in mk['park']:
        if near(x,y): dd=db if bz else dw; dd.line([p2(x+ux*l/2*i-uy*w/2*j,y+uy*l/2*i+ux*w/2*j) for i,j in((1,1),(1,-1),(-1,-1),(-1,1),(1,1))],fill=220,width=lw(.1))
    wear=np.clip(.93+n*.018,.5,1)
    hard=(road|trot|isl)
    for im,col in((Dk,(50,50,52)),(Wt,(226,226,222)),(Ye,(232,186,34)),(Bl,(58,112,190))):
        w=np.array(im.resize((PX,PX),Image.BOX)).astype('f4')/255*wear*(hard if im not in(Dk,St) else 1); w=w[...,None]; a=a*(1-w)+np.array(col,'f4')*w
    o=Image.fromarray(np.clip(a,0,255).astype('u1'))
    o.save(f'{OUT}/{cx}_{cz}.webp',quality=58,method=3)
    o.resize((512,512),Image.LANCZOS).save(f'{OUT}/{cx}_{cz}s.webp',quality=66,method=4)
    o.crop((24,24,2024,2024)).resize((100,100),Image.BOX).save(f'work_{cx}_{cz}.png') if 0 else None
    return c
if __name__=='__main__':
    if len(sys.argv)>1: init(); [one(tuple(map(int,s.split(',')))) for s in sys.argv[1:]]; print(len(CH),'Kacheln total'); sys.exit()
    todo=[c for c in CH if not os.path.exists(f'{OUT}/{c[0]}_{c[1]}s.webp')]
    with Pool(2,init) as p:
        for i,c in enumerate(p.imap_unordered(one,todo)):
            if i%25==0: print(i,len(todo),flush=True)
    json.dump(CH,open('../site/data/kacheln.json','w')); print('fertig')
