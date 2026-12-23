// Departure II · música e efeitos
// escolha de cada som, como no mixer do Departure 1: [chave, nome, canal, opções, volume de base]
var SONS=[
 ['cintos','Comissária: apertem os cintos','voz',[['cintos_voz','Voz da comissária'],['','Desligado']],1],
 ['piloto','Comandante na decolagem','voz',[['piloto_decolagem','Autorizado para decolagem'],['','Desligado']],.95],
 ['chegada','Comandante ao chegar no portão','voz',[['','Desligado'],['piloto_chegada','Aviso do piloto']],1.6],
 ['decolagem','Decolagem','mot',[['decolagem','Ronco forte'],['decolagem_2','Passando por cima'],['decolagem_3','Saindo da pista'],['decolagem_4','Da direita para a esquerda'],['','Desligado']],.6],
 ['partida','Motores ligando','mot',[['','Desligado'],['motor_partida','Motor ligando']],.45],
 ['pouso','Pouso: avião chegando','mot',[['pouso','Passagem forte'],['pouso_2','Da direita para a esquerda'],['pouso_3','Passando por cima'],['','Desligado']],.5],
 ['pneu','Pneu tocando a pista','fre',[['pneu_real','Pneus na pista'],['pneu','Chiado curto'],['','Desligado']],.8],
 ['frenagem','Frenagem na pista','fre',[['frenagem_2','Freio curto'],['frenagem_3','Reverso e desaceleração'],['','Desligado']],.3],
 ['ambiente','Ambiente de fundo','amb',[['','Desligado'],['ambiente_patio','Pátio com turbinas'],['terminal','Saguão movimentado']],.6],
 ['aviso','Aviso de avião no portão','ui',[['ding','Ding dong'],['ding_2','Carrilhão suave'],['','Desligado']],.4],
 ['clique','Clique dos botões','ui',[['clique','Clique digital'],['clique_2','Clique macio'],['menu_bing','Bing'],['','Desligado']],.35]];
