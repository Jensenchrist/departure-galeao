// Departure II · regras do jogo (sem nada de tela, para poder testar sozinho)
var GRP=[
 {n:'P', nome:'Pequeno', rec:8000, sv:2000,ac:30000, cap:4,pt:1,tat:45,sd:[12,10,8]},
 {n:'M', nome:'Médio',   rec:12000,sv:3000,ac:45000, cap:3,pt:2,tat:60,sd:[18,15,12]},
 {n:'G', nome:'Grande',  rec:20000,sv:5000,ac:75000, cap:2,pt:5,tat:90,sd:[28,24,20]},
 {n:'GG',nome:'Gigante', rec:26000,sv:7000,ac:95000, cap:2,pt:7,tat:110,sd:[35,30,25]}];
var PORTE=[ // max = portões, big = maior grupo de avião
 {n:'Regional',    max:4, big:1,pts:90,  st:2,pr:2e6, ger:15000},
 {n:'Médio',       max:7, big:2,pts:180, st:2,pr:4e6, ger:30000},
 {n:'Grande',      max:12,big:3,pts:450, st:3,pr:8e6, ger:60000},
 {n:'Muito grande',max:16,big:3,pts:900, st:3,pr:16e6, ger:100000},
 {n:'Mega',        max:22,big:3,pts:1500,st:4,pr:30e6,ger:160000}];
var DIST=[[1500,1],[4000,2],[9000,4],[13000,8],[1e9,12]];
var CONT={SA:'BR AR CL PE EC VE CO BO PY UY SR GY',NA:'US CA MX PA CU JM SV CR TT',EU:'IT NO SE DE GB CH DK IE FI AT BE PL IS PT GR HU RS CZ FR ES NL RU TR',AF:'AO ET MA EG CV ZA MZ KE DZ TN MU RW SN CI TZ UG NG CD NA GA',AS:'JP AE SA IL JO LB OM KW IR CN ID PH VN IN PK LK UZ KZ SG MY TH TW KR BH QA HK',OC:'AU PF FJ NZ'};
var CONTD={};for(var _c in CONT)CONT[_c].split(' ').forEach(function(p){CONTD[p]=_c});
var BUY=[ // compradores: faixa sobre a referência, prazo (dias), chance de aceitar +10%
 {n:'Pista Rápida',   lo:.7, hi:.8, d:1,up:0,  pay:0,ok:function(){return true},                  note:'Paga na hora'},
 {n:'Velho Hangar',   lo:.8, hi:.95,d:3,up:.85,pay:0,ok:function(k){return AP[k][5]<=1},          note:'Gosta de aeroporto menor'},
 {n:'Vértice',        lo:.9, hi:1.05,d:3,up:.5,pay:0,ok:function(k){return (G.air[k].last||0)>0}, note:'Só compra se dá lucro'},
 {n:'Horizonte Norte',lo:1,  hi:1.2,d:3,up:.4, pay:5,ok:function(k){return AP[k][5]>=2},          note:'Paga em 5 dias'},
 {n:'Coroa Azul',     lo:1.05,hi:1.2,d:2,up:0, pay:0,ok:function(k){return nivel(k)>=3},          note:'Só status 3 ou 4'}];
var DIF={facil:{n:'Fácil',ini:450000,tol:60,rec:1},normal:{n:'Normal',ini:300000,tol:30,rec:1},dificil:{n:'Difícil',ini:300000,tol:20,rec:.9}};
var SERV=['Combustível','Catering','Limpeza'],DIA=1440;
var G=null,EV=[],FORA=false; // EV = avisos para a tela
function ev(t,o){EV.push(Object.assign({t:t},o||{}))}
var _km={};
function km(a,b){var k=a<b?a+b:b+a;if(_km[k])return _km[k];var r=Math.PI/180,p=AP[a],q=AP[b];
 return _km[k]=Math.round(12742*Math.asin(Math.min(1,Math.sqrt(Math.pow(Math.sin((q[0]-p[0])*r/2),2)+Math.cos(p[0]*r)*Math.cos(q[0]*r)*Math.pow(Math.sin((q[1]-p[1])*r/2),2)))))}
