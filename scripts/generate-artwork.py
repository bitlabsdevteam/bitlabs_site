"""Generates the ink-dyed artwork in public/images/ink.

Original, procedural work: no stock, no AI image model, no external assets.
Run from the repository root:  python3 scripts/generate-artwork.py
Requires numpy, scipy and pillow (not part of the site's dependencies).
"""
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter as gf, gaussian_filter1d as g1

OUT = Path("public/images/ink")
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)
# How strongly the ink absorbs red, green and blue light per unit of depth.
AB = np.array([1.80, 1.74, 1.66])
def dye(d): return np.exp(-d[...,None]*AB)*np.array([.965,.975,.97])
def noise(h,w,s):
    n=gf(rng.standard_normal((h,w)),s,mode='wrap'); return n/n.std()
def save(a,n,q=82): Image.fromarray(np.round(np.clip(a,0,1)*255).astype('uint8')).save(OUT/n,quality=q,method=6)
def hero(W=1800,H=1700,span=1700):
    rgb=np.zeros((H,W,3)); alpha=np.zeros((H,W)); yy,xx=np.mgrid[0:H,0:W].astype(float)
    N=5; pw=292; gap=(span-N*pw)/N
    for k in range(N):
        x0=gap*.5+k*(pw+gap); L=[1010,1180,1330,1450,1560][k]
        sway=6*np.sin(yy/420+k*1.7)*(yy/H)
        u=(xx-x0-sway)/pw; t=np.clip(yy/L,0,1)
        ph=k*2.1
        amp=.35+.65*t
        z=amp*(np.sin(2*np.pi*(2.1*u+.10*np.sin(yy/500+ph))+ph)+.55*np.sin(2*np.pi*(4.3*u-.08*t)+1.3*ph)+.22*np.sin(2*np.pi*7.7*u+ph*3+t))
        nx=np.gradient(z,axis=1)*pw/6
        light=1/np.sqrt(1+nx**2*.32)*(1+.28*nx/np.sqrt(1+nx**2))
        light=.93+.34*(light-.80)
        # each panel has been dipped k+1 times; every dip stops at its own waterline
        d=np.full((H,W),.035); 
        for j in range(k+1):
            line=L*(.80-.70*(j+1)/(N)) if k>0 else L*.62
            line=L*(.70-.145*j)
            wob=g1(rng.standard_normal(W),26)*60+g1(rng.standard_normal(W),5)*9+z.mean(0)*9
            d+=.30*(1/(1+np.exp(-(yy-line-wob[None,:])/(11+5*j))))*(1+.10*t)
            d+=.05*np.exp(-((yy-line-wob[None,:]-10)/9)**2)
        d*=1+.045*noise(H,W,16)+.03*noise(H,W,3)
        weave=.018*np.sin(xx*2.1)+.018*np.sin(yy*2.1)+.02*rng.standard_normal((H,W))
        c=dye(np.clip(d,0,3))*light[...,None]*(1+weave[...,None])
        hem=L+7*np.sin(2*np.pi*2.1*u+ph)
        m=np.clip(u*pw+.5,0,1)*np.clip((1-u)*pw+.5,0,1)*np.clip(hem-yy+.5,0,1)
        sh=np.zeros_like(m); sh[22:,34:]=m[:-22,:-34]; sh=gf(sh,30)*.20
        # composite over what is already there, keeping real transparency
        alpha=sh+alpha*(1-sh); rgb=rgb*(1-sh[...,None])
        rgb=c*m[...,None]+rgb*(1-m[...,None]); alpha=m+alpha*(1-m)
    out=np.dstack([rgb/np.maximum(alpha,1e-4)[...,None],alpha])
    save(out,'cloth.webp',86)
def plate(name,draw,depth,W=720,H=960):
    S=2; im=Image.new('L',(W*S,H*S),0); draw(ImageDraw.Draw(im),W*S,H*S); m=np.asarray(im.resize((W,H),Image.LANCZOS))/255.
    m=gf(m,1.1)+.09*noise(H,W,2.2)*gf(m,5); m=1/(1+np.exp(-(m-.5)*11))
    d=depth*(1+.07*noise(H,W,45)+.045*noise(H,W,7)+.03*noise(H,W,1.2)); d=d*(1-.93*m)+.02
    yy,xx=np.mgrid[0:H,0:W]; w=.02*np.sin(xx*2.1)+.02*np.sin(yy*2.1)+.018*rng.standard_normal((H,W))
    save(dye(np.clip(d,0,3))*(1+w[...,None]),name)
def agent(d,W,H): # a plan that branches, and one path kept
    x=W//2; r=20
    lv=[1,2,4,8]; pts=[[(W*(i+.5)/n, H*(.14+.235*l)) for i in range(n)] for l,n in enumerate(lv)]
    for l in range(3):
        for i,p in enumerate(pts[l]):
            for c in (2*i,2*i+1):
                q=pts[l+1][c]; keep=(l,i,c) in {(0,0,1),(1,1,2),(2,2,5)}
                my=(p[1]+q[1])/2; d.line([p,(p[0],my),(q[0],my),q],fill=255,width=30 if keep else 7,joint='curve')
    for l,row in enumerate(pts):
        for i,p in enumerate(row):
            k=(l,i) in {(0,0),(1,1),(2,2),(3,5)}; R=46 if k else 22
            d.ellipse([p[0]-R,p[1]-R,p[0]+R,p[1]+R],fill=255)
