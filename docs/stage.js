(function(){
'use strict';
var A=window.APP,X=A&&A.X;if(!X)return;
var R=A.R,view=A.view,IC=window.IC,go=A.go,esc=A.esc,S=A.S;
var PW=X.PW,PWBY=X.PWBY,V=X.V,saveV=X.saveV,projectsOf=X.projectsOf;
var legacyHome=R.home;
var $=function(s,e){return (e||document).querySelector(s)};
var $$=function(s,e){return [].slice.call((e||document).querySelectorAll(s))};
var DK={};PW.forEach(function(p){DK[p.id]=p.dk||p.n});function dm(id){return (PWBY[id]&&PWBY[id].demo)||id}
var PARTS=[
{id:'ant',n:'A antena',at:[.06,.46],pw:['wifi','ble'],t:'É a área preta com o zigue-zague. Por aqui entram e saem o Wi-Fi e o Bluetooth.'},
{id:'mod',n:'O cérebro',at:[.29,.47],pw:['wifi','ble','ia','camera','audio'],t:'A caixa prateada guarda o chip que roda o seu programa. Pensa rápido e gasta pouca energia.'},
{id:'pc',n:'Pinos de cima',at:[.62,.05],pw:['casa','seguranca','robotica','motores','criativ','jogos','telas','industria','protocolos','rfid','gps'],t:'Cada pino é um dedo do chip. Um acende uma luz, outro sente um botão, outro fala com um sensor.'},
{id:'pb',n:'Pinos de baixo',at:[.38,.915],pw:['sensores','instrum','agro','energia','saude','protocolos'],t:'Aqui estão pinos que medem coisas, como a luz e a temperatura, e os de energia.'},
{id:'usb',n:'Entrada USB',at:[.93,.5],pw:[],t:'Dá energia à placa e leva o seu programa do computador para dentro do chip.'},
{id:'btn',n:'Botões da placa',at:[.915,.2],pw:['entrada'],t:'Um reinicia a placa, como desligar e ligar. O outro ajuda na hora de gravar o programa.'}];
var PBY={};PARTS.forEach(function(p){PBY[p.id]=p});
var PWP={wifi:['ant','mod'],ble:['ant','mod'],sentidos:['mod'],saida:['pc'],entrada:['pc','btn'],pwm:['pc'],toque:['pc'],analog:['pb','mod'],i2c:['pc','pb']};
var AUTO={wifi:1,ble:1,saida:1,sentidos:1};
var st={pw:(V.sel&&PWBY[V.sel])?V.sel:'wifi',part:null,on:{wifi:true},val:{pwm:60,analog:50},pressed:0,touching:0,n:{p:0,t:0},scan:0,found:0};
var root=null,T3=null,failed=false,ready=false,mounted=false;

function webgl(){try{var c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){return false}}
function useLegacy(){failed=true;unmount();R.home=legacyHome;go({t:'home'},false)}
function pw(){return PWBY[st.pw]}
function col(){return pw().c}

/* ---------------- cartão ---------------- */
function nProj(id){return projectsOf(id).length}
function ctlHtml(p){
  var id=dm(p.id);
  if(id==='wifi')return '<div class="ct"><span id="ctI">'+IC('wifi',21)+'</span><span id="ctT">Sinal</span><div class="sbar"><i id="ctB"></i></div><span class="val" id="ctV"></span></div>';
  if(id==='ble')return '<div class="ct"><span>'+IC('bt',21)+'</span><span id="ctT">Alcance</span><div class="sbar"><i id="ctB"></i></div><span class="val" id="ctV"></span></div>';
  if(id==='sentidos')return '<div class="ct"><span>'+IC('camera',21)+'</span><span id="ctT">Som</span><div class="seq" id="ctE"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="val" id="ctV"></span></div>';
  if(id==='saida')return '<div class="ct"><span class="lamp" id="ctL">'+IC('bolt',17)+'</span><span id="ctT">GPIO 2</span><span class="val" style="flex:1;text-align:right" id="ctV"></span></div>';
  if(id==='pwm')return '<div class="ct"><span class="lamp" id="ctL">'+IC('sun',17)+'</span><input type="range" id="rg" min="0" max="100" value="'+st.val.pwm+'" aria-label="Brilho"><span class="val" id="ctV"></span></div>';
  if(id==='analog')return '<div class="ct"><span>'+IC('pulse',21)+'</span><input type="range" id="rg" min="0" max="100" value="'+st.val.analog+'" aria-label="Tensão"><span class="val" id="ctV" style="min-width:104px"></span></div>';
  if(id==='entrada')return '<div class="ct"><button class="press" id="pr">Segure para apertar</button><span class="val" id="ctV" style="min-width:86px"></span></div>';
  if(id==='toque')return '<div class="ct"><button class="press" id="pr">Encoste aqui</button><span class="val" id="ctV" style="min-width:86px"></span></div>';
  if(id==='i2c')return '<div class="ct"><button class="press" id="pr" style="flex:none;padding:11px 16px">Procurar peças</button><div class="found" id="ctF"></div></div>';
  return '';
}
function hasToggle(id){return id==='wifi'||id==='ble'||id==='saida'||id==='sentidos'}
function cardPower(){
  var p=pw(),n=nProj(p.id);
  var h='<button class="ch" id="ch0" aria-label="'+esc(p.n)+'"><span class="tl">'+IC(p.ic,24)+'</span><span class="tx"><b>'+esc(p.n)+'</b><small>'+esc(p.curto)+'</small></span>'+(hasToggle(dm(p.id))?'<span class="tg" id="tgl" role="switch" aria-checked="false" tabindex="0"></span>':'')+'</button>';
  h+=ctlHtml(p);
  h+='<button class="ent" id="ent">'+IC('chev',16)+'Entender em 30 segundos</button><div class="mo"><p><b>O que é.</b> '+esc(p.oque)+'</p><p><b>Pense assim.</b> '+esc(p.pense)+'</p><p><b>Onde fica.</b> '+esc(p.onde)+'</p></div>';
  h+='<button class="sgo" id="go">Ver os '+n+' projetos'+'</button>';
  return h;
}
function cardPart(){
  var q=PBY[st.part],base=pw();
  var h='<button class="ch" id="ch0"><span class="tl" style="--c:#8A93A3">'+IC(q.id==='usb'?'bolt':'cpu',24)+'</span><span class="tx"><b>'+esc(q.n)+'</b><small>Parte da placa</small></span></button><div class="mo" style="display:block;border:0;margin-top:10px;padding-top:0"><p>'+esc(q.t)+'</p></div>';
  if(q.pw.length)h+='<div class="chips">'+q.pw.map(function(id){return '<button data-pw="'+id+'" style="--k:'+PWBY[id].c+'">'+esc(PWBY[id].n)+'</button>'}).join('')+'</div>';
  h+='<button class="sgo" id="back0" style="--c:'+base.c+'">Voltar para '+esc(base.n)+'</button>';
  return h;
}
function updCtl(){
  var p=pw(),id=dm(p.id),on=!!st.on[id],$v=$('#ctV',root),tg=$('#tgl',root);
  if(tg){tg.classList.toggle('on',on);tg.setAttribute('aria-checked',on)}
  if(id==='wifi'){$('#ctB',root).style.width=on?'72%':'0';$v.textContent=on?'72%':'Desligado';$('#ctT',root).textContent=on?'Conectado':'Sinal'}
  if(id==='ble'){$('#ctB',root).style.width=on?'38%':'0';$v.textContent=on?'10 m':'Desligado';$('#ctT',root).textContent=on?'Pareado':'Alcance'}
  if(id==='sentidos'){$('#ctE',root).classList.toggle('on',on);$v.textContent=on?'Ouvindo':'Mudo'}
  if(id==='saida'){$('#ctL',root).classList.toggle('on',on);$v.textContent=on?'Ligado · 3,3 V':'Desligado · 0 V'}
  if(id==='pwm'){var q=st.val.pwm;$v.textContent=q+'%';$('#ctL',root).classList.toggle('on',q>3);$('#ctL',root).style.opacity=.35+q/150;$('#rg',root).style.setProperty('--p',q+'%')}
  if(id==='analog'){var a=st.val.analog,v=(a*3.3/100);$v.textContent=v.toFixed(2).replace('.',',')+' V = '+Math.round(a*40.95);$('#rg',root).style.setProperty('--p',a+'%')}
  if(id==='entrada')$v.textContent=st.pressed?'Apertado':'Apertos: '+st.n.p;
  if(id==='toque')$v.textContent=st.touching?'Sentiu!':'Toques: '+st.n.t;
}
function renderCard(anim){
  var c=$('#cd',root);var open=c.classList.contains('open');
  c.innerHTML=st.part?cardPart():cardPower();
  c.style.setProperty('--c',st.part?'#8A93A3':col());
  c.classList.toggle('open',open&&!st.part);
  if(anim){c.classList.remove('cswp');void c.offsetWidth;c.classList.add('cswp')}
  bindCard();if(!st.part)updCtl();
}
function bindCard(){
  var c=$('#cd',root),p=pw(),id=p.id,dd=dm(id);
  if(st.part){
    $$('[data-pw]',c).forEach(function(b){b.onclick=function(){select(b.dataset.pw)}});
    $('#back0',c).onclick=function(){st.part=null;renderCard(true);hots()};return}
  var tg=$('#tgl',c);
  if(tg){var f=function(e){e.stopPropagation();st.on[dd]=!st.on[dd];updCtl()};tg.onclick=f;tg.onkeydown=function(e){if(e.key===' '||e.key==='Enter')f(e)}}
  $('#ent',c).onclick=function(){c.classList.toggle('open')};
  $('#go',c).onclick=function(){go({t:'poder',id:id})};
  var rg=$('#rg',c);if(rg)rg.oninput=function(){st.val[dd]=+rg.value;updCtl()};
  var pr=$('#pr',c);
  if(pr&&dd==='entrada'){var dn=function(e){e.preventDefault();if(!st.pressed){st.n.p++;}st.pressed=1;pr.classList.add('dn');updCtl()},up=function(){st.pressed=0;pr.classList.remove('dn');updCtl()};pr.onpointerdown=dn;pr.onpointerup=up;pr.onpointerleave=up;pr.onpointercancel=up}
  if(pr&&dd==='toque'){var d2=function(e){e.preventDefault();if(!st.touching)st.n.t++;st.touching=1;pr.classList.add('dn');updCtl()},u2=function(){st.touching=0;pr.classList.remove('dn');updCtl()};pr.onpointerdown=d2;pr.onpointerup=u2;pr.onpointerleave=u2;pr.onpointercancel=u2}
  if(pr&&dd==='i2c')pr.onclick=scanI2c;
}
var FOUND=['0x3C Tela','0x76 Sensor','0x68 Relógio'];
function scanI2c(){
  var box=$('#ctF',root);if(!box||st.scan)return;box.innerHTML='';st.scan=1;st.found=0;
  var i=0;(function nx(){if(dm(st.pw)!=='i2c'){st.scan=0;return}
    if(i<FOUND.length){var s=document.createElement('span');s.textContent=FOUND[i];box.appendChild(s);i++;setTimeout(nx,700)}else{setTimeout(function(){st.scan=0},500)}})();
}
function select(id){
  if(!PWBY[id])return;
  st.pw=id;st.part=null;V.sel=id;saveV();
  if(AUTO[dm(id)]&&st.on[dm(id)]===undefined)st.on[dm(id)]=true;
  renderCard(true);dock();hots();
  if(T3)T3.theme(col()),T3.face();
  if(dm(id)==='i2c'&&!st.scanned){st.scanned=1;setTimeout(scanI2c,500)}
}
function dock(instant){
  var d=$('#dk',root);$$('.di',d).forEach(function(b){var on=b.dataset.id===st.pw;b.classList.toggle('on',on)});
  var cur=PWBY[st.pw];if(cur){var pb=$('#dkp',root);if(pb){pb.style.setProperty('--c',cur.c);pb.querySelector('i').innerHTML=IC(cur.ic,22);pb.querySelector('b').textContent=cur.n}}
  root.style.setProperty('--c',col());
}
function hots(){
  var rel=PWP[dm(st.pw)]||[];
  PARTS.forEach(function(q){var e=q.el;if(!e)return;var on=st.part===q.id;e.classList.toggle('on',on);e.classList.toggle('dim',!on&&rel.indexOf(q.id)<0);e.style.setProperty('--c',rel.indexOf(q.id)>=0?col():'#8A93A3')});
}

/* ---------------- montagem da tela ---------------- */
function build(){
  root=document.createElement('div');root.className='stg';
  var dk=PW.map(function(p){return '<button class="di" data-id="'+p.id+'" style="--c:'+p.c+'" aria-label="'+esc(p.n)+'"><i>'+IC(p.ic,22)+'</i>'+esc(DK[p.id])+'</button>'}).join('');
  root.innerHTML='<div class="sbg"></div><div class="stop"><div class="glass spill"><i class="dot"></i><span id="prg"></span></div><span class="sp"></span><button class="glass circ" id="bMn" aria-label="Menu">'+IC('menu',20)+'</button></div>'
   +'<div class="shd"><h1>Seu ESP32</h1><p>Toque num ponto da placa para ver o que ele faz</p></div>'
   +'<div class="cvw" id="cvw"><div id="hs"></div></div><div class="cd" id="cd"></div><div class="dkl">Escolha o que o chip vai fazer</div><div class="glass dk" id="dk"><button class="dkp" id="dkp" aria-label="Trocar o poder do chip"><i></i><span><small>O chip vai fazer…</small><b></b></span><em>Ver todos \u00b7 '+PW.length+'</em></button><div class="dkh">'+dk+'</div></div>';
  var pn=document.createElement('div');pn.className='pnl';pn.appendChild($('#dk',root));pn.appendChild($('#cd',root));root.appendChild(pn);
  var hs=$('#hs',root);
  PARTS.forEach(function(q){var b=document.createElement('button');b.className='shot dim';b.setAttribute('aria-label',q.n);b.innerHTML='<b></b>';hs.appendChild(b);q.el=b;
    b.onpointerdown=function(e){e.stopPropagation()};
    b.onclick=function(e){e.stopPropagation();st.part=st.part===q.id?null:q.id;renderCard(true);hots()}});
  var tip=document.createElement('div');tip.className='tip glass';tip.id='tip';hs.appendChild(tip);
  $$('.di',root).forEach(function(b){b.onclick=function(){select(b.dataset.id)}});
  $('#dkp',root).onclick=function(){var o=document.createElement('div');o.className='psh';o.innerHTML='<div class="pn2"><div class="pshh"><b>O que o chip vai fazer?</b><button class="x2" aria-label="Fechar">\u2715</button></div><div class="pg">'+PW.map(function(p){return '<button data-id="'+p.id+'" class="'+(p.id===st.pw?'on':'')+'" style="--c:'+p.c+'"><i>'+IC(p.ic,24)+'</i><span>'+esc(DK[p.id])+'</span></button>'}).join('')+'</div></div>';function cl(){o.remove()}o.onclick=function(e){if(e.target===o)cl()};o.querySelector('.x2').onclick=cl;o.querySelectorAll('.pg button').forEach(function(b){b.onclick=function(){cl();select(b.dataset.id)}});document.body.appendChild(o)};
  $('#bMn',root).onclick=menu;
}
function menu(){
  var nx=A.nextProject&&A.nextProject();
  var it=[];
  if(nx)it.push(['play','#FF5C39','Fazer agora: '+nx.t,nx.tempo+' · o próximo passo para você',function(){go({t:'bench',n:nx.n})}]);
  else if(S.last&&A.P[S.last])it.push(['play','#FF5C39','Continuar o projeto '+S.last,A.P[S.last].t,function(){go({t:'p',n:S.last})}]);
  it.push(['wrench','#2F7BFF','Escolher um projeto','Todos os projetos, do mais fácil ao mais difícil',function(){A.reset();go({t:'proj'},false)}]);
  it.push(['trophy','#F59E0B','Jogos e diversão','Brincadeiras, jogos e atrações para montar',function(){A.reset();go({t:'jogos'},false)}]);
  it.push(['cart','#FF5C39','Loja','Caixinhas de jogo, kits e componentes prontos para comprar',function(){A.reset();go({t:'loja'},false)}]);
  it.push(['eye','#8B5CF6','Perguntar ao Mentor','Tire dúvidas ou mostre uma foto da sua montagem',function(){A.reset();go({t:'help'},false)}]);
  it.push(['box','#16A34A','Peças, pinos e contas','Lista de materiais, mapa de pinos e calculadoras',function(){go({t:'tools'})}]);
  it.push(['book','#F59E0B','Ver o tour de novo','Uma volta rápida pelo que o chip faz',function(){go({t:'jornada'},false)}]);
  var o=document.createElement('div');o.className='msh';
  o.innerHTML='<div class="mbox"><div class="gr"></div>'+it.map(function(x,i){return '<button class="smi" data-i="'+i+'"><span class="tl" style="--c:'+x[1]+'">'+IC(x[0],21)+'</span><span><b>'+esc(x[2])+'</b><small>'+esc(x[3])+'</small></span></button>'}).join('')+'</div>';
  o.onclick=function(e){if(e.target===o)o.remove()};
  $$('.smi',o).forEach(function(b){b.onclick=function(){o.remove();it[+b.dataset.i][4]()}});
  root.appendChild(o);
}
function coach(){
  if(V.onb)return;
  var o=document.createElement('div');o.className='coach';
  o.innerHTML='<div class="cbox"><h2>Este é o seu ESP32</h2><p>Um chip do tamanho de um dedo que acende luzes, mede o mundo e conversa com o celular.</p>'
   +'<div class="cs"><span class="tl">'+IC('touch',22)+'</span><span><b>Gire a placa com o dedo</b><small>Arraste para ver todos os lados</small></span></div>'
   +'<div class="cs"><span class="tl">'+IC('pin',22)+'</span><span><b>Toque nos pontos que piscam</b><small>Cada um é uma parte real da placa</small></span></div>'
   +'<div class="cs"><span class="tl">'+IC('bolt',22)+'</span><span><b>Escolha um poder embaixo</b><small>Veja o que o chip faz e experimente</small></span></div>'
   +'<button class="sgo" id="cok" style="--c:#FF5C39">Começar</button></div>';
  root.appendChild(o);
  $('#cok',o).onclick=function(){V.onb=1;saveV();o.remove()};
}

/* ---------------- cena 3D ---------------- */
function scene(host){
  var BW=2.4,BD=BW/2.0258,TH=.07,W=10,H=10,M8=false;
  var cv=document.createElement('canvas');host.insertBefore(cv,host.firstChild);
  var r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
  var low=Math.min(screen.width,screen.height)<500;
  r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;r.outputEncoding=THREE.sRGBEncoding;
  cv.addEventListener('webglcontextlost',function(e){e.preventDefault();useLegacy()});
  var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,60);
  var tex=new THREE.TextureLoader().load('img/placa_top.jpg',function(){ready=true;host.classList.add('rd')});tex.encoding=THREE.sRGBEncoding;tex.anisotropy=8;
  var dark=new THREE.MeshStandardMaterial({color:0x121316,roughness:.55,metalness:.2});
  var topM=new THREE.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.55,roughness:.4,metalness:.1});
  var g=new THREE.Group();sc.add(g);
  var board=new THREE.Mesh(new THREE.BoxGeometry(BW,TH,BD),[dark,dark,topM,dark,dark,dark]);board.castShadow=board.receiveShadow=true;g.add(board);
  var t2=tex.clone();t2.needsUpdate=true;t2.repeat.set(.31,.54);t2.offset.set(.13,1-.80);
  var metal=new THREE.MeshStandardMaterial({color:0xcfcfcf,roughness:.28,metalness:.95});
  var shield=new THREE.Mesh(new THREE.BoxGeometry(BW*.31,.12,BD*.54),[metal,metal,new THREE.MeshStandardMaterial({map:t2,emissiveMap:t2,emissive:0xffffff,emissiveIntensity:.35,roughness:.3,metalness:.6}),metal,metal,metal]);
  shield.position.set((.285-.5)*BW,TH/2+.06,(.53-.5)*BD);shield.castShadow=true;g.add(shield);
  function lp(fx,fy){return [(fx-.5)*BW,(fy-.5)*BD]}
  /* pinos */
  var goldC=0xd9b44a,gold=new THREE.MeshStandardMaterial({color:goldC,roughness:.25,metalness:1});
  var glowTex=(function(){var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
  var ringTex=(function(){var c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d');x.shadowColor='#fff';x.shadowBlur=10;x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.arc(64,64,48,0,7);x.stroke();return new THREE.CanvasTexture(c)})();
  var pins={top:[],bot:[]};
  ['top','bot'].forEach(function(k){for(var i=0;i<22;i++){
    var p=lp(.09+i*.0444,k==='top'?.045:.915);
    var body=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.34,8),gold);body.position.set(p[0],-.17,p[1]);body.castShadow=!low;g.add(body);
    var cm=gold.clone();cm.emissive=new THREE.Color(0x000000);
    var cap=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.02,12),cm);cap.position.set(p[0],TH/2+.012,p[1]);g.add(cap);
    var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false}));sp.scale.set(.32,.32,1);sp.position.set(p[0],TH/2+.09,p[1]);g.add(sp);
    pins[k].push({cap:cm,sp:sp,body:body,capMesh:cap,k:k,i:i,lv:0,tg:0,cl:new THREE.Color(0xffffff)});}});
  /* botões da placa */
  var bm=new THREE.MeshStandardMaterial({color:0x6e6460,roughness:.5,metalness:.3,emissive:0x000000});
  var bp=lp(.915,.2),bt=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.05,20),bm);bt.position.set(bp[0],TH/2+.025,bp[1]);bt.castShadow=true;g.add(bt);
  /* ondas de rádio */
  var rings=[0,1,2].map(function(){var s=new THREE.Sprite(new THREE.SpriteMaterial({map:ringTex,color:0x2f7bff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false}));s.scale.set(.3,.3,1);g.add(s);return s});
  var ringAmt=0;
  PARTS.forEach(function(q){if(!q.at0)q.at0=q.at.slice()});
  var DEFB={ar:2.0258,bw:2.4,np:19,px0:.09,pdx:.0444,pyT:.045,pyB:.915,parts:{ant:[.06,.46],mod:[.29,.47],pc:[.62,.05],pb:[.38,.915],usb:[.93,.5],btn:[.915,.2]}};
  var CB=DEFB,texC={};
  function boardTex(id){if(!texC[id]){var t=new THREE.TextureLoader().load('img/l_'+id+'.jpg');t.encoding=THREE.sRGBEncoding;t.anisotropy=8;texC[id]=t}return texC[id]}
  var PMAP={ant:'ant',mod:'mod',pc:'pc',pb:'pb',usb:'usb',btn:'btn'};
  function model(chip){
    var B=(window.BOARDS&&BOARDS[chip])||null;M8=!!B;CB=B||DEFB;
    BW=CB.bw;BD=BW/CB.ar;
    board.geometry.dispose();board.geometry=new THREE.BoxGeometry(BW,TH,BD);
    var m=B?boardTex(B.tex):tex;topM.map=m;topM.emissiveMap=m;topM.needsUpdate=true;
    shield.visible=!B;
    pins.top.concat(pins.bot).forEach(function(p){
      var top=p.k==='top',pt=lp(CB.px0+p.i*CB.pdx,top?CB.pyT:CB.pyB);
      var vis=p.i<CB.np;p.body.visible=vis;p.capMesh.visible=vis;
      p.body.position.set(pt[0],-.17,pt[1]);p.capMesh.position.set(pt[0],TH/2+.012,pt[1]);p.sp.position.set(pt[0],TH/2+.09,pt[1]);
    });
    var bq=lp(CB.parts.btn[0],CB.parts.btn[1]);bt.position.x=bq[0];bt.position.z=bq[1];
    PARTS.forEach(function(q){q.at=CB.parts[q.id]||q.at0});
  }
  /* chão: brilho e anel na cor do poder */
  var pc=document.createElement('canvas');pc.width=pc.height=256;var pcx=pc.getContext('2d'),pg=pcx.createRadialGradient(128,128,10,128,128,128);pg.addColorStop(0,'rgba(255,255,255,.8)');pg.addColorStop(.45,'rgba(255,255,255,.18)');pg.addColorStop(1,'rgba(255,255,255,0)');pcx.fillStyle=pg;pcx.fillRect(0,0,256,256);
  var padM=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(pc),color:0x2f7bff,transparent:true,depthWrite:false});
  var pad=new THREE.Mesh(new THREE.PlaneGeometry(6,6),padM);pad.rotation.x=-Math.PI/2;pad.position.y=-.56;sc.add(pad);
  var fring=new THREE.Mesh(new THREE.TorusGeometry(1.5,.012,6,120),new THREE.MeshBasicMaterial({color:0x2f7bff,transparent:true,opacity:.4}));fring.rotation.x=Math.PI/2;fring.scale.y=.64;fring.position.y=-.545;sc.add(fring);
  var sh=new THREE.Mesh(new THREE.PlaneGeometry(8,8),new THREE.ShadowMaterial({opacity:.7}));sh.rotation.x=-Math.PI/2;sh.position.y=-.55;sh.receiveShadow=true;sc.add(sh);
  sc.add(new THREE.HemisphereLight(0xdde6ff,0x221a16,.9));
  var d=new THREE.DirectionalLight(0xffffff,3.4);d.position.set(2.5,5,3.5);d.castShadow=true;var ms=low?1024:2048;d.shadow.mapSize.set(ms,ms);d.shadow.camera.left=-4;d.shadow.camera.right=4;d.shadow.camera.top=4;d.shadow.camera.bottom=-4;d.shadow.radius=6;sc.add(d);
  var rim=new THREE.DirectionalLight(0x2f7bff,2.2);rim.position.set(-4,1.5,-3);sc.add(rim);
  /* câmera e giro */
  var HOME=-.52,yaw=HOME,tyaw=null,vel=0,pitch=.62,tp=.62,drag=0,idle=0,T=0;
  var tgc=new THREE.Color(0x2f7bff),RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
  function fit(){W=host.clientWidth||10;H=host.clientHeight||10;r.setSize(W,H,false);cam.aspect=W/H;var t=Math.tan(15*Math.PI/180),a=W/H,dh=1.15/t,dw=1.62/(a*t),dist=Math.max(dh,dw);fit.d=dist;cam.updateProjectionMatrix()}
  function placeCam(){var dd=fit.d||6;cam.position.set(0,Math.sin(pitch)*dd,Math.cos(pitch)*dd);cam.lookAt(0,-.12,0)}
  var ro=new ResizeObserver(function(){fit()});ro.observe(host);fit();
  var pid=null,lx=0,ly=0,moved=0;
  host.addEventListener('pointerdown',function(e){if(e.target.closest('.shot'))return;pid=e.pointerId;lx=e.clientX;ly=e.clientY;drag=1;vel=0;tyaw=null;idle=0;try{host.setPointerCapture(pid)}catch(x){}});
  host.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==pid)return;var dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;yaw+=dx*.011;vel=dx*.011;tp=Math.max(.34,Math.min(1.12,tp+dy*.006));idle=0});
  var end=function(e){if(e.pointerId!==pid)return;drag=0;pid=null};host.addEventListener('pointerup',end);host.addEventListener('pointercancel',end);
  /* efeitos por poder */
  function fxFor(){
    var id=dm(st.pw),on=!!st.on[id],t=T;pins.top.concat(pins.bot).forEach(function(p){p.tg=0});
    var rc=0,ra='ant',rcol=col();
    function lit(a,i,v,c){i=i%CB.np;var p=pins[a][i];p.tg=Math.max(p.tg,v);p.cl.set(c)}
    if(id==='wifi'||id==='ble'){rc=on?1:0}
    if(id==='sentidos'){rc=on?1:0;ra='mod'}
    if(id==='saida'&&on)lit('top',14,1,0xff5c39);
    if(id==='pwm')lit('top',14,st.val.pwm/100,0xec4899);
    if(id==='entrada'&&st.pressed)lit('top',13,1,0x16a34a);
    if(id==='toque'&&st.touching){lit('top',12,1,0x84cc16);lit('top',15,.7,0x84cc16)}
    if(id==='analog'){var a=st.val.analog/100*4;for(var k=0;k<4;k++)lit('bot',4+k,Math.max(0,Math.min(1,a-k)),0xf59e0b)}
    if(id==='i2c'&&st.scan){var f=(Math.floor(t*7)%2);lit('top',2,f?1:.15,0x06b6d4);lit('top',5,f?.15:1,0x06b6d4)}
    return {rc:rc,ra:ra,rcol:rcol}
  }
  function update(dt){
    T+=dt;
    if(!drag){if(Math.abs(vel)>.0005){yaw+=vel;vel*=Math.pow(.04,dt)}else vel=0}
    if(tyaw!==null){var diff=tyaw-yaw;yaw+=diff*Math.min(1,dt*5);if(Math.abs(diff)<.003)tyaw=null}
    idle+=dt;var sway=(!drag&&idle>2.5&&!RM)?Math.sin(T*.7)*.07:0;
    g.rotation.y=yaw+sway;pitch+=(tp-pitch)*Math.min(1,dt*6);placeCam();
    g.position.y=.05+Math.sin(T*1.1)*.012;
    var f=fxFor();
    pins.top.concat(pins.bot).forEach(function(p){p.lv+=(p.tg-p.lv)*Math.min(1,dt*14);p.sp.material.opacity=p.lv;p.sp.material.color.copy(p.cl);p.cap.emissive.copy(p.cl).multiplyScalar(p.lv*.9)});
    ringAmt+=((f.rc?1:0)-ringAmt)*Math.min(1,dt*5);
    var q=lp.apply(null,f.ra==='mod'?CB.parts.mod:CB.parts.ant);var rcol=new THREE.Color(f.rcol);
    rings.forEach(function(s,i){var ph=((T*.65)+i/3)%1;s.position.set(q[0],TH/2+.22,q[1]);var sc2=.25+ph*1.35;s.scale.set(sc2,sc2,1);s.material.opacity=(1-ph)*.9*ringAmt;s.material.color.copy(rcol)});
    bt.position.y+=((st.pressed?TH/2+.012:TH/2+.025)-bt.position.y)*Math.min(1,dt*30);bm.emissive.set(st.pressed?0x0d5c2a:0x000000);
    tgc.set(col());padM.color.lerp(tgc,Math.min(1,dt*4));fring.material.color.lerp(tgc,Math.min(1,dt*4));rim.color.lerp(tgc,Math.min(1,dt*4));
    var pu=1+Math.sin(T*1.6)*.015;fring.scale.set(pu,.64*pu,1);fring.material.opacity=.32+Math.sin(T*1.6)*.1;
  }
  function proj(q){var v=new THREE.Vector3((q.at[0]-.5)*BW,.05+TH/2+.1,(q.at[1]-.5)*BD);g.localToWorld(v);v.project(cam);return [(v.x*.5+.5)*W,(-v.y*.5+.5)*H]}
  function place(){PARTS.forEach(function(q){if(!q.el)return;var p=proj(q);q.el.style.transform='translate('+p[0]+'px,'+p[1]+'px)'});
    var tip=$('#tip',root),qq=PBY[st.part]||PBY[(PWP[dm(st.pw)]||[])[0]];if(qq){var p=proj(qq);tip.textContent=qq.n;tip.style.opacity=1;var w=tip.offsetWidth||100;tip.style.transform='translate('+Math.max(8,Math.min(W-w-8,p[0]-w/2))+'px,'+Math.max(4,p[1]-48)+'px)'}else tip.style.opacity=0}
  var raf=0,last=0;
  function tick(now){raf=requestAnimationFrame(tick);var dt=Math.min(.05,(now-last)/1000||.016);last=now;update(dt);r.render(sc,cam);place()}
  model(window.CHIPX?CHIPX.cur():'esp32');
  return {
    start:function(){if(!raf){last=performance.now();fit();raf=requestAnimationFrame(tick)}},
    stop:function(){cancelAnimationFrame(raf);raf=0},
    theme:function(){},
    model:model,
    face:function(){var k=Math.round((yaw-HOME)/(Math.PI*2));tyaw=HOME+k*Math.PI*2;tp=.62},
    pixel:function(v){r.setPixelRatio(v)},
    stat:function(){return {raf:raf,yaw:yaw,W:W,H:H}}
  };
}

