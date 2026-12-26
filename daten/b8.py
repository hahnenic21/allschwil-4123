# Basel 8: Uebersichtskarte 2.5 m/px
from bg import *
from PIL import Image,ImageDraw
F=np.array([[52,62,60],[176,180,176],[112,120,118],[74,98,70],[84,102,64],[46,76,52],[52,104,136],[134,130,120],[112,106,88],[60,130,160],[92,98,96],[170,168,158],[128,130,124],[84,82,78],[108,98,70],[150,150,145]],'u1')
m=np.load('b/mask.npy',mmap_mode='r'); a=np.zeros((m.shape[0]//3,m.shape[1]//3,3),'u1')
for i in range(0,a.shape[0],256): q=np.asarray(m[i*3+1:(i+256)*3+1:3,1::3])[:a.shape[0]-i,:a.shape[1]]; a[i:i+q.shape[0]]=F[np.minimum(q,15)]
im=Image.fromarray(a); del a; w,h=int(NX*200*.4),int(NZ*200*.4); im=im.resize((w,h),Image.BOX); d=ImageDraw.Draw(im); X=lambda p:((p[0]-E0)*.4,(N1-p[1])*.4)
import pickle
for x in pickle.load(open('b/bruecken.pkl','rb'))['lines']:
    if not x['foot'] and not x['rail']: d.line([X(p) for p in x['l'].coords],fill=(196,198,190),width=max(2,int(x['w']*.4)))
for art,pt in pickle.load(open('b/gleise.pkl','rb')): d.line([X(p) for p in pt[::3]+[pt[-1]]],fill=(79,178,123) if art=='tram' else (60,60,62),width=1)
for g in G_.values(): d.line([X(p) for p in g.simplify(2).exterior.coords],fill=(240,205,90),width=2)
im.save('../docs/data/karte.webp',quality=82,method=5); im.resize((w//4,h//4)).save('tk.png'); print(im.size,os.path.getsize('../docs/data/karte.webp'))
