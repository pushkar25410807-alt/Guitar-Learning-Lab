# From the room's baked wall: a clean wall without any baked shadow, plus each object's shadow on its own, so it can be cast wherever the object stands now
import cv2, numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl
a=cv2.imread('/tmp/shell.png').astype(np.float32); PM=237.6
def fill(img,mask):
    h,w=mask.shape; idx=-np.ones((h,w),int); ys,xs=np.nonzero(mask); idx[ys,xs]=np.arange(len(ys)); n=len(ys); R=[];C=[];V=[]; b=np.zeros((n,3)); D=np.zeros(n)
    for dy,dx in ((0,1),(0,-1),(1,0),(-1,0)):
        y2,x2=ys+dy,xs+dx; ok=(y2>=0)&(y2<h)&(x2>=0)&(x2<w); k=np.nonzero(ok)[0]; D[k]+=1; j=idx[y2[k],x2[k]]; ins=j>=0; R+=[k[ins]];C+=[j[ins]];V+=[-np.ones(ins.sum())]; o=k[~ins]; b[o]+=img[y2[o],x2[o]]
    M=sp.csc_matrix((np.concatenate(V+[D]),(np.concatenate(R+[np.arange(n)]),np.concatenate(C+[np.arange(n)]))),shape=(n,n)); lu=sl.splu(M); out=img.copy()
    for c in range(3): out[ys,xs,c]=lu.solve(b[:,c])
    return out
# wall rectangle in the texture, turned so x runs right and y runs up from the skirting
C0,C1,R0,R1=1030,1720,425,2047
w=a[R0:R1,C0:C1]; W=cv2.rotate(w,cv2.ROTATE_90_CLOCKWISE)          # columns of W: x descending? checked below
def XY(x,y): # metres -> (col,row) in texture
    return ((.0625-(.0265)*((y+.2)/3.2))*13.9875612+.00112329)*2048, ((.0624-.0494*((x+3.4)/6.8))*15.9706478+.00093973)*2048
def box(m,x0,x1,y0,y1):
    c1,r1=XY(x0,y0); c0,r0=XY(x1,y1); m[max(0,int(r0-R0)):int(r1-R0)+1, max(0,int(c0-C0)):int(c1-C0)+1]=1
