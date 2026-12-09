(function(){
'use strict';
var A=window.APP,S=A.S,P=A.P,M=A.M,SR=A.SR,VOC=A.VOC,view=A.view,esc=A.esc,norm=A.norm,go=A.go,has=A.has;
var $=function(s,e){return (e||document).querySelector(s)};
var R=A.R;
/* ================= regras de pinos (Apêndice A) ================= */
var GP=[0,1,2,3,4,5,12,13,14,15,16,17,18,19,21,22,23,25,26,27,32,33,34,35,36,39];
function pinInfo(g,wifi){
  g=+g;var o={g:g,st:'ok',tx:'Pino de uso geral. Seguro para entrada e saída.',tags:[]};
  if(g>=6&&g<=11)return {g:g,st:'bad',tx:'Ligado à memória flash. Usar trava o chip. Nunca use.',tags:['flash']};
  if(g===1||g===3)return {g:g,st:'warn',tx:'É o TX/RX da USB (monitor serial). Evite, senão perde o Serial.',tags:['serial']};
  if(g===0)o={g:g,st:'warn',tx:'Precisa estar em HIGH ao ligar; LOW entra no modo de gravação. Cuidado com botão ligado aqui.',tags:['boot']};
  else if(g===2)o={g:g,st:'warn',tx:'LED azul embutido; deve estar LOW ou solto no boot.',tags:['boot']};
  else if(g===5)o={g:g,st:'warn',tx:'Precisa estar em HIGH no boot (padrão). SPI CS padrão.',tags:['boot']};
  else if(g===12)o={g:g,st:'warn',tx:'LOW no boot; HIGH pode impedir a inicialização (afeta a tensão da flash).',tags:['boot']};
  else if(g===15)o={g:g,st:'warn',tx:'Emite sinal no boot. Evite para cargas sensíveis.',tags:['boot']};
  else if(g>=34&&g<=39)o={g:g,st:'in',tx:'Só entrada: sem saída e sem pull-up interno. Ótimo para sensores analógicos (ADC1).',tags:['adc1']};
  if([0,2,4,12,13,14,15,25,26,27].indexOf(g)>=0){o.adc2=true;if(wifi){o.st=o.st==='ok'?'warn':o.st;o.tx+=' ADC2: leitura analógica NÃO funciona com Wi-Fi ativo (use 32–39).'}}
  var f={21:'I²C SDA',22:'I²C SCL',18:'SPI SCK',19:'SPI MISO',23:'SPI MOSI',5:'SPI CS',1:'UART0 TX',3:'UART0 RX',16:'UART2 RX',17:'UART2 TX',25:'DAC1',26:'DAC2',4:'Touch 0',32:'Touch 9 / ADC1',33:'Touch 8 / ADC1'}[g];
  if(f)o.fn=f;return o;
}
var STC={ok:'var(--ok)',warn:'var(--warn)',bad:'var(--bad)',in:'#6FB7FF'};
var STN={ok:'Seguro',warn:'Com cuidado',bad:'Nunca',in:'Só entrada'};
/* ================= diagnóstico (Apêndice B + problemas dos projetos) ================= */
var RES={
 porta:{t:'A placa não aparece em “Portas”',c:['Cabo USB só de carga (sem dados)','Driver CP210x ou CH340 não instalado'],f:['Troque por um cabo que transfira dados','Instale o driver do chip USB da sua placa','Teste outra porta USB do computador'],l:{c:'c19'}},
 boot:{t:'“Failed to connect to ESP32” ao gravar',c:['A placa não entrou no modo de gravação'],f:['Segure o botão BOOT ao iniciar o envio','Solte quando aparecer “Connecting…”','Cabo curto e de dados ajuda'],l:{c:'c06'}},
 placa:{t:'Gravou, mas nada acontece',c:['Placa errada selecionada no menu','Número do pino errado no código'],f:['Confira a placa em Ferramentas > Placa','Confira o GPIO no código x a ligação real','Imprima algo no Serial para ver se o código roda'],l:{pins:1}},
 pinoruim:{t:'Pino problemático',c:['Pinos 0, 2, 5, 12 e 15 afetam o boot','Pinos 6 a 11 travam o chip (flash)'],f:['Mude para GPIO 4, 13, 14, 16–19, 21–23, 25–27, 32 ou 33','Use o Verificador de pinos aqui no app'],l:{pins:1}},
 fonte:{t:'Queda de tensão (brownout) ou reinício por consumo',c:['Fonte fraca para Wi-Fi + motor/servo/relé/fita','Servo ou motor puxando corrente do 3V3/USB'],f:['Use fonte de pelo menos 1 A (2–3 A com servos e fita)','Alimente motores/servos por fonte própria, com GND comum','Capacitor de 470 µF perto do ESP32 e cabos curtos'],l:{calc:'fonte'}},
 curto:{t:'Loop de boot sem carga pesada',c:['Curto-circuito na protoboard','Pino proibido ligado a algo'],f:['Desconecte tudo e ligue um periférico por vez','Confira os pinos 0, 2, 12 e 15','Teste outro cabo USB'],l:{pins:1}},
 wifi5:{t:'Wi-Fi não conecta: rede de 5 GHz',c:['O ESP32 clássico só usa 2,4 GHz'],f:['Ative a banda 2,4 GHz no roteador (b/g/n)','Se a rede junta as duas bandas, separe os nomes','ESP32-C5/C6 aceitam dual-band'],l:{c:'c08'}},
 wifisenha:{t:'Wi-Fi não conecta: senha ou sinal',c:['Nome/senha com erro (maiúsculas, espaços)','Sinal fraco','Roteador com filtro de MAC'],f:['Imprima o status do WiFi no Serial','Aproxime do roteador para testar','Reconecte automaticamente no código se cair'],l:{c:'c08'}},
 i2c:{t:'Sensor ou display I²C não responde',c:['Endereço diferente (0x3C/0x3D, 0x76/0x77)','SDA e SCL trocados','Sem alimentação correta ou sem pull-up'],f:['Rode um scanner I²C (projeto 13)','SDA = GPIO 21 e SCL = GPIO 22','Confira se o módulo é 3,3 V ou 5 V'],l:{p:13}},
 ligacao:{t:'Sensor não-I²C sem resposta',c:['Tensão de alimentação errada','Pino/ordem de fios trocada','Falta resistor de pull-up (ex.: DHT, DS18B20)'],f:['Confira o datasheet do módulo','Teste o sensor sozinho com um exemplo simples','Veja a tabela de pinagem do projeto'],l:{pins:1}},
 adc2:{t:'Leitura analógica não funciona com Wi-Fi',c:['Você usa um pino ADC2 (0, 2, 4, 12–15, 25–27)'],f:['Mude para ADC1: GPIO 32, 33, 34, 35, 36 ou 39'],l:{pins:1}},
 ruido:{t:'Leitura analógica instável',c:['Ruído elétrico','Fios longos ou fonte ruidosa'],f:['Capacitor de 100 nF entre o pino e GND','Faça média de várias leituras','Use ADC1 e fios curtos'],l:{calc:'adc'}},
 motor:{t:'Motor ou servo não gira',c:['GND sem ligação comum','Driver sem alimentação (VM/STBY)','Corrente insuficiente'],f:['Una o GND da fonte do motor com o do ESP32','Confira VM e STBY no driver','Fonte externa dimensionada para o motor'],l:{p:9}},
 trava:{t:'Tudo trava depois de horas',c:['Queda de Wi-Fi sem reconexão','Vazamento de memória (muitas String dinâmicas)'],f:['Reconecte o Wi-Fi automaticamente','Use o watchdog','Prefira char[] a String em laços'],l:{c:'c19'}},
 compila:{t:'Erro de compilação',c:['Biblioteca ou núcleo ESP32 em versão incompatível'],f:['Leia a mensagem do PRIMEIRO erro, não do último','Atualize o núcleo ESP32 e a biblioteca','Confira a placa selecionada'],l:{c:'c06'}}
};
var TREE={
 q:'O que está acontecendo?',o:[
 {l:' O computador não vê a placa',r:'porta'},
 {l:' Erro ao gravar (Failed to connect)',r:'boot'},
 {l:' Gravou, mas nada acontece',q:{q:'A placa certa está selecionada no menu da IDE?',o:[{l:'Sim',q:{q:'Você usa algum desses pinos: 0, 2, 5, 12, 15 ou 6–11?',o:[{l:'Sim',r:'pinoruim'},{l:'Não',r:'placa'}]}},{l:'Não tenho certeza',r:'placa'}]}},
 {l:' Reinicia sozinho',q:{q:'Tem motor, servo, relé, fita de LED ou Wi-Fi ativo ao mesmo tempo?',o:[{l:'Sim',r:'fonte'},{l:'Não',r:'curto'}]}},
 {l:' Wi-Fi não conecta',q:{q:'Sua rede é de 5 GHz (ou junta 2,4 e 5)?',o:[{l:'Sim / não sei',r:'wifi5'},{l:'Só 2,4 GHz',r:'wifisenha'}]}},
 {l:' Sensor ou display não responde',q:{q:'O módulo usa 4 fios com SDA e SCL (I²C)?',o:[{l:'Sim',r:'i2c'},{l:'Não',r:'ligacao'}]}},
 {l:' Leitura analógica ruim',q:{q:'Você está com Wi-Fi ligado ao mesmo tempo?',o:[{l:'Sim',r:'adc2'},{l:'Não',r:'ruido'}]}},
 {l:' Motor/servo não gira',r:'motor'},
 {l:' Trava depois de horas',r:'trava'},
 {l:' Erro de compilação',r:'compila'}]};
function resCard(k){
  var r=RES[k];var h='<div class="card" style="border-color:var(--ac);margin-top:10px"><b style="font-size:1.05em">'+esc(r.t)+'</b>';
  h+='<h3>Causas prováveis</h3><ul style="margin:0;padding-left:1.2em">'+r.c.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>';
  h+='<h3>O que fazer</h3><ol style="margin:0;padding-left:1.3em">'+r.f.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">';
  var l=r.l||{};
  if(l.p)h+='<button class="btn ghost" data-open="p:'+l.p+'">Abrir projeto '+l.p+'</button>';
  if(l.c)h+='<button class="btn ghost" data-open="c:'+l.c+'">Ler no livro</button>';
  if(l.pins)h+='<button class="btn ghost" data-open="t:pins">Verificador de pinos</button>';
  if(l.calc)h+='<button class="btn ghost" data-open="t:calc">Calculadoras</button>';
  return h+'</div></div>';
}
function bindOpen(root){root.querySelectorAll('[data-open]').forEach(function(b){b.onclick=function(){var a=b.dataset.open.split(':');if(a[0]==='p')go({t:'p',n:+a[1]});else if(a[0]==='c')go({t:'c',id:a[1]});else go({t:a[1]==='pins'?'pins':'calc'})}})}
R.diag=function(){
  var path=[],node=TREE,h;
  function draw(){
    h='<div class="card"><b> Diagnóstico guiado</b><p style="margin:.3em 0 0;color:var(--mut);font-size:.88em">Responda em toques. O app aponta a causa mais provável e o que fazer.</p></div>';
    if(path.length)h+='<div class="meta" style="margin:10px 0">'+path.map(function(p){return '<span class="chip ac">'+esc(p)+'</span>'}).join('')+'</div>';
    h+='<h2>'+esc(node.q)+'</h2><div id="ops">'+node.o.map(function(o,i){return '<button class="opt" data-i="'+i+'">'+esc(o.l)+'</button>'}).join('')+'</div>';
    if(path.length)h+='<button class="btn ghost" id="rs" style="margin-top:12px">↺ Recomeçar</button>';
    view.innerHTML=h;
    view.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var o=node.o[+b.dataset.i];path.push(o.l.replace(/^[^\wÀ-ú]+/,''));if(o.r){h='<div class="meta" style="margin:0 0 6px">'+path.map(function(p){return '<span class="chip ac">'+esc(p)+'</span>'}).join('')+'</div>'+resCard(o.r)+'<button class="btn ghost" id="rs" style="margin-top:12px">↺ Novo diagnóstico</button>';view.innerHTML=h;bindOpen(view);$('#rs').onclick=function(){path=[];node=TREE;draw()}}else{node=o.q;draw()}}});
    if($('#rs'))$('#rs').onclick=function(){path=[];node=TREE;draw()};
  }
  draw();
};
/* ================= assistente ================= */
var gloss=null;
function loadGloss(cb){if(gloss)return cb();A.fetchJSON('c/c20.json').then(function(d){gloss=[];var t=document.createElement('div');d.secs.forEach(function(s){t.innerHTML+=s.h});t.querySelectorAll('tr').forEach(function(tr){var c=tr.querySelectorAll('td');if(c.length>=2)gloss.push({k:c[0].textContent.trim(),v:c[1].textContent.trim()})});cb()}).catch(function(){gloss=[];cb()})}
var SYN={wifi:/wi-?fi|rede|conect/,porta:/porta|n[aã]o (aparece|reconhece|detecta)|driver/,boot:/failed to connect|connecting|boot/,brown:/brownout|reinicia|reset|loop|travando|cai/,comp:/compil|erro de|biblioteca/,i2c:/i2c|display n[aã]o|sensor n[aã]o|0x3c|scanner/,adc:/anal[oó]gic|adc|leitura inst/,motor:/motor|servo n[aã]o|n[aã]o gira/,trava:/trava|horas/};
function answer(q,cb){
  var nq=norm(q),out='',m;
  var g=nq.match(/(?:gpio|pino|porta)\s*(\d{1,2})/);
  if(g&&+g[1]<=39){var i=pinInfo(g[1],/wi-?fi/.test(nq));out+='<div class="card"><b>GPIO '+i.g+'</b> <span class="chip" style="color:'+STC[i.st]+';border-color:'+STC[i.st]+'">'+STN[i.st]+'</span><p style="margin:.4em 0 0">'+esc(i.tx)+(i.fn?' <b>Função:</b> '+esc(i.fn)+'.':'')+'</p><button class="btn ghost" data-open="t:pins" style="margin-top:8px">Abrir mapa de pinos</button></div>'}
  var key=null;
  if(/n[aã]o aparece|nao reconhece|porta serial|nao detecta a placa/.test(nq))key='porta';
  else if(/failed to connect|connecting|nao grava|erro ao gravar/.test(nq))key='boot';
  else if(/brownout|reinicia|reiniciando|loop de boot|reseta/.test(nq))key='fonte';
  else if(/wi-?fi.*(nao|n conecta)|nao conecta.*wi-?fi|5 ?ghz/.test(nq))key=/5 ?ghz/.test(nq)?'wifi5':'wifisenha';
  else if(/(display|oled|sensor).*(nao|n )(acende|responde|funciona|le)|i2c|scanner/.test(nq))key='i2c';
  else if(/analogic|adc/.test(nq)&&/(instavel|ruid|nao funciona|oscila)/.test(nq))key='ruido';
  else if(/(motor|servo).*(nao|n )(gira|move|funciona)/.test(nq))key='motor';
  else if(/trava.*horas|congela|trava sozinho/.test(nq))key='trava';
  else if(/erro de compila|nao compila|erro.*biblioteca/.test(nq))key='compila';
  else if(/nada acontece|nao funciona|nao liga/.test(nq)&&!g)key='placa';
  if(key)out+=resCard(key);
  // pecas
  var own=[];M.voc.forEach(function(v){var kw=[v.k].concat(norm(v.l).replace(/[()\/–-]/g,' ').split(/\s+/).filter(function(w){return w.length>3&&['modulo','sensor','motor','motores','conversor','fita','leitor','mini','contador','transceptor'].indexOf(w)<0}));if(kw.some(function(w){return new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(nq)}))own.push(v.k)});
  if(own.length&&/tenho|montar|fazer|usar|com |projeto|ideia|posso/.test(nq)&&!key){
    var rs=M.projects.filter(function(p){return own.every(function(k){return p.tags.indexOf(k)>=0})}).slice(0,6);
    if(!rs.length)rs=M.projects.filter(function(p){return own.some(function(k){return p.tags.indexOf(k)>=0})}).slice(0,6);
    out+='<p>Com <b>'+own.map(function(k){return esc(VOC[k].l)}).join(' + ')+'</b>, estes projetos usam essas peças:</p>'+rs.map(function(p){return A.pcard(p.n,'')}).join('');
    out+='<button class="btn ghost" data-open="t:build" style="margin-top:6px">Marcar todas as minhas peças</button>';
  }
  var done=function(){
    if(!out){
      var terms=nq.replace(/[?!.,]/g,'').split(/\s+/).filter(function(w){return w.length>2&&['que','como','para','por','com','uma','dos','das','nao','meu','minha','qual','quais','esp32'].indexOf(w)<0});
      var sc=SR.p.map(function(s){var t=norm(P[s.n].t),x=0;terms.forEach(function(w){if(t.indexOf(w)>=0)x+=4;if(s.x.indexOf(w)>=0)x+=2;if(s.p.indexOf(w)>=0)x+=1});return [x,s.n]}).filter(function(a){return a[0]>0}).sort(function(a,b){return b[0]-a[0]}).slice(0,4);
      var cs=SR.c.map(function(c){var x=0;terms.forEach(function(w){if(c.x.indexOf(w)>=0)x++});return [x,c]}).filter(function(a){return a[0]>=Math.max(1,terms.length-1)}).sort(function(a,b){return b[0]-a[0]}).slice(0,3);
      if(sc.length)out+='<p>Achei no livro:</p>'+sc.map(function(a){return A.pcard(a[1],'')}).join('');
      if(cs.length)out+=cs.map(function(a){return '<div class="pc" data-c="'+a[1].id+'"><div class="ti">'+IC('book',22)+'</div><div class="tt">'+esc(a[1].t)+'</div></div>'}).join('');
      if(!out)out='Não achei isso no livro. Tente outras palavras (ex.: “relé”, “LoRa”, “não conecta no Wi-Fi”, “GPIO 12”) ou abra o <b>Diagnóstico</b>.';
    }
    cb(out)};
  if(!key&&!g){
    loadGloss(function(){var t=nq.replace(/^(o que e|o que significa|que e|significado de|define)\s+/,'').replace(/[?!.]/g,'').trim();
      var hit=null;if(t&&t.length<30)gloss.forEach(function(e){var k=norm(e.k);if(k===t||k.split(/[\s()\/]+/).indexOf(t)>=0)hit=hit||e});
      if(hit)out+='<div class="card"><b> '+esc(hit.k)+'</b><p style="margin:.4em 0 0">'+esc(hit.v)+'</p></div>';
      done()});
  }else done();
}
R.ask=function(){
  var h='<div id="chat"></div>';
  view.innerHTML='<div class="chatwrap"><div id="msgs"></div><div class="chips" id="sg"></div></div><form id="cf"><input id="ci" autocomplete="off" placeholder="Pergunte à Bancada…"><button class="btn" type="submit">Enviar</button></form>';
  var msgs=$('#msgs');
  function bot(html){var d=document.createElement('div');d.className='msg bot';d.innerHTML=html;msgs.appendChild(d);A.wire(d);bindOpen(d);d.querySelectorAll('[data-open="t:build"]').forEach(function(b){b.onclick=function(){go({t:'build'})}});view.scrollTop=view.scrollHeight}
  function me(t){var d=document.createElement('div');d.className='msg me';d.textContent=t;msgs.appendChild(d);view.scrollTop=view.scrollHeight}
  bot('Oi! Pergunte em português sobre qualquer projeto, pino ou erro: <b>problemas</b>, <b>pinos</b>, <b>o que montar</b> com as peças que você tem ou <b>termos técnicos</b>.');
  var sg=['O ESP32 não conecta no Wi-Fi','GPIO 12 posso usar?','Tenho OLED e BME280, o que monto?','O que é pull-up?','Servo não gira','Quero um projeto com câmera'];
  $('#sg').innerHTML=sg.map(function(s){return '<span class="chip btn2">'+esc(s)+'</span>'}).join('');
  function ask(q){if(!q.trim())return;me(q);answer(q,function(h){bot(h)})}
  view.querySelectorAll('#sg .chip').forEach(function(c){c.onclick=function(){ask(c.textContent)}});
  $('#cf').onsubmit=function(e){e.preventDefault();var v=$('#ci').value;$('#ci').value='';ask(v)};
};
/* ================= pinos ================= */
R.pins=function(){
  var wifi=true,sel=null,used=[];
  function draw(){
    var h='<div class="card"><b> Mapa de pinos do ESP32</b><p style="margin:.3em 0 0;color:var(--mut);font-size:.88em">Toque num GPIO para ver as regras. Marque os que você já usa para ver conflitos.</p></div>';
    h+='<div class="filters" style="margin-top:10px"><span class="chip btn2'+(wifi?' on':'')+'" id="wf"> Vou usar Wi-Fi</span><span class="chip btn2" id="cu">Limpar uso</span></div>';
    h+='<div class="pgrid">'+Array.apply(null,{length:40}).map(function(_,g){if([20,24,28,29,30,31,37,38].indexOf(g)>=0)return '';var i=pinInfo(g,wifi);var u=has(used,g);return '<button class="pin" data-g="'+g+'" style="border-color:'+STC[i.st]+';color:'+STC[i.st]+(sel===g?';background:var(--card2)':'')+'">'+g+(u?'<i>✓</i>':'')+'</button>'}).join('')+'</div>';
    h+='<div class="meta" style="margin:6px 0 12px">'+['ok','warn','in','bad'].map(function(k){return '<span class="chip" style="color:'+STC[k]+';border-color:'+STC[k]+'">'+STN[k]+'</span>'}).join('')+'</div>';
    if(sel!==null){var i=pinInfo(sel,wifi);h+='<div class="card" style="border-color:'+STC[i.st]+'"><b>GPIO '+sel+'</b> <span class="chip" style="color:'+STC[i.st]+';border-color:'+STC[i.st]+'">'+STN[i.st]+'</span><p style="margin:.4em 0">'+esc(i.tx)+'</p>'+(i.fn?'<p style="margin:0"><b>Função padrão:</b> '+esc(i.fn)+'</p>':'')+'<button class="btn ghost" id="us" style="margin-top:8px">'+(has(used,sel)?'Tirar dos usados':'Marcar como usado')+'</button></div>'}
    if(used.length){var bad=used.map(function(g){return pinInfo(g,wifi)}).filter(function(i){return i.st==='bad'||i.st==='warn'});h+='<h3>Seu plano ('+used.length+' pinos)</h3>'+(bad.length?bad.map(function(i){return '<div class="card" style="margin-bottom:6px;border-color:'+STC[i.st]+'">GPIO '+i.g+': '+esc(i.tx)+'</div>'}).join(''):'<div class="card" style="border-color:var(--ok)"> Nenhum problema nos pinos escolhidos.</div>')}
    var free=GP.filter(function(g){return !has(used,g)});
    function sug(f){return free.filter(function(g){var i=pinInfo(g,wifi);return f(i)}).join(', ')||'—'}
    h+='<h3>Sugestões livres</h3><div class="card" style="font-size:.88em"><p style="margin:0 0 6px"><b>Saída segura:</b> '+sug(function(i){return i.st==='ok'&&!i.adc2||i.st==='ok'&&!wifi})+'</p><p style="margin:0 0 6px"><b>Entrada segura:</b> '+sug(function(i){return i.st==='ok'||i.st==='in'})+'</p><p style="margin:0"><b>Analógica'+(wifi?' (com Wi-Fi)':'')+':</b> '+sug(function(i){return i.st==='in'||[32,33].indexOf(i.g)>=0||(!wifi&&i.adc2&&i.st!=='bad')})+'</p></div>';
    h+='<p style="color:var(--mut);font-size:.8em">Regras para o ESP32 clássico (DevKit). S2, S3, C3 e C6 têm pinos diferentes: consulte o diagrama da sua placa.</p>';
    view.innerHTML=h;
    view.querySelectorAll('.pin').forEach(function(b){b.onclick=function(){sel=+b.dataset.g;draw()}});
    $('#wf').onclick=function(){wifi=!wifi;draw()};$('#cu').onclick=function(){used=[];draw()};
    if($('#us'))$('#us').onclick=function(){var k=used.indexOf(sel);if(k>=0)used.splice(k,1);else used.push(sel);draw()};
  }
  draw();
};
A.pinInfo=pinInfo;
/* ================= calculadoras ================= */
var E12=[1,1.2,1.5,1.8,2.2,2.7,3.3,3.9,4.7,5.6,6.8,8.2];
function e12(v){var best=null;for(var d=0;d<=6;d++){E12.forEach(function(b){var x=b*Math.pow(10,d);if(x>=v&&(best===null||x<best))best=x})}return best}
function fm(r){return r>=1e6?(r/1e6).toFixed(r%1e6?1:0)+' MΩ':r>=1e3?(+(r/1e3).toFixed(2))+' kΩ':(+r.toFixed(1))+' Ω'}
function field(id,l,v,u){return '<label class="fld"><span>'+l+'</span><input id="'+id+'" type="number" inputmode="decimal" step="any" value="'+v+'"><em>'+(u||'')+'</em></label>'}
var DEV=[['ESP32 com Wi-Fi',240],['Display OLED',20],['Sensor (DHT/BME/LDR)',5],['Servo SG90 (pico)',500],['Servo MG996R (pico)',1200],['Módulo relé (cada)',80],['Fita WS2812B (por LED a pleno)',60],['Motor DC pequeno',700],['Buzzer',30],['Leitor RFID',30],['Módulo GPS',50],['Módulo LoRa (TX)',120],['Câmera OV2640',250]];
R.calc=function(r){
  var tab=r.tab||'led';
  var tabs=[['led','Resistor LED'],['div','Divisor'],['bat','Bateria'],['fonte','Fonte'],['adc','ADC / PWM / Servo']];
  var h='<div class="tabs" style="margin-top:-6px">'+tabs.map(function(t){return '<button data-tb="'+t[0]+'" class="'+(t[0]===tab?'on':'')+'">'+t[1]+'</button>'}).join('')+'</div><div id="cb" style="padding-top:12px"></div>';
  view.innerHTML=h;
  view.querySelectorAll('[data-tb]').forEach(function(b){b.onclick=function(){R.calc({t:'calc',tab:b.dataset.tb})}});
  var c=$('#cb');
  function live(fn){c.querySelectorAll('input').forEach(function(i){i.oninput=fn});fn()}
  if(tab==='led'){
    c.innerHTML='<div class="card">'+field('vs','Tensão do pino','3.3','V')+field('i','Corrente desejada','10','mA')+'<label class="fld"><span>Cor do LED</span><select id="cor"><option value="2.0">Vermelho (2,0 V)</option><option value="2.1">Amarelo (2,1 V)</option><option value="2.2">Verde (2,2 V)</option><option value="3.0">Azul (3,0 V)</option><option value="3.0">Branco (3,0 V)</option></select></label></div><div id="o"></div>';
    $('#cor').onchange=function(){$('#vs').dispatchEvent(new Event('input'))};
    live(function(){var vs=+$('#vs').value,vf=+$('#cor').value,i=+$('#i').value/1000,o='';if(vs<=vf){o='<div class="card" style="border-color:var(--bad)">A tensão ('+vs+' V) é menor que a do LED ('+vf+' V): ele não acende direito.</div>'}else{var r=(vs-vf)/i,c2=e12(r),ia=(vs-vf)/c2*1000;o='<div class="big">'+fm(r)+'<small>valor calculado</small></div><div class="card">Use <b>'+fm(c2)+'</b> (valor comercial E12). Corrente real: <b>'+ia.toFixed(1)+' mA</b>. Potência no resistor: '+((vs-vf)*ia).toFixed(1)+' mW.</div>';if(ia>12)o+='<div class="card" style="border-color:var(--warn);margin-top:8px"> Acima de ~12 mA por pino. Aumente o resistor.</div>';if(vs-vf<0.5)o+='<div class="card" style="border-color:var(--warn);margin-top:8px"> Pouca folga de tensão: o brilho vai variar. Prefira alimentar com 5 V.</div>'}$('#o').innerHTML=o})
  }else if(tab==='div'){
    c.innerHTML='<div class="card">'+field('vi','Tensão de entrada','5','V')+field('r1','R1 (de cima)','1000','Ω')+field('r2','R2 (para o GND)','2000','Ω')+'</div><div id="o"></div><div class="card" style="margin-top:10px"><b>Achar R2 para uma saída desejada</b>'+field('vt','Saída desejada','3.3','V')+'<div id="o2" style="margin-top:6px"></div></div>';
    live(function(){var vi=+$('#vi').value,r1=+$('#r1').value,r2=+$('#r2').value,vo=vi*r2/(r1+r2);var ok=vo<=3.3;$('#o').innerHTML='<div class="big" style="color:'+(ok?'var(--ok)':'var(--bad)')+'">'+vo.toFixed(2)+' V<small>tensão na saída</small></div><div class="card" style="border-color:'+(ok?'var(--ok)':'var(--bad)')+'">'+(ok?' Seguro para um pino do ESP32 (máx. 3,3 V).':' Passa de 3,3 V: pode queimar o pino.')+'</div>';var vt=+$('#vt').value;$('#o2').innerHTML=vt>0&&vt<vi?'Com R1 = '+fm(r1)+', use R2 ≈ <b>'+fm(r1*vt/(vi-vt))+'</b> (comercial: '+fm(e12(r1*vt/(vi-vt)))+').':'A saída deve ser menor que a entrada.'})
  }else if(tab==='bat'){
    c.innerHTML='<div class="card">'+field('cap','Capacidade da bateria','2000','mAh')+field('act','Consumo ativo','120','mA')+field('duty','Tempo ativo','2','% do tempo')+field('sl','Consumo em deep sleep','10','µA')+'</div><div id="o"></div>';
    live(function(){var cap=+$('#cap').value,a=+$('#act').value,d=+$('#duty').value/100,sl=+$('#sl').value/1000;var avg=a*d+sl*(1-d),h2=cap*0.8/avg;$('#o').innerHTML='<div class="big">'+(h2>=48?(h2/24).toFixed(1)+' dias':h2.toFixed(1)+' h')+'<small>autonomia estimada</small></div><div class="card">Consumo médio: <b>'+avg.toFixed(2)+' mA</b>. Considera 80% da bateria utilizável. Wi-Fi ligado o tempo todo gasta ~100–240 mA; use deep sleep para durar semanas.</div>'})
  }else if(tab==='fonte'){
    c.innerHTML='<div class="card"><b>O que vai ligado?</b><p style="margin:.2em 0 8px;color:var(--mut);font-size:.85em">Informe a quantidade de cada item.</p>'+DEV.map(function(d,i){return '<label class="fld"><span>'+d[0]+'<small> ~'+d[1]+' mA</small></span><input data-i="'+i+'" type="number" min="0" value="'+(i===0?1:0)+'" inputmode="numeric"></label>'}).join('')+'</div><div id="o"></div>';
    live(function(){var t=0;c.querySelectorAll('input').forEach(function(i){t+=DEV[+i.dataset.i][1]*(+i.value||0)});var rec=t*1.3;var A5=rec<=1000?1:rec<=2000?2:rec<=3000?3:Math.ceil(rec/1000);$('#o').innerHTML='<div class="big">'+A5+' A<small>fonte 5 V recomendada</small></div><div class="card">Soma dos picos: <b>'+t+' mA</b>; com 30% de folga: <b>'+Math.round(rec)+' mA</b>. Servos, motores e fita de LED devem ter fonte própria, com GND comum com o ESP32.</div>'})
  }else{
    c.innerHTML='<div class="card"><b>Leitura do ADC → tensão</b>'+field('ar','Valor lido (0–4095)','2048','')+'<div id="o1"></div></div><div class="card" style="margin-top:10px"><b>PWM: duty → %</b>'+field('pb','Resolução','8','bits')+field('pd','Valor do duty','128','')+'<div id="o2"></div></div><div class="card" style="margin-top:10px"><b>Servo: ângulo → pulso</b>'+field('sa','Ângulo (0–180)','90','°')+'<div id="o3"></div></div>';
    live(function(){var v=+$('#ar').value;$('#o1').innerHTML='≈ <b>'+(v/4095*3.3).toFixed(2)+' V</b> (ADC do ESP32 não é linear nas pontas)';var b=+$('#pb').value,d=+$('#pd').value,mx=Math.pow(2,b)-1;$('#o2').innerHTML='<b>'+Math.min(100,d/mx*100).toFixed(1)+'%</b> do máximo ('+mx+')';var a=+$('#sa').value;$('#o3').innerHTML='≈ <b>'+Math.round(500+a/180*1900)+' µs</b> (SG90: 500–2400 µs, 50 Hz)'})
  }
};
/* ================= lista de compras ================= */
R.shop=function(){
  var sel=S.fav.length?S.fav.slice():[];
  var h='<div class="card"><b> Lista de compras</b><p style="margin:.3em 0 0;color:var(--mut);font-size:.88em">Escolha projetos. O app junta todos os materiais, sem repetir o que serve para vários.</p></div><div class="filters" style="margin-top:10px"><span class="chip btn2" id="sf">★ Favoritos</span><span class="chip btn2" id="sl">Nível 1</span><span class="chip btn2" id="sc">Limpar</span></div><div id="pl" style="max-height:240px;overflow:auto;margin-bottom:10px"></div><div id="out"></div>';
  view.innerHTML=h;
  function lst(){$('#pl').innerHTML=M.projects.map(function(p){return '<label class="mat"><input type="checkbox" data-n="'+p.n+'"'+(has(sel,p.n)?' checked':'')+'><label><b>'+p.n+'.</b> '+esc(p.t)+'</label></label>'}).join('');$('#pl').querySelectorAll('input').forEach(function(c){c.onchange=function(){var n=+c.dataset.n,k=sel.indexOf(n);if(k>=0)sel.splice(k,1);else sel.push(n);gen()}})}
  function gen(){
    if(!sel.length){$('#out').innerHTML='<div class="empty">Selecione projetos acima.</div>';return}
    $('#out').innerHTML='<div class="empty">Montando…</div>';
    Promise.all(sel.map(function(n){return A.fetchJSON('p/'+(n<10?'0'+n:''+n)+'.json')})).then(function(ds){
      var map={};ds.forEach(function(d){d.mat.forEach(function(m){var k=norm(m.i).replace(/\*/g,'').replace(/\s+/g,' ').trim();if(/^esp32 devkit/.test(k))k='esp32 devkit';var e=map[k]||(map[k]={n:m.i,p:[]});e.p.push(d.n)})});
      var arr=Object.keys(map).map(function(k){return map[k]}).sort(function(a,b){return b.p.length-a.p.length});
      var txt='Lista de compras - Bancada ESP32\n'+arr.map(function(e){return '- '+e.n.replace(/\*\*/g,'')+' (proj. '+e.p.join(', ')+')'}).join('\n');
      $('#out').innerHTML='<div class="meta"><span class="chip ac">'+arr.length+' itens</span><span class="chip">'+sel.length+' projetos</span></div>'+arr.map(function(e){return '<div class="mat"><div style="flex:1"><b>'+esc(e.n.replace(/\*\*/g,''))+'</b><br><small>projetos: '+e.p.join(', ')+'</small></div>'+(e.p.length>1?'<span class="chip warn">×'+e.p.length+'</span>':'')+'</div>'}).join('')+'<button class="btn" id="cpy" style="margin-top:12px;width:100%;justify-content:center">Copiar lista</button>';
      $('#cpy').onclick=function(){var t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove();if(navigator.share){navigator.share({text:txt}).catch(function(){})}A.toast('Lista copiada')};
    })}
  lst();gen();
  $('#sf').onclick=function(){sel=S.fav.slice();lst();gen()};$('#sl').onclick=function(){sel=M.projects.filter(function(p){return p.ng===1}).map(function(p){return p.n});lst();gen()};$('#sc').onclick=function(){sel=[];lst();gen()};
};
/* ================= ferramentas ================= */
R.tools=function(){
  var items=[['','Mapa de pinos','Segurança de cada GPIO, Wi-Fi e ADC','pins'],['','Diagnóstico','Responda e descubra a causa','diag'],['','O que posso montar?','Marque suas peças','build'],['','Lista de compras','Junte materiais de vários projetos','shop'],['','Resistor de LED','Valor exato em segundos','calc:led'],['','Divisor de tensão','5 V → 3,3 V sem queimar','calc:div'],['','Bateria','Quanto tempo dura','calc:bat'],['','Fonte necessária','Some o consumo','calc:fonte'],['','Glossário','Termos sem enrolação','c:c20'],['','Ler o livro','Capítulos e apêndices','read']];
  view.innerHTML='<div class="grid2">'+items.map(function(i,k){return '<button class="act" data-k="'+k+'"><i>'+i[0]+'</i><b>'+i[1]+'</b><span>'+i[2]+'</span></button>'}).join('')+'</div>';
  view.querySelectorAll('.act').forEach(function(b){b.onclick=function(){var t=items[+b.dataset.k][3];if(t.indexOf('calc:')===0)go({t:'calc',tab:t.slice(5)});else if(t.indexOf('c:')===0)go({t:'c',id:t.slice(2)});else go({t:t})}});
};
/* ================= início ================= */
R.home=function(){
  var nx=A.nextProject(),done=S.done.length,tot=M.projects.length;
  var h='<div class="hero"><small>'+(done?'Seu próximo desafio':'Comece por aqui')+'</small><h2>'+(nx?esc(nx.t):'Você terminou tudo!')+'</h2><p>'+(nx?esc(nx.sub).slice(0,120)+'…':'Hora de criar o seu.')+'</p>'+(nx?'<div style="display:flex;gap:8px"><button class="btn" data-bench="'+nx.n+'">▶ Começar agora</button><button class="btn ghost" data-go="'+nx.n+'">Ver detalhes</button></div>':'')+'</div>';
  h+='<div class="bar" style="margin-top:12px"><i style="width:'+Math.round(done/tot*100)+'%"></i></div><div style="font-size:.78em;color:var(--mut);margin-bottom:6px">'+done+' de '+tot+' projetos concluídos</div>';
  h+='<div class="grid2">'+[['','Olho + Mentor','Foto da bancada, dúvidas','ask'],['','Deu problema?','Diagnóstico guiado','diag'],['','O que posso montar?','Com as peças que tenho','build'],['','Mapa de pinos','Qual GPIO usar','pins'],['','Calculadoras','Resistor, divisor, bateria','tools'],['','Todos os projetos','Busca e filtros','proj']].map(function(i){return '<button class="act" data-x="'+i[3]+'"><i>'+i[0]+'</i><b>'+i[1]+'</b><span>'+i[2]+'</span></button>'}).join('')+'</div>';
  if(S.last&&P[S.last]&&(!nx||S.last!==nx.n))h+='<div class="sec"><b>Continuar</b></div>'+A.pcard(S.last);
  h+='<div class="sec"><b>Trilhas de aprendizado</b></div>';
  [1,2,3,4,5,6,7].forEach(function(l){var ps=M.projects.filter(function(p){return p.ng===l});if(!ps.length)return;var dn=ps.filter(function(p){return has(S.done,p.n)}).length;h+='<div class="card" style="margin-bottom:8px;cursor:pointer" data-lv="'+l+'"><b>'+(l===7?'Negócios':'Nível '+l)+' · '+A.LV[l]+'</b><div class="meta"><span class="chip">'+ps.length+' projetos</span><span class="chip ok">'+dn+' feitos</span></div><div class="bar"><i style="width:'+Math.round(dn/ps.length*100)+'%"></i></div></div>'});
  view.innerHTML=h;A.wire(view);
  view.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){go({t:'p',n:+b.dataset.go})}});
  view.querySelectorAll('[data-bench]').forEach(function(b){b.onclick=function(){go({t:'bench',n:+b.dataset.bench})}});
  view.querySelectorAll('[data-x]').forEach(function(b){b.onclick=function(){var t=b.dataset.x;if(t==='ask'||t==='tools'||t==='proj'){var nb=document.querySelector('#nav [data-t='+t+']');nb.click()}else go({t:t})}});
  view.querySelectorAll('[data-lv]').forEach(function(b){b.onclick=function(){go({t:'proj',lv:+b.dataset.lv})}});
};
/* ================= modo bancada ================= */
R.bench=function(r){
  var n=r.n;view.innerHTML='<div class="empty">Carregando…</div>';
  A.fetchJSON('p/'+(n<10?'0'+n:''+n)+'.json').then(function(d){
    var by={};d.secs.forEach(function(s){(by[s.k]=by[s.k]||[]).push(s)});
    var tmp=document.createElement('div');tmp.innerHTML=(by.mont||[]).map(function(s){return s.h}).join('');
    var steps=[].map.call(tmp.querySelectorAll('ol>li'),function(li){return li.innerHTML});
    if(!steps.length)steps=[].map.call(tmp.querySelectorAll('p,li'),function(e){return e.innerHTML});
    var pages=[{k:'mat'}];steps.forEach(function(s,i){pages.push({k:'st',i:i,h:s})});
    if(d.svg&&!steps.length)pages.splice(1,0,{k:'lig'});
    pages.push({k:'cod'});if(by.test)pages.push({k:'test'});pages.push({k:'fim'});
    var i=r.i||0;
    function draw(){
      var pg=pages[i],tot=pages.length,pc=Math.round(i/(tot-1)*100);
      var h='<div class="bar"><i style="width:'+pc+'%"></i></div><div style="display:flex;justify-content:space-between;font-size:.78em;color:var(--mut)"><span>'+d.n+' · '+esc(d.t)+'</span><span>'+(i+1)+'/'+tot+'</span></div><div class="bench">';
      if(pg.k==='mat'){var ms=S.mat[n]||(S.mat[n]=[]);h+='<h2>1. Separe os materiais</h2>'+(d.svg?'<figure class="fig" style="margin:0 0 10px">'+d.svg+'</figure>':'')+d.mat.map(function(m,k){return '<div class="mat'+(has(ms,k)?' have':'')+'"><input type="checkbox" data-m="'+k+'"'+(has(ms,k)?' checked':'')+'><label><b>'+esc(m.i)+'</b>'+(m.q?'<br><small>Qtd: '+esc(m.q)+'</small>':'')+'</label></div>'}).join('')}
      else if(pg.k==='lig'){h+='<h2>Ligação</h2><figure class="fig">'+d.svg+'</figure>'}
      else if(pg.k==='st'){var st=S.step[n]||(S.step[n]=[]);h+='<div class="stepno">Passo '+(pg.i+1)+' de '+steps.length+'</div><div class="stepbox doc">'+pg.h+'</div><label class="chk"><input type="checkbox" id="sd"'+(has(st,pg.i)?' checked':'')+'> Feito</label>'}
      else if(pg.k==='cod'){h+='<h2>Código</h2><div class="doc" id="cd">'+(by.cod||[]).map(function(s){return s.h}).join('')+'</div>'}
      else if(pg.k==='test'){h+='<h2>Hora de testar</h2><div class="doc">'+by.test.map(function(s){return s.h}).join('')+'</div>'+(by.prob?'<h3>Se der problema</h3><div class="doc">'+by.prob.map(function(s){return s.h}).join('')+'</div>':'')}
      else{h+='<div class="empty" style="font-size:1.1em"><div style="font-size:3em"></div><b>Chegou ao fim!</b><br>Funcionou? Marque como concluído.</div><button class="btn" id="fin" style="width:100%;justify-content:center">'+(has(S.done,n)?'✓ Concluído':'Marcar como feito ✓')+'</button><button class="btn ghost" id="pj" style="width:100%;justify-content:center;margin-top:8px">Ver ideias para evoluir</button><button class="btn ghost" id="dg" style="width:100%;justify-content:center;margin-top:8px"> Algo não deu certo</button>'}
      h+='</div><div class="benchnav"><button class="btn ghost" id="bpv"'+(i?'':' disabled')+'>‹ Voltar</button><button class="btn" id="nx"'+(i===tot-1?' hidden':'')+'>'+(i===tot-2?'Finalizar':'Próximo ›')+'</button></div>';
      view.innerHTML=h;A.enhance(view);view.scrollTop=0;
      view.querySelectorAll('[data-m]').forEach(function(c){c.onchange=function(){var ms=S.mat[n],k=+c.dataset.m,x=ms.indexOf(k);if(x>=0)ms.splice(x,1);else ms.push(k);A.save();c.closest('.mat').classList.toggle('have',c.checked)}});
      if($('#sd'))$('#sd').onchange=function(){var st=S.step[n],x=st.indexOf(pg.i);if(x>=0)st.splice(x,1);else st.push(pg.i);A.save()};
      if($('#bpv'))$('#bpv').onclick=function(){if(i>0){i--;draw()}};
      if($('#nx'))$('#nx').onclick=function(){if(pg.k==='st'){var st=S.step[n]||(S.step[n]=[]);if(st.indexOf(pg.i)<0){st.push(pg.i);A.save()}}if(i<tot-1){i++;draw()}};
      if($('#fin'))$('#fin').onclick=function(){if(!has(S.done,n))A.toggle(S.done,n);A.toast('Parabéns! Projeto '+n+' concluído ');this.textContent='✓ Concluído'};
      if($('#pj'))$('#pj').onclick=function(){go({t:'p',n:n})};
      if($('#dg'))$('#dg').onclick=function(){go({t:'diag'})};
      if(pg.k==='cod'&&A.afterTab)A.afterTab('cod',$('#cd'),d);
    }
    draw();
  });
};
/* ================= ajuste de pinos no código ================= */
A.afterTab=function(t,tc,d){
  if(t!=='cod')return;
  var pre=tc.querySelector('pre');if(!pre)return;
  var code=pre.querySelector('code')||pre;var orig=code.textContent;
  var re=/^(\s*(?:const\s+)?(?:u?int(?:8|16|32)?_t|int|byte|gpio_num_t)\s+)(\w+)(\s*=\s*)(\d{1,2})(\s*;)/gm,re2=/^(\s*#define\s+)(\w+)(\s+)(\d{1,2})(\b)/gm;
  var found=[],seen={};
  [re,re2].forEach(function(rx){var m;while((m=rx.exec(orig))){var nm=m[2];if(/pin|led|btn|bot|rele|relay|buzz|servo|sda|scl|trig|echo|dht|sensor|rx|tx|^cs|rst|^dc|mosi|miso|sck|irq|pwm|motor|^in\d|^en|step|mic|ws|sd_|i2s|bclk|lrc|din|dout/i.test(nm)&&+m[4]<=39&&!seen[nm]){seen[nm]=1;found.push({n:nm,v:+m[4]})}}});
  if(!found.length)return;
  var box=document.createElement('details');box.className='card';box.style.margin='0 0 10px';
  box.innerHTML='<summary style="font-weight:700;cursor:pointer"> Ajustar pinos do código ('+found.length+')</summary><p style="color:var(--mut);font-size:.85em;margin:.4em 0">Mude o GPIO e o código abaixo é reescrito. O app avisa se o pino for problemático.</p><div id="pf"></div><button class="btn ghost" id="pr" style="margin-top:8px">Restaurar original</button>';
  tc.insertBefore(box,tc.firstChild);
  var vals={};found.forEach(function(f){vals[f.n]=f.v});
  function apply(){
    var txt=orig;found.forEach(function(f){var e=f.n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');txt=txt.replace(new RegExp('^(\\s*(?:const\\s+)?(?:u?int(?:8|16|32)?_t|int|byte|gpio_num_t)\\s+'+e+'\\s*=\\s*)\\d{1,2}(\\s*;)','m'),'$1'+vals[f.n]+'$2').replace(new RegExp('^(\\s*#define\\s+'+e+'\\s+)\\d{1,2}\\b','m'),'$1'+vals[f.n])});
    code.textContent=txt;
    $('#pf',box).querySelectorAll('.pw').forEach(function(w){var g=vals[w.dataset.n],i=pinInfo(g,true);w.innerHTML=g!==found.filter(function(f){return f.n===w.dataset.n})[0].v?'<span style="color:'+STC[i.st]+'">'+STN[i.st]+'</span>':''});
  }
  $('#pf',box).innerHTML=found.map(function(f){return '<div class="set" style="padding:6px 0"><span style="font-family:monospace;font-size:.85em">'+esc(f.n)+'</span><span class="pw" data-n="'+f.n+'" style="font-size:.75em"></span><input type="number" min="0" max="39" data-n="'+f.n+'" value="'+f.v+'" style="width:64px;background:var(--card2);color:var(--tx);border:1px solid var(--line);border-radius:10px;padding:6px;font:inherit"></div>'}).join('');
  $('#pf',box).querySelectorAll('input').forEach(function(i){i.oninput=function(){var v=Math.max(0,Math.min(39,+i.value||0));vals[i.dataset.n]=v;apply()}});
  $('#pr',box).onclick=function(){found.forEach(function(f){vals[f.n]=f.v;box.querySelector('input[data-n='+f.n+']').value=f.v});apply()};
};

/* ================= MENTOR IA + OLHO (foto) ================= */
var KEY='dossie.key';
function getKey(){try{return localStorage.getItem(KEY)||''}catch(e){return ''}}
function setKey(k){try{localStorage.setItem(KEY,k)}catch(e){}}
function knowledge(){
  var pins=GP.concat([6,7,8,9,10,11]).sort(function(a,b){return a-b}).map(function(g){var i=pinInfo(g,true);return 'GPIO '+g+' ['+STN[i.st]+']: '+i.tx+(i.fn?' ('+i.fn+')':'')}).join('\n');
  var diag=Object.keys(RES).map(function(k){var r=RES[k];return '- '+r.t+' | causas: '+r.c.join('; ')+' | fazer: '+r.f.join('; ')}).join('\n');
  var proj=M.projects.map(function(p){return p.n+'. '+p.t+' | '+A.LV[p.ng]+' | '+p.tempo+' | peças: '+p.tags.join(',')+' | '+p.ensina}).join('\n');
  var st='Projetos concluídos pelo aluno: '+(S.done.join(', ')||'nenhum')+'. Favoritos: '+(S.fav.join(', ')||'nenhum')+'. Peças que ele tem: '+(S.own.map(function(k){return VOC[k].l}).join(', ')||'não informou')+'.';
  return 'Você é o MENTOR do app "Bancada ESP32", um professor de eletrônica paciente, animado e prático, que fala português do Brasil, em tom informal e claro. Você ensina com '+(window.CHIPX?CHIPX.CH[CHIPX.cur()].nome+' (placa '+CHIPX.CH[CHIPX.cur()].placa+'; o aluno usa ESPECIFICAMENTE este chip: respeite os pinos e os limites dele)':'ESP32')+' usando o livro "Bancada ESP32" (79 projetos, do primeiro LED à fronteira da tecnologia).\n\nCOMO AGIR:\n- Seja um guia ao vivo: explique o porquê, dê um passo de cada vez, termine com a próxima ação concreta ou uma pergunta curta.\n- Quando receber FOTO (placa, protoboard, fiação, componente, erro na tela): descreva primeiro o que está vendo, aponte o que está certo, depois os problemas prováveis (pino, polaridade, GND comum, alimentação, solda, componente invertido), em ordem de probabilidade. Se a foto estiver ruim ou a identificação for incerta, diga isso e peça outra foto ou um detalhe. Nunca invente o que não enxerga.\n- Use as regras de pinos e o guia de diagnóstico abaixo. Indique projetos do livro pelo número no formato "Projeto N".\n- Segurança: nunca incentive mexer em rede elétrica (127/220 V) sem caixa fechada, disjuntor e cuidado; alerte para 5 V em pino de 3,3 V, LiPo e corrente.\n- Respostas curtas e escaneáveis (até ~180 palavras), com **negrito** nos pontos-chave. Não despeje tudo de uma vez.\n- Se não souber, diga que não sabe e sugira como testar.\n\nESTADO DO ALUNO: '+st+'\n\nREGRAS DE PINOS (ESP32 clássico):\n'+pins+'\n\nGUIA DE DIAGNÓSTICO:\n'+diag+'\n\nPROJETOS DO LIVRO:\n'+proj;
}
function mdHTML(t){
  var h=esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>');
  var lines=h.split('\n'),o='',ul=false,ol=false;
  lines.forEach(function(l){
    var m1=l.match(/^\s*[-•*]\s+(.*)/),m2=l.match(/^\s*\d+[.)]\s+(.*)/);
    if(m1){if(!ul){o+='<ul>';ul=true}o+='<li>'+m1[1]+'</li>';return}
    if(m2){if(!ol){o+='<ol>';ol=true}o+='<li>'+m2[1]+'</li>';return}
    if(ul){o+='</ul>';ul=false}if(ol){o+='</ol>';ol=false}
    o+=l.trim()?'<p>'+l+'</p>':'';
  });
  if(ul)o+='</ul>';if(ol)o+='</ol>';
  return o.replace(/Projeto (\d{1,2})\b/g,function(m,n){return +n>=1&&+n<=79?'<a href="#" class="plink" data-p="'+(+n)+'">'+m+'</a>':m});
}
function shrink(file,cb){
  var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var mx=1280,sc=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);var url=c.toDataURL('image/jpeg',.82);cb(url)};im.onerror=function(){cb(null)};im.src=fr.result};fr.onerror=function(){cb(null)};fr.readAsDataURL(file);
}
var HIST=[],SHOWN=[];
function callMentor(cb){
  var key=getKey();
  // mantem imagem só nas 2 últimas mensagens que a tem
  var msgs=HIST.map(function(m){return m}),imgIdx=[];msgs.forEach(function(m,i){if(Array.isArray(m.content)&&m.content[0].type==='image')imgIdx.push(i)});
  var send=msgs.map(function(m,i){if(Array.isArray(m.content)&&imgIdx.length>2&&imgIdx.indexOf(i)<imgIdx.length-2)return {role:m.role,content:m.content.slice(1)};return m});
  fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-sonnet-5-5',max_tokens:1400,system:knowledge(),messages:send})})
   .then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j,s:r.status}})})
   .then(function(x){if(!x.ok){var e=(x.j&&x.j.error&&x.j.error.message)||('erro '+x.s);return cb(null,x.s===401?'Chave inválida. Confira em Meu > Mentor IA.':e)}var t=(x.j.content||[]).filter(function(c){return c.type==='text'}).map(function(c){return c.text}).join('\n');cb(t)})
   .catch(function(){cb(null,'Sem internet. O mentor e o olho precisam de conexão; o resto do app funciona offline.')});
}
R.ask=function(){
  var hasKey=!!getKey(),pend=null;
  view.innerHTML='<div class="chatwrap"><div id="msgs"></div><div class="chips" id="sg"></div></div><div id="pv" hidden></div><form id="cf"><button type="button" class="cam" id="cam" aria-label="Foto">'+IC('camera',22)+'</button><input id="ci" autocomplete="off" placeholder="'+(hasKey?'Pergunte ou envie uma foto…':'Pergunte à Bancada…')+'"><button class="btn" type="submit">Enviar</button></form><input type="file" id="fc" accept="image/*" capture="environment" hidden><input type="file" id="fg" accept="image/*" hidden>';
  var msgs=$('#msgs');
  function add(cls,html){var d=document.createElement('div');d.className='msg '+cls;d.innerHTML=html;msgs.appendChild(d);A.wire(d);bindOpen(d);d.querySelectorAll('[data-open="t:build"]').forEach(function(b){b.onclick=function(){go({t:'build'})}});d.querySelectorAll('.plink').forEach(function(a){a.onclick=function(e){e.preventDefault();go({t:'p',n:+a.dataset.p})}});view.scrollTop=view.scrollHeight;return d}
  SHOWN.forEach(function(m){add(m[0],m[1])});
  if(!SHOWN.length){var g='Oi! Sou o seu <b>mentor de '+(window.CHIPX?CHIPX.CH[CHIPX.cur()].nome:'ESP32')+'</b>. Pergunte qualquer coisa, peça ajuda com um erro ou me mostre a sua bancada: toque em  e tire uma <b>foto da placa, da fiação ou do componente</b>.'+(hasKey?'':'<p style="color:var(--mut);font-size:.85em;margin:.6em 0 0">Sem a chave do mentor, respondo só com a base do livro (offline). Aqui a câmera já identifica o seu chip, sem internet. Para conversa de professor e fotos da bancada, ative em <b>Meu → Mentor IA</b>.</p><button class="btn ghost" data-open="t:me">Ativar o mentor</button>');add('bot',g);var d=msgs.lastChild;var b=d.querySelector('[data-open="t:me"]');if(b)b.onclick=function(){$('#nav [data-t=me]').click()};SHOWN.push(['bot',g])}
  var sg=hasKey?['Me ajude a escolher meu próximo projeto','Explique GND comum como se eu tivesse 12 anos','Meu ESP32 reinicia sozinho','Posso usar o GPIO 12?']:['O ESP32 não conecta no Wi-Fi','GPIO 12 posso usar?','Tenho OLED e BME280, o que monto?','O que é pull-up?','Servo não gira'];
  $('#sg').innerHTML=sg.map(function(s){return '<span class="chip btn2">'+esc(s)+'</span>'}).join('');
  function log(cls,html){SHOWN.push([cls,html]);return add(cls,html)}
  function showPrev(){var p=$('#pv');if(pend){p.hidden=false;p.innerHTML='<img src="'+pend+'"><button type="button" id="px">✕</button>'}else{p.hidden=true;p.innerHTML=''}if($('#px'))$('#px').onclick=function(){pend=null;showPrev()}}
  function send(q){
    q=(q||'').trim();if(!q&&!pend)return;
    var img=pend;pend=null;showPrev();
    log('me',(img?'<img class="shot" src="'+img+'"><br>':'')+esc(q||'Analise esta foto.'));
    if(getKey()){
      var content=img?[{type:'image',source:{type:'base64',media_type:'image/jpeg',data:img.split(',')[1]}},{type:'text',text:q||'Analise esta foto da minha bancada de ESP32 e me diga o que você vê e o que devo checar.'}]:q;
      HIST.push({role:'user',content:content});
      var w=add('bot','<span class="dots">Pensando<i>.</i><i>.</i><i>.</i></span>');
      callMentor(function(t,err){w.remove();if(err){HIST.pop();log('bot','<b>Não consegui falar com o mentor.</b><br>'+esc(err))}else{HIST.push({role:'assistant',content:t});log('bot',mdHTML(t))}});
    }else if(img){log('bot','Para <b>analisar fotos</b> eu preciso do mentor ativado (Meu → Mentor IA). Enquanto isso, descreva o que vê que eu busco no livro.')}
    else answer(q,function(h){log('bot',h)});
  }
  view.querySelectorAll('#sg .chip').forEach(function(c){c.onclick=function(){send(c.textContent)}});
  $('#cf').onsubmit=function(e){e.preventDefault();var v=$('#ci').value;$('#ci').value='';send(v)};
  $('#cam').onclick=function(){var s=document.createElement('div');s.id='sheet';s.innerHTML='<div><h3 style="margin-top:0">O que o olho vai ver?</h3><button class="btn" id="o1" style="width:100%;justify-content:center;margin-bottom:8px"> Tirar foto agora</button><button class="btn ghost" id="o2" style="width:100%;justify-content:center"> Escolher da galeria</button><p style="color:var(--mut);font-size:.8em;margin:10px 0 0">Dica: boa luz, foto de perto e sem tremer. Mostre a placa e a fiação inteiras.</p></div>';document.body.appendChild(s);s.onclick=function(e){if(e.target===s)s.remove()};$('#o1').onclick=function(){s.remove();$('#fc').click()};$('#o2').onclick=function(){s.remove();$('#fg').click()}};
  ['fc','fg'].forEach(function(id){$('#'+id).onchange=function(){var f=this.files&&this.files[0];this.value='';if(!f)return;shrink(f,function(u){if(u){pend=u;showPrev();$('#ci').focus()}else A.toast('Não consegui ler a foto')})}});
};
(function(){var orig=R.me;R.me=function(r){orig(r);
  var k=getKey();
  var d=document.createElement('div');
  d.innerHTML='<div class="sec"><b> Mentor IA e Olho</b></div><div class="card"><p style="margin:0 0 8px;font-size:.88em;color:var(--mut)">Ative para conversar com um professor e <b>enviar fotos</b> da sua bancada. Precisa de internet e de uma chave de API da Anthropic (console.anthropic.com). A chave fica só neste aparelho; as fotos só saem quando você envia.</p><input id="ky" type="password" placeholder="sk-ant-…" value="'+esc(k)+'" style="width:100%;background:var(--card2);color:var(--tx);border:1px solid var(--line);border-radius:12px;padding:11px;font:inherit"><div style="display:flex;gap:8px;margin-top:8px"><button class="btn" id="ks">Salvar</button><button class="btn ghost" id="kc">Limpar conversa</button></div><div id="kst" style="margin-top:6px;font-size:.82em;color:'+(k?'var(--ok)':'var(--mut)')+'">'+(k?'✓ Mentor ativado':'Mentor desativado')+'</div></div>';
  var ref=view.querySelector('.sec:nth-of-type(3)')||view.firstChild;view.insertBefore(d,view.querySelector('.stat').nextSibling);
  $('#ks').onclick=function(){setKey($('#ky').value.trim());A.toast('Salvo');$('#kst').textContent=getKey()?'✓ Mentor ativado':'Mentor desativado'};
  $('#kc').onclick=function(){HIST=[];SHOWN=[];A.toast('Conversa limpa')};
}})();

