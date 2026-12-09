(function(){
'use strict';
var A=window.APP,X=A&&A.X;if(!X)return;
var R=A.R,view=A.view,IC=window.IC,go=A.go,esc=A.esc,S=A.S,M=A.M,has=A.has;
var PW=X.PW,projectsOf=X.projectsOf,V=X.V;
var oldHome=R.home;
if(A.pcard&&!A.pcard.__hm){var pc0=A.pcard;A.pcard=function(n){var h=pc0.apply(this,arguments),c=cover(n);if(!c||h.indexOf('ti thb')<0)return h;return h.replace(/(<div class="ti thb"[^>]*>)[\s\S]*?(<\/div><div class="pb">)/,'$1<img alt="" loading="lazy" src="'+c+'">$2')};A.pcard.__hm=1}
R.placa=function(){return oldHome.apply(this,arguments)};
function cover(n){
  try{var d=window.PDATA&&window.PDATA[n];var svg=window.ART&&d&&window.ART.cover(d,n);if(!svg)return '';
    return 'data:image/svg+xml;utf8,'+encodeURIComponent(svg.replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" '))}catch(e){return ''}
}
function proj(n){return A.P[n]||{}}
function card(n){
  var p=proj(n),c=cover(n);
  return '<button class="hc" data-p="'+n+'"><span class="hci">'+(c?'<img alt="" loading="lazy" src="'+c+'">':'')+'</span><b>'+esc(p.t||'')+'</b><small>'+esc(p.tempo||'')+' · '+esc(((A.LV&&A.LV[p.ng])||['','Iniciante','Básico','Intermediário','Avançado'][p.ng]||''))+'</small></button>';
}
function pick(){
  var out=[];
  M.projects.forEach(function(p){if(p.ng===1&&!has(S.done,p.n)&&out.length<40)out.push(p.n)});
  return out;
}
function home(){
  if(!V.onb)return oldHome.apply(this,arguments);
  if(window.STAGE&&STAGE.unmount)STAGE.unmount();
  var easy=pick(),feat=easy[0]||1,list=easy.slice(1,5);
  var TOT=M.projects.length,done=S.done.length;
  var hero=proj(feat),hc=cover(feat);
  var h='<div class="hm">';
  h+='<header class="hmt"><div class="hmb"><i>'+IC('chip',20)+'</i><span>Bancada <b>ESP32</b></span></div><div class="hmp"><b>'+done+'</b> de '+TOT+'</div></header>';
  h+='<h1 class="hmh">O que vamos montar hoje?</h1>';
  h+='<button class="hms" data-go="proj"><span>'+IC('search',20)+'</span>Buscar entre '+TOT+' projetos</button>';
  h+='<button class="hmx" data-p="'+feat+'"><span class="hmxi">'+(hc?'<img alt="" src="'+hc+'">':'')+'</span><span class="hmxs"></span><span class="hmxt"><em>Comece por aqui</em><b>'+esc(hero.t||'')+'</b><small>'+esc(hero.tempo||'')+' · Iniciante</small><u>Começar o passo a passo</u></span></button>';
  h+='<div class="hmsec"><h2>Escolha pelo que quer fazer</h2><button data-go="proj">Ver todos</button></div><div class="hmg">';
  PW.slice(0,6).forEach(function(p){var n=projectsOf(p.id).length;h+='<button class="hp" data-pw="'+p.id+'"><i>'+IC(p.ic,22)+'</i><b>'+esc(p.dk||p.n)+'</b><small>'+n+' projetos</small></button>'});
  h+='</div>';
  h+='<div class="hmsec"><h2>Fáceis para hoje</h2><button data-go="proj">Ver mais</button></div><div class="hmg">'+list.map(card).join('')+'</div>';
  h+='<button class="hml" data-go="loja"><span class="hli">'+IC('cart',24)+'</span><span><b>Caixinhas prontas</b><small>Montadas e testadas. É só ligar e jogar.</small></span><em>Ver loja</em></button>';
  h+='<button class="hml hm3" data-go="placa"><span class="hli">'+IC('chip',24)+'</span><span><b>Sua placa em 3D</b><small>Gire o ESP32 e toque nos pontos para entender cada parte.</small></span><em>Abrir</em></button>';
  h+='<button class="hml" data-go="help"><span class="hli">'+IC('eye',24)+'</span><span><b>Algo deu errado?</b><small>Descreva ou fotografe. O mentor ajuda a achar a causa.</small></span><em>Pedir ajuda</em></button>';
  h+='</div>';
  view.innerHTML=h;
  [].slice.call(view.querySelectorAll('[data-p]')).forEach(function(b){b.onclick=function(){go({t:'p',n:+b.dataset.p})}});
  [].slice.call(view.querySelectorAll('[data-pw]')).forEach(function(b){b.onclick=function(){go({t:'poder',id:b.dataset.pw})}});
  [].slice.call(view.querySelectorAll('[data-go]')).forEach(function(b){b.onclick=function(){go({t:b.dataset.go})}});
  view.scrollTop=0;
}
R.home=home;
Object.keys(R).forEach(function(k){
  if(k==='placa'||k==='home')return;var o=R[k];if(typeof o!=='function'||o.__hm)return;
  R[k]=function(){if(window.STAGE&&STAGE.unmount)STAGE.unmount();return o.apply(this,arguments)};R[k].__hm=1;
});
})();