function novo(d){G={v:1,dif:d,t:8*60,money:DIF[d].ini,neg:0,over:false,air:{GIG:{g:3,pts:0,mgr:false,paid:2e6,day:0,last:0,sale:null,pend:null}},rt:[],pp:{},hist:[],day:0,nid:1,best:1,vr:1,cl:1+Math.floor(Math.random()*2e9)};return G}
function donos(){return Object.keys(G.air)}
function metas(k){var b=PORTE[AP[k][5]].pts;return [0,b,b*3,b*8]}
function nivel(k){var p=G.air[k].pts,m=metas(k),n=1;for(var i=1;i<4;i++)if(p>=m[i])n=i+1;return n}
// Terminal 3 do Galeão: uma obra, liberada no status 4 com os 12 portões comprados. a.t3 = minuto em que fica pronta
var OBRA={k:'GIG',n:6,pr:3e6,dias:3};
function t3(k){var a=G.air[k];return !a||!a.t3?0:G.t>=a.t3?2:1}
function maxP(k){return PORTE[AP[k][5]].max+(t3(k)===2?OBRA.n:0)}
function podeObra(k){return k===OBRA.k&&!t3(k)&&nivel(k)>3&&G.air[k].g>=12}
function obraP(k){return Math.max(0,Math.min(1,1-(G.air[k].t3-G.t)/(OBRA.dias*DIA)))}
function obrar(k){if(!podeObra(k)||G.money<OBRA.pr)return false;var a=G.air[k];G.money-=OBRA.pr;a.paid+=OBRA.pr;a.t3=G.t+OBRA.dias*DIA;ev('obra',{k:k});return true}
function portMax(k,n){var M=PORTE[AP[k][5]].max;if(M===12&&!n&&nivel(k)>3&&t3(k)===2)return 12+OBRA.n;if(M===12)return [4,6,8,12][(n||nivel(k))-1];return Math.max(3,Math.round(M*[.36,.55,.73,1][(n||nivel(k))-1]))}
function portNivel(k,i){for(var n=1;n<=4;n++)if(i<portMax(k,n))return n;return 4}
function precoPortao(k){return Math.round(150000*Math.pow(1.25,G.air[k].g-3)/1000)*1000}
function multDist(d){for(var i=0;i<DIST.length;i++)if(d<=DIST[i][0])return DIST[i][1]}
function inter(a,b){return AP[a][4]!==AP[b][4]}
// status que a rota exige: no Brasil começa pelos voos nacionais; fora, pelo continente
function nivRota(o,d){var p=AP[o][4],q=AP[d][4],D=km(o,d);if(p===q)return 1;var c=CONTD[p]===CONTD[q];if(p==='BR')return c?2:D<=10500?3:4;return c?1:D<=10500?2:3}
// número do voo, fixo para cada acordo (ex.: G3 1307)
function voo(r){return r.al+' '+(1000+(r.id*307+r.o.charCodeAt(0)*13+r.d.charCodeAt(1)*7)%8999)}
function cias(o,d){var p=AP[o][4],q=AP[d][4];return Object.keys(AL).filter(function(a){var c=AL[a][1];return AL[a][3]&&(c===p||c===q||(a==='LA'&&(p==='BR'||q==='BR')))})}
// melhor forma de o modelo fazer a rota: direta ou com conexão em aeroporto comprado
function caminho(o,d,m){var R=MD[m][1];if(km(o,d)<=R)return {via:null,km:km(o,d)};var b=null;donos().forEach(function(v){if(v===o||v===d||PORTE[AP[v][5]].big<MD[m][0])return;var a=km(o,v),c=km(v,d);if(a<=R&&c<=R&&(!b||a+c<b.km))b={via:v,km:a+c}});return b}
function precoRota(o,d,m){return GRP[MD[m][0]].ac*multDist(km(o,d))}
function lucroVoo(o,d,m){var g=GRP[MD[m][0]];return g.rec*(inter(o,d)?1.6:1)*DIF[G.dif].rec-g.sv}
// interior do Brasil: precisa da rota até o aeroporto principal do estado (ou de ser dono dele). null = voa direto
function temRota(o,d){return G.rt.some(function(r){return r.o===o&&r.d===d})}
function porta(o,d){var P=EST[d];if(!P||DIRETO[d]||P.indexOf(o)>=0||(EST[o]&&EST[o][0]===P[0]))return null;
 var L=P.filter(function(x){return temRota(o,x)||(G.air[x]&&temRota(x,o))});return {p:P[0],P:P,v:L[0]||null}}
