# Teste do piloto automático: sobreposição de aviões no pátio, regra dos terminais e pushback travado.
# uso (na raiz): python3 tools/mkdbg.py && python3 tools/teste_sobreposicao.py <hora_inicio> <passos>
#   ex.: 7 900  (cada passo ≈ 0,25 s reais a 60×; 900 passos ≈ 4 h de jogo)
# saída: lista de sobreposições, BAD (voo no terminal errado) e [sobreposições, amostras, maior espera de pushback, hora final, …]
from playwright.sync_api import sync_playwright
import sys,os
H=sys.argv[1] if len(sys.argv)>1 else '7'; N=int(sys.argv[2]) if len(sys.argv)>2 else 600
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');errs=[]
  m=b.new_page(viewport={'width':1300,'height':760});m.on('pageerror',lambda e:errs.append(str(e)))
  J=lambda s:m.evaluate("s=>__e(s)",s)
  m.goto('file://'+os.path.abspath('dbg.html'));m.wait_for_timeout(500);m.click('#play');m.click('.df[data-d="facil"]');m.wait_for_timeout(1200)
  J("camp.deals=null;camp.seed=7;camp.auto=true;document.body.classList.add('auto');reset(Math.floor(now/1440)*1440+"+H+"*60);window.__bad=[];dirty=true;window.__ov=0;window.__n=0;window.__st=0;setSpeed(60)")
  for i in range(N):
    m.wait_for_timeout(250)
    J("""(()=>{for(const f of flights){if(f.state==="parked"&&f.stand){const st=STANDS[f.stand-1];if(!okT(st,f)&&!__bad.includes(f.i))__bad.push(f.i)}}const G=flights.filter(f=>f.path&&['arriving','departing','moving','toHg','fromHg','lineup'].includes(f.state)).map(f=>{const q=pose(f);return q&&Math.abs(q.x-629)>45?{f,q,L:spr(f)[f.cls-1][1]*PS(),s:f.state+(f.path&&now<f.path.pbEnd?"pb":"")}:null}).filter(Boolean);
      __n++;for(const f of flights)if(f.state==="departing"&&f.path&&now-f.path.segs[0].t>40)__st=Math.max(__st,now-f.path.segs[0].t);for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){if(Math.hypot(G[i].q.x-G[j].q.x,G[i].q.y-G[j].q.y)<(G[i].L+G[j].L)/2*.85)__ov++,(window.__ol=window.__ol||[]).push([G[i].s,G[j].s,G[i].f.arrNo,G[j].f.arrNo,Math.round(G[i].q.x),Math.round(G[i].q.y),Math.round(G[j].q.x),Math.round(G[j].q.y),fmt(now)].join(":"))}})()""")
  print('SOBREPOSIÇÕES',J("(window.__ol||[]).join(' ')"))
  print("BAD",J("__bad.map(i=>flights[i].arrNo+'@'+sn(flights[i].stand)+(isIntl(flights[i])?'I':'D')).join(' ')"))
  print(J("[__ov,__n,Math.round(__st),fmt(now),JSON.stringify(flights.reduce((a,f)=>(a[f.state]=(a[f.state]||0)+1,a),{}))]"),errs[:3]);b.close()
