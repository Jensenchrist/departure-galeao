import fs from 'fs';import {createRequire} from 'module';import {geoContains,geoCentroid,geoArea,geoMercator,geoPath,geoBounds} from 'd3-geo';import * as T from 'topojson-client';
const rq=createRequire(import.meta.url),I=rq('i18n-iso-countries');I.registerLocale(rq('i18n-iso-countries/langs/pt.json'));
const D='/home/claude/dep/',s=fs.readFileSync(D+'index.html','utf8');
const g=n=>{const mm=s.match(new RegExp("(?<![A-Za-z0-9_$.])"+n+" *= *(?=[\\[{])"));if(!mm)throw Error(n);let j=mm.index+mm[0].length,st=j,d=0,q=0;for(;;j++){const c=s[j];if(q){if(c=="\\")j++;else if(c==q)q=0;continue}if(c=='"'||c=="'"||c=="`"){q=c;continue}if(c=="/"&&s[j+1]=="/"){while(s[j]!="\n")j++;continue}if("{[(".includes(c))d++;if("}])".includes(c)&&--d==0)break}return eval("("+s.slice(st,j+1)+")")};
const AP={};for(const x of s.matchAll(/(?<![A-Za-z0-9_$])([A-Z]{3}):\[(-?\d*\.?\d+),\s*(-?\d*\.?\d+),"([^"]*)"(?:,"([^"]*)")?/g))AP[x[1]]=[+x[2],+x[3],x[4],x[5]||x[4]];
AP.GIG=[-22.81,-43.25,'Rio de Janeiro','Galeão'];if(AP.GRU)AP.GRU[3]='Guarulhos',AP.GRU[2]='São Paulo';if(AP.CGH)AP.CGH[3]='Congonhas',AP.CGH[2]='São Paulo';
AP.EZE[2]='Ezeiza';AP.AEP[2]='Aeroparque';
['CFB','MEA','CAW'].forEach(k=>delete AP[k]);
{const n={};for(const k in AP)(n[AP[k][3]]=n[AP[k][3]]||[]).push(k);for(const c in n)if(n[c].length>1){console.log('dup',c,n[c].map(k=>k+' '+AP[k][2]).join(' / '));n[c].forEach(k=>{const m=AP[k][2].replace(/ (International|Intl|Internacional)$/,'');AP[k][3]=m.includes(c)?m:c+' '+m})}}
const c10=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json')),F=T.feature(c10,c10.objects.countries).features;
const OV={IOS:'BR',PHL:'US',FNC:'PT',GYE:'EC',LBV:'GA',BAH:'BH',DOH:'QA',AKL:'NZ',HKG:'HK'};const FG=F.filter(f=>geoArea(f)<6);
const cc=(la,lo)=>{for(const r of [0,.08,.2,.45,1,2,4])for(let k=0;k<(r?16:1);k++){const p=[lo+r*Math.cos(k*Math.PI/8),la+r*Math.sin(k*Math.PI/8)];const f=FG.find(f=>geoContains(f,p));if(f)return I.numericToAlpha2(f.id)||f.properties.name}return '??'};
const S=x=>new Set(x.split(' '));
const MG=S('JFK LAX ORD ATL DFW MIA LHR CDG FRA AMS MAD IST DXB DOH SIN HKG PEK PVG HND NRT ICN BKK DEL'),
MU=S('GRU EZE MEX BOG EWR SFO IAH DEN SEA BOS YYZ LGW FCO MXP MUC ZRH BCN CPH VIE MAN DUB BRU SYD MEL AUH JED CAI JNB KUL CGK MNL TPE CAN SZX BOM SGN KIX'),
GR=S('GIG BSB VCP CNF LIS SCL LIM PTY HAV CUN ADD CMN ATH WAW PRG BUD HEL ARN OSL BER HAM DUS GVA PHL DTW MSP CLT IAD PHX LAS MCO FLL YVR LOS NBO TLV BNE AKL ORY CCS AEP LAD CPT ALG TUN RUH KWI BAH MCT HNL NCE'),
BM=S('SSA REC FOR POA CWB CGH BEL MAO FLN NAT GYN CGB CGR VIX MCZ SDU');
const ap={},ccs=new Set();for(const k in AP){const a=AP[k];let q=cc(a[0],a[1]);if(OV[k])q=OV[k];if(k=='GIG')q='BR';ccs.add(q);const t=MG.has(k)?4:MU.has(k)?3:GR.has(k)?2:q!='BR'||BM.has(k)?1:0;ap[k]=[a[0],a[1],a[2],a[3],q,t]}
const AL=g('AIRLINES'),NAT=g('NAT'),R=g('FLEETR'),C=g('FLEETC'),FL=g('FLEET'),V=g('VARS'),K=g('KIT'),MC=g('MCLS'),LIV=g('LIV'),BR=g('BRAND');
const RG={"ATR 72-600":1500,"Convair 340":1500,"Fokker 50":1500,"Dash 8-400":1500,"CRJ-200":3000,"CRJ-900":3000,"Caravelle":3000,"Tu-134":3000,"Fokker 100":3000,"737-200":4500,"737-300":4500,"727-200":4500,"MD-80":4500,"E190":4500,"E195-E2":4500,"Tu-154":4500,"Il-86":4500,"DC-6":4500,"A319":6000,"A320":6000,"A320neo":6000,"A321":6000,"737-700":6000,"737-800":6000,"737 MAX 8":6000,"737 MAX 9":6000,"A300":6000,"Constellation":6000,"A321neo":7500,"A310":7500,"L-1011 TriStar":7500,"707-320B":10000,"DC-8":10000,"DC-10-30":10000,"Il-62":10000,"767-300ER":13000,"787-10":13000,"A330-300":13000,"747-200":13000,"747-300":13000,"747SP":13000,"MD-11":13000,"777-200ER":13000,"A330-900":13000,"A330-200":13000,"747-400":13000,"A340-300":13000,"787-8":13000,"777-300ER":15000,"787-9":15000,"747-8":15000,"A340-600":15000,"A380-800":15000,"A350-900":15000,"A350-1000":15000};
const PQ=S('E190 E195-E2 Caravelle Tu-134');['ATR 72-600','Convair 340','Fokker 50','Dash 8-400','CRJ-200','CRJ-900','Fokker 100'].forEach(x=>PQ.add(x));
const spr=m=>{if(K[m])return K[m][0];const c=MC[m];if(/^ATR/.test(m))return 'n2';if(/^E19/.test(m))return 'n1';if(/^7/.test(m))return V.b[c-1][m=='787-9'&&c==5?0:0][0];return V.p[c-1][0][0]};
const md={},files=new Set();for(const m in RG){const c=MC[m];md[m]=[PQ.has(m)?0:c<=3?1:c<=5?2:3,RG[m],spr(m)];files.add(spr(m))}
const sg={},al={};for(const a in AL){let L=R[a]?[...R[a]]:null;const prov=!L;if(L&&C[a])L.push(...C[a]);if(!L)L=FL[a]=='B'?['737-800','787-9']:['A320neo','A330-900'];L=[...new Set(L)].filter(m=>md[m]);
 al[a]=[AL[a],NAT[a]||'??',L,fs.existsSync(D+'logos/'+a+'.png')?1:0,(BR[a]||['#444'])[0]];
 for(const m of L){const b=spr(m),t=[b+'_'+a+'_'+m.replace(/\W/g,''),b+'_'+a].find(x=>fs.existsSync(D+x+'.png'));if(t){sg[a+'|'+m]=t;files.add(t)}}}
