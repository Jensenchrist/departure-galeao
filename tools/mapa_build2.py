# Mapa em pé do Jeferson (13/12/2026): DIA.png e NOITE.png 4680x10113 (6 px por unidade, W 780 x H 1685.5).
# uso (na raiz do repositório): python3 tools/mapa_build2.py DIA.png NOITE.png
# Gera map*.jpg (1170x2528, zoom 1), maph_*.jpg (girado, para o celular deitado) e hr/{d,t,n}/tx_ty.jpg (512 px = 85,33 unidades)
from PIL import Image
import numpy as np, os, sys
Image.MAX_IMAGE_PIXELS=None
D=Image.open(sys.argv[1]).convert('RGB'); N=Image.open(sys.argv[2]).convert('RGB')
def fit(src,dst):   # transformação de cor 3x4 do mapa velho (dia → tarde / fechado)
  a=np.asarray(src,float).reshape(-1,3); b=np.asarray(dst,float).reshape(-1,3)
  idx=np.random.default_rng(0).choice(len(a),200000,replace=False); A=np.c_[a[idx],np.ones(len(idx))]
  return np.linalg.lstsq(A,b[idx],rcond=None)[0]
def app(im,M):
  out=Image.new('RGB',im.size)
  for y0 in range(0,im.size[1],512):   # em faixas, para não estourar a memória
    s=im.crop((0,y0,im.size[0],min(im.size[1],y0+512)));a=np.asarray(s,np.float32);r=a@M[:3].astype(np.float32)+M[3].astype(np.float32)
    out.paste(Image.fromarray(np.clip(r,0,255).astype('uint8')),(0,y0))
  return out
od=Image.open('map.jpg').convert('RGB')
Mt=fit(od,Image.open('map_tarde.jpg').convert('RGB')); Mf=fit(od,Image.open('map_fechado.jpg').convert('RGB'))
BW,BH=1170,2528
bd=D.resize((BW,BH),Image.LANCZOS); bn=N.resize((BW,BH),Image.LANCZOS)
for nm,im in [('dia',bd),('noite',bn),('tarde',app(bd,Mt)),('fechado',app(bd,Mf))]:
  pn='map.jpg' if nm=='dia' else 'map_%s.jpg'%nm
  im.save(pn,quality=86); im.rotate(90,expand=True).save('maph_%s.jpg'%nm,quality=86)
T=app(D,Mt)
for v,c in [('d',D),('n',N),('t',T)]:
  os.makedirs('hr/'+v,exist_ok=True); os.system('rm -f hr/%s/*.jpg'%v)
  for ty in range((c.size[1]+511)//512):
    for tx in range((c.size[0]+511)//512):
      c.crop((tx*512,ty*512,min(c.size[0],tx*512+512),min(c.size[1],ty*512+512))).save('hr/%s/%d_%d.jpg'%(v,tx,ty),quality=80)
print('ok',D.size)
