// Departure II · aeroporto vivo: pista, táxi e pátio em traço, com os aviões do jogo
// O jogo manda: quem está em cada portão, horários e dinheiro ficam em regras.js. Aqui os aviões só andam até onde o jogo diz.
var PATIO=(function(){
var el=function(i){return document.getElementById(i)},on=false,CERTO={},K0='',cv,c,D=1,O_='#F0A857',esq=1,NP=12,MEUS=3,VAG=4,VENDA='',PEDE=null,RSV={},CUR=null,ult=0,ESCALA=1;
// ---- medidas da planta (tela de 393 x 852)
var RX=42,RW=40,TX=104,TW=26,X2=362,PX=210,PD=256,Y0=208,Y1=706,YB=381,YN=0,GY=[266,342,419,495,572,648],R=24,YM=533;
// Galeão: dois terminais em meia-lua, um em cima do outro, num mundo mais alto que a tela (rola para cima e para baixo)
var GAL=false,HW=852,YC=0,MI=914,SX=76,SY=457,PY=457,KP=1,CX=400,CG=[430,868],DG=[236,245,250,250,245,236],ROL=0,VR=0,DED=null,RALVO=null;
// Regional: terminal reto de frente para a pista, quatro vagas e tudo numa tela só. NOVO = um dos dois desenhos novos
var REG=false,NOVO=false,PT=[254,268,660],TNX=231;
// Terminal 3: píer ligado em L ao Terminal 2, com três vagas de cada lado. T3: 0 não tem, 1 em obras, 2 pronto
var T3=0,YP=1250,L3=[1112,1388],X3=[173,243,313],EXR=[],OBQ=-1;
// saídas da pista na altura em que o avião as encontra
function saida(g){var L=EXR.map(vy).sort(function(a,b){return a-b});for(var i=0;i<L.length;i++)if(L[i]>600&&L[i]<Y1&&g.ly<L[i]-40)return L[i];return Y1}
function planta(g,t){t=g==='gal'?t||0:0;if(g===(GAL?'gal':REG?'reg':'')&&t===T3)return;T3=t;GAL=g==='gal';REG=g==='reg';NOVO=GAL||REG;AZP=null;FU=[];HW=T3?1640:GAL?1300:852;Y1=T3?1426:GAL?1090:706;YN=T3?YP:0;YB=GAL?430:381;YC=GAL?649:0;YM=GAL?868:533;SX=GAL?371:REG?345:76;SY=GAL?649:REG?222:457;PY=GAL?540:457;KP=GAL?1.1:REG?1.2:1;MI=Y0+Y1;OBQ=-1;EXR=GAL?[Y0,YB,YC,YM].concat(T3?[YN]:[],[Y1]):[]}
function gate(i,a){var e=i%2===0,L=TIPO[a?a.t:0].L;
 if(GAL&&i>11){var j=i-12,s=j<3?1:-1,X=X3[j%3],N=YP-29*s;return {e:true,t3:1,s:s,N:N,b:-s*Math.PI/2,h:s*Math.PI/2,x:X,y:N-s*L*KP/2,lx:TX,ly:L3[j<3?0:1],qx:X,nx:X,ny:YP-12.5*s}}
 if(GAL){var b=(238.5-(i%6)*23.4)*Math.PI/180,C=Math.cos(b),S=Math.sin(b),cy=CG[i<6?0:1],q=149+L*KP/2,d=DG[i%6];return {e:true,b:b,cy:cy,x:CX+q*C,y:cy+q*S,h:b+Math.PI,lx:TX,ly:cy+d*S,qx:CX+d*C,nx:CX+132.6*C,ny:cy+132.6*S}}
 if(REG)return {e:true,b:Math.PI,h:0,x:TNX-L*KP/2,y:GY[i],ly:GY[i],lx:TX,nx:251.5,ny:GY[i],n:TNX};
 return {e:e,y:GY[i>>1],x:e?204-L/2:262+L/2,n:e?204:262,h:e?0:Math.PI,lx:e?TX:X2}}
// 0 um corredor, 1 dois corredores, 2 três motores, 3 quatro motores, 4 motores na cauda, 5 hélice, 6 quatro motores antigo


function rota(P,r){var L=[],i,ult=null;function pt(x,y){if(ult&&Math.hypot(x-ult[0],y-ult[1])<.01)return;L.push([x,y,ult?L[L.length-1][2]+Math.hypot(x-ult[0],y-ult[1]):0]);ult=[x,y]}
 function reta(a,b){var d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(d/2));for(var k=0;k<=n;k++)pt(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n)}
 var de=P[0];for(i=1;i<P.length;i++){var a=P[i-1],b=P[i],n=P[i+1];if(!n){reta(de,b);break}var d1=Math.hypot(b[0]-a[0],b[1]-a[1]),d2=Math.hypot(n[0]-b[0],n[1]-b[1]),q=Math.min(r,d1/2,i+2<P.length?d2/2:d2),A=[b[0]-(b[0]-a[0])/d1*q,b[1]-(b[1]-a[1])/d1*q],B=[b[0]+(n[0]-b[0])/d2*q,b[1]+(n[1]-b[1])/d2*q];reta(de,A);
  for(var k=1;k<=16;k++){var t=k/16,u=1-t,w=.448;var c1=[A[0]+(b[0]-A[0])*(1-w)/1,A[1]+(b[1]-A[1])*(1-w)],c2=[B[0]+(b[0]-B[0])*(1-w),B[1]+(b[1]-B[1])*(1-w)];pt(u*u*u*A[0]+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t*t*t*B[0],u*u*u*A[1]+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t*t*t*B[1])}de=B}
 L.tam=L[L.length-1][2];return L}
function em(L,s){s=Math.max(0,Math.min(L.tam,s));var a=0,b=L.length-1;while(b-a>1){var m=a+b>>1;if(L[m][2]<=s)a=m;else b=m}var p=L[a],q=L[b],t=(s-p[2])/((q[2]-p[2])||1);var i0=Math.max(0,a-2),i1=Math.min(L.length-1,b+2);return [p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,Math.atan2(L[i1][1]-L[i0][1],L[i1][0]-L[i0][0])]}
function marca(L,f){for(var i=0;i<L.length;i++)if(f(L[i]))return L[i][2];return L.tam}

// ---- vento: escolhe a pista em uso, como no primeiro Departure. De manhã e à noite sopra de 100 graus (pista 10);
// quase toda tarde vira para 280 (pista 28) por algumas horas. O dia e o aeroporto decidem a hora, então é igual ao recarregar
function vento(k,t){var d=Math.floor(t/1440),m=((t%1440)+1440)%1440,h=function(n){var x=(d+3)*7919+n*104729,i;for(i=0;i<k.length;i++)x=(x*31+k.charCodeAt(i))%2147483647;x=x*48271%2147483647;x=x*48271%2147483647;return x/2147483647},a=690+h(1)*210,b=a+150+h(2)*210,v=h(3)>.16&&m>=a&&m<b;return {v:v,g:v?270+Math.round(h(4)*2)*10:90+Math.round(h(5)*3)*10,kt:v?12+Math.round(h(6)*8):6+Math.round(h(7)*7)}}
var VIR=false,TROCA=false,SOCK=null;
function vy(y){return VIR?MI-y:y}
function gc(i,a){var g=gate(i,a);g.y=vy(g.y);if(GAL){g.ly=vy(g.ly);if(VIR)g.h=-g.h}else g.ly=g.y;return g}
// caminho da pista ao portão pela saída que fica na altura E
function vindo(g,E){var L=[[RX,-240],[RX,E],[g.lx,E],[g.lx,g.ly]];if(GAL)L.push([g.qx,g.ly]);L.push([g.x,g.y]);return rota(L,R)}
function TOQ(){return VIR?200:252}
// a troca espera a pista e o táxi esvaziarem; ninguém pousa nem sai do portão enquanto isso
function pista(){var q=vento(K0,G.t).v;TROCA=q!==VIR;if(!TROCA||pistaDe||AVS.some(function(a){return a.st!=='portao'&&a.st!=='espera'}))return;VIR=q;TROCA=false;FUM=[];AVS.forEach(function(a){if(a.st==='portao'){a.y=MI-a.y;if(GAL)a.h=-a.h}});if(vista==='port')aviso('O vento virou. Pista '+(VIR?'28':'10')+' em uso.','bom')}
// ---- tráfego
var AVS=[],portao={},pistaDe=null,filaP=[],T=0,FUM=[],sobe=0,vez='',O_x=0;
function frente(a,dir){return AVS.some(function(b){if(b===a)return false;if(GAL&&b.meio&&(b.st==='final'||b.st==='taxi'&&b.x<98)&&Math.abs(a.x-TX)<8&&a.y>b.meio+90&&a.y<b.meio+132)return true; // dá a vez a quem está saindo da pista
 if(!/taxi|push|sai|fila|corre/.test(b.st))return false;if(b.st==='push'&&a.st!=='push'){var gb=gc(b.g),py=a.y-gb.ly-30;if(Math.abs(a.x-gb.lx)<30&&py>-6&&py<104)return true}var dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>81*KP+a.v*a.v/260||d<1)return false;var q=Math.abs(Math.atan2(Math.sin(Math.atan2(dy,dx)-dir),Math.cos(Math.atan2(dy,dx)-dir)));return q<.85})}
function mover(a,alvo,dt){var ac=alvo>a.v?70:130;a.v+=Math.max(-ac*dt,Math.min(ac*dt,alvo-a.v));a.s+=a.v*dt}
function novoA(r,g){return {id:r.id,r:r,cia:r.al,t:tipo(r.m),n:voo(r),g:g,s:0,v:0,h:Math.PI/2,x:RX,y:-240,sc:1.8,al:0,pr:0,nasc:T}}
function pega(a){p=em(a.L,a.s);a.x=p[0];a.y=p[1];a.h=p[2];return p}var p;
function parado(r){var a=novoA(r,r.gt),g=gc(r.gt,a);a.st='portao';a.x=g.x;a.y=g.y;a.h=g.h;a.sc=a.al=1;a.t0=T-9;portao[r.gt]=a;AVS.push(a);return a}
// o avião entra na fila da pista; some do alto e pousa na vez dele
function chega(r,g){var a=novoA(r,g);a.st='espera';portao[g]=a;AVS.push(a);filaP.push(a);return a}
function descida(a,g){a.L=vindo(g,Y1);a.sx=marca(a.L,function(p){return p[1]>Y1-R-2});a.fora=marca(a.L,function(p){return p[1]>Y1-34&&p[0]>RX+36})}
function encosta(a){var g=gc(a.g,a),r=a.r;a.x=g.x;a.y=g.y;a.h=g.h;a.v=0;a.sc=a.al=1;a.st='portao';a.t0=T;if(pistaDe===a)pistaDe=null;var i=filaP.indexOf(a);if(i>=0)filaP.splice(i,1);
 if(r.st==='gate'&&r.gt===a.g){r.tx=0;var ex=(G.t-r.in)-13*ritmo()-(a.ex||0);if(ex>0)r.dep+=ex;if(!G.air[K0].mgr)SOM.fx('ding',.25)}}
// acerta os aviões da tela com o jogo
function acerta(){var A=G.air[K0],vivos={};MEUS=A.g;VAG=portMax(K0);VENDA=A.g<VAG?fm(precoPortao(K0)):'';RSV={};
 G.rt.forEach(function(r){if(r.o!==K0)return;vivos[r.id]=r;
  if(r.st==='gate'){var a=AVS.filter(function(x){return x.r===r&&!x.vai})[0];
   if(!a){if(portao[r.gt])return;a=G.t-r.in<Math.max(1,ritmo()*2)?chega(r,r.gt):parado(r)}
   if(a.g!==r.gt){if(a.st==='espera'||a.st==='final'){if(portao[a.g]===a)delete portao[a.g];a.g=r.gt;portao[r.gt]=a;if(a.L)descida(a,gc(a.g,a))}}
   if(a.st!=='portao'){if(T-a.nasc>(T3?420:240)&&a.st==='espera')encosta(a);else r.tx=G.t+ritmo()*.5}}
  else if(r.pt>=0&&r.pt<A.g)RSV[r.pt]=r});
 AVS.forEach(function(a){if(a.vai)return;var r=a.r,ok=vivos[a.id]===r;if(ok&&r.st==='gate')return;
  // pouso anunciado que o jogo ainda não confirmou
  if(ok&&!a.saiu&&(a.st==='espera'||a.st==='final')&&a.pre&&!(r.dv&&G.t<r.dv.c)&&(r.st==='in'&&r.arr>=G.t-1||r.st==='fila'&&r.pt===a.g))return;
  if(a.st==='portao'){a.vai=a.quer=1}else if(a.st==='espera'){a.morto=1;var i=filaP.indexOf(a);if(i>=0)filaP.splice(i,1);if(portao[a.g]===a)delete portao[a.g]}else a.dep_=1});
 // enquanto o avião não sai do portão, o jogo não põe outro no lugar
 AVS.forEach(function(a){if(a.vai&&(a.st==='portao'||a.st==='push')&&vivos[a.id]===a.r)a.r.sg={g:a.g,t:G.t+ritmo()*.6}})}
function livre0(a,g){var livre=!AVS.some(function(b){return b.st==='portao'&&b.pede&&b.pede<a.pede&&gc(b.g).e===g.e})&&!AVS.some(function(b){return b!==a&&/taxi|push|sai|fila|corre/.test(b.st)&&Math.abs(b.x-g.lx)<52&&b.y>g.y-74&&b.y<g.y+215||b!==a&&b.meio&&/final|taxi/.test(b.st)&&g.e});if(livre)livre=!AVS.some(function(b){var q=gc(b.g);return b!==a&&b.st==='push'&&q.e===g.e&&Math.abs(q.y-g.y)<120});if(livre&&g.y>600)livre=!AVS.some(function(b){return b!==a&&(b.st==='final'||b.st==='taxi'&&b.y>Y1-94)});return livre}
// Galeão: todos usam o mesmo táxi, sempre no mesmo sentido. Só recua quem não encontra ninguém no táxi, nas guias vizinhas nem saindo da pista ali perto
function livreG(a,g){return !AVS.some(function(b){if(b===a)return false;var q=gc(b.g),d=Math.abs(q.ly-g.ly);
 if(b.st==='portao')return b.pede&&b.pede<a.pede&&d<300;
 if(b.st==='final'){var z=b.meio||Y1,w=saida(q);return g.ly>z-175&&g.ly<z+112||d<105||!b.meio&&g.ly>w-175&&g.ly<w+112}
 if(b.st==='push')return d<150;
 if(b.st==='taxi')return d<105&&(b.x>130||q.ly<=g.ly)&&b.y<g.ly+230||b.x<156&&b.y>g.ly-80&&b.y<g.ly+230;
 return /sai|fila|corre/.test(b.st)&&Math.abs(b.x-g.lx)<52&&b.y>g.ly-80&&b.y<g.ly+230})}
function anda(dt){T+=dt;pista();
 // a pista é de um avião por vez; quem chega e quem sai se revezam
 var FE=CLIMA.fechada(K0);if(pistaDe)LIVRE=T;if(FE)AVS.forEach(function(a){if(a.st==='espera')a.nasc=T});
 if(!pistaDe&&filaP.length&&!FE&&T-LIVRE>=(CLIMA.nivel(K0,G.t)>2?3.5:0)){var sai=filaP.filter(function(a){return a.st==='fila'})[0],che=filaP.filter(function(a){return a.st==='espera'})[0],preso=GAL&&AVS.some(function(a){return a.st==='portao'&&a.quer&&a.pede&&T-a.pede>30}),e=TROCA||preso?sai:sai&&(!che||vez!=='sai')?sai:che||sai;if(e){filaP.splice(filaP.indexOf(e),1);pistaDe=e;vez=e===sai?'sai':'che';if(e===sai){e.st='corre';e.par=0}else{e.st='final';descida(e,gc(e.g,e));e.v=190;e.s=TOQ()+240-190*4*MV;if(!G.air[K0].mgr&&!salto)SOM.tocou(e.r)}}}
 AVS.forEach(function(a){var g=gc(a.g,a),r=a.r;
  if(a.st==='final'){var y=-240+a.s,toque=TOQ();if(y<toque){a.v=190;a.sc=1+.85*Math.pow(Math.max(0,Math.min(1,(toque-y)/(toque+240))),.9);a.al=Math.max(0,Math.min(1,a.s/60))}else{if(!a.dec&&a.y>330){a.dec=1;var E=GAL?saida(g):YM,AB=T3?130:9999;if(g.e&&(GAL?E<Y1:g.ly<E)&&!AVS.some(function(b){return b!==a&&(/taxi|sai|fila/.test(b.st)&&b.x<150&&b.y>E-95&&b.y<E+AB||b.st==='push'&&gc(b.g).e&&gc(b.g).ly>E-125&&gc(b.g).ly<E+AB)})){a.meio=E;a.L=vindo(g,E);a.sx=marca(a.L,function(p){return p[1]>E-R-2});a.fora=marca(a.L,function(p){return p[1]>E-30&&p[0]>RX+36})}}if(!a.tq){a.tq=T;FUM.push([RX,y,T])}a.sc=a.al=1;var falta=a.sx-a.s;a.v=Math.max(52,Math.min(a.v,Math.sqrt(52*52+2*42*Math.max(0,falta-20))))}a.s+=a.v*dt;pega(a);if(a.s>=a.fora){pistaDe=null;a.st='taxi'}}
  else if(a.st==='taxi'){pega(a);var fim=a.L.tam-a.s;mover(a,(GAL?fim>70:Math.abs(a.y-g.y)>3)&&frente(a,p[2])?0:Math.min(82,Math.max(7,fim*1.5)),dt);pega(a);if(fim<.6)encosta(a)}
  else if(a.st==='portao'){a.pr=a.vai?1:(prog(r,0)+prog(r,1)+prog(r,2))/3;if(a.vai)a.te=(a.te||0)+dt/1.5;if(a.quer&&T-a.t0>.6&&a.te>=1&&!TROCA){if(!a.pede)a.pede=T;var livre=GAL?livreG(a,g):livre0(a,g);if(livre){a.st='push';a.L=rota(GAL?[[g.x,g.y],[g.qx,g.ly],[g.lx,g.ly],[g.lx,g.ly+30]]:[[g.x,g.y],[g.lx,g.y],[g.lx,g.y+30]],R);a.s=0;a.v=0;a.quer=0}}}
  else if(a.st==='push'){pega(a);mover(a,Math.min(GAL?40:30,Math.max(5,(a.L.tam-a.s)*1.6)),dt);pega(a);a.h+=Math.PI;if(a.L.tam-a.s<.5){a.st='sai';a.v=0;a.esp=T+1.9;if(portao[a.g]===a)delete portao[a.g];if(r.sg&&r.sg.g===a.g)r.sg=null;a.L=rota([[g.lx,g.ly+30],[g.lx,Y0],[RX,Y0],[RX,GAL?HW+260:1100]],R);a.s=0;a.hold=g.e?marca(a.L,function(q){return q[1]<=Y0+66}):marca(a.L,function(q){return q[0]<=178})}}
  else if(a.st==='sai'||a.st==='fila'){if(T>a.esp){pega(a);var f=a.hold-a.s;if(a.st==='sai'&&f<46&&filaP.indexOf(a)<0){filaP.push(a);a.st='fila'}mover(a,frente(a,p[2])?0:Math.min(82,Math.max(0,(f-.5)*1.6)),dt);pega(a)}}
  else if(a.st==='corre'){pega(a);if(!a.al2)a.al2=marca(a.L,function(q){return q[0]<RX+.6&&q[1]>Y0+R})+6;if(a.s<a.al2&&!a.par){mover(a,Math.min(50,Math.max(6,(a.al2-a.s)*1.6)),dt);if(a.al2-a.s<1){a.par=T;a.v=0;if(!G.air[K0].mgr&&!salto)SOM.ronco()}}else if(T-a.par>1.1){a.v+=(62+a.v*.28)*dt;a.s+=a.v*dt;var ar=GAL?700:560;if(a.y>ar)a.sc=1+Math.min(1,(a.y-ar)/330)*.85;if(a.y>450&&pistaDe===a)pistaDe=null}pega(a);var fa=GAL?HW-100:780;if(a.y>fa)a.al=Math.max(0,1-(a.y-fa)/160);if(a.y>fa+170)a.morto=1}});
 AVS=AVS.filter(function(a){if(a.morto&&pistaDe===a)pistaDe=null;return !a.morto})}