yy,xx=np.mgrid[0:w.shape[0],0:w.shape[1]]
x_m=(.0624-((yy+R0)/2048-.00093973)/15.9706478)/.0494*6.8-3.4; y_m=(.0625-((xx+C0)/2048-.00112329)/13.9875612)/.0265*3.2-.2
dirty=np.zeros(w.shape[:2],np.uint8); box(dirty,-1.15,-.22,-.2,1.2); box(dirty,.26,1.25,-.2,1.46); box(dirty,-.72,.72,1.24,2.0)
area=(abs(x_m)<1.75)&(y_m>.09)&(y_m<2.35); ok=area&(dirty==0)                       # a smooth fit of the wall's own light, from its clean parts only
T_=lambda x,y:np.stack([np.polynomial.chebyshev.chebval(x/1.75,np.eye(9)[p])*np.polynomial.chebyshev.chebval((y-1.2)/1.2,np.eye(9)[q_]) for p in range(9) for q_ in range(9-p)],-1)
ys,xs=np.nonzero(ok); k_=np.random.default_rng(1).permutation(len(ys))[:60000]; B_=T_(x_m[ys[k_],xs[k_]],y_m[ys[k_],xs[k_]]); lam=np.sqrt(20.)*np.eye(B_.shape[1])
co=np.linalg.lstsq(np.vstack([B_,lam]),np.vstack([w[ys[k_],xs[k_]],np.zeros((B_.shape[1],3))]),rcond=None)[0]; fit=(T_(x_m,np.maximum(y_m,.09))@co).astype(np.float32)
big=np.zeros_like(dirty); box(big,-1.15,1.25,-.2,2.0)
res=w-fit; sm=cv2.resize(res,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); mm=cv2.resize(big,(sm.shape[1],sm.shape[0]),interpolation=cv2.INTER_NEAREST)>0
f=fit+cv2.resize(cv2.GaussianBlur(fill(sm,mm),(0,0),4),(w.shape[1],w.shape[0]),interpolation=cv2.INTER_CUBIC)
d_=cv2.distanceTransform(cv2.copyMakeBorder(big,0,0,0,60,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[:,:-60]; al=np.clip(d_/45,0,1); al=(al*al*(3-2*al))[...,None]; al=np.where((cv2.dilate(dirty,np.ones((3,3)))>0)[...,None],np.maximum(al,1),al); al=np.maximum(al,cv2.GaussianBlur(al.astype(np.float32),(0,0),6).reshape(al.shape))
print("fit error on clean wall",np.abs(f-w)[ok&(big>0)].mean(), "max", np.abs(f-w)[ok&(big>0)].max())
clean=w*(1-al)+f*al
ratio=np.clip(cv2.GaussianBlur(w,(0,0),.8).mean(-1)/np.maximum(clean.mean(-1),1),0,1)
S=lambda v,a_,b_:np.clip((v-a_)/(b_-a_),0,1)
def region(sel,fallback=1.): return 1-(1-ratio)*sel
hole=(abs(x_m-.62)<.045)&(abs(y_m-1.235)<.045)
gsel=S(x_m,.40,.45)*(1-S(x_m,.80,.83))*S(y_m,.30,.34)*(1-S(y_m,1.33,1.38)); gsel=gsel*(1-(1-S(x_m,.555,.575))*S(y_m,1.10,1.18)); g=region(gsel); g[hole]=1; g=np.where(cv2.dilate(hole.astype(np.uint8),np.ones((5,5)))>0,1,g)
psel=np.maximum(S(x_m,.80,.83)*(1-S(x_m,1.05,1.10)),(1-S(y_m,.30,.34))*S(x_m,.36,.42)*(1-S(x_m,1.05,1.10)))*(1-S(y_m,1.0,1.2)); p=region(psel)
csel=S(x_m,-.67,-.62)*(1-S(x_m,.62,.67))*S(y_m,1.29,1.33)*(1-S(y_m,1.92,1.96)); c=region(csel); c=np.maximum(c,.70)
# skirting: two faces along the wall; shadows removed by joining the clean parts on either side
K0,K1=372,430; k=a[K0:K1,0:1625].copy(); kc=k.copy()
for rows,sp_ in ((range(0,20),((545,672),(872,1012))),(range(17,K1-K0),((540,760),(885,1085)))):
    for r in rows:
        for u,v in sp_:
            if r+K0>=424 and u>880: continue
            A=k[r,u-9:u-1].mean(0); B=k[r,v+1:v+9].mean(0); t=np.linspace(0,1,v-u)[:,None]; kc[r,u:v]=A*(1-t)+B*t
kr=np.clip(k.mean(-1)/np.maximum(kc.mean(-1),1),0,1)
def crop(im,x0,x1,y0,y1): c1,r1=XY(x0,y0); c0,r0=XY(x1,y1); r0,r1,c0,c1=[int(round(z)) for z in (r0,r1,c0,c1)]; r0=max(r0,R0);c0=max(c0,C0);c1=min(c1,C1); return im[r0-R0:r1-R0,c0-C0:c1-C0],(c0,r0)
D={"guitar":crop(g,.36,.88,.28,1.42),"plant":crop(p,.32,1.14,-.1,1.24),"canvas":crop(c,-.70,.70,1.26,1.98)}
D["skirtFront"]=(kr[21:52,975:1080],(975,K0+21)); D["skirtTop"]=(kr[3:20,545:672],(545,K0+3))
for n in ("skirtFront","skirtTop"):
    s,_=D[n]; e=np.minimum(np.arange(s.shape[1]),np.arange(s.shape[1])[::-1]); s[:]=1-(1-s)*np.clip(e/8,0,1)
AW,AH=1625,1700; atlas=np.full((AH,AW,3),255,np.float32); atlas[0:K1-K0,:]=kc; atlas[60:60+clean.shape[0],0:clean.shape[1]]=clean
T={"skirt":[0,0,1625,K1-K0,0,K0],"wall":[0,60,clean.shape[1],clean.shape[0],C0,R0]}; x,y=C1-C0+12,70
for n,(im,(dc,dr)) in D.items():
    h_,w_=im.shape; 
    if y+h_>AH: y=70; x+=330
    atlas[y:y+h_,x:x+w_]=(im*255)[...,None]; T[n]=[x,y,w_,h_,dc,dr]; print(n,T[n],"min",im.min()); y+=h_+14
used=max(v[0]+v[2] for v in T.values()); assert used<=AW
O="/home/claude/guitar-learning-lab/features/lesson-player/room/wallfix.webp"; cv2.imwrite(O,np.clip(atlas+.5,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,94]); import os,json; print(os.path.getsize(O)); print(json.dumps(T))
v=np.vstack([cv2.rotate(clean,cv2.ROTATE_90_COUNTERCLOCKWISE)[::-1,::-1][::1,::1]]); cv2.imwrite("/tmp/clean.png",cv2.resize(cv2.rotate(clean.astype(np.uint8),cv2.ROTATE_90_COUNTERCLOCKWISE)[:, ::-1],None,fx=1.4,fy=1.4)); cv2.imwrite("/tmp/atlas.png",atlas.astype(np.uint8)); cv2.imwrite("/tmp/kc.png",cv2.resize(kc.astype(np.uint8),None,fx=1,fy=4))