function interior(o,k){return Object.keys(EST).filter(function(d){return EST[d].indexOf(k)>=0&&!DIRETO[d]&&porta(o,d)})}
function opcao(o,d,a,m){var g=MD[m][0],p=porta(o,d),c,w='',R=MD[m][1];
 if(p)c=p.v&&km(o,p.v)<=R&&km(p.v,d)<=R?{via:p.v}:null;else c=caminho(o,d,m);
 if(p&&!p.v)w='Abra '+AP[p.p][3]+' primeiro';
 else if(g>PORTE[AP[o][5]].big||g>PORTE[AP[d][5]].big)w='Não cabe em '+AP[g>PORTE[AP[d][5]].big?d:o][3];
 else if(!c)w=p?'Não alcança':'Só com conexão';
 else if(g===3&&nivel(o)<4)w='Libera no status 4';
 return {m:m,g:g,ok:!w,why:w,via:c&&c.via,preco:precoRota(o,d,m),lucro:lucroVoo(o,d,m)}}
// quem voa a rota de verdade. No Galeão, a lista do primeiro Departure; no resto, as companhias que têm base numa das pontas
var _vo={};
function sorte(t){for(var x=7,i=0;i<t.length;i++)x=(x*31+t.charCodeAt(i))%2147483647;return x*48271%2147483647}
function cabeAlgum(o,d,a){return AL[a][2].some(function(m){var g=MD[m][0];return g<=PORTE[AP[o][5]].big&&g<=PORTE[AP[d][5]].big})}
function alcanca(o,d,a){return AL[a][2].some(function(m){return MD[m][1]>=km(o,d)&&MD[m][0]<=PORTE[AP[o][5]].big&&MD[m][0]<=PORTE[AP[d][5]].big})}
function listaReal(o,d){return o==='GIG'?VI[d]:d==='GIG'?VI[o]:null}
function voam(o,d){var c=o+d;if(_vo[c])return _vo[c];var p=AP[o][4],q=AP[d][4],T=cias(o,d),L;
 if(p===q&&p==='BR'){var A=VD[o],B=VD[d];L=(A&&B?A.filter(function(a){return B.indexOf(a)>=0}):A||B||[]).filter(function(a){return cabeAlgum(o,d,a)});if(!L.length)L=['LA','G3','AD'].filter(function(a){return (B||A).indexOf(a)>=0});if(!L.length)L=['AD']}
 else{var R=listaReal(o,d);L=R?R.map(function(x){return x.a}).filter(function(a){return cabeAlgum(o,d,a)}):[];
  if(!L.length||!L.some(function(a){return alcanca(o,d,a)})){var br=p==='BR'?q:q==='BR'?p:'',S=T.filter(function(a){var u=AL[a][1];if(!cabeAlgum(o,d,a))return false;if(ALC[a]&&br)return ALC[a].split(' ').indexOf(CONTD[br])>=0;if(!BASE[a])return u===p||u===q;return BASE[a].indexOf(u===p?o:d)>=0||BASE[a].indexOf(o)>=0||BASE[a].indexOf(d)>=0});
   if(!S.length)S=T.filter(function(a){return cabeAlgum(o,d,a)});if(br)S.sort(function(a,b){return (ALC[a]?1:0)-(ALC[b]?1:0)||sorte(c+a)-sorte(c+b)});var ok=S.filter(function(a){return alcanca(o,d,a)}),n=0;S=(ok.length?ok:S).filter(function(a){return !(ALC[a]&&br)||n++<3});S.forEach(function(a){if(L.indexOf(a)<0)L.push(a)})}}
 return _vo[c]=L.filter(function(a,i){return L.indexOf(a)===i})}
// aviões que a companhia usaria na rota, do mais adequado ao menos
function frota(o,d,a){var D=km(o,d),R=(listaReal(o,d)||[]).filter(function(x){return x.a===a})[0],alvo=R?(R.c>5?3:R.c>4?2:R.c>1?1:0):AP[o][4]===AP[d][4]&&AP[o][4]==='BR'?(AP[d][5]===0||AP[o][5]===0?0:1):D<1500?1:D<5500?1:2,L=AL[a][2].map(function(m){return opcao(o,d,a,m)}).filter(function(q){return q.ok||q.why==='Libera no status 4'});
 var P=L.filter(function(q){return !(q.g>1&&D<1500)});if(P.length)L=P;
 return L.sort(function(x,y){return (y.ok?1:0)-(x.ok?1:0)||Math.abs(x.g-alvo)-Math.abs(y.g-alvo)||(MD[y.m][2][0]==='k'?0:1)-(MD[x.m][2][0]==='k'?0:1)||y.lucro-x.lucro})}