var MV=1;
// ---- dia e noite: o dia é o mesmo desenho com as cores invertidas
var DIA=false,FORTE=0,NOI=null,FU=[],c2=null,cv2=null,AZP=null;
var DC={'#2B241A':'#E9D3AC','#2F2719':'#F6E9D0','#0B0C0E':'#E6DAC2','#101113':'#D9CBAF','#17181B':'#F3EADA','#26221D':'#FCF7EC','#1A1A1C':'#F5EDDE','#151618':'#CFC0A3','#1C1D20':'#D8CAAF','#14120F':'#FFF9EC','#241F18':'#E9D3AC','#3A2F20':'#F8EBD2','#5A4426':'#A9743A','#8A673A':'#D9AC6E','#FFD9A3':'#7A4A16',
'#FFE0B0':'#8A6840','#D08F48':'#4E3820','#B5763A':'#3F2C18','#EDAE66':'#755432','#FFF0D8':'#1D140B','#8A6036':'#6E5030','#C98B4B':'#4A3520','#FFF3DF':'#D3A873','#FFDCA8':'#A07748','#B87B3E':'#3A2815','#FFF4E2':'#1D140B','#8F5E2D':'#E3B877','#1B1712':'#F6E4C2',
'#1E1C1A':'#F7F0E2','#1C2620':'#E3F1DF','#7ADB92':'#2E8B4A','#4A3A25':'#EFD9B4','#0D0D0E':'#FBF6EA','#33291B':'#F1E0C0','#2A221A':'#F1E0C0','#12110F':'#FFFBF2','#1A1713':'#FFF8EA','#1A1816':'#EFE5D2','#FFC274':'#C4700E','#FFE2B4':'#4A2D0C','#BDF0C2':'#1F6B36','#FFF4DE':'#FFFDF6','#F1E3BF':'#FFFDF8','#000000':'#5A3A14'};
function Z(h){return DIA&&DC[h]||h}
// luzes azuis: só na borda de verdade do táxi, a distâncias iguais
function azuis(P){return AZP||(AZP=contorno(P))}
function contorno(P){var E=TW/2+1.1,C=P.map(function(l){return rota(l,R)}),pts=[],S=[];C.forEach(function(q){for(var i=1;i<q.length;i++){var a=q[i-1],b=q[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.5));for(var k=0;k<n;k++)S.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,Math.atan2(b[1]-a[1],b[0]-a[0])])}});
 function dentro(x,y){if(x<RX+RW/2+5||(GAL?x>90&&x<345.8&&y>Y0-13.8&&y<Y1+13.8:REG?x>90&&x<PT[1]&&y>PT[0]-24&&y<PT[2]+24:x>TX&&x<X2&&y>Y0&&y<Y1))return true;for(var i=0;i<S.length;i++)if(Math.hypot(S[i][0]-x,S[i][1]-y)<E-.35)return true;return false}
 S.forEach(function(s){[-1,1].forEach(function(d){var x=s[0]-Math.sin(s[2])*E*d,y=s[1]+Math.cos(s[2])*E*d;if(!dentro(x,y)&&!pts.some(function(p){return Math.hypot(p[0]-x,p[1]-y)<1.3}))pts.push([x,y])})});
 // encadeia os pontos em contornos e reparte por igual
 var out=[];while(pts.length){var ch=[pts.pop()],ok=true;while(ok){ok=false;[0,1].forEach(function(f){var e=f?ch[0]:ch[ch.length-1],m=4.5,k=-1;pts.forEach(function(p,i){var h=Math.hypot(p[0]-e[0],p[1]-e[1]);if(h<m){m=h;k=i}});if(k>=0){var p=pts.splice(k,1)[0];f?ch.unshift(p):ch.push(p);ok=true}})}
  if(ch.length<8)continue;var a=ch[0],z=ch[ch.length-1],fe=Math.hypot(a[0]-z[0],a[1]-z[1])<6;if(fe)ch.push(a);var D_=[0];for(var i=1;i<ch.length;i++)D_.push(D_[i-1]+Math.hypot(ch[i][0]-ch[i-1][0],ch[i][1]-ch[i-1][1]));var L=D_[D_.length-1],n=Math.max(2,Math.round(L/17));for(var k=0;k<(fe?n:n+1);k++){var t=L*k/n,q=0;while(q<D_.length-1&&D_[q]<t)q++;var u=q?(t-D_[q-1])/(D_[q]-D_[q-1]||1):0,o=ch[Math.max(0,q-1)],w=ch[q];out.push([o[0]+(w[0]-o[0])*u,o[1]+(w[1]-o[1])*u])}}
 return out.filter(function(p,i){return !out.some(function(q,j){return j<i&&Math.hypot(p[0]-q[0],p[1]-q[1])<9})})}
