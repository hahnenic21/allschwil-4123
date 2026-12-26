# Basel 4: je Kachel Luftbild (20 cm) und Materialkarte (10 cm) mit Markierungen
from bg import *
import io,sys,urllib.request,multiprocessing as mp
from rasterio.windows import from_bounds
from rasterio.features import rasterize
from rasterio.transform import from_origin
from PIL import Image,ImageDraw
from scipy import ndimage as ndi
M=2.4; W=S+2*M; PA=1024; PX=2048; RA=W/PA; RD=W/PX; OUT='../docs/data/g'; os.makedirs(OUT,exist_ok=True); os.makedirs('b/t',exist_ok=True)
F=pickle.load(open('b/flaechen.pkl','rb')); AG,AK,L2,FL=F['AG'],F['AK'],F['L2'],F['FL']; tA=STRtree(AG); tL=STRtree([x[0] for x in L2]); tF=STRtree([x[0] for x in FL]); mk=pickle.load(open('b/mk.pkl','rb')); BP=pickle.load(open('b/bruecken.pkl','rb'))['poly']
def zell(l,f=lambda x:(x[0],x[1])):
    d={}
    for x in l: a,b=f(x); d.setdefault((int(a//200),int(b//200)),[]).append(x)
    return d
MZ={k:zell(mk[k]) for k in('dash','cycle','zebra','stop','giveway','park')}
def nah(k,x0,y0): 
    i,j=int(x0//200),int(y0//200); return [q for a in range(-1,3) for b in range(-1,3) for q in MZ[k].get((i+a,j+b),[])]
lots=[sg.Polygon(l[0]) for l in mk['lots']]; tO=STRtree(lots); rng=np.random.default_rng(3); NO=ndi.zoom(rng.normal(size=(66,66)).astype('f4'),16,order=1)[:PA,:PA]*3+rng.normal(size=(PA,PA)).astype('f4')*2.5
def one(c):
    cx,cz=c; x0=E0+cx*S-M; y1=N1-cz*S+M; x1=x0+W; y0=y1-W; box=sg.box(x0,y0,x1,y1)
    a=np.zeros((PA,PA,3),'f4'); ok=np.zeros((PA,PA),bool)
    for i in range(int(x0//1000),int(x1//1000)+1):
        for j in range(int(y0//1000),int(y1//1000)+1):
            fn=f'raw/img_{i}-{j}.tif'
            if not os.path.exists(fn): continue
            bx0,by0,bx1,by1=max(x0,i*1000),max(y0,j*1000),min(x1,i*1000+1000),min(y1,j*1000+1000); c0,c1=round((bx0-x0)/RA),round((bx1-x0)/RA); r0,r1=round((y1-by1)/RA),round((y1-by0)/RA)
            if c1<=c0 or r1<=r0: continue
            with rasterio.open(fn) as s: b=s.read([1,2,3],window=from_bounds(bx0,by0,bx1,by1,s.transform),out_shape=(3,r1-r0,c1-c0),resampling=rasterio.enums.Resampling.average)
            b=np.moveaxis(b,0,-1).astype('f4'); v=~((b>=253).all(-1)|(b<=1).all(-1)); a[r0:r1,c0:c1][v]=b[v]; ok[r0:r1,c0:c1]|=v
    if ndi.binary_opening(~ok,iterations=2).mean()>.0005:
        for k in range(4):
            try:
                u=f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=HR.ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:2056&BBOX={x0},{y0},{x1},{y1}&WIDTH={PA}&HEIGHT={PA}&FORMAT=image/jpeg'
                b=np.array(Image.open(io.BytesIO(urllib.request.urlopen(u,timeout=60).read())).convert('RGB')).astype('f4'); b=b.mean(-1,keepdims=True)+(b-b.mean(-1,keepdims=True))*1.35; a[~ok]=b[~ok]; break
            except Exception as e: print('IGN',c,e,flush=True)
    a=255*np.clip(a/255,0,1)**.86
    # Klassen 10 cm
    tr=from_origin(x0,y1,RD,RD); m=np.zeros((PX,PX),'u1')
    s=[L2[i] for i in sorted(tL.query(box))]
    if s: rasterize(s,out=m,transform=tr)
    s=[(AG[i],AK[i]) for i in sorted(tA.query(box))]
    if s: rasterize(s,out=m,transform=tr)
    m[m==0]=4
    s=[FL[i] for i in tF.query(box)]
    if s: f=np.zeros_like(m); rasterize(s,out=f,transform=tr); q=(f>0)&((m==1)|((m==2)&(f!=8))|(m==10)); m[q]=f[q]
    s=[lots[i] for i in tO.query(box)]
    if s: f=np.zeros_like(m); rasterize(s,out=f,transform=tr); m[(f>0)&~np.isin(m,(7,5,6,1))]=10
    # Garten/Acker nach Luftbild verfeinern
    g=a[...,1]-np.maximum(a[...,0],a[...,2]); L=a.mean(-1); up=lambda q:np.repeat(np.repeat(q,2,0),2,1)
    g1=ndi.gaussian_filter(g,2.5); g3=ndi.gaussian_filter(g,14)
    kahl=up(ndi.binary_opening((g1<-7)&(L>105),iterations=3)); gruen=up(ndi.binary_opening(g1>9,iterations=4)); m[(m==3)&kahl]=8; m[(m==10)&gruen]=3; m[(m==4)&up(g3<-6)]=14
    rd=np.isin(m,(1,11)); m[ndi.binary_dilation(np.isin(m,(2,12,3))&~rd,iterations=2)&rd]=15
    # Luftbild: Strassen beruhigen
    ms=m[::2,::2]; hart=np.isin(ms,(1,2,11,12,15)); w=ndi.gaussian_filter(hart.astype('f4'),.7)[...,None]*.8; lum=ndi.gaussian_filter(L,12); t=np.stack([np.clip(102+(lum-110)*.28+NO+o,60,190) for o in(1,0,-3)],-1); t[ms==2]+=17; t[ms==12]+=26; a=a*(1-w)+t*w
    # Markierungen
    K=2; Wt,Ye,Bl=[Image.new('L',(PX*K//1,PX*K//1)) for _ in range(3)]; dw,dy,db=map(ImageDraw.Draw,(Wt,Ye,Bl)); R=RD/K; p2=lambda x,y:((x-x0)/R,(y1-y)/R); lw=lambda q:max(1,int(round(q/R))); near=lambda x,y,r=12:x0-r<x<x1+r and y0-r<y<y1+r
    def quad(d,x,y,ux,uy,l,w): d.polygon([p2(x+ux*l/2*i-uy*w/2*j,y+uy*l/2*i+ux*w/2*j) for i,j in((1,1),(1,-1),(-1,-1),(-1,1))],fill=255)
    for x,y,X,Y in nah('dash',x0,y0):
        if near(x,y): dw.line([p2(x,y),p2(X,Y)],fill=255,width=lw(.14))
    for x,y,X,Y in nah('cycle',x0,y0):
        if near(x,y): dy.line([p2(x,y),p2(X,Y)],fill=255,width=lw(.13))
    for x,y,ux,uy,w_ in nah('zebra',x0,y0):
        if near(x,y,20):
            k=-w_/2+.35
            while k<w_/2-.2: quad(dy,x-uy*(k+.25),y+ux*(k+.25),ux,uy,3.6,.5); k+=1.0
    for art in('stop','giveway'):
        for x,y,ux,uy,w_,dr in nah(art,x0,y0):
            if not near(x,y,20): continue
            s_=1 if dr!='backward' else -1; ux,uy=ux*s_,uy*s_
            if art=='giveway':
                k=.4
                while k<w_/2-.2: bx,by=x+uy*k,y-ux*k; dw.polygon([p2(bx+uy*.25,by-ux*.25),p2(bx-uy*.25,by+ux*.25),p2(bx-ux*.6,by-uy*.6)],fill=255); k+=.75
            else: quad(dw,x+uy*w_/4,y-ux*w_/4,-uy,ux,w_/2-.3,.45)
    for x,y,ux,uy,l,w_,bz in nah('park',x0,y0):
        if near(x,y): (db if bz else dw).line([p2(x+ux*l/2*i-uy*w_/2*j,y+uy*l/2*i+ux*w_/2*j) for i,j in((1,1),(1,-1),(-1,-1),(-1,1),(1,1))],fill=255,width=lw(.1))
    har=np.isin(m,(1,2,10,11,12)); qu=lambda im:(np.array(im.resize((PX,PX),Image.BOX)).astype('i4')//43*51*har).clip(0,255).astype('u1'); wt,ye,bl=qu(Wt),qu(Ye),qu(Bl)
    s=[AG[i] for i in tA.query(box) if AK[i]==7]; hs=m==7; d=ndi.distance_transform_edt(~hs[::4,::4])*RD*4; ao=np.round(np.clip(1-d/2.6,0,1)**1.6*7).astype('u1'); ao=np.array(Image.fromarray(ao*36).resize((PX,PX),Image.BILINEAR))//36
    det=np.stack([m+16*np.minimum(ao,7)*2,np.maximum(wt,bl),np.maximum(ye,bl)],-1).astype('u1')
    Image.fromarray(det).save(f'{OUT}/{cx}_{cz}d.webp',lossless=True,quality=55,method=3)
    for q,col in((wt,(222,222,218)),(ye,(214,170,40)),(bl,(70,112,180))): w=np.array(Image.fromarray(q).resize((PA,PA),Image.BOX)).astype('f4')[...,None]/255*.85; a=a*(1-w)+np.array(col,'f4')*w
    o=Image.fromarray(np.clip(a,0,255).astype('u1')); o.save(f'{OUT}/{cx}_{cz}.webp',quality=60,method=4); o.resize((384,384),Image.LANCZOS).save(f'{OUT}/{cx}_{cz}s.webp',quality=60,method=4)
    j=np.clip(((np.arange(200)+.5+M)/RD).astype(int),0,PX-1); np.save(f'b/t/{cx}_{cz}.npy',np.where(m[np.ix_(j,j)]==15,1,m[np.ix_(j,j)])); return c
if __name__=='__main__':
    if len(sys.argv)>1: [one(tuple(map(int,s.split(',')))) for s in sys.argv[1:]]; sys.exit()
    todo=[c for c in CH if not os.path.exists(f'b/t/{c[0]}_{c[1]}.npy')]
    with mp.get_context('fork').Pool(2,maxtasksperchild=60) as p:
        for i,c in enumerate(p.imap_unordered(one,todo)):
            if i%50==0: print(i,len(todo),flush=True)
    json.dump(CH,open('../docs/data/kacheln.json','w'),separators=(',',':')); print('fertig')
