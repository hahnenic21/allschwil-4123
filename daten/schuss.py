# Schuesse, Nachladen, Explosionen aus echten CC0-Aufnahmen -> ein FLAC mit Sprungmarken
import subprocess,numpy as np,json
from scipy import signal
SR=32000; L='raw/ton/ffsl/Prepared SFX Library/'; O='../docs/data/t/'
def ld(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar',str(SR),'-ac','2','-f','f32le','-'],capture_output=True).stdout,'<f4').reshape(-1,2).copy()
filt=lambda x,t,f,o=2: signal.sosfilt(signal.butter(o,f,t,fs=SR,output='sos'),x)
def schuesse(f,mind=1.0):
    a=ld(f); c=a[:,int(np.argmax(np.abs(a).max(0)))]; h=SR//200; e=np.abs(c[:len(c)//h*h]).reshape(-1,h).max(1); pk=e.max(); on=[]
    for i in range(1,len(e)):
        if e[i]>.3*pk and (not on or i-on[-1]>mind*200): on.append(i)
    r=[]
    for i in on:
        s=c[(i-1)*h:]; j=int(np.argmax(np.abs(s[:h*4])>.12*pk)); r.append(s[max(0,j-24):])
    return r
def fuell(x,d,druck=2.2,wumms=.5,knack=.62):
    x=x[:int(d*SR)].copy(); x/=np.abs(x).max(); t=np.arange(len(x))/SR; hi=filt(x,'high',1700); hi=np.tanh(hi/np.sort(np.abs(hi[:int(.08*SR)]))[-60]*1.1); lo=x+wumms*np.sin(2*np.pi*(62*t+9*(1-np.exp(-t*30))))*np.exp(-t*24)*np.minimum(1,t*400)
    x=np.tanh(lo*druck)/np.tanh(druck)*.8+hi*knack; x=np.tanh(x*1.2); n=int(.35*len(x)); x[-n:]*=np.linspace(1,0,n)**2; return x/np.abs(x).max()*.95
S={}
S['pistole']=[fuell(x,1.1) for x in schuesse(L+'Walther PPQ/X_39P.wav')+schuesse(L+'Bersa/F_47P.wav')][:5]
S['mp']=[fuell(x,.8,2.4,.4) for x in schuesse(L+'Carl Gustav M45/G_31P.wav')+schuesse(L+'PPSh/P_30P.wav')][:7]
S['fern']=[fuell(x,1.5,1.6,.2) for x in schuesse(L+'Walther PPQ/X_31P.wav')+schuesse(L+'1911/A_34P.wav')][:4]
def tief(x,k): n=int(len(x)*k); return np.interp(np.arange(n)/k,np.arange(len(x)),x)
sg=schuesse(L+'Mossberg/N_30P.wav',2)+schuesse(L+'Nova/O_21P.wav',2); ch=ld('raw/ton/chunky.mp3')[:,0]; di=ld('raw/ton/dist.wav')[:,0]; rng=np.random.default_rng(4)
def expl(k):
    n=int(3.4*SR); y=np.zeros(n); t=np.arange(n)/SR
    def dazu(x,v,o=0): x=x[:n-o]/np.abs(x).max(); y[o:o+len(x)]+=x*v
    dazu(tief(sg[k%len(sg)][:SR*2],2.6),1.0); dazu(tief(sg[(k+1)%len(sg)][:SR*2],1.5),.8); dazu(ch,.6); dazu(tief(di,1.3),.55,int(.05*SR)); r=filt(rng.normal(size=n),'low',260); dazu(r*np.exp(-t*1.7)*np.minimum(1,t*60),.75); r=filt(rng.normal(size=n),'band',[500,3500]); kn=(rng.random(n)>.9994)*rng.random(n); dazu(np.convolve(kn,np.exp(-np.arange(900)/140)*rng.normal(size=900))[:n]*np.exp(-t*1.1),.22,int(.25*SR)); y+=.8*np.sin(2*np.pi*(34*t+8*(1-np.exp(-t*9))))*np.exp(-t*3.2)
    y=np.tanh(y*1.7); y[-SR:]*=np.linspace(1,0,SR)**1.5; return y/np.abs(y).max()*.97
S['explosion']=[expl(0),expl(1)]
n=int(1.7*SR); t=np.arange(n)/SR; w=filt(rng.normal(size=n),'band',[350,5200])*np.exp(-t*2.6)*np.minimum(1,t*90); w/=np.abs(w).max(); q=tief(sg[2%len(sg)][:SR],1.35)[:n]; q=np.pad(q/np.abs(q).max(),(0,n-len(q))); y=np.tanh((q+w*.65)*1.5); y[-SR//2:]*=np.linspace(1,0,SR//2); S['abschuss']=[y/np.abs(y).max()*.95]
def leise(f,d,ab=.0): x=ld(f)[:,0]; i=int(np.argmax(np.abs(x)>.05*np.abs(x).max())); x=x[i:i+int(d*SR)]; x=x/np.abs(x).max()*.8; x[-800:]*=np.linspace(1,0,min(800,len(x)))[-800:]; return x
S['laden']=[leise('raw/ton/reload.wav',1.6)]
o=[];m={};p=0
for k,l in S.items():
    m[k]=[]
    for x in l: m[k].append([round(p/SR,4),round(len(x)/SR,4)]); o+= [x,np.zeros(640)]; p+=len(x)+640
y=np.concatenate(o); pr=subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-sample_fmt','s16','-compression_level','12',O+'knall.flac'],stdin=subprocess.PIPE); pr.communicate(y.astype('<f4').tobytes()); json.dump(m,open(O+'knall.json','w'),separators=(',',':'))
for k,l in S.items():
    for x in l:
        i=int(np.argmax(np.abs(x))); f=np.abs(np.fft.rfft(x))**2; fr=np.fft.rfftfreq(len(x),1/SR); print(k,round(len(x)/SR,2),'s Spitze nach',round(i/SR*1000,1),'ms, Anteil <200Hz',round(float(f[fr<200].sum()/f.sum()),2),'>2kHz',round(float(f[fr>2000].sum()/f.sum()),2),'RMS 50ms',round(float(np.sqrt((x[:1600]**2).mean())),2))