// dias em que a companhia voa a rota e a hora real de chegada
function grade(o,d,a){var R=(listaReal(o,d)||[]).filter(function(x){return x.a===a})[0];if(R)return {ds:R.ds,h:R.h};var H=horarios(o,d,a)[0];return {ds:AP[o][4]===AP[d][4]?127:H.ds,h:H.h}}
function vezes(o,d){var D=km(o,d);return D<=1500?6:D<=4000?5:4}
function meus(o,d,a){return G.rt.filter(function(r){return r.o===o&&r.d===d&&r.al===a})}
// cada acordo é um voo com horário e dias fixos (r.h = minuto do dia, r.ds = dias, bit 0 = segunda). Sem limite de acordos:
// o avião ocupa um portão só enquanto está no chão, e o desafio é casar os horários com os portões
function acordos(o){return G.rt.filter(function(r){return r.o===o}).length}
function diaS(t){return Math.floor(t/DIA)%7}
function quantos(ds){for(var n=0,i=0;i<7;i++)if(ds>>i&1)n++;return n}
function opera(r,dia){return r.ds>>(dia%7)&1}
// próxima chegada do voo depois de t
function proxima(h,ds,t){for(var d=Math.floor(t/DIA),i=0;i<9;i++)if(ds>>((d+i)%7)&1&&(d+i)*DIA+h>t)return (d+i)*DIA+h;return t+DIA}
// horários que cada companhia oferece na rota: sempre os mesmos, para dar para planejar
var _hs={};
function horarios(o,d,a){var c=o+d+a;if(_hs[c])return _hs[c];var x=7,i;for(i=0;i<c.length;i++)x=(x*31+c.charCodeAt(i))%2147483647;function al(){x=x*48271%2147483647;return x/2147483647}for(i=0;i<5;i++)al();
 var D=km(o,d),n=D<=1500?6:D<=4000?5:4,P=D<=4000?[127,127,127,31,31,96,21,42]:[127,127,31,21,42,84,96],L=[],v=(23*60-330)/n;
 for(i=0;i<n;i++)L.push({h:Math.round((330+v*(i+.1+al()*.8))/5)*5,ds:P[Math.floor(al()*P.length)]});var R=(listaReal(o,d)||[]).filter(function(x){return x.a===a})[0];if(R){L=L.filter(function(x){return Math.abs(x.h-R.h)>20});L.unshift({h:R.h,ds:R.ds})}return _hs[c]=L}
function tem(o,d,a,h){return G.rt.some(function(r){return r.o===o&&r.d===d&&r.al===a&&r.h===h})}
// quanto mais cheio o aeroporto, mais caro o próximo horário
var SUBE=.025;
function precoVoo(p,ds,o){return Math.round(p*quantos(ds)/7*(1+SUBE*(o?acordos(o):0))/1000)*1000}
// maior número de aviões no chão ao mesmo tempo que este, contando com ele, na semana toda
function juntos(o,h,ds,g,fora){var S=7*DIA,m=1,T=GRP[g].tat,E=[];G.rt.forEach(function(r){if(r.o!==o||r===fora)return;var u=GRP[gr(r)].tat;for(var i=0;i<7;i++)if(r.ds>>i&1)E.push([i*DIA+r.h,u])});
 for(var i=0;i<7;i++)if(ds>>i&1){var a=i*DIA+h,P=[0];E=E.filter(function(e){return e});var V=E.map(function(e){return [((e[0]-a+S*1.5)%S)-S/2,e[1]]}).filter(function(e){return e[0]<T&&e[0]+e[1]>0});V.forEach(function(e){if(e[0]>0)P.push(e[0])});P.forEach(function(p){var n=1;V.forEach(function(e){if(e[0]<=p&&e[0]+e[1]>p)n++});if(n>m)m=n})}return m}
