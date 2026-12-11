(function(){
'use strict';
var A=window.APP;if(!A||!A.R)return;
var R=A.R,view=A.view,go=A.go,esc=A.esc,S=A.S,has=A.has;
var old=R.bench;
var JG={
'transistor':'Interruptor eletrônico de 3 pernas. Um sinal pequeno numa perna (base) liga e desliga uma corrente maior entre as outras duas. Parece um meio cilindro preto.',
'relé':'Interruptor que um sinal da placa aciona sozinho. Faz um clique ao ligar e serve para comandar coisas maiores, como lâmpadas e bombas.',
'capacitor':'Guarda um pouco de energia e segura a tensão estável. O eletrolítico tem polaridade: a faixa clara marca o negativo.',
'diodo':'Deixa a corrente passar só num sentido. A faixa prateada marca o lado do negativo.',
'GPIO':'Um pino da placa. É um "furinho" metálico que o programa liga e desliga. O número (25, 26…) diz qual pino usar.',
'GND':'Terra. É o fio de volta da eletricidade, o lado negativo (−). Quase tudo precisa ser ligado nele.',
'3V3':'Saída de 3,3 volts da placa. Alimenta sensores e telas.',
'5V':'Saída de 5 volts da USB. Só use se o projeto mandar.',
'VIN':'Entrada de alimentação da placa.',
'ânodo':'A perna comprida do LED, o lado positivo (+).',
'cátodo':'A perna curta do LED, o lado negativo (−). Vai para o GND.',
'resistor':'Pecinha que limita a corrente para proteger o LED. Não tem lado certo para ligar.',
'protoboard':'Placa branca cheia de furinhos para montar o circuito sem solda. Os furos de cada coluna estão ligados por dentro.',
'jumper':'Fio curto com ponta firme para espetar na protoboard.',
'jumpers':'Fios curtos com ponta firme para espetar na protoboard.',
'pull-up':'Resistor que mantém o pino em nível alto quando nada o puxa. A placa já tem um por dentro.',
'INPUT_PULLUP':'Modo em que a placa usa um pull-up interno. Por isso o botão só precisa de dois fios.',
'multímetro':'Aparelho que mede eletricidade. É opcional: sem ele, pule esse passo.',
'continuidade':'Função do multímetro que apita quando dois pontos estão ligados.',
'PWM':'Liga e desliga muito rápido para controlar brilho ou velocidade.',
'ADC':'Entrada que lê uma tensão e transforma em número.',
'debounce':'Truque para ignorar as falsas leituras do botão ao apertar.',
'SDA':'Fio de dados do I²C.','SCL':'Fio de relógio do I²C.',
'I²C':'Jeito de ligar vários sensores e telas usando só dois fios.',
'Monitor Serial':'Janela do Arduino que mostra o que a placa escreve.',
'monitor serial':'Janela do Arduino que mostra o que a placa escreve.',
'Arduino IDE':'Programa gratuito do computador onde você cola o código e envia para a placa.'
};
var KEYS=Object.keys(JG).sort(function(a,b){return b.length-a.length});
var RX=new RegExp('(^|[^\\wÀ-ú])('+KEYS.map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|')+')(?![\\wÀ-ú])','g');
function explain(html){
  var seen={};
  var parts=html.split(/(<[^>]+>)/);
  var inCode=0;
  for(var i=0;i<parts.length;i++){
    var p=parts[i];
    if(p.charAt(0)==='<'){if(/^<(code|pre)/i.test(p))inCode++;else if(/^<\/(code|pre)/i.test(p))inCode--;continue}
    if(inCode>0)continue;
    parts[i]=p.replace(RX,function(m,pre,k){if(seen[k])return m;seen[k]=1;return pre+'<u class="jg" data-j="'+esc(k)+'">'+k+'</u>'});
  }
  return parts.join('');
}
function friendly(h){
  h=h.replace(/\bânodo\b/g,'ânodo (perna comprida, +)').replace(/\bcátodo\b/g,'cátodo (perna curta, −)');
  if(/mult[ií]metro/i.test(h))h='<em class="opt">Opcional, só se você tiver multímetro.</em> '+h+' <em class="opt">Sem ele, pule para o próximo passo.</em>';
  return explain(h);
}
function sheet(k){
  var o=document.createElement('div');o.className='jgs';
  var pk=window.PECAS&&/resistor|led|transistor|rel[eé]|buzzer|potenci|ldr|capacitor|diodo|servo|protoboard|jumper/i.test(k)?PECAS.kind(k):'';o.innerHTML='<div class="jgb">'+(pk&&pk!=='mod'?'<div class="jgi">'+PECAS.forName(k,150,120)+'</div>':'')+'<b>'+esc(k)+'</b><p>'+esc(JG[k])+'</p><button class="btn">Entendi</button></div>';
  o.onclick=function(e){if(e.target===o||e.target.tagName==='BUTTON')o.remove()};
  document.body.appendChild(o);
}
document.addEventListener('click',function(e){var u=e.target.closest&&e.target.closest('.jg');if(u){e.preventDefault();sheet(u.dataset.j)}});
function icon(name){
  var k=/led/i.test(name)?'led':/resistor/i.test(name)?'res':/bot[aã]o/i.test(name)?'btn':/buzzer|som/i.test(name)?'buz':/oled|display|lcd|tela/i.test(name)?'disp':/servo|motor/i.test(name)?'mot':/rel[eé]/i.test(name)?'rel':/potenci/i.test(name)?'pot':/sensor|dht|bme|ldr|radar|gps|mpu/i.test(name)?'sen':/jumper|protoboard|cabo|fio/i.test(name)?'cab':'chip';
  var g={led:'<circle cx="12" cy="9" r="5"/><path d="M9 14v5M15 14v5"/>',res:'<path d="M2 12h5l2-4 3 8 3-8 2 4h5"/>',btn:'<rect x="5" y="5" width="14" height="14" rx="3"/><circle cx="12" cy="12" r="3.5"/>',buz:'<path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M16 9a4 4 0 010 6"/>',disp:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 20h8"/>',mot:'<circle cx="12" cy="12" r="6"/><path d="M12 6v6l4 2"/>',rel:'<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 12h3l2-3 2 3h1"/>',pot:'<circle cx="12" cy="12" r="7"/><path d="M12 12l3-4"/>',sen:'<path d="M12 4v10"/><circle cx="12" cy="17" r="3"/>',cab:'<path d="M3 17c5 0 4-10 9-10s4 10 9 10"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>'}[k];
  return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+g+'</svg>';
}
function usedParts(text,mat){
  var t=text.toLowerCase().replace(/<[^>]+>/g,' ');
  return mat.filter(function(m){
    var w=m.i.toLowerCase().split(/[\s,()\/+]+/).filter(function(x){return (x.length>3||x==='led')&&!/^(com|para|qualquer|kit|de|do|da|ou)$/.test(x)});
    return w.some(function(x){return t.indexOf(x.slice(0,Math.min(x.length,Math.max(3,x.length-1))))>=0});
  }).slice(0,4);
}
function prepHtml(){
  return '<h2>Prepare o computador</h2><p class="gdl">Isso é feito uma vez só e vale para todos os projetos. Leva uns 10 minutos.</p>'+
  '<ol class="gdo">'+
  '<li><b>Instale o Arduino IDE.</b> Baixe grátis em arduino.cc/en/software e instale.</li>'+
  '<li><b>Ensine o Arduino a falar com a placa.</b> Abra Arquivo, Preferências, e no campo "URLs adicionais" cole: <code>https://espressif.github.io/arduino-esp32/package_esp32_index.json</code></li>'+
  '<li><b>Instale o pacote da placa.</b> Em Ferramentas, Placa, Gerenciador de placas, busque <code>esp32</code> e instale "esp32 by Espressif Systems" na versão <b>3.0 ou mais nova</b>. Os códigos do livro usam as funções de PWM dessa versão; se já tem uma antiga, atualize.</li>'+
  '<li><b>Escolha a placa.</b> Em Ferramentas, Placa, selecione "ESP32 Dev Module".</li>'+
  '<li><b>Ligue a placa no USB</b> e escolha a porta em Ferramentas, Porta. Se a porta não aparecer, troque o cabo: alguns só carregam e não passam dados.</li></ol>';
}
function probCards(h){
  var t=document.createElement('div');t.innerHTML=h;var tb=t.querySelector('table');if(!tb)return h;
  var hd=[].map.call(tb.querySelectorAll('th'),function(x){return x.textContent});
  var out=[].map.call(tb.querySelectorAll('tbody tr'),function(tr){var c=[].map.call(tr.children,function(x){return x.innerHTML});
    return '<div class="gdc"><b>'+c[0]+'</b>'+c.slice(1).map(function(v,k){return '<p><small>'+esc(hd[k+1]||'')+'</small>'+v+'</p>'}).join('')+'</div>'}).join('');
  return out;
}
function guide(r){
  var n=r.n;view.innerHTML='<div class="empty">Carregando…</div>';
  A.fetchJSON('p/'+(n<10?'0'+n:''+n)+'.json').then(function(d){
    var by={};d.secs.forEach(function(s){(by[s.k]=by[s.k]||[]).push(s)});
    var sec=function(k){return (by[k]||[]).map(function(s){return s.h}).join('')};
    var tmp=document.createElement('div');tmp.innerHTML=sec('mont');
    var steps=[].map.call(tmp.querySelectorAll('ol>li'),function(li){return li.innerHTML});
    if(!steps.length)steps=[].map.call(tmp.querySelectorAll('p,li'),function(e){return e.innerHTML});
    var FZN=(window.FZ&&window.NET&&NET[n])?NET[n]:null;var SC=(!FZN&&window.SCHEMES)?SCHEMES.scenes[n]:null;if(SC)steps=SC.steps.map(function(x){return x.t});
    var prepDone=false;try{prepDone=localStorage.getItem('bancada.prep')==='1'}catch(e){}
    var pages=[];
    if(!prepDone)pages.push({k:'prep'});
    pages.push({k:'mat'});
    var AS=null;try{if(FZN)AS=FZ.steps(FZN);else if(!SC&&window.SCHEMES&&SCHEMES.autoSteps)AS=SCHEMES.autoSteps(d)}catch(e){}
    if(AS)AS.list.forEach(function(x,j){pages.push({k:'st',i:100+j,aw:j,h:x.t})});
    steps.forEach(function(s,i){pages.push({k:'st',i:i,h:s})});
    if(!steps.length&&d.svg)pages.push({k:'lig'});
    pages.push({k:'cod'});pages.push({k:'test'});pages.push({k:'fim'});
    var i=Math.min(r.i||0,pages.length-1);
    var dg='';try{dg=window.ART?window.ART.diagram(d):''}catch(e){}
    try{if(!SC&&!AS&&window.SCHEMES){var AU=SCHEMES.auto(d);if(AU)dg='<div class="autof">'+SCHEMES.render(AU,0)+(AU.extra||[]).map(function(x,k){return '<p class="autoc">Continuação ('+(k+2)+')</p>'+SCHEMES.render(x,0)}).join('')+(AU.partial||AU.auto>=3?'<p class="autoc">Este mapa mostra as ligações da placa. Fonte, bateria e carga (relé, motor, lâmpada) estão descritas no texto do projeto.</p>':'')+'</div>'}}catch(e){}
    try{if(!SC&&!AS&&dg.indexOf('autof')<0&&window.SCHEMES&&SCHEMES.none(d))dg='<div class="autof nowire">'+(window.PECAS?'<div class="nwi">'+PECAS.svg('esp',undefined,120,96)+PECAS.svg('usb',undefined,120,96)+'</div>':'')+'<p><b>Sem ligação externa.</b> Neste projeto basta a placa conectada ao USB.</p></div>'}catch(e){}
    try{if(dg.indexOf('autof')>=0&&dg.indexOf('nowire')<0&&window.__aup)dg=dg+''}catch(e){}
        window.__au=null;if(dg.indexOf('autof')>=0){var wi=-1;steps.forEach(function(t,k){if(wi<0&&/ligue|liga|monte|encaixe|conecte|plug|sensor|módulo|placa|buzzer|fio/i.test(String(t).replace(/<[^>]+>/g,' ')))wi=k});window.__au={i:wi<0?0:wi}}
    function draw(){
      var pg=pages[i],tot=pages.length,pc=Math.round(i/(tot-1)*100);
      var h='<div class="gdb"><i style="width:'+pc+'%"></i></div><div class="gdt"><span>'+esc(d.t)+'</span><span>'+(i+1)+' de '+tot+'</span></div><div class="gd">';
      if(pg.k==='prep'){h+=prepHtml()+'<label class="chk"><input type="checkbox" id="pp"> Já fiz isso antes. Não mostrar de novo.</label>'}
      else if(pg.k==='mat'){
        var ms=S.mat[n]||(S.mat[n]=[]);
        h+='<h2>Separe as peças</h2><p class="gdl">Marque as que você já tem.</p>'+d.mat.map(function(m,k){var on=has(ms,k);return '<label class="gdp'+(on?' have':'')+'"><span class="gdi">'+(window.PECAS?PECAS.forName(m.i,56,45):icon(m.i))+'</span><span><b>'+esc(m.i)+'</b>'+(window.PECAS&&PECAS.kind(m.i)!=='mod'?'<small class="gdt2">'+esc(PECAS.tip[PECAS.kind(m.i)]||'')+'</small>':'')+(m.q?'<small>Quantidade: '+esc(m.q)+'</small>':'')+'</span><input type="checkbox" data-m="'+k+'"'+(on?' checked':'')+'></label>'}).join('');
        h+='<details class="gdd"><summary>Para que serve cada peça</summary><p>Toque nas palavras sublinhadas dos próximos passos para ver o que cada termo significa.</p></details>';
      }
      else if(pg.k==='st'){
        var st=S.step[n]||(S.step[n]=[]),used=pg.aw!==undefined?[]:usedParts(pg.h,d.mat);
        if(pg.aw!==undefined){var X=AS.list[pg.aw];h+='<div class="gds">Ligação '+(pg.aw+1)+' de '+AS.n+(X.part?' · placa '+X.part:'')+'</div><div class="gdx">'+X.t+'</div><figure class="fig gds2">'+(X.fz!=null?FZ.render(FZN,{step:X.fz}):SCHEMES.render(X.sc,X.k))+'</figure>';
          if(pg.aw===AS.n-1){h+='<p class="autoc">Pronto: todos os fios do desenho estão ligados. Confira com o desenho completo acima.</p>'+(AS.skip.length?'<div class="card hl"><b>Também ligue (não aparece no desenho)</b><ul>'+AS.skip.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul></div>':'')+(AS.partial?'<p class="autoc">Fonte, bateria e carga (relé, motor, lâmpada) estão descritas na tabela de ligações do projeto.</p>':'')}}
        else{h+='<div class="gds">Passo '+(pg.i+1)+' de '+steps.length+'</div><div class="gdx">'+friendly(pg.h)+'</div>'}
        if(SC)h+='<figure class="fig gds2">'+SCHEMES.render(SC,pg.i)+'</figure>';
        if(used.length)h+='<div class="gdu"><small>Neste passo você usa</small><div>'+used.map(function(m){return '<span class="gdv">'+(window.PECAS?PECAS.forName(m.i,54,43):icon(m.i))+esc(m.i.replace(/\s*\(.*?\)/g,'').slice(0,28))+'</span>'}).join('')+'</div></div>';
        if(dg&&!SC&&!AS)h+='<details class="gdd"'+((/lig|conect|resistor|GPIO|GND|fio|jumper|perna|espete|coloque/i.test(pg.h)||(window.__au&&pg.i===window.__au.i))?' open':'')+'><summary>Mapa da ligação: o que vai em cada pino</summary><figure class="fig dgf">'+dg+'</figure></details>';
        h+='<label class="chk"><input type="checkbox" id="sd"'+(has(st,pg.i)?' checked':'')+'> Fiz este passo</label>';
      }
      else if(pg.k==='lig'){h+='<h2>Ligação</h2><figure class="fig">'+d.svg+'</figure>'}
      else if(pg.k==='cod'){
        h+='<h2>Envie o código para a placa</h2><ol class="gdo"><li>Copie o código abaixo.</li><li>No Arduino IDE, apague tudo e cole.</li><li>Clique na seta de Carregar (Upload). Se aparecer "Connecting…", segure o botão BOOT da placa até começar.</li></ol><div class="doc" id="cd">'+sec('cod')+'</div>';
      }
      else if(pg.k==='test'){
        h+='<h2>Deu certo?</h2><div class="gdx">'+(sec('test')||'<p>Ligue a placa e veja se tudo funciona.</p>')+'</div><div class="gdy"><button class="btn" id="ok">Funcionou</button><button class="btn ghost" id="no">Não funcionou</button></div><div id="pr"></div>';
      }
      else{h+='<div class="empty gdf"><b>Projeto montado.</b><p>Você tem uma montagem funcionando. Marque como concluído e siga para o próximo.</p></div><button class="btn" id="fin" style="width:100%;justify-content:center">'+(has(S.done,n)?'Concluído':'Marcar como concluído')+'</button><button class="btn ghost" id="pj" style="width:100%;justify-content:center;margin-top:8px">Ver ideias para evoluir</button>'}
      h+='</div><div class="benchnav"><button class="btn ghost" id="bpv"'+(i?'':' disabled')+'>Voltar</button><button class="btn" id="nx"'+(i===tot-1||pg.k==='test'?' hidden':'')+'>'+(pg.k==='st'&&pg.i===steps.length-1?'Montei, próximo':'Próximo')+'</button></div>';
      view.innerHTML=h;if(A.enhance)A.enhance(view);view.scrollTop=0;
      view.querySelectorAll('[data-m]').forEach(function(c){c.onchange=function(){var ms=S.mat[n],k=+c.dataset.m,x=ms.indexOf(k);if(x>=0)ms.splice(x,1);else ms.push(k);A.save();c.closest('.gdp').classList.toggle('have',c.checked)}});
      var q=function(s){return view.querySelector(s)};
      if(q('#pp'))q('#pp').onchange=function(){try{localStorage.setItem('bancada.prep',this.checked?'1':'0')}catch(e){}};
      if(q('#sd'))q('#sd').onchange=function(){var st=S.step[n],x=st.indexOf(pg.i);if(x>=0)st.splice(x,1);else st.push(pg.i);A.save()};
      q('#bpv').onclick=function(){if(i>0){i--;draw()}};
      if(q('#nx'))q('#nx').onclick=function(){if(pg.k==='st'){var st=S.step[n]||(S.step[n]=[]);if(st.indexOf(pg.i)<0){st.push(pg.i);A.save()}}if(i<tot-1){i++;draw()}};
      if(q('#ok'))q('#ok').onclick=function(){i++;draw()};
      if(q('#no'))q('#no').onclick=function(){var pr=sec('prob');q('#pr').innerHTML='<h3>Vamos achar o problema</h3><div>'+(pr?probCards(pr):'<p class="gdx">Confira se todos os fios estão firmes e se o código foi enviado sem erro.</p>')+'</div><button class="btn ghost" id="dg" style="width:100%;justify-content:center;margin-top:10px">Pedir ajuda ao Mentor IA</button>';q('#dg').onclick=function(){go({t:'diag'})};this.style.display='none'};
      if(q('#fin'))q('#fin').onclick=function(){if(!has(S.done,n))A.toggle(S.done,n);A.toast('Projeto '+n+' concluído');this.textContent='Concluído'};
      if(q('#pj'))q('#pj').onclick=function(){go({t:'p',n:n})};
      if(pg.k==='cod'&&A.afterTab)A.afterTab('cod',q('#cd'),d);
    }
    draw();
  });
}
R.bench=function(r){document.body.classList.add('deep');if(window.STAGE&&STAGE.unmount)STAGE.unmount();return guide(r)};
R.bench.__hm=1;
var p0=R.p;
R.p=function(r){var x=p0.apply(this,arguments);var t=0;(function w(){var rich=view.querySelector('.rich');if(!rich){if(t++<40)setTimeout(w,100);return}
  if(rich.parentNode.tagName==='DETAILS')return;
  var det=document.createElement('details');det.className='card gdd';det.innerHTML='<summary>Detalhes técnicos da ligação</summary>';rich.parentNode.insertBefore(det,rich);det.appendChild(rich)})();return x};
R.p.__hm=1;
})();
