// Departure II · música e efeitos
var SOM=(function(){var A=null,gm,ge,el=null,src=null,buf={},mus=['musica_1','musica_2','musica_3'],i=Math.floor(Math.random()*3);
 function liga(){if(A){if(A.state==='suspended')A.resume();return}
  var C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{A=new C()}catch(e){return}
  gm=A.createGain();ge=A.createGain();gm.connect(A.destination);ge.connect(A.destination);vol();
  ['clique','ding','decolagem','combustivel','menu_bing'].forEach(function(n){fetch('sons/'+n+'.mp3').then(function(r){return r.arrayBuffer()}).then(function(b){A.decodeAudioData(b,function(x){buf[n]=x},function(){})}).catch(function(){})});
  el=new Audio();el.preload='none';try{src=A.createMediaElementSource(el);src.connect(gm)}catch(e){}el.onended=function(){i=(i+1)%3;toca()};toca()}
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
 function vol(){if(!A)return;var v=O.mus/100;gm.gain.value=v*.5;ge.gain.value=O.fx/100;if(gr)gr.gain.value=v;if(rn){rn.volume=v;rn.muted=v<.02}}
 function fx(n,v){if(!A||!buf[n]||!O.fx)return;var s=A.createBufferSource(),g=A.createGain();s.buffer=buf[n];g.gain.value=v||.5;s.connect(g);g.connect(ge);s.start();if(buf[n].duration>6){g.gain.setValueAtTime(v||.5,A.currentTime+3.5);g.gain.linearRampToValueAtTime(0,A.currentTime+6);s.stop(A.currentTime+6.1)}}
 return {liga:liga,vol:vol,fx:fx,prox:function(){i=(i+1)%3;toca()},toca:toca,dorme:function(d){if(!A)return;if(d){if(ra)ra.pause();A.suspend()}else{A.resume();if(ra){var p=ra.play();if(p)p.catch(function(){})}}}}})();
