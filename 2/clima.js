// Departure II · clima. As nuvens nascem, andam com o vento e somem; chove no aeroporto quando uma passa em cima dele.
// Tudo sai da semente do jogo e do relógio: a mesma hora mostra sempre a mesma chuva, no mapa e no pátio.
var CLIMA=(function(){
 var NOMES=['','Leve','Moderada','Intensa','Extrema'],TH=[.34,.56,.78,1.02],RAIO=111.3,dias={},base=null,cacheK={},semD=null;
 function sem(a,b){var x=((G.cl||1)%65521*7919+(a+11)*104729+b*1299709)%2147483647;x=x<1?x+2147483646:x;for(var i=0;i<3;i++)x=x*48271%2147483647;return function(){x=x*48271%2147483647;return x/2147483647}}
 function hz(i,j,s){var x=Math.sin(i*127.1+j*311.7+s*74.7)*43758.5453;return x-Math.floor(x)}
 function vn(x,y,s){var i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return (hz(i,j,s)*(1-u)+hz(i+1,j,s)*u)*(1-v)+(hz(i,j+1,s)*(1-u)+hz(i+1,j+1,s)*u)*v}
 // força da nuvem num ponto dela, em km a partir do centro; q: hora em horas, para a forma ir mudando
 function ponto(n,u,v,q){var e=u*u/(n.a*n.a)+v*v/(n.b*n.b);if(e>3.4)return 0;var k=n.esc,z=vn(u/k+q*.5,v/k,n.s)*.52+vn(u/k*2.4,v/k*2.4+q*.8,n.s+7)*.31+vn(u/k*5,v/k*5,n.s+13)*.17;return Math.exp(-e*.8)*(-.42+2.05*z)}
 function env(n,t){var x=(t-n.t0)/n.vida;return x<=0||x>=1?0:Math.min(1,x/n.sobe,(1-x)/n.sobe)}
 function nuvem(R,la,lo,rumo,kmh,t,vida,a,b,pico,quando,desvio){var c=Math.cos(la*Math.PI/180),dx=Math.sin(rumo),dy=Math.cos(rumo),v=kmh/60,L=quando*vida*v;
  return {t0:t-quando*vida,vida:vida,a:a,b:b,p:pico,s:Math.floor(R()*9999),esc:Math.max(48,Math.min(72,b*.62)),sobe:.24,la:la+(-dy*L-dx*desvio)/RAIO,lo:lo+(-dx*L+dy*desvio)/RAIO/c,vx:dx*v,vy:dy*v,lx:0,ly:0,rumo:rumo}}
 function doDia(d){if(semD!==G.cl){semD=G.cl;dias={};cacheK={}}if(dias[d])return dias[d];if(!base)base=Object.keys(AP).filter(function(k){return AP[k][5]>=1});
  var R=sem(d,1),L=[],i,n,k,la,lo,h;
  // pancadas: mais no calor da tarde de cada lugar, andando com o vento de lá
  for(i=0;i<Math.round(base.length*.16);i++){k=base[Math.floor(R()*base.length)];la=AP[k][0];lo=AP[k][1];h=R()<.72?13+R()*6.5:R()*24;h-=(lo+43)/15;var t=d*DIA+h*60,w=typeof PATIO!=='undefined'?PATIO.vento(k,t).g:100;n=nuvem(R,la,lo,(w+180+(R()-.5)*50)*Math.PI/180,28+R()*24,t,190+R()*230,170+R()*170,0,.8+.42*Math.pow(R(),1.3),.35+R()*.3,(R()-.5)*420);n.b=n.a*(.55+R()*.4);n.esc=52+R()*22;n.lx=Math.sin(R()*3);n.ly=Math.sqrt(1-n.lx*n.lx);L.push(n)}
  // chuva fraca e larga, mais comum na América do Sul: molha, mas nunca fecha a pista
  for(i=0;i<Math.round(base.length*.13);i++){var sul=i%2;la=sul?-32+R()*34:0;lo=sul?-68+R()*30:0;if(!sul){k=base[Math.floor(R()*base.length)];la=AP[k][0];lo=AP[k][1]}n=nuvem(R,la,lo,(la<-20?40+R()*50:240+R()*60)*Math.PI/180,22+R()*18,d*DIA+R()*DIA,420+R()*500,240+R()*230,0,.56+R()*.2,.4+R()*.2,(R()-.5)*300);n.b=n.a*(.5+R()*.4);n.esc=60+R()*30;n.lx=Math.sin(R()*3);n.ly=Math.sqrt(1-n.lx*n.lx);L.push(n)}
  // frente fria: sobe do Sul para o Nordeste e passa por uma cidade de cada vez
  if(R()<.3){n=nuvem(R,-27.6,-48.8,(40+R()*9)*Math.PI/180,44+R()*12,d*DIA+R()*DIA,2400,520,150+R()*50,.9+R()*.25,.42,(R()-.5)*260);n.sobe=.12;n.lx=Math.sin(n.rumo+Math.PI/2);n.ly=Math.cos(n.rumo+Math.PI/2);L.push(n)}
  // linhas de chuva no resto do mundo: nos trópicos vão para oeste, fora deles para leste
  for(i=0;i<Math.round(base.length/22);i++){k=base[Math.floor(R()*base.length)];la=AP[k][0];lo=AP[k][1];if(la<-15&&lo>-65&&lo<-35)continue;var tr=Math.abs(la)<20,ru=tr?(255+R()*30):la>0?60+R()*40:60-R()*30;n=nuvem(R,la,lo,ru*Math.PI/180,34+R()*20,d*DIA+R()*DIA,700+R()*700,300+R()*200,110+R()*60,.8+R()*.3,.3+R()*.4,(R()-.5)*300);n.sobe=.16;n.lx=Math.sin(n.rumo+Math.PI/2);n.ly=Math.cos(n.rumo+Math.PI/2);L.push(n)}
  return dias[d]=L}
 function ativas(t){var d=Math.floor(t/DIA),L=[];for(var i=-2;i<=1;i++)if(d+i>=0)doDia(d+i).forEach(function(n){if(t>n.t0&&t<n.t0+n.vida)L.push(n)});if(Object.keys(dias).length>12)Object.keys(dias).forEach(function(x){if(+x<d-3)delete dias[x]});return L}
 function onde(n,t){var h=t-n.t0,c=Math.cos(n.la*Math.PI/180);return [n.la+n.vy*h/RAIO,n.lo+n.vx*h/RAIO/c]}
 function forca(k,t){if(!G||!AP[k])return 0;if(semD!==G.cl){semD=G.cl;dias={};cacheK={}}var m=Math.floor(t),id=k+m;if(cacheK[id]!==undefined)return cacheK[id];if(++forca.n>4000){cacheK={};forca.n=0}
  var la=AP[k][0],lo=AP[k][1],f=0,c=Math.cos(la*Math.PI/180);ativas(m).forEach(function(n){var o=onde(n,m),dx=(lo-o[1])*RAIO*c,dy=(la-o[0])*RAIO;if(Math.abs(dx)>n.a*2.2||Math.abs(dy)>n.a*2.2)return;f=Math.max(f,n.p*env(n,m)*ponto(n,dx*n.lx+dy*n.ly,dx*n.ly-dy*n.lx,(m-n.t0)/60))});return cacheK[id]=f}
 forca.n=0;
 // 0 seco a 4 extrema, contínuo, para o cinza e a névoa entrarem aos poucos
 function grau(f){if(f<=TH[0]*.6)return 0;if(f<TH[0])return (f/TH[0]-.6)/.4;for(var i=1;i<4;i++)if(f<TH[i])return i+(f-TH[i-1])/(TH[i]-TH[i-1]);return 4}
 function nivel(k,t){var f=forca(k,t);for(var i=3;i>=0;i--)if(f>=TH[i])return i+1;return 0}
 // só o miolo da nuvem fecha a pista; alguns minutos de folga antes e depois
 function fechada(k,t){if(FORA)return false;t=t===undefined?G.t:t;for(var i=-7;i<7;i+=2)if(forca(k,t+i)>=TH[3])return true;return false}
 function abre(k){for(var i=1;i<400;i++)if(!fechada(k,Math.floor(G.t)+i))return Math.floor(G.t)+i;return G.t+400}
 // minutos até começar a chover, olhando uma hora e meia à frente
 function vem(k){for(var i=5;i<=90;i+=5)if(forca(k,G.t+i)>=TH[0])return i;return 0}
 // o atraso que a chuva causou não conta contra o jogador
 function perdoa(k){if(FORA)return 0;var t=G.t;return nivel(k,t)>=3||fechada(k,t)||fechada(k,t-20)||fechada(k,t-40)||fechada(k,t-60)||fechada(k,t-85)?1:0}
 return {NOMES:NOMES,TH:TH,ativas:ativas,onde:onde,env:env,ponto:ponto,forca:forca,grau:grau,nivel:nivel,fechada:fechada,abre:abre,vem:vem,perdoa:perdoa}})();
