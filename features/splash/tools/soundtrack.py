# Startup soundtrack for features/splash (original, synthesised). The app uses variant G1E3:  python3 soundtrack.py G1E3 out.wav
import sys, numpy as np
sys.argv=[sys.argv[0]]+sys.argv[1:]
import os; exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'sound_base.py')).read().split('variant=sys.argv[1]')[0])
from scipy.signal import resample
def acoustic(m,d=3.2): return ks(hz(m),d,0.55,0.9965,True)
def nylon(m,d=3.0):
    s=ks(hz(m),d,0.28,0.9955,False); sos=butter(2,[80,2500],btype='band',fs=SR,output='sos'); return 0.6*s+0.6*sosfilt(sos,s)
def twelve(m,d=3.4):
    a=ks(hz(m),d,0.6,0.997,True); oct_m = m+12 if m<59 else m
    b=ks(hz(oct_m)*1.0015,d,0.7,0.996,False); b=np.concatenate([np.zeros(int(0.009*SR)),b])[:len(a)]
    return chorus(0.6*a+0.5*b,0.0015,0.5)
def electric(m,d=3.0): return ks(hz(m),d,0.75,0.998,False)
def bass(m,d=3.5):
    s=ks(hz(m),d,0.22,0.9985,False); t=np.arange(len(s))/SR; sub=np.sin(2*np.pi*hz(m)*t)*np.exp(-t/1.6)*np.minimum(1,t/0.01)
    sos=butter(2,700,fs=SR,output='sos'); return 0.7*sosfilt(sos,s)+0.6*sub
def strum(buf,fn,notes,t0,gap,gain,spread=0.8,d=3.2):
    for i,m in enumerate(notes): place(buf, fn(m,d), t0+i*gap, gain, -spread/2+spread*i/max(1,len(notes)-1))
E_MAJ=[40,47,52,56,59,64]; E_ADD9=[40,47,52,54,59,64]
v=sys.argv[1]; out=sys.argv[2]; mix=np.zeros((N,2))
p=pad([hz(40),hz(47),hz(52)], DUR); p*=np.minimum(1,np.arange(N)/(SR*0.9)); mix[:,0]+=p*0.07; mix[:,1]+=p*0.07
for k,(t0,m) in enumerate([(0.05,76),(0.20,83),(0.35,88)]): place(mix, chime(hz(m),2.2,0.9), t0, 0.06, (-0.4,0.0,0.4)[k])
if v=='G1':   # Relay: acoustic -> nylon carries the melt -> bass slides in -> electric -> 12-string rings out
    for i,m in enumerate([64,71,76,80,83,88]): place(mix, nylon(m+0,0.9), 0.55+i*0.05, 0.03, -0.6+i*0.24)        # strings appear: soft nylon harmonics
    strum(mix,acoustic,E_MAJ,1.30,0.04,0.15)
    arp=[52,56,59,64,59,56,52,56,59,64,68]
    for k,m in enumerate(arp): place(mix, nylon(m,1.6), 1.95+k*0.14, 0.11*(0.6+0.4*np.sin(k/len(arp)*np.pi)), -0.3+0.6*(k%3)/2)   # fingerpicked through the melt
    place(mix, bass(28,3.4), 3.05, 0.20, 0.0)                                                          # low E joins under the forming guitar
    strum(mix,electric,E_ADD9,3.70,0.03,0.12); place(mix, chorus(drive(np.zeros(10),1)), 3.7, 0)  # electric chord
    strum(mix,twelve,[52,56,59,64,68,71],4.15,0.05,0.10,1.2,3.4)                                      # 12-string shimmer under the zoom
    place(mix, noise_sweep(1.7,200,5000,0.9), 4.35, 0.05)
