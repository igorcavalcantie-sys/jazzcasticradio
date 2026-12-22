# Efeitos sintetizados (sem direitos de terceiros): palmas, risada de plateia, rimshot
import numpy as np, scipy.signal as sg, wave, sys
R=48000; rng=np.random.default_rng(7)
def save(f,x):
    x=x/np.max(np.abs(x))*.89
    w=wave.open(f,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype(np.int16).tobytes());w.close()
def reverb(x,t=.7,mix=.35):
    n=int(t*R);ir=rng.standard_normal(n)*np.exp(-np.linspace(0,7,n));ir=sg.lfilter(*sg.butter(2,[300/(R/2),6000/(R/2)],'band'),ir)
    w=sg.fftconvolve(x,ir)[:len(x)];return x*(1-mix)+w/np.max(np.abs(w))*np.max(np.abs(x))*mix
def env(n,a,r):
    e=np.ones(n);A=int(a*R);Rr=int(r*R);e[:A]=np.linspace(0,1,A)**1.5;e[-Rr:]*=np.linspace(1,0,Rr)**2;return e
def applause(d,people=70):
    n=int(d*R);x=np.zeros(n+R)
    for p in range(people):
        fc=rng.uniform(900,2600);b,a=sg.butter(2,[fc*.6/(R/2),min(fc*1.6,20000)/(R/2)],'band')
        rate=rng.uniform(3.2,5.5);t=rng.uniform(0,.3);amp=rng.uniform(.3,1)
        L=int(.03*R);burst=sg.lfilter(b,a,rng.standard_normal(L))*np.exp(-np.linspace(0,rng.uniform(5,9),L))
        while t<d:
            i=int(t*R);x[i:i+L]+=burst*amp*rng.uniform(.6,1);t+=1/rate*rng.uniform(.85,1.15)
    x=x[:n]*env(n,.35,min(1.2,d*.45));return reverb(x,.8,.3)
def formant(src,fs):
    y=np.zeros_like(src)
    for f,bw,g in fs:
        b,a=sg.iirpeak(f/(R/2),f/bw);y+=sg.lfilter(b,a,src)*g
    return y
def laughvoice(d,f0,start):
    n=int(d*R);out=np.zeros(n)
    t=start
    while t<d-.3:
        burst=rng.uniform(.8,2.2);syl=rng.uniform(4.2,6.2);k=0;tt=t
        while tt<min(d,t+burst):
            L=int(rng.uniform(.07,.11)*R);i=int(tt*R)
            if i+L>=n: break
            ff=f0*(1.15-0.25*(tt-t)/burst)*rng.uniform(.95,1.05)
            ph=np.cumsum(np.full(L,ff/R))
            src=sg.sawtooth(2*np.pi*ph)*.6+rng.standard_normal(L)*.35   # voz + ar ("ha")
            e=np.exp(-np.linspace(0,4,L))*(1-np.exp(-np.linspace(0,40,L)))
            out[i:i+L]+=src*e*(1-.5*(tt-t)/burst)
            tt+=1/syl*rng.uniform(.9,1.1);k+=1
        t=tt+rng.uniform(.15,.6)
    vow=[(rng.uniform(650,850),120,1),(rng.uniform(1100,1350),150,.7),(2600,250,.3)]
    return formant(out,vow)
def laugh(d,people=26,intensity=1.):
    n=int(d*R);x=np.zeros(n)
    for p in range(people):
        f0=rng.choice([rng.uniform(110,170),rng.uniform(200,290)])
        x+=laughvoice(d,f0,rng.uniform(0,.35))*rng.uniform(.4,1)
    # murmúrio de fundo da plateia
    mur=sg.lfilter(*sg.butter(2,[200/(R/2),1500/(R/2)],'band'),rng.standard_normal(n))*.25
    x=(x/np.max(np.abs(x))+mur)*env(n,.12,min(1.3,d*.55))*intensity
    return reverb(x,.9,.4)
def drum(f1,f2,L,noise=.3):
    t=np.arange(int(L*R))/R;f=f2+(f1-f2)*np.exp(-t*25);ph=2*np.pi*np.cumsum(f)/R
    return (np.sin(ph)+noise*rng.standard_normal(len(t))*np.exp(-t*60))*np.exp(-t*12)
def rimshot():
    n=int(1.6*R);x=np.zeros(n)
    a=drum(260,170,.25,.6);b=drum(190,110,.3,.5)
    c=sg.lfilter(*sg.butter(4,6000/(R/2),'high'),rng.standard_normal(int(1.2*R)))*np.exp(-np.linspace(0,5,int(1.2*R)))*.8
    sn=sg.lfilter(*sg.butter(2,[1500/(R/2),8000/(R/2)],'band'),rng.standard_normal(int(.15*R)))*np.exp(-np.linspace(0,8,int(.15*R)))
    x[:len(a)]+=a*.9;x[int(.17*R):int(.17*R)+len(b)]+=b;x[int(.36*R):int(.36*R)+len(c)]+=c;x[int(.36*R):int(.36*R)+len(sn)]+=sn*.6
    return reverb(x,.5,.2)
if __name__=='__main__':
    out=sys.argv[1]
    for d in (1.6,2.2,3.0): save(f'{out}/aplausos_{d}.wav',applause(d))
    for d in (1.4,1.8,2.4): save(f'{out}/risos_{d}.wav',laugh(d))
    save(f'{out}/risos_grande.wav',laugh(2.6,40))
    save(f'{out}/rimshot.wav',rimshot())
    print('ok')
