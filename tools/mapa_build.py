from PIL import Image, ImageFilter
import numpy as np, os
import sys
# uso (na raiz do repositório): python3 tools/mapa_build.py <pasta_com_os_mapas_antigos/> <mapa_dia.jpg> <mapa_noite.jpg>
# a pasta antiga precisa ter map.jpg, map_noite.jpg, map_tarde.jpg, map_fechado.jpg e hr/{d,n,t}/
O=sys.argv[1]; D='./'
W,H=703,1765; OH=1267
nd=Image.open(sys.argv[2]).convert('RGB')
nn=Image.open(sys.argv[3]).convert('RGB')
Pd=nd.rotate(270,expand=True); Pn=nn.rotate(270,expand=True)   # portrait 1026x2576
s=Pd.size[0]/W

# limpa os brilhos verdes/vermelhos das lâmpadas que vieram "assados" no mapa de noite
LAMPS=[(267.6,111.3),(185,197.4),(184.6,311.1),(184.5,418),(225.2,519),(224.9,622.1),(184.9,744.9),(185,844.1),(185.1,946.5),(267.4,1079),
 (478.8,909.2),(478.8,803.6),(478.8,676.5),(478.8,578.9),(478.6,467.2),(478.8,363.4),(184.3,1301),(216.5,1564),(365.9,1564),(495.4,1564)]
_od=Image.open(O+'map.jpg').convert('RGB'); _on=Image.open(O+'map_noite.jpg').convert('RGB')
def _fit(a,b):
  a=np.asarray(a,float).reshape(-1,3); b=np.asarray(b,float).reshape(-1,3)
  idx=np.random.default_rng(1).choice(len(a),200000,replace=False); A=np.c_[a[idx],np.ones(len(idx))]
  return np.linalg.lstsq(A,b[idx],rcond=None)[0]
Mdn=_fit(_od,_on)
so=_on.size[0]/W
onS=_on.resize((round(W*s),round(OH*s)),Image.LANCZOS)
dN=np.clip(np.asarray(Pd,float)@Mdn[:3]+Mdn[3],0,255)
PnA=np.asarray(Pn,float).copy(); onA=np.asarray(onS,float)
yy,xx=np.mgrid[0:PnA.shape[0],0:PnA.shape[1]]
for (lx,ly) in LAMPS:
  cx,cy=lx*s,ly*s; r=np.hypot(xx-cx,yy-cy)/s
  w=np.clip((13-r)/4,0,1)[...,None]
  if ly>=OH-5:
    sh=int(round(30*s)); cp=PnA.copy(); cp[sh:]=PnA[:-sh]   # textura limpa 30 unidades acima
    ring=(r>12)&(r<17); k=(PnA[ring].mean(0)+1)/(cp[ring].mean(0)+1)
    w2=np.clip((12-r)/3,0,1)[...,None]; PnA=PnA*(1-w2)+cp*k*w2
    w=np.clip((4.5-r)/1.5,0,1)[...,None]
  src=np.zeros_like(PnA); src[:]=dN
  if ly<OH-5: src[:onA.shape[0]]=onA
  ring=(r>5)&(r<8) if ly>=OH-5 else (r>14)&(r<20)
  k=(PnA[ring].mean(0)+1)/(src[ring].mean(0)+1)
  src=src*k
  PnA=PnA*(1-w)+src*w
Pn=Image.fromarray(np.clip(PnA,0,255).astype('uint8'))
def fit(src,dst):  # 3x4 linear color transform src->dst
  a=np.asarray(src,float).reshape(-1,3); b=np.asarray(dst,float).reshape(-1,3)
  idx=np.random.default_rng(0).choice(len(a),200000,replace=False)
  A=np.c_[a[idx],np.ones(len(idx))]; M,_,_,_=np.linalg.lstsq(A,b[idx],rcond=None); return M
def app(im,M):
  a=np.asarray(im,float); r=a@M[:3]+M[3]; return Image.fromarray(np.clip(r,0,255).astype('uint8'))
od=Image.open(O+'map.jpg').convert('RGB')
Mt=fit(od,Image.open(O+'map_tarde.jpg').convert('RGB'))
Mf=fit(od,Image.open(O+'map_fechado.jpg').convert('RGB'))
Pt=app(Pd,Mt); Pf=app(Pd,Mf)
for nm,im in [('dia',Pd),('noite',Pn),('tarde',Pt),('fechado',Pf)]:
  pn={'dia':'map.jpg'}.get(nm,'map_%s.jpg'%nm)
  im.save(D+pn,quality=88); im.rotate(90,expand=True).save(D+'maph_%s.jpg'%nm,quality=88)
# HR tiles 4px/unit
K=4; CW,CH=W*K,H*K
def oldcanvas(v):
  c=Image.new('RGB',(CW,OH*K))
  for f in os.listdir(O+'hr/'+v):
    tx,ty=map(int,f[:-4].split('_')); c.paste(Image.open(O+'hr/%s/%s'%(v,f)),(tx*512,ty*512))
  return c
MIX=False   # True = usa o mapa velho nítido onde nada mudou (cuidado: no escuro da noite ele deixa passar coisa velha)
def merge(v,newP,oldP):
  up=newP.resize((CW,CH),Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2.2,percent=70,threshold=2))
  if not MIX: return up
  # change mask in portrait low-res space, old region only
  o=oldP.convert('RGB').resize((W*2,OH*2),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.5))
  n=newP.resize((W*2,round(H*2)),Image.LANCZOS).crop((0,0,W*2,OH*2)).filter(ImageFilter.GaussianBlur(1.5))
  d=np.abs(np.asarray(o,float)-np.asarray(n,float)).max(2)>45
  m=Image.fromarray((d*255).astype('uint8')).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(3)).resize((CW,OH*K),Image.BILINEAR)
  oc=oldcanvas(v); base=up.crop((0,0,CW,OH*K))
  comp=Image.composite(base,oc,m); up.paste(comp,(0,0)); 
  Image.fromarray(np.asarray(m)).save('/tmp/mask_%s.png'%v)
  return up
cd=merge('d',Pd,od); cn=merge('n',Pn,Image.open(O+'map_noite.jpg'))
ct=app(cd,Mt)
for v,c in [('d',cd),('n',cn),('t',ct)]:
  os.system('rm -f %shr/%s/*.jpg'%(D,v))
  for ty in range(0,(CH+511)//512):
    for tx in range(0,(CW+511)//512):
      c.crop((tx*512,ty*512,min(CW,tx*512+512),min(CH,ty*512+512))).save(D+'hr/%s/%d_%d.jpg'%(v,tx,ty),quality=82)
print('ok',Pd.size)