if v=='G2':   # Ensemble: one E chord built up instrument by instrument as the picture builds, all ringing together at the end
    place(mix, bass(28,5.5), 0.10, 0.16, 0.0)                                                          # bass root with the first ring
    for k,m in enumerate([52,59,64]): place(mix, nylon(m,4.5), 0.25+k*0.15, 0.08, -0.4+k*0.4)          # nylon notes with each ring
    strum(mix,acoustic,E_MAJ,1.30,0.04,0.14)
    for k,m in enumerate([64,68,71,76,71,68,64,68,71,76]): place(mix, twelve(m,2.0), 1.95+k*0.16, 0.06, -0.5+(k%5)*0.25)  # 12-string shimmer through the melt
    strum(mix,electric,E_ADD9,3.70,0.03,0.11)
    place(mix, bass(28,3.0), 3.70, 0.14, 0.0); strum(mix,acoustic,E_MAJ,3.72,0.03,0.07); strum(mix,nylon,[64,68,71],3.74,0.03,0.06)   # everyone on the final chord
    place(mix, noise_sweep(1.7,200,5000,0.9), 4.35, 0.045)
if v=='G3':   # Call and response: a little E-G#-B-E motif passed from guitar to guitar, bass heartbeat with the ripples
    motif=[64,68,71,76]
    for k,m in enumerate(motif): place(mix, nylon(m,1.6), 0.45+k*0.17, 0.10, -0.4)                     # nylon asks
    strum(mix,acoustic,E_MAJ,1.30,0.04,0.14)                                                            # acoustic answers with the strum
    for t0 in (1.30,1.55,1.80,3.70,3.95): place(mix, bass(28,0.9), t0, 0.12, 0.0)                       # bass pulse on each ripple
    for k,m in enumerate(motif+[79]): place(mix, twelve(m+12 if k else m,1.8), 2.05+k*0.22, 0.07, 0.3)  # 12-string echoes higher through the melt
    strum(mix,electric,E_ADD9,3.70,0.03,0.12)                                                           # electric closes
    for k,m in enumerate(motif[::-1]): place(mix, electric(m+12,1.2), 4.0+k*0.12, 0.04, 0.4-k*0.2)
    place(mix, noise_sweep(1.7,200,5000,0.9), 4.35, 0.045)

def vibrato(x, depth=0.0009, rate=5.5, start=0.25):
    n=len(x); t=np.arange(n)/SR; amt=np.clip((t-start)/0.3,0,1); d=(0.004+depth*amt*np.sin(2*np.pi*rate*t))*SR; idx=np.clip(np.arange(n)-d,0,n-1)
    i0=idx.astype(int); fr=idx-i0; i1=np.minimum(i0+1,n-1); return x[i0]*(1-fr)+x[i1]*fr
def lead(m,d=1.0,held=False):     # driven electric lead note, darker tone so the riff sings rather than buzzes
    s=ks(hz(m),d,0.7,0.9985,False); s=drive(s*1.4,2.6); sos=butter(2,[120,4200],btype='band',fs=SR,output='sos'); s=sosfilt(sos,s)
    return vibrato(s) if held else s
def bass2(m,d=1.2,g=1.0):       # bass with a little grit so phone speakers can hear it
    s=bass(m,d); s=drive(s*1.3,1.8); return s*g
if v=='G1b':  # Relay with a fuller bass and an electric riff (no 12-string)
    for i,m in enumerate([64,71,76,80,83,88]): place(mix, nylon(m+0,0.9), 0.55+i*0.05, 0.03, -0.6+i*0.24)
    strum(mix,acoustic,E_MAJ,1.30,0.04,0.15)
    place(mix, bass2(28,1.6), 1.30, 0.06, 0.0)                                   # bass doubles the first strum softly
    arp=[52,56,59,64,59,56,52,56,59,64,68]
    for k,m in enumerate(arp): place(mix, nylon(m,1.6), 1.95+k*0.14, 0.11*(0.6+0.4*np.sin(k/len(arp)*np.pi)), -0.3+0.6*(k%3)/2)
    # bass walks up under the forming guitar: E - G# - B - C# - (E) landing on the riff
    for t0,m,d in [(2.95,28,0.5),(3.18,32,0.3),(3.36,35,0.25),(3.52,37,0.2)]: place(mix, bass2(m,d+0.3), t0, 0.055, 0.0)
    # electric riff in E major pentatonic, the last note held with vibrato into the zoom
    riff=[(3.70,59,0.13),(3.83,61,0.13),(3.96,64,0.10),(4.06,66,0.14),(4.20,64,0.12),(4.32,61,0.12),(4.44,64,1.6)]
    for k,(t0,m,d) in enumerate(riff): place(mix, lead(m, d+0.35, k==len(riff)-1), t0, 0.17 if k<len(riff)-1 else 0.19, 0.15)
    # bass locks in with the riff: driving E pulses, then a long low E under the held note
    for t0 in (3.70,3.83,3.96,4.06,4.20,4.32): place(mix, bass2(28,0.22), t0, 0.05, 0.0)
    place(mix, bass2(28,1.8), 4.44, 0.085, 0.0)
    place(mix, noise_sweep(1.6,200,4500,0.9), 4.40, 0.04)

