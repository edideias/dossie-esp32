(function(){
'use strict';

var IP={menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',wrench:'<path d="M14.5 6a4 4 0 0 0 4.5 5l-8 8a2.1 2.1 0 0 1-3-3l8-8a4 4 0 0 0-1.5-2Z"/>',bt:'<path d="m7 7 10 10-5 5V2l5 5L7 17"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"/>',touch:'<path d="M9 11V5a2 2 0 0 1 4 0v6M13 10a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7H9a6 6 0 0 1-5-3l-1-2a2 2 0 0 1 3-2l2 2"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 21h8"/>',home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',grid:'<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',tool:'<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h2"/><path d="M10 17h10"/><circle cx="8" cy="17" r="2"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',play:'<path d="M7 4.5v15l12-7.5-12-7.5Z" fill="currentColor"/>',cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',pin:'<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',calc:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',cart:'<path d="M3 4h2.5l2 11h10.5l2-8H7"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',pulse:'<path d="M3 12h4l2.5-7 5 14 2.5-7H21"/>',camera:'<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4V8Z"/><circle cx="12" cy="13" r="3.5"/>',chat:'<path d="M4 5h16v11H9l-5 4V5Z"/>',bolt:'<path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z"/>',chev:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 5-7 7 7 7"/>',box:'<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14"/><path d="M5 19c2-5 5-8 9-10"/>',wifi:'<path d="M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a8 8 0 0 1 11 0M9.4 16a4 4 0 0 1 5.2 0"/><circle cx="12" cy="19" r="1" fill="currentColor"/>',cog:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 13h18"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
window.IC=function(n,s){return '<svg class="ic" width="'+(s||22)+'" height="'+(s||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IP[n]||'')+'</svg>'};
var LVI={1:'leaf',2:'home',3:'wifi',4:'eye',5:'cog',6:'flask',7:'brief'};
var LVC={1:'#3FD6A8',2:'#6FB7FF',3:'#B98CFF',4:'#FF8FB1',5:'#FFB86B',6:'#E3B55B',7:'#9AA7B2'};
window.LVI=LVI;window.LVC=LVC;

var M=window.META,SR=window.SEARCH;
var $=function(s,e){return (e||document).querySelector(s)};
var view=$('#view'),ttl=$('#ttl'),back=$('#back');
var LV=['','Iniciante','Básico','Intermediário','Avançado','Expert','Fronteira','Negócio'];
var P={};M.projects.forEach(function(p){P[p.n]=p});
var VOC={};M.voc.forEach(function(v){VOC[v.k]=v});
var CH={};M.chapters.forEach(function(c){CH[c.id]=c});
/* ---------- estado ---------- */
var S={fav:[],done:[],own:[],mat:{},step:{},last:null,theme:'dark',fs:16};
function load(){try{var j=localStorage.getItem('dossie.v1');if(j)Object.assign(S,JSON.parse(j))}catch(e){}}
function save(){try{localStorage.setItem('dossie.v1',JSON.stringify(S))}catch(e){}}
load();
function applyTheme(){document.documentElement.classList.toggle('light',S.theme==='light');document.documentElement.style.setProperty('--fs',S.fs+'px');var m=document.querySelector('meta[name=theme-color]');if(m)m.content=S.theme==='light'?'#F3FAF8':'#02110D'}
applyTheme();
var has=function(a,x){return a.indexOf(x)>=0};
function toggle(a,x){var i=a.indexOf(x);if(i>=0)a.splice(i,1);else a.push(x);save()}
function toast(t){var e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){e.hidden=true},1600)}
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var stars=function(n){return '★'.repeat(n)+'☆'.repeat(5-n)};
/* ---------- roteamento ---------- */
var stack=[],cur=null;
function go(route,push){if(push!==false&&cur)stack.push({r:cur,y:view.scrollTop});cur=route;render();}
function goBack(){var p=stack.pop();if(p){cur=p.r;render(p.y)}else{cur={t:'home'};render()}}
back.onclick=goBack;
window.dossieBack=function(){if(stack.length){goBack();return true}if(cur&&cur.t!=='home'){cur={t:'home'};render();return true}return false};
document.querySelectorAll('#nav button').forEach(function(b){b.onclick=function(){stack=[];cur={t:b.dataset.t};render()}});
function setNav(t){document.querySelectorAll('#nav button').forEach(function(b){b.classList.toggle('on',b.dataset.t===t)})}
function render(y){
  var r=cur||{t:'home'},t=r.t;
  var tab=({home:'home',poder:'home',jornada:'home',proj:'proj',p:'proj',bench:'proj',build:'proj',help:'help',ask:'help',diag:'help',jogos:'jogos',loja:'loja',lcart:'loja',lok:'loja',lmeus:'loja'})[t]||'';
  setNav(tab);
  var ROOT={home:1,proj:1,help:1,jornada:1,jogos:1,loja:1};var deep=!ROOT[t];back.hidden=!deep;$('#top').hidden=!deep;var TT={tools:'Mais',me:'Perfil',poder:(window.APP.PWT&&window.APP.PWT(r.id))||'Poder',p:'Projeto '+(r.n||''),bench:'Passo a passo',diag:'Diagnóstico',pins:'Mapa de pinos',calc:'Calculadoras',shop:'Lista de compras',build:'O que posso montar',read:'O livro',ask:'Mentor IA',c:(CH[r.id]&&CH[r.id].t)||'Capítulo',ch:'Capítulo',loja:'Loja',ladm:'Admin da loja',lcart:'Carrinho',lok:'Pedido',lmeus:'Meus pedidos'};
  
  var f=(window.APP.R[t])||Home;
  view.scrollTop=0;ttl.textContent=TT[t]||'';f(r);
  if(y)view.scrollTop=y;
}
/* ---------- componentes ---------- */
function pcard(n,extra){
  var p=P[n],d=has(S.done,n),f=has(S.fav,n);
  return '<div class="pc'+(d?' done':'')+'" data-p="'+n+'"><div class="ti'+(window.ART&&!d?' thb':'')+'" style="--c:'+LVC[p.ng]+'">'+(d?IC('check',22):(window.ART?(function(){try{return window.ART.thumb(n)||IC(LVI[p.ng],22)}catch(e){return IC(LVI[p.ng],22)}})():IC(LVI[p.ng],22)))+'</div><div class="pb"><div class="tt">'+esc(p.t)+'</div><div class="sub">'+esc(LV[p.ng]||'')+' · '+esc(p.tempo)+' · '+esc(p.custo.split(' ')[0])+'</div>'+(extra?'<div class="ex">'+extra+'</div>':'')+'</div><button class="star'+(f?' on':'')+'" data-f="'+n+'" aria-label="Favoritar">'+IC('star',20)+'</button></div>';
}
function wire(root){try{if(window.ART3)window.ART3.lazy(root)}catch(e){}
  root.querySelectorAll('[data-p]').forEach(function(e){e.onclick=function(ev){if(ev.target.closest('[data-f]'))return;go({t:'p',n:+e.dataset.p})}});
  root.querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(ev){ev.stopPropagation();var n=+b.dataset.f;toggle(S.fav,n);b.classList.toggle('on');toast(has(S.fav,n)?'Adicionado aos favoritos':'Removido dos favoritos')}});
  root.querySelectorAll('[data-c]').forEach(function(e){e.onclick=function(){go({t:'c',id:e.dataset.c})}});
}
function feasible(n,own){var p=P[n];var miss=p.tags.filter(function(t){return own.indexOf(t)<0});return miss}
function nextProject(){
  var d=S.done,own=S.own;
  var maxl=d.length?Math.max.apply(null,d.map(function(n){return P[n].ng<7?P[n].ng:1})):1;
  var c=M.projects.filter(function(p){return !has(d,p.n)&&p.ng<7&&p.ng<=maxl+(d.length>=3?1:0)});
  if(!c.length)c=M.projects.filter(function(p){return !has(d,p.n)});
  c.sort(function(a,b){var fa=feasible(a.n,own).length,fb=feasible(b.n,own).length;return (own.length?fa-fb:0)||a.n-b.n});
  return c[0];
}
/* ---------- Início ---------- */
function Home(){
  var nx=nextProject(),done=S.done.length,tot=M.projects.length;
  var h='<div class="hero"><small>'+(done?'Próximo desafio':'Comece por aqui')+'</small><h2>'+(nx?esc(nx.t):'Você terminou tudo!')+'</h2><p>'+(nx?esc(nx.sub).slice(0,130)+'…':'Parabéns. Hora de criar o seu próprio projeto.')+'</p>'+(nx?'<button class="btn" data-go="'+nx.n+'">Abrir projeto '+nx.n+' →</button>':'')+'</div>';
  h+='<div class="stat"><div><b>'+done+'</b><span>feitos</span></div><div><b>'+S.fav.length+'</b><span>favoritos</span></div><div><b>'+tot+'</b><span>projetos</span></div></div><div class="bar"><i style="width:'+Math.round(done/tot*100)+'%"></i></div>';
  h+='<div class="search" id="hs"><span></span><input placeholder="Buscar: sensor, relé, LoRa, câmera…" id="hq"></div>';
  if(S.last&&P[S.last]&&S.last!==(nx&&nx.n))h+='<div class="sec"><b>Continuar</b></div>'+pcard(S.last);
  h+='<div class="sec"><b>Atalhos</b></div><div class="row">'+
   '<div class="mini" data-s="build"><div class="ti">'+IC('book',22)+'</div><b>O que posso montar?</b><span class="chip">marque suas peças</span></div>'+
   '<div class="mini" data-q="Iniciante"><div class="ti">'+IC('book',22)+'</div><b>Começar do zero</b><span class="chip">nível 1</span></div>'+
   '<div class="mini" data-q="rapido"><div class="ti">'+IC('book',22)+'</div><b>Projetos rápidos</b><span class="chip">até 1 h</span></div>'+
   '<div class="mini" data-c="c20"><div class="ti">'+IC('book',22)+'</div><b>Glossário</b><span class="chip">sem enrolação</span></div>'+
   '<div class="mini" data-c="c18"><div class="ti">'+IC('book',22)+'</div><b>Guia de pinos</b><span class="chip">consulta</span></div>'+
   '<div class="mini" data-c="c19"><div class="ti">'+IC('book',22)+'</div><b>Algo deu errado?</b><span class="chip">diagnóstico</span></div></div>';
  h+='<div class="sec"><b>Trilhas</b></div>';
  [1,2,3,4,5,6,7].forEach(function(l){var ps=M.projects.filter(function(p){return p.ng===l});if(!ps.length)return;var dn=ps.filter(function(p){return has(S.done,p.n)}).length;
    h+='<div class="card" style="margin-bottom:8px;cursor:pointer" data-lv="'+l+'"><b>'+(l===7?'Negócios':'Nível '+l)+' · '+LV[l]+'</b><div class="meta"><span class="chip">'+ps.length+' projetos</span><span class="chip ok">'+dn+' feitos</span></div><div class="bar"><i style="width:'+Math.round(dn/ps.length*100)+'%"></i></div></div>'});
  view.innerHTML=h;wire(view);
  $('#hq').onkeydown=function(e){if(e.key==='Enter'&&this.value.trim()){go({t:'proj',q:this.value.trim()})}};
  $('#hq').onfocus=function(){go({t:'proj',focus:1})};
  view.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){go({t:'p',n:+b.dataset.go})}});
  view.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){stack=[];cur={t:b.dataset.s};render()}});
  view.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){go({t:'proj',preset:b.dataset.q})}});
  view.querySelectorAll('[data-lv]').forEach(function(b){b.onclick=function(){go({t:'proj',lv:+b.dataset.lv})}});
}
/* ---------- Projetos (busca + filtros) ---------- */
var F={q:'',lv:0,fav:false,done:'',time:'',tag:'',board:''};
function Proj(r){
  if(r.q!==undefined){F.q=r.q;r.q=undefined}
  if(r.lv){F.lv=r.lv;r.lv=0}
  if(r.preset==='Iniciante'){F.lv=1;F.time='';r.preset=0}
  if(r.preset==='rapido'){F.time='60';F.lv=0;r.preset=0}
  var h='<h1 class="pt">Projetos</h1><div class="search"><span class="si">'+IC('search',20)+'</span><input id="q" placeholder="Buscar projetos, peças, problemas…" value="'+esc(F.q)+'"></div>';
  h+='<div class="filters" id="fl">';
  [[0,'Todos'],[1,'Nível 1'],[2,'Nível 2'],[3,'Nível 3'],[4,'Nível 4'],[5,'Nível 5'],[6,'Nível 6'],[7,'Negócios']].forEach(function(a){h+='<span class="chip btn2'+(F.lv===a[0]?' on':'')+'" data-l="'+a[0]+'">'+a[1]+'</span>'});
  h+='</div><div class="filters">';
  [['','Qualquer tempo'],['60','até 1 h'],['180','até 3 h']].forEach(function(a){h+='<span class="chip btn2'+(F.time===a[0]?' on':'')+'" data-t="'+a[0]+'">'+a[1]+'</span>'});
  h+='<span class="chip btn2'+(F.fav?' on':'')+'" data-fv="1">★ Favoritos</span><span class="chip btn2'+(F.done==='n'?' on':'')+'" data-dn="n">Não feitos</span><span class="chip btn2'+(F.done==='y'?' on':'')+'" data-dn="y">Feitos</span></div>';
  h+='<div class="filters">';
  var tags=['','oled','rele','servo','lora','cam','mic','bme280','ws2812','gps','s3'];
  tags.forEach(function(k){h+='<span class="chip btn2'+(F.tag===k?' on':'')+'" data-tg="'+k+'">'+(k?VOC[k].e+' '+VOC[k].l.split(' ')[0]:'Qualquer peça')+'</span>'});
  h+='</div><div id="res"></div>';
  view.innerHTML=h;
  function list(){
    var q=norm(F.q.trim()),terms=q.split(/\s+/).filter(Boolean);
    var idx={};SR.p.forEach(function(s){idx[s.n]=s});
    var res=M.projects.filter(function(p){
      if(F.lv&&p.ng!==F.lv)return false;
      if(F.time&&p.min>+F.time)return false;
      if(F.fav&&!has(S.fav,p.n))return false;
      if(F.done==='y'&&!has(S.done,p.n))return false;
      if(F.done==='n'&&has(S.done,p.n))return false;
      if(F.tag&&p.tags.indexOf(F.tag)<0)return false;
      if(terms.length){var s=idx[p.n];var hay=s.x+' '+s.p+' '+p.n;return terms.every(function(t){return hay.indexOf(t)>=0})}
      return true});
    var out='';
    if(!res.length){out='<div class="empty">Nada encontrado.<br>Tente outra palavra ou limpe os filtros.</div>'}
    else{out='<div class="meta" style="margin:0 0 8px"><span class="chip">'+res.length+' projetos</span></div>'+res.map(function(p){return pcard(p.n)}).join('')}
    if(terms.length){var cr=SR.c.filter(function(c){return terms.every(function(t){return c.x.indexOf(t)>=0})}).slice(0,6);
      if(cr.length)out+='<div class="sec"><b>Também no livro</b></div>'+cr.map(function(c){return '<div class="pc" data-c="'+c.id+'"><div class="ti">'+IC('book',22)+'</div><div class="tt">'+esc(c.t)+'</div></div>'}).join('')}
    $('#res').innerHTML=out;wire($('#res'));
  }
  list();
  $('#q').oninput=function(){F.q=this.value;list()};
  if(r.focus){r.focus=0;setTimeout(function(){$('#q').focus()},60)}
  var rerender=function(){Proj({t:'proj'})};
  view.querySelectorAll('[data-l]').forEach(function(e){e.onclick=function(){F.lv=+e.dataset.l;rerender()}});
  view.querySelectorAll('[data-t]').forEach(function(e){e.onclick=function(){F.time=e.dataset.t;rerender()}});
  view.querySelectorAll('[data-tg]').forEach(function(e){e.onclick=function(){F.tag=e.dataset.tg;rerender()}});
  view.querySelectorAll('[data-fv]').forEach(function(e){e.onclick=function(){F.fav=!F.fav;rerender()}});
  view.querySelectorAll('[data-dn]').forEach(function(e){e.onclick=function(){F.done=F.done===e.dataset.dn?'':e.dataset.dn;rerender()}});
}
/* ---------- O que posso montar ---------- */
function Build(){
  var own=S.own;
  var h='<div class="card" style="margin-bottom:12px"><b> O que posso montar?</b><p style="margin:.4em 0 0;color:var(--mut);font-size:.88em">Toque nas peças que você já tem. O app mostra o que dá para montar agora e o que está a uma peça de distância. ESP32, protoboard, jumpers, LEDs, resistores e botões são considerados básicos.</p></div>';
  h+='<div class="tool" id="tl">'+M.voc.map(function(v){var on=has(own,v.k);var c=M.projects.filter(function(p){return p.tags.indexOf(v.k)>=0}).length;return '<div class="part'+(on?' on':'')+'" data-k="'+v.k+'"><i>'+v.e+'</i><span>'+esc(v.l)+'</span><span class="k">'+(on?'✓':c)+'</span></div>'}).join('')+'</div>';
  h+='<div style="display:flex;gap:8px;margin:12px 0"><button class="btn ghost" id="cl">Limpar</button></div><div id="bo"></div>';
  view.innerHTML=h;
  var ok=[],one=[],two=[];
  M.projects.forEach(function(p){if(has(S.done,p.n))return;var m=feasible(p.n,own);if(!m.length)ok.push(p);else if(m.length===1)one.push([p,m]);else if(m.length===2)two.push([p,m])});
  var o='';
  o+='<div class="sec"><b> Dá para montar agora ('+ok.length+')</b></div>';
  o+=ok.length?ok.slice(0,40).map(function(p){return pcard(p.n,p.tags.length?'':'<span class="chip ok">só o básico</span>')}).join(''):'<div class="empty">Marque suas peças acima.</div>';
  if(own.length){
   o+='<div class="sec"><b> Falta só 1 peça ('+one.length+')</b></div>'+(one.length?one.slice(0,25).map(function(a){return pcard(a[0].n,'<span class="chip warn">falta: '+esc(VOC[a[1][0]].l)+'</span>')}).join(''):'<div class="empty">Nenhum projeto com 1 peça faltando.</div>');
   // peca que mais destrava
   var cnt={};one.forEach(function(a){cnt[a[1][0]]=(cnt[a[1][0]]||0)+1});
   var best=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]})[0];
   if(best)o='<div class="card" style="border-color:var(--warn);margin-bottom:6px"> Compre: <b>'+esc(VOC[best].e+' '+VOC[best].l)+'</b> — libera '+cnt[best]+' projeto'+(cnt[best]>1?'s':'')+'.</div>'+o;
   o+='<div class="sec"><b>Faltam 2 peças ('+two.length+')</b></div>'+two.slice(0,12).map(function(a){return pcard(a[0].n,'<span class="chip warn">+2 peças</span>')}).join('');
  }
  $('#bo').innerHTML=o;wire($('#bo'));
  view.querySelectorAll('[data-k]').forEach(function(e){e.onclick=function(){toggle(S.own,e.dataset.k);var y=view.scrollTop;Build();view.scrollTop=y}});
  $('#cl').onclick=function(){S.own=[];save();Build()};
}
/* ---------- Ler ---------- */
function Read(){
  var h='<div class="search"><span></span><input id="rq" placeholder="Buscar no livro todo…"></div><div id="rr"></div>';
  view.innerHTML=h;
  function draw(){
    var q=norm($('#rq').value.trim()),terms=q.split(/\s+/).filter(Boolean),o='';
    if(terms.length){
      var cr=SR.c.filter(function(c){return terms.every(function(t){return c.x.indexOf(t)>=0})});
      var pr=SR.p.filter(function(s){return terms.every(function(t){return (s.x+' '+s.p).indexOf(t)>=0})});
      o+=pr.map(function(s){return pcard(s.n)}).join('')+cr.map(function(c){return '<div class="pc" data-c="'+c.id+'"><div class="ti">'+IC('book',22)+'</div><div class="tt">'+esc(c.t)+'</div></div>'}).join('');
      if(!pr.length&&!cr.length)o='<div class="empty">Nada encontrado.</div>';
    }else{
      M.parts.forEach(function(pt){
        var chs=M.chapters.filter(function(c){return c.part===pt.id});if(!chs.length)return;
        o+='<div class="sec"><b>'+esc(pt.title)+'</b></div><div style="color:var(--mut);font-size:.8em;margin:-4px 0 8px">'+esc(pt.sub)+'</div>';
        chs.forEach(function(c){o+='<div class="pc" data-c="'+c.id+'"><div class="num">'+(c.proj.length?c.proj.length:'')+'</div><div class="tt">'+esc(c.t)+'</div></div>'});
      });
      var free=M.chapters.filter(function(c){return !c.part});
      if(free.length){o='<div class="sec"><b>Início</b></div>'+free.map(function(c){return '<div class="pc" data-c="'+c.id+'"><div class="ti">'+IC('book',22)+'</div><div class="tt">'+esc(c.t)+'</div></div>'}).join('')+o}
    }
    $('#rr').innerHTML=o;wire($('#rr'));
  }
  draw();$('#rq').oninput=draw;
}
function fetchJSON(u){var m=u.match(/^p\/(\d+)\.json$/);if(m&&window.PDATA&&window.PDATA[+m[1]])return Promise.resolve(window.CHIPX?window.CHIPX.adapt(window.PDATA[+m[1]]):window.PDATA[+m[1]]);m=u.match(/^c\/(\w+)\.json$/);if(m&&window.CDATA&&window.CDATA[m[1]])return Promise.resolve(window.CDATA[m[1]]);return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
function enhance(root){
  root.querySelectorAll('pre').forEach(function(pre){
    var b=document.createElement('button');b.className='cp';b.textContent='Copiar';
    b.onclick=function(){var t=pre.querySelector('code')?pre.querySelector('code').innerText:pre.innerText;
      var done=function(){b.textContent='Copiado ✓';setTimeout(function(){b.textContent='Copiar'},1400)};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,fb)}else fb();
      function fb(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();done()}};
    pre.insertBefore(b,pre.firstChild)});
  root.querySelectorAll('a[href^="http"]').forEach(function(a){a.target='_blank'});
}
function Chapter(r){
  var c=CH[r.id];
  view.innerHTML='<div class="empty">Carregando…</div>';
  fetchJSON('c/'+r.id+'.json').then(function(d){
    var h='<h2 style="margin-top:4px">'+esc(d.t)+'</h2>';
    if(c.proj.length){h+='<div class="sec"><b>Projetos deste capítulo</b></div>'+c.proj.map(function(n){return pcard(n)}).join('')}
    d.secs.forEach(function(s,i){h+='<details class="card" style="margin:8px 0"'+(i===0&&d.secs.length<4?' open':'')+'><summary style="font-weight:700;cursor:pointer">'+esc(s.t)+'</summary><div class="doc">'+s.h+'</div></details>'});
    view.innerHTML=h;wire(view);enhance(view);
  }).catch(function(){view.innerHTML='<div class="empty">Não foi possível abrir este capítulo.</div>'});
}
/* ---------- Projeto ---------- */
var TABS=[['intro','Visão'],['mat','Materiais'],['lig','Ligação'],['mont','Montar'],['cod','Código'],['test','Testar'],['prob','Ajuda'],['evo','Evoluir']];
function Project(r){
  var n=r.n,p=P[n];S.last=n;save();
  view.innerHTML='<div class="empty">Carregando…</div>';
  fetchJSON('p/'+(n<10?'0'+n:''+n)+'.json').then(function(d){
    var tab=r.tab||'intro';
    var by={};d.secs.forEach(function(s){(by[s.k]=by[s.k]||[]).push(s)});
    var avail=TABS.filter(function(t){return t[0]==='intro'||t[0]==='lig'&&(d.svg||by.lig)||by[t[0]]||t[0]==='mat'&&d.mat.length});
    var miss=feasible(n,S.own);
    var h=(window.ART?'<div class="cv" style="margin:0 0 12px;border-radius:18px;overflow:hidden;box-shadow:0 8px 22px rgba(0,0,0,.18)">'+(function(){try{return window.ART.cover(d,n)}catch(e){return ''}})()+'</div>':'')+'<div style="display:flex;align-items:center;gap:10px"><div class="num">'+n+'</div><div style="flex:1"><h2 style="margin:0;font-size:1.1em;line-height:1.25">'+esc(d.t)+'</h2></div><button class="star'+(has(S.fav,n)?' on':'')+'" id="fv" style="position:static;font-size:1.6em">'+(has(S.fav,n)?'★':'☆')+'</button></div><button class="btn" id="bn" style="width:100%;justify-content:center;margin:10px 0 2px">▶ Começar o passo a passo</button>';
    h+='<div class="meta" style="margin:8px 0"><span class="chip ac">'+esc(LV[d.ng]||'')+'</span><span class="chip">'+stars(d.lv)+'</span><span class="chip"> '+esc(d.tempo)+'</span><span class="chip">'+esc(d.custo)+'</span><span class="chip">'+esc(d.placas)+'</span>'+(S.own.length?(miss.length?'<span class="chip warn">faltam '+miss.length+' peça(s)</span>':'<span class="chip ok">você tem tudo</span>'):'')+'</div>';
    if(d.ensina)h+='<div class="card" style="font-size:.88em;margin-bottom:10px"><b style="color:var(--ac2)">Você aprende:</b> '+esc(d.ensina)+'</div>';
    h+='<div class="tabs" id="tb">'+avail.map(function(t){return '<button data-tb="'+t[0]+'" class="'+(t[0]===tab?'on':'')+'">'+t[1]+'</button>'}).join('')+'</div><div id="tc" class="doc" style="padding-top:8px"></div>';
    h+='<div style="margin:22px 0"><button class="btn" id="dn" style="width:100%;justify-content:center">'+(has(S.done,n)?'✓ Projeto concluído (desfazer)':'Marcar como feito ✓')+'</button></div>';
    var nav='';if(n>1)nav+='<button class="btn ghost" data-nv="'+(n-1)+'">‹ '+(n-1)+'</button>';if(n<79)nav+='<button class="btn ghost" style="margin-left:auto" data-nv="'+(n+1)+'">'+(n+1)+' ›</button>';
    h+='<div style="display:flex">'+nav+'</div>';
    view.innerHTML=h;
    function show(t){
      tab=t;var o='';
      view.querySelectorAll('[data-tb]').forEach(function(b){b.classList.toggle('on',b.dataset.tb===t)});
      if(t==='intro'){o=d.intro;(by.intro||[]).forEach(function(s){o+=s.h});(by.txt||[]).forEach(function(s){o+='<h3>'+esc(s.t)+'</h3>'+s.h})}
      else if(t==='mat'){
        var ms=S.mat[n]||(S.mat[n]=[]);
        o='<p style="color:var(--mut);font-size:.88em">Marque o que você já tem.</p>'+d.mat.map(function(m,i){var on=has(ms,i);return '<div class="mat'+(on?' have':'')+'"><input type="checkbox" data-m="'+i+'"'+(on?' checked':'')+'><label><b>'+esc(m.i)+'</b>'+(m.q?'<br><small>Qtd: '+esc(m.q)+'</small>':'')+'</label></div>'}).join('');
        if(by.mat)by.mat.forEach(function(s){var x=s.h.replace(/<table[\s\S]*?<\/table>/g,'');if(x.replace(/<[^>]+>/g,'').trim())o+=x});
      }
      else if(t==='lig'){var sv=d.svg||(window.ART?(function(){try{return window.ART.diagram(d)}catch(e){return ''}})():'');o=(sv?'<figure class="fig" style="margin:0 0 10px">'+sv+'</figure>':'')+(by.lig||[]).map(function(s){return s.h}).join('')}
      else if(t==='mont'){
        var st=S.step[n]||(S.step[n]=[]);var html=by.mont.map(function(s){return s.h}).join('');
        var tmp=document.createElement('div');tmp.innerHTML=html;var ol=tmp.querySelector('ol');
        if(ol){ol.className='steps';ol.querySelectorAll(':scope>li').forEach(function(li,i){li.dataset.s=i;if(has(st,i))li.classList.add('ok')})}
        o='<p style="color:var(--mut);font-size:.88em">Toque no passo para marcar como feito.</p>'+tmp.innerHTML;
      }
      else{o=(by[t]||[]).map(function(s){return s.h}).join('')}
      var tc=$('#tc');tc.innerHTML=o;enhance(tc);
      if(window.APP.afterTab)window.APP.afterTab(t,tc,d);
      tc.querySelectorAll('[data-m]').forEach(function(c){c.onchange=function(){var ms=S.mat[n];var i=+c.dataset.m;var k=ms.indexOf(i);if(k>=0)ms.splice(k,1);else ms.push(i);save();c.closest('.mat').classList.toggle('have',c.checked)}});
      tc.querySelectorAll('.steps>li').forEach(function(li){li.onclick=function(e){if(e.target.closest('pre,a,button'))return;var i=+li.dataset.s,st=S.step[n];var k=st.indexOf(i);if(k>=0)st.splice(k,1);else st.push(i);save();li.classList.toggle('ok')}});
    }
    show(tab);
    view.querySelectorAll('[data-tb]').forEach(function(b){b.onclick=function(){show(b.dataset.tb);view.scrollTop=Math.min(view.scrollTop,$('#tb').offsetTop)}});
    $('#bn').onclick=function(){go({t:'bench',n:n})};
    $('#fv').onclick=function(){toggle(S.fav,n);this.classList.toggle('on');this.textContent=has(S.fav,n)?'★':'☆'};
    $('#dn').onclick=function(){toggle(S.done,n);this.textContent=has(S.done,n)?'✓ Projeto concluído (desfazer)':'Marcar como feito ✓';toast(has(S.done,n)?'Parabéns! Projeto '+n+' concluído ':'Marcação removida')};
    view.querySelectorAll('[data-nv]').forEach(function(b){b.onclick=function(){stack.pop();cur={t:'p',n:+b.dataset.nv};stack.push({r:{t:'proj'},y:0});render()}});
  }).catch(function(){view.innerHTML='<div class="empty">Não foi possível abrir o projeto.</div>'});
}
/* ---------- Meu ---------- */
function Me(){
  var h='<div class="stat"><div><b>'+S.done.length+'</b><span>feitos</span></div><div><b>'+S.fav.length+'</b><span>favoritos</span></div><div><b>'+S.own.length+'</b><span>peças suas</span></div></div>';
  h+='<div class="sec"><b> Favoritos</b></div>'+(S.fav.length?S.fav.slice().sort(function(a,b){return a-b}).map(function(n){return pcard(n)}).join(''):'<div class="empty">Toque na estrela de um projeto para guardá-lo aqui.</div>');
  h+='<div class="sec"><b> Concluídos</b></div>'+(S.done.length?S.done.slice().sort(function(a,b){return a-b}).map(function(n){return pcard(n)}).join(''):'<div class="empty">Seus projetos concluídos aparecem aqui.</div>');
  h+='<div class="sec"><b>Aparência</b></div><div class="card"><div class="set"><span>Tema</span><span><span class="chip btn2'+(S.theme==='dark'?' on':'')+'" data-th="dark">Escuro</span> <span class="chip btn2'+(S.theme==='light'?' on':'')+'" data-th="light">Claro</span></span></div><div class="set" style="border:0"><span>Tamanho do texto</span><input type="range" min="14" max="22" value="'+S.fs+'" id="fs"></div></div>';
  if(window.Android&&window.Android.openPdf)h+='<div class="sec"><b>Livro completo</b></div><div class="card"><button class="btn" id="pdf"> Abrir o livro em PDF</button><p style="color:var(--mut);font-size:.82em;margin:.6em 0 0">Abre no leitor de PDF do aparelho, com a diagramação original do livro.</p></div>';
  h+='<div class="sec"><b>Dados</b></div><div class="card"><button class="btn ghost" id="rs">Zerar progresso e favoritos</button></div>';
  view.innerHTML=h;wire(view);
  view.querySelectorAll('[data-th]').forEach(function(b){b.onclick=function(){S.theme=b.dataset.th;save();applyTheme();Me()}});
  if($('#pdf'))$('#pdf').onclick=function(){window.Android.openPdf()};
  $('#fs').oninput=function(){S.fs=+this.value;save();applyTheme()};
  $('#rs').onclick=function(){if(confirm('Apagar favoritos, progresso e peças marcadas?')){S.fav=[];S.done=[];S.own=[];S.mat={};S.step={};S.last=null;save();Me()}};
}