function fila(o){return G.rt.filter(function(r){return r.o===o&&r.st==='fila'}).sort(function(a,b){return a.dep-b.dep})}
// o jogador escolhe o portão de cada avião (r.pt), antes ou depois de ele chegar; com gerente, vai no primeiro livre
function semPortao(r){return !(r.pt>=0)}
function escolher(o){return !G.air[o].mgr&&fila(o).some(function(r){return semPortao(r)&&semDono(r).length>0})}
function pousa(r,gt){var L=livres(r.o);if(r.st!=='fila'||!L.length)return false;r.gt=L.indexOf(gt)<0?L[0]:gt;r.st='gate';r.in=G.t;r.sv=[0,0,0];r.pt=-1;r.tx=0;if(!G.air[r.o].mgr)ev('chegou',{r:r});return true}
function portaoPara(r,g){if(g<0||g>=G.air[r.o].g||r.st==='gate'||reserva(r.o,g,r))return false;r.pt=r.pt===g?-1:g;aloca(r.o);return true}
// tipo do portão: 0 qualquer, 1 nacional, 2 internacional. É preferência: sem portão do tipo certo, o avião usa outro livre
function tipoP(o,g){return (G.air[o].tp||[])[g]||0}
function graup(r,g){var t=tipoP(r.o,g);return !t?1:t===(inter(r.o,r.d)?2:1)?0:2}
function certos(r){var L=semDono(r),C=L.filter(function(g){return graup(r,g)<2});return C.length?C:L}
function melhorP(r,L){return L.slice().sort(function(a,b){return graup(r,a)-graup(r,b)||a-b})[0]}
function marcaP(o,g,t){var A=G.air[o];A.tp=A.tp||[];for(var i=0;i<=g;i++)A.tp[i]=A.tp[i]||0;A.tp[g]=t}
// temporal fechou a pista por mais de meia hora: quem está chegando pousa no aeroporto grande aberto mais próximo, espera lá e volta quando abrir.
// r.dv: k aeroporto; a, b saída e pouso no desvio; c decolagem de volta. O voo desviado paga metade; a outra metade fica com o aeroporto que ajudou
function vooKm(a,b){return Math.round(km(a,b)/850*60)+15}
function alterna(o){var t=G.t,L=Object.keys(AP).filter(function(k){return k!==o&&AP[k][5]>=1&&km(o,k)>=60&&km(o,k)<=1300}).map(function(k){return [k,km(o,k)]}).sort(function(a,b){return a[1]-b[1]});
 function serve(q){return !CLIMA.fechada(q[0],t+vooKm(o,q[0]))}return (L.filter(function(q){return AP[q[0]][5]>=2&&q[1]<=750}).filter(serve)[0]||L.filter(serve)[0]||[null])[0]}
function desvia(r){if(FORA||r.dv||!CLIMA.fechada(r.o)||CLIMA.abre(r.o)-G.t<=30||typeof PATIO!=='undefined'&&PATIO.desce(r))return false;var k=alterna(r.o);if(!k)return false;var v=vooKm(r.o,k),b=G.t+v,c=Math.ceil(b+25),i=0;
 while(i++<500&&(CLIMA.fechada(r.o,c)||CLIMA.fechada(r.o,c+v)||G.rt.some(function(x){return x!==r&&x.dv&&x.o===r.o&&Math.abs(x.arr-c-v)<4})))c+=2;
 r.dv={k:k,a:G.t,b:b,c:c};r.st='in';r.gt=-1;r.arr=c+v;ev('desvio',{r:r});return true}
// o que o voo paga ao sair
function valor(r,at){return GRP[gr(r)].rec*(inter(r.o,r.d)?1.6:1)*DIF[G.dif].rec*(at?.8:1)*(r.dv?.5:1)}
// pista fechada pelo temporal: ninguém pousa nem sai até abrir
function aloca(o){if(CLIMA.fechada(o))return;var m=G.air[o].mgr;fila(o).forEach(function(r){var L=livres(o);if(m){if(L.length)pousa(r,r.pt>=0?r.pt:melhorP(r,L))}else if(r.pt>=0&&L.indexOf(r.pt)>=0)pousa(r,r.pt)})}
// vai descer direto, sem dar voltas?
function direto1(r){if(CLIMA.fechada(r.o))return false;var L=livres(r.o);return G.air[r.o].mgr?L.length>0:r.pt>=0&&L.indexOf(r.pt)>=0}
// r.tx: minuto em que o avião termina o táxi e encosta no portão; r.sg: portão que ele ainda ocupa ao sair
var PUSH=0;
function taxia(r){return r.st==='gate'&&r.tx>G.t}
// quem já reservou este portão
function reserva(o,g,menos){return G.rt.filter(function(x){return x.o===o&&x!==menos&&x.st!=='gate'&&x.pt===g})[0]||null}
function semDono(r){return livres(r.o).filter(function(g){return !reserva(r.o,g,r)})}
function livres(o){var u={};G.rt.forEach(function(r){if(r.o!==o)return;if(r.st==='gate')u[r.gt]=1;if(r.sg&&r.sg.t>G.t)u[r.sg.g]=1});var l=[];for(var i=0;i<G.air[o].g;i++)if(!u[i])l.push(i);return l}
function dur(r){return Math.round(((r.via?km(r.o,r.via)+km(r.via,r.d):km(r.o,r.d))/850*60)+30+(r.via?80:0))}
// h e ds: hora e dias que o jogador escolheu; sem eles, o primeiro horário que a companhia oferece
function abrir(o,d,a,m,h,ds){var q=opcao(o,d,a,m),s=h===undefined?horarios(o,d,a).filter(function(x){return !tem(o,d,a,x.h)})[0]:{h:h,ds:ds===undefined?grade(o,d,a).ds:ds};
 if(!q.ok)return q.why;if(nivel(o)<nivRota(o,d))return 'Falta status';if(!s||tem(o,d,a,s.h))return 'Horário já contratado';if(!s.ds)return 'Escolha pelo menos um dia';if(meus(o,d,a).length>=vezes(o,d)+1)return AL[a][0]+' não tem mais aviões para esta rota';var p=precoVoo(q.preco,s.ds,o);if(G.money<p)return 'Falta dinheiro';
 G.money-=p;var r={id:G.nid++,o:o,d:d,via:q.via||null,al:a,m:m,h:s.h,ds:s.ds,gt:-1,pt:-1,st:'in',arr:proxima(s.h,s.ds,G.t+20),dep:0,sv:[0,0,0],out:[],n:0,late:0};G.rt.push(r);ev('rota',{r:r});return null}