/* ================= UI SIMPLIFICADA: Trilha · Ajuda · Mais ================= */
function stOf(n){return has(S.done,n)?'done':'todo'}
function curN(){var p=A.nextProject();return p?p.n:null}
R.home=function(){
  var cur=curN(),done=S.done.length,tot=M.projects.length,p=cur&&P[cur];
  var h='';
  if(p){h+='<div class="hero"><small>'+(done?'Seu próximo passo':'Comece por aqui')+'</small><h2>'+p.n+'. '+esc(p.t)+'</h2><p>'+esc(p.sub).slice(0,110)+'…</p><div class="meta" style="margin:0 0 12px"><span class="chip"> '+esc(p.tempo)+'</span><span class="chip">'+esc(p.custo.split(' ')[0])+'</span></div><button class="btn big1" data-bench="'+p.n+'">▶ Continuar</button></div>'}
  h+='<div class="pg"><b>'+done+'</b> de '+tot+' projetos feitos</div><div class="bar"><i style="width:'+Math.round(done/tot*100)+'%"></i></div>';
  h+='<h2 style="margin-top:20px">Sua trilha</h2>';
  var lv=[1,2,3,4,5,6,7];
  lv.forEach(function(l){var ps=M.projects.filter(function(x){return x.ng===l});if(!ps.length)return;
    var dn=ps.filter(function(x){return has(S.done,x.n)}).length;var open=p&&p.ng===l;
    h+='<details class="lvl"'+(open?' open':'')+'><summary><span>'+(l===7?'Negócios':'Nível '+l)+' · '+A.LV[l]+'</span><em>'+dn+'/'+ps.length+'</em></summary>'+ps.map(function(x){var d=has(S.done,x.n),c=x.n===cur;return '<div class="rw'+(d?' d':'')+(c?' c':'')+'" data-p="'+x.n+'"><i>'+(d?'✓':c?'▶':x.n)+'</i><span>'+esc(x.t)+'</span></div>'}).join('')+'</details>'});
  view.innerHTML=h;
  view.querySelectorAll('[data-bench]').forEach(function(b){b.onclick=function(){go({t:'bench',n:+b.dataset.bench})}});
  view.querySelectorAll('.rw').forEach(function(r){r.onclick=function(){go({t:'p',n:+r.dataset.p})}});
};
R.help=function(){
  var h='<h2 style="margin-top:4px">Como posso ajudar?</h2><button class="big2" data-x="diag"><i></i><b>Algo deu errado?</b><span>Responda 2 ou 3 perguntas e eu digo a causa</span></button><button class="big2" data-x="cam"><i></i><b>Mostrar para o mentor</b><span>Tire foto da placa ou da fiação e receba ajuda</span></button><button class="big2" data-x="ask"><i></i><b>Tirar uma dúvida</b><span>Pergunte em português</span></button>';
  view.innerHTML=h;
  view.querySelectorAll('[data-x]').forEach(function(b){b.onclick=function(){var x=b.dataset.x;if(x==='cam')go({t:'ask',cam:1});else go({t:x})}});
};
R.more=function(){
  var rows=[['','Todos os projetos','Busca e filtros','proj'],['','O que posso montar?','Marque suas peças','build'],['','Mapa de pinos','Qual GPIO usar','pins'],['','Calculadoras','Resistor, divisor, bateria, fonte','calc'],['','Lista de compras','Materiais de vários projetos','shop'],['','Ler o livro','Capítulos e apêndices','read'],['','Glossário','Termos sem enrolação','c:c20'],['','Meu progresso e ajustes','Favoritos, tema, mentor IA','me']];
  view.innerHTML='<div class="list">'+rows.map(function(r,i){return '<button class="li" data-i="'+i+'"><i>'+r[0]+'</i><div><b>'+r[1]+'</b><span>'+r[2]+'</span></div><em>›</em></button>'}).join('')+'</div>';
  view.querySelectorAll('.li').forEach(function(b){b.onclick=function(){var t=rows[+b.dataset.i][3];if(t.indexOf('c:')===0)go({t:'c',id:t.slice(2)});else go({t:t})}});
};
/* projeto: página simples */
R.p=function(r){
  var n=r.n,p=P[n];S.last=n;A.save();
  view.innerHTML='<div class="empty">Carregando…</div>';
  A.fetchJSON('p/'+(n<10?'0'+n:''+n)+'.json').then(function(d){
    var by={};d.secs.forEach(function(s){(by[s.k]=by[s.k]||[]).push(s)});
    var isd=has(S.done,n);
    var h='<div style="display:flex;gap:10px;align-items:flex-start"><div class="num">'+n+'</div><div style="flex:1"><h2 style="margin:0;font-size:1.1em;line-height:1.25">'+esc(d.t)+'</h2><div class="meta"><span class="chip ac">'+esc(A.LV[d.ng]||'')+'</span><span class="chip"> '+esc(d.tempo)+'</span><span class="chip">'+esc(d.custo.split(' ')[0])+'</span></div></div><button class="star'+(has(S.fav,n)?' on':'')+'" id="fv" style="position:static;font-size:1.6em">'+(has(S.fav,n)?'★':'☆')+'</button></div>';
    h+='<button class="btn big1" id="bn" style="margin:14px 0">▶ '+(isd?'Refazer passo a passo':'Começar passo a passo')+'</button>';
    if(d.ensina)h+='<div class="card" style="font-size:.9em"><b style="color:var(--ac2)">Você aprende:</b> '+esc(d.ensina)+'</div>';
    h+='<div class="doc" style="margin-top:8px">'+d.intro+(by.intro||[]).map(function(s){return s.h}).join('')+'</div>';
    function acc(id,tt,body,open){return body?'<details class="acc" id="'+id+'"'+(open?' open':'')+'><summary>'+tt+'</summary><div class="doc">'+body+'</div></details>':''}
    var ms=S.mat[n]||(S.mat[n]=[]);
    var mat=d.mat.length?'<p style="color:var(--mut);font-size:.85em;margin:0">Marque o que você já tem.</p>'+d.mat.map(function(m,i){var on=has(ms,i);return '<div class="mat'+(on?' have':'')+'"><input type="checkbox" data-m="'+i+'"'+(on?' checked':'')+'><label><b>'+esc(m.i)+'</b>'+(m.q?'<br><small>Qtd: '+esc(m.q)+'</small>':'')+'</label></div>'}).join(''):'';
    h+=acc('a1',' Materiais',mat)+acc('a2',' Ligação',(d.svg?'<figure class="fig" style="margin:0 0 10px">'+d.svg+'</figure>':'')+(by.lig||[]).map(function(s){return s.h}).join(''))+acc('a3',' Código',(by.cod||[]).map(function(s){return s.h}).join(''))+acc('a4',' Como testar',(by.test||[]).map(function(s){return s.h}).join(''))+acc('a5',' Deu problema?',(by.prob||[]).map(function(s){return s.h}).join(''))+acc('a6',' Evolua o projeto',(by.evo||[]).map(function(s){return s.h}).join(''));
    h+='<button class="btn ghost" id="dn" style="width:100%;justify-content:center;margin-top:18px">'+(isd?'✓ Concluído (desfazer)':'Marcar como feito')+'</button>';
    view.innerHTML=h;A.enhance(view);
    if(A.afterTab&&$('#a3'))A.afterTab('cod',$('#a3 .doc'),d);
    view.querySelectorAll('[data-m]').forEach(function(c){c.onchange=function(){var m2=S.mat[n],i=+c.dataset.m,k=m2.indexOf(i);if(k>=0)m2.splice(k,1);else m2.push(i);A.save();c.closest('.mat').classList.toggle('have',c.checked)}});
    $('#bn').onclick=function(){go({t:'bench',n:n})};
    $('#fv').onclick=function(){A.toggle(S.fav,n);this.classList.toggle('on');this.textContent=has(S.fav,n)?'★':'☆'};
    $('#dn').onclick=function(){A.toggle(S.done,n);this.textContent=has(S.done,n)?'✓ Concluído (desfazer)':'Marcar como feito';A.toast(has(S.done,n)?'Parabéns! ':'Marcação removida')};
  }).catch(function(){view.innerHTML='<div class="empty">Não foi possível abrir o projeto.</div>'});
};
(function(){var o=R.ask;R.ask=function(r){o(r);if(r&&r.cam){r.cam=0;setTimeout(function(){var c=$('#cam');if(c)c.click()},150)}}})();
})();
