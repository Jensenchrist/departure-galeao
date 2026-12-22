const fs=require('fs'),vm=require('vm');vm.runInThisContext(fs.readFileSync('/home/claude/jogo/dados.js','utf8'));vm.runInThisContext(fs.readFileSync(process.argv[2]||'/home/claude/jogo/regras.js','utf8'));
for(const dif of (process.argv[4]||'normal').split(',')){if(process.argv[3])eval(process.argv[3]);novo(dif);let log=[];
const best=(o)=>{let L=[],vi=Object.keys(AP).filter(d=>d!==o&&nivel(o)>=nivRota(o,d));vi=vi.sort((a,b)=>km(o,a)-km(o,b)).slice(0,60);for(const d of vi)for(const a of cias(o,d))for(const m of AL[a][2]){const q=opcao(o,d,a,m);if(!q.ok)continue;for(const x of horarios(o,d,a)){const p=precoVoo(q.preco,x.ds,o);if(p<=G.money*.9&&!tem(o,d,a,x.h))L.push([q.lucro*quantos(x.ds)/7/p*Math.pow(q.lucro,.3),d,a,m,x,q.g])}}
 L.sort((x,y)=>y[0]-x[0]);return L.slice(0,150).find(z=>juntos(o,z[4].h,z[4].ds,z[5])<=G.air[o].g)};
let goal=null;
for(let day=0;day<46&&!G.over;day++){for(let i=0;i<1440/5;i++){passo(5);for(const k of donos())while(typeof escolher!=='undefined'&&escolher(k))pousa(fila(k)[0]);for(const r of G.rt)if(r.st==='gate'&&!G.air[r.o].mgr){for(let j=0;j<3;j++)servir(r,j);if(pronto(r))liberar(r)}
 for(const e of EV)if(['nivel','comprou','fim'].includes(e.t))log.push([day,e.t,e.k,e.n]);EV=[]}
 for(const k of donos()){let c=0;while(c++<25){const b=best(k);if(!b){if(G.air[k].g<portMax(k))comprarPortao(k);break}if(abrir(k,b[1],b[2],b[3],b[4].h)!==null)break}
  if(k!=='GIG'&&G.air[k].g>3)G.air[k].mgr=true}
 for(const r of [...G.rt])if(!G.air[r.d]&&requis(r.d).ok&&G.money>requis(r.d).P.pr*1.3)comprar(r.d);
 if([1,2,3,5,7,10,15,20,30,40,45].includes(day))console.log(dif,'dia',day,'R$',(G.money/1e6).toFixed(2),'aer',donos().join(','),'rotas',G.rt.length,'GIG',G.air.GIG.g,'st',nivel('GIG'),'lucro',(G.hist.at(-1)/1e3|0)+'k atrasos',(100*G.rt.reduce((a,r)=>a+r.late,0)/G.rt.reduce((a,r)=>a+r.n,0)).toFixed(1)+'%')}
console.log(log.slice(0,14).join(' | '))}
