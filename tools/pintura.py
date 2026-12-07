# Pintura de companhia: tira o fundo branco, recorta e encaixa (centrado, sem distorcer) no tamanho do sprite base.
# uso (na raiz): python3 tools/pintura.py <imagem> <sprite_base> <CIA>   ex.: python3 tools/pintura.py dc10.png k_d10 SK
# depois: pôr o sprite base em LIV[CIA] no index.html
import sys
from PIL import Image
import numpy as np
from scipy import ndimage
src,base,al=sys.argv[1:4]
im=Image.open(src).convert('RGBA');a=np.asarray(im).astype(float);rgb=a[...,:3];mn=rgb.min(2);mx=rgb.max(2)
bgc=((mn>236)&(mx-mn<12))|(a[...,3]<10)
lab,_=ndimage.label(bgc);edge=set(lab[0,:])|set(lab[-1,:])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
bg=np.isin(lab,list(edge));alpha=np.where(bg,0,a[...,3])
# borda macia de 1 px
soft=ndimage.uniform_filter((~bg).astype(float),3);alpha=np.where(bg,0,np.minimum(alpha,np.maximum(soft*255,170)))
o=Image.fromarray(np.dstack([rgb,alpha]).astype('uint8'),'RGBA');o=o.crop(o.getbbox())
W,H=Image.open(base+'.png').size;s=min(W/o.size[0],H/o.size[1]);o=o.resize((max(1,round(o.size[0]*s)),max(1,round(o.size[1]*s))),Image.LANCZOS)
c=Image.new('RGBA',(W,H),(0,0,0,0));c.paste(o,((W-o.size[0])//2,(H-o.size[1])//2),o)
c.quantize(colors=255,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(f'{base}_{al}.png',optimize=True)
print(f'{base}_{al}.png',(W,H),'desenho',o.size)
