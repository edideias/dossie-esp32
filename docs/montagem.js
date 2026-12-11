/* Sugestão de montagem de cada projeto: gerada a partir das peças e do diagrama de ligação. */
(function(){
'use strict';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function kinds(net){var k={},n=0;(net&&net.parts||[]).forEach(function(p){n++;k[p.t]=(k[p.t]||0)+1;if(p.t==='mod'){var t=(p.name||'')+' '+(p.title||'');
  if(/ws2812|fita/i.test(t))k.ws=1;if(/motor|ponte h|a4988|tb6612|l298|l9110|drv/i.test(t))k.motor=1;if(/mosfet/i.test(t))k.mosfet=1;if(/lora|gps|rfid|rc522|vs1053|ina3221|ads1115|mpu|bme|bmp|tcs|scd|as3935|radar|ultras|hc-sr04|pir/i.test(t))k.sensor=1;if(/bateria|fonte|pilha/i.test(t))k.bat=1}});
  k._n=n;k._w=(net&&net.wires||[]).length;return k}
function buildBlock(d,n){
  var net=window.NET&&window.NET[n],k=kinds(net),np=k._n||0;
  var id=(net&&net.board==='d1')?'Wemos D1 Mini':(net&&net.board==='s3')?'ESP32-S3':(net&&net.board==='c3')?'ESP32-C3':(net&&net.board==='cam')?'ESP32-CAM':'ESP32';
  var h='<div class="sh"><h3>Sugestão de montagem</h3></div><div class="card mtg">';
  if(!np){
    h+='<p>Este projeto não tem fios para montar. Basta o <b>'+id+'</b> ligado ao cabo USB (ou a uma fonte de 5 V).</p>';
    h+='<p><b>Para ficar pronto:</b> coloque a placa numa caixinha com abertura para o cabo USB.</p>';
  }else{
    h+='<p><b>1. Teste primeiro na protoboard.</b> Monte as '+np+' peças com '+(k._w||'alguns')+' fios curtos, siga o diagrama acima e confira cada cor. Só depois passe para a versão definitiva.</p>';
    var def=np<=3?'uma placa perfurada pequena (5×7 cm)':'uma placa perfurada de 7×9 cm';
    h+='<p><b>2. Versão definitiva.</b> Solde '+def+' com barras de pinos fêmea, para encaixar e tirar o '+id+' sem dessoldar. Use bornes de parafuso nas peças que ficam longe (sensores, motores, fita).</p>';
    h+='<p><b>3. Caixinha.</b> Coloque tudo em uma caixa de projeto (ou impressa em 3D) com furos para o cabo USB, os botões, o display e os LEDs.</p>';
    var av=[];
    if(k.rele||k.mosfet||k.motor)av.push('Peças de maior potência (motor, relé, fita grande) usam <b>fonte própria</b>, com o GND ligado ao da placa. Nunca alimente motor pelo pino 3V3 do chip.');
    if(k.rele)av.push('O relé só deve ligar a tomada com a montagem pronta, dentro de caixa fechada e de preferência com ajuda de quem entende de instalação elétrica.');
    if(k.ws)av.push('Fita de LED: ponha um capacitor de 1000 µF na fonte e um resistor de 330 Ω no fio de dados.');
    if(k.oled)av.push('O display OLED e outros módulos I²C podem dividir os mesmos dois fios (SDA e SCL).');
    if(av.length)h+='<p><b>Cuidados:</b></p><ul class="mtl">'+av.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';
  }
  /* incrementos */
  var inc=[];
  if(k.led)inc.push('Troque o LED simples por uma <b>fita de LED endereçável (WS2812)</b> e ganhe efeitos de cor.');
  if(k.btn)inc.push('Use <b>botões grandes de arcade</b>: ficam mais bonitos e mais fáceis de apertar.');
  if(k.buz)inc.push('Ligue um <b>alto-falante pequeno com amplificador</b> no lugar do buzzer para um som mais bonito.');
  if(k.oled)inc.push('Suba para um <b>display maior</b> (TFT colorido 2,4″) para mostrar mais informação.');
  if(k.servo)inc.push('Adicione um <b>segundo servo</b> (suporte pan-tilt) para o projeto se mexer em dois eixos.');
  if(k.dht22)inc.push('Troque o DHT22 por um <b>BME280</b>: mede temperatura, umidade e ainda a pressão do ar.');
  if(k.sensor&&inc.length<4)inc.push('Coloque um <b>segundo sensor igual</b> em outro ponto e compare as leituras.');
  inc.push('Alimente com <b>bateria 18650 + módulo carregador TP4056</b> e use sem cabo.');
  inc.push('Adicione <b>conector de parafuso e interruptor</b> para ligar e desligar sem mexer nos fios.');
  inc=inc.slice(0,5);
  h+='<p><b>Para incrementar:</b></p><ul class="mtl">'+inc.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';
  /* compras */
  h+='<p class="hint" style="margin:10px 0 0">As peças necessárias estão na lista "Peças que você precisa", logo acima.</p>';
  h+='<div class="mtc"><button class="btn" data-mgo="1">Ver peças e caixinhas na loja</button></div>';
  h+='<p class="hint" style="margin:8px 0 0">Prefere não montar? Na loja tem caixinhas prontas, montadas e testadas.</p></div>';
  return h}
window.MONTAGEM=function(d,n){try{return buildBlock(d,n)}catch(e){return ''}};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-mgo]');if(b&&window.APP&&window.APP.go){e.preventDefault();window.APP.go({t:'loja'})}});
var st=document.createElement('style');st.textContent='.mtg b{display:inline !important}.mtg p{margin:8px 0}.mtg .mtl{margin:4px 0 8px 18px;padding:0}.mtg .mtl li{margin:4px 0}.mtg .mtc{margin-top:10px}';document.head.appendChild(st);
})();
