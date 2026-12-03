# Gera lite.html a partir de index.html (versão leve). Rode de novo após mudar o index.
import re,sys
from PIL import Image
import os,re as _re
D=os.environ.get('DEP_DIR','./')
_src=open(D+'index.html').read()
VTAG=_re.search(r'\?v=(20\d{6}[a-z])',_src).group(1)   # versão dos mapas, lida do index
s=_src.replace('?v='+VTAG,'')
def R(a,b,n=1):
    global s
    assert s.count(a)>=1,(a[:60]); s=s.replace(a,b)
# imagens menores (60%) e sem "fim de tarde" separado
for src,dst in [('map.jpg','lite_map.jpg'),('map_noite.jpg','lite_map_noite.jpg'),('maph_dia.jpg','lite_maph.jpg'),('maph_noite.jpg','lite_maph_noite.jpg'),('map2_dia.jpg','lite_map2.jpg'),('map2_noite.jpg','lite_map2_noite.jpg'),('map3_dia.jpg','lite_map3.jpg'),('map3_noite.jpg','lite_map3_noite.jpg')]:
    im=Image.open(D+src).convert('RGB');im.resize((round(im.width*.6),round(im.height*.6)),Image.LANCZOS).save(D+dst,quality=72)
R("url(map.jpg)","url(lite_map.jpg)");R("url(maph_dia.jpg)","url(lite_maph.jpg)")
R("url(maph_tarde.jpg)","url(lite_maph.jpg)");R("url(maph_noite.jpg)","url(lite_maph_noite.jpg)")
R("url(map_tarde.jpg)","url(lite_map.jpg)");R("url(map_noite.jpg)","url(lite_map_noite.jpg)")
R("url(map2_dia.jpg)","url(lite_map2.jpg)");R("url(map3_dia.jpg)","url(lite_map3.jpg)");R("url(map3_tarde.jpg)","url(lite_map3.jpg)");R("url(map3_noite.jpg)","url(lite_map3_noite.jpg)");R("url(map2_tarde.jpg)","url(lite_map2.jpg)");R("url(map2_noite.jpg)","url(lite_map2_noite.jpg)")
R("<title>Departure · Galeão</title>","<title>Departure Lite · Galeão</title>")
R('<span class="apt">GIG · Galeão</span></h1>','<span class="apt">LITE · GIG · Galeão</span></h1>')
# sem sombras/filtros pesados nos aviões
R("{const k=Math.max(.7,Math.min(1.5,wpx/90));el.style.filter=`drop-shadow(${(-3.5-46*p.al)*k}px ${(4.5+58*p.al)*k}px ${(1.6+9*p.al)*k}px rgba(0,0,0,${.62-.3*p.al})) drop-shadow(0 1px 1.5px rgba(0,0,0,${.4*(1-p.al)})) ${MOODF}`}","el.style.filter=MOODF;")
# desenha aviões a ~30 fps
R("  drawPlanes();drawVeh();hrStep();edgeDot();\n","  if((liteF=(liteF+1)%2)===0){drawPlanes();drawVeh();edgeDot()}\n")
R("var PICK={};","var liteF=0;var PICK={};")
# mapa de voos sem retina
R("dpr=Math.min(2,window.devicePixelRatio||1)","dpr=1")
# sons: ambiente e chuva desligados por padrão (economiza memória)
R("var PICK={};SLOTS.forEach(x=>PICK[x.k]=x.o[0][0]);","var PICK={};SLOTS.forEach(x=>PICK[x.k]=x.o[0][0]);PICK.ambiente='off';PICK.chuva='off';")
# sem animações contínuas
R("</style>","""/* LITE */
.lt.w,.lt.reil{animation:none!important;opacity:.7}
.lt.e{animation:none!important}#glow{display:none}
#storm{animation:none!important;background:rgba(12,18,34,.45)!important}
.tg.emerg .tg-h,.sign.ok .plate,.sign.ready .plate,.tg-now{animation:none!important}
.sign.ready .plate{box-shadow:0 0 0 3px #5dff8f!important}
.pl img{filter:none!important}
.fl{background:#1d1d1d!important}
.lite-tag{position:fixed;left:8px;bottom:6px;z-index:5;font:700 10px sans-serif;color:#FDE934;background:#000;padding:2px 6px;border-radius:4px;opacity:.7;pointer-events:none}
</style>""")
R("<div class=\"app\">","<div class=\"lite-tag\">LITE</div>\n<div class=\"app\">")
s=re.sub(r"url\(((?:lite_)?map[^)?]*\.jpg)\)",r"url(\1?v="+VTAG+")",s)
open(D+'lite.html','w').write(s)
print('ok')
