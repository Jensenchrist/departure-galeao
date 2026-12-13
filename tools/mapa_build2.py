# Monta o mapa Pista/Final a partir dos originais grandes do Jeferson (paisagem, ~8799x4724).
# uso (na raiz): python3 tools/mapa_build2.py Dia.jpg Noite.jpg [OFFY]
# OFFY = quantos px (na largura 2576) sobram em cima do quadro antigo (203 no mapa de 12/12/2026).
# Mantém o quadro de coordenadas antigo (W 703 x H 1765): o mapa é recortado nesse quadro.
from PIL import Image, ImageFilter
import numpy as np, os, sys, cv2
Image.MAX_IMAGE_PIXELS=None
fd,fn=sys.argv[1],sys.argv[2]; OFFY=int(sys.argv[3]) if len(sys.argv)>3 else 203
W,H=703,1765; PX=2   # px por unidade nos mapas base
GATE_LAMPS=[(2166,264),(529,326),(681,326),(844,326),(986,326),(1172,326),(1326,326),(2166,435),(132,667),(2166,811),(1811,824),(452,827),(1231,828),(1368,828),(286,829),(1574,832),(757,825),(608,828),(915,827),(1086,828)]  # lâmpadas do jogo "assadas" no mapa de noite (coord. 2576)
# transformações de cor do dia -> tarde / fechado, tiradas do par antigo (git HEAD)
def fit(a,b):
  a=np.asarray(a,float).reshape(-1,3); b=np.asarray(b,float).reshape(-1,3)
  idx=np.random.default_rng(0).choice(len(a),200000,replace=False); A=np.c_[a[idx],np.ones(len(idx))]
  return np.linalg.lstsq(A,b[idx],rcond=None)[0]
def app(arr,M): return np.clip(arr.astype(np.float32)@M[:3].astype(np.float32)+M[3].astype(np.float32),0,255).astype('uint8')
import subprocess,io
def old(n): return Image.open(io.BytesIO(subprocess.check_output(['git','show','HEAD:'+n]))).convert('RGB')
od=old('map.jpg'); Mt=fit(od,old('map_tarde.jpg')); Mf=fit(od,old('map_fechado.jpg'))
def load(f):
  im=Image.open(f).convert('RGB'); k=im.size[0]/2576; y0=round(OFFY*k)
  return im.crop((0,y0,im.size[0],y0+round(1026*k))),k
day,k=load(fd); nig,_=load(fn); print('quadro',day.size,'k',k)
# dia->noite (cor) pelo par novo, em baixa resolução
sd=np.asarray(day.resize((2576,1026)),float); sn=np.asarray(nig.resize((2576,1026)),float)
Mdn=fit(sd,sn)
# remove as lâmpadas do jogo do mapa de noite
nA=np.asarray(nig).copy(); dA=np.asarray(day)
R0=int(15*k); RR=(int(18*k),int(26*k))
for (cx,cy) in GATE_LAMPS:
  cx,cy=int(cx*k),int(cy*k); x0,x1,y0,y1=cx-RR[1],cx+RR[1],cy-RR[1],cy+RR[1]
  P=nA[y0:y1,x0:x1].astype(np.float32); S=app(dA[y0:y1,x0:x1],Mdn).astype(np.float32)
  yy,xx=np.mgrid[y0:y1,x0:x1]; r=np.hypot(xx-cx,yy-cy)
  ring=(r>RR[0])&(r<RR[1]); kk=(P[ring].mean(0)+1)/(S[ring].mean(0)+1)
  w=np.clip((R0-r)/(R0*.35),0,1)[...,None]
  nA[y0:y1,x0:x1]=np.clip(P*(1-w)+S*kk*w,0,255).astype('uint8')
nig=Image.fromarray(nA); del nA,dA
Pd=day.rotate(270,expand=True); Pn=nig.rotate(270,expand=True); del day,nig
print('retrato',Pd.size)
# mapas base (retrato + paisagem)
BW,BH=W*PX,H*PX
bd=Pd.resize((BW,BH),Image.LANCZOS); bn=Pn.resize((BW,BH),Image.LANCZOS)
bt=Image.fromarray(app(np.asarray(bd),Mt)); bf=Image.fromarray(app(np.asarray(bd),Mf))
for nm,im in [('dia',bd),('noite',bn),('tarde',bt),('fechado',bf)]:
  pn='map.jpg' if nm=='dia' else 'map_%s.jpg'%nm
  im.save(pn,quality=90); im.rotate(90,expand=True).save('maph_%s.jpg'%nm,quality=90)
# tiles HR (4 px/unit, 512 px)
K=4; CW,CH=W*K,H*K
for v,P in [('d',Pd),('n',Pn)]:
  c=P.resize((CW,CH),Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.2,percent=40,threshold=2))
  vs=[(v,None)]+([('t',Mt)] if v=='d' else [])
  for vv,M in vs:
    os.makedirs('hr/'+vv,exist_ok=True); os.system('rm -f hr/%s/*.jpg'%vv)
    for ty in range((CH+511)//512):
      for tx in range((CW+511)//512):
        t=c.crop((tx*512,ty*512,min(CW,tx*512+512),min(CH,ty*512+512)))
        if M is not None: t=Image.fromarray(app(np.asarray(t),M))
        t.save('hr/%s/%d_%d.jpg'%(vv,tx,ty),quality=84)
  del c
print('ok')