// porte do avião de um acordo. Os fechados antes da correção dos aviões antigos guardam o porte, e o valor, que tinham
function gr(r){return r.gr===undefined?MD[r.m][0]:r.gr}
var ANTIGOS='737-200|737-300|727-200|MD-80|Tu-154|DC-6|Constellation|A300|A310|L-1011 TriStar|707-320B|DC-8|DC-10-30|Il-62|Il-86'.split('|');
// jogos de antes dos horários: cada acordo antigo vira os voos que ele fazia por dia, todos com hora fixa
function migra(){var L=G.rt.filter(function(r){return r.h===undefined});if(!L.length)return 0;var n=0;L.forEach(function(r){var g=GRP[gr(r)],b=r.st==='in'?r.arr:r.dep-g.tat,h=((Math.round(b/5)*5)%DIA+DIA)%DIA;r.h=h;r.ds=127;if(r.st==='in'){r.gt=-1;r.arr=proxima(h,127,G.t+5)}n++;
  for(var i=1;i<g.cap;i++){var y=(h+Math.round(i*DIA/g.cap/5)*5)%DIA;G.rt.push({id:G.nid++,o:r.o,d:r.d,via:r.via,al:r.al,m:r.m,h:y,ds:127,gt:-1,pt:-1,st:'in',arr:proxima(y,127,G.t+5),dep:0,sv:[0,0,0],out:[],n:0,late:0});n++}});return n}
// regionais que param se este acordo acabar: era a última rota até o principal do estado
function outroPai(x,k,fora){return EST[x.d].filter(function(p){return p!==k&&G.rt.some(function(y){return y!==fora&&y.o===x.o&&y.d===p})})[0]}
function doPai(r){var k=r.d;if(G.rt.some(function(x){return x!==r&&x.o===r.o&&x.d===k})||G.air[k]&&temRota(k,r.o))return [];return G.rt.filter(function(x){return x.o===r.o&&x.via===k&&EST[x.d]&&EST[x.d].indexOf(k)>=0})}
function presos(r){return r?doPai(r).filter(function(x){return !outroPai(x,r.d,r)}):[]}
function fechar(id){var r=G.rt.filter(function(x){return x.id===id})[0],P=presos(r);if(r)doPai(r).forEach(function(x){var p=outroPai(x,r.d,r);if(p)x.via=p});G.rt=G.rt.filter(function(x){return x.id!==id&&P.indexOf(x)<0})}
// acordos do interior fechados antes da regra: passam a voar pelo aeroporto principal do estado, com o mesmo valor
function peloPrincipal(o){o.rt.forEach(function(r){var P=EST[r.d];if(!P||DIRETO[r.d]||P.indexOf(r.o)>=0||(EST[r.o]&&EST[r.o][0]===P[0])||P.indexOf(r.via)>=0)return;r.via=P.filter(function(p){return o.rt.some(function(x){return x.o===r.o&&x.d===p})})[0]||P[0]});return o}
function servir(r,i){if(taxia(r))return false;if(r.st!=='gate'||r.sv[i])return false;r.sv[i]=G.t+GRP[gr(r)].sd[i];var c=GRP[gr(r)].sv/3;din(r.o,-c);return true}
function din(k,v){G.money+=v;G.day+=v;if(G.air[k])G.air[k].day+=v}
function pronto(r){return r.st==='gate'&&r.sv.every(function(s){return s&&s<=G.t})}
function pontos(k,p){if(G.air[k]){var a=nivel(k);G.air[k].pts=Math.max(0,G.air[k].pts+p);var b=nivel(k);if(b>a)ev('nivel',{k:k,n:b});if(b<a)ev('cai',{k:k,n:b})}
 else if(p>0){var n=PORTE[AP[k][5]].pts,x=G.pp[k]||0;G.pp[k]=x+p;if(x<n&&x+p>=n)ev('pontos',{k:k})}}