var CANAIS=[['mg','Geral'],['voz','Vozes a bordo'],['mot','Motores'],['fre','Freios e pneus'],['ui','Avisos e cliques'],['amb','Ambiente'],['mus','Música'],['rad','Rádio ao vivo']];
var SOM=(function(){var A=null,B={},gm,el=null,src=null,buf={},ped={},mus=['musica_1','musica_2','musica_3'],i=Math.floor(Math.random()*3),falaAte=0,motAte=0,previa=null,amb=null,vindo={};
 function slot(k){for(var j=0;j<SONS.length;j++)if(SONS[j][0]===k)return SONS[j]}
 function esc(k){var s=slot(k),v=O['p_'+k];return s[3].some(function(x){return x[0]===v})?v:s[3][0][0]}
 function volS(k){var v=O['s_'+k];return v===undefined?100:v}
 function carrega(n,f){if(!A||!n)return;if(buf[n]){if(f)f();return}if(ped[n]){if(f)ped[n].push(f);return}ped[n]=f?[f]:[];fetch('sons/'+n+'.mp3').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){A.decodeAudioData(b,function(x){buf[n]=x;var q=ped[n]||[];delete ped[n];q.forEach(function(g){g()})},function(){delete ped[n]})}).catch(function(){delete ped[n]})}
 function liga(){if(A){if(A.state!=='running')A.resume();return}
  var C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{A=new C()}catch(e){return}
  B.mg=A.createGain();B.mg.connect(A.destination);['voz','mot','fre','ui','amb'].forEach(function(k){B[k]=A.createGain();B[k].connect(B.mg)});gm=A.createGain();gm.connect(B.mg);
  vol();['combustivel','menu_bing'].concat(SONS.map(function(s){return esc(s[0])})).forEach(function(n){carrega(n)});fundo();
  el=new Audio();el.preload='none';try{src=A.createMediaElementSource(el);src.connect(gm)}catch(e){}el.onended=function(){i=(i+1)%3;toca()};toca()}
 // toca um arquivo num canal. o: v volume, em atraso, off começo, dur duração
 function solta(n,canal,o){o=o||{};if(!A||A.state==='suspended'||!buf[n])return null;var s=A.createBufferSource(),g=A.createGain(),t=A.currentTime+(o.em||0),d=Math.min(o.dur||1e3,buf[n].duration-(o.off||0)),v=o.v===undefined?.5:o.v;s.buffer=buf[n];
  if(o.off){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.35)}else g.gain.setValueAtTime(v,t);
  if(o.sobe){g.gain.setValueAtTime(v*.45,t);g.gain.setValueAtTime(v*.45,t+o.sobe);g.gain.linearRampToValueAtTime(v,t+o.sobe+1)}
  if(o.dur){g.gain.setValueAtTime(v,t+Math.max(.4,d-1.5));g.gain.linearRampToValueAtTime(.0001,t+d)}
  s.connect(g);g.connect(B[canal]);s.start(t,o.off||0,d);return {s:s,g:g,fim:t+d}}
 function som(k,o){var s=slot(k),n=esc(k);if(!n)return null;if(!buf[n]){carrega(n);return null}o=o||{};o.v=(o.v===undefined?1:o.v)*s[4]*volS(k)/100;return solta(n,s[2],o)}
 // enquanto alguém fala, a música abaixa
 function abaixa(t0,t1){if(!A||O.voz===0)return;var v=O.mus/100*.5;gm.gain.cancelScheduledValues(A.currentTime);gm.gain.setTargetAtTime(v*.35,t0,.2);gm.gain.setTargetAtTime(v,t1,.5);if(gr){var w=nv('rad');gr.gain.cancelScheduledValues(A.currentTime);gr.gain.setTargetAtTime(w*.35,t0,.2);gr.gain.setTargetAtTime(w,t1,.5)}}
 // decolagem: comissária, uma pausa, comandante e só então o motor. Devolve em quantos segundos o avião aparece no mapa
 function decola(vozes){if(!A)return vozes?14:6;var t=A.currentTime,em=.4,a=null,b=null;
  if(t>falaAte){a=som('cintos');if(a)em=a.fim-t+1.5;b=som('piloto',{em:em});if(b)em=b.fim-t-1.2;if(a||b){falaAte=Math.max(a?a.fim:0,b?b.fim:0);abaixa(t,falaAte)}}
  if(vozes)return 14;em=Math.max(em,Math.min(14,motAte-t));som('partida',{em:em,dur:9});if(som('decolagem',{em:em}))motAte=t+em+5;return em+5}
 // na tela do aeroporto o motor só ronca quando o avião corre na pista
 function ronco(){if(!A)return;som('partida',{dur:9});if(som('decolagem'))motAte=A.currentTime+5}
 // pouso: o avião vem baixando uns segundos antes de tocar o chão
 function vem(r){if(vindo[r.id]===r.arr)return;vindo[r.id]=r.arr;if(!A||A.currentTime<motAte-3)return;som('pouso',{dur:11})}
 // devolve quando toca o chão e quando encosta no portão, em segundos: o tempo da freada e do táxi
 function tocou(r){var ja=vindo[r.id]===r.arr,q=ja?0:4;delete vindo[r.id];if(A){if(!ja)som('pouso',{off:1.5,dur:8});som('pneu',{em:q});som('frenagem',{em:q+.25,dur:8.6});
  if(esc('chegada')&&A.currentTime>falaAte){var c=som('chegada',{em:q+4});if(c){falaAte=c.fim;abaixa(A.currentTime+q+4,c.fim)}}}return {q:q,fim:q+9}}
 function fundo(){var n=esc('ambiente');if(amb&&amb.n!==n){try{amb.s.stop()}catch(e){}amb=null}if(!n||!A)return;if(!amb)carrega(n,function(){if(amb||esc('ambiente')!==n)return;var s=A.createBufferSource(),g=A.createGain();s.buffer=buf[n];s.loop=true;s.connect(g);g.connect(B.amb);s.start();amb={n:n,s:s,g:g};fundo()});else amb.g.gain.value=slot('ambiente')[4]*volS('ambiente')/100}
 function ouve(k){liga();para();var n=esc(k);if(!n)return;carrega(n,function(){if(A.state!=='running')A.resume();previa=solta(n,slot(k)[2],{v:slot(k)[4]*volS(k)/100,dur:8})})}
 function para(){if(previa){try{previa.s.stop()}catch(e){}previa=null}}
 function troca(k){if(k==='ambiente')fundo();else ouve(k)}
 function nv(k){return (O[k]===undefined?80:O[k])/100}
 // rádios ao vivo: só no endereço do jogo na internet (dentro do Claude elas são bloqueadas)
 var RD={1:['Jazz24',['https://knkx-live-a.edge.audiocdn.com/6285_128k','https://knkx-live-a.edge.audiocdn.com/6285_64k']],
  2:['Kiss FM',['https://playerservices.streamtheworld.com/api/livestream-redirect/RADIO_KISSFMAAC.aac','https://27443.live.streamtheworld.com/RADIO_KISSFMAAC.aac','https://playerservices.streamtheworld.com/api/livestream-redirect/RADIO_KISSFM_ADP.aac']],
  3:['Lofi Radio',['https://boxradio-edge-00.streamafrica.net/lofi','https://play.streamafrica.net/lofiradio','https://streams.fluxfm.de/Chillhop/mp3-128/streams.fluxfm.de/']]};
 var rc=null,rn=null,gr=null,ra=null,vez=0;
 function radEl(cors){if(cors){if(!rc){rc=new Audio();rc.crossOrigin='anonymous';rc.setAttribute('playsinline','');try{gr=A.createGain();A.createMediaElementSource(rc).connect(gr);gr.connect(A.destination)}catch(e){rc.ruim=1}}return rc.ruim?null:rc}if(!rn){rn=new Audio();rn.setAttribute('playsinline','')}return rn}
 function radPara(){vez++;[rc,rn].forEach(function(a){if(a){a.onerror=a.onplaying=null;a.pause();a.removeAttribute('src');a.load()}});ra=null}
 function radio(n){radPara();var my=vez,T=[],i=-1,ok=false,tm;RD[n][1].forEach(function(u){T.push([u,1],[u,0])});
  function vai(){if(ok||my!==vez)return;clearTimeout(tm);var a=null;while(++i<T.length&&!(a=radEl(T[i][1])));if(!a){if(window.aviso)aviso('Não consegui conectar na rádio agora.','ruim');return}
   ra=a;vol();a.onplaying=function(){if(my!==vez||ok)return;ok=true;clearTimeout(tm);if(window.aviso)aviso(RD[n][0]+' ao vivo','bom')};a.onerror=function(){if(my!==vez||ra!==a)return;if(ok){setTimeout(function(){if(my===vez)radio(n)},2500);return}vai()};a.src=T[i][0];var p=a.play();if(p)p.catch(function(){});tm=setTimeout(function(){if(!ok&&my===vez){a.onerror=null;a.pause();vai()}},9000)}
  vai()}
 function toca(){if(!el)return;if(!O.tocar){el.pause();radPara();return}if(O.radio){el.pause();radio(O.radio)}else{radPara();el.src='sons/'+mus[i]+'.mp3';var p=el.play();if(p)p.catch(function(){})}}
 function vol(){if(!A)return;['mg','voz','mot','fre','ui','amb'].forEach(function(k){B[k].gain.value=nv(k)*(k==='mg'?1.25:1)});gm.gain.cancelScheduledValues(A.currentTime);gm.gain.value=O.mus/100*.5;var v=nv('rad')*Math.min(1,nv('mg')*1.25);if(gr){gr.gain.cancelScheduledValues(A.currentTime);gr.gain.value=v}if(rn){rn.volume=v;rn.muted=v<.02}fundo()}
 function fx(n,v){if(n==='clique'){som('clique');return}if(n==='ding'){som('aviso',{em:.1});return}solta(n,'ui',{v:v})}
 return {liga:liga,vol:vol,fx:fx,decola:decola,ronco:ronco,vem:vem,tocou:tocou,ouve:ouve,para:para,troca:troca,esc:esc,volS:volS,prox:function(){i=(i+1)%3;toca()},toca:toca,dorme:function(d){if(!A)return;if(d){if(ra)ra.pause();A.suspend()}else{A.resume();if(ra){var p=ra.play();if(p)p.catch(function(){})}}}}})();
