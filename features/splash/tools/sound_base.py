# Original startup soundtrack for M2, synthesised from scratch (no samples): plucked strings by Karplus-Strong,
# glass chimes, a soft pad, filtered-noise whooshes and a small stereo reverb.  Usage: python3 sound.py <variant> <out.wav>
import sys, numpy as np
from scipy.signal import lfilter, butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR=48000; DUR=6.0; N=int(SR*DUR)
rng=np.random.default_rng(7)
def hz(m): return 440*2**((m-69)/12)
def env_ad(n, a, d): t=np.arange(n)/SR; e=np.minimum(1,t/max(a,1e-4))*np.exp(-t/d); return e
def place(buf, sig, t0, gain=1.0, pan=0.0):
    i=int(t0*SR); j=min(len(buf), i+len(sig)); s=sig[:j-i]*gain
    buf[i:j,0]+=s*np.sqrt(0.5*(1-pan)); buf[i:j,1]+=s*np.sqrt(0.5*(1+pan))
def ks(f, dur, bright=0.5, decay=0.996, body=True):
    n=int(dur*SR); P=int(round(SR/f)); x=np.zeros(n); burst=rng.uniform(-1,1,P)
    burst=lfilter([bright],[1,-(1-bright)],burst); x[:P]=burst
    a=np.zeros(P+2); a[0]=1; a[P]=-decay*0.5; a[P+1]=-decay*0.5
    y=lfilter([1],a,x)
    if body:  # a gentle body resonance
        sos=butter(2,[90,3500],btype='band',fs=SR,output='sos'); y=0.7*y+0.5*sosfilt(sos,y)
    return y/ (np.max(np.abs(y))+1e-9)
def chime(f, dur, d=0.9):
    t=np.arange(int(dur*SR))/SR; s=np.sin(2*np.pi*f*t)+0.35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t/0.25)+0.15*np.sin(2*np.pi*f*5.4*t)*np.exp(-t/0.12)
    return s*env_ad(len(t),0.004,d)
def pad(freqs, dur):
    t=np.arange(int(dur*SR))/SR; s=np.zeros_like(t)
    for f in freqs:
        for dt in (-0.6,0.0,0.7): s+=np.sin(2*np.pi*(f+dt)*t+rng.uniform(0,6))
    sos=butter(2,900,fs=SR,output='sos'); return sosfilt(sos,s)/ (len(freqs)*3)
def noise_sweep(dur, f0, f1, q=0.7):
    n=int(dur*SR); out=np.zeros(n); w=rng.normal(0,1,n); seg=2048
    for k in range(0,n,seg):
        u=k/n; fc=f0*(f1/f0)**u; lo=max(40,fc*(1-q/2)); hi=min(SR/2-100,fc*(1+q/2))
        sos=butter(2,[lo,hi],btype='band',fs=SR,output='sos'); out[k:k+seg]=sosfilt(sos,w[k:k+seg])
    return out*np.hanning(n)
def drive(x,k=2.2): return np.tanh(k*x)/np.tanh(k)
def chorus(x, depth=0.0025, rate=0.8):
    n=len(x); t=np.arange(n)/SR; d=(0.006+depth*np.sin(2*np.pi*rate*t))*SR; idx=np.clip(np.arange(n)-d,0,n-1)
    i0=idx.astype(int); fr=idx-i0; i1=np.minimum(i0+1,n-1); return 0.6*x+0.4*(x[i0]*(1-fr)+x[i1]*fr)
def reverb(st, wet=0.28, rt=1.6):
    L=int(rt*1.6*SR); t=np.arange(L)/SR; out=np.zeros_like(st)
    for c in range(2):
        ir=rng.normal(0,1,L)*np.exp(-t*6.9/rt); sos=butter(1,5000,fs=SR,output='sos'); ir=sosfilt(sos,ir); ir/=np.sqrt(np.sum(ir**2))
        out[:,c]=fftconvolve(st[:,c],ir)[:len(st)]
    return st*(1-wet)+out*wet*1.6