const c50=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const mer=geoMercator().scale(8192/2/Math.PI).translate([0,0]);
const DN=new Intl.DisplayNames('pt-BR',{type:'region'});const ps=[];for(const f of T.feature(c50,c50.objects.countries).features){const a2=I.numericToAlpha2(f.id);if(!a2||a2=='AQ')continue;let n=DN.of(a2);let G=f;if(f.geometry.type=='MultiPolygon'){let b=0;for(const p of f.geometry.coordinates){const q={type:'Polygon',coordinates:p},r=geoArea(q);if(r>b){b=r;G=q}}}const c=geoCentroid(G),b=geoPath(mer).bounds(G);ps.push([n,+c[0].toFixed(2),+c[1].toFixed(2),Math.round(b[1][0]-b[0][0])])}
const fix={'República Democrática do Congo':'RD Congo','Congo - Kinshasa':'RD Congo','República do Congo':'Congo','Congo - Brazzaville':'Congo','República Centro-Africana':'Rep. Centro-Africana','Estados Unidos da América':'Estados Unidos','Federação da Rússia':'Rússia','Federação Russa':'Rússia'};ps.forEach(p=>{p[0]=fix[p[0]]||p[0]});
fs.writeFileSync('/home/claude/jogo/dados.js','// Dados do Departure II, gerados a partir do Departure\nvar AP='+JSON.stringify(ap).replace(/\],/g,'],\n')+';\nvar AL='+JSON.stringify(al).replace(/\],"(?=[A-Z0-9]{2}":)/g,'],\n"')+';\nvar MD='+JSON.stringify(md).replace(/\],/g,'],\n')+';\nvar PINT='+JSON.stringify(sg)+';\nvar PAISES='+JSON.stringify(ps).replace(/\],/g,'],\n')+';\n');
fs.writeFileSync('files.json',JSON.stringify([...files]));
console.log(Object.keys(ap).length,Object.keys(al).length,files.size);const by={};for(const k in ap)(by[ap[k][4]]=by[ap[k][4]]||[]).push(k);console.log(JSON.stringify(by));console.log('al sem país',Object.keys(al).filter(a=>al[a][1]=='??'));
console.log('cc de cias sem aeroporto',[...new Set(Object.keys(al).map(a=>al[a][1]))].filter(c=>!by[c]));console.log(ps.filter(p=>p[3]>250).map(p=>p[0]).join(', '));
const m0=c50;const p2=geoMercator().scale(2048/2/Math.PI).translate([1024,2048*.358]);const pa=geoPath(p2);
const w=(f,x)=>fs.writeFileSync(f,`<body style="margin:0;background:#000"><svg width="2048" height="1140" viewBox="0 0 2048 1140">${x}</svg></body>`);
w('w_land.html',`<path d="${pa(T.feature(c50,c50.objects.land))}" fill="#fff"/>`);w('w_ink.html',`<path d="${pa(T.mesh(c50,c50.objects.countries,(a,b)=>a!==b))}" fill="none" stroke="#fff" stroke-width=".42"/>`);
console.log('proj top',p2.invert([0,0]),p2.invert([0,1140]));