def bend(x, semis=2.0, t0=0.08, t1=0.22):   # pitch bend by time-warping: rate ramps from 1 to 2^(semis/12)
    n=len(x); t=np.arange(n)/SR; r=1+(2**(semis/12)-1)*np.clip((t-t0)/(t1-t0),0,1); pos=np.cumsum(r)-r[0]; pos=np.clip(pos,0,n-1); return np.interp(pos,np.arange(n),x)
def pm(m,d=0.16):                            # palm-muted chug
    s=ks(hz(m),d,0.5,0.985,False); s=drive(s*1.6,3.0); s*=np.exp(-np.arange(len(s))/SR/0.06); return sosfilt(butter(2,1400,fs=SR,output='sos'),s)
RIFFS={
 # fast E major pentatonic run up and back, sixteenth notes, landing on a held E with vibrato
 'G1c':[(0.00,52,'n'),(0.07,54,'n'),(0.14,56,'n'),(0.21,59,'n'),(0.28,61,'n'),(0.35,64,'n'),(0.42,66,'n'),(0.49,68,'n'),(0.56,71,'n'),(0.63,68,'n'),(0.70,66,'n'),(0.77,64,'h')],
 # rock: palm-muted chugs on low E, a quick double-stop lick, a bend up into the last note
 'G1d':[(0.00,40,'p'),(0.08,40,'p'),(0.16,40,'p'),(0.24,47,'n'),(0.32,40,'p'),(0.40,40,'p'),(0.48,50,'n'),(0.56,52,'n'),(0.64,55,'n'),(0.72,57,'b'),(0.92,59,'h')],
 # hammer-on/pull-off trill that slides up the neck and ends on a bent high note
 'G1e':[(0.00,64,'n'),(0.06,66,'n'),(0.12,64,'n'),(0.18,66,'n'),(0.24,68,'n'),(0.30,66,'n'),(0.36,68,'n'),(0.42,71,'n'),(0.48,68,'n'),(0.54,71,'n'),(0.60,73,'n'),(0.66,76,'b'),(0.90,76,'h')],
}
if v in RIFFS:
    for i,m in enumerate([64,71,76,80,83,88]): place(mix, nylon(m+0,0.9), 0.55+i*0.05, 0.03, -0.6+i*0.24)
    strum(mix,acoustic,E_MAJ,1.30,0.04,0.15); place(mix, bass2(28,1.6), 1.30, 0.06, 0.0)
    arp=[52,56,59,64,59,56,52,56,59,64,68]
    for k,m in enumerate(arp): place(mix, nylon(m,1.6), 1.95+k*0.14, 0.11*(0.6+0.4*np.sin(k/len(arp)*np.pi)), -0.3+0.6*(k%3)/2)
    for t0,m,d in [(2.95,28,0.5),(3.18,32,0.3),(3.36,35,0.25),(3.52,37,0.2)]: place(mix, bass2(m,d+0.3), t0, 0.055, 0.0)
    T=3.70
    for k,(dt,m,kind) in enumerate(RIFFS[v]):
        if kind=='p': place(mix, pm(m), T+dt, 0.20, 0.1)
        elif kind=='b': place(mix, bend(lead(m,0.6),2.0,0.05,0.16), T+dt, 0.17, 0.15)
        elif kind=='h': place(mix, lead(m,1.7,True), T+dt, 0.19, 0.15)
        else: place(mix, lead(m,0.28), T+dt, 0.15, 0.15)
    end=T+RIFFS[v][-1][0]
    step=0.14 if v=='G1c' else 0.08
    tt=T
    while tt<end-0.01: place(mix, bass2(28,0.2), tt, 0.05, 0.0); tt+=step*2 if v!='G1d' else 0.08*2
    place(mix, bass2(28,1.8), end, 0.085, 0.0)
    place(mix, noise_sweep(1.6,200,4500,0.9), 4.40, 0.04)

