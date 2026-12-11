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
function visual(d,n,sel){
  var net=window.NET&&window.NET[n],FZ=window.FZ,parts=[],defs='';
  var board=(net&&net.board)||'esp32',bn={esp32:'ESP32',cam:'ESP32-CAM',d1:'Wemos D1 Mini',s3:'ESP32-S3',c3:'ESP32-C3'}[board]||'ESP32';
  try{var r=FZ.render(net);var m=r&&r.match(/<defs>[\s\S]*?<\/defs>/);if(m)defs=m[0]}catch(e){}
  (net&&net.parts||[]).forEach(function(p){try{var f=FZ&&FZ.PART[p.t];if(!f)return;var o=f(p);if(o&&o.svg)parts.push({o:o,name:p.name||p.title||p.t})}catch(e){}});
  var more=Math.max(0,parts.length-9);parts=parts.slice(0,9);
  var W=360,cols=3,cw=100,ch=74,rows=Math.max(1,Math.ceil(parts.length/cols));
  var top=96,Hb=top+rows*ch+26,bx=18,by=18,BW=W-36,svg='';
  var Hs=Hb+36;
  svg+=defs+'<pattern id="mvh" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.5" fill="#0f4a2e"/><circle cx="4.5" cy="4.5" r=".7" fill="#c9a74a"/></pattern>';
  svg+='<rect x="6" y="6" width="'+(W-12)+'" height="'+(Hs-12)+'" rx="18" fill="#dfe4ea" stroke="#aeb7c1" stroke-width="2"/>';
  [[16,16],[W-16,16],[16,Hs-16],[W-16,Hs-16]].forEach(function(c){svg+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="4" fill="#b4bcc6"/><path d="M'+(c[0]-2.5)+' '+c[1]+'h5" stroke="#7d8793"/>'});
  svg+='<rect x="'+bx+'" y="'+by+'" width="'+BW+'" height="'+(Hs-36)+'" rx="8" fill="#1f7a4d"/><rect x="'+bx+'" y="'+by+'" width="'+BW+'" height="'+(Hs-36)+'" rx="8" fill="url(#mvh)"/>';
  svg+='<rect x="'+(W/2-8)+'" y="'+(Hs-9)+'" width="16" height="7" rx="2" fill="#2b3036"/>';
  var mx=W/2-62,my=by+10;
  parts.forEach(function(p,i){var c=i%cols,r=Math.floor(i/cols),cx=bx+14+c*cw+cw/2-6,cy=top+r*ch;
    svg+='<path d="M'+(W/2)+' '+(my+58)+'V'+(my+70)+'H'+cx+'V'+(cy-2)+'" fill="none" stroke="#f2cf5b" stroke-width="2" stroke-linejoin="round" opacity=".9"/>'});
  svg+='<g><rect x="'+mx+'" y="'+my+'" width="124" height="58" rx="4" fill="#15181c" stroke="#3a4048"/><rect x="'+(mx+8)+'" y="'+(my+6)+'" width="70" height="46" rx="2" fill="#aeb6bf"/><text x="'+(mx+43)+'" y="'+(my+33)+'" font-size="10" font-weight="700" fill="#33393f" text-anchor="middle">'+esc(bn)+'</text><path d="M'+(mx+84)+' '+(my+8)+'h8v6h8v6h8v6h8" fill="none" stroke="#c9a74a" stroke-width="2"/></g>';
  parts.forEach(function(p,i){var c=i%cols,r=Math.floor(i/cols),cw0=p.o.w,ch0=p.o.h,s=Math.min(1,78/cw0,44/ch0),x=bx+14+c*cw+(cw-12-cw0*s)/2,y=top+r*ch;
    var L=lines2(p.name,15);
    svg+='<g transform="translate('+x.toFixed(1)+' '+y+') scale('+s.toFixed(3)+')">'+p.o.svg+'</g><text x="'+(x+cw0*s/2).toFixed(1)+'" y="'+(y+ch0*s+11)+'" font-size="8.5" fill="#fff" text-anchor="middle">'+esc(L[0])+'</text>'+(L[1]?'<text x="'+(x+cw0*s/2).toFixed(1)+'" y="'+(y+ch0*s+21)+'" font-size="8.5" fill="#fff" text-anchor="middle">'+esc(L[1])+'</text>':'')});
  if(more)svg+='<text x="'+(W/2)+'" y="'+(Hb+6)+'" font-size="9" fill="#fff" text-anchor="middle">+ '+more+' peça(s) a mais</text>';
  // incrementos
  var inc=incs(d,kinds(net)),ih=88,sh=0;
  svg+='<g>';
  inc.forEach(function(x,i){var on=sel.indexOf(x.b)>=0,cx=10+i*70,cy=Hs+8,L=lines2(x.t.replace(/ \(.*\)/,''),14);
    svg+='<g><rect x="'+cx+'" y="'+cy+'" width="64" height="'+(ih-16)+'" rx="10" fill="'+(on?'#fff3d6':'#f3f5f7')+'" stroke="'+(on?'#e8890c':'#aab3bd')+'" stroke-width="'+(on?2.2:1.4)+'" stroke-dasharray="'+(on?'':'5 4')+'"/><text x="'+(cx+32)+'" y="'+(cy+30)+'" font-size="24" text-anchor="middle" opacity="'+(on?1:.45)+'">'+ico(x.t+' '+x.b)+'</text><text x="'+(cx+32)+'" y="'+(cy+46)+'" font-size="7.5" fill="#333" text-anchor="middle">'+esc(L[0])+'</text><text x="'+(cx+32)+'" y="'+(cy+56)+'" font-size="7.5" fill="#333" text-anchor="middle">'+esc(L[1])+'</text>'+(on?'<circle cx="'+(cx+56)+'" cy="'+(cy+8)+'" r="8" fill="#e8890c"/><path d="M'+(cx+52)+' '+(cy+8)+'l3 3 5-6" stroke="#fff" stroke-width="2" fill="none"/>':'')+'</g>'});
  svg+='</g>';
  return '<svg class="mtv" viewBox="0 0 '+Math.max(W,10+inc.length*70)+' '+(Hs+ih)+'" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">'+svg+'</svg>'}
function redraw(root){var n=+root.id.slice(3),d=window.PDATA&&window.PDATA[n],sel=[];root.querySelectorAll('input[data-mi]:checked').forEach(function(i){sel.push(i.getAttribute('data-mi'))});var h=root.querySelector('.mtvb');if(h)h.innerHTML=visual(d,n,sel)}
document.addEventListener('change',function(e){var r=e.target.closest&&e.target.closest('.mtg');if(r&&e.target.matches('input[data-mi]'))try{redraw(r)}catch(_){}});
function block(d,n){
  var net=window.NET&&window.NET[n],k=kinds(net),np=k._n||0;
  var id=(net&&net.board==='d1')?'Wemos D1 Mini':(net&&net.board==='s3')?'ESP32-S3':(net&&net.board==='c3')?'ESP32-C3':(net&&net.board==='cam')?'ESP32-CAM':'ESP32';
  var basic=kit(d,np),inc=incs(d,k);
  var def=['Placa perfurada '+(np<=3?'5×7 cm':'7×9 cm'),'Barras de pinos fêmea (para o '+id+' sair sem dessoldar)','Bornes de parafuso','Caixa de projeto ou impressa em 3D','Fonte 5 V ou bateria 18650 + TP4056'];
  var h='<div class="sh"><h3>Monte este projeto</h3></div><div class="mtg" id="mtg'+n+'">';
  var vv='';try{vv=visual(d,n,[])}catch(e){}
  if(vv)h+='<div class="card mt1"><b>Como fica montado</b><p>As peças na placa perfurada, dentro da caixinha. Marque os incrementos mais abaixo e veja onde entram.</p><div class="mtvb">'+vv+'</div></div>';
  h+='<div class="card mt1"><b>1 · Monte você mesmo</b><p>Teste primeiro na protoboard, seguindo o diagrama de "Como ligar".</p><ul class="mtl">'+basic.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>';
  h+='<div class="card mt1"><b>2 · Deixe definitivo</b><p>Depois de testado, solde numa placa perfurada e feche numa caixinha.</p><ul class="mtl">'+def.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>';
  if(k.rele||k.mosfet||k.motor)h+='<div class="card mt1 mtw"><b>Atenção</b><p>Motor, relé e peças de mais força usam <b>fonte própria</b>, com o GND ligado ao da placa. '+(k.rele?'O relé só deve ligar a tomada com tudo pronto, dentro de caixa fechada e com ajuda de quem entende de instalação elétrica.':'')+'</p></div>';
  h+='<div class="card mt1"><b>3 · Incremente</b><p>Marque o que você quer somar a este projeto:</p>'+inc.map(function(x,i){return '<label class="mti"><input type="checkbox" data-mi="'+esc(x.b)+'"><span><b>'+esc(x.t)+'</b><small>'+esc(x.w)+'</small></span></label>'}).join('')+'</div>';
  h+='<div class="card mt1"><b>4 · Ou receba pronto</b><p>Na loja tem caixinhas montadas e testadas, é só ligar.</p></div>';
  h+='<button class="btn" data-mlist="'+n+'">Levar minha lista para a loja</button><p class="hint" style="margin:8px 0 0">Copia a lista (peças do projeto + o que você marcou em "Incremente") e abre a loja.</p></div>';
  return h}
window.MONTAGEM=function(d,n){try{return block(d,n)}catch(e){return ''}};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-mlist]');if(!b)return;e.preventDefault();
  var n=+b.getAttribute('data-mlist'),d=window.PDATA&&window.PDATA[n],net=window.NET&&window.NET[n],k=kinds(net),np=k._n||0;
  var L=['Projeto '+n+(d?' - '+d.t:''),'','Peças do projeto:'].concat(kit(d,np).map(function(x){return '- '+x}));
  var root=b.closest('.mtg'),sel=[];root&&root.querySelectorAll('input[data-mi]:checked').forEach(function(i){sel.push(i.getAttribute('data-mi'))});
  if(sel.length){L.push('','Incrementos:');sel.forEach(function(x){L.push('- '+x)})}
  var txt=L.join('\n');try{localStorage.setItem('dossie.loja.lista',txt)}catch(_){}
  var done=function(){try{window.APP.go({t:'loja'})}catch(_){}};
  try{navigator.clipboard.writeText(txt).then(function(){alert('Lista copiada! Cole na conversa ou no pedido da loja.');done()},function(){done()})}catch(_){done()}});
var st=document.createElement('style');st.textContent='.mtg .card{margin:10px 0}.mtg .card>b{display:block;font-size:1.05em}.mtg .card p{margin:6px 0}.mtg b{display:inline}.mtg .card>b{display:block}.mtg .mtl{margin:6px 0 2px 18px;padding:0}.mtg .mtl li{margin:3px 0}.mtg .mtw{border:1px solid #F59E0B;background:rgba(245,158,11,.08)}.mtg .mti{display:flex;gap:10px;align-items:flex-start;margin:10px 0;cursor:pointer}.mtg .mti input{width:22px;height:22px;margin-top:2px;flex:none}.mtg .mti span b{display:block}.mtg .mti small{display:block;opacity:.7}';document.head.appendChild(st);
})();