variant=sys.argv[1] if len(sys.argv)>1 else 'S1'
mix=np.zeros((N,2))
E_MAJ=[40,47,52,56,59,64]          # E2 B2 E3 G#3 B3 E4 (open E major)
E_ADD9=[40,47,52,54,59,64]         # E2 B2 E3 F#3 B3 E4 (electric, airy add9)
if variant in ('S1','S2'):
    # soft pad that breathes in at the start
    p=pad([hz(40),hz(47),hz(52)], DUR); p*=np.minimum(1,np.arange(N)/(SR*0.9))
    mix[:,0]+=p*0.10; mix[:,1]+=p*0.10
    # three chimes as the three rings draw, then a tiny sparkle per string as the strings appear
    for k,(t0,m) in enumerate([(0.05,76),(0.20,83),(0.35,88)]): place(mix, chime(hz(m),2.2,0.9), t0, 0.10, (-0.4,0.0,0.4)[k])
    for i,m in enumerate([64,71,76,80,83,88]): place(mix, chime(hz(m+12),0.8,0.25), 0.55+i*0.05, 0.035, -0.6+i*0.24)
    # the acoustic strum, string by string, exactly as the strings vibrate on screen (1.30 s + 40 ms per string)
    for i,m in enumerate(E_MAJ): place(mix, ks(hz(m),3.2,0.55,0.9965), 1.30+i*0.04, 0.16, -0.5+i*0.2)
    # little plucked notes as the notes fly out of the soundhole
    pent=[76,79,81,83,86,88,91]
    for k in range(7 if variant=='S1' else 4): place(mix, ks(hz(pent[k%7]),1.0,0.8,0.993,False), 1.38+k*0.12, 0.05, rng.uniform(-0.7,0.7))
    # the melt: an airy rising whoosh while the soundhole turns into the guitar
    w=noise_sweep(1.9, 300, 4200); place(mix, w, 1.9, 0.05 if variant=='S1' else 0.03, 0.0)
if variant=='S1':
    # a reversed swell of the coming chord, peaking right on the electric strum
    sw=np.zeros(int(1.2*SR))
    for m in E_ADD9: sw[:]+=ks(hz(m),1.2,0.5,0.998,False)
    sw=sw[::-1]*np.linspace(0,1,len(sw))**2; place(mix, sw/6, 3.70-1.2, 0.18)
    # the electric strum: clean, slightly driven, with chorus
    el=np.zeros(int(3.0*SR))
    for i,m in enumerate(E_ADD9): s=ks(hz(m),3.0,0.75,0.998,False); s=np.roll(s,int(i*0.03*SR)); s[:int(i*0.03*SR)]=0; el+=s
    el=chorus(drive(el/4,1.8)); place(mix, el, 3.70, 0.17, 0.0)
    for k in range(5): place(mix, ks(hz(pent[(k*2)%7]+12),0.8,0.85,0.992,False), 3.78+k*0.11, 0.035, rng.uniform(-0.8,0.8))
    # the fly-through: a whoosh that rises with the zoom
    z=noise_sweep(1.7, 200, 6000, 0.9); place(mix, z, 4.35, 0.07, 0.0)
if variant=='S2':
    # a gentler ending: a soft harmonic bell chord instead of the electric strum
    for i,m in enumerate([64,71,76,80,83]): place(mix, chime(hz(m),2.6,1.2), 3.70+i*0.03, 0.06, -0.4+i*0.2)
    z=noise_sweep(1.7, 200, 3000, 0.9); place(mix, z, 4.35, 0.035, 0.0)
if variant=='S3':
    # tanpura drone (Pa-Sa-Sa-Sa) with a soft sitar-like pluck on the strum
    for c,(t0,m) in enumerate([(0.0,47),(0.45,52),(0.9,52),(1.35,40),(1.8,47),(2.25,52),(2.7,52),(3.15,40),(3.6,47)]):
        s=ks(hz(m),3.0,0.35,0.9985,True); s=s+0.4*np.sin(np.cumsum(np.full(len(s),2*np.pi*hz(m)*2/SR)))*np.exp(-np.arange(len(s))/SR/1.2)*0.3
        place(mix, s, t0, 0.09, (-0.3,0.3)[c%2])
    for i,(t0,m) in enumerate([(1.30,64),(1.42,66),(1.54,68),(3.70,71),(3.82,73),(3.94,76)]):
        s=drive(ks(hz(m),2.0,0.9,0.996,False),2.5); place(mix, s, t0, 0.08, -0.2+i*0.08)
    for k,(t0,m) in enumerate([(0.05,76),(0.20,83),(0.35,88)]): place(mix, chime(hz(m),2.2,0.9), t0, 0.07, (-0.4,0.0,0.4)[k])
    z=noise_sweep(1.7, 200, 4000, 0.9); place(mix, z, 4.35, 0.04, 0.0)
mix=reverb(mix, 0.30 if variant!='S3' else 0.22)
# master: fade in over the first 0.6 s, fade out with the screen (4.5 s -> 6.0 s)
t=np.arange(N)/SR; g=np.minimum(1,t/0.6)*np.clip(1-(t-4.5)/1.5,0,1)**1.5
mix*=g[:,None]; mix/= (np.max(np.abs(mix))+1e-9); mix*=0.85
wavfile.write(sys.argv[2] if len(sys.argv)>2 else f'{variant}.wav', SR, (mix*32767).astype(np.int16))
print('ok', variant)
