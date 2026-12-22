from playwright.sync_api import sync_playwright
import numpy as np,cv2,os,gc
W,H=8192,4560
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--disable-gpu"]);g=b.new_page(viewport={"width":1024,"height":1140},device_scale_factor=4)
    for n in("land","ink"):
        g.goto(f"file://{os.getcwd()}/w_{n}.html");ps=[]
        for x in(0,1024):
            g.evaluate(f"document.body.style.marginLeft='-{x}px'");g.screenshot(path=f"_p{x}.png");ps.append(cv2.imread(f"_p{x}.png",0))
        cv2.imwrite(f"w_{n}.png",np.hstack(ps));print(n,np.hstack(ps).shape)
r=np.random.default_rng(4)
l=cv2.imread("w_land.png",0);i=cv2.imread("w_ink.png",0)
def big(sc):return r.normal(0,1,(H//sc+3,W//sc+3)).astype(np.float32)
n4,n60,n260=big(4),big(60),big(300)
hs=cv2.GaussianBlur(cv2.resize(l,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),4)
ed=cv2.GaussianBlur(l,(0,0),6)
star=np.zeros((H,W),np.uint8)
for _ in range(9000):star[r.integers(1,H-1),r.integers(1,W-1)]=int(r.uniform(25,120)*(1 if r.random()<.95 else 1.9))
star=np.maximum(star,cv2.dilate(star//2,np.ones((2,2),np.uint8)))
gold=np.array([96,152,202],np.float32);out=np.zeros((H,W,3),np.uint8)
def crop(n,sc,y0,y1):
    yy=(np.arange(y0,y1)/sc).astype(np.float32);xx=(np.arange(W)/sc).astype(np.float32)
    return cv2.remap(n,*np.meshgrid(xx,yy),cv2.INTER_CUBIC)
for y in range(0,H,570):
    y1=y+570;L=l[y:y1].astype(np.float32)/255;t=1.0+.045*r.normal(0,1,(570,W)).astype(np.float32)+.03*crop(n4,4,y,y1)+.035*crop(n60,60,y,y1)+.05*crop(n260,300,y,y1)
    e=np.clip((ed[y:y1].astype(np.float32)/255-.5)*2,0,1);G=gold*(t*(.62+.38*e))[...,None]
    h=crop(hs.astype(np.float32),4,y,y1)/255*(1-L);S=np.array([17,15,14],np.float32)+h[...,None]*np.array([26,44,58],np.float32)+(star[y:y1].astype(np.float32))[...,None]*np.array([.8,.92,1],np.float32)
    o=S*(1-L[...,None])+G*L[...,None];k=(i[y:y1].astype(np.float32)/255*L)[...,None]*.88
    out[y:y1]=np.clip(o*(1-k)+np.array([18,24,30],np.float32)*k,0,255)
D="/home/claude/jogo/t/"
cv2.imwrite(D+"m0.jpg",cv2.resize(out,(2048,1140),interpolation=cv2.INTER_AREA),[1,82])
for ty in range(5):
    for tx in range(8):cv2.imwrite(D+f"{tx}_{ty}.jpg",out[ty*1024:(ty+1)*1024,tx*1024:(tx+1)*1024],[1,74])