function liberar(r){if(!pronto(r)||CLIMA.fechada(r.o))return null;var g=GRP[gr(r)],at=atrasado(r),v=valor(r,at),dv=r.dv;
 din(r.o,v);if(dv&&G.air[dv.k])din(dv.k,v);r.dv=null;r.n++;if(at){r.late++;pontos(r.o,-g.pt)}else{pontos(r.o,g.pt);pontos(r.d,g.pt)}
 r.out.push([G.t,G.t+dur(r)]);r.sg=typeof PATIO!=='undefined'&&!FORA&&PATIO.ve(r.o)?{g:r.gt,t:G.t+8*ritmo()}:PUSH&&!G.air[r.o].mgr?{g:r.gt,t:G.t+PUSH}:null;r.st='in';r.gt=-1;r.arr=proxima(r.h,r.ds,Math.max(r.arr,G.t));r.sv=[0,0,0];
 ev('saiu',{r:r,v:v,late:at,dv:dv});return v}
// quanto falta de cada serviço (0 a 1)
function prog(r,i){var s=r.sv[i];return s?Math.min(1,Math.max(0,1-(s-G.t)/GRP[gr(r)].sd[i])):0}
// avião que precisa do jogador agora
function precisa(r){return r.st==='fila'?!G.air[r.o].mgr&&semPortao(r)&&semDono(r).length>0:r.st==='gate'&&!taxia(r)&&!G.air[r.o].mgr&&(pronto(r)&&!CLIMA.fechada(r.o)||r.sv.some(function(s){return !s}))}
// próximo momento em que o jogador terá algo a fazer
function proximo(){var n=null;G.rt.forEach(function(r){if(G.air[r.o].mgr)return;var t=r.st==='fila'?0:r.st==='in'?(livres(r.o).length?r.arr:0):Math.max.apply(null,r.sv.concat(r.tx||0));if((r.st==='fila'||r.st==='gate'&&t<=G.t)&&CLIMA.fechada(r.o))t=CLIMA.abre(r.o);if(t>G.t&&(n===null||t<n))n=t});return n}
// tempo que passou com o jogo fechado, na velocidade normal: só os gerentes trabalham
// contratar paga o dia na hora; à meia-noite paga o seguinte. Ligar e desligar no mesmo dia não cobra de novo
function gerente(k,on){var a=G.air[k],d=Math.floor(G.t/DIA);if(!on){a.mgr=false;return 0}a.mgr=true;if(a.pg===d)return 0;var v=salario(k);if(G.money<v){a.mgr=false;return -v}din(k,-v);a.pg=d;return v}
function temGerente(){return donos().some(function(k){return G.air[k].mgr})}
function fora(min){min=Math.min(3*DIA,min);if(min<2)return null;var a=G.money;FORA=true;for(var i=0;i<min;i++)passo(1);FORA=false;EV=[];G.rt.forEach(function(r){if(r.st!=='in'&&!G.air[r.o].mgr)r.dep=Math.max(r.dep,G.t+GRP[gr(r)].tat)});return {min:Math.floor(min),v:G.money-a}}
function salario(k){var n=donos().filter(function(x){return G.air[x].mgr}).length;return Math.round(PORTE[AP[k][5]].ger*(1+.1*(Math.max(1,n)-1)))}
function requis(k){var P=PORTE[AP[k][5]];return {P:P,rota:G.rt.some(function(r){return r.d===k}),pts:G.pp[k]||0,st:Math.max.apply(null,donos().map(nivel)),
 get ok(){return this.rota&&this.pts>=P.pts&&this.st>=P.st&&G.money>=P.pr}}}
