# Material-, Laub- und Himmelstexturen (alles CC0: ambientCG, Poly Haven)
from PIL import Image,ImageEnhance,ImageFilter,ImageDraw
import numpy as np,os,json,gzip
from scipy import ndimage as ndi
Z='raw/tx/z/'; O='../docs/data/m/'; os.makedirs(O,exist_ok=True)
def ld(a,k,n=1024,m='RGB'): return Image.open(f'{Z}{a}/{a}_1K-JPG_{k}.jpg').convert(m).resize((n,n),Image.LANCZOS)
BODEN=['Asphalt031','Asphalt025C','Asphalt031','Grass005','Grass004','ScatteredLeaves009','Gravel022','Concrete036','Gravel040','Concrete034','Asphalt032','PavingStones119','PavingStones128','Gravel022','Ground103']   # Index = Klasse
WAND=['Plaster001','Bricks084','Concrete036','RoofingTiles012A','RoofingTiles013A','Concrete034']
def strip(L,name,nc=1024):
    N=len(L); C=Image.new('RGB',(nc,nc*N)); R=Image.new('RGB',(nc,nc*N)); av=[]
    for i,a in enumerate(L):
        c=ld(a,'Color',nc); q=np.asarray(c).astype('f4')
        low=ndi.gaussian_filter(q,(60,60,0),mode='wrap'); q=np.clip(q-low*.55+q.reshape(-1,3).mean(0)*.55,0,255)   # grossflaechige Flecken daempfen gegen Kacheleffekt
        av.append([round(float(x)/255,4) for x in (((q/255)**2.2).reshape(-1,3).mean(0)**(1/2.2)*255)]); C.paste(Image.fromarray(q.astype('u1')),(0,i*nc))
        n=np.asarray(ld(a,'NormalGL',nc)).copy(); r=np.asarray(ld(a,'Roughness',nc,'L')); n[...,2]=r; R.paste(Image.fromarray(n),(0,i*nc))
    C.save(O+name+'_c.webp',quality=82,method=5); R.save(O+name+'_n.webp',quality=84,method=5); return av
inf={'boden':strip(BODEN,'boden'),'wand':strip(WAND,'wand')} if not os.path.exists(O+'info.json') else {k:v for k,v in json.load(open(O+'info.json')).items() if k in('boden','wand')}
# ---- Zweige aus echten Blaettern
rng=np.random.default_rng(5)
def leaves(a):
    c=np.asarray(ld(a,'Color')); o=np.asarray(ld(a,'Opacity',1024,'L')); lab,n=ndi.label(o>90); out=[]
    for i,s in enumerate(ndi.find_objects(lab)):
        if (lab[s]==i+1).sum()<2500: continue
        al=np.where(lab[s]==i+1,o[s],0).astype('u1'); im=np.dstack([c[s],al]); m=Image.fromarray(im,'RGBA'); out.append(m)
    return out
def oval(v):
    n=(128,240); im=Image.new('RGBA',(n[0]*2,n[1]*2),(0,0,0,0)); d=ImageDraw.Draw(im); w,h=im.size; t=np.linspace(0,1,40); r=np.sin(np.pi*t**.8)**.85*w*.42; base=np.array([(86,116,48),(70,102,44),(104,126,54),(78,108,58)][v%4])
    P=[(w/2+x,8+y*(h-40)) for x,y in zip(r,t)]+[(w/2-x,8+y*(h-40)) for x,y in zip(r[::-1],t[::-1])]; d.polygon(P,fill=tuple(int(x) for x in base)+(255,)); d.polygon([p for p in P if p[0]>=w/2]+[(w/2,8)],fill=tuple(int(x*.86) for x in base)+(255,))
    d.line((w/2,10,w/2,h-2),fill=tuple(int(min(255,x*1.35)) for x in base)+(255,),width=5)
    for i in range(1,8):
        y=8+(h-40)*(.12+i*.1)
        for s in(-1,1): d.line((w/2,y+18,w/2+s*r[int((.12+i*.1)*39)]*.9,y-14),fill=tuple(int(min(255,x*1.18)) for x in base)+(255,),width=2)
    return im.resize(n,Image.LANCZOS)
L1=[oval(i) for i in range(4)]; L2=leaves('LeafSet010'); print('Blaetter',len(L1),[m.size for m in L1][:8],len(L2),[m.size for m in L2])
def senk(m): return m if m.size[1]>=m.size[0] else m.rotate(90,expand=True)
def twig(n,L,ls,cnt,hue):
    K=2; im=Image.new('RGBA',(n*K,n*K),(0,0,0,0)); d=ImageDraw.Draw(im); st=[]
    def zw(x,y,a,l,w,t):
        x1,y1=x+np.sin(a)*l,y-np.cos(a)*l; st.append((x,y,x1,y1,w)); k=max(2,int(l/(n*K)*cnt))
        for i in range(k):
            q=(i+.6)/k; s=(1 if i%2 else -1); lv.append((x+(x1-x)*q,y+(y1-y)*q,a+s*(.75+rng.random()*.5),(.75+.5*rng.random())*(1-.3*q)))
        lv.append((x1,y1,a,1))
        if t:
            for i in range(9 if t==2 else 6): q=.12+(.092 if t==2 else .14)*i; zw(x+(x1-x)*q,y+(y1-y)*q,a+(1 if i%2 else -1)*(.55+rng.random()*.35),l*((.62-.055*i) if t==2 else (.5-.05*i)),w*.6,t-1)
    lv=[]; zw(n*K*.5,n*K*.98,rng.normal()*.08,n*K*.8,n*K*.012,2)
    for x,y,x1,y1,w in st: d.line((x,y,x1,y1),fill=(74,60,44,255),width=max(2,int(w)))
    rng.shuffle(lv)
    for i,(x,y,a,s) in enumerate(lv):
        m=L[rng.integers(len(L))]; h=ls*n*K*s; m=m.resize((max(4,int(h*m.size[0]/m.size[1])),max(4,int(h))),Image.LANCZOS)
        pad=Image.new('RGBA',(m.size[0],m.size[1]*2),(0,0,0,0)); pad.paste(m,(0,0)); r=pad.rotate(-np.degrees(a),expand=True,resample=Image.BICUBIC)
        br=(.55+.5*i/len(lv))*(.85+.3*rng.random()); q=np.asarray(r).astype('f4').copy(); q[...,:3]=np.clip(q[...,:3]*br*np.array(hue),0,255); r=Image.fromarray(q.astype('u1'),'RGBA'); im.alpha_composite(r,(int(np.clip(x-r.size[0]/2,0,n*K-r.size[0]-1)),int(np.clip(y-r.size[1]/2,0,n*K-r.size[1]-1))))
    return im.resize((n,n),Image.LANCZOS)