window.APP={PWT:null,setFilter:function(o){for(var k in o)F[k]=o[k]},reset:function(){stack=[]},S:S,P:P,M:M,SR:SR,VOC:VOC,CH:CH,LV:LV,R:{home:Home,proj:Proj,build:Build,read:Read,me:Me,p:Project,c:Chapter,ch:Chapter},go:go,render:render,save:save,toggle:toggle,has:has,pcard:pcard,wire:wire,esc:esc,norm:norm,toast:toast,enhance:enhance,fetchJSON:fetchJSON,feasible:feasible,nextProject:nextProject,view:view,stars:stars};
var st=document.createElement('script');st.src='tools.js?v=1796959204';st.onload=function(){var u=document.createElement('script');u.src='chip.js?v=1796959204';u.onload=function(){var w=document.createElement('script');w.src='stage.js?v=1796959204';w.onload=function(){var q=document.createElement('script');q.src='chips.js?v=1796959204';q.onload=function(){var ar=document.createElement('script');ar.src='art.js?v=1796959204';ar.onload=ar.onerror=function(){var a3=document.createElement('script');a3.src='art3d.js?v=1796959204';a3.onload=a3.onerror=function(){var lj=document.createElement('script');lj.src='loja.js?v=1796959204';lj.onload=lj.onerror=function(){var hm=document.createElement('script');hm.src='home.js?v=1796959204';hm.onload=hm.onerror=function(){var gd=document.createElement('script');gd.src='pecas.js?v=1796959204';gd.onload=gd.onerror=function(){var g1=document.createElement('script');g1.src='esquemas.js?v=1796959204';g1.onload=g1.onerror=function(){var g2=document.createElement('script');g2.src='guia.js?v=1796959204';g2.onload=g2.onerror=function(){go({t:'home'},false)};document.body.appendChild(g2)};document.body.appendChild(g1)};document.body.appendChild(gd)};document.body.appendChild(hm)};document.body.appendChild(lj)};document.body.appendChild(a3)};document.body.appendChild(ar)};q.onerror=q.onload;document.body.appendChild(q)};w.onerror=w.onload;document.body.appendChild(w)};document.body.appendChild(u)};document.body.appendChild(st);
})();