def flow(d,W,H): # recurring lanes with one gate
    n=9; g=W/n
    for i in range(n):
        x=g*(i+.5)
        for j in range(16):
            y=H*(j+.5)/16
            if j==8: continue
            d.rectangle([x-g*.30,y-H*.021,x+g*.30,y+H*.021],fill=255)
    y=H*8.5/16; d.rectangle([0,y-8,W*.40,y+8],fill=255); d.rectangle([W*.60,y-8,W,y+8],fill=255); d.ellipse([W/2-66,y-66,W/2+66,y+66],outline=255,width=22)
def voice(d,W,H):
    n=26
    for i in range(n):
        y=H*(i+.5)/n; t=i/n; a=abs(np.sin(t*9.2)*np.exp(-((t-.42)/.27)**2)+.35*np.sin(t*31)*np.exp(-((t-.6)/.2)**2))
        w=W*(.03+.42*a); d.rounded_rectangle([W/2-w,y-H*.0105,W/2+w,y+H*.0105],radius=int(H*.0105),fill=255)
def tune(d,W,H): # contour lines settling into a minimum
    cx,cy=W*.60,H*.60
    for k in range(1,17):
        R=k*62; P=[]
        for a in np.linspace(0,2*np.pi,240):
            r=R*(1+.17*np.sin(2*a+.6)+.07*np.sin(3*a+k*.12)); P.append((cx-k*9+r*np.cos(a),cy-k*13+r*1.12*np.sin(a)))
        d.line(P+[P[0]],fill=255,width=11 if k%4 else 24,joint='curve')
    d.ellipse([cx-24,cy-24,cx+24,cy+24],fill=255)
def gpu(d,W,H):
    n=6; m=8; g=W/n; h=H/m
    for i in range(n):
        for j in range(m):
            x,y=i*g,j*h; p=16; d.rectangle([x+p,y+p,x+g-p,y+h-p],outline=255,width=9)
            f=((i*5+j*3)%7)/7
            for q in range(4):
                if q/4<=f: yy=y+h-p-30-q*(h-2*p-40)/4; d.rectangle([x+p+26,yy-20,x+g-p-26,yy],fill=255)
def fit(d,W,H): # one new piece keyed into an existing structure
    n,m=10,6; g=W/n; h=H/m; p=15
    def cell(i,j,w=1,k=1,fill=False):
        box=[i*g+p,j*h+p,(i+w)*g-p,(j+k)*h-p]
        d.rectangle(box,fill=255) if fill else d.rectangle(box,outline=255,width=10)
    for i,j,w,k in [(0,0,3,2),(3,0,2,1),(5,0,2,2),(7,0,3,1),(3,1,2,2),(7,1,1,2),(8,1,2,2),(0,2,1,2),(1,2,2,1),
                    (1,3,3,2),(7,3,3,1),(0,4,1,2),(7,4,1,2),(8,4,2,1),(1,5,2,1),(3,5,2,1),(5,5,2,1),(8,5,2,1)]: cell(i,j,w,k)
    cell(5,2,2,1,True); cell(4,3,3,2,True)
    d.rectangle([5*g+p,3*h-p-2,7*g-p,3*h+p+2],fill=255)
def world(d,W,H): # a moving field with one part hidden, continued as a prediction
    x0,y0,x1,y1=W*.53,H*.24,W*.86,H*.76; p=16
    def y(k,x): return k*H/15+34*math.sin(x/W*5.2+k*.33)*math.sin(k*.21+.5)+16*math.sin(x/W*11-k*.5)
    for k in range(-1,17):
        for x in range(-10,W+10,4):
            a,b=y(k,x),y(k,x+4)
            if x0-p<x<x1+p and y0-p<a<y1+p: continue
            d.line([x,a,x+5,b],fill=255,width=8)
        for x in range(int(x0)+34,int(x1)-20,40):
            a=y(k,x)
            if y0+20<a<y1-20: d.ellipse([x-8,a-8,x+8,a+8],fill=255)
    d.rectangle([x0,y0,x1,y1],outline=255,width=6)
hero()
for name, draw, depth in [
    ("autonomous-agents", agent, .42),
    ("workflow-agents", flow, .62),
    ("voice-agents", voice, .84),
    ("llm-fine-tuning", tune, 1.08),
    ("gpu-inference", gpu, 1.36),
]:
    plate(name + ".webp", draw, depth)
# Last, so the shared random sequence of the pieces above does not shift.
plate("enterprise-ai.webp", fit, .74, 1200, 780)
plate("world-models.webp", world, 1.0, 1200, 780)
