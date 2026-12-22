import fs from 'fs';import {geoMercator,geoPath,geoArea} from 'd3-geo';import * as T from 'topojson-client';
const c=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json')),W=8192,S=20;
const polys=[];for(const f of T.feature(c,c.objects.countries).features){if(!f.geometry)continue;for(const p of f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates){let q=p;if(geoArea({type:'Polygon',coordinates:[p[0]]})>6)q=p.map(r=>r.slice().reverse());if(geoArea({type:'Polygon',coordinates:q})>6){console.log('fora',f.properties.name);continue}polys.push(q)}}
const land={type:'MultiPolygon',coordinates:polys},coast=T.mesh(c,c.objects.countries,(a,b)=>a===b),bor=T.mesh(c,c.objects.countries,(a,b)=>a!==b);
// contexto que grava em inteiros relativos ao canto do quadro
function rec(ox,oy){let o='',px=0,py=0,n=0;const q=(x,y)=>[Math.round((x-ox)*S),Math.round((y-oy)*S)];return {moveTo(x,y){const p=q(x,y);o+='M'+p[0]+' '+p[1];px=p[0];py=p[1]},lineTo(x,y){const p=q(x,y);if(p[0]===px&&p[1]===py)return;const a=p[0]-px,b=p[1]-py;o+='l'+a+(b<0?'':' ')+b;px=p[0];py=p[1];n++},closePath(){o+='z'},arc(){},get s(){return o}}}
const out={};let tot=0;for(let y=0;y<9;y++)for(let x=0;x<16;x++){const ox=x*512,oy=y*512,e=1;const p=geoMercator().scale(W/2/Math.PI).translate([W/2,W*.358]).precision(0).clipExtent([[ox-e,oy-e],[ox+512+e,oy+512+e]]);
 const f=g=>{const r=rec(ox,oy);geoPath(p,r)(g);return r.s};const L=f(land);if(!L)continue;out[x+'_'+y]=[L,f(coast),f(bor)];tot+=L.length}
fs.writeFileSync('/home/claude/jogo/contorno.json','{\n'+Object.entries(out).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n}\n');console.log(Object.keys(out).length,fs.statSync('/home/claude/jogo/contorno.json').size>>10,'KB');
