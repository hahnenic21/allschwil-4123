# Schritt 4: Figuren (Rocketbox, MIT) -> kompakte Netze mit einem Atlas, Animationen -> eine Datei
import json,struct,subprocess,glob,os,re,gzip,numpy as np
from PIL import Image
B='raw/rb/FBX2glTF-linux-x86_64/FBX2glTF-linux-x86_64'; O='raw/rb/out'; os.makedirs(O,exist_ok=True); OUT='../site/data/p'; os.makedirs(OUT,exist_ok=True)
def conv(i,o):
    if not os.path.exists(o+'.glb'): subprocess.run([B,'-b','-i',i,'-o',o],capture_output=True)
    b=open(o+'.glb','rb').read(); n=struct.unpack('<I',b[12:16])[0]; return json.loads(b[20:20+n]),b[28+n:]
CT={5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(j,b,i):
    a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; n=NC[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); t=np.dtype(CT[a['componentType']]); st=v.get('byteStride',0)
    if st and st!=t.itemsize*n: return np.stack([np.frombuffer(b,t,n,o+k*st) for k in range(a['count'])])
    return np.frombuffer(b,t,a['count']*n,o).reshape(-1,n)
names=[]
for d in sorted(glob.glob('raw/rb/av/*')):
    n=os.path.basename(d); j,b=conv(f'{d}/{n}.fbx',f'{O}/{n}')
    tx={k:None for k in('body','head','opacity','equipment','pistol')}
    for f in glob.glob(d+'/*_color.tga'):
        for k in tx:
            if f.endswith(k+'_color.tga'): tx[k]=f
    A=Image.new('RGBA',(1536,1024),(120,120,120,255)); R={'body':(0,0,1024,1024),'head':(1024,0,512,512),'opacity':(1024,512,512,512)}
    if tx['equipment']: R['opacity']=(1024,512,256,512); R['equipment']=(1280,512,256,512)
    for k,r in R.items():
        if tx.get(k): A.paste(Image.open(tx[k]).convert('RGBA').resize(r[2:],Image.LANCZOS),r[:2])
        elif k=='opacity': A.paste((0,0,0,0),(r[0],r[1],r[0]+r[2],r[1]+r[3]))
    A.save(f'{OUT}/{n}.webp',quality=80,method=6)
    node=[x for x in j['nodes'] if 'mesh' in x]; P=[];N=[];U=[];J=[];W=[];I=[];off=0; skin=None
    for nd in node:
        jo=j['skins'][nd['skin']]['joints']; 
        if skin is None: skin=nd['skin']; base=jo
        mapj=np.array([base.index(q) if q in base else 0 for q in jo])
        for p in j['meshes'][nd['mesh']]['primitives']:
            m=j['materials'][p['material']]['name']; k=next((q for q in R if q in m),None)
            if k is None: print(n,'Material uebersprungen',m); continue
            a=p['attributes']; pp=acc(j,b,a['POSITION']); uv=acc(j,b,a['TEXCOORD_0'])%1.0001; r=R[k]
            U.append(np.stack([(r[0]+1+uv[:,0]*(r[2]-2))/1536,(r[1]+1+uv[:,1]*(r[3]-2))/1024],1)); P.append(pp);N.append(acc(j,b,a['NORMAL'])); J.append(mapj[acc(j,b,a['JOINTS_0'])]); W.append(acc(j,b,a['WEIGHTS_0'])); I.append(acc(j,b,p['indices']).ravel().astype('u4')+off); off+=len(pp)
    P,N,U,J,W,I=[np.concatenate(x) for x in(P,N,U,J,W,I)]
    par=[-1]*len(j['nodes'])
    for i,x in enumerate(j['nodes']):
        for c in x.get('children',[]): par[c]=i
    bones=[{'n':x.get('name'),'p':par[i],'t':[round(v,5) for v in x.get('translation',[0,0,0])],'r':[round(v,6) for v in x.get('rotation',[0,0,0,1])],'s':[round(v,5) for v in x.get('scale',[1,1,1])]} for i,x in enumerate(j['nodes'])]
    ibm=acc(j,b,j['skins'][skin]['inverseBindMatrices']).astype('<f4')
    hd=json.dumps({'nv':len(P),'ni':len(I),'nodes':bones,'joints':base},separators=(',',':')).encode(); hd+=b' '*((4-len(hd)%4)%4)
    w8=np.round(W*255).astype('u1'); w8[:,0]=np.clip(255-w8[:,1:].sum(1),0,255)
    o=struct.pack('<I',len(hd))+hd+P.astype('<f4').tobytes()+ibm.tobytes()+I.astype('<u4').tobytes()+np.round(np.clip(U,0,1)*65535).astype('<u2').tobytes()+np.concatenate([np.round(N*127).astype('i1'),np.zeros((len(N),1),'i1')],1).tobytes()+J.astype('u1').tobytes()+w8.tobytes()
    open(f'{OUT}/{n}.bin','wb').write(gzip.compress(o,9)); names.append(n)
    print(n,len(P),len(I)//3,'Hoehe',np.ptp(P,0).round(2),[os.path.getsize(f'{OUT}/{n}.{e}')//1024 for e in('bin','webp')],len(base))
clips={}; blob=b''
for f in sorted(glob.glob('raw/rb/anim/*.fbx')):
    n=os.path.basename(f)[:-4]; j,b=conv(f,f'{O}/{n}'); a=j['animations'][0]; T=None; tr=[]
    for c in a['channels']:
        nm=j['nodes'][c['target']['node']].get('name',''); pt=c['target']['path']
        if 'Nub' in nm or 'Footsteps' in nm or not nm.startswith('Bip01') or re.search('Eye|Jaw|Lip|Mouth|Tongue|Mass|Canin|Cheek|brow|Nose',nm): continue
        if pt=='scale' or (pt=='translation' and nm!='Bip01'): continue
        s=a['samplers'][c['sampler']]; t=acc(j,b,s['input']).ravel(); v=acc(j,b,s['output']); T=max(T or 0,float(t[-1]))
        if len(t)==1 or np.abs(v-v[0]).max()<1e-5: v=v[:1];t=t[:1]
        elif len(t)>40: v=v[::2] if (len(t)-1)%2==0 else v; t=t[::2] if (len(t)-1)%2==0 else t
        q=np.round(v*(32767 if pt=='rotation' else 10000)).astype('<i2'); tr.append([nm,'r' if pt=='rotation' else 't',len(blob)//2,len(t),round(float(t[0]),4),round(float(t[-1]),4)]); blob+=q.tobytes()
    clips[n]={'d':round(T,4),'k':tr}; print(n,round(T,2),len(tr))
hd=json.dumps(clips,separators=(',',':')).encode(); hd+=b' '*((4-len(hd)%4)%4)
open(OUT+'/anim.bin','wb').write(gzip.compress(struct.pack('<I',len(hd))+hd+blob,9)); print('anim',os.path.getsize(OUT+'/anim.bin')//1024,'KB'); json.dump(names,open(OUT+'/liste.json','w'))
