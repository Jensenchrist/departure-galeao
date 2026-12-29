// Departure II · mapa-múndi em canvas (terra dourada em ladrilhos, rotas, aviões e logos)
var PK={'t/m0.jpg':'t/m0.jpg'},VAZ='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
function fig(n){return PK[n]||VAZ}
['logos.json','avioes.json','mapa.json'].forEach(function(f){fetch(f+'?v='+VER).then(function(r){return r.json()}).then(function(j){Object.assign(PK,j);if(window.pinta&&G)pinta(1)}).catch(function(){})});
var MAPA=(function(){
 var cv=document.getElementById('mapa'),c=cv.getContext('2d'),W=0,H=0,D=1,WW=8192,HH=4560,Y0=.358*8192,V={x:0,y:0,z:.29},ims={},LG={},hit=[],sel=null,ZM=14,VET={},QD={};
 fetch('contorno.json?v='+VER).then(function(r){return r.json()}).then(function(j){VET=j}).catch(function(){});
 var AIR=new Path2D('M12 1c.9 0 1.5 1.2 1.5 3v5l8.5 5.2v2.2l-8.5-2.6v5l2.6 2v1.7L12 21.3l-4.1 1.2v-1.7l2.6-2v-5L2 16.4v-2.2L10.5 9V4c0-1.8.6-3 1.5-3z');
 function P(la,lo){return [(lo+180)/360*WW,Y0-Math.log(Math.tan(Math.PI/4+la*Math.PI/360))*WW/2/Math.PI]}
 var XY={};for(var k in AP)XY[k]=P(AP[k][0],AP[k][1]);
 var PA=PAISES.map(function(p){var q=P(p[2],p[1]);return [p[0].toUpperCase(),q[0],q[1],p[3]]});
 function im(s){if(!PK[s])return {};if(!ims[s]){var i=new Image();i.onload=function(){i.ok=1;suja=1};i.src=PK[s];ims[s]=i}return ims[s]}
 var suja=1;
 function minz(){return Math.max(W/WW,H*.62/HH)}
 function prende(){V.z=Math.min(ZM,Math.max(minz(),V.z));var a=W/2/V.z,b=H*.42/V.z;V.x=Math.min(WW-a,Math.max(a,V.x));V.y=Math.min(HH-b*.55,Math.max(b*.55,V.y));suja=1}
 function tam(){D=Math.min(3,window.devicePixelRatio||1);W=innerWidth;H=ALT;cv.width=W*D;cv.height=H*D;prende()}
 function S(p){return [(p[0]-V.x)*V.z+W/2,(p[1]-V.y)*V.z+H*.46]}
 function U(x,y){return [(x-W/2)/V.z+V.x,(y-H*.46)/V.z+V.y]}
 // linhas de grande círculo
 var GC={};
 function gc(a,b){var k=a+b;if(GC[k])return GC[k];var r=Math.PI/180,A=AP[a],B=AP[b],v=function(p){return [Math.cos(p[0]*r)*Math.cos(p[1]*r),Math.cos(p[0]*r)*Math.sin(p[1]*r),Math.sin(p[0]*r)]},m=v(A),n=v(B),w=Math.acos(Math.max(-1,Math.min(1,m[0]*n[0]+m[1]*n[1]+m[2]*n[2])))||1e-6,o=[],N=w>.5?96:48;
  for(var i=0;i<=N;i++){var t=i/N,s=Math.sin((1-t)*w)/Math.sin(w),u=Math.sin(t*w)/Math.sin(w),x=s*m[0]+u*n[0],y=s*m[1]+u*n[1],z=s*m[2]+u*n[2];o.push(P(Math.atan2(z,Math.hypot(x,y))/r,Math.atan2(y,x)/r))}return GC[k]=o}
 function traco(L){for(var i=0,q=null;i<L.length;i++){var s=S(L[i]);if(!q||Math.abs(L[i][0]-q[0])>WW/2)c.moveTo(s[0],s[1]);else c.lineTo(s[0],s[1]);q=L[i]}}
 function trechos(r){return r.via?[gc(r.o,r.via),gc(r.via,r.d)]:[gc(r.o,r.d)]}
 // voo com escala: pousa no principal, fica PARA minutos no chão e decola para o segundo trecho. t1 e t2: chegada e saída da escala, na fração da viagem
 var PARA=25;function escala(r){var D=dur(r),p=PARA/D,a=km(r.o,r.via),b=km(r.via,r.d),x=a/(a+b),t1=x*(1-p);return {t1:t1,t2:t1+p,D:D}}
 function em(r,f,volta){var T=trechos(r),g=Math.max(0,Math.min(.9999,volta?1-f:f)),L=T[0];if(T.length>1){var x=escala(r);if(g<=x.t1)g=Math.min(.9999,g/x.t1);else if(g<x.t2){var ida=!volta;L=ida?T[1]:T[0];g=ida?0:.9999}else{g=(g-x.t2)/(1-x.t2);L=T[1]}}
  var n=(L.length-1)*g,i=Math.min(L.length-2,Math.floor(n)),p=L[i],q=L[i+1];if(Math.abs(p[0]-q[0])>WW/2)q=p;var u=n-i;return [p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,Math.atan2(q[1]-p[1],q[0]-p[0])+(volta?Math.PI:0)]}
 // divide a rota no ponto do avião: já voado e o que falta
 function corta(r,f,volta){var T=trechos(r),A=[],p=em(r,f,volta),g=Math.max(0,Math.min(.9999,volta?1-f:f)),n;if(T.length>1){var x=escala(r);n=g<x.t1?Math.floor((T[0].length-1)*g/x.t1):g<x.t2?T[0].length-1:T[0].length+Math.floor((T[1].length-1)*(g-x.t2)/(1-x.t2));A=T[0].concat(T[1])}else{A=T[0];n=Math.floor((A.length-1)*g)}
  var u=A.slice(0,n+1).concat([p]),v=[p].concat(A.slice(n+1));return volta?[v.slice().reverse(),u.slice().reverse(),p]:[u,v,p]}
 function chapa(a){var f=PK['lg/'+a+'.webp'],mc=f&&MARCA[a];if(LG[a]&&(LG[a].f||!f))return LG[a];var b=document.createElement('canvas'),x=b.getContext('2d'),L=LG[a]={cv:b,w:46,h:21,f:f||!AL[a][3]};b.width=46*3;b.height=21*3;
  function fundo(){x.globalCompositeOperation='source-over';x.fillStyle=mc||'#F1E3BF';x.beginPath();var w=138,h=63,r=18;x.moveTo(r,0);x.arcTo(w,0,w,h,r);x.arcTo(w,h,0,h,r);x.arcTo(0,h,0,0,r);x.arcTo(0,0,w,0,r);x.fill()}
  fundo();x.fillStyle='#3A2E1C';x.font='700 24px Roboto,Arial';x.textAlign='center';x.textBaseline='middle';var n=AL[a][0];if(mc)x.fillStyle='#F6F0E6';if(!f){while(x.measureText(n).width>124&&n.indexOf(' ')>0)n=n.slice(0,n.lastIndexOf(' '));x.fillText(n,69,33,126)}
  else{var i=new Image();i.onload=function(){fundo();if(!mc)x.globalCompositeOperation='multiply';var k=Math.min((mc?126:114)/i.width,(ALTA[a]?56:42)/i.height);x.drawImage(i,69-i.width*k/2,31.5-i.height*k/2,i.width*k,i.height*k)};i.src=f}return L}
 // de perto, a terra é desenhada em vetor para continuar nítida
 var TX=null;function textura(){if(TX)return TX;var b=document.createElement('canvas'),x=b.getContext('2d'),n=256;b.width=b.height=n;var d=x.createImageData(n,n),g=[];for(var i=0;i<n*n;i++)g.push(Math.random()+Math.random()-1);
  for(var i=0;i<n*n;i++){var X=i%n,Y=(i/n)|0,v=1+.06*g[i]+.09*(g[i]+g[Y*n+(X+1)%n]+g[((Y+1)%n)*n+X]+g[((Y+1)%n)*n+(X+1)%n])/4;d.data[i*4]=202*v;d.data[i*4+1]=152*v;d.data[i*4+2]=96*v;d.data[i*4+3]=255}x.putImageData(d,0,0);return TX=c.createPattern(b,'repeat')}
 function perto(al){var a=U(0,0),e=U(W,H),L=[];for(var y=Math.max(0,Math.floor(a[1]/512));y<=Math.min(8,Math.floor(e[1]/512));y++)for(var x=Math.max(0,Math.floor(a[0]/512));x<=Math.min(15,Math.floor(e[0]/512));x++){var k=x+'_'+y;if(!QD[k]&&VET[k])QD[k]=VET[k].map(function(s){return new Path2D(s)});L.push([x*512,y*512,QD[k]])}
  if(!Object.keys(VET).length)return;c.save();c.globalAlpha=al;c.fillStyle='#0E0F11';c.fillRect(0,0,W,H);var o=S([0,0]),t=textura();if(t.setTransform)t.setTransform(new DOMMatrix([.5,0,0,.5,o[0]%128,o[1]%128]));
  function cada(f){L.forEach(function(q){if(!q[2])return;var p=S([q[0],q[1]]);c.save();c.beginPath();c.rect(p[0]-.3,p[1]-.3,512*V.z+.6,512*V.z+.6);c.clip();c.translate(p[0],p[1]);c.scale(V.z/20,V.z/20);f(q[2],20/V.z);c.restore()})}
  c.lineJoin='round';
  // a textura fica em pixels de tela: preenche recortando pela terra
  L.forEach(function(q){if(!q[2])return;var p=S([q[0],q[1]]);c.save();c.beginPath();c.rect(p[0]-.3,p[1]-.3,512*V.z+.6,512*V.z+.6);c.clip();c.translate(p[0],p[1]);c.scale(V.z/20,V.z/20);c.clip(q[2][0]);c.scale(20/V.z,20/V.z);c.translate(-p[0],-p[1]);c.fillStyle=t;c.fillRect(Math.max(0,p[0]-1),Math.max(0,p[1]-1),W,H);c.restore()});
  cada(function(q,u){c.strokeStyle='rgba(30,24,18,.85)';c.lineWidth=1.5*u;c.stroke(q[2])});c.restore()}
 function bola(p,r,f,s,l){c.beginPath();c.arc(p[0],p[1],r,0,7);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=l||2;c.stroke()}}
 function voos(){var o=[],t=G.t;G.rt.forEach(function(r){var d=dur(r);r.out.forEach(function(u){if(t>=u[0])o.push([r,(t-u[0])/(u[1]-u[0]),0,u[1]])});if(r.st==='in'&&r.dv){var v=r.dv,x={o:r.o,d:v.k,via:null},f=t<v.b?[r,(t-v.a)/(v.b-v.a),1,r.arr]:t<v.c?[r,1,1,r.arr]:[r,1-(r.arr-t)/(r.arr-v.c),1,r.arr];f.r=x;f.ida=t<v.c;f.chao=t>=v.b&&t<v.c;o.push(f)}else if(r.st==='in'&&r.arr-t<d)o.push([r,1-(r.arr-t)/d,1,r.arr]);
   if(r.st==='fila'){var f=[r,1,1,Infinity];f.k=1;o.push(f)}else if(r.st==='gate'&&orb[r.id]&&orb[r.id].q){var b=orb[r.id];b.f=b.f||agora+(DESCE[r.id]||0)*1000;var k=Math.min(1,1-(agora-b.f)/1500);if(k>0){var f=[r,1,1,-1];f.k=k;o.push(f)}else delete orb[r.id]}});return o}
 // espera em volta do aeroporto: sem portão, o avião chega na borda do mostrador e fica dando voltas
var LADO={};var orb={},orbG=null,agora=0;function raio(r){return 23+(r.id%3)*7}
 function vaga(r){return direto1(r)}
 // ---- dia e noite: a sombra segue o Sol na hora do jogo (hora de Brasília = UTC-3)
 var RD=Math.PI/180,CID=null,mN=null,mT=-1e9,spr=null;
 fetch('cidades.json?v='+VER).then(function(r){return r.json()}).then(function(j){CID=j}).catch(function(){});
 function sol(){var d=G.t/1440;return {de:-23.44*Math.cos(2*Math.PI*d/365)*RD,lo:-(((G.t%1440)/60+3)%24-12)*15*RD}} // o dia 1 é o solstício de dezembro
 function noiteEm(X,Y,q){var la=2*Math.atan(Math.exp((Y0-Y)*2*Math.PI/WW))-Math.PI/2,a=Math.asin(Math.sin(la)*Math.sin(q.de)+Math.cos(la)*Math.cos(q.de)*Math.cos((X/WW*360-180)*RD-q.lo))/RD,k=Math.min(1,Math.max(0,(4-a)/14));return k*k*(3-2*k)}
 // máscara do mundo inteiro em baixa resolução, refeita a cada 2 minutos de jogo; multiplica o mapa
 function sombra(){if(Math.abs(G.t-mT)>=2){mT=G.t;var w=256,h=142,q=sol(),la=[],lo=[],i=0,x,y;if(!mN){mN=document.createElement('canvas');mN.width=w;mN.height=h}var X=mN.getContext('2d'),I=X.createImageData(w,h),B=I.data;
   for(x=0;x<w;x++)lo.push(Math.cos((x+.5)/w*2*Math.PI-Math.PI-q.lo));
   for(y=0;y<h;y++){var a=2*Math.atan(Math.exp((Y0-(y+.5)/h*HH)*2*Math.PI/WW))-Math.PI/2,sa=Math.sin(a)*Math.sin(q.de),ca=Math.cos(a)*Math.cos(q.de);for(x=0;x<w;x++){var k=Math.min(1,Math.max(0,(4-Math.asin(sa+ca*lo[x])/RD)/14)),t=k*(1-k)*4*.13;k=k*k*(3-2*k);B[i++]=255-k*181;B[i++]=255-k*170-t*70;B[i++]=255-k*146-t*150;B[i++]=255}}
   X.putImageData(I,0,0)}
  var o=S([0,0]);c.globalCompositeOperation='multiply';c.imageSmoothingQuality='high';c.drawImage(mN,o[0],o[1],WW*V.z,HH*V.z);c.globalCompositeOperation='source-over'}
 // luzes das cidades, desenhadas junto com o fundo
 function luzes(){if(O.luz===2||!CID)return;var n=c,q=sol(),ch=O.luz===1;n.globalCompositeOperation='lighter';
   if(!spr){spr=document.createElement('canvas');spr.width=spr.height=64;var x=spr.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,236,190,1)');gr.addColorStop(.12,'rgba(255,196,110,.85)');gr.addColorStop(.35,'rgba(240,140,50,.28)');gr.addColorStop(1,'rgba(220,110,30,0)');x.fillStyle=gr;x.fillRect(0,0,64,64)}
   var mn=ch?(V.z<.25?90:V.z<.6?30:15):V.z<.25?250:V.z<.8?60:V.z<2?30:15,e=Math.pow(V.z/.29,.42),v={},ps=[];for(var k in G.air)v[k]=1;G.rt.forEach(function(r){v[r.d]=1;if(r.via)v[r.via]=1});for(var k in v){var s=S(XY[k]);if(s[0]>-90&&s[0]<W+90&&s[1]>-90&&s[1]<H+90)ps.push(s)}
   var a=U(-40,-40),b=U(W+40,H+40);for(var i=0;i<CID.length&&CID[i+2]>=mn;i+=3){var X=CID[i],Y=CID[i+1];if(X<a[0]||X>b[0]||Y<a[1]||Y>b[1])continue;var nn=noiteEm(X,Y,q);if(nn<.05)continue;var s=S([X,Y]),f=Math.pow(CID[i+2]/1000,.27),R=Math.min(30,4.1*f*e),al=Math.min(1,.32+.58*f)*(.7+(i%7)/20)*nn*nn;
    for(var j=0;j<ps.length;j++){var u=Math.hypot((ps[j][0]+22-s[0])*.7,ps[j][1]-s[1]);if(u<44)al*=.3+.7*u/44}n.globalAlpha=al;n.drawImage(spr,s[0]-R,s[1]-R,R*2,R*2)}
   n.globalAlpha=1;n.globalCompositeOperation='source-over'}
 function fundo(ms,nt){
  c.setTransform(D,0,0,D,0,0);c.fillStyle='#0E0F11';c.fillRect(0,0,W,H);c.imageSmoothingEnabled=true;
  var b=im('t/m0.jpg'),o=S([0,0]);if(b.complete&&b.ok)c.drawImage(b,o[0],o[1],WW*V.z,HH*V.z);
  if(V.z*D>.33){var a=U(0,0),e=U(W,H);for(var y=Math.max(0,Math.floor(a[1]/1024));y<=Math.min(4,Math.floor(e[1]/1024));y++)for(var x=Math.max(0,Math.floor(a[0]/1024));x<=Math.min(7,Math.floor(e[0]/1024));x++){var i=im('t/'+x+'_'+y+'.jpg');if(i.ok){var q=S([x*1024,y*1024]),h=Math.min(1024,HH-y*1024);c.drawImage(i,q[0],q[1],1024*V.z+.6,h*V.z+.6)}}}
  if(V.z>1.25)perto(Math.min(1,(V.z-1.25)/.8));
  c.fillStyle='rgba(16,15,14,.13)';c.fillRect(0,0,W,H);
  if(nt){sombra();luzes()}
  c.textAlign='center';c.textBaseline='middle';
  PA.forEach(function(p){var w=p[3]*V.z,f=Math.min(17,Math.max(8,w*.055));if(w<62)return;var s=S([p[1],p[2]]);if(s[0]<-80||s[0]>W+80||s[1]<-20||s[1]>H+20)return;c.font='700 '+f+'px "Liberation Serif",Georgia,"Times New Roman",serif';var es=Math.min(7,f*.32);if('letterSpacing' in c)c.letterSpacing=es+'px';if(c.measureText(p[0]).width>w*.86){f*=.8;c.font='700 '+f+'px Georgia,serif'}if(c.measureText(p[0]).width<w*1.05&&f>=6.5){c.fillStyle=nt&&noiteEm(p[1],p[2],nt)>.45?'rgba(255,214,150,.62)':'rgba(34,24,12,.86)';c.fillText(p[0],s[0],s[1])}});
  if('letterSpacing' in c)c.letterSpacing='0px';
 }
 // fundo pronto (mapa, noite, luzes e nomes de países) numa imagem com folga em volta: ao arrastar ela só desliza,
 // e é refeita quando a folga acaba, o zoom muda bastante, o Sol anda ou o mapa para
 var Fc=null,Fr={},Fv='',FG=90;
 // chuva: cada nuvem é pintada numa folha própria, com as cores do radar, e a folha anda no mapa. A forma muda aos poucos
 var PAL=[[.32,100,180,255,0],[.38,84,164,255,165],[.52,56,118,250,222],[.68,108,92,240,218],[.85,186,84,216,230],[1.02,246,176,84,240],[1.12,255,234,104,246],[1.32,255,253,228,250]],QN=0;
 function folha(n,t){var q=Math.floor((t-n.t0)/(n.a>400?24:14)),e=CLIMA.env(n,t)*n.p;if(n.f&&(n.fq===q||QN>0))return n.f;QN++;n.fq=q;var w=n.a>400?190:120,h=Math.max(24,Math.round(w*n.b/n.a)),b=n.f||(n.f=document.createElement('canvas'));b.width=w;b.height=h;var x=b.getContext('2d'),I=x.createImageData(w,h),d=I.data,i,j,hr=(t-n.t0)/60;
  for(j=0;j<h;j++)for(i=0;i<w;i++){var f=e*CLIMA.ponto(n,((i+.5)/w-.5)*n.a*3.7,((j+.5)/h-.5)*n.b*3.7,hr);if(f<PAL[0][0])continue;var p=0;while(p<PAL.length-2&&f>PAL[p+1][0])p++;var u=Math.min(1,(f-PAL[p][0])/(PAL[p+1][0]-PAL[p][0])),o=(j*w+i)*4;for(var z=0;z<4;z++)d[o+z]=PAL[p][z+1]+(PAL[p+1][z+1]-PAL[p][z+1])*u}x.putImageData(I,0,0);return b}
 function nuvens(){QN=0;var t=G.t;c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';CLIMA.ativas(t).forEach(function(n){if(CLIMA.env(n,t)*n.p<.3)return;var o=CLIMA.onde(n,t),s=S(P(o[1]===undefined?0:o[0],o[1])),s1=S(P(o[0]+1,o[1]+1)),kx=(s1[0]-s[0])/(111.3*Math.cos(o[0]*Math.PI/180)),ky=(s[1]-s1[1])/111.3,R=n.a*2*Math.max(kx,ky);if(s[0]<-R||s[0]>W+R||s[1]<-R||s[1]>H+R)return;
   var f=folha(n,t);c.save();c.globalAlpha=.9;c.translate(s[0],s[1]);c.scale(kx,ky);c.rotate(Math.atan2(-n.ly,n.lx));c.drawImage(f,-n.a*1.85,-n.b*1.85,n.a*3.7,n.b*3.7);c.restore()});c.restore()}
 function desenha(ms){
  var nt=G&&O.noi?sol():null,n=0,q;for(q in ims)if(ims[q].ok)n++;var k=[W,H,D,nt?Math.floor(G.t/(window.salto?15:2))+'/'+O.luz+'/'+G.rt.length:'',n,VET?1:0,CID?1:0].join(),v=V.x+','+V.y+','+V.z,z,x,y,w,h;
  function pos(){z=V.z/Fr.z;w=(W+2*FG)*z;h=(H+2*FG)*z;x=(Fr.x-V.x)*V.z+W/2-w/2;y=(Fr.y-V.y)*V.z+H*.46-h*.46}
  if(Fr.k===k)pos();
  if(Fr.k!==k||(v!==Fr.v&&(v===Fv||z>1.16||z<.86||x>0||y>0||x+w<W||y+h<H))){var c0=c,w0=W,h0=H;if(!Fc)Fc=document.createElement('canvas');W+=2*FG;H+=2*FG;var pw=Math.round(W*D),ph=Math.round(H*D);if(Fc.width!==pw||Fc.height!==ph){Fc.width=pw;Fc.height=ph}c=Fc.getContext('2d');fundo(ms,nt);c=c0;W=w0;H=h0;Fr={k:k,v:v,x:V.x,y:V.y,z:V.z};pos()}
  Fv=v;c.setTransform(D,0,0,D,0,0);c.globalAlpha=1;c.drawImage(Fc,x,y,w,h);c.textAlign='center';c.textBaseline='middle';
  if(!G)return;hit=[];agora=ms;if(orbG!==G){orb={};orbG=G}
  var dest={},own=G.air;G.rt.forEach(function(r){dest[r.d]=1;if(r.via)dest[r.via]=1});
  nuvens();
  // aeroportos comuns
  var rr=V.z>3?5:V.z>.6?3.2:V.z>.25?2.4:1.6;for(var k in XY){if(own[k]||dest[k])continue;var s=S(XY[k]);if(s[0]<0||s[0]>W||s[1]<0||s[1]>H)continue;if(V.z<.4&&AP[k][5]<1)continue;bola(s,rr+(AP[k][5]>=3?.8:0),nt&&noiteEm(XY[k][0],XY[k][1],nt)>.45?'rgba(120,120,120,.55)':'rgba(64,64,64,.7)',null);if(V.z>.2)hit.push([k,s[0],s[1],1])}
  // rotas
  var seg={};G.rt.forEach(function(r){trechos(r).forEach(function(L,i){seg[i+r.o+(r.via||'')+r.d]=L})});
  if(O.lin)(nt?[['#17140f',3.4,.4],['#FF9A45',5,.13],['#FFDDA8',1.2,.7]]:[['#17140f',3.4,.6],['#FFE2B4',1,.4]]).forEach(function(e){c.globalAlpha=e[2];c.strokeStyle=e[0];c.lineWidth=e[1];c.lineJoin='round';c.beginPath();for(var k in seg)traco(seg[k]);c.stroke()});c.globalAlpha=1;
  for(var k in dest)if(!own[k]){var s=S(XY[k]);if(!O.mov){var pl=(ms/2000+(k.charCodeAt(0)*7+k.charCodeAt(1)*3+k.charCodeAt(2))%20/20)%1;c.globalAlpha=(1-pl)*.6;bola(s,5+pl*11,null,'#FFE2B4',1.2);c.globalAlpha=1}bola(s,4.4,'#FFF3DC','#17140f',2);hit.push([k,s[0],s[1],2])}
  var esp={};G.rt.forEach(function(r){if(r.st==='gate'&&!own[r.o].mgr)esp[r.o]=(esp[r.o]||0)+1});
  // meus aeroportos: ponto âmbar com brilho e um pulso fino; com avião esperando, pulsa mais rápido e mais forte
  for(var k in own){var s=S(XY[k]),R=V.z<.16?4.6:V.z<.24?5.2:6,es=esp[k],g=c.createRadialGradient(s[0],s[1],R*.6,s[0],s[1],R*2.9);g.addColorStop(0,'rgba(255,176,88,.5)');g.addColorStop(1,'rgba(255,160,70,0)');bola(s,R*2.9,g,null);
   if(!O.mov)for(var v=0;v<(es?2:1);v++){var u=(ms/(es?1500:2800)+v*.5)%1;c.globalAlpha=(1-u)*(1-u)*(es?.95:.6);bola(s,R+u*R*(es?2.6:2),null,'#FFC274',es?1.7:1.2)}c.globalAlpha=1;
   bola(s,R,'#FFC27A','#17140f',2);hit.push([k,s[0],s[1],3,24])}
  // nomes
  // prefixo (GIG) e, de perto, a cidade embaixo; nos outros aeroportos só o prefixo, bem discreto
  var cx=[];function nome(k,cor,tipo){var s=S(XY[k]);if(s[0]<-20||s[0]>W+20||s[1]<0||s[1]>H)return;var f=tipo===2?10.5:tipo?13:14.5,n=tipo!==2&&V.z>=.24?AP[k][3]:'';c.font='700 '+f+'px Roboto,Arial';var w=c.measureText(k).width,w2=0;if(n){c.font='400 11.5px Roboto,Arial';w2=c.measureText(n).width}
   var w0=Math.max(w,w2),h=n?15:f*.6,d=own[k]?(V.z<.24?10:12):tipo===2?7:9,L=[[s[0]+d,s[1],0],[s[0]-d-w0,s[1],1],[s[0]-w0/2,s[1]+d+h,2]];
   for(var i=0;i<3;i++){var q=L[i],b=[q[0]-2,q[1]-h,q[0]+w0+2,q[1]+h];if(b[0]<2||b[2]>W-2)continue;if(cx.some(function(z){return b[0]<z[2]&&b[2]>z[0]&&b[1]<z[3]&&b[3]>z[1]}))continue;cx.push(b);c.textAlign='left';c.lineJoin='round';
    var al=function(m){return q[0]+(q[2]===1?w0-m:q[2]===2?(w0-m)/2:0)},esc=function(t,x,y,r){if(tipo===2){c.fillStyle=r;c.fillText(t,x,y);return}c.strokeStyle='rgba(8,8,8,'+(tipo===2?.55:.85)+')';c.lineWidth=tipo===2?2.4:3.4;c.strokeText(t,x,y);c.fillStyle=r;c.fillText(t,x,y)};
    c.font='700 '+f+'px Roboto,Arial';esc(k,al(w),q[1]-(n?6.5:0),cor);if(n){c.font='400 11.5px Roboto,Arial';esc(n,al(w2),q[1]+7.5,'#F6F0E6')}return}}
  // nenhum nome passa por cima do ponto de um destino seu
  [own,dest].forEach(function(l){for(var k in l){var s=S(XY[k]);cx.push([s[0]-6,s[1]-6,s[0]+6,s[1]+6])}});
  for(var k in own)nome(k,'#FFC274',0);G.rt.forEach(function(r){if(r.dv&&r.st==='in'&&!own[r.dv.k]&&!dest[r.dv.k])nome(r.dv.k,'#FFE2B4',1)});if(V.z>.13)for(var k in dest)if(!own[k])nome(k,'#FFE2B4',1);
  if(V.z>.7)for(var k in XY)if(!own[k]&&!dest[k])nome(k,nt&&noiteEm(XY[k][0],XY[k][1],nt)>.45?'rgba(136,136,136,.7)':'rgba(82,82,82,.82)',2);
   // avião parado (escala ou desvio): fica ao lado do ponto, no primeiro lugar que não cobre nome, ponto nem outro avião
  function lado(id,q){var L=[[-15,-8],[0,-17],[15,-9],[-16,6],[-10,16],[8,17],[16,8],[-14,-26],[14,-26],[-27,-14],[-28,3],[0,-29],[-24,18],[0,28]],bate=function(o){var b=[q[0]+o[0]-9,q[1]+o[1]-9,q[0]+o[0]+9,q[1]+o[1]+9];return cx.some(function(z){return b[0]<z[2]&&b[2]>z[0]&&b[1]<z[3]&&b[3]>z[1]})},v=LADO[id],n=0;while(n<L.length&&bate(L[n]))n++;if(n===L.length){delete LADO[id];return null}if(v>n&&v-n<3&&!bate(L[v]))n=v;LADO[id]=n;var o=L[n];cx.push([q[0]+o[0]-8,q[1]+o[1]-8,q[0]+o[0]+8,q[1]+o[1]+8]);return o}
  var JUNTO={};
 // aviões e logos
  var F=voos(),es=V.z<.16?.72:Math.min(1.3,1.05+Math.max(0,V.z-1)*.06);c.lineJoin='round';c.lineCap='round';
  F.forEach(function(f){if(f.k!==undefined)return;var q=corta(f.r||f[0],f[1],f[2]&&!f.ida),m=sel&&sel[0]===f[0]&&sel[3]===f[3];f.p=q[2];if((!O.lin||f.chao)&&!m)return;
   c.strokeStyle='#FFE2B4';c.globalAlpha=m?.95:.6;c.lineWidth=m?2:1.4;c.setLineDash([4,6]);c.lineDashOffset=O.mov?0:-(ms/70)%10;c.beginPath();traco(q[1]);c.stroke();c.setLineDash([]);
   c.globalAlpha=1;c.lineWidth=m?3:2;c.strokeStyle='#F0A857';if(m){c.shadowColor='#F0A857';c.shadowBlur=8}c.beginPath();traco(q[0]);c.stroke();c.shadowBlur=0;
   if(q[0].length>2&&!O.mov){var u=(ms/2600+f[0].id*.37)%1,j=u*(q[0].length-1),a=q[0][Math.floor(j)],b=q[0][Math.ceil(j)];if(Math.abs(a[0]-b[0])<WW/2){var s=S([a[0]+(b[0]-a[0])*(j%1),a[1]+(b[1]-a[1])*(j%1)]),R=m?10:7,g=c.createRadialGradient(s[0],s[1],0,s[0],s[1],R);g.addColorStop(0,'rgba(255,244,220,.95)');g.addColorStop(1,'rgba(240,168,87,0)');c.fillStyle=g;c.beginPath();c.arc(s[0],s[1],R,0,7);c.fill()}}});c.lineCap='butt';
// tamanho único a viagem toda; só cresce ao sair e encolhe já em cima do aeroporto (cerca de 1,4 s reais em qualquer velocidade)
var jan=1.4*(window.salto?8:VEL[window.vel||2]);F.forEach(function(f){var p=f.p,s=p?S(p):S(XY[f[0].o]),he=p?p[2]:0,volta1=0;if(f.k!==undefined){var ob=orb[f[0].id]||(orb[f[0].id]={a:f[0].id*1.9,ms:ms});ob.q=1;var an=ob.a+(O.mov?0:(ms-ob.ms)/2700),ra=raio(f[0])*Math.min(1,f.k*1.15);s=[s[0]+Math.cos(an)*ra,s[1]+Math.sin(an)*ra];he=an+Math.PI/2;volta1=1}else if(f[2]&&!f.ida&&f[1]>.5&&G.air[f[0].o]&&!vaga(f[0])){var ct=S(XY[f[0].o]),ra=raio(f[0]);volta1=2;if(Math.hypot(s[0]-ct[0],s[1]-ct[1])<ra){var an=he+Math.PI;s=[ct[0]+Math.cos(an)*ra,ct[1]+Math.sin(an)*ra];orb[f[0].id]={a:an,ms:ms}}}if(f.ida&&!f.chao){var ct=S(XY[f[0].o]),ra=raio(f[0]);if(Math.hypot(s[0]-ct[0],s[1]-ct[1])<ra)s=[ct[0]+Math.cos(he)*ra,ct[1]+Math.sin(he)*ra]}var fr=Math.max(0,Math.min(1,f[1])),h0=volta1===2?1:f.ida&&!f.chao?Math.min(1,(1-fr)*dur(f.r)/jan):volta1?f.k:Math.min(1,Math.min(fr,1-fr)*dur(f.r||f[0])/jan),es1=0;if(f[0].via&&f.k===undefined&&!f.r){var ec=escala(f[0]),gg=f[2]?1-fr:fr,dm=gg<ec.t1?ec.t1-gg:gg>ec.t2?gg-ec.t2:0,hv=Math.min(1,dm*ec.D/jan);if(hv<1&&hv<h0){h0=hv;es1=1;s=S(p);he=p[2];var cv0=S(XY[f[0].via]),pa=1-hv*hv*(3-2*hv),lp=lado(f[0].id,cv0)||[0,-17];s=[s[0]+(cv0[0]+lp[0]-s[0])*pa,s[1]+(cv0[1]+lp[1]-s[1])*pa]}}if(f.chao){es1=1;h0=0;var kk=f[0].dv.k;if(JUNTO[kk])return;JUNTO[kk]=1;var lp=lado('d'+kk,s);if(!lp)return;s=[s[0]+lp[0],s[1]+lp[1]];f.qt=G.rt.filter(function(x){return x.dv&&x.st==='in'&&x.dv.k===kk&&G.t>=x.dv.b&&G.t<x.dv.c}).length}var al=h0*h0*(3-2*h0),cr=es1?.5+.6*al:.12+.98*al,ap=es1?1:Math.min(1,h0/.2);if(s[0]<-30||s[0]>W+30||s[1]<-30||s[1]>H+30)return;if(!O.mov){var pu=(ms/1500+f[0].id*.21)%1;c.globalAlpha=(1-pu)*.5*al;bola(s,9+pu*13,null,'#FFE2B4',1.1);c.globalAlpha=1}var gz=.85+MD[f[0].m][0]*.13,z=es*gz*cr;c.globalAlpha=ap;
   c.save();c.translate(s[0]+(2+4*al),s[1]+(2+7*al));c.rotate(he+Math.PI/2);c.scale(z,z);c.translate(-12,-12);c.fillStyle='rgba(0,0,0,'+(.45-.2*al)+')';c.fill(AIR);c.restore();
   c.save();c.translate(s[0],s[1]);c.rotate(he+Math.PI/2);c.scale(z,z);c.translate(-12,-12);c.fillStyle='#17181A';c.strokeStyle='#FFE2B4';c.lineWidth=1.3;c.fill(AIR);c.stroke(AIR);c.restore();c.globalAlpha=1;if(f.qt>1){bola([s[0]+9,s[1]-7],6.2,'#F0A857','#17140f',1.4);c.font='700 9px Roboto,Arial';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#17140f';c.fillText(f.qt,s[0]+9,s[1]-6.6)}
   hit.push(['voo',s[0],s[1],4,f]);var m=sel&&sel[0]===f[0]&&sel[3]===f[3];
   if(!m&&O.rot===1&&V.z>=.15){var tx=voo(f[0]),fz=V.z<.24?10:12.5;c.globalAlpha=ap*al;c.font='700 '+fz+'px Roboto,Arial';c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle='rgba(8,8,8,.85)';c.lineWidth=3.2;var lw=c.measureText(tx).width,dx0=13*es*gz,ch=fz*.62;[[dx0,-9],[-dx0-lw,-9],[dx0,11],[-dx0-lw,11]].some(function(q){var px=s[0]+q[0],py=s[1]+q[1],b=[px-2,py-ch,px+lw+2,py+ch];if(cx.some(function(z){return b[0]<z[2]&&b[2]>z[0]&&b[1]<z[3]&&b[3]>z[1]}))return false;cx.push(b);c.strokeText(tx,px,py);c.fillStyle='#FFE2B4';c.fillText(tx,px,py);return true});c.globalAlpha=1}
   if(m||(!O.rot&&V.z>=.15)){var h=chapa(f[0].al),n=m?1.35:V.z<.24?.72:1;n*=.55+.45*al;c.globalAlpha=ap*al;var dx=13*es*cr;c.drawImage(h.cv,s[0]+dx,s[1]-20*n-4,h.w*n,h.h*n);c.globalAlpha=1}});
 }
 // gestos
 var pts={},ult=null,mov=0,ini=0,vel=[0,0],tl=0;
 function xy(e){return [e.clientX,e.clientY]}
 cv.addEventListener('pointerdown',function(e){SOM.liga();cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);pts[e.pointerId]=xy(e);mov=Object.keys(pts).length>1?99:0;ini=Date.now();ult=null;vel=[0,0]});
 cv.addEventListener('pointermove',function(e){if(!pts[e.pointerId])return;var a=pts[e.pointerId],b=xy(e),I=Object.keys(pts);
  if(I.length===1){var dx=b[0]-a[0],dy=b[1]-a[1];mov+=Math.abs(dx)+Math.abs(dy);if(mov>6){V.x-=dx/V.z;V.y-=dy/V.z;vel=[dx,dy];tl=Date.now();prende()}pts[e.pointerId]=b}
  else{var o=pts[I[0]===String(e.pointerId)?I[1]:I[0]],d0=Math.hypot(a[0]-o[0],a[1]-o[1]),d1=Math.hypot(b[0]-o[0],b[1]-o[1]),m=[(b[0]+o[0])/2,(b[1]+o[1])/2],m0=[(a[0]+o[0])/2,(a[1]+o[1])/2],u=U(m0[0],m0[1]);V.z*=d1/(d0||1);V.z=Math.min(ZM,Math.max(minz(),V.z));V.x=u[0]-(m[0]-W/2)/V.z;V.y=u[1]-(m[1]-H*.46)/V.z;prende();pts[e.pointerId]=b;mov=99}});
 var ut=0,ux=0,uy=0;function fim(e){if(!pts[e.pointerId])return;delete pts[e.pointerId];if(e.type==='pointerup'&&mov<=8&&Date.now()-ini<600){var x=e.clientX,y=e.clientY,b=null,bd=1e9;if(Date.now()-ut<320&&Math.hypot(x-ux,y-uy)<30){var u=U(x,y);alvo={x:u[0],y:u[1],z:Math.min(ZM,V.z*2.4)};ut=0;return}ut=Date.now();ux=x;uy=y;hit.forEach(function(h){var d=Math.hypot(h[1]-x,h[2]-y),l=h[3]===3?Math.max(26,h[4]):h[3]===4?20:h[3]===2?22:18;if(d<l){d-=h[3]===3?14:h[3]*2;if(d<bd){bd=d;b=h}}});if(b&&b[3]===4)TELA.voo(b[4]);else if(b)TELA.aero(b[0]);else TELA.vazio()}else if(Date.now()-tl>60)vel=[0,0]}
 cv.addEventListener('pointerup',fim);cv.addEventListener('pointercancel',fim);
 cv.addEventListener('wheel',function(e){e.preventDefault();var u=U(e.clientX,e.clientY);V.z*=Math.exp(-e.deltaY*.0016);V.z=Math.min(ZM,Math.max(minz(),V.z));V.x=u[0]-(e.clientX-W/2)/V.z;V.y=u[1]-(e.clientY-H*.46)/V.z;prende()},{passive:false});
 addEventListener('resize',tam);
 var alvo=null;
 function vai(k,z){alvo={x:XY[k][0],y:XY[k][1],z:z||Math.max(V.z,.29)}}
 function quadro(ms){if(alvo){var f=O.mov?1:.14;V.x+=(alvo.x-V.x)*f;V.y+=(alvo.y-V.y)*f;V.z+=(alvo.z-V.z)*f;prende();if(Math.abs(alvo.z-V.z)<.002&&Math.hypot(alvo.x-V.x,alvo.y-V.y)*V.z<1)alvo=null;if(Object.keys(pts).length)alvo=null}
  else if(!Object.keys(pts).length&&(Math.abs(vel[0])+Math.abs(vel[1])>.3)&&!O.mov){V.x-=vel[0]/V.z;V.y-=vel[1]/V.z;vel[0]*=.92;vel[1]*=.92;prende()}desenha(ms)}
 tam();var g0=P(-13,-55);V.x=g0[0];V.y=g0[1];prende();
 return {noite:function(k){return noiteEm(XY[k][0],XY[k][1],sol())},quadro:quadro,vai:vai,sel:function(f){sel=f},onde:function(k){return S(XY[k])},V:V}})();
