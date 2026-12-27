# Old-School-Beats: eigene Kompositionen auf echten CC0-Drumloops und Scratches (Freesound), Ausgabe docs/data/t/*.mp3
import subprocess,numpy as np,sys
from scipy import signal
SR=44100; F='raw/ton/fs/'; O='../docs/data/t/'
def ld(f,ch=2): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'<f4').reshape(-1,ch).copy()
mtof=lambda m:440*2**((m-69)/12)
def filt(x,typ,f,o=2): return signal.sosfilt(signal.butter(o,f,typ,fs=SR,output='sos'),x,axis=0)
rng=np.random.default_rng(88)
def T(d): return np.arange(int(d*SR))/SR
def aus(y,d,rel=.05): n=int(rel*SR); y=y.copy(); y[-n:]*=np.linspace(1,0,n); a=int(.003*SR); y[:a]*=np.linspace(0,1,a); return y
def rhodes(m,d,v=1):
    t=T(d); f=mtof(m); i=1.9*v*np.exp(-t*2.6)+.25; y=np.sin(2*np.pi*f*t+i*np.sin(2*np.pi*f*t+.2))*np.exp(-t*1.1); y+=.16*v*np.sin(2*np.pi*f*7.02*t)*np.exp(-t*16); return aus(y*v,d,.09)
def piano(m,d,v=1):
    t=T(d); f=mtof(m); y=0
    for h in range(1,13): fh=f*h*np.sqrt(1+.0004*h*h); 
    y=sum(np.sin(2*np.pi*f*h*np.sqrt(1+.0004*h*h)*t+h)*np.exp(-t*(.9+.55*h))/h**1.15 for h in range(1,13) if f*h<9000); y+=.25*filt(rng.normal(size=len(t)),'low',2500)*np.exp(-t*70); return aus(y*v*.7,d,.08)
def bass(m,d,v=1,hart=0):
    t=T(d); f=mtof(m)*(1+.018*np.exp(-t*38)); ph=2*np.pi*np.cumsum(f)/SR; y=np.sin(ph)+.5*np.sin(2*ph)*np.exp(-t*5)+.24*np.sin(3*ph)*np.exp(-t*9)+hart*.22*signal.sawtooth(ph)*np.exp(-t*7); y+=.12*filt(rng.normal(size=len(t)),'low',1400)*np.exp(-t*60); return aus(np.tanh(y*1.15)*np.exp(-t*.9)*v,d,.035)
def blech(ns,d,v=1):
    t=T(d); y=0
    for m in ns:
        for c in(-.07,.05): y=y+signal.sawtooth(2*np.pi*mtof(m+c)*(1-.03*np.exp(-t*30))*t+rng.random()*6)
    a=filt(y,'low',900); b=filt(y,'low',3800); e=np.exp(-t*9); return aus((a*(1-e)+b*e)*np.minimum(1,t*70)*np.exp(-t*2.2)*v/len(ns)*.6,d,.05)
def streich(ns,d,v=1):
    t=T(d); y=0
    for m in ns:
        for c in(-.09,0,.08): y=y+signal.sawtooth(2*np.pi*mtof(m+c)*t+.003*np.sin(2*np.pi*5.2*t)*mtof(m)/50+rng.random()*6)
    return aus(filt(filt(y,'low',1900),'high',180)*np.minimum(1,t*5)*v/len(ns)*.3,d,.25)
def floete(m,d,v=1):
    t=T(d); f=mtof(m); vib=1+.006*np.sin(2*np.pi*5.3*t)*np.minimum(1,t*3); ph=2*np.pi*np.cumsum(f*vib)/SR; y=np.sin(ph)+.28*np.sin(2*ph)+.08*np.sin(3*ph); y+=.13*filt(rng.normal(size=len(t)),'band',[f,min(f*3,9000)]); return aus(y*np.minimum(1,t*18)*v*.6,d,.08)