def echo(x, delay=0.27, fb=0.38, n=5):
    out=x.copy(); d=int(delay*SR)
    for k in range(1,n): out=out+np.concatenate([np.zeros(d*k), x*(fb**k)])[:len(out)]*1.0
    return sosfilt(butter(1,3500,fs=SR,output='sos'),out)*0.8+x*0.2
def cab(x, hi=3800): return sosfilt(butter(2,[90,hi],btype='band',fs=SR,output='sos'),x)
def chord(notes, t_gap, d, bright=0.75, decay=0.998, down=True):
    L=int((d+0.3)*SR); out=np.zeros(L); seq=notes if down else notes[::-1]
    for i,m in enumerate(seq): s=ks(hz(m),d,bright,decay,False); o=int(i*t_gap*SR); out[o:o+len(s)]+=s[:L-o]
    return out/len(notes)
E5=[40,47,52,59,64]
ESTRUM={
 'E1':lambda: chorus(chord(E_ADD9,0.03,3.0,0.8,0.998),0.003,0.9)*2.2,                                   # clean chorus shimmer
 'E2':lambda: cab(drive(np.concatenate([chord(E5,0.012,0.45,0.75,0.99), chord(E5,0.012,2.6,0.75,0.9985)])*4.0,3.0))*0.9,   # crunch: two quick power-chord hits
 'E3':lambda: echo(chorus(chord(E_ADD9,0.025,2.6,0.85,0.998),0.002,0.6)*2.0),                           # clean with dotted echoes
 'E4':None,                                                                                              # funk: built below
 'E5':lambda: cab(drive(chord(E_ADD9,0.02,3.2,0.8,0.9992)*5.0,4.5),4200)*np.minimum(1,np.arange(int(3.5*SR))/SR/0.25)[:int(3.5*SR)]*0.8,  # big sustained distorted swell
}
def funk():
    out=np.zeros(int(3.0*SR))
    def put(sig,t): i=int(t*SR); j=min(len(out),i+len(sig)); out[i:j]+=sig[:j-i]
    for k in range(6):   # muted sixteenth scratches
        sc=rng.normal(0,1,int(0.05*SR))*np.exp(-np.arange(int(0.05*SR))/SR/0.012); put(sosfilt(butter(2,[700,3500],btype='band',fs=SR,output='sos'),sc)*0.5, k*0.075)
    put(chorus(chord(E_ADD9,0.008,0.35,0.85,0.985),0.002,1.0)*2.0, 0.45)        # stab
    put(chorus(chord(E_ADD9,0.008,2.4,0.85,0.998),0.002,1.0)*2.0, 0.70)        # final ringing chord
    return out

if v.startswith('G1E'):
    key=v[2:]
    for i,m in enumerate([64,71,76,80,83,88]): place(mix, nylon(m+0,0.9), 0.55+i*0.05, 0.03, -0.6+i*0.24)
    strum(mix,acoustic,E_MAJ,1.30,0.04,0.15)
    arp=[52,56,59,64,59,56,52,56,59,64,68]
    for k,m in enumerate(arp): place(mix, nylon(m,1.6), 1.95+k*0.14, 0.11*(0.6+0.4*np.sin(k/len(arp)*np.pi)), -0.3+0.6*(k%3)/2)
    place(mix, bass(28,3.4), 3.05, 0.20, 0.0)
    sig = funk() if key=='E4' else ESTRUM[key]()
    sig = sig/(np.max(np.abs(sig))+1e-9)
    place(mix, sig, 3.70 if key!='E4' else 3.25, 0.30, 0.0)
    strum(mix,twelve,[52,56,59,64,68,71],4.15,0.05,0.10,1.2,3.4)
    place(mix, noise_sweep(1.7,200,5000,0.9), 4.35, 0.05)
mix=reverb(mix,0.30)
t=np.arange(N)/SR; g=np.minimum(1,t/0.6)*np.clip(1-(t-4.5)/1.5,0,1)**1.5
mix*=g[:,None]; mix/=(np.max(np.abs(mix))+1e-9); mix*=0.85
wavfile.write(out, SR, (mix*32767).astype(np.int16)); print('ok',v)