function comprar(k){if(G.air[k]||!requis(k).ok)return false;var P=PORTE[AP[k][5]];G.money-=P.pr;G.air[k]={g:3,pts:0,mgr:false,paid:P.pr,day:0,last:0,sale:null,pend:null};delete G.pp[k];G.best=Math.max(G.best,donos().length);ev('comprou',{k:k});return true}
function comprarPortao(k){var a=G.air[k],p=precoPortao(k);if(a.g>=portMax(k)||G.money<p)return false;G.money-=p;a.paid+=p;a.g++;ev('portao',{k:k});return true}
function refVenda(k){return G.air[k].paid*(.3+.1*nivel(k))}
function vender(k,on){if(on&&donos().length<2)return false;G.air[k].sale=on?{next:G.t+DIA*(.3+Math.random()*.5),of:[]}:null;return true}
function pedir(k,i){var o=G.air[k].sale.of[i];if(!o||o.up)return;if(Math.random()<BUY[o.b].up){o.up=1;o.v=Math.round(o.v*1.1/1e4)*1e4;return true}G.air[k].sale.of.splice(i,1);return false}
function aceitar(k,i){var a=G.air[k],o=a.sale.of[i];if(BUY[o.b].pay){a.pend={b:o.b,v:o.v,due:G.t+BUY[o.b].pay*DIA};a.sale=null;return 'pend'}sair(k,o.v);return 'ok'}
function sair(k,v){G.money+=v;delete G.air[k];G.rt=G.rt.filter(function(r){return r.o!==k&&(r.via!==k||(EST[r.d]&&EST[r.d].indexOf(k)>=0&&temRota(r.o,k)))});ev('vendeu',{k:k,v:v})}
function virada(){donos().forEach(function(k){var a=G.air[k];if(a.mgr){din(k,-salario(k));a.pg=Math.floor(G.t/DIA)}});
 donos().forEach(function(k){var a=G.air[k];a.last=a.day;a.day=0});
 G.hist.push(Math.round(G.day));if(G.hist.length>30)G.hist.shift();G.day=0;
 if(G.money<0&&!FORA){G.neg++;ev('neg',{n:G.neg});if(G.dif==='dificil'&&G.neg>=7){G.over=true;ev('fim')}}else if(!FORA)G.neg=0;
 ev('dia')}
// atraso de temporal não conta: vale enquanto chove forte, logo depois e até a fila que ele deixou acabar (no máximo 16 horas)
var TEMP={};function atrasado(r){return G.t-r.dep>DIF[G.dif].tol&&!perdao(r.o)}
function perdao(k){if(FORA)return 0;var x=TEMP[k];if(CLIMA.perdoa(k)){TEMP[k]={g:G.cl,t:G.t};return 1}if(!x||x.g!==G.cl||G.t<x.t||G.t-x.t>960)return 0;if(G.rt.some(function(r){return r.o===k&&(r.st==='fila'||r.st==='gate'&&(taxia(r)||G.t>r.dep-5))}))return 1;delete TEMP[k];return 0}
function passo(dt){if(!G||G.over)return;var d0=Math.floor(G.t/DIA);G.t+=dt;if(Math.floor(G.t/DIA)>d0)virada();var novos=[];if(!FORA)for(var ko in G.air)perdao(ko);
 for(var i=0;i<G.rt.length;i++){var r=G.rt[i];
  if(r.out.length&&r.out[0][1]<=G.t)r.out.shift();
  if(r.st==='fila'&&!r.dv&&desvia(r))continue;
  if(r.st==='in'){if(G.t>=r.arr){if(desvia(r))continue;r.st='fila';r.gt=-1;r.fi=G.t;r.dep=r.arr+GRP[gr(r)].tat;novos.push(r)}}
  else if(r.st==='gate'&&G.air[r.o].mgr){for(var j=0;j<3;j++)if(!r.sv[j]&&G.t>=r.in+3+j*2)servir(r,j);if(pronto(r)&&(G.t>=r.dep||fila(r.o).length))liberar(r)}}
 var fl={};G.rt.forEach(function(r){if(r.st==='fila')fl[r.o]=1});for(var fk in fl)aloca(fk);novos.forEach(function(r){if(r.st==='fila'&&!G.air[r.o].mgr)ev('fila',{r:r})});
 donos().forEach(function(k){var a=G.air[k],s=a.sale;if(a.t3&&!a.t3v&&!FORA&&G.t>=a.t3){a.t3v=1;ev('t3',{k:k})}
  if(a.pend&&G.t>=a.pend.due){var p=a.pend;a.pend=null;if(Math.random()<.2)ev('desistiu',{k:k,b:p.b});else if(donos().length>1)sair(k,p.v);return}
  if(!s)return;s.of=s.of.filter(function(o){return o.exp>G.t});
  if(G.t>=s.next){s.next=G.t+DIA*[5,4,3,2][nivel(k)-1]*(.8+Math.random()*.4);var L=[];BUY.forEach(function(b,n){if(b.ok(k)&&!s.of.some(function(o){return o.b===n}))L.push(n)});
   if(L.length){var n=L[Math.floor(Math.random()*L.length)],b=BUY[n];s.of.push({b:n,v:Math.round(refVenda(k)*(b.lo+Math.random()*(b.hi-b.lo))/1e4)*1e4,exp:G.t+b.d*DIA,up:0});ev('oferta',{k:k,b:n})}}})}