function mount(){
  if(!root){build()}
  view.innerHTML='';view.appendChild(root);document.body.classList.add('stage');mounted=true;
  var TOT=(window.META&&META.projects)?META.projects.length:79;
  $('#prg',root).textContent=(S.done.length?S.done.length+' de '+TOT+' feitos':TOT+' projetos esperando');
  if(!T3&&!failed){
    var go3=function(){try{T3=scene($('#cvw',root));renderCard(false);dock(true);hots();T3.start();coach()}catch(e){useLegacy()}};
    if(window.THREE)go3();else{var s=document.createElement('script');s.src='lib/three.min.js';s.onload=go3;s.onerror=useLegacy;document.body.appendChild(s)}
    renderCard(false);dock();hots();
  }else if(T3){renderCard(false);dock(true);hots();T3.start()}
}
function unmount(){
  if(!mounted)return;mounted=false;document.body.classList.remove('stage');
  if(T3)T3.stop();
}
R.home=function(){
  if(failed||!webgl()){document.body.classList.remove('stage');return legacyHome.apply(this,arguments)}
  mount();
};
Object.keys(R).forEach(function(k){
  if(k==='home')return;var o=R[k];if(typeof o!=='function')return;
  R[k]=function(){unmount();return o.apply(this,arguments)};
});
document.addEventListener('visibilitychange',function(){if(!T3||!mounted)return;if(document.hidden)T3.stop();else T3.start()});
window.STAGE={unmount:unmount,parts:PARTS,st:st,select:select,pick:function(id){st.part=id;renderCard(true);hots()},t3:function(){return T3}};
})();