// ---- desenho fixo
var ouro=function(a){return DIA?'rgba(138,84,24,'+Math.min(1,a<.3?a*1.7:a)+')':'rgba(240,168,87,'+a+')'},creme=function(a){return DIA?'rgba(62,40,18,'+Math.min(1,a<.3?a*1.5:a)+')':'rgba(255,233,200,'+a+')'},FT=' Roboto,"Helvetica Neue",Arial,sans-serif';
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function txt(x,t,a,b,s,cor,rot,al){x.save();x.translate(a,b);if(rot)x.rotate(rot);x.font=s+FT;x.fillStyle=cor;x.textAlign=al||'center';x.textBaseline='middle';x.fillText(t,0,0);x.restore()}
// texto técnico, com respiro entre as letras
function leg(x,t,a,b,cor,rot,s){x.save();x.translate(a,b);if(rot)x.rotate(rot);x.font='500 '+(s||6.5)+'px'+FT;x.fillStyle=cor;x.textBaseline='middle';x.textAlign='left';var e=1.5,w=-e,i;for(i=0;i<t.length;i++)w+=x.measureText(t[i]).width+e;var p=-w/2;for(i=0;i<t.length;i++){x.fillText(t[i],p,0);p+=x.measureText(t[i]).width+e}x.restore()}
function ln(x,L,cor,w,d){x.strokeStyle=cor;x.lineWidth=w;x.setLineDash(d||[]);x.beginPath();L.forEach(function(l){x.moveTo(l[0],l[1]);for(var i=2;i<l.length;i+=2)x.lineTo(l[i],l[i+1])});x.stroke();x.setLineDash([])}
function base(){if(NOVO)return baseG();var fundo=FU[+DIA]=document.createElement('canvas');fundo.width=cv.width;fundo.height=cv.height;var x=fundo.getContext('2d'),i,k,L,g;x.scale(D,D);x.lineJoin='round';
 var A=RX-RW/2,B=RX+RW/2,F=[];
 x.fillStyle=Z('#0B0C0E');x.fillRect(0,0,393,852);
 // gramado: hachura muito fina
 L=[];for(i=-852;i<393;i+=5)L.push([i,852,i+852,0]);ln(x,L,ouro(.05),.45);
 // caminhos do pavimento
 var P=[[[RX,Y1],[X2,Y1],[X2,Y0],[RX,Y0]],[[TX,Y1-2],[TX,Y0+2]],[[RX,Y1-60],[RX,Y1],[TX+20,Y1]],[[RX,Y0+60],[RX,Y0],[TX+20,Y0]],[[TX,Y1-60],[TX,Y1],[RX+20,Y1]],[[TX,Y0+60],[TX,Y0],[RX+20,Y0]],[[RX,YM-60],[RX,YM],[TX,YM],[TX,YM-60]],[[RX+20,YM],[TX,YM],[TX,YM+60]],[[RX,YB+60],[RX,YB],[TX,YB],[TX,YB+60]],[[RX+20,YB],[TX,YB],[TX,YB-60]]];
 function linha(l,r){var q=rota(l,r||R);x.beginPath();q.forEach(function(p,n){n?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});x.stroke()}
 function patio(e){rr(x,TX-e,Y0-e,X2-TX+2*e,Y1-Y0+2*e,R+e);x.fill()}
 // acostamento, borda dupla e asfalto, sempre do mesmo caminho para as linhas não se cruzarem
 [[9,Z('#101113')],[8.2,ouro(.2)],[7.4,Z('#101113')],[2.2,ouro(.95)],[0,Z('#17181B')]].forEach(function(e){x.lineCap='butt';x.lineWidth=TW+e[0];x.strokeStyle=x.fillStyle=e[1];P.forEach(function(l){linha(l)});patio(TW/2+e[0]/2)});
 // pátio de concreto com juntas
 var ax=TX+TW/2+2,aw=X2-TX-TW-4,ay=Y0+TW/2+2,ah=Y1-Y0-TW-4;g=x.createRadialGradient(233,463,20,233,463,300);g.addColorStop(0,Z('#26221D'));g.addColorStop(1,Z('#1A1A1C'));rr(x,ax,ay,aw,ah,12);x.fillStyle=g;x.fill();
 x.save();x.clip();L=[];for(i=ax;i<ax+aw;i+=14.1)L.push([i,ay,i,ay+ah]);for(i=ay;i<ay+ah;i+=14.17)L.push([ax,i,ax+aw,i]);ln(x,L,creme(.05),.5);x.restore();rr(x,ax,ay,aw,ah,12);x.strokeStyle=ouro(.32);x.lineWidth=.6;x.stroke();
 // pista
 g=x.createLinearGradient(A,0,B,0);g.addColorStop(0,Z('#151618'));g.addColorStop(.5,Z('#1C1D20'));g.addColorStop(1,Z('#151618'));
 x.fillStyle=Z('#101113');x.fillRect(A-7,0,RW+7,852);ln(x,[[A-7,0,A-7,852]],ouro(.2),.5);
 x.fillStyle=g;x.fillRect(A,0,RW,852);
 // marcas de borracha onde os aviões tocam
 [-5.5,5.5].forEach(function(d){g=x.createLinearGradient(0,150,0,470);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.3,DIA?'rgba(70,46,20,.16)':'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(RX+d-2.5,150,5,320)});
 L=[[A,0,A,852]];var bo=[0,Y0,YB,YM,Y1,852],vz=TW/2+1;for(i=0;i<5;i++)L.push([B,bo[i]+(i?vz+9:0),B,bo[i+1]-(i<4?vz+9:0)]);ln(x,L,ouro(.95),1.1);
 L=[[A+3,0,A+3,852]];for(i=0;i<5;i++)L.push([B-3,bo[i]+(i?vz+12:0),B-3,bo[i+1]-(i<4?vz+12:0)]);ln(x,L,creme(.5),.6);
 ln(x,[[RX,316,RX,644]],creme(.95),1.1,[13,9]);
 x.fillStyle=creme(.95);for(i=0;i<10;i++){k=A+5.6+i*2.95+(i>4?1.6:0);x.fillRect(k,242,1.35,20);x.fillRect(k,722,1.35,20)}
 txt(x,'10',RX,292,'500 17px',creme(.95),Math.PI);txt(x,'28',RX,664,'500 17px',creme(.95));
 [[322,3],[372,2],[606,2]].forEach(function(e){for(k=0;k<e[1];k++){x.fillRect(RX-6.4-k*2.7,e[0],1.3,14);x.fillRect(RX+5.1+k*2.7,e[0],1.3,14)}});x.fillRect(RX-9.4,346,4,18);x.fillRect(RX+5.4,346,4,18);
 // cabeceira deslocada: setas
 L=[];[192,222].forEach(function(y){L.push([RX,y-22,RX,y+6],[RX-4,y,RX,y+7,RX+4,y])});ln(x,L,creme(.55),.9);L=[];for(i=0;i<4;i++)L.push([A+4,130+i*11,RX,140+i*11,B-4,130+i*11]);ln(x,L,ouro(.4),.8);
 // linhas de centro
 x.lineWidth=.8;x.strokeStyle=ouro(.85);[P[0],P[1],P[6],P[8],[[RX,Y1-60],[RX,Y1],[TX,Y1],[TX,Y1-60]],[[TX,Y0+60],[TX,Y0],[RX,Y0],[RX,Y0+60]]].forEach(function(l){linha(l)});
 for(i=0;i<NP;i++){g=gate(i);var s=g.e?1:-1,on=i<MEUS;x.strokeStyle=ouro(on?.7:.22);x.lineWidth=.7;linha([[g.lx,g.y+38],[g.lx,g.y],[g.n-s*9,g.y]]);
  // box do portão: cantos da área de segurança e barra de parada
  var x0=g.n-s*66,x1=g.n+s*3,h=33;ln(x,[[x0,g.y-h+7,x0,g.y-h,x0+s*7,g.y-h],[x1-s*7,g.y-h,x1,g.y-h,x1,g.y-h+7],[x0,g.y+h-7,x0,g.y+h,x0+s*7,g.y+h],[x1-s*7,g.y+h,x1,g.y+h,x1,g.y+h-7]],on?creme(.42):creme(.13),.6);
  ln(x,[[g.n-s*9,g.y-3.5,g.n-s*9,g.y+3.5]],on?creme(.8):creme(.2),.9)}
 // espera antes da pista
 [[69,Y0,-1],[69,YB,1],[69,YM,1],[69,Y1,1]].forEach(function(e){ln(x,[[e[0],e[1]-12.5,e[0],e[1]+12.5],[e[0]+1.8,e[1]-12.5,e[0]+1.8,e[1]+12.5]],ouro(1),.7);ln(x,[[e[0]-2,e[1]-12.5,e[0]-2,e[1]+12.5],[e[0]-3.8,e[1]-12.5,e[0]-3.8,e[1]+12.5]],ouro(.9),.7,[2,2])});
 terminal(x);var cc=c;c=x;azuis(P).forEach(function(q){if(DIA){ponto(q[0],q[1],1.25,'#2F6FE0');return}luz(q[0],q[1],6.5,'rgba(60,130,255,','.4');ponto(q[0],q[1],1.35,'#4C93FF');ponto(q[0],q[1],.65,'#DCEBFF')});luzes(function(X,y){if(DIA)ponto(X,y,1.1,'#FFFDF6');else{ponto(X,y,.9,'rgba(255,244,222,.75)');luz(X,y,4,'rgba(255,214,150,','.22')}});c=cc;
 leg(x,'TÁXI A',82.5,620,ouro(.6),-Math.PI/2);leg(x,'TÁXI B',385,463,ouro(.6),Math.PI/2);leg(x,'TERMINAL 1',233,228.5,creme(.8))}
function baseG(){var fundo=FU[+DIA]=document.createElement('canvas');fundo.width=cv.width;fundo.height=Math.round(HW*D);var x=fundo.getContext('2d'),i,k,L,g;x.scale(D,D);x.lineJoin='round';
 var A=RX-RW/2,B=RX+RW/2,F=[];
 x.fillStyle=Z('#0B0C0E');x.fillRect(0,0,393,HW);
 // gramado: hachura muito fina
 L=[];for(i=-HW;i<393;i+=5)L.push([i,HW,i+HW,0]);ln(x,L,ouro(.05),.45);
 // caminhos do pavimento
 var q0=[TX,Y0,332,Y1],MR=Math.PI/2,P=[[[RX,Y1],[TX,Y1],[TX,Y0],[RX,Y0]],[[TX,Y1-40],[TX,Y0+40]],[[RX,Y1-60],[RX,Y1],[TX-24,Y1]],[[RX,Y0+60],[RX,Y0],[TX-24,Y0]],[[TX,Y1-60],[TX,Y1],[RX+20,Y1]],[[TX,Y0+60],[TX,Y0],[RX+20,Y0]],[[RX,YM-60],[RX,YM],[TX,YM],[TX,YM-60]],[[RX+20,YM],[TX,YM],[TX,YM+60]],[[RX,YB+60],[RX,YB],[TX,YB],[TX,YB+60]],[[RX+20,YB],[TX,YB],[TX,YB-60]],[[RX,YC-60],[RX,YC],[TX,YC],[TX,YC-60]],[[RX,YC+60],[RX,YC],[TX,YC],[TX,YC+60]],[[RX,YN-60],[RX,YN],[TX,YN],[TX,YN-60]],[[RX+20,YN],[TX,YN],[TX,YN+60]]];P.length=REG?10:T3?14:12;
 function linha(l,r){var q=rota(l,r||R),i=0;if(r===-1){q=rota(l,R);while(i<q.length-2&&q[i+1][0]<TX+.06)i++;q=q.slice(i)}x.beginPath();q.forEach(function(p,n){n?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});x.stroke()}
  // acostamento, borda dupla e asfalto, sempre do mesmo caminho para as linhas não se cruzarem
 [[9,Z('#101113')],[8.2,ouro(.2)],[7.4,Z('#101113')],[2.2,ouro(.95)],[0,Z('#17181B')]].forEach(function(e){x.lineCap='butt';x.lineWidth=TW+e[0];x.strokeStyle=x.fillStyle=e[1];P.forEach(function(l){linha(l)});if(REG){bordaR(x,e[0]/2);x.fill()}else{var m=TW/2+e[0]/2,k=R+m;x.beginPath();x.moveTo(104,q0[1]-m);x.lineTo(q0[2]+m-k,q0[1]-m);x.arc(q0[2]+m-k,q0[1]-m+k,k,-Math.PI/2,0);x.lineTo(q0[2]+m,q0[3]+m-k);x.arc(q0[2]+m-k,q0[3]+m-k,k,0,Math.PI/2);x.lineTo(104,q0[3]+m);x.closePath();x.fill();[Y0,Y1].forEach(function(y){x.beginPath();x.moveTo(RX,y);x.lineTo(110,y);x.stroke()})}});
 // pátio de concreto com juntas
 var ax=TX+TW/2+2,ay=Y0-6,aw=q0[2]+6-ax,ah=Y1-Y0+12;g=x.createRadialGradient(233,463,20,233,463,300);g.addColorStop(0,Z('#26221D'));g.addColorStop(1,Z('#1A1A1C'));if(REG){ay=PT[0]+7;ah=PT[2]-PT[0]-14;aw=PT[1]-7-ax}function bp(){if(REG){var u=PT[1]-7,z=17;x.beginPath();x.moveTo(ax+5,ay);x.lineTo(u-z,ay);x.arc(u-z,ay+z,z,-MR,0);x.lineTo(u,ay+ah-z);x.arc(u-z,ay+ah-z,z,0,MR);x.lineTo(ax+5,ay+ah);x.arcTo(ax,ay+ah,ax,ay+ah-5,5);x.lineTo(ax,ay+5);x.arcTo(ax,ay,ax+5,ay,5);x.closePath();return}var a=ax,b=q0[1]-6,w=q0[2]+6,h=q0[3]+6,k=30,m=5;x.beginPath();x.moveTo(a+m,b);x.lineTo(w-k,b);x.arc(w-k,b+k,k,-Math.PI/2,0);x.lineTo(w,h-k);x.arc(w-k,h-k,k,0,Math.PI/2);x.lineTo(a+m,h);x.arcTo(a,h,a,h-m,m);x.lineTo(a,b+m);x.arcTo(a,b,a+m,b,m);x.closePath()}bp();x.fillStyle=g;x.fill();
 x.save();x.clip();L=[];for(i=ax;i<ax+aw;i+=14.1)L.push([i,ay,i,ay+ah]);for(i=ay;i<ay+ah;i+=14.17)L.push([ax,i,ax+aw,i]);ln(x,L,creme(.05),.5);x.restore();bp();x.strokeStyle=ouro(.32);x.lineWidth=.6;x.stroke();
 // pista
 g=x.createLinearGradient(A,0,B,0);g.addColorStop(0,Z('#151618'));g.addColorStop(.5,Z('#1C1D20'));g.addColorStop(1,Z('#151618'));
 x.fillStyle=Z('#101113');x.fillRect(A-7,0,RW+7,HW);ln(x,[[A-7,0,A-7,HW]],ouro(.2),.5);
 x.fillStyle=g;x.fillRect(A,0,RW,HW);
 // marcas de borracha onde os aviões tocam
 [-5.5,5.5].forEach(function(d){g=x.createLinearGradient(0,150,0,470);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.3,DIA?'rgba(70,46,20,.16)':'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(RX+d-2.5,150,5,320)});
 L=[[A,0,A,HW]];var bo=REG?[0,Y0,YB,YM,Y1,HW]:[0].concat(EXR,[HW]),bn=bo.length-1,vz=TW/2+1;for(i=0;i<bn;i++)L.push([B,bo[i]+(i?vz+9:0),B,bo[i+1]-(i<bn-1?vz+9:0)]);ln(x,L,ouro(.95),1.1);
 L=[[A+3,0,A+3,HW]];for(i=0;i<bn;i++)L.push([B-3,bo[i]+(i?vz+12:0),B-3,bo[i+1]-(i<bn-1?vz+12:0)]);ln(x,L,creme(.5),.6);
 ln(x,[[RX,316,RX,Y1-62]],creme(.95),1.1,[13,9]);
 x.fillStyle=creme(.95);for(i=0;i<10;i++){k=A+5.6+i*2.95+(i>4?1.6:0);x.fillRect(k,242,1.35,20);x.fillRect(k,Y1+16,1.35,20)}
 txt(x,'10',RX,292,'500 17px',creme(.95),Math.PI);txt(x,'28',RX,Y1-42,'500 17px',creme(.95));
 [[322,3],[372,2],[Y1-100,2]].forEach(function(e){for(k=0;k<e[1];k++){x.fillRect(RX-6.4-k*2.7,e[0],1.3,14);x.fillRect(RX+5.1+k*2.7,e[0],1.3,14)}});x.fillRect(RX-9.4,346,4,18);x.fillRect(RX+5.4,346,4,18);
 // cabeceira deslocada: setas
 L=[];[192,222].forEach(function(y){L.push([RX,y-22,RX,y+6],[RX-4,y,RX,y+7,RX+4,y])});ln(x,L,creme(.55),.9);L=[];for(i=0;i<4;i++)L.push([A+4,130+i*11,RX,140+i*11,B-4,130+i*11]);ln(x,L,ouro(.4),.8);
 // linhas de centro
 x.lineWidth=.8;x.strokeStyle=ouro(.85);P.slice(1,2).concat([P[6],P[8]],P.slice(10,13),[[[RX,Y1-26],[RX,Y1],[TX,Y1],[TX,Y1-60]],[[TX,Y0+60],[TX,Y0],[RX,Y0],[RX,Y0+26]]]).forEach(function(l,n){if(!n)x.beginPath();rota(l,R).forEach(function(p,m){m?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])})});x.stroke();
 // espera antes da pista
 [[69,Y0,-1],[69,YB,1],[69,YC||YM,1],[69,YM,1],[69,YN||YM,1],[69,Y1,1]].forEach(function(e){ln(x,[[e[0],e[1]-12.5,e[0],e[1]+12.5],[e[0]+1.8,e[1]-12.5,e[0]+1.8,e[1]+12.5]],ouro(1),.7);ln(x,[[e[0]-2,e[1]-12.5,e[0]-2,e[1]+12.5],[e[0]-3.8,e[1]-12.5,e[0]-3.8,e[1]+12.5]],ouro(.9),.7,[2,2])});
 (REG?plantaR:plantaG)(x,linha);var cc=c;c=x;(REG?azuisR(P):azuis(P.concat([[[RX,Y1],[q0[2],Y1],[q0[2],Y0],[RX,Y0]]]))).forEach(function(q){if(GAL&&q[0]>250&&(T3&&q[1]>975&&q[1]<YP+26||CG.some(function(cy){return Math.hypot(q[0]-400,q[1]-cy)<149})))return;if(DIA){ponto(q[0],q[1],1.25,'#2F6FE0');return}luz(q[0],q[1],6.5,'rgba(60,130,255,','.4');ponto(q[0],q[1],1.35,'#4C93FF');ponto(q[0],q[1],.65,'#DCEBFF')});luzes(function(X,y){if(DIA)ponto(X,y,1.1,'#FFFDF6');else{ponto(X,y,.9,'rgba(255,244,222,.75)');luz(X,y,4,'rgba(255,214,150,','.22')}});c=cc;
 leg(x,'TÁXI A',82.5,REG?620:760,ouro(.6),-Math.PI/2);}
// prédio = linhas de centro engrossadas; as partes se fundem sozinhas
function predio(x,parts){var o=document.createElement('canvas');o.width=Math.round(393*D);o.height=Math.round(HW*D);var y=o.getContext('2d');y.scale(D,D);y.lineCap=y.lineJoin='round';
 function tr(d,k){y.strokeStyle=k;parts.forEach(function(p){y.lineWidth=p.W-d;y.beginPath();p.L.forEach(function(q,i){i?y.lineTo(q[0],q[1]):y.moveTo(q[0],q[1])});if(p.L.length===1)y.lineTo(p.L[0][0]+.01,p.L[0][1]);y.stroke()})}
 function nerv(e,k,w,f){y.globalCompositeOperation='source-atop';parts.forEach(function(p){var S=amostra(p.L,e),h=p.W/2-f;if(p.L.length===1){var L=[],a;for(a=0;a<6.28;a+=e/(p.W/2))L.push([p.L[0][0]+Math.cos(a)*8,p.L[0][1]+Math.sin(a)*8,p.L[0][0]+Math.cos(a)*h,p.L[0][1]+Math.sin(a)*h]);ln(y,L,k,w);return}
   var L=S.map(function(s){return [s[0]-s[3]*h,s[1]+s[2]*h,s[0]+s[3]*h,s[1]-s[2]*h]});[S[0],S[S.length-1]].forEach(function(s,j){var b=Math.atan2(s[3],s[2])+(j?0:Math.PI);for(var a=-Math.PI/2;a<=Math.PI/2+.01;a+=e*1.6/(p.W/2))L.push([s[0]+Math.cos(b+a)*4,s[1]+Math.sin(b+a)*4,s[0]+Math.cos(b+a)*h,s[1]+Math.sin(b+a)*h])});ln(y,L,k,w)});y.globalCompositeOperation='source-over'}
 var T=Z('#2B241A');tr(0,Z('#FFD9A3'));tr(2.6,T);nerv(3.5,creme(.42),.5,1);tr(6,Z('#8A673A'));tr(7.2,Z('#2F2719'));nerv(7,ouro(.24),.5,3.8);
 // brilho no meio do telhado
 parts.forEach(function(p){y.lineWidth=p.W*.42;y.strokeStyle=DIA?'rgba(255,255,255,.35)':'rgba(255,196,120,.07)';y.beginPath();p.L.forEach(function(q,i){i?y.lineTo(q[0],q[1]):y.moveTo(q[0],q[1])});y.stroke()});
 // claraboia em treliça
 function cl(w,k){y.strokeStyle=k;parts.forEach(function(p){if(!p.c)return;y.lineWidth=w*p.c;y.beginPath();p.C.forEach(function(q,i){i?y.lineTo(q[0],q[1]):y.moveTo(q[0],q[1])});y.stroke()})}
 parts.forEach(function(p){p.C=p.C||p.L;if(!p.c)p.c=p.L.length>1?1:0});cl(10,creme(.8));cl(8.6,Z('#8A673A'));
 parts.forEach(function(p){if(!p.c)return;var S=amostra(p.C,8*p.c),h=4.3*p.c,L=[];for(var i=1;i<S.length;i++){var a=S[i-1],b=S[i];L.push([a[0]-a[3]*h,a[1]+a[2]*h,b[0]+b[3]*h,b[1]-b[2]*h],[a[0]+a[3]*h,a[1]-a[2]*h,b[0]-b[3]*h,b[1]+b[2]*h],[b[0]-b[3]*h,b[1]+b[2]*h,b[0]+b[3]*h,b[1]-b[2]*h])}ln(y,L,creme(.45),.5)});
 parts.forEach(function(p){if(!p.domo)return;var q=p.L[0],a,L=[];y.fillStyle=Z('#8A673A');y.beginPath();y.arc(q[0],q[1],p.domo,0,7);y.fill();for(a=0;a<6.28;a+=Math.PI/8)L.push([q[0],q[1],q[0]+Math.cos(a)*p.domo,q[1]+Math.sin(a)*p.domo]);ln(y,L,creme(.45),.5);[1,.66,.33].forEach(function(k){y.strokeStyle=creme(k===1?.8:.45);y.lineWidth=k===1?.8:.5;y.beginPath();y.arc(q[0],q[1],p.domo*k,0,7);y.stroke()})});
 x.save();x.shadowColor=DIA?'rgba(110,72,30,.4)':'rgba(0,0,0,.75)';x.shadowBlur=14*D;x.shadowOffsetY=5*D;x.drawImage(o,0,0,393,HW);x.restore()}
function amostra(L,e){var O=[],i,r=0;for(i=1;i<L.length;i++){var a=L[i-1],b=L[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/d,v=(b[1]-a[1])/d,t=r;for(;t<=d;t+=e)O.push([a[0]+u*t,a[1]+v*t,u,v]);r=t-d}return O}
function via(x,L,w){x.lineJoin=x.lineCap='round';[[w+1.6,ouro(.45)],[w,Z('#17181B')]].forEach(function(e){x.strokeStyle=e[1];x.lineWidth=e[0];x.beginPath();L.forEach(function(q,i){i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.stroke()});ln(x,[[].concat.apply([],L)],creme(.4),.5,[4,4])}
function carros(x,a,b,n,m){var L=[],i,j;for(j=0;j<m;j++)for(i=0;i<=n;i++)L.push([a+j*13,b+i*5,a+j*13+8,b+i*5]);ln(x,L,creme(.3),.5);for(j=0;j<m;j++)for(i=0;i<n;i++)if((i*7+j*5)%3){x.fillStyle=ouro(.5);rr(x,a+j*13+1,b+i*5+1.2,6,2.6,1);x.fill()}}
// torre de controle, com a biruta em cima (a biruta é desenhada ao vivo)
function torre(x){var H=Math.PI,i,tx=SX,ty=SY;x.save();x.shadowColor=DIA?'rgba(110,72,30,.45)':'rgba(0,0,0,.8)';x.shadowBlur=12*D;x.shadowOffsetY=7*D;x.shadowOffsetX=5*D;x.beginPath();for(i=0;i<8;i++)x[i?'lineTo':'moveTo'](tx+15*Math.cos(i*H/4+H/8),ty+15*Math.sin(i*H/4+H/8));x.closePath();x.fillStyle=Z('#2B241A');x.fill();x.restore();x.strokeStyle=Z('#FFD9A3');x.lineWidth=1.1;x.stroke();var L=[];for(i=0;i<8;i++)L.push([tx+9*Math.cos(i*H/4+H/8),ty+9*Math.sin(i*H/4+H/8),tx+15*Math.cos(i*H/4+H/8),ty+15*Math.sin(i*H/4+H/8)]);ln(x,L,ouro(.7),.6);x.beginPath();x.arc(tx,ty,9,0,7);x.fillStyle=Z('#8A673A');x.fill();x.strokeStyle=creme(.8);x.lineWidth=.8;x.stroke();x.beginPath();x.arc(tx,ty,4,0,7);x.fillStyle=Z('#2F2719');x.fill();x.stroke();leg(x,'TORRE',tx-1,ty+34,creme(.7),0,6);}
// contorno do pátio regional: o mesmo traçado para todas as camadas, com a emenda no táxi em curva
function bordaR(x,o){var H=Math.PI/2,t=PT[0],d=PT[1],b=PT[2],f=20,k=24,X=TX+TW/2;x.beginPath();x.moveTo(TX,t-f);x.lineTo(X+o,t-f);x.arc(X+f,t-f,f-o,2*H,H,true);x.lineTo(d-k,t-o);x.arc(d-k,t+k,k+o,-H,0);x.lineTo(d+o,b-k);x.arc(d-k,b-k,k+o,0,H);x.lineTo(X+f,b+o);x.arc(X+f,b+f,f-o,-H,-2*H,true);x.lineTo(TX,b+f);x.closePath()}
// luzes azuis: as do táxi e as da borda do pátio, em distâncias iguais
function azuisR(P){if(AZP)return AZP;var L=contorno(P),H=Math.PI/2,t=PT[0],d=PT[1],f=20,k=24,X=TX+TW/2,S=[],i,o=1.1;function arco(cx,cy,r,a,b){for(var j=0;j<=24;j++){var g=a+(b-a)*j/24;S.push([cx+r*Math.cos(g),cy+r*Math.sin(g)])}}
 arco(X+f,t-f,f-o,2*H,H);arco(d-k,t+k,k+o,-H,0);S.push([d+o,286]);var D_=[0];for(i=1;i<S.length;i++)D_.push(D_[i-1]+Math.hypot(S[i][0]-S[i-1][0],S[i][1]-S[i-1][1]));var T_=D_[D_.length-1],n=Math.round(T_/17);
 for(var j=0;j<n;j++){var s=T_*(j+.5)/n,q=1;while(D_[q]<s)q++;var u=(s-D_[q-1])/(D_[q]-D_[q-1]),a=S[q-1],b=S[q],x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u;[y,MI-y].forEach(function(y){if(!L.some(function(p){return Math.hypot(p[0]-x,p[1]-y)<9}))L.push([x,y])})}
 return AZP=L}
function plantaR(x,linha){var i,L=[],Q=[];
 for(i=0;i<NP;i++){var g=gate(i),on=i<MEUS,y=g.y;x.strokeStyle=ouro(on?.75:.22);x.lineWidth=.8;linha([[TX,y+48],[TX,y],[TNX-12,y]],-1);
  Q=[];[[153,1],[TNX+5,-1]].forEach(function(e){[-1,1].forEach(function(s){Q.push([e[0]+7*e[1],y+38*s,e[0],y+38*s,e[0],y+31*s])})});ln(x,Q,on?creme(.36):creme(.13),.6);ln(x,[[TNX-10,y-4,TNX-10,y+4]],on?creme(.75):creme(.2),.9)}
 // rua em volta do estacionamento, com faixas de pedestre
 via(x,rota([[400,300],[322,300],[322,614],[400,614]],26).map(function(q){return [q[0],q[1]]}),10);
 [372,542].forEach(function(y){L=[];for(i=0;i<5;i++)L.push([317.8+i*2.1,y-6,317.8+i*2.1,y+6]);x.strokeStyle=Z('#17181B');x.lineWidth=14;x.lineCap='butt';x.beginPath();x.moveTo(317.200,y);x.lineTo(326.800,y);x.stroke();ln(x,L,creme(.7),1.1);ln(x,[[285,y-6,316,y-6],[285,y+6,316,y+6]],ouro(.4),.6)});
 carros(x,339,332,21,4);carros(x,339,477,21,4);
 predio(x,[{L:[[263,309],[263,605]],W:44}]);torre(x);
 leg(x,AP[K0][3].toUpperCase(),303,457,creme(.85),Math.PI/2,7)}
// o concreto continua por baixo da ligação entre o T2 e o T3
function remendo(x){var ax=TX+TW/2+2,ay=Y0-6,L=[],i;x.save();x.beginPath();x.rect(329,978,48,YP-978+(T3>1?0:23));x.clip();x.fillStyle=Z('#1A1A1C');x.fillRect(329,978,48,YP);for(i=ax;i<393;i+=14.1)L.push([i,ay,i,Y1]);for(i=ay;i<Y1;i+=14.17)L.push([ax,i,393,i]);ln(x,L,creme(.05),.5);x.restore()}
// eixo do Terminal 3, da ponta do Terminal 2 até o fim do píer
function eixo3(){var L=[],a,H=Math.PI;for(a=-66;a<=0;a+=3)L.push([337+46*Math.cos(a*H/180),CG[1]+153.8+46*Math.sin(a*H/180)]);return L.concat(rota([[383,CG[1]+160],[383,YP],[167,YP]],34).map(function(q){return [q[0],q[1]]}))}
function chao3(x,linha){remendo(x);
 L3.forEach(function(y,n){var s=n?-1:1,f=YP-29*s-s*14;x.strokeStyle=ouro(T3>1?.75:.2);x.lineWidth=.8;x.lineCap='round';linha([[TX,Math.min(y+48,Y1-20)],[TX,y],[X3[2],y],[X3[2],f]],-1);[0,1].forEach(function(j){var q=rota([[X3[j]-60,y],[X3[j],y],[X3[j],f]],R),u=0;while(Math.abs(q[u+1][1]-y)<.06)u++;x.beginPath();q.slice(u).forEach(function(p,m){m?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});x.stroke()});
  X3.forEach(function(X){var Q=[],a=YP-29*s-s*78,b=YP-29*s+s*4;[[a,1],[b,-1]].forEach(function(e){[-1,1].forEach(function(k){Q.push([X+26*k,e[0],X+32*k,e[0],X+32*k,e[0]+7*s*e[1]])})});ln(x,Q,creme(T3>1?.36:.16),.6)})});
 leg(x,T3>1?'TERMINAL 3':'EM OBRAS',352,1092,T3>1?creme(.85):Z('#FFC274'),-Math.PI/2,7)}
// obra: o que falta construir aparece como planta tracejada, com as colunas já marcadas no chão
function planta3(x,L){var S=amostra(L,3),W=23,i,a=[[],[]],P=[];if(S.length<2)return;S.forEach(function(s,i){a[0].push(s[0]-s[3]*W,s[1]+s[2]*W);a[1].push(s[0]+s[3]*W,s[1]-s[2]*W);if(i%6===3)[-14,14].forEach(function(d){P.push([s[0]-s[3]*d,s[1]+s[2]*d])})});var z=S[S.length-1],b=Math.atan2(z[3],z[2]),A=[];for(i=-90;i<=90;i+=10)A.push(z[0]+W*Math.cos(b+i*Math.PI/180),z[1]+W*Math.sin(b+i*Math.PI/180));
 x.save();x.lineCap='butt';x.lineWidth=46;x.lineJoin='round';x.strokeStyle=DIA?'rgba(150,96,30,.1)':'rgba(255,196,120,.05)';x.beginPath();L.forEach(function(p,i){i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});x.stroke();x.restore();
 ln(x,[a[0],a[1],A],ouro(.8),.9,[5,3.5]);ln(x,[[].concat.apply([],S.map(function(s){return [s[0],s[1]]}))],ouro(.4),.6,[2,4]);P.forEach(function(p){x.fillStyle=ouro(.75);x.fillRect(p[0]-1.5,p[1]-1.5,3,3)})}
// tapume listrado e material empilhado
function tapume(x){var a=126,b=1088,w=212,h=322;rr(x,a,b,w,h,14);x.lineWidth=2.4;x.strokeStyle=Z('#0D0D0E');x.stroke();x.lineWidth=1.7;x.strokeStyle='#F07A2A';x.setLineDash([]);x.stroke();x.strokeStyle=DIA?'#4E3820':'#FFF6E6';x.setLineDash([5,5]);x.stroke();x.setLineDash([]);
 [[150,1108,20,9,4],[176,1108,14,9,3],[150,1384,24,8,5],[262,1382,16,11,3],[284,1382,16,11,3]].forEach(function(q){x.fillStyle=Z('#33291B');rr(x,q[0],q[1],q[2],q[3],1.2);x.fill();x.strokeStyle=ouro(.7);x.lineWidth=.6;x.stroke();var L=[];for(var i=1;i<q[4];i++)L.push([q[0]+q[2]*i/q[4],q[1],q[0]+q[2]*i/q[4],q[1]+q[3]]);ln(x,L,ouro(.55),.5)})}
// guindaste de torre visto de cima, girando devagar
function guindaste(X,Y,R_,f,t){var a=f+(O.mov?0:Math.sin(t*.11+f)*1.1),i,L=[],car=R_*(.55+(O.mov?0:.3*Math.sin(t*.17+f*2)));
 [[4,6,DIA?'rgba(90,58,20,.22)':'rgba(0,0,0,.45)'],[0,0,0]].forEach(function(s){c.save();c.translate(X+s[0],Y+s[1]);c.rotate(a);if(s[2]){c.fillStyle=s[2];c.fillRect(-20,-2.5,R_+20,5);c.fillRect(-22,-5,9,10)}else{
  L=[[-20,-2.3,R_-4,-2.3,R_,0,R_-4,2.3,-20,2.3]];for(i=-16;i<R_-6;i+=5)L.push([i,-2.3,i+2.5,2.3,i+5,-2.3]);ln(c,L,Z('#0D0D0E'),1.9);ln(c,L,Z('#EDAE66'),.8);c.fillStyle=Z('#8A673A');rr(c,-22,-4.6,8,9.2,1);c.fill();c.strokeStyle=Z('#FFD9A3');c.lineWidth=.7;c.stroke();c.fillStyle=Z('#FFD9A3');c.fillRect(car-2,-3,4,6)}c.restore()});
 c.fillStyle=Z('#2B241A');rr(c,X-5.5,Y-5.5,11,11,1.5);c.fill();c.strokeStyle=Z('#FFD9A3');c.lineWidth=.9;c.stroke();ln(c,[[X-5.5,Y-5.5,X+5.5,Y+5.5],[X+5.5,Y-5.5,X-5.5,Y+5.5]],ouro(.7),.6);
 var p=O.mov?1:.5+.5*Math.sin(t*2.6+f),x=X+Math.cos(a)*R_,y=Y+Math.sin(a)*R_;ponto(x,y,1.3,'rgba(255,72,60,'+(.35+.65*p)+')');luz(x,y,8,'rgba(255,72,60,',(.7*p).toFixed(2))}
function plantaG(x,linha){var H=Math.PI,i,a;
 // guias: o mesmo caminho por onde o avião anda, do táxi ao eixo da vaga
 if(T3)chao3(x,linha);x.lineCap='butt';
 for(i=0;i<Math.min(NP,12);i++){var g=gate(i),C=Math.cos(g.b),S=Math.sin(g.b);x.strokeStyle=ouro(i<MEUS?.75:.22);x.lineWidth=.8;linha([[TX,g.ly+48],[TX,g.ly],[g.qx,g.ly],[CX+161*C,g.cy+161*S]],-1);
  // cantos da área de segurança
  var Q=[];[1,-1].forEach(function(k){var P=function(f,l){return [CX+(149+f)*C-l*S,g.cy+(149+f)*S+l*C]},p=P(59.4,31.9*k),u=P(52.8,31.9*k),w=P(59.4,25.3*k);Q.push([u[0],u[1],p[0],p[1],w[0],w[1]])});ln(x,Q,i<MEUS?creme(.36):creme(.13),.6)}
 CG.forEach(function(cy){x.save();x.beginPath();x.arc(CX,cy,121,0,7);x.clip();x.fillStyle=Z('#0B0C0E');x.fillRect(270,cy-125,123,250);var L=[];for(var i=-HW;i<393;i+=5)L.push([i,HW,i+HW,0]);ln(x,L,ouro(.05),.45);x.restore()});
   // acesso dos carros: entra pelo meio e abre para as duas meias-luas
   CG.forEach(function(cy,j){var r1=[],s=j?-1:1;for(a=100;a<=260;a+=4)r1.push([CX+72*Math.cos(a*H/180),cy+72*Math.sin(a*H/180)]);via(x,r1,9);carros(x,364,cy-52,21,2)});
      var E3=T3?eixo3():[],cb=E3.length;if(T3===1){E3=amostra(E3,3).map(function(q){return [q[0],q[1]]});cb=Math.max(4,Math.round(E3.length*OBQ/14));tapume(x);planta3(x,E3.slice(cb-1))}
      predio(x,CG.map(function(cy,n){var L=[],u=n&&T3;for(a=u?116:107;a<=253;a+=u?1:2)L.push([CX+120*Math.cos(a*H/180),cy+120*Math.sin(a*H/180)]);if(u)L=L.reverse().concat(E3.slice(0,cb));return {L:L,W:46}}));
   torre(x);
   leg(x,'TERMINAL 1',313,430,creme(.85),-H/2,7);leg(x,'TERMINAL 2',313,CG[1],creme(.85),-H/2,7)}
function terminal(x){var t0=238,t1=678,w=PD-PX,cx=(PX+PD)/2,i,k,L,g;
 x.save();x.shadowColor=DIA?'rgba(110,72,30,.4)':'rgba(0,0,0,.75)';x.shadowBlur=14*D;x.shadowOffsetY=5*D;rr(x,PX,t0,w,t1-t0,23);x.fillStyle=Z('#14120F');x.fill();x.restore();
 g=x.createLinearGradient(PX,0,PD,0);g.addColorStop(0,Z('#241F18'));g.addColorStop(.5,Z('#3A2F20'));g.addColorStop(1,Z('#241F18'));rr(x,PX,t0,w,t1-t0,23);x.fillStyle=g;x.fill();
 x.save();x.clip();
 // nervuras da cobertura
 L=[];for(i=t0+28;i<=t1-28;i+=7.13)L.push([PX,i,cx-7,i],[cx+7,i,PD,i]);ln(x,L,ouro(.15),.5);
 L=[];[[t0+28,Math.PI],[t1-28,0]].forEach(function(e){for(k=1;k<12;k++){var a=e[1]+k*Math.PI/12;L.push([cx+Math.cos(a)*8,e[0]+Math.sin(a)*8,cx+Math.cos(a)*23,e[0]+Math.sin(a)*23])}});ln(x,L,ouro(.2),.5);
 // módulos dos portões
 L=[];for(i=0;i<GY.length-1;i++){k=(GY[i]+GY[i+1])/2;L.push([PX,k,cx-7,k],[cx+7,k,PD,k])}ln(x,L,ouro(.55),.7);x.restore();
 // claraboia central em treliça
 rr(x,cx-5,t0+14,10,t1-t0-28,6);g=x.createLinearGradient(cx-6,0,cx+6,0);g.addColorStop(0,Z('#5A4426'));g.addColorStop(.5,Z('#8A673A'));g.addColorStop(1,Z('#5A4426'));x.fillStyle=g;x.fill();x.save();x.clip();L=[];for(i=t0+14;i<t1-14;i+=10)L.push([cx-5,i,cx+5,i+10],[cx+5,i,cx-5,i+10],[cx-5,i,cx+5,i]);ln(x,L,creme(.42),.5);x.restore();rr(x,cx-5,t0+14,10,t1-t0-28,6);x.strokeStyle=creme(.75);x.lineWidth=.7;x.stroke();
 // fachada de vidro: linha dupla com montantes
 rr(x,PX+3,t0+3,w-6,t1-t0-6,20);x.strokeStyle=ouro(.55);x.lineWidth=.6;x.stroke();L=[];for(i=t0+28;i<=t1-28;i+=3.565)L.push([PX,i,PX+3,i],[PD-3,i,PD,i]);ln(x,L,creme(.4),.5);
 rr(x,PX,t0,w,t1-t0,23);x.strokeStyle=Z('#FFD9A3');x.lineWidth=1.3;x.stroke()}
// ---- aviões em traço, um molde por modelo: 100 unidades de comprimento, nariz à direita, medidos na vista de cima de cada avião.
// w meia fuselagem · r/te raiz da asa (frente/trás) · k,kx quebra · tl/tt ponta · s meia envergadura · er/el/eb/ec cauda (raiz, ponta, trás da ponta, trás da raiz) · e meia cauda
// m motores na asa [y, frente, comprimento, largura] · c motores na cauda · tri 1 motor em cima da cauda, 2 duto em S · T cauda em T · wl aleta (1 curva, 2 dupla) · he hélice · hump/deck andar de cima · pod trem na asa · tres três lemes
function molde(o){var w=o.w,n=function(v){return v.toFixed(2)},P=function(d){return new Path2D(d)},lados=function(f){return [f(1),f(-1)]},M={ponta:[o.tt+1.5,o.s],o:o},eb=o.eb===undefined?o.el-4:o.eb,ec=o.ec===undefined?5.5:o.ec;
 function le(y){return o.r-(y-w)*(o.r-o.tl)/(o.s-w)}
 M.fus=P(o.he?'M100 0C99.8 '+-w*.5+' 97 '+-w*.95+' 88 '+-w+'L34 '+-w+'C20 '+-w*.92+' 8 '+-w*.4+' .6-.7L.6.7C8 '+w*.4+' 20 '+w*.92+' 34 '+w+'L88 '+w+'C97 '+w*.95+' 99.8 '+w*.5+' 100 0Z':'M100 0C99.6 '+-w*.45+' 95.5 '+-w*.98+' 87 '+-w+'L31 '+-w+'C19 '+-w*.96+' 8 '+-w*.47+' .6-.7L.6.7C8 '+w*.47+' 19 '+w*.96+' 31 '+w+'L87 '+w+'C95.5 '+w*.98+' 99.6 '+w*.45+' 100 0Z');
 M.asa=lados(function(s){return P('M'+n(o.r+4)+' '+w*.7*s+'L'+n(o.r)+' '+w*1.25*s+'L'+n(le(o.s*.55)+.3)+' '+o.s*.55*s+'L'+n(o.tl+(o.r-o.tl)*.07)+' '+o.s*.94*s+'C'+n(o.tl+.4)+' '+o.s*.985*s+' '+n(o.tl-(o.tl-o.tt)*.35)+' '+o.s*s+' '+n(o.tt+(o.tl-o.tt)*.3)+' '+(o.s+.2)*s+'L'+n(o.tt)+' '+(o.s+.1)*s+'C'+n(o.tt-.3)+' '+(o.s-1)*s+' '+n(o.tt)+' '+(o.s-2)*s+' '+n(o.tt+(o.kx-o.tt)*.08)+' '+(o.s-(o.s-o.k)*.08)*s+'L'+n(o.kx)+' '+o.k*s+'L'+n(o.te)+' '+w*.75*s+'Z')});
 M.est=lados(function(s){return P('M'+n(o.er)+' '+w*(o.T?.05:.42)*s+'L'+n(o.el+.8)+' '+(o.e-1.2)*s+'C'+n(o.el-.2)+' '+(o.e-.2)*s+' '+n(o.el-1)+' '+o.e*s+' '+n(eb+1)+' '+o.e*s+'L'+n(eb)+' '+o.e*s+'L'+n(ec)+' '+w*(o.T?.05:.25)*s+'Z')});
 M.mot=[];var det='',nac=function(x,y,l,h,s){return 'M'+n(x)+' '+n((y-h*.86)*s)+'C'+n(x+.7)+' '+n((y-h*.4)*s)+' '+n(x+.7)+' '+n((y+h*.4)*s)+' '+n(x)+' '+n((y+h*.86)*s)+'C'+n(x-l*.18)+' '+n((y+h*1.06)*s)+' '+n(x-l*.45)+' '+n((y+h)*s)+' '+n(x-l*.62)+' '+n((y+h*.86)*s)+'L'+n(x-l)+' '+n((y+h*.45)*s)+'L'+n(x-l)+' '+n((y-h*.45)*s)+'L'+n(x-l*.62)+' '+n((y-h*.86)*s)+'C'+n(x-l*.45)+' '+n((y-h)*s)+' '+n(x-l*.18)+' '+n((y-h*1.06)*s)+' '+n(x)+' '+n((y-h*.86)*s)+'Z'};
 (o.m||[]).forEach(function(m){lados(function(s){M.mot.push(P(nac(m[1],m[0],m[2],m[3]/2,s)));det+='M'+n(m[1]-1.7)+' '+n((m[0]-m[3]*.44)*s)+'L'+n(m[1]-1.7)+' '+n((m[0]+m[3]*.44)*s)})});
 M.cau=[];(o.c||[]).slice().reverse().forEach(function(m){lados(function(s){M.cau.push(P(nac(m[1],m[0],m[2],m[3]/2,s)));det+='M'+n(m[1]-1.7)+' '+n((m[0]-m[3]*.44)*s)+'L'+n(m[1]-1.7)+' '+n((m[0]+m[3]*.44)*s)})});
 if(o.pod)lados(function(s){M.cau.push(P('M'+n(o.pod[1])+' '+(o.pod[0]-.4)*s+'C'+n(o.pod[1]-1)+' '+(o.pod[0]+1.7)*s+' '+n(o.pod[1]-5)+' '+(o.pod[0]+1.7)*s+' '+n(o.pod[2])+' '+o.pod[0]*s+'C'+n(o.pod[1]-5)+' '+(o.pod[0]-1.7)*s+' '+n(o.pod[1]-1)+' '+(o.pod[0]-1.7)*s+' '+n(o.pod[1])+' '+(o.pod[0]-.4)*s+'Z'))});
 lados(function(s){var f=o.te+(o.r-o.te)*.13,g=o.kx+(le(o.k)-o.kx)*.16,h=o.tt+(o.tl-o.tt)*.45,y=o.s*.93,L=le(w*1.7)-(o.r-o.te)*.09;det+='M'+n(f)+' '+w*1.3*s+'L'+n(g)+' '+o.k*s+'L'+n(h)+' '+y*s+'M'+n(L)+' '+w*1.7*s+'L'+n(o.tl+(o.r-o.tl)*.07-(o.tl-o.tt)*.12)+' '+y*s;if(!o.he&&o.s>38&&!o.c)[.36,.52,.68].forEach(function(q){var Y=o.s*q,X=Y<o.k?o.te+(o.kx-o.te)*(Y-w)/(o.k-w):o.kx+(o.tt-o.kx)*(Y-o.k)/(o.s-o.k);det+='M'+n(X+4)+' '+n(Y*s)+'L'+n(X-1)+' '+n(Y*s)});det+='M'+n(ec+(o.er-ec)*.28)+' '+o.e*.24*s+'L'+n(eb+(o.el-eb)*.4)+' '+(o.e-2)*s});
 if(o.he)M.heli=P((o.m||[]).map(function(m){var x=n(m[1]+1.2);return lados(function(s){return 'M'+x+' '+n((m[0]-o.he)*s)+'L'+x+' '+n((m[0]+o.he)*s)}).join('')}).join(''));
 if(o.wl)M.ale=P(lados(function(s){var a=o.tl+(o.r-o.tl)*.05,b=o.tt+.3;return 'M'+n(a)+' '+(o.s*.95)*s+'C'+n(a-1.5)+' '+(o.s+.2)*s+' '+n(b+2)+' '+(o.s+.7)*s+' '+n(b-(o.wl===2?0:1.6))+' '+(o.s+.7)*s}).join(''));
 M.det=P(det);var jx=o.r>90?90:86;M.jan=P(lados(function(s){return 'M30 '+w*.66*s+'L'+(o.hump?o.hump+2:jx)+' '+w*.66*s+(o.deck?'M34 '+w*.38*s+'L88 '+w*.38*s:'')}).join(''));
 var q=w/5.1;M.cab=P(o.hump?'M95.6-1.9C94.6-2.6 93.4-2.9 92.2-3L92.5-1.2L94.6-.9L94.6.9L92.5 1.2L92.2 3C93.4 2.9 94.6 2.6 95.6 1.9C96.2.8 96.2-.8 95.6-1.9Z':['M95.4',-2.2*q,'C94.2',-3*q,'93',-3.4*q,'91.6',-3.5*q,'L91.9',-1.4*q,'L94.1',-1.1*q,'L94.1',1.1*q,'L91.9',1.4*q,'L91.6',3.5*q,'C93',3.4*q,'94.2',3*q,'95.4',2.2*q,'C96.1',.9*q,'96.1',-.9*q,'95.4',-2.2*q,'Z'].join(' '));
 if(o.hump)M.hump=P('M97 0C96-2.6 92-3.3 88-3.3L'+o.hump+'-3.1C'+(o.hump-4)+'-2.6 '+(o.hump-7)+'-1 '+(o.hump-8)+' 0C'+(o.hump-7)+' 1 '+(o.hump-4)+' 2.6 '+o.hump+' 3.1L88 3.3C92 3.3 96 2.6 97 0Z');
 // motor de cima: no DC-10 e no MD-11 é um tubo inteiro com a boca na frente; no TriStar, 727 e Tu-154 só a boca aparece e o escape fica na ponta
 if(o.tri===1){M.tri=P('M24.5-2.9C25.4-1.2 25.4 1.2 24.5 2.9C20 3.5 11 3.4 6 2.8L-1.8 1.9L-1.8-1.9L6-2.8C11-3.4 20-3.5 24.5-2.9Z');M.boca=P('M24.6-2.7C25.6-1.1 25.6 1.1 24.6 2.7C22.9 1.7 22.9-1.7 24.6-2.7ZM.4-1.9L-1.8-1.7L-1.8 1.7L.4 1.9Z')}
 if(o.tri===2){M.tri=P('M29.5-2.7C30.4-1 30.4 1 29.5 2.7C25 2.9 21 1.6 16 1.1L16-1.1C21-1.6 25-2.9 29.5-2.7ZM3.5-2L-1.6-1.7L-1.6 1.7L3.5 2Z');M.boca=P('M29.6-2.5C30.5-1 30.5 1 29.6 2.5C28 1.6 28-1.6 29.6-2.5ZM0-1.8L-1.6-1.7L-1.6 1.7L0 1.8Z')}
 M.lem=o.tres?'M1.5 0L15 0M3 '+o.tres+'L15 '+o.tres+'M3 '+-o.tres+'L15 '+-o.tres:o.T?'M'+n(o.el-3)+' 0L'+n(Math.max(18,o.er+7))+' 0':'M'+(o.tri===1?-1:1.5)+' 0L'+(o.tri===1?20:19)+' 0';M.lem=P(M.lem);
 M.todo=new Path2D();[M.fus].concat(M.asa,M.est,M.mot,M.cau,M.tri||[],M.ale||[]).forEach(function(p){M.todo.addPath(p)});return M}
// mesma asa num corpo mais comprido (f>1) ou mais curto
function estica(b,f,u){var o={},k,X={r:1,te:1,kx:1,tl:1,tt:1},Y={w:1,k:1,s:1,e:1,he:1};for(k in b)o[k]=X[k]?50+(b[k]-50)/f:Y[k]?b[k]/f:b[k];['er','el','eb','ec'].forEach(function(q){if(b[q]!==undefined)o[q]=b[q]/f});if(b.eb===undefined)o.eb=(b.el-4)/f;if(b.m)o.m=b.m.map(function(m){return [m[0]/f,50+(m[1]-50)/f,m[2]/f,m[3]/f]});for(k in u||{})o[k]=u[k];return o}
var FORMA=(function(){var F={},b;
 F['DC-10-30']=[55.5,{w:5.4,r:62,te:38,k:16,kx:36.5,tl:29,tt:23.5,s:45.3,er:21,el:9,e:19,eb:2.8,ec:7.5,m:[[16.3,67,15,5.4]],tri:1}];
 F['MD-11']=[61.6,{w:4.9,r:61.5,te:40,k:15,kx:38.5,tl:29.5,tt:26,s:42,er:17,el:5,e:15.5,eb:1.6,ec:6.5,m:[[14.3,66,13,5.2]],tri:1,wl:1}];
 F['L-1011 TriStar']=[54.2,{w:5.6,r:61.5,te:38,k:16,kx:36,tl:27.5,tt:22.3,s:43.8,er:21,el:8,e:19.5,eb:2.4,ec:7,m:[[16.8,64,13,5.2]],tri:2}];
 F['727-200']=[46.7,{w:4.6,r:60,te:42,k:13,kx:40.5,tl:36.5,tt:31,s:35.2,er:15,el:4,e:14.5,eb:.2,ec:6,c:[[6.9,35.5,16,4]],tri:2,T:1}];
 F['Tu-154']=[48,{w:4.4,r:59,te:39,k:13,kx:37,tl:27.5,tt:22.8,s:39.2,er:15.5,el:2.5,e:17,eb:-1,ec:6,c:[[6.7,35.5,16,3.9]],tri:2,T:1,pod:[13.4,43,30]}];
 b={w:4.9,r:66.5,te:43,k:16,kx:40.5,tl:32.5,tt:27,s:42.2,er:20.5,el:6,e:16.5,eb:1.2,ec:6,m:[[16.3,67,11,4.5],[28.6,55.5,11,4.5]],hump:74};
 F['747-200']=[70.6,b];F['747-300']=[70.6,estica(b,1,{hump:63})];F['747-400']=[70.6,estica(b,1,{hump:63,s:45.5,tl:31.8,tt:27.8,wl:1})];
 F['747SP']=[56.3,{w:6.1,r:71,te:40,k:19,kx:38.5,tl:30.5,tt:23.6,s:52.5,er:25,el:9,e:22,eb:2.4,ec:7,m:[[19.8,70,13.5,5.6],[36.6,57.5,13.5,5.6]],hump:70}];
 F['747-8']=[76.3,{w:4.5,r:69.5,te:45,k:16.5,kx:43.8,tl:33,tt:30,s:45,er:19,el:6,e:17,eb:2,ec:6,m:[[16.4,69,11,4.8],[29.2,58.5,11,4.8]],hump:58}];
 F['A380-800']=[72.7,{w:5.1,r:72.5,te:45,k:18,kx:42.8,tl:34,tt:28,s:52,er:20,el:3.5,e:20.5,eb:-.6,ec:6,m:[[18.6,71.5,12,5.1],[34,60.5,12,5.1]],deck:1,wl:2}];
 F['A340-300']=[63.7,{w:4.4,r:62,te:44,k:15,kx:43,tl:36,tt:32,s:46.6,er:15,el:5,e:15.8,eb:1.2,ec:5,m:[[14.9,66,10,3.9],[29.8,57,10,3.9]],wl:1}];
 F['A340-600']=[75.3,{w:3.8,r:60.5,te:44,k:14,kx:43,tl:34,tt:30.8,s:42.1,er:12,el:3,e:14.6,eb:.4,ec:4.5,m:[[13.4,63,10,4.2],[27.9,54.5,10,4.2]],wl:1}];
 F['Il-86']=[59.5,{w:5.1,r:62.5,te:42,k:14,kx:39.5,tl:33,tt:28,s:40.2,er:17,el:5,e:16.8,eb:.6,ec:6,m:[[15.1,67,12,4.4],[26.8,57,12,4.4]]}];
 F['707-320B']=[46.6,{w:4.2,r:64,te:42,k:14,kx:40,tl:33,tt:27.2,s:47.3,er:19,el:8,e:16.8,eb:2,ec:6.5,m:[[18,68.5,13,3.7],[31.6,59.5,13,3.7]]}];
 F['DC-8']=[45.9,{w:4.1,r:62.5,te:41,k:14,kx:39.5,tl:33,tt:27.2,s:47.3,er:17.5,el:7.5,e:16.6,eb:2.2,ec:6.5,m:[[16.6,66.5,12,3.7],[28.4,59.5,12,3.7]]}];
 F['Il-62']=[53.1,{w:4,r:59,te:39,k:14,kx:37.3,tl:30.5,tt:25.5,s:40.6,er:14,el:4.5,e:13.6,eb:.8,ec:5,c:[[6.2,32.5,14,3.2],[9.5,32.5,14,3.2]],T:1}];
 F['Caravelle']=[32,{w:5,r:62,te:44,k:15,kx:41.8,tl:37,tt:32,s:53.4,er:17.5,el:8,e:19.6,eb:3,ec:7,c:[[8.3,37.5,17,4.4]]}];
 F['Tu-134']=[37,{w:4.3,r:61,te:41.5,k:14,kx:38,tl:32,tt:26.8,s:39.1,er:14,el:4,e:16,eb:-.2,ec:5.5,c:[[6.8,34.5,14,3.8]],T:1,pod:[14.2,45,31]}];
 F['Fokker 100']=[35.5,{w:4.7,r:52,te:37,k:13,kx:36,tl:35.5,tt:31,s:39.5,er:10.5,el:4.5,e:16.7,eb:-.3,ec:3.5,c:[[7.6,31.5,15,3.9]],T:1}];
 F['MD-80']=[45.1,{w:4,r:55.5,te:40,k:12,kx:39,tl:35.8,tt:32,s:36.4,er:11,el:3.8,e:14.6,eb:.1,ec:4,c:[[6.7,30.5,15,3.7]],T:1}];
 F['CRJ-200']=[26.8,{w:4.8,r:60.5,te:45,k:13,kx:44.5,tl:44,tt:40.2,s:41,er:10,el:5,e:13.8,eb:1,ec:3,c:[[8.2,34,12.5,4.4]],T:1,wl:1}];
 F['CRJ-900']=[36.4,{w:3.8,r:52,te:39.2,k:12,kx:38.4,tl:36,tt:33,s:34.6,er:8.5,el:4,e:12,eb:.7,ec:2.6,c:[[6.7,27.5,10.5,3.8]],T:1,wl:1}];
 F['Constellation']=[35.5,{w:4.8,r:62.5,te:44,k:15,kx:44.6,tl:57.6,tt:52,s:53.8,er:14.5,el:13.2,e:21.5,eb:4.6,ec:4,m:[[13.5,70,24,3.4],[28.5,69,21,3.4]],he:5.8,tres:20.6}];
 F['DC-6']=[32,{w:4.9,r:63,te:43,k:15,kx:44,tl:58,tt:51,s:55.8,er:15.5,el:11,e:25,eb:5.5,ec:3.5,m:[[14.2,70.5,25,3.4],[29.6,70.5,22,3.4]],he:6.2}];
 F['ATR 72-600']=[27.2,{w:5,r:62,te:49.8,k:18,kx:50.2,tl:59,tt:53,s:49.5,er:10.4,el:8.6,e:17.6,eb:2.2,ec:2,m:[[16,70.5,22,4]],he:7.2,T:1}];
 F['Fokker 50']=[25.3,{w:5.3,r:61.5,te:47,k:18,kx:47.5,tl:58,tt:51.5,s:57.4,er:19,el:15,e:27,eb:9,ec:8,m:[[17.2,69,27,4]],he:7.2}];
 F['Dash 8-400']=[32.8,{w:4,r:58,te:47.4,k:17,kx:47.6,tl:55,tt:50,s:43.2,er:9.5,el:7.2,e:14.4,eb:2,ec:2,m:[[15.2,67.5,28,4]],he:6.2,T:1}];
 F['Convair 340']=[24.1,{w:6.3,r:63.5,te:41.5,k:19,kx:43,tl:58.5,tt:51.5,s:64,er:17,el:11.5,e:29,eb:5.5,ec:3.5,m:[[19.4,73,30,4.8]],he:8}];
 F['737-200']=[30.5,{w:5.7,r:60.5,te:40,k:13,kx:38,tl:37.2,tt:30.5,s:46.7,er:19.5,el:7.5,e:19.4,eb:1.8,ec:6,m:[[14.9,65.5,37,3.8]]}];
 F['737-300']=[33.4,{w:5.2,r:60,te:38.5,k:15,kx:36.8,tl:35,tt:29,s:43.2,er:18.5,el:6.8,e:18.8,eb:1.8,ec:6,m:[[14.8,67,13,5.2]]}];
 b={w:4.7,r:65,te:47,k:14,kx:46,tl:41,tt:37.6,s:44.6,er:16.8,el:7,e:17.6,eb:3.2,ec:6,m:[[13.4,68.5,11,4.8]],wl:1};
 F['737-800']=[39.5,b];F['737 MAX 8']=[39.5,estica(b,1,{m:[[13.4,70,12,5.4]],wl:2})];F['737-700']=[33.6,estica(b,.85)];F['737 MAX 9']=[42.2,estica(b,1.07,{m:[[12.6,68.5,11.2,5]],wl:2})];
 b={w:5,r:64.5,te:45,k:15,kx:44.6,tl:41,tt:36.8,s:45.2,er:16.5,el:6,e:16.2,eb:2.4,ec:6,m:[[15.3,68.5,11,4.8]],wl:2};
 F['A320']=[37.6,b];F['A319']=[33.8,estica(b,.9)];F['A320neo']=[37.6,estica(b,1,{m:[[15.3,69.5,12,5.6]],wl:1})];F['A321']=[44.5,estica(b,1.18)];F['A321neo']=[44.5,estica(b,1.18,{m:[[13,66.5,10.2,4.8]],wl:1})];
 F['E190']=[36.2,{w:4.3,r:61.5,te:44.5,k:13,kx:44,tl:38,tt:35,s:39.2,er:15,el:6,e:16.2,eb:2.4,ec:5.5,m:[[12.6,66.5,11,4.5]],wl:1}];
 F['E195-E2']=[41.5,{w:3.7,r:61,te:45,k:12.5,kx:45,tl:38,tt:35.3,s:42.2,er:12.5,el:4.5,e:14.2,eb:1.6,ec:4.5,m:[[11,67.5,11,5]]}];
 F['A300']=[54.1,{w:5.4,r:62.5,te:40,k:14,kx:40,tl:36.5,tt:31,s:41.8,er:18,el:5.5,e:16.4,eb:1.4,ec:6.5,m:[[15.1,70,13,5.4]]}];
 F['A310']=[46.7,{w:6,r:63.5,te:41,k:16,kx:40,tl:35,tt:29.6,s:46.8,er:20,el:7,e:18.6,eb:2.2,ec:7,m:[[17.4,68,13.5,6]],wl:2}];
 F['767-300ER']=[54.9,{w:4.7,r:65,te:44.5,k:15,kx:44.6,tl:39,tt:34.6,s:44.4,er:16.5,el:5.5,e:17,eb:1.8,ec:6,m:[[15.6,66.8,11.5,5]]}];
 b={w:4.7,r:64,te:43,k:16,kx:42.8,tl:32,tt:29,s:48.6,er:14.5,el:5,e:15.8,eb:1.6,ec:5,m:[[16.3,68,12,5.6]]};
 F['787-9']=[62.8,b];F['787-8']=[56.7,estica(b,.905)];F['787-10']=[68.3,estica(b,1.087)];
 b={w:4.5,r:62.5,te:42,k:15.5,kx:42,tl:35,tt:31.4,s:47.4,er:16.5,el:5,e:15.8,eb:1.6,ec:5.5,m:[[15.4,65.5,12,5]],wl:1};
 F['A330-300']=[63.7,b];F['A330-200']=[58.8,estica(b,.923)];F['A330-900']=[63.7,estica(b,1,{r:63.5,tl:34,tt:30.6,s:50,m:[[15.6,67.5,12.5,5.7]]})];
 b={w:4.3,r:65.5,te:45,k:15.5,kx:45.4,tl:37,tt:34,s:43.9,er:16,el:5,e:14.6,eb:1.8,ec:5.5,m:[[14.4,69.5,11.5,5.6]]};
 F['777-300ER']=[73.9,b];F['777-200ER']=[63.7,estica(b,.862,{s:47.8,tl:36.5,tt:32.4})];
 b={w:4.6,r:66.5,te:44,k:17,kx:44,tl:33.5,tt:29.8,s:48.5,er:16.5,el:5,e:14.8,eb:1.6,ec:5.5,m:[[16.2,69.5,12,5.4]],wl:1};
 F['A350-900']=[66.8,b];F['A350-1000']=[73.8,estica(b,1.105)];
 return F})();
// no pátio os tamanhos são aproximados, para o ATR não sumir e o A380 caber na vaga
var MODELOS=['A320'].concat(Object.keys(FORMA).filter(function(k){return k!=='A320'})),MOLDE=[],TIPO=MODELOS.map(function(k){var L=Math.min(34+.385*FORMA[k][0],62,2770/FORMA[k][1].s);return {L:L,Q:L*Math.max(1,FORMA[k][1].s/50)}});MODELOS.forEach(function(k,i){var v;Object.defineProperty(MOLDE,i,{get:function(){return v||(v=molde(FORMA[k][1]))}})});
function tipo(m){var i=MODELOS.indexOf(m);return i<0?0:i}
function pinta(x,m,M){x.lineJoin=x.lineCap='round';var g,todos=[].concat(M.mot,M.asa,M.cau,M.est);
 if(m==='vazio'||m==='nao'||m==='livre'){x.strokeStyle=m==='vazio'?ouro(.62):m==='livre'?Z('#7ADB92'):creme(.15);x.lineWidth=m==='vazio'?1:m==='livre'?1.5:.9;if(m==='nao')x.setLineDash([3,2.6]);x.fillStyle=m==='livre'?Z('#1C2620'):Z('#1E1C1A');todos.concat([M.fus]).forEach(function(p){x.fill(p);x.stroke(p)});x.setLineDash([]);return}
 if(m==='vem'){x.fillStyle=Z('#4A3A25');x.strokeStyle=Z('#FFD9A3');x.lineWidth=1.1;todos.concat([M.fus]).forEach(function(p){x.fill(p);x.stroke(p)});return}
 x.strokeStyle=DIA?'rgba(251,246,234,.95)':'rgba(8,8,9,.9)';x.lineWidth=4.6;x.stroke(M.todo);
 g=x.createLinearGradient(0,-48,0,48);g.addColorStop(0,Z('#FFE0B0'));g.addColorStop(.42,Z('#D08F48'));g.addColorStop(.58,Z('#B5763A'));g.addColorStop(1,Z('#EDAE66'));
 x.strokeStyle=Z('#FFF0D8');x.lineWidth=.95;M.mot.forEach(function(p){x.fillStyle=Z('#8A6036');x.fill(p);x.stroke(p)});if(M.heli){x.strokeStyle=DIA?'rgba(110,74,34,.75)':'rgba(255,240,216,.8)';x.lineWidth=.9;x.stroke(M.heli);x.strokeStyle=Z('#FFF0D8');x.lineWidth=.95}var asa=g;M.asa.concat(M.o.T?[]:M.est).forEach(function(p){x.fillStyle=g;x.fill(p);x.stroke(p)});M.cau.forEach(function(p){x.fillStyle=Z('#A87440');x.fill(p);x.stroke(p)});if(M.ale){x.strokeStyle=Z('#FFF6E6');x.lineWidth=1.7;x.stroke(M.ale)}
 x.strokeStyle=DIA?'rgba(236,196,136,.7)':'rgba(50,30,12,.62)';x.lineWidth=.8;x.stroke(M.det);
 g=x.createLinearGradient(0,-5.1,0,5.1);g.addColorStop(0,Z('#C98B4B'));g.addColorStop(.36,Z('#FFF3DF'));g.addColorStop(.6,Z('#FFDCA8'));g.addColorStop(1,Z('#B87B3E'));x.fillStyle=g;x.fill(M.fus);x.strokeStyle=Z('#FFF4E2');x.lineWidth=.9;x.stroke(M.fus);
 if(M.hump){x.fillStyle='rgba(255,250,240,.55)';x.fill(M.hump);x.strokeStyle='rgba(120,78,36,.7)';x.lineWidth=.6;x.stroke(M.hump)}
 x.strokeStyle=DIA?'rgba(30,20,10,.8)':'rgba(60,38,16,.75)';x.lineWidth=.8;x.lineCap='butt';x.setLineDash([.9,1.5]);x.stroke(M.jan);x.setLineDash([]);x.lineCap='round';
 if(M.tri){x.fillStyle=Z('#A06C38');x.fill(M.tri);x.strokeStyle=Z('#FFF0D8');x.lineWidth=.8;x.stroke(M.tri);x.fillStyle=Z('#1B1712');x.fill(M.boca)}
 x.lineWidth=1.5;x.strokeStyle=Z('#8F5E2D');x.stroke(M.lem);if(M.o.T){x.strokeStyle=Z('#FFF0D8');x.lineWidth=.95;M.est.forEach(function(p){x.fillStyle=asa;x.fill(p);x.stroke(p)});x.lineWidth=1.2;x.strokeStyle=Z('#8F5E2D');x.stroke(new Path2D('M'+(M.o.eb+1)+' 0L'+(M.o.er-1)+' 0'))}x.fillStyle=Z('#1B1712');x.fill(M.cab)}
// cada estilo é desenhado uma vez em alta e reaproveitado
var SP={};function figura(m,t){var k=D*2,id=m+t+(DIA?'d':''),L=TIPO[t].L;if(SP[id]&&SP[id].k===k)return SP[id].cv;var b=document.createElement('canvas'),n=Math.ceil((TIPO[t].Q+10)*k);b.width=b.height=n;var x=b.getContext('2d');x.translate(n/2,n/2);x.scale(L/100*k,L/100*k);x.translate(-50,0);if(m==='sombra'){x.fillStyle='#000';x.fill(MOLDE[t].todo)}else pinta(x,m,MOLDE[t]);SP[id]={k:k,cv:b};return b}
function forma(x,y,h,s,m,al,t){t=t||0;s*=KP;c.save();c.translate(x,y);c.rotate(h);c.globalAlpha=al;c.imageSmoothingQuality='high';var n=(TIPO[t].Q+10)*s;c.drawImage(figura(m,t),-n/2,-n/2,n,n);c.restore()}
// ---- desenho vivo
function cor(p){var A=[6,78,58],B=[44,92,60],C=[129,50,58],q=p<.5?p*2:p*2-1,X=p<.5?A:B,Y=p<.5?B:C;if(DIA){X=[X[0],X[1],X[2]-17];Y=[Y[0],Y[1],Y[2]-17]}return 'hsl('+(X[0]+(Y[0]-X[0])*q)+','+(X[1]+(Y[1]-X[1])*q)+'%,'+(X[2]+(Y[2]-X[2])*q)+'%)'}
function luz(x,y,r,k,al){if(DIA&&!FORTE)return;var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,k+al+')');g.addColorStop(1,k+'0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
var CTP=['','#E9A04C','#2E6590'];
// número do portão com tipo escolhido: âmbar nacional, azul internacional; com avião, o serviço vira um anel por fora
function selo(tp,x,y,r,q,no){if(!tp)return;c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.arc(x+.8,y+1.4,r+1,0,7);c.fill();if(no){c.globalAlpha=.4;c.strokeStyle=q;c.lineWidth=2.1;c.beginPath();c.arc(x,y,r+1.6,0,7);c.stroke();c.globalAlpha=1}}
function ponto(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
var CH={};function chapa(a){var K=a+(DIA?'d':'');if(CH[K])return CH[K];var b=CH[K]=document.createElement('canvas'),x=b.getContext('2d');b.width=184;b.height=84;var mc=PK['lg/'+a+'.webp']&&MARCA[a];x.fillStyle=mc||Z('#F1E3BF');rr(x,0,0,184,84,22);x.fill();var i=new Image();i.onload=function(){if(!mc)x.globalCompositeOperation='multiply';x.imageSmoothingQuality='high';var k=Math.min((mc?170:154)/i.width,(ALTA[a]?74:58)/i.height);x.drawImage(i,92-i.width*k/2,42-i.height*k/2,i.width*k,i.height*k)};if(AL[a][3]&&PK['lg/'+a+'.webp'])i.src=PK['lg/'+a+'.webp'];else{if(AL[a][3])delete CH[K];x.fillStyle=Z('#3A2E1C');x.textAlign='center';x.textBaseline='middle';var N=[AL[a][0]],tm=function(){x.font='700 44px Roboto,Arial';return Math.min(N.length>1?34:44,44*160/Math.max.apply(null,N.map(function(t){return x.measureText(t).width})))},f=tm(),e=N[0].lastIndexOf(' ');if(f<30&&e>0){N=[N[0].slice(0,e),N[0].slice(e+1)];f=tm()}x.font='700 '+f+'px Roboto,Arial';N.forEach(function(t,i){x.fillText(t,92,44+(i-(N.length-1)/2)*f*1.02)})}return b}
// logo, prefixo ou nada; o toque mostra a logo em qualquer modo
function etiqueta(a){var par=a.st==='portao',m=a.ver>T?0:O.rot,C=Math.cos(a.h),S=Math.sin(a.h),e=a.sc,l=29+3*Math.abs(S)+(m?8*Math.abs(S):0),ld=VIR?-1:1,rt=GAL&&par?TIPO[a.t].L*KP/2+14.5+5*Math.abs(C)*Math.abs(C):0,ox=par?-C*rt:(-22*C+l*S*ld)*e,oy=par?(GAL?-S*rt:REG?45:38.6):(-22*S-l*C*ld)*e;
 // desliza de um lugar para o outro em vez de pular
 if(a.ox===undefined){a.ox=ox;a.oy=oy}a.ox+=(ox-a.ox)*.12;a.oy+=(oy-a.oy)*.12;if(m===2||a.al<.3)return;var x=a.x+a.ox,y=a.y+a.oy;
 c.globalAlpha=a.al;if(m===0){var w=a.ver>T?44:34,h=w*84/184;x=Math.min(391-w/2,x);c.imageSmoothingQuality='high';c.drawImage(chapa(a.cia),x-w/2,y-h/2,w,h);if(DIA){rr(c,x-w/2,y-h/2,w,h,h*.26);c.strokeStyle='rgba(110,70,24,.6)';c.lineWidth=.6;c.stroke()}}
 else{c.font='500 10px'+FT;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=DIA?'rgba(251,246,234,.95)':'rgba(8,8,8,.85)';c.lineWidth=3;c.strokeText(a.n,x,y);c.fillStyle=Z('#FFE2B4');c.fillText(a.n,x,y)}c.globalAlpha=1}
function luzes(f){for(var i=0,n=Math.ceil(HW/24);i<n;i++){var y=12+i*24;f(RX-RW/2,y);if(Math.abs(y-Y0)>=24&&Math.abs(y-Y1)>=24&&Math.abs(y-YM)>=24&&Math.abs(y-YB)>=24&&Math.abs(y-YC)>=24&&Math.abs(y-YN)>=24)f(RX+RW/2,y)}}
// passagem de 9 segundos: a sombra (ou a luz) atravessa o aeroporto na diagonal; fora dela só um dos dois é desenhado
function desenha(){var al=O.pat===1?1:O.pat===2?0:MAPA.noite(K0)>.5?1:0,ag=performance.now();if(NOI===null||O.mov)NOI=al;else if(NOI!==al){var pa=Math.min(.1,(ag-(desenha.t||ag))/1000)/9;NOI=al>NOI?Math.min(al,NOI+pa):Math.max(al,NOI-pa)}desenha.t=ag;
 var an=al===1,cl=NOI===al?!an:an?NOI<.2:NOI<.8;if(document.body.classList.contains('dia')!==cl)document.body.classList.toggle('dia',cl);
 if(NOI===1||NOI===0){DIA=NOI===0;cena();return}
 if(!cv2)cv2=document.createElement('canvas');if(cv2.width!==cv.width||cv2.height!==cv.height){cv2.width=cv.width;cv2.height=cv.height}c2=c2||cv2.getContext('2d');
 var k=c;DIA=true;cena();DIA=false;c=c2;cena();
 // o que é noite entra pelo canto de cima à direita; de manhã a luz vem do mesmo canto
 var W=cv.width,H=cv.height,u=an?NOI:1-NOI,g=c.createLinearGradient(W,0,W-H*.42,H),m=.34,e=u*(1+m);[[e-m,1],[e-m*.5,.5],[e,0]].forEach(function(q){g.addColorStop(Math.max(0,Math.min(1,q[0])),'rgba(0,0,0,'+(an?q[1]:1-q[1])+')')});c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='destination-in';c.fillStyle=g;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';
 c=k;c.setTransform(1,0,0,1,0,0);c.drawImage(cv2,0,0);c.globalAlpha=1;c.setTransform(D,0,0,D,0,-sobe*D)}
function cena(){if(!VIR)return cena1();var g=AVS.map(function(a){var o=[a,a.y,a.h];a.y=MI-a.y;a.h=-a.h;return o});try{cena1()}finally{g.forEach(function(o){o[0].y=o[1];o[0].h=o[2]})}}
// finger em L: corredor fixo ao lado do avião, cotovelo e a sanfona que vai até a porta. Encosta depois que o avião para e recolhe antes do pushback
// P(f,l): f cresce para o terminal, l para o lado do finger; o bico do avião fica em 0,0. fb: parede do terminal
function finger(P,fb,k,a,no,meu,K1){var l0=17*k,fr=3.4,fe=-7.8*k,q=P(fr,l0),e=P(fe,l0),b=P(fb,l0),h=Math.atan2(e[1]-q[1],e[0]-q[0]),o=P(fe,0),v=Math.atan2(o[1]-e[1],o[0]-e[0]);
 var ex=no?Math.min(1,Math.max(0,(T-a.t0-.35)/1.9)):0;ex=ex*ex*(3-2*ex);if(no&&a.vai){var u=Math.min(1,(a.te||0)/.8);ex*=1-u*u*(3-2*u)}if(O.mov&&no)ex=a.vai?0:1;
 ln(c,[[b[0],b[1],q[0],q[1]]],K1,meu?3.4:.8);
 if(!meu){c.strokeStyle=K1;c.lineWidth=.8;c.beginPath();c.arc(q[0],q[1],3.3,0,7);c.stroke();return}
 var esc=Z('#0D0D0E'),teto=Z('#33291B'),cl=creme(.6),porta=(no?MOLDE[a.t].o.w*TIPO[a.t].L/100:3)*k,ini=3.1,fim0=ini+3,fim1=l0-porta-1.1,x1=fim0+(fim1-fim0)*ex,i;
 // sanfona e cabine
 c.save();c.translate(e[0],e[1]);c.rotate(v);c.lineCap='butt';ln(c,[[0,0,x1,0]],esc,6.8);ln(c,[[0,0,x1,0]],K1,5.8);ln(c,[[0,0,x1,0]],teto,4.4);var N=6,G1=[];for(i=1;i<N;i++){var X=ini+(x1-ini)*i/N;G1.push([X,-2.2,X,2.2])}ln(c,G1,cl,.55);
 rr(c,x1-1,-3.9,3.4,7.8,1);c.fillStyle=teto;c.fill();c.strokeStyle=K1;c.lineWidth=.85;c.stroke();ln(c,[[x1+2.4,-3.3,x1+2.4,3.3]],esc,1.1);c.restore();
 // corredor fixo com janelas
 var d=Math.hypot(e[0]-q[0],e[1]-q[1]);c.save();c.translate(q[0],q[1]);c.rotate(h);ln(c,[[0,0,d,0]],esc,6.6);ln(c,[[0,0,d,0]],K1,5.6);ln(c,[[0,0,d,0]],teto,4.2);ln(c,[[3.8,-1.1,d-3.4,-1.1],[3.8,1.1,d-3.4,1.1]],cl,.5);
 rr(c,d-3.2,-3.2,6.4,6.4,1.6);c.fillStyle=teto;c.fill();c.strokeStyle=K1;c.lineWidth=.9;c.stroke();rr(c,d-1.5,-1.5,3,3,.7);c.strokeStyle=cl;c.lineWidth=.5;c.stroke();c.restore();
 ponto(q[0],q[1],3.4,Z('#2A221A'));c.strokeStyle=K1;c.lineWidth=.9;c.beginPath();c.arc(q[0],q[1],3.4,0,7);c.stroke();c.strokeStyle=cl;c.lineWidth=.5;c.beginPath();c.arc(q[0],q[1],1.6,0,7);c.stroke()}
// portão do Galeão: vaga em leque, ponte de embarque e número com o anel do serviço
function portaoG(i,t){var a=portao[i],g=gate(i,a),C=Math.cos(g.h),S=Math.sin(g.h),meu=i<MEUS,no=a&&a.st==='portao',rv=meu&&!a&&RSV[i],esc=PEDE&&meu&&!a&&!rv&&CERTO[i],vem=a&&/espera|final|taxi/.test(a.st)||rv,k=KP,P=function(f,l){return g.t3?[g.x-l*S,g.N+f*S]:REG?[TNX+f,g.y-l]:[CX-(149-f)*C-l*S,g.cy-(149-f)*S+l*C]},venda=VENDA&&i===MEUS;
 // f cresce para o terminal; l para o lado da ponte
 if(arg.cd&&arg.g===i&&meu){c.save();c.translate(g.x,g.y);c.rotate(g.h);c.fillStyle=DIA?'rgba(150,96,30,.1)':'rgba(255,243,220,.055)';REG?rr(c,g.n-g.x-79,-42,84,84,15):rr(c,-40,-38,76,76,15);c.fill();c.strokeStyle=DIA?'rgba(122,74,22,.7)':'rgba(255,243,220,.5)';c.lineWidth=.8;c.stroke();c.restore()}
 if(!no)forma(g.x,g.y,g.h,1,meu?(vem?'vem':esc?'livre':'vazio'):venda?'vazio':'nao',rv?.55:vem?.6+.3*Math.sin(t*3):esc?.7+.3*Math.sin(t*4):1,a?a.t:rv?tipo(rv.m):0);
 var K1=meu?Z('#FFD9A3'):creme(.2);finger(P,REG?11:g.t3?8:9,k,a,no,meu,K1);
 var nx=g.nx,ny=g.ny,rn=8.2,p=no?Math.max(0,a.pr):0,q=cor(p),cham=no&&!a.quer&&precisa(a.r)&&!pronto(a.r);if(cham){q=Z('#FFC274');luz(nx,ny,18+2*Math.sin(t*5),'rgba(255,186,96,',(.45+.3*Math.sin(t*5)).toFixed(2))}
 var tpg=meu?tipoP(K0,i):0;selo(tpg,nx,ny,rn,q,no);ponto(nx,ny,rn,tpg?CTP[tpg]:no?Z('#12110F'):meu?Z('#1A1713'):Z('#1A1816'));c.lineWidth=no?1:.9;c.strokeStyle=cham?Z('#FFC274'):no?creme(.18):esc?Z('#7ADB92'):meu?ouro(.9):creme(.2);c.beginPath();c.arc(nx,ny,rn,0,7);c.stroke();
 if(no&&p>0){c.strokeStyle=q;c.lineWidth=2.1;c.lineCap='round';c.beginPath();c.arc(nx,ny,tpg?rn+1.6:rn,-Math.PI/2,-Math.PI/2+Math.max(.06,p)*Math.PI*2);c.stroke();if(p>=1)luz(nx,ny,17,'rgba(98,199,114,','.35')}
 txt(c,i+1,nx,ny+.6,(tpg?'700 ':'500 ')+(i>8?9:10.2)+'px',tpg?(tpg===2?'#FFFFFF':'#1E150B'):no?q:esc?Z('#BDF0C2'):meu?Z('#FFE2B4'):creme(.38));
 var tx=rv?rv.d:!meu?(venda?VENDA:i<VAG?'compre antes':'status '+portNivel(K0,i)):'';
 if(tx){var d=TIPO[0].L*k/2+10,X=g.x-C*d,Y=g.y-S*d;c.font='500 '+(rv?10.5:9.5)+'px'+FT;var w=c.measureText(tx).width;if(REG){X=g.x;Y=g.y+44}else X-=Math.abs(C)*w*.42;txt(c,tx,X,Y,'500 '+(rv?10.5:9.5)+'px',rv?ouro(.95):venda?Z('#FFE2B4'):creme(.42))}}
function cena1(){if(T3===1){var oq=Math.floor(obraP(K0)*14);if(oq!==OBQ){OBQ=oq;FU=[]}}if(!FU[+DIA])base();var fundo=FU[+DIA];c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle=Z('#0B0C0E');c.fillRect(0,0,cv.width,cv.height);if(IV<3||!CZ||CZ.f!==fundo)c.drawImage(fundo,0,-sobe*D);if(IV>.02)cinza(fundo);c.setTransform(D,0,0,D,0,-sobe*D);var i,che=pistaDe&&pistaDe.st==='final',t=O.mov?1:performance.now()/1000,A=RX-RW/2;
 // luzes da pista, com a sequência correndo quando alguém vai pousar
 if(che)luzes(function(X,y){var on=1-Math.abs(((t*1.7)%1.35)*HW-(VIR?HW-y:y))/90;if(on>.05){if(DIA){FORTE=1;luz(X,y,5+on*11,'rgba(255,138,20,',(.85*on).toFixed(2));FORTE=0;ponto(X,y,1.2+on*1.5,'#E8740C');ponto(X,y,.5+on*1.1,'#FFFFFF')}else{ponto(X,y,.9+on*.6,'#FFF4DE');luz(X,y,4+on*7,'rgba(255,214,150,',(.45*on).toFixed(2))}}});
 // indicador de rampa e barras de parada
 for(i=0;i<4;i++){var pb=i<2?'255,255,255':'255,72,60';var py_=VIR?MI-318-i*5:318+i*5;ponto(A-9.5,py_,1.1,'rgb('+pb+')');luz(A-9.5,py_,5,'rgba('+pb+',','.4')}
 var pc=pistaDe?'255,78,66':'98,210,124';(GAL?EXR:[Y0,YB,YM,Y1]).forEach(function(y){for(var k=-10;k<=10;k+=5){ponto(74,y+k,.8,'rgb('+pc+')')}luz(74,y,15,'rgba('+pc+',','.3')});
 // rota acesa à frente de quem está taxiando
 AVS.forEach(function(a){if(!/taxi|sai|fila/.test(a.st)||a.st!=='taxi'&&T<a.esp)return;var fim=a.st==='taxi'?a.L.tam-20:a.hold+20;for(var s=Math.ceil((a.s+36)/8)*8,n=0;s<fim&&n<14;s+=8,n++){var p=em(a.L,s);p=[p[0],vy(p[1])];ponto(p[0],p[1],1.05,'rgba('+(DIA?'34,132,66':'120,226,146')+','+(1-n/14)+')');if(n%2)luz(p[0],p[1],5,'rgba('+(DIA?'34,132,66':'120,226,146')+',',(.35*(1-n/14)).toFixed(2))}});
 // pista em uso e biruta: a manga aponta para onde o vento vai
 var vt=vento(K0,G.t),al=vt.v?Math.PI/2:-Math.PI/2;al+=(vt.g-(vt.v?280:100))*Math.PI/180;if(SOCK===null||O.mov)SOCK=al;SOCK+=(al-SOCK)*.02;leg(c,TROCA?'TROCANDO DE PISTA':'PISTA '+(VIR?'28':'10')+' EM USO',10.5,PY,TROCA?Z('#FFC274'):ouro(.85),-Math.PI/2);if(T3)leg(c,TROCA?'TROCANDO DE PISTA':'PISTA '+(VIR?'28':'10')+' EM USO',10.5,1130,TROCA?Z('#FFC274'):ouro(.85),-Math.PI/2);
 c.save();c.translate(SX,SY);if(!NOVO){c.strokeStyle=ouro(.45);c.lineWidth=.6;c.beginPath();c.arc(0,0,11,0,7);c.stroke()}else{c.save();c.translate(3,5);c.rotate(SOCK);c.fillStyle=DIA?'rgba(90,58,20,.22)':'rgba(0,0,0,.4)';c.fillRect(0,-3,23,5);c.restore()}c.rotate(SOCK+(O.mov?0:(Math.sin(t*2.1)*.09+Math.sin(t*5.3)*.035)*(1+IV*.5)));c.scale(1+IV*.07,1);for(i=0;i<5;i++){var l0=i*4.6,w0=3.7-i*.42,ba=O.mov?0:Math.sin(t*6-i*.9)*.28*i,bb=O.mov?0:Math.sin(t*6-(i+1)*.9)*.28*(i+1);c.fillStyle=i%2?'#FFF6E6':'#F07A2A';c.beginPath();c.moveTo(l0,ba-w0);c.lineTo(l0+4.6,bb-w0+.42);c.lineTo(l0+4.6,bb+w0-.42);c.lineTo(l0,ba+w0);c.closePath();c.fill();if(DIA){c.strokeStyle='rgba(120,60,14,.7)';c.lineWidth=.45;c.stroke()}}c.restore();ponto(SX,SY,1.9,Z('#FFD9A3'));
 // portões
 for(i=0;i<NP;i++){if(NOVO){portaoG(i,t);continue}var a=portao[i],g=gate(i,a),meu=i<MEUS,no=a&&a.st==='portao',bx=g.e?PX:PD,s=g.e?-1:1;
  var rv=meu&&!a&&RSV[i],esc=PEDE&&meu&&!a&&!rv&&CERTO[i],vem=a&&/espera|final|taxi/.test(a.st)||rv;if(arg.cd&&arg.g===i&&meu){c.fillStyle=DIA?'rgba(150,96,30,.1)':'rgba(255,243,220,.055)';rr(c,g.e?136:259,g.y-36,71,72,14);c.fill();c.strokeStyle=DIA?'rgba(122,74,22,.7)':'rgba(255,243,220,.5)';c.lineWidth=.8;c.stroke()}
  if(!no)forma(g.x,g.y,g.h,1,meu?(vem?'vem':esc?'livre':'vazio'):VENDA&&i===MEUS?'vazio':'nao',rv?.55:vem?.6+.3*Math.sin(t*3):esc?.7+.3*Math.sin(t*4):1,a?a.t:rv?tipo(rv.m):0);
  // ponte de embarque: base giratória, túnel e cabine
  finger(function(f,l){return [g.n-s*f,g.y+s*l]},Math.abs(bx-g.n),1,a,no,meu,meu?Z('#FFD9A3'):creme(.2));
  // número com o anel do serviço em volta
  var nx=g.e?PX+10.2:PD-10.2,p=no?Math.max(0,a.pr):0,q=cor(p),cham=no&&!a.quer&&precisa(a.r)&&!pronto(a.r);if(cham){q=Z('#FFC274');luz(nx,g.y,17+2*Math.sin(t*5),'rgba(255,186,96,',(.45+.3*Math.sin(t*5)).toFixed(2))}var tpg=meu?tipoP(K0,i):0;selo(tpg,nx,g.y,7.7,q,no);ponto(nx,g.y,7.7,tpg?CTP[tpg]:no?Z('#12110F'):meu?Z('#1A1713'):Z('#1A1816'));c.lineWidth=no?1:.8;c.strokeStyle=cham?Z('#FFC274'):no?creme(.18):esc?Z('#7ADB92'):meu?ouro(.9):creme(.2);c.beginPath();c.arc(nx,g.y,7.7,0,7);c.stroke();
  if(no&&p>0){c.strokeStyle=q;c.lineWidth=2.1;c.lineCap='round';c.beginPath();c.arc(nx,g.y,tpg?9.3:7.7,-Math.PI/2,-Math.PI/2+Math.max(.06,p)*Math.PI*2);c.stroke();if(p>=1)luz(nx,g.y,16,'rgba(98,199,114,','.35')}
  txt(c,i+1,nx,g.y+.6,(tpg?'700 ':'500 ')+(i>8?8.4:9.6)+'px',tpg?(tpg===2?'#FFFFFF':'#1E150B'):no?q:esc?Z('#BDF0C2'):meu?Z('#FFE2B4'):creme(.38));
  if(rv)txt(c,rv.d,g.x,g.y+38,'500 10px',ouro(.95));else if(!meu)txt(c,VENDA&&i===MEUS?VENDA:i<VAG?'compre antes':'status '+portNivel(K0,i),g.x,g.y+38,'500 9.5px',VENDA&&i===MEUS?Z('#FFE2B4'):creme(.4))}
 if(T3===1){guindaste(196,1176,66,.7,t);guindaste(300,1322,58,3.6,t)}
 voltaT(t);
 // aviões: sombras primeiro
 AVS.forEach(function(a){if(a.st==='espera')return;var e=(a.sc-1)/.85;forma(a.x+2.5+e*34,a.y+4+e*40,a.h,a.sc*(1-e*.12),'sombra',(.5-.3*e)*(DIA?.5:1)*a.al,a.t)});
 FUM=FUM.filter(function(f){var u=(T-f[2])/.9;if(u>1)return false;FORTE=1;[-6,6].forEach(function(d){luz(f[0]+d,vy(f[1])+(VIR?16:-16)*u,4+u*9,DIA?'rgba(120,98,70,':'rgba(235,226,212,',(.6*(1-u)).toFixed(2))});FORTE=0;return true});
 AVS.forEach(function(a){if(a.st==='espera')return;var C=Math.cos(a.h),S=Math.sin(a.h),k=TIPO[a.t].L/100*a.sc*KP,PT=MOLDE[a.t].ponta,q=function(X,Y){X=(X-50)*k;Y*=k;return [a.x+X*C-Y*S,a.y+X*S+Y*C]};
  // farol
  if(!DIA&&a.st!=='portao'&&a.st!=='push'){var fo=/final|corre/.test(a.st),n=q(97,0),r=(fo?74:34)*a.sc,ab=fo?.17:.3;c.save();c.globalAlpha=(fo?.6:.34)*a.al;c.globalCompositeOperation='lighter';var g=c.createRadialGradient(n[0],n[1],0,n[0],n[1],r);g.addColorStop(0,'rgba(255,230,180,.75)');g.addColorStop(1,'rgba(255,226,170,0)');c.fillStyle=g;c.beginPath();c.moveTo(n[0],n[1]);c.arc(n[0],n[1],r,a.h-ab,a.h+ab);c.fill();c.restore()}
  reboque(a,q,t);forma(a.x,a.y,a.h,a.sc,'cheio',a.al,a.t);
  if(a.st!=='portao'||a.pr>=1){[[q(PT[0],-PT[1]),'255,70,60'],[q(PT[0],PT[1]),'90,240,130']].forEach(function(e){ponto(e[0][0],e[0][1],(DIA?1.25:.95)*a.sc,'rgba('+e[1]+','+a.al+')');luz(e[0][0],e[0][1],5.5*a.sc,'rgba('+e[1]+',',(.6*a.al).toFixed(2))});FORTE=1;var b=q(52,0);if((t*1.1+a.id*.37)%1<.12){luz(b[0],b[1],(DIA?7:9)*a.sc,'rgba(255,60,50,',(.8*a.al).toFixed(2));ponto(b[0],b[1],(DIA?1.7:1.2)*a.sc,'rgba(255,'+(DIA?'52,40':'90,76')+','+a.al+')')}
   // estrobo branco, como no primeiro Departure: as duas pontas das asas juntas em lampejo duplo e a cauda logo depois
   if(a.st!=='portao'&&!O.mov){var es=(t+a.id*.41)%1.3,pis=function(P){luz(P[0],P[1],13*a.sc,DIA?'rgba(70,130,255,':'rgba(205,225,255,',((DIA?.75:.85)*a.al).toFixed(2));luz(P[0],P[1],6*a.sc,'rgba(255,255,255,',a.al.toFixed(2));ponto(P[0],P[1],1.7*a.sc,'rgba(255,255,255,'+a.al+')')};if(es<.07||es>.16&&es<.23){pis(q(PT[0],-PT[1]));pis(q(PT[0],PT[1]))}if(es>.36&&es<.44)pis(q(1,0))}FORTE=0}
  if(a.st==='portao'&&a.pr>=1){var u=(t*.55)%1;c.strokeStyle='rgba('+(DIA?'34,132,66,':'98,210,124,')+(1-u)*.75+')';c.lineWidth=.9;c.beginPath();c.arc(a.x,a.y,34+u*7,0,7);c.stroke()}});
 AVS.forEach(function(a){if(a.st!=='espera')etiqueta(a)})}

// ---- pushback: trator baixo e comprido como o do primeiro Departure, articulado como uma carreta. h aponta para o avião
var TR=[],LIVRE=-9,IV=0,CZ=null,NV=null,GT=null;
function dif(a,b){return Math.atan2(Math.sin(a-b),Math.cos(a-b))}
function trator(x,y,h,al,t,nariz,H){var C=Math.cos(h),S=Math.sin(h);c.save();c.globalAlpha=al;c.lineCap='round';if(nariz){c.strokeStyle=DIA?'#4A2E10':'#0D0D0E';c.lineWidth=2;c.beginPath();c.moveTo(nariz[0],nariz[1]);c.lineTo(H[0],H[1]);c.stroke();c.strokeStyle='#F2B632';c.lineWidth=1.1;c.stroke()}
 c.translate(x,y);c.rotate(h);c.fillStyle='rgba(0,0,0,.26)';rr(c,-5.4,-1.6,12.6,5.6,1.2);c.fill();
 c.fillStyle='#15130F';[[-4.6,-3.1],[2,-3.1],[-4.6,2.1],[2,2.1]].forEach(function(w){rr(c,w[0],w[1],2.7,1,.4);c.fill()});
 if(!GT){GT=c.createLinearGradient(0,-2.7,0,2.7);GT.addColorStop(0,'#FFFFFF');GT.addColorStop(.6,'#EDE6D8');GT.addColorStop(1,'#C9BFAC')}c.fillStyle=GT;c.strokeStyle=DIA?'#4A3520':'#FFF0D8';c.lineWidth=.55;rr(c,-6.4,-2.6,12.8,5.2,1);c.fill();c.stroke();
 c.fillStyle='rgba(120,104,82,.4)';c.fillRect(-5,-.75,7.4,1.5);c.fillStyle='rgba(60,50,38,.55)';[-3.9,-.6].forEach(function(X){c.fillRect(X,-2,1.6,.85);c.fillRect(X,1.15,1.6,.85)});
 c.fillStyle='#20262B';rr(c,2.7,-2.05,1.15,4.1,.35);c.fill();c.fillStyle='#F2B632';c.fillRect(-6.1,-2.3,1,4.6);c.fillStyle='#1B1712';[-1.9,-.35,1.2].forEach(function(Y){c.fillRect(-6.1,Y,1,.7)});c.restore();if(al<.6)return;
 var X=x+C*5,Y=y+S*5,on=O.mov||(t*1.3)%1<.55;if(on){FORTE=1;luz(X,Y,5.5,'rgba(255,140,20,','.7');FORTE=0}ponto(X,Y,.85,on?'#FF9A1F':'#B5661A')}
// espera ao lado do nariz com os serviços prontos, engata, empurra e, no fim, volta de ré para o terminal
var BM=6,TL=6.6; // no portão o cambão começa recolhido, para o trator não subir no terminal
function reboque(a,q,t){if(a.st==='push'||a.st==='portao'&&a.vai){if(a.st==='push'&&a.s>30)return engate(a,q,t);return sobPredio(beira(a.g,a),function(){engate(a,q,t)})}
 if(a.st==='portao'&&a.pr>=1){if(!a.tp)a.tp=T;var u=O.mov?1:Math.min(1,(T-a.tp)/1.6);u=u*u*(3-2*u);var P=q(90+(1-u)*38,GAL?-21:21);sobPredio(beira(a.g,a),function(){trator(P[0],P[1],a.h+Math.PI,1,t)});return}
 a.tp=0;if(a.st==='sai'&&a.tb!==undefined){var g=beira(a.g,a);TR.push({B:g,x:a.tx1,y:a.ty1,h:a.tt,g:a.g,L:casa(a.tx1,a.ty1,a.tt+Math.PI,g),s:0,v:0,t0:T});a.tb=undefined}}
// beirada do prédio em frente ao portão. O trator é cortado nela, então entra e sai por baixo do terminal
function beira(i,a){var g=gate(i,a),L=TIPO[a.t].L*KP/2;return {x:g.x,y:g.y,h:g.h,E:NOVO&&!REG?L+(g.t3?6:5.4):REG?L+10.6:L+(g.e?PX-204:262-PD)-.4}}
function sobPredio(b,f){c.save();c.translate(b.x,b.y);c.rotate(b.h);c.beginPath();c.rect(-900,-900,900+b.E,1800);c.rotate(-b.h);c.translate(-b.x,-b.y);c.clip();f();c.restore()}
function casa(x,y,d,g){var ex=g.x+Math.cos(g.h)*(g.E+9),ey=g.y+Math.sin(g.h)*(g.E+9),D0=Math.hypot(ex-x,ey-y)*.75,L=[],i,j;for(i=0;i<=40;i++){var u=i/40,A=(1+2*u)*(1-u)*(1-u),B=u*(1-u)*(1-u),E=u*u*(3-2*u),F=u*u*(u-1);L.push([A*x+B*Math.cos(d)*D0+E*ex+F*Math.cos(g.h)*D0,A*y+B*Math.sin(d)*D0+E*ey+F*Math.sin(g.h)*D0])}return L}
function voltaT(t){TR=TR.filter(function(r){var dt=r.u===undefined?0:Math.min(.1,Math.max(0,T-r.u)),L=r.L,i=0,s=r.s,f=0,N=L.length-1;r.u=T;for(i=1;i<=N;i++)f+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);var fr=AVS.some(function(b){if(b.st==='portao'||b.st==='espera'||b.al<.5||T-r.t0<2)return false;var dx=b.x-r.x,dy=b.y-r.y,d=Math.hypot(dx,dy),k=r.h+Math.PI;return d<44&&dx*Math.cos(k)+dy*Math.sin(k)>0});
  r.v+=((fr?0:46)-r.v)*Math.min(1,dt*(fr?6:2.6));r.s+=r.v*dt;s=r.s;for(i=1;i<N;i++){var e=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(s<=e)break;s-=e}var a=L[i-1],b=L[i],e=Math.hypot(b[0]-a[0],b[1]-a[1])||1;r.x=a[0]+(b[0]-a[0])*Math.min(1,s/e);r.y=a[1]+(b[1]-a[1])*Math.min(1,s/e);var h=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI;r.h+=dif(h,r.h)*Math.min(1,dt*7);
  if(r.s>=f-.5||T-r.t0>60)return false;if(f-r.s<60)sobPredio(r.B,function(){trator(r.x,r.y,r.h,1,t)});else trator(r.x,r.y,r.h,1,t);return true})}
function engate(a,q,t){var BR=1.2+(a.st==='push'?Math.min(1,a.s/16)*(BM-1.2):0),N=q(92,0),re=a.h+Math.PI,al=re,dt;if(a.tb===undefined){a.tb=re;a.tt=re;a.tn=N;a.tT=T}dt=Math.min(.1,Math.max(0,T-a.tT));a.tT=T;
 if(a.st==='portao'){var u=O.mov?1:Math.min(1,a.te||0),P0=q(90,GAL?-21:21),P1=[N[0]-Math.cos(re)*(BR+TL),N[1]-Math.sin(re)*(BR+TL)],w=u*u*(3-2*u),lat=Math.max(0,Math.min(1,(u-.12)/.76));lat=lat*lat*(3-2*lat);var F=[P1[0]-P0[0],P1[1]-P0[1]],fr=[Math.cos(re),Math.sin(re)],av=F[0]*fr[0]+F[1]*fr[1],R=[F[0]-fr[0]*av,F[1]-fr[1]*av],rc=av*(w*(1+.5*Math.sin(Math.PI*w))),x=P0[0]+fr[0]*rc+R[0]*lat,y=P0[1]+fr[1]*rc+R[1]*lat,lado=dif(Math.atan2(R[1],R[0]),re)>0?1:-1;
  a.tn=N;trator(x,y,re-lado*.5*Math.sin(Math.PI*lat),1,t,u>=.97?N:null,[N[0]-fr[0]*BR,N[1]-fr[1]*BR]);a.tx1=x;a.ty1=y;return}
 var dx=N[0]-a.tn[0],dy=N[1]-a.tn[1],d=Math.hypot(dx,dy);if(d>.02&&d<6)al=re+Math.max(-1.05,Math.min(1.05,dif(Math.atan2(dy,dx),re)));else al=a.tb;a.tn=N;
 a.tb+=dif(al,a.tb)*Math.min(1,dt*5);var alvo=a.tb+Math.max(-.6,Math.min(.6,dif(a.tb,re)*.55));a.tt+=dif(alvo,a.tt)*Math.min(1,dt*3.4);
 var H=[N[0]-Math.cos(a.tb)*BR,N[1]-Math.sin(a.tb)*BR];a.tx1=H[0]-Math.cos(a.tt)*TL;a.ty1=H[1]-Math.sin(a.tt)*TL;trator(a.tx1,a.ty1,a.tt,1,t,N,H)}
// ---- chuva: IV vai de 0 (seco) a 4 (temporal) e anda devagar, para o cinza e a névoa entrarem e saírem aos poucos
function ceu(dt){var f=CLIMA.fechada(K0),v=CLIMA.grau(CLIMA.forca(K0,G.t)+(CLIMA.forca(K0,G.t+1)-CLIMA.forca(K0,G.t))*(G.t%1));if(f)v=4;else v=Math.min(v,3.5);if(ceu.k!==K0||salto||O.mov){IV=v;ceu.k=K0}else IV+=Math.max(-dt*.55,Math.min(dt*.55,v-IV));if(IV<=.02&&v<=.02){IV=0;CZ=null}ceu.x=Math.max(0,Math.min(1,(ceu.x||0)+(f?dt:-dt)*1.5));if(ceu.k0!==K0){ceu.k0=K0;ceu.x=f?1:0}}
function nv(L){var i=Math.min(3,Math.floor(IV)),u=IV-i;return L[i]+(L[i+1]-L[i])*u}
function semd(n){var x=n*48271%2147483647;return function(){x=x*48271%2147483647;return x/2147483647}}
// uma cópia cinza do aeroporto, com as poças, some e aparece por cima do original; os aviões ficam dourados
function cinza(f){if(!CZ||CZ.f!==f){var b=CZ&&CZ.b||document.createElement('canvas'),x=b.getContext('2d'),W=b.width=f.width,H=b.height=f.height,R=semd(77),n;x.drawImage(f,0,0);x.globalCompositeOperation='saturation';x.fillStyle='#808080';x.fillRect(0,0,W,H);x.globalCompositeOperation='multiply';x.fillStyle=DIA?'#CDD4DB':'#D4DBE4';x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';x.scale(D,D);
  for(n=0;n<H/D/26;n++){var X=20+R()*340,Y=150+R()*(H/D-160),r=16+R()*34,g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,DIA?'rgba(244,249,255,.2)':'rgba(170,196,226,.1)');g.addColorStop(.7,DIA?'rgba(236,243,250,.11)':'rgba(150,178,210,.05)');g.addColorStop(1,'rgba(230,238,246,0)');x.save();x.translate(X,Y);x.rotate(R()*3);x.scale(1,.42+R()*.3);x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.restore()}CZ={f:f,b:b}}
 c.globalAlpha=nv([0,.72,.95,1,1]);c.drawImage(CZ.b,0,-sobe*D);c.globalAlpha=1;var e=nv([0,.02,.1,.26,.4]);if(e>.01){c.fillStyle=DIA?'rgba(44,56,72,'+e+')':'rgba(4,8,16,'+e*.6+')';c.fillRect(0,0,cv.width,cv.height)}}
function nevoa(){var k=+DIA;if(NV&&NV.k===k)return NV.b;var b=NV&&NV.b||document.createElement('canvas');b.width=200;b.height=430;var x=b.getContext('2d'),cor=DIA?'232,236,240,':'118,128,140,',g=x.createLinearGradient(0,0,97,0),Q=semd(5),n;g.addColorStop(0,'rgba('+cor+'.92)');g.addColorStop(.34,'rgba('+cor+'1)');g.addColorStop(1,'rgba('+cor+'.18)');x.fillStyle=g;x.fillRect(0,0,200,430);
 for(n=0;n<24;n++){var X=Q()*120-10,Y=60+Q()*380,r=30+Q()*46;g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba('+cor+'.34)');g.addColorStop(1,'rgba('+cor+'0)');x.save();x.translate(X,Y);x.scale(1.5,.7);x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.restore()}NV={k:k,b:b};return b}
var GO=null;
function chove(t){var n,i;if(O.mov)t=0;if(!GO){var R=semd(31);GO=[];for(n=0;n<640;n++)GO.push([R(),R(),R()])}c.save();
 // névoa mais grossa em cima da pista; as luzes da pista furam
 var a=nv([0,0,.2,.58,.86]);c.setTransform(D,0,0,D,0,0);if(a>.01){c.globalAlpha=a;c.imageSmoothingQuality='low';c.drawImage(nevoa(),-12+Math.sin(t*.11)*10,-6+Math.sin(t*.07)*6,420,872);c.globalAlpha=1}
 var lz=Math.max(0,Math.min(1,IV-1.9));if(lz>.02){c.setTransform(D,0,0,D,0,-sobe*D);FORTE=1;luzes(function(X,y){if(y<sobe+100||y>sobe+870)return;luz(X,y,DIA?7:10,'rgba(255,190,96,',(lz*(DIA?.6:.5)).toFixed(2));ponto(X,y,1.5,'rgba('+(DIA?'217,121,26,':'255,233,196,')+lz+')')});FORTE=0}
 c.setTransform(D,0,0,D,0,0);
 // gotas: caem inclinadas para o lado do vento
 var N=Math.round(nv([0,130,260,430,640])),l=nv([9,12,19,29,40]),inc=nv([.08,.1,.16,.24,.36])*(VIR?1:-1),al=nv([0,.5,.58,.64,.7]);c.lineCap='round';
 // três profundidades: fundo fino e lento, frente comprida e forte
 for(var k=0;k<3;k++){var z=[.62,1,1.5][k];c.strokeStyle=DIA?(k===1?'rgba(255,255,255,':'rgba(84,100,120,')+al*[.55,1,.8][k]+')':'rgba(206,222,240,'+al*[.42,.66,.85][k]+')';c.lineWidth=[.7,1.05,1.5][k];c.beginPath();for(i=0;i<N;i++){if((i%8<3?0:i%8<6?1:2)!==k)continue;var g=GO[i],h=l*z*(.7+g[2]*.6),v=(g[1]+t*(.7+z*.45+g[2]*.35))%1,Y=60+v*840,X=(g[0]*520-60+(v-.5)*840*inc);c.moveTo(X,Y);c.lineTo(X+h*inc,Y+h)}c.stroke()}
 // pista fechada
 if(ceu.x>.01){c.setTransform(D,0,0,D,0,-sobe*D);c.globalAlpha=ceu.x;(HW>1100?[300,HW/2,HW-300]:[300,560]).forEach(function(y){[['rgba(120,10,10,.35)',11],['#E2473A',6.5]].forEach(function(e){c.strokeStyle=e[0];c.lineWidth=e[1];c.beginPath();c.moveTo(RX-13,y-20);c.lineTo(RX+13,y+20);c.moveTo(RX+13,y-20);c.lineTo(RX-13,y+20);c.stroke()})})}
 c.restore()}
var tph='';function tempo(){var f=CLIMA.fechada(K0),n=CLIMA.nivel(K0,G.t),v=!f&&!n?CLIMA.vem(K0):0,h=f?'<i style="--n:23px"></i><span>Fechado<small>até '+hh(CLIMA.abre(K0))+'</small></span>':n?'<i style="--n:'+Math.round(1+Math.min(1,CLIMA.forca(K0,G.t)/1.25)*22)+'px"></i><span>'+CLIMA.NOMES[n]+'</span>':v?'<i style="--n:1px"></i><span>Chuva<small>em '+v+' min</small></span>':'';if(h===tph)return;var e=el('tpo');e.hidden=!h;e.className=f?'f':'';if(h)e.innerHTML=h;tph=h}
// ---- tela
function tam(){var e=el('patio'),w=e.clientWidth,h=e.clientHeight;if(w<40||h<40)return false;if(w+'x'+h===O_x)return true;O_x=w+'x'+h;ESCALA=Math.min(w/393,h/852);var x=el('palco');x.style.left=(w-393*ESCALA)/2+'px';x.style.top=(h-852*ESCALA)/2+'px';x.style.transform='scale('+ESCALA+')';var ds=document.documentElement.style,l0=(w-393*ESCALA)/2,t0=(h-852*ESCALA)/2;ds.setProperty('--ptt',t0+(NOVO?93:129)*ESCALA+'px');ds.setProperty('--ptl',l0+(NOVO?12:84)*ESCALA+'px');ds.setProperty('--ptr',l0+(NOVO?112:12)*ESCALA+'px');D=Math.min(3,(devicePixelRatio||1)*ESCALA);cv.width=Math.round(393*D);cv.height=Math.round(852*D);c=cv.getContext('2d');FU=[];return true}
function abre(k,g){var M=PORTE[AP[k][5]].max,n=Math.ceil(M/2),j;cv=el('cvp');var volta_=!on&&retoma(k);if(k!==K0||!on){if(!volta_)solta();NOI=null;K0=k;planta(k==='GIG'&&M===12?'gal':M===4?'reg':'',k===OBRA.k?t3(k):0);NP=M+(T3===2?OBRA.n:0);O_x='';if(!volta_){ROL=-16;VR=0;RALVO=null}document.body.classList.toggle('gal',NOVO);document.body.classList.toggle('reg',REG);GY=[];for(j=0;j<n;j++)GY.push(266+j*382/(n-1));if(REG)GY=[319,411,503,595];FU=[];MEUS=G.air[k].g}
 on=true;el('patio').hidden=false;document.body.classList.add('pt');document.body.classList.toggle('gal',NOVO);document.body.classList.toggle('reg',REG);AVS.length||(VIR=vento(k,G.t).v);AVS.length||G.rt.forEach(function(r){if(r.o!==k||r.st!=='gate')return;
  // quem estava taxiando aparece já no caminho do portão
  if(taxia(r)&&!portao[r.gt]){var a=novoA(r,r.gt);descida(a,gc(a.g,a));a.s=Math.max(a.fora,a.L.tam-70*Math.min(7,(r.tx-G.t)/ritmo()));a.st='taxi';a.sc=a.al=1;pega(a);if(AVS.some(function(b){return Math.hypot(a.x-b.x,a.y-b.y)<80}))parado(r);else{portao[a.g]=a;AVS.push(a)}}else parado(r)});if(volta_)adianta(volta_.s);
 tela()}
function retoma(k){var C=CENA;CENA=null;if(!C||C.g!==G||C.k!==k||K0!==k||!AVS.length||C.t3!==(k===OBRA.k&&GAL?t3(k):0))return null;var s=(performance.now()-C.ms)/1000;if(s>75||G.t-C.gt>s*ritmo()*1.6+1)return null;
 // gente nova no portão de quem ainda recuava: quem saiu já foi
 var dono={};G.rt.forEach(function(r){if(r.o===k&&r.st==='gate')dono[r.gt]=r});AVS=AVS.filter(function(a){var d=dono[a.g],fora_=(a.st==='portao'||a.st==='push'||a.st==='espera')&&d&&d!==a.r||a.st==='espera'&&a.r.st!=='gate'||!a.vai&&a.st==='portao'&&G.rt.indexOf(a.r)<0;if(fora_){if(portao[a.g]===a)delete portao[a.g];if(pistaDe===a)pistaDe=null;filaP=filaP.filter(function(b){return b!==a})}return !fora_});return {s:s}}
function adianta(s){var fx=SOM.fx,to=SOM.tocou;SOM.fx=SOM.tocou=function(){return {q:0,fim:0}};try{acerta();for(var i=Math.min(1500,Math.round(s/.05));i>0;i--)anda(.05);AVS.forEach(function(a){if(!a.vai&&a.st!=='portao'&&a.r.st==='gate'&&a.r.gt===a.g&&a.r.sv.some(function(x){return x}))encosta(a)})}finally{SOM.fx=fx;SOM.tocou=to}}
function solta(){if(G)AVS.forEach(function(a){if(a.st!=='portao'&&a.r.st==='gate'&&a.r.tx>G.t)a.r.tx=0});AVS=[];TR=[];portao={};filaP=[];pistaDe=null;FUM=[];CUR=null;sobe=ROL=-16;VR=0;RALVO=null}
// sair da tela guarda a cena; voltar logo depois continua dela, já com os segundos que passaram
var CENA=null;function fecha(){if(!on)return;on=false;CENA={g:G,k:K0,ms:performance.now(),gt:G?G.t:0,t3:T3};if(G)AVS.forEach(function(a){var r=a.r;if(a.vai||r.st!=='gate')return;if(a.st!=='portao')r.tx=G.t+ritmo()*(a.st==='espera'?28:a.st==='final'?20:a.L?Math.max(2,(a.L.tam-a.s)/62):2);if(a.st!=='portao'){var ex=(r.tx-r.in)-13*ritmo()-(a.ex||0);if(ex>0){r.dep+=ex;a.ex=(a.ex||0)+ex}}});el('patio').hidden=true;document.body.classList.remove('pt','gal','gcd','reg')}
// posição da tela no Galeão: o dedo arrasta, solta e desliza; com o cartão aberto, o avião escolhido fica à vista acima dele
var FR=HW;function fimR(){return HW-880}
function rola(dt,topoC){FR=fimR();if(!DED&&Math.abs(VR)>4){ROL+=VR*dt;VR*=Math.pow(O.mov?.0001:.045,dt)}else if(!DED)VR=0;if(RALVO!==null){var d=RALVO-ROL;ROL+=d*Math.min(1,O.mov?1:dt*7);if(Math.abs(d)<.5){ROL=RALVO;RALVO=null}}
 var mx=FR;if(topoC){var g=gate(arg.g),a=portao[arg.g],m=Math.max(0,g.y+48-topoC),n=Math.max(0,g.y-236);mx=Math.max(FR,m);if(rola.g!==arg.g){rola.g=arg.g;ROL=ROL<m?m:ROL>n?Math.max(m,n):ROL}}else rola.g=-1;
 if(ROL<-16){ROL=-16;VR=0}if(ROL>mx){if(topoC||DED||ROL-mx<1)ROL=mx;else ROL+=(mx-ROL)*Math.min(1,dt*9);VR=0}return ROL}
function gg0(i){return gate(i)}
function terminal_(n){VR=0;RALVO=n>1?fimR():n?(T3?420:fimR()):-16}
// a obra começou ou ficou pronta com o aeroporto na tela
function obra3(){var q=t3(K0),y=ROL;if(q===T3)return;if(T3===1&&q===2){T3=2;NP=12+OBRA.n;FU=[];return}var k=K0,al=RALVO;solta();K0='';abre(k);sobe=ROL=y;RALVO=al===null?null:q?fimR():al}
function quadro(ms,dt,corre){if(!on||!G||!G.air[K0])return;if(GAL)obra3();if(!tam())return;MV=corre?1:0; // regra do Jeferson: pouso, táxi e decolagem sempre no ritmo normal; a velocidade só mexe no relógio e nos serviços

 if(corre){acerta();anda(Math.min(.05,dt)*MV)}
 var h=el('pcd'),al=0;if(arg.cd&&!h.hidden){var a=portao[arg.g];al=Math.max(0,gate(arg.g).y+56-(h.offsetTop-el('palco').offsetTop)/ESCALA)}if(GAL)al=rola(dt,!h.hidden&&arg.cd?(h.offsetTop-el('palco').offsetTop)/ESCALA:0);if(GAL&&DED)sobe=al;else sobe+=(al-sobe)*Math.min(1,dt*9);if(Math.abs(al-sobe)<.3)sobe=al;
 var v=sobe>20&&!NOVO?'on':'';if(el('pveu').className!==v)el('pveu').className=v;if(!window.SEMTELA){ceu(dt);desenha();if(IV>.02)chove(ms/1000)}}
// ---- nome, aviso de chegada e cartão
var th='',tth='',chh='',cdh='';
function escreve(id,h,ant){h=gal(h);if(h===ant)return ant;var e=el(id);if(!e.firstChild)e.innerHTML=h;else{var n=e.cloneNode(false);n.innerHTML=h;filhos(e,n)}return h}
function pedido(){var A=G.air[K0],pe=arg.esc?porId(arg.esc):null;if(pe&&(pe.st==='gate'||pe.o!==K0||A.mgr))pe=arg.esc=null;if(!pe&&!A.mgr&&escolher(K0))pe=fila(K0).filter(semPortao)[0];return pe}
function chegando(){return G.rt.filter(function(r){return r.o===K0&&r.st==='in'}).sort(function(a,b){return a.arr-b.arr})[0]}
function prox1(){var r=chegando();return r?'Próximo: '+AP[r.d][3]:'Nada para fazer agora'}
// sem ninguém esperando portão, o aviso mostra quem está pousando ou o próximo a chegar; tocar já escolhe o portão
function proxChega(A){var a=AVS.filter(function(a){return !a.vai&&/espera|final|taxi/.test(a.st)})[0],r=a?a.r:chegando();if(!r)return '<span></span>';var pd=!a&&!A.mgr,g=a?a.g:r.pt;
 return '<'+(pd?'button data-a="esc" data-i="'+r.id+'"':'div')+' class="av2">'+logo(r.al)+'<span class="tx"><b>'+AP[r.d][3]+'</b><small>'+(a?(a.st==='taxi'?'Taxiando':'Pousando')+', portão '+(g+1):(r.dv&&G.t<r.dv.c?(G.t<r.dv.b?'Indo para ':'Em ')+AP[r.dv.k][3]+', chega ':'Chega ')+quando(r.arr).replace('hoje ','')+(g>=0?', portão '+(g+1):''))+'</small></span></'+(pd?'button':'div')+'>'}
function tela(){if(!on||!G)return;var A=G.air[K0];if(!A)return mapa();var n=nivel(K0),oc=G.rt.filter(function(r){return r.o===K0&&r.st==='gate'}).length,pe=PEDE=pedido(),F=fila(K0),nm=AP[K0][3],P;CERTO={};if(pe)certos(pe).forEach(function(g){CERTO[g]=1});
 th=escreve('phud','<button data-a="ag" class="nm"><b'+(nm.length>11?' class="pq"':'')+'>'+nm+(donos().length>1?'<i>▾</i>':'')+'</b><small>'+oc+' de '+A.g+' portões, status '+n+'</small></button><div class="dir"><b class="h">'+(vel||salto?'':'<svg class="pz" viewBox="0 0 14 14" aria-label="Pausado"><path d="M2.500 1.500h3v11h-3zM8.500 1.500h3v11h-3z"/></svg>')+hh(G.t)+'</b><small'+(G.money<0?' class="ruim2"':'')+'>'+fm(G.money)+'</small></div>',th);
 var h='',quem=pe&&AP[pe.d][3],sm=pe&&pe.st==='fila'&&!semDono(pe).length&&!arg.esc;
 if(pe)h='<div class="av2 esc">'+logo(pe.al)+'<span class="tx"><b>'+quem+'</b><small>'+(arg.esc?'Toque no portão':'Escolha um portão')+'</small></span>'+(arg.esc?'<button class="rx" data-a="nesc" aria-label="Cancelar">'+X+'</button>':F.length>1?'<em>+'+(F.length-1)+'</em>':'')+'</div>';
 else if(CLIMA.fechada(K0)&&!esperas().length&&!salto&&(P=proximo())&&P-G.t>1)h='<button class="av2 bt2" data-a="pul"><span class="tx"><b>Pular até '+hh(P+.99)+'</b><small>'+(P>=CLIMA.abre(K0)&&P-CLIMA.abre(K0)<4?'A pista reabre'+(F.length?', '+F.length+' no ar':''):prox1())+'</small></span></button>';
 else if(!A.mgr&&F.length)h='<div class="av2">'+logo(F[0].al)+'<span class="tx"><b>'+AP[F[0].d][3]+'</b><small>'+(semPortao(F[0])?'No ar, libere um portão':'No ar, espera o '+pid(F[0].pt))+'</small></span>'+(F.length>1?'<em>+'+(F.length-1)+'</em>':'')+'</div>';
 else if(!acordos(K0))h='<button class="av2 bt2" data-a="nova"><span class="tx"><b>Abrir uma rota</b><small>Ainda não há voos aqui</small></span></button>';
 else if(!esperas().length&&!AVS.some(function(a){return a.st!=='portao'})&&(P=proximo())&&P-G.t>2*ritmo())h='<button class="av2 bt2" data-a="pul"><span class="tx"><b>Pular até '+hh(P+.99)+'</b><small>'+prox1()+'</small></span></button>';
 else h=proxChega(A);
 chh=escreve('pch',h,chh);tempo();
 if(GAL){var tt=T3&&sobe>(420+fimR())/2?2:sobe>210?1:0,N=[0,0,0],V=[0,0,0],nova=podeObra(K0);esperas().forEach(function(r){if(r.o===K0&&r.st==='gate')N[r.gt/6|0]++});if(pe)certos(pe).forEach(function(g){V[g/6|0]++});
  tth=escreve('ptm',(T3||nova?[0,1,2]:[0,1]).map(function(i){var n=pe?V[i]:N[i];if(i>1&&nova)return '<button data-a="ag" aria-label="Construir o Terminal 3">T3<em class="ob">+</em></button>';if(i>1&&T3===1)return '<button data-a="tm" data-i="2" class="'+(tt===2?'on':'')+'" aria-label="Terminal 3 em obras">T3<em class="ob">'+Math.floor(obraP(K0)*100)+'%</em></button>';return '<button data-a="tm" data-i="'+i+'" class="'+(tt===i?'on':'')+'" aria-pressed="'+(tt===i)+'" aria-label="Terminal '+(i+1)+(n?pe?', '+n+' portões livres':', '+n+' aviões esperando você':'')+'">T'+(i+1)+(n?'<em'+(pe?' class="lv"':'')+'>'+n+'</em>':'')+'</button>'}).join(''),tth)}
 document.body.classList.toggle('gcd',NOVO&&!!arg.cd);
 var cd=el('pcd');if(arg.cd){var r=acha();if(arg.cd===2&&!r)arg.cd=0}
 if(!arg.cd){if(!cd.hidden){cd.hidden=true;cd.innerHTML='';cdh=''}}else{var novo=cd.hidden||cd._g!==arg.g+(arg.jp?'j':'');if(novo){cd.innerHTML='';cdh='';cd._g=arg.g+(arg.jp?'j':'')}cd.hidden=false;cdh=escreve('pcd','<button class="alca" data-a="fcd" aria-label="Fechar"></button>'+cartao(K0,arg.g,1),cdh);cd.style.transform='';if(novo)fios()}
 animaP()}
function toque(e){if(Date.now()-DFIM<350)return;var b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*393,y=(e.clientY-b.top)/b.height*852+sobe,m=null,md=30,i,A=G.air[K0],pe=pedido();SOM.liga();
 var pg=Math.min(42,GY.length>1?(GY[1]-GY[0])/2:42);
 if(T3===1&&y>1088&&y<1412&&x>124){SOM.fx('clique',.3);return AC.ag()}var per=-1;if(NOVO){var dm=46;for(i=0;i<NP;i++){var gg=gate(i),dd=Math.min(Math.hypot(gg.x-x,gg.y-y),Math.hypot(gg.nx-x,gg.ny-y)+8);if(dd<dm){dm=dd;per=i}}}
 for(i=0;i<NP;i++){var g=gate(i);if(NOVO?i===per:Math.abs(y-g.y)<pg&&x>(g.e?134:233)&&x<(g.e?233:332)){var a=portao[i];SOM.fx('clique',.3);
   if(pe&&i<A.g&&(arg.esc||!a)&&!(arg.cd&&!arg.esc)){arg.esc=pe.id;AC.g({g:i});arg.g=-1;arg.cd=0;tela();return}
   // no número (ou no portão vazio) abre a janela do portão; no avião, os serviços
   var noN=NOVO?Math.hypot(gg0(i).nx-x,gg0(i).ny-y)<22:Math.abs(x-(g.e?PX+10.2:PD-10.2))<18;
   if(i<A.g&&(noN||!a)){if(arg.cd&&arg.g===i&&arg.jp)arg.cd=0;else{arg.g=i;arg.cd=1;arg.jp=1}tela();return}arg.jp=0;
   if(a&&a.st==='portao'&&!a.vai){if(arg.cd===2&&arg.g===i)arg.cd=0;else{arg.g=i;arg.cd=2}tela();return}
   if(a){a.ver=T+4;diz(a);if(arg.cd)arg.cd=0;tela();return}
   if(arg.cd&&arg.g===i)arg.cd=0;else{arg.g=i;arg.cd=1}tela();return}}
 AVS.forEach(function(a){if(/espera|portao/.test(a.st))return;var d=Math.hypot(a.x-x,vy(a.y)-y);if(d<md){md=d;m=a}});if(m){m.ver=T+4;diz(m);return}
 if(!arg.cd&&Math.hypot(x-SX,y-SY)<24){var v=vento(K0,G.t);aviso('Vento de '+('00'+v.g).slice(-3)+' graus, '+v.kt+' nós. Pista '+(VIR?'28':'10')+' em uso.','bom');return}
 if(arg.cd){arg.cd=0;tela()}}
function diz(a){aviso(a.n+', '+a.r.m+(a.vai||/push|sai|fila|corre/.test(a.st)?', indo para ':', vindo de ')+AP[a.r.d][3],'bom')}
// arrastar para rolar (só no Galeão)
var DFIM=0;(function(){var e=el('cvp'),y0=0,r0=0,an=0,at=0,mv=false,id=null;
 e.addEventListener('pointerdown',function(v){if(!GAL||id!==null||v.button)return;id=v.pointerId;y0=an=v.clientY;at=performance.now();r0=ROL;mv=Math.abs(VR)>60;VR=0;RALVO=null});
 addEventListener('pointermove',function(v){if(v.pointerId!==id)return;var d=v.clientY-y0;if(!DED){if(Math.abs(d)<8)return;DED=1;mv=true;y0=v.clientY;r0=ROL;d=0}ROL=r0-d/ESCALA;var g=performance.now(),q=g-at;if(q>8){VR=VR*.4+.6*-(v.clientY-an)/ESCALA/q*1000;an=v.clientY;at=g}});
 function fim(v){if(v.pointerId!==id)return;id=null;if(DED){if(performance.now()-at>90)VR=0;VR=Math.max(-2600,Math.min(2600,VR))}if(mv)DFIM=Date.now();DED=null;mv=false}
 addEventListener('pointerup',fim);addEventListener('pointercancel',fim);
 e.addEventListener('wheel',function(v){if(!GAL)return;v.preventDefault();RALVO=null;ROL+=v.deltaY/ESCALA},{passive:false})})();
el('cvp').addEventListener('click',toque);el('patio').addEventListener('click',function(e){if(e.target!==el('cvp'))clica.call(this,e)});
// puxar o cartão para baixo fecha
(function(){var y0=null,d=0,e=el('pcd');e.addEventListener('touchstart',function(v){y0=v.touches[0].clientY;d=0},{passive:true});e.addEventListener('touchmove',function(v){if(y0===null)return;d=Math.max(0,v.touches[0].clientY-y0);e.style.transform=d>8?'translateY('+d+'px)':''},{passive:true});e.addEventListener('touchend',function(){if(d>70){arg.cd=0;tela()}e.style.transform='';y0=null})})();
return {terminal:terminal_,vento:vento,vira:function(){return VIR},troca:function(){return TROCA},abre:abre,fecha:fecha,quadro:quadro,tela:tela,ve:function(k){return on&&k===K0},vem:function(r){if(!AVS.some(function(a){return a.r===r&&!a.vai})&&r.pt>=0&&!portao[r.pt]){var a=chega(r,r.pt);a.pre=1}},desce:function(r){return on&&AVS.some(function(a){return a.r===r&&!a.vai&&a.st!=='espera'&&a.st!=='portao'})},cabe:function(k){return PORTE[AP[k][5]].max<=12},_:function(){return {AVS:AVS,portao:portao,gate:gate,gc:gc,sobe:sobe,GAL:GAL,REG:REG,KP:KP,T:T,MOLDE:MOLDE,TIPO:TIPO,get T(){return T},tipo:tipo,MODELOS:MODELOS,figura:figura,filaP:filaP,pistaDe:pistaDe,desenha:desenha,forma:forma}}}})();
