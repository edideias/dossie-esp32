/* "Monte este projeto": três caminhos (você mesmo, definitivo, pronto), incrementos do projeto e atalho para a loja. */
(function(){
'use strict';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function kinds(net){var k={},n=0;(net&&net.parts||[]).forEach(function(p){n++;k[p.t]=(k[p.t]||0)+1;if(p.t==='mod'){var t=(p.name||'')+' '+(p.title||'');
  if(/ws2812|fita/i.test(t))k.ws=1;if(/motor|ponte h|a4988|tb6612|l298|l9110/i.test(t))k.motor=1;if(/mosfet/i.test(t))k.mosfet=1;if(/gps/i.test(t))k.gps=1;if(/rfid|rc522/i.test(t))k.rfid=1;if(/ultras|hc-sr04/i.test(t))k.us=1;if(/pir/i.test(t))k.pir=1;if(/lora/i.test(t))k.lora=1}});
  k._n=n;k._w=(net&&net.wires||[]).length;return k}
function I(t,w,b){return {t:t,w:w,b:b}}
var BYPW={
 casa:[I('Módulo relé de 2 canais','controla duas lâmpadas ou aparelhos (com segurança)','Módulo relé 2 canais'),I('Sensor de presença PIR','liga sozinho quando alguém chega','Sensor PIR HC-SR501'),I('Display OLED 0,96″','mostra o estado sem abrir o celular','Display OLED I2C 0,96″')],
 telas:[I('Display colorido TFT 2,4″','mais espaço e cores para a informação','Display TFT 2,4″ SPI'),I('Botões grandes de arcade','mais bonito e fácil de apertar','Botão arcade 30 mm'),I('Cartão microSD','guarda imagens e dados','Módulo microSD + cartão')],
 motores:[I('Sensor ultrassônico HC-SR04','o projeto enxerga obstáculos','Sensor HC-SR04'),I('Bateria 18650 dupla + suporte','mais força e autonomia','Suporte 2×18650 + baterias'),I('Encoder de roda','mede a distância percorrida','Encoder óptico de roda')],
 sensores:[I('Display OLED 0,96″','lê o valor direto na caixinha','Display OLED I2C 0,96″'),I('Módulo microSD','registra as leituras ao longo do tempo','Módulo microSD + cartão'),I('Segundo sensor igual','compare dois pontos','Sensor igual ao do projeto')],
 audio:[I('Alto-falante 3 W + amplificador MAX98357A','som forte e limpo','Amplificador MAX98357A + alto-falante 3 W'),I('Microfone digital INMP441','ouve o ambiente','Microfone I2S INMP441'),I('Fita de LED endereçável','luzes que dançam com o som','Fita WS2812B')],
 wifi:[I('Display OLED 0,96″','mostra o endereço IP e o estado','Display OLED I2C 0,96″'),I('Bateria 18650 + carregador TP4056','funciona sem tomada','Módulo TP4056 + bateria 18650'),I('Caixa impressa em 3D','acabamento de produto','Caixa para ESP32')],
 energia:[I('Medidor INA219','mede tensão e corrente com precisão','Módulo INA219'),I('Painel solar 6 V + carregador TP4056','carrega sozinho no sol','Painel solar 6 V + TP4056'),I('Display OLED 0,96″','mostra os números','Display OLED I2C 0,96″')],
 protocolos:[I('Analisador lógico de 8 canais','enxerga o que passa nos fios','Analisador lógico USB 8 canais'),I('Display OLED 0,96″','mostra o resultado no próprio aparelho','Display OLED I2C 0,96″'),I('Adaptador USB-serial','conversa com outros aparelhos','Adaptador USB-serial 3,3 V')],
 rfid:[I('Chaveiros e cartões extras','mais pessoas cadastradas','Chaveiros RFID 13,56 MHz (pacote)'),I('Fechadura solenoide 12 V + relé','abre uma porta ou gaveta de verdade','Fechadura solenoide 12 V + relé'),I('Buzzer e LED de resposta','feedback na hora de aproximar o cartão','Buzzer + LED verde/vermelho')],
 agro:[I('Sensor de umidade do solo capacitivo','não enferruja como o comum','Sensor de solo capacitivo'),I('Mini bomba d’água 5 V + relé','rega sozinha','Mini bomba 5 V + módulo relé'),I('Caixa estanque IP65','aguenta chuva e poeira','Caixa estanque IP65')],
 criativ:[I('Fita de LED WS2812B','mais cor e efeitos','Fita WS2812B 1 m'),I('Painel de LED 8×8','desenhos e animações','Matriz WS2812 8×8'),I('Caixa de acrílico cortado a laser','acabamento de vitrine','Caixa de acrílico')],
 ble:[I('Display OLED 0,96″','mostra o que o celular enviou','Display OLED I2C 0,96″'),I('Bateria 18650 + carregador TP4056','leve para qualquer lugar','Módulo TP4056 + bateria 18650'),I('Caixa impressa em 3D','vira um chaveiro ou crachá','Caixa para ESP32')],
 gps:[I('Display OLED 0,96″','mostra posição e velocidade','Display OLED I2C 0,96″'),I('Módulo microSD','grava o percurso','Módulo microSD + cartão'),I('Antena GPS externa ativa','pega sinal dentro do carro','Antena GPS ativa')],
 camera:[I('Cartão microSD de 32 GB','guarda fotos e vídeos','Cartão microSD 32 GB'),I('Lente grande-angular','vê mais da cena','Lente OV2640 grande-angular'),I('Iluminação LED branca','imagens boas à noite','Módulo LED branco 5 V')],
 ia:[I('Microfone digital INMP441','ouvido para a IA','Microfone I2S INMP441'),I('Câmera OV2640','olhos para a IA','Módulo câmera OV2640'),I('Display OLED 0,96″','mostra o resultado','Display OLED I2C 0,96″')],
 robotica:[I('Servo extra SG90','mais um movimento','Servo SG90'),I('Sensor ultrassônico HC-SR04','evita bater nas coisas','Sensor HC-SR04'),I('Bateria 18650 dupla + suporte','autonomia para rodar solto','Suporte 2×18650 + baterias')],
 seguranca:[I('Sirene 12 V + relé','alarme de verdade','Sirene 12 V + módulo relé'),I('Sensor magnético de porta','avisa quando abre','Sensor reed/magnético'),I('Bateria reserva + TP4056','funciona na falta de energia','Módulo TP4056 + bateria 18650')],
 saude:[I('Display colorido TFT 2,4″','números grandes e fáceis de ler','Display TFT 2,4″ SPI'),I('Buzzer','aviso sonoro','Buzzer ativo 5 V'),I('Bateria 18650 + TP4056','uso portátil','Módulo TP4056 + bateria 18650')],
 instrum:[I('Conversor ADS1115 16 bits','leituras bem mais precisas','Módulo ADS1115'),I('Display OLED 0,96″','mostra o valor','Display OLED I2C 0,96″'),I('Módulo microSD','guarda as medições','Módulo microSD + cartão')],
 industria:[I('Fonte 24 V → 5 V (conversor)','liga direto no painel da máquina','Conversor DC-DC 24 V → 5 V'),I('Bornes industriais','conexão firme sem solda','Kit de bornes de parafuso'),I('Caixa para trilho DIN','acabamento profissional','Caixa para trilho DIN')],
 jogos:[I('Botões grandes de arcade','sensação de fliperama','Botão arcade 30 mm'),I('Buzzer passivo','sons e músicas','Buzzer passivo'),I('Fita de LED WS2812B','efeitos de vitória','Fita WS2812B 1 m')]
};
function incs(d,k){
  var o=[];
  if(k.dht22)o.push(I('BME280 no lugar do DHT22','mede também a pressão do ar','Sensor BME280'));
  if(k.servo)o.push(I('Segundo servo / suporte pan-tilt','movimento em dois eixos','Suporte pan-tilt + 2 servos SG90'));
  if(k.led&&!k.ws)o.push(I('Fita de LED endereçável','cores e efeitos no lugar do LED simples','Fita WS2812B 1 m'));
  if(k.oled)o.push(I('Display maior (TFT 2,4″)','mais informação na tela','Display TFT 2,4″ SPI'));
  if(k.buz)o.push(I('Alto-falante + amplificador','som mais bonito que o buzzer','Amplificador MAX98357A + alto-falante 3 W'));
  (BYPW[d.pw]||BYPW.jogos).forEach(function(x){o.push(x)});
  o.push(I('Bateria 18650 + carregador TP4056','funciona sem cabo','Módulo TP4056 + bateria 18650'));
  var seen={},r=[];o.forEach(function(x){if(!seen[x.b]&&r.length<5){seen[x.b]=1;r.push(x)}});return r}
function kit(d,np){
  var m=((d&&d.mat)||[]).map(function(x){return x.i+(x.q&&x.q!=='1'?' ×'+x.q:'')});
  if(np){var s=m.join(' ').toLowerCase();if(s.indexOf('protoboard')<0)m.push('Protoboard 830 pontos');if(s.indexOf('jumper')<0)m.push('Jumpers macho-macho e macho-fêmea')}
  return m}

function ico(s){s=s.toLowerCase();
 if(/oled|tft|display|tela/.test(s))return '📺';if(/bateria|18650|tp4056|solar|fonte|conversor/.test(s))return '🔋';
 if(/alto-falante|buzzer|som|amplificador|sirene/.test(s))return '🔊';if(/microfone/.test(s))return '🎤';
 if(/led|fita|painel de led|matriz/.test(s))return '💡';if(/sd|cart/.test(s))return '💾';
 if(/servo|motor|bomba|encoder|fechadura/.test(s))return '⚙️';if(/c[aâ]mera|lente/.test(s))return '📷';
 if(/rel[eé]|mosfet/.test(s))return '🔌';if(/caixa|bornes|trilho/.test(s))return '📦';if(/bot[aã]o|arcade/.test(s))return '🔘';
 if(/sensor|bme|ina|ads|pir|ultra|solo|gps|antena|reed|dht/.test(s))return '📡';return '➕'}
function short(s,m){s=String(s);return s.length>m?s.slice(0,m-1)+'…':s}
function lines2(s,m){var w=short(s,m*2).split(' '),a='',b='';w.forEach(function(x){if((a+' '+x).trim().length<=m&&!b)a=(a+' '+x).trim();else b=(b+' '+x).trim()});return [a,short(b,m)]}
function kindOf(x){var s=(x.t+' '+x.b).toLowerCase();
 if(/oled/.test(s))return 'oled';if(/alto-falante|buzzer|sirene/.test(s))return 'buz';if(/fita|led/.test(s)&&!/tp4056/.test(s))return 'led';
 if(/bot[aã]o|arcade/.test(s))return 'btn';if(/servo/.test(s)&&!/pan/.test(s))return 'servo';if(/bateria|tp4056|solar/.test(s))return 'bat';return 'mod'}
var FREE={esp32:['GPIO25','GPIO26','GPIO27','GPIO32','GPIO33','GPIO14','GPIO13','GPIO18','GPIO19','GPIO23','GPIO4','GPIO16','GPIO17'],
 s3:['GPIO4','GPIO5','GPIO6','GPIO7','GPIO15','GPIO16','GPIO17','GPIO18'],c3:['GPIO5','GPIO6','GPIO7','GPIO10','GPIO20','GPIO21','GPIO4','GPIO3'],
 d1:['D5','D6','D7','D3','D4','D8'],cam:[]};
var I2C={esp32:['GPIO21','GPIO22'],s3:['GPIO8','GPIO9'],c3:['GPIO8','GPIO9'],d1:['D2','D1']};
function augment(net,sel){
  var bd=net.board||'esp32',n2=JSON.parse(JSON.stringify(net)),used={};
  n2.wires.forEach(function(w){used[w.f]=1});
  var free=(FREE[bd]||[]).filter(function(p){return !used[p]});
  var i2=I2C[bd],i2ok=!!i2&&[0,1].every(function(q){var ws=n2.wires.filter(function(w){return w.f===i2[q]});return !ws.length||ws.every(function(w){return /SDA|SCL|dados|ritmo|DATA|CLK|SIG/i.test(w.to.split('.')[1])&&n2.parts.some(function(p){return p.id===w.to.split('.')[0]&&(p.t==='oled'||p.t==='mod')})})}),pw=(bd==='d1')?'5V':'5V',k=0,drawn=[],skipped=[],simp=false;
  sel.forEach(function(x){var kd=kindOf(x),id='x'+(++k),nm=x.t.replace(/ \(.*\)/,''),pin;
    var need=(kd==='oled')?0:(kd==='bat'?0:1);
    if(kd==='oled'){if(!i2ok){skipped.push(x.t);return}
      n2.parts.push({id:id,t:'oled',name:'+ '+nm});n2.wires.push({f:'3V3',to:id+'.VCC',c:'p'},{f:'GND',to:id+'.GND',c:'g'},{f:i2[0],to:id+'.SDA',c:'d'},{f:i2[1],to:id+'.SCL',c:'c'});drawn.push(x);return}
    if(kd==='bat'){n2.parts.push({id:id,t:'mod',name:'+ '+nm,title:'TP4056',pins:['OUT+','OUT-'],col:'blue'});
      n2.wires.push({f:'5V',to:id+'.OUT+',c:'p'},{f:'GND',to:id+'.OUT-',c:'g'});drawn.push(x);simp=true;return}
    pin=free.shift();if(!pin){skipped.push(x.t);return}
    if(kd==='buz'){n2.parts.push({id:id,t:'buz',name:'+ '+nm});n2.wires.push({f:pin,to:id+'.P',c:'s'},{f:'GND',to:id+'.N',c:'g'})}
    else if(kd==='led'){n2.parts.push({id:id,t:'led',name:'+ '+nm,cor:'green'});n2.wires.push({f:pin,to:id+'.A',c:'o',res:'330'},{f:'GND',to:id+'.K',c:'g'})}
    else if(kd==='btn'){n2.parts.push({id:id,t:'btn',name:'+ '+nm});n2.wires.push({f:pin,to:id+'.A',c:'s'},{f:'GND',to:id+'.B',c:'g'})}
    else if(kd==='servo'){n2.parts.push({id:id,t:'servo',name:'+ '+nm});n2.wires.push({f:pin,to:id+'.SIG',c:'s'},{f:'5V',to:id+'.VCC',c:'p'},{f:'GND',to:id+'.GND',c:'g'})}
    else{n2.parts.push({id:id,t:'mod',name:'+ '+nm,title:short(nm,12),pins:['VCC','GND','SIG'],col:'purple'});
      n2.wires.push({f:'3V3',to:id+'.VCC',c:'p'},{f:'GND',to:id+'.GND',c:'g'},{f:pin,to:id+'.SIG',c:'s'});simp=true}
    drawn.push(x)});
  return {net:n2,drawn:drawn,skipped:skipped,simp:simp}}
function visual(d,n,sel){
  var net=window.NET&&window.NET[n],FZ=window.FZ;if(!net||!FZ)return '';
  var inc=incs(d,kinds(net)),chosen=inc.filter(function(x){return sel.indexOf(x.b)>=0}),res,svg;
  if((net.board||'esp32')==='cam')chosen=[];
  while(true){
    try{res=augment(net,chosen);svg=FZ.render(res.net);if(svg)break}catch(e){}
    if(!chosen.length){svg=FZ.render(net);res={drawn:[],skipped:[],simp:false};break}
    chosen=chosen.slice(0,-1)}
  var h=svg||'';
  if(res.drawn.length){h+='<p class="hint" style="margin:8px 0 0">Incrementos que entraram no desenho (com "+" no nome): '+res.drawn.map(function(x){return esc(x.t)}).join(', ')+'.'+(res.simp?' Nas peças de ligação simplificada (bateria e módulos genéricos), confira os pinos no guia da própria peça antes de ligar.':'')+'</p>'}
  else h+='<p class="hint" style="margin:8px 0 0">Marque um incremento para vê-lo ligado no desenho.</p>';
  if(res.skipped.length)h+='<p class="hint" style="margin:4px 0 0">Sem pino livre na placa para: '+res.skipped.map(esc).join(', ')+'.</p>';
  return h}
function redraw(root){var n=+root.id.slice(3),d=window.PDATA&&window.PDATA[n],sel=[];root.querySelectorAll('input[data-mi]:checked').forEach(function(i){sel.push(i.getAttribute('data-mi'))});var h=root.querySelector('.mtvb');if(h)h.innerHTML=visual(d,n,sel)}
document.addEventListener('change',function(e){var r=e.target.closest&&e.target.closest('.mtg');if(r&&e.target.matches('input[data-mi]'))try{redraw(r)}catch(_){}});

window.MONTAGEM_CATALOGO=function(){var out={},add=function(n,d){var k=n.toLowerCase();if(!out[k])out[k]={nome:n,desc:d||''}};
  Object.keys(BYPW).forEach(function(k){BYPW[k].forEach(function(x){add(x.b,x.w)})});
  ['Sensor BME280','Suporte pan-tilt + 2 servos SG90','Fita WS2812B 1 m','Módulo TP4056 + bateria 18650','Caixa para ESP32','Display TFT 2,4″ SPI','Display OLED I2C 0,96″','Amplificador MAX98357A + alto-falante 3 W','Buzzer ativo 5 V','Servo SG90','Sensor HC-SR04'].forEach(function(n){add(n,'')});
  var c={};try{Object.keys(window.PDATA||{}).forEach(function(k){((window.PDATA[k]||{}).mat||[]).forEach(function(x){c[x.i]=(c[x.i]||0)+1})})}catch(e){}
  Object.keys(c).filter(function(i){return c[i]>=8&&i.length<48}).forEach(function(i){add(i,'Peça usada em '+c[i]+' projetos do app')});
  return Object.keys(out).map(function(k){return out[k]})};
function block(d,n){
  var net=window.NET&&window.NET[n],k=kinds(net),np=k._n||0;
  var id=(net&&net.board==='d1')?'Wemos D1 Mini':(net&&net.board==='s3')?'ESP32-S3':(net&&net.board==='c3')?'ESP32-C3':(net&&net.board==='cam')?'ESP32-CAM':'ESP32';
  var basic=kit(d,np),inc=incs(d,k);
  var def=['Placa perfurada '+(np<=3?'5×7 cm':'7×9 cm'),'Barras de pinos fêmea (para o '+id+' sair sem dessoldar)','Bornes de parafuso','Caixa de projeto ou impressa em 3D','Fonte 5 V ou bateria 18650 + TP4056'];
  var h='<div class="sh"><h3>Monte este projeto</h3></div><div class="mtg" id="mtg'+n+'">';
  var vv='';var dsel=incs(d,k).slice(0,2).map(function(x){return x.b});try{vv=visual(d,n,dsel)}catch(e){}
  if(vv)h+='<div class="card mt1"><b>Seu projeto incrementado</b><p>O mesmo desenho do "Como ligar", agora com os incrementos marcados mais abaixo já ligados.</p><div class="mtvb">'+vv+'</div></div>';
  h+='<div class="card mt1"><b>1 · Monte você mesmo</b><p>Teste primeiro na protoboard, seguindo o diagrama de "Como ligar".</p><ul class="mtl">'+basic.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>';
  h+='<div class="card mt1"><b>2 · Deixe definitivo</b><p>Depois de testado, solde numa placa perfurada e feche numa caixinha.</p><ul class="mtl">'+def.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>';
  if(k.rele||k.mosfet||k.motor)h+='<div class="card mt1 mtw"><b>Atenção</b><p>Motor, relé e peças de mais força usam <b>fonte própria</b>, com o GND ligado ao da placa. '+(k.rele?'O relé só deve ligar a tomada com tudo pronto, dentro de caixa fechada e com ajuda de quem entende de instalação elétrica.':'')+'</p></div>';
  h+='<div class="card mt1"><b>3 · Incremente</b><p>Marque o que você quer somar a este projeto:</p>'+inc.map(function(x,i){return '<label class="mti"><input type="checkbox" '+(i<2?'checked ':'')+'data-mi="'+esc(x.b)+'"><span><b>'+esc(x.t)+'</b><small>'+esc(x.w)+'</small></span></label>'}).join('')+'</div>';
  h+='<div class="card mt1"><b>4 · Ou receba pronto</b><p>Na loja tem caixinhas montadas e testadas, é só ligar.</p></div>';
  h+='<button class="btn" data-mlist="'+n+'">Levar minha lista para a loja</button><p class="hint" style="margin:8px 0 0">Copia a lista, põe no carrinho as peças que já estão à venda e abre a loja.</p></div>';
  return h}
window.MONTAGEM=function(d,n){try{return block(d,n)}catch(e){return ''}};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-mlist]');if(!b)return;e.preventDefault();if(b.getAttribute('data-busy'))return;b.setAttribute('data-busy','1');b.disabled=true;var txt0=b.textContent;b.textContent='Levando para a loja…';b.style.opacity='.7';
  var rel=function(){b.removeAttribute('data-busy');b.disabled=false;b.textContent=txt0;b.style.opacity=''};setTimeout(rel,8000);
  var n=+b.getAttribute('data-mlist'),d=window.PDATA&&window.PDATA[n],net=window.NET&&window.NET[n],k=kinds(net),np=k._n||0;
  var L=['Projeto '+n+(d?' - '+d.t:''),'','Peças do projeto:'].concat(kit(d,np).map(function(x){return '- '+x}));
  var root=b.closest('.mtg'),sel=[];root&&root.querySelectorAll('input[data-mi]:checked').forEach(function(i){sel.push(i.getAttribute('data-mi'))});
  if(sel.length){L.push('','Incrementos:');sel.forEach(function(x){L.push('- '+x)})}
  var txt=L.join('\n');try{localStorage.setItem('dossie.loja.lista',txt)}catch(_){}
  var done=function(){var names=kit(d,np).concat(sel);var go=function(){try{window.APP.go({t:'loja'})}catch(_){}};try{Promise.race([window.LOJA_ADD(names),new Promise(function(r){setTimeout(function(){r(0)},6000)})]).then(function(c){try{var e=document.getElementById('toast');if(e){e.textContent=c?c+' peça(s) no seu carrinho (clicar de novo não duplica)':'Nenhuma peça com preço na loja ainda — lista copiada';e.hidden=false}}catch(_){}rel();go()})}catch(_){rel();go()}};
  try{navigator.clipboard.writeText(txt).then(function(){done()},function(){done()})}catch(_){done()}});
var st=document.createElement('style');st.textContent='.mtg .card{margin:10px 0}.mtg .card>b{display:block;font-size:1.05em}.mtg .card p{margin:6px 0}.mtg b{display:inline}.mtg .card>b{display:block}.mtg .mtl{margin:6px 0 2px 18px;padding:0}.mtg .mtl li{margin:3px 0}.mtg .mtw{border:1px solid #F59E0B;background:rgba(245,158,11,.08)}.mtg .mti{display:flex;gap:10px;align-items:flex-start;margin:10px 0;cursor:pointer}.mtg .mti input{width:22px;height:22px;margin-top:2px;flex:none}.mtg .mti span b{display:block}.mtg .mti small{display:block;opacity:.7}';document.head.appendChild(st);
})();
