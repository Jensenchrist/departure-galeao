const fs=require('fs'),vm=require('vm');vm.runInThisContext(fs.readFileSync('/home/claude/jogo/dados.js','utf8'));vm.runInThisContext(fs.readFileSync('/home/claude/jogo/regras.js','utf8'));
for(const dif of ['normal','dificil']){novo(dif);let log=[];
const best=(o)=>{let L=[];for(const d in AP){if(d===o||nivel(o)<nivRota(o,d))continue;for(const a of cias(o,d)){if(repetida(o,d,a)>=1)continue;for(const m of AL[a][2]){const q=opcao(o,d,a,m);if(q.ok&&q.preco<=G.money*.9)L.push([q.lucro*GRP[q.g].cap/ (q.preco+60000),d,a,m,q])}}}return L.sort((x,y)=>y[0]-x[0])[0]};
let goal=null;
for(let day=0;day<400&&!G.over;day++){for(let i=0;i<1440/5;i++){passo(5);for(const r of G.rt)if(r.st==='gate'&&!G.air[r.o].mgr){for(let j=0;j<3;j++)servir(r,j);if(pronto(r))liberar(r)}
 for(const e of EV)if(['nivel','comprou','fim'].includes(e.t))log.push([day,e.t,e.k,e.n]);EV=[]}
 for(const k of donos()){while(livres(k).length){const b=best(k);if(!b)break;if(abrir(k,b[1],b[2],b[3])!==null)break}
  if(G.air[k].g<portMax(k)&&!livres(k).length)comprarPortao(k);if(k!=='GIG'&&G.air[k].g>3)G.air[k].mgr=true}
 for(const r of [...G.rt])if(!G.air[r.d]&&requis(r.d).ok&&G.money>requis(r.d).P.pr*1.3)comprar(r.d);
 if([1,3,5,10,20,40,80,150,250,399].includes(day))console.log(dif,'dia',day,'R$',(G.money/1e6).toFixed(2),'aer',donos().join(','),'rotas',G.rt.length,'GIG',G.air.GIG.g,'st',nivel('GIG'),'lucro',(G.hist.at(-1)/1e3|0)+'k')}
console.log(log.slice(0,14).join(' | '))}
for(const [o,d] of [['GIG','SIN'],['GIG','BOG'],['GIG','LIS'],['GIG','SSA']])console.log(o,d,cias(o,d).length,[...new Set(cias(o,d).flatMap(a=>AL[a][2].map(m=>opcao(o,d,a,m)).filter(q=>q.via||q.ok).map(q=>a+m+(q.via||''))))].slice(0,6).join());
