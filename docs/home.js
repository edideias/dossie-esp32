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
function tile(n,big){
  var p=proj(n),c=cover(n);
  return '<button class="hmt3'+(big?' big':'')+'" data-p="'+n+'"><span class="hmxi">'+(c?'<img alt="" src="'+c+'">':'')+'</span><span class="hmxs"></span><span class="hmxt"><b>'+esc(p.t||'')+'</b><small>'+esc(p.tempo||'')+(big?' · '+esc(((A.LV&&A.LV[p.ng])||'Iniciante')):'')+'</small></span></button>';
}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function mix(list,max){
  var by={},ord=[];list.forEach(function(n){var w=(window.PDATA&&PDATA[n]&&PDATA[n].pw)||'x';if(!by[w]){by[w]=[];ord.push(w)}by[w].push(n)});
  var out=[],i=0;while(out.length<max){var any=false;ord.forEach(function(w){if(by[w][i]!==undefined&&out.length<max){out.push(by[w][i]);any=true}});if(!any)break;i++}
  return out;
}
function home(){
  if(!V.onb)return oldHome.apply(this,arguments);
  if(window.STAGE&&STAGE.unmount)STAGE.unmount();
  var easy=pick(),list=easy.slice(1,5);
  var TOT=M.projects.length,done=S.done.length;
  var h='<div class="hm">';
  h+='<header class="hmt"><div class="hmb"><i>'+IC('chip',20)+'</i><span>Bancada <b>ESP32</b></span></div><div class="hmp"><b>'+done+'</b> de '+TOT+'</div></header>';
  h+='<h1 class="hmh">O que vamos montar hoje?</h1>';
  h+='<button class="hms" data-go="proj"><span>'+IC('search',20)+'</span>Buscar entre '+TOT+' projetos</button>';
  var pool=shuffle(easy).slice(0,18),slides=[];
  for(var i=0;i<pool.length;i+=3)slides.push(pool.slice(i,i+3));
  h+='<div class="hmc" id="hmc">';
  slides.forEach(function(g){
    h+='<div class="hms3">'+g.map(function(n,k){return tile(n,k===0)}).join('')+'</div>';
  });
  h+='<div class="hms3 hmall"><button data-go="proj"><b>Ver todos os '+TOT+' projetos</b><small>Busque por assunto, placa ou nível</small></button></div></div>';
  h+='<div class="hmd" id="hmd">'+slides.concat([0]).map(function(_,i){return '<i'+(i?'':' class="on"')+'></i>'}).join('')+'</div>';
  h+='<div class="hmsec"><h2>Escolha pelo que quer fazer</h2><button data-go="proj">Ver todos</button></div><div class="hmg">';
  PW.slice(0,6).concat(PW.filter(function(p){return p.id==='fund'})).forEach(function(p){var n=projectsOf(p.id).length;h+='<button class="hp" data-pw="'+p.id+'"><i>'+IC(p.ic,22)+'</i><b>'+esc(p.dk||p.n)+'</b><small>'+n+' projetos</small></button>'});
  h+='</div>';
  h+='<div class="hmsec"><h2>Fáceis para hoje</h2><button data-go="proj">Ver mais</button></div><div class="hmg">'+list.map(card).join('')+'</div>';
  h+='<button class="hml" data-go="loja"><span class="hli">'+IC('cart',24)+'</span><span><b>Caixinhas prontas</b><small>Montadas e testadas. É só ligar e jogar.</small></span><em>Ver loja</em></button>';
  h+='<button class="hml hm3" data-go="placa"><span class="hli">'+IC('chip',24)+'</span><span><b>Sua placa em 3D</b><small>Gire o ESP32 e toque nos pontos para entender cada parte.</small></span><em>Abrir</em></button>';
  h+='<button class="hml" data-go="help"><span class="hli">'+IC('eye',24)+'</span><span><b>Algo deu errado?</b><small>Descreva ou fotografe. O mentor ajuda a achar a causa.</small></span><em>Pedir ajuda</em></button>';
  var nArq=(window.META&&window.META.projects||[]).length;
  h+='<button class="hml" id="arqb"><span class="hli">'+IC('layers',24)+'</span><span><b>'+(X.V.arq?'Esconder o arquivo':'Arquivo de projetos')+'</b><small>'+(X.V.arq?'Voltar só aos projetos principais e à trilha Fundamentos.':'Variações e ideias simples, guardadas fora da vitrine.')+'</small></span><em>'+(X.V.arq?'Esconder':'Mostrar')+'</em></button>';
  h+='</div>';
  view.innerHTML=h;
  var ab=document.getElementById('arqb');if(ab)ab.onclick=function(){X.V.arq=X.V.arq?0:1;X.saveV();try{window.APP.applyFilter&&window.APP.applyFilter()}catch(e){}location.reload()};
  [].slice.call(view.querySelectorAll('[data-p]')).forEach(function(b){b.onclick=function(){go({t:'p',n:+b.dataset.p})}});
  [].slice.call(view.querySelectorAll('[data-pw]')).forEach(function(b){b.onclick=function(){go({t:'poder',id:b.dataset.pw})}});
  [].slice.call(view.querySelectorAll('[data-go]')).forEach(function(b){b.onclick=function(){go({t:b.dataset.go})}});
  var car=view.querySelector('#hmc'),dots=view.querySelectorAll('#hmd i');
  if(car)car.addEventListener('scroll',function(){var i=Math.round(car.scrollLeft/(car.firstChild.offsetWidth+10));[].forEach.call(dots,function(d,k){d.className=k===i?'on':''})});
  view.scrollTop=0;
}
R.home=home;
Object.keys(R).forEach(function(k){
  if(k==='placa'||k==='home')return;var o=R[k];if(typeof o!=='function'||o.__hm)return;
  R[k]=function(){if(window.STAGE&&STAGE.unmount)STAGE.unmount();return o.apply(this,arguments)};R[k].__hm=1;
});
})();