class Spur:
    def __init__(s,bpm,takte,swing=.57): s.b=60/bpm; s.n=int(takte*4*s.b*SR); s.x=np.zeros((s.n+SR*3,2),'f4'); s.sw=swing
    def zeit(s,takt,sech): # sech = Sechzehntel, ungerade kommen etwas spaeter (Swing)
        g=int(sech//1); q=sech-g; p=(g//2)*2+(2*s.sw if g%2 else 0); return (takt*4+(p+q)/4)*s.b
    def setz(s,y,takt,sech,v=1,pan=0,pos=None):
        i=int((s.zeit(takt,sech) if pos is None else pos)*SR); 
        if y.ndim==1: y=np.stack([y*np.cos((pan+1)*np.pi/4),y*np.sin((pan+1)*np.pi/4)],1)*1.3
        e=min(len(s.x),i+len(y)); s.x[i:e]+=y[:e-i]*v
def alt(x,bits=12,rate=26040): # Klang alter Sampler (SP-1200)
    k=np.floor(np.arange(len(x))*rate/SR)*SR/rate; y=x[np.minimum(k.astype(int),len(x)-1)]; m=np.abs(y).max() or 1; return np.round(y/m*2**(bits-1))/2**(bits-1)*m
def loop(f,bpm0,bpm,takte): 
    a=ld(f); n=int(round(takte*4*60/bpm0*SR)); a=a[:n]; m=int(round(takte*4*60/bpm*SR)); i=np.arange(m)*(len(a)/m); return np.stack([np.interp(i,np.arange(len(a)),a[:,c]) for c in(0,1)],1)/np.abs(a).max()
def legen(d,takte,an,bpm): # Drums ueber den Plan legen
    tk=int(round(4*60/bpm*SR)); L=len(d)//tk; o=np.zeros((takte*tk+SR*3,2),'f4')
    for t in range(takte):
        a=an(t)
        if a: j=t%L; s=d[j*tk:(j+1)*tk].copy(); s[int(a*tk):]=0; o[t*tk:t*tk+len(s)]=s
    return o
SC=ld(F+'164808.mp3'); SC=SC/np.abs(SC).max(); S3=ld(F+'39586.mp3'); S3/=np.abs(S3).max(); S4=ld(F+'519351.mp3'); S4/=np.abs(S4).max(); S5=ld(F+'703335.mp3'); S5/=np.abs(S5).max()
def scr(a,von,d): y=a[int(von*SR):int((von+d)*SR)].copy(); n=int(.01*SR); y[-n:]*=np.linspace(1,0,n)[:,None]; return y
KN=ld(F+'471007.mp3')[:SR*150]; KN/=np.abs(KN).max()
def duck(x,d,tiefe=.35): # Drums druecken die Musik kurz weg
    e=np.abs(d).max(1); h=441; q=e[:len(e)//h*h].reshape(-1,h).max(1); g=np.zeros(len(q)); v=0
    for i,a in enumerate(q): v=max(a,v*.9); g[i]=v
    return x*(1-tiefe*np.clip(np.interp(np.arange(len(x)),np.arange(len(g))*h,g),0,1))[:,None]
def fertig(name,mus,ba,dr,extra,n):
    n=min(n+int(1.5*SR),*(len(x) for x in(mus,ba,dr,extra))); m=duck(alt(mus[:n]),dr[:n]); y=m*.62+duck(ba[:n],dr[:n],.25)*.62+dr[:n]*.72+extra[:n]*.34; y+=KN[np.arange(n)%len(KN)]*.10
    y=filt(y,'high',32); y=np.tanh(y/np.percentile(np.abs(y),99.7)*1.05); y=y/np.abs(y).max()*.93; y[-SR:]*=np.linspace(1,0,SR)[:,None]
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-b:a','128k',O+name],stdin=subprocess.PIPE); p.communicate(y.astype('<f4').tobytes()); rms=20*np.log10(np.sqrt((y**2).mean())); print(name,round(n/SR,1),'s RMS',round(float(rms),1),'dB'); return y
def eins():     # 90 BPM, e-Moll, Jazz-Rhodes, Kontrabass (Goldene Aera)
    B=48; mu=Spur(90,B);ba=Spur(90,B);ex=Spur(90,B); Ak=[([52,59,62,66,67],28),([57,60,64,67,71],33),([54,57,60,64],30),([59,63,66,69,72],35)]
    for t in range(B):
        ns,g=Ak[t%4]; ref=20<=t<28 or 40<=t<46
        for sch,d,v in((0,1.1,.8),(5,.5,.5),(10,.9,.65)):
            for k,m in enumerate(ns): mu.setz(rhodes(m+(12 if k==0 else 0),d,v),t,sch+.04*k,.34,-.35+.17*k)
        if t%8==7: 
            for k,m in enumerate((76,79,83,81)): mu.setz(rhodes(m,.5,.7),t,8+2*k,.3,.3)
        if t>=4:
            for sch,m,d in((0,g,.42),(3,g,.16),(6,g+7,.3),(8,g+12,.2),(10,g+10,.3),(13,g+7,.22),(14.5 if t%2 else 15,g+(2 if t%4<3 else -2),.16)): ba.setz(bass(m+(12 if m<28 else 0),d+.12,.95),t,sch,.85)
        if ref:
            for sch,ac in((0,(64,67,71,74)),(3,(64,67,71,74)),(11,(62,66,69,74))): mu.setz(blech(ac,.32,1),t,sch,.8,.2)
            if t%2: ex.setz(scr(SC,2.7+(t%6)*3.1,1.25),t,8,.9,0)
        elif t>=8 and t%8==6: ex.setz(S3,t,9,.7,0)
        if 28<=t<40 and t%2==0:
            for sch,m,d in((2,76,.3),(4,79,.3),(6,81,.5),(10,79,.25),(12,76,.6)): mu.setz(floete(m,d,.8),t,sch,.32,-.25)
    d=loop(F+'629139.mp3',90,90,8); dr=legen(d,B,lambda t:0 if t<4 or t==B-1 else .75 if t in(19,27,39) else 1,90); m=mu.x; m[:int(4*4*mu.b*SR)]=filt(m,'low',900)[:int(4*4*mu.b*SR)]
    return fertig('rheinknie.mp3',m,ba.x,dr,ex.x,mu.n)
def zwei():     # 99 BPM, Block-Party der 80er
    B=52; q=99; mu=Spur(q,B,.53);ba=Spur(q,B,.53);ex=Spur(q,B,.5)
    for t in range(B):
        g=[33,33,36,38][t%4]; ref=12<=t<20 or 32<=t<40 or t>=48
        for sch,m,d in((0,g,.2),(2,g,.1),(3,g+12,.12),(6,g+10,.18),(8,g,.16),(10,g+7,.14),(11,g+10,.14),(14,g+12,.16),(15,g+10,.1)):
            if t>=4: ba.setz(bass(m+12 if m<33 else m,d+.07,1,1),t,sch,.8)
        for sch in(4,12) if t>=4 else (): [mu.setz(rhodes(m,.22,.9),t,sch+2,.22,.4) for m in(g+36,g+39,g+43,g+46)]
        for sch in (0,6,12) if ref else (0,) if t%4==0 else (): mu.setz(blech((g+24,g+36,g+39,g+43,g+48),.42,1.1),t,sch,1.0,-.15)
        if ref and t%2==0:
            for sch,m in((2,69),(3,72),(4,74),(6,72),(7,69),(10,67),(12,69)): mu.setz(blech((m,m+12),.16,.8),t,sch,.5,.35)
        for sch in(3,6,8,11,14) if 20<=t<32 else (): # Cowbell
            x=T(.18); mu.setz((signal.square(2*np.pi*562*x)+signal.square(2*np.pi*845*x))*np.exp(-x*22)*.35,t,sch,.32,-.5)
        if t%4==3 or t<4: ex.setz(scr(S5,[0.2,1.1,2.0,3.3][t%4],1.05),t,8 if t>=4 else 0,.95,0)
        if ref and t%4==1: ex.setz(scr(S4,.2,1.2),t,8,.7,0)
    d=loop(F+'372069.mp3',90,q,4); dr=legen(d,B,lambda t:0 if t<2 or t==B-1 else .5 if t in(11,31) else 1,q); return fertig('blockparty.mp3',mu.x,ba.x,dr,ex.x,mu.n)
def drei():     # 86 BPM, g-Moll, dunkles Klavier und Streicher
    B=44; q=86; mu=Spur(q,B,.59);ba=Spur(q,B,.59);ex=Spur(q,B,.56); R=[(43,(67,70,74),31),(43,(67,70,74),31),(39,(67,70,75),27),(38,(66,69,74),26)]
    for t in range(B):
        g,ac,b=R[t%4]; ref=12<=t<20 or 32<=t<40
        for sch,m,v in((0,ac[2],.9),(2,ac[1],.6),(3,ac[0],.55),(6,ac[2]+1 if t%4==1 else ac[2],.7),(8,ac[1],.7),(11,ac[0],.55),(12,ac[1]-(1 if t%4==3 else 0),.6),(14,ac[0]-5,.5)): mu.setz(piano(m,.9,v),t,sch,.5,.12)
        mu.setz(piano(g,2.2,.7),t,0,.5,-.2)
        if t>=8: mu.setz(streich((g+12,ac[0],ac[1]+(12 if ref else 0)),4*mu.b,1),t,0,.75 if ref else .4,-.3)
        if t>=4:
            for sch,m,d in((0,b,.55),(5,b,.18),(7,b+12,.16),(10,b,.38),(13,b+7,.2),(15,b+10,.12)): ba.setz(bass(m+(12 if m<28 else 0),d+.1,1),t,sch,.9)
        if ref and t%2==1: ex.setz(scr(SC,20+(t%8)*2.3,1.3),t,8,.9,0)
        elif t%8==7: ex.setz(S3,t,9,.7,0)
    d=loop(F+'240099.mp3',90,q,4); dr=legen(d,B,lambda t:0 if t<4 or t==B-1 else .5 if t in(11,31) else 1,q); m=mu.x; n=int(16*mu.b*SR); m[:n]=filt(m,'low',800)[:n]; return fertig('hafencypher.mp3',m,ba.x,dr,ex.x,mu.n)
for f in(eins,zwei,drei): f()
subprocess.run(['ffmpeg','-v','error','-y','-i','raw/ton/hooptie.mp3','-map','0:a','-map_metadata','-1','-af','loudnorm=I=-13:TP=-1','-b:a','128k','-ar','44100',O+'hooptie.mp3'])