def fir(n):
    K=2; im=Image.new('RGBA',(n*K,n*K),(0,0,0,0)); d=ImageDraw.Draw(im)
    def ast(x,y,a,l,w):
        x1,y1=x+np.sin(a)*l,y-np.cos(a)*l; d.line((x,y,x1,y1),fill=(70,52,38,255),width=max(2,int(w))); k=int(l/3.2)
        for i in range(k):
            q=i/k
            for s in(-1,1):
                b=a+s*(.7+rng.random()*.35); h=n*K*.034*(1.05-.5*q)*(.8+.4*rng.random()); v=.55+.6*rng.random(); X,Y=x+(x1-x)*q,y+(y1-y)*q
                d.line((X,Y,X+np.sin(b)*h,Y-np.cos(b)*h),fill=(int(46*v),int(74*v),int(44*v),255),width=3)
    ast(n*K*.5,n*K*.98,0,n*K*.92,n*K*.012)
    for i in range(13):
        q=.06+i*.066; s=1 if i%2 else -1; ast(n*K*.5,n*K*(.98-.92*q),s*(.85-.2*q),n*K*.46*(1-q*.8),n*K*.006)
    return im.resize((n,n),Image.LANCZOS)
def fest(im):                      # Farbe unter transparente Pixel ziehen (keine hellen Raender)
    a=np.asarray(im).copy(); i=ndi.distance_transform_edt(a[...,3]<100,return_distances=False,return_indices=True); a[...,:3]=a[...,:3][tuple(i)]; return Image.fromarray(a,'RGBA')
A=Image.new('RGBA',(1024,1024),(0,0,0,0)); A.paste(fest(twig(512,L1,.062,20,(1,1,1))),(0,0)); A.paste(fest(twig(512,L2,.085,13,(.62,.8,.62))),(512,0)); A.paste(fest(fir(512)),(0,512)); A.paste(fest(twig(512,L1,.05,24,(.8,.92,.8))),(512,512))
A.save(O+'laub.webp',quality=88,method=5,exact=True)
Image.alpha_composite(Image.new('RGBA',A.size,(140,170,210,255)),A).convert('RGB').save('t.png')
b=ld('Bark012','Color',512); ImageEnhance.Color(b).enhance(.45).save(O+'rinde.webp',quality=80)
# ---- Himmel
def hdr(f):
    b=open(f,'rb').read(); p=b.index(b'\n\n')+2; e=b.index(b'\n',p); s=b[p:e].split(); h,w=int(s[1]),int(s[3]); a=np.frombuffer(b,'u1'); i=e+1; out=np.zeros((h,w,4),'u1')
    for y in range(h):
        i+=4
        for c in range(4):
            x=0; row=out[y,:,c]
            while x<w:
                n=int(a[i]); i+=1
                if n>128: row[x:x+n-128]=a[i]; i+=1; x+=n-128
                else: row[x:x+n]=a[i:i+n]; i+=n; x+=n
    return out[...,:3].astype('f4')*np.exp2(out[...,3:].astype('f4')-136)
for f,n in(('kloofendal_48d_partly_cloudy_puresky','tag'),('belfast_sunset_puresky','abend')):
    a=hdr(f'raw/tx/{f}.hdr'); h,w,_=a.shape; L=a.mean(-1); y,x=np.unravel_index(np.argmax(ndi.gaussian_filter(L,6)),L.shape); sel=a[:h//2]; ex=.5/np.median(sel.mean(-1)); inf[n]={'sonne':[round(x/w,4),round(y/h,4)],'ex':float(ex)}
    t=a[:h//2+40]*ex*.62; t=t/(1+t*.28)*1.0; im=Image.fromarray((np.clip(t,0,1)**(1/2.2)*255).astype('u1')); im.save(O+n+'.webp',quality=86,method=5); im.resize((1024,274)).save(f't_{n}.png')
    e=a*ex; e=np.minimum(e,12); e=e.reshape(128,h//128,256,w//256,3).mean((1,3)); open(O+n+'.env','wb').write(gzip.compress(np.concatenate([e,np.ones((128,256,1),'f4')],-1).astype('<f2').tobytes(),9)); print(n,inf[n],im.size)
json.dump(inf,open(O+'info.json','w')); print({f:os.path.getsize(O+f)//1024 for f in os.listdir(O)})
