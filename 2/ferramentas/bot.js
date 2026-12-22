const fs=require('fs'),vm=require('vm');vm.runInThisContext(fs.readFileSync('/home/claude/jogo/dados.js','utf8'));vm.runInThisContext(fs.readFileSync(process.argv[2]||'/home/claude/jogo/regras.js','utf8'));
for(const dif of ['normal','dificil']){if(process.argv[3])eval(process.argv[3]);novo(dif);let log=[];
const best=(o)=>{let L=[];for(const d in AP){if(d===o||nivel(o)<nivRota(o,d))continue;for(const a of cias(o,d)){if(repetida(o,d,a)>=1)continue;for(const m of AL[a][2]){const q=opcao(o,d,a,m);if(q.ok&&q.preco<=G.money*.9)L.push([q.lucro*GRP[q.g].cap/ (q.preco+60000),d,a,m,q])}}}return L.sort((x,y)=>y[0]-x[0])[0]};
let goal=null;
for(let day=0;day<400&&!G.over;day++){for(let i=0;i<1440/5;i++){passo(5);for(const k of donos())while(typeof escolher!=='undefined'&&escolher(k))pousa(fila(k)[0]);for(const r of G.rt)if(r.st==='gate'&&!G.air[r.o].mgr){for(let j=0;j<3;j++)servir(r,j);if(pronto(r))liberar(r)}
 for(const e of EV)if(['nivel','comprou','fim'].includes(e.t))log.push([day,e.t,e.k,e.n]);EV=[]}
 for(const k of donos()){while(typeof limite==='undefined'?livres(k).length:acordos(k)<limite(k)){const b=best(k);if(!b)break;if(abrir(k,b[1],b[2],b[3])!==null)break}
  if(G.air[k].g<portMax(k)&&(typeof limite==='undefined'?!livres(k).length:acordos(k)>=limite(k)))comprarPortao(k);if(k!=='GIG'&&G.air[k].g>3)G.air[k].mgr=true}
 for(const r of [...G.rt])if(!G.air[r.d]&&requis(r.d).ok&&G.money>requis(r.d).P.pr*1.3)comprar(r.d);
 if([1,3,5,10,20,40,80,150,399].includes(day))console.log(dif,'dia',day,'R$',(G.money/1e6).toFixed(2),'aer',donos().join(','),'rotas',G.rt.length,'GIG',G.air.GIG.g,'st',nivel('GIG'),'lucro',(G.hist.at(-1)/1e3|0)+'k atrasos',(100*G.rt.reduce((a,r)=>a+r.late,0)/G.rt.reduce((a,r)=>a+r.n,0)).toFixed(1)+'%')}
console.log(log.slice(0,14).join(' | '))}
