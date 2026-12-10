/* Variações de chip: ESP32, ESP32-CAM, S2, S3, C3, C6, H2
   - escolha do chip (lista ou foto lida offline por OCR)
   - ajuste automático de pinos e código de cada projeto */
(function(){
'use strict';
var A=window.APP,X=A.X,V=X.V,saveV=X.saveV;
var view=document.getElementById('view');
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dec(h){return h.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&')}
function enc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

/* ===== o que cada chip tem ===== */
var CH={
esp32:{id:'esp32',nome:'ESP32',placa:'ESP32 DevKit',sub:'DevKit clássica, 30 ou 38 pinos',dica:'Placa mais comum. Na tampa de metal está escrito ESP32-WROOM-32. Tem 2 botões (EN e BOOT).',
 wifi:1,btc:1,ble:1,dac:1,touch:1,sdmmc:1,hall:1,uarts:3,usb:'Micro-USB ou USB-C (conversor)',
 tags:['Wi-Fi','Bluetooth clássico + BLE','2 saídas DAC','Toque capacitivo','3 UARTs']},
cam:{id:'cam',nome:'ESP32-CAM',placa:'ESP32-CAM (AI-Thinker)',sub:'Placa pequena com câmera e cartão SD',dica:'Tem uma câmera (OV2640) e um leitor de cartão micro-SD. Não tem porta USB: usa uma base ou adaptador para gravar.',
 wifi:1,btc:1,ble:1,dac:0,touch:1,sdmmc:1,hall:1,uarts:3,usb:'Sem USB (usa base/FTDI)',
 gen:[13,14,15,2,4],adc:[13,14,15,2,4],dacl:[],touchl:[4,2,15,13,14],sda:14,scl:15,sck:14,miso:2,mosi:15,defI2C:0,adc2:1,
 tags:['Wi-Fi','Câmera','Cartão SD','Poucos pinos livres (5)']},
s2:{id:'s2',nome:'ESP32-S2',placa:'ESP32-S2 DevKit',sub:'Só Wi-Fi, USB nativo',dica:'Na tampa está escrito ESP32-S2. Tem Wi-Fi mas não tem Bluetooth. Costuma ter duas portas USB-C ou micro-USB.',
 wifi:1,btc:0,ble:0,dac:1,touch:1,sdmmc:0,hall:0,uarts:2,usb:'USB nativo',
 gen:[4,5,6,7,14,15,16,21,1,2,3,17,18,10,11,12,13,8,9],adc:[1,2,3,4,5,6,7,10],dacl:[17,18],touchl:[1,2,3,4,5,6,7,14,10,11,12,13],sda:8,scl:9,sck:12,miso:13,mosi:11,defI2C:1,
 tags:['Wi-Fi','Sem Bluetooth','USB nativo','2 saídas DAC','2 UARTs']},
s3:{id:'s3',nome:'ESP32-S3',placa:'ESP32-S3 DevKitC-1',sub:'Mais potente, Wi-Fi e BLE, USB nativo',dica:'Na tampa está escrito ESP32-S3-WROOM-1. Tem LED RGB e duas portas USB-C (UART e USB).',
 wifi:1,btc:0,ble:1,dac:0,touch:1,sdmmc:0,hall:0,uarts:3,usb:'USB nativo',
 gen:[4,5,6,7,15,16,17,18,21,38,39,40,41,42,47,1,2,10,11,12,13,8,9],adc:[1,2,4,5,6,7,10],dacl:[],touchl:[1,2,4,5,6,7,10,11,12,13,14],sda:8,scl:9,sck:12,miso:13,mosi:11,defI2C:1,
 tags:['Wi-Fi','Bluetooth LE','USB nativo','Toque capacitivo','Muitos pinos']},
c3:{id:'c3',nome:'ESP32-C3',placa:'ESP32-C3 DevKitM-1 (ou SuperMini)',sub:'Pequena e econômica, Wi-Fi e BLE',dica:'Placas bem pequenas (tipo SuperMini). Na tampa está escrito ESP32-C3. Poucos pinos e uma porta USB-C.',
 wifi:1,btc:0,ble:1,dac:0,touch:0,sdmmc:0,hall:0,uarts:2,usb:'USB nativo',
 gen:[0,1,3,10,2,4,5,6,7,8,9],adc:[0,1,3,2,4],dacl:[],touchl:[],sda:8,scl:9,sck:4,miso:5,mosi:6,defI2C:1,
 tags:['Wi-Fi','Bluetooth LE','USB nativo','Só 11 pinos úteis','2 UARTs']},
c6:{id:'c6',nome:'ESP32-C6',placa:'ESP32-C6 DevKitC-1',sub:'Wi-Fi 6, BLE, Zigbee e Thread',dica:'Na tampa está escrito ESP32-C6. Wi-Fi 6, Bluetooth 5 e Zigbee/Thread. Duas portas USB-C.',
 wifi:1,btc:0,ble:1,dac:0,touch:0,sdmmc:0,hall:0,uarts:2,usb:'USB nativo',
 gen:[0,1,2,3,10,11,22,23,18,19,20,21,6,7,4,5],adc:[0,1,2,3,6,4,5],dacl:[],touchl:[],sda:6,scl:7,sck:21,miso:20,mosi:19,defI2C:1,
 tags:['Wi-Fi 6','Bluetooth LE','Zigbee e Thread','2 UARTs']},
mini32:{id:'mini32',nome:'ESP32 mini',placa:'Wemos D1 Mini ESP32',sub:'ESP32 em placa pequena, no formato do D1 Mini',dica:'Placa pequena com o nome WEMOS (D1 mini ESP32). Na tampa de metal está escrito ESP32. Tem os pinos D0 a D8, como o D1 Mini, mas com o chip ESP32.',
 wifi:1,btc:1,ble:1,dac:1,touch:0,sdmmc:0,hall:1,uarts:3,usb:'Micro-USB ou USB-C',
 gen:[26,18,19,23,5,22,21,17,16],adc:[36,26],dacl:[26],touchl:[],sda:21,scl:22,sck:18,miso:19,mosi:23,defI2C:0,
 tags:['Wi-Fi','Bluetooth + BLE','Placa pequena','Pinos D0 a D8']},
esp8266:{id:'esp8266',nome:'ESP8266',placa:'Wemos D1 Mini (ESP8266)',sub:'Wemos D1 Mini ou NodeMCU: Wi-Fi barato e popular',dica:'Na tampa de metal está escrito ESP8266 ou ESP-12F. A placa Wemos D1 Mini é pequena, azul, com o nome WEMOS na frente.',
 wifi:1,btc:0,ble:0,dac:0,touch:0,sdmmc:0,hall:0,uarts:1,usb:'Micro-USB',
 tags:['Wi-Fi','Sem Bluetooth','1 entrada analógica (A0)','Projetos próprios para ele']},
h2:{id:'h2',nome:'ESP32-H2',placa:'ESP32-H2 DevKitM-1',sub:'Sem Wi-Fi: BLE, Zigbee e Thread',dica:'Na tampa está escrito ESP32-H2. Não tem Wi-Fi: é feita para Bluetooth LE, Zigbee e Thread.',
 wifi:0,btc:0,ble:1,dac:0,touch:0,sdmmc:0,hall:0,uarts:2,usb:'USB nativo',
 gen:[0,1,4,5,10,11,12,13,14,22,2,3,8],adc:[1,2,3,4,5],dacl:[],touchl:[],sda:12,scl:22,sck:4,miso:5,mosi:10,defI2C:1,
 tags:['Sem Wi-Fi','Bluetooth LE','Zigbee e Thread']}
};
var ORDER=['esp32','cam','s3','s2','c3','c6','h2','esp8266'];
var TOUCH32={0:4,1:0,2:2,3:15,4:13,5:12,6:14,7:27,8:33,9:32};

/* ===== chip atual ===== */
function cur(){
  var c=V.chip;
  if(!c&&V.board){c={devkit:'esp32',s3:'s3',c3:'c3'}[V.board]}
  return CH[c]?c:'esp32';
}
function isSet(){return !!V.chip}
function setChip(id){V.chip=id;saveV();cache={};applyFilter();try{var t3=window.STAGE&&STAGE.t3();if(t3&&t3.model)t3.model(id)}catch(e){}applyBoard();if(X.resetGroups)X.resetGroups()}
var ALLP=null,ALLS=null;
function applyFilter(){
  var M=window.META,S=window.SEARCH;if(!M)return;
  if(!ALLP){ALLP=M.projects.slice();ALLS=(S&&S.p)?S.p.slice():null}
  var is8=cur()==='esp8266';
  var keep=ALLP.filter(function(p){if(!V.arq&&(p.tier==='V'||p.tier==='X'))return false;return is8?p.only==='8266':p.only!=='8266'});
  M.projects.length=0;keep.forEach(function(p){M.projects.push(p)});
  if(S&&S.p&&ALLS){var ok={};keep.forEach(function(p){ok[p.n]=1});S.p.length=0;ALLS.forEach(function(x){if(ok[x.n])S.p.push(x)})}
}

/* ===== análise de cada projeto ===== */
var info={},cache={};
function codeOf(d){var o='';(d.secs||[]).forEach(function(s){if(s.k==='cod'){var m=s.h.match(/<code[^>]*>([\s\S]*?)<\/code>/);o+=(m?dec(m[1]):dec(s.h.replace(/<[^>]+>/g,'')))+'\n'}});return o}
function ligPins(d){var set={};(d.secs||[]).forEach(function(s){if(s.k==='cod')return;var re=/GPIO\s*(\d+(?:\s*\/\s*\d+)*)/g,m;while((m=re.exec(s.h))){m[1].split('/').forEach(function(x){set[+x.trim()]=1})}});return set}
var FN1=/\b(pinMode|digitalWrite|digitalRead|analogRead|analogReadMilliVolts|ledcAttach|ledcWrite|ledcDetach|ledcRead|analogSetPinAttenuation|ledcWriteTone|ledcWriteNote|ledcChangeFrequency|tone|noTone|attachInterrupt|detachInterrupt|dacWrite|touchRead|pulseIn)\(\s*(\d+)/g;
function analyse(n){
  if(info[n])return info[n];
  var d=window.PDATA[n],code=codeOf(d),a={n:n,code:code,pins:{},adc:{},dac:{},touch:{},f:{}};
  var lp=ligPins(d),k;for(k in lp)a.pins[k]=1;
  var m,re=new RegExp(FN1.source,'g');
  while((m=re.exec(code))){a.pins[m[2]]=1;if(/^analogRead/.test(m[1]))a.adc[m[2]]=1;if(m[1]==='dacWrite')a.dac[m[2]]=1;if(m[1]==='touchRead')a.touch[m[2]]=1}
  re=/\bT(\d)\b/g;while((m=re.exec(code))){var p=TOUCH32[+m[1]];if(p!==undefined&&/touchRead|tp\[|T\d/.test(code)){a.pins[p]=1;a.touch[p]=1}}
  var f=a.f;
  f.wifi=/WiFi\.h|WebServer|HTTPClient|esp_now|WebSockets|PubSubClient|WiFiClient|WiFiServer|ESPmDNS|\bWiFi\./.test(code);
  f.btc=/BluetoothSerial/.test(code);
  f.ble=/BLEDevice|BLEServer|BLE[A-Z]/.test(code);
  f.dac=/dacWrite|\bDAC_/.test(code);
  f.touch=/touchRead|\bT\d\b/.test(code)&&/touchRead/.test(code);
  f.cam=/esp_camera/.test(code);
  f.sdmmc=/SD_MMC/.test(code);
  f.hall=/hallRead/.test(code);
  f.i2c=/Wire1?\b/.test(code)||/\bSDA\b|\bSCL\b/.test(d.secs.map(function(s){return s.k==='lig'?s.h:''}).join(''));
  f.spi=(/SPI\.h|SD\.h|MFRC522|LoRa\.h|RadioLib|RF24|TFT_eSPI|VS1053|Adafruit_Fingerprint|Adafruit_ST77|Adafruit_ILI|ILI9341|ST7789|MCP2515|CAN\.h/.test(code)||/\bMISO\b|\bMOSI\b/.test(d.secs.map(function(s){return s.k==='lig'?s.h:''}).join('')))&&!/LedControl/.test(code);
  f.spiBegin=/SPI\.begin\(/.test(code);
  f.wireBegin=/Wire\.begin\(/.test(code);
  f.serial2=/Serial2/.test(code);
  info[n]=a;return a;
}

/* ===== plano de pinos para um chip ===== */
function plan(n,id){
  var key=n+'|'+id;if(cache[key])return cache[key];
  var a=analyse(n),c=CH[id],f=a.f,why=[],warn=[],m={},role={};
  var res={ok:true,why:why,warn:warn,map:m,role:role,a:a,id:id};
  cache[key]=res;
  var dd=window.PDATA[n];
  if(dd&&dd.only==='8266'){if(id!=='esp8266'){why.push('foi escrito para o ESP8266 (Wemos D1 Mini)');res.ok=false}return res}
  if(id==='esp8266'){why.push('foi escrito para a família ESP32 e usa recursos que o ESP8266 não tem');res.ok=false;return res}
  if(id==='esp32'){if(f.cam)warn.push('Este projeto usa câmera: monte com a placa ESP32-CAM.');return res}
  if(f.wifi&&!c.wifi)why.push('usa Wi-Fi, que este chip não tem');
  if(f.btc&&!c.btc)why.push('usa Bluetooth clássico, só o ESP32 comum tem');
  if(f.ble&&!c.ble)why.push('usa Bluetooth LE, que este chip não tem');
  if(f.dac&&!(c.dacl&&c.dacl.length))why.push('usa saída analógica DAC, que este chip não tem');
  if(f.touch&&!(c.touchl&&c.touchl.length))why.push('usa toque capacitivo, que este chip não tem');
  if(f.cam&&id!=='cam')why.push('precisa da placa ESP32-CAM (a câmera tem fiação própria)');
  if(f.sdmmc&&!c.sdmmc)why.push('usa o cartão em modo SD_MMC (só ESP32 e ESP32-CAM)');
  if(f.hall&&!c.hall)why.push('usa o sensor Hall interno, que este chip não tem');
  if(id==='cam'&&f.wifi&&Object.keys(a.adc).length)why.push('lê entrada analógica junto com Wi-Fi (só dá em pinos que o Wi-Fi bloqueia)');
  if(why.length){res.ok=false;return res}
  var used={},pins=Object.keys(a.pins).map(Number),
    r=function(p){if(p===21&&f.i2c)return 'sda';if(p===22&&f.i2c)return 'scl';if(f.spi&&p===18)return 'sck';if(f.spi&&p===19)return 'miso';if(f.spi&&p===23)return 'mosi';if(a.dac[p])return 'dac';if(a.adc[p])return 'adc';if(a.touch[p])return 'touch';return 'gen'};
  pins.forEach(function(p){role[p]=r(p)});
  var lists={gen:c.gen,adc:c.adc,dac:c.dacl,touch:c.touchl};
  // 1) pinos de função fixa
  pins.forEach(function(p){var rl=role[p];if(c[rl]!==undefined&&{sda:1,scl:1,sck:1,miso:1,mosi:1}[rl]){m[p]=c[rl];used[c[rl]]=1}});
  // 2) mantém o número quando já serve
  pins.forEach(function(p){var rl=role[p];if(m[p]!==undefined)return;var L=lists[rl];if((L.indexOf(p)>=0||(p===0&&id!=='cam'&&rl==='gen'))&&!used[p]){m[p]=p;used[p]=1}});
  // 3) o resto vai para o primeiro pino livre
  pins.forEach(function(p){var rl=role[p];if(m[p]!==undefined)return;var L=lists[rl],t=null;for(var i=0;i<L.length;i++)if(!used[L[i]]){t=L[i];break}
    if(t===null){why.push(rl==='gen'?'precisa de mais pinos do que este chip oferece':'precisa de mais pinos '+({adc:'analógicos',dac:'DAC',touch:'de toque'}[rl])+' do que este chip oferece');return}
    m[p]=t;used[t]=1});
  if(why.length){res.ok=false;return res}
  if(f.serial2&&c.uarts<3)warn.push('Serial2 vira Serial1 (este chip tem '+c.uarts+' UARTs).');
  if(f.i2c&&!f.wireBegin&&!c.defI2C)res.insI2C=true;
  if(f.spi&&!f.spiBegin)res.insSPI=true;
  return res;
}

/* ===== reescreve o código ===== */
var CTOR={DHT:[0],OneWire:[0],Stepper:[1,2,3,4],Adafruit_NeoPixel:[1],TM1637Display:[0,1],LedControl:[0,1,2],MFRC522:[0,1],RF24:[0,1],VS1053:[0,1,2,3],PZEM004Tv30:[1,2],IRrecv:[0],IRsend:[0],MAX6675:[0,1,2],MAX31855:[0,1,2]};
function xcode(code,pl,c){
  var m=pl.map;function P(x){x=+x;return String(m[x]!==undefined?m[x]:x)}
  function numList(s,idx){var parts=s.split(',');for(var i=0;i<parts.length;i++){if(idx&&idx.indexOf(i)<0)continue;if(/^\s*\d+\s*$/.test(parts[i]))parts[i]=parts[i].replace(/\d+/,P)}return parts.join(',')}
  var o=code;
  o=o.replace(FN1,function(s,f,n){return f+'('+s.slice(f.length+1).replace(n,P(n))});
  o=o.replace(/\b(digitalWrite|digitalRead)\(([^,()]*\?\s*)(\d+)(\s*:\s*)(\d+)/g,function(s,f,a,x,b,y){return f+'('+a+P(x)+b+P(y)});
  o=o.replace(/\.attach\(\s*(\d+)/g,function(s,n){return s.replace(n,P(n))});
  o=o.replace(/\b(Wire1?)\.begin\(([^)]*)\)/g,function(s,w,a){return w+'.begin('+numList(a)+')'});
  o=o.replace(/\b(Serial[12])\.begin\(([^)]*)\)/g,function(s,w,a){return w+'.begin('+numList(a,[2,3])+')'});
  o=o.replace(/\bSPI\.begin\(([^)]*)\)/g,function(s,a){return 'SPI.begin('+numList(a)+')'});
  o=o.replace(/\bSD\.begin\(\s*(\d+)/g,function(s,n){return s.replace(n,P(n))});
  o=o.replace(/\bLoRa\.setPins\(([^)]*)\)/g,function(s,a){return 'LoRa.setPins('+numList(a)+')'});
  o=o.replace(/\.(enableReceive|enableTransmit)\(\s*(\d+)/g,function(s,f,n){return s.replace(n,P(n))});
  o=o.replace(/\.(bck_io_num|ws_io_num|data_out_num|data_in_num)(\s*=\s*)(\d+)/g,function(s,k,e,n){return '.'+k+e+P(n)});
  o=o.replace(/\.(pulse_gpio_num|ctrl_gpio_num)(\s*=\s*)(\d+)/g,function(s,k,e,n){return '.'+k+e+P(n)});
  o=o.replace(/GPIO_NUM_(\d+)/g,function(s,n){return 'GPIO_NUM_'+P(n)});
  o=o.replace(/\b(DHT|OneWire|Stepper|Adafruit_NeoPixel|TM1637Display|LedControl|MFRC522|RF24|VS1053|PZEM004Tv30|IRrecv|IRsend|MAX6675|MAX31855)\s+(\w+)\(([^()]*)\)/g,function(s,t,nm,a){return t+' '+nm+'('+numList(a,CTOR[t])+')'});
  o=o.replace(/\b(pinos|pin|pins|led|bt|lin|col|cam|p)(\s*\[\d*\]\s*=\s*)\{([^{}]*)\}/g,function(s,nm,mid,a){return nm+mid+'{'+numList(a)+'}'});
  o=o.replace(/for\s*\(\s*(int|auto)\s+(\w+)\s*:\s*\{([^{}]*)\}\s*\)/g,function(s,t,v,a){return 'for ('+t+' '+v+' : {'+numList(a)+'})'});
  o=o.replace(/\{\s*(\d+)(\s*,\s*")/g,function(s,n,r){return '{'+P(n)+r});
  o=o.replace(/^(#define\s+(?:LED|PIN\w*|BTN|BOTAO|RELE|BUZZER)\s+)(\d+)/gm,function(s,a,n){return a+P(n)});
  o=o.replace(/\b(PIN_\w+|\w+_PIN)(\s*=\s*)(\d+)\b/g,function(s,nm,e,n){return nm+e+P(n)});
  o=o.replace(/\bnew\s+Module\(([^()]*)\)/g,function(s,a){return 'new Module('+numList(a,[0,1,2,3])+')'});
  o=o.replace(/\bsd\.begin\(([^()]*)\)/g,function(s,a){return 'sd.begin('+numList(a)+')'});
  o=o.replace(/(\b\w+\s*\(\s*AccelStepper::\w+\s*,)([^()]*)\)/g,function(s,h,a){return h+numList(a)+')'});
  o=o.replace(/\bAccelStepper\s+(\w+)\(([^()]*)\)/g,function(s,nm,a){return 'AccelStepper '+nm+'('+numList(a,[1,2,3,4])+')'});
  var NOPIN=/(_MS|_US|MS$|TAM|^N$|MAX|MIN|FREQ|LIM|DURACAO|TEMPO|VEL|PASSOS|NOTAS|^mel$|^dur$|^tom$|^seq$|^nt$|^buf$|^ORDEM$|^SENHA$)/i;
  o=o.replace(/\b(\w+)(\s*\[\s*\w*\s*\]\s*=\s*)\{([\d\s,]+)\}/g,function(t,nm,mid,a){if(NOPIN.test(nm))return t;var ps=a.split(',');var hit=0;for(var i=0;i<ps.length;i++){var q=ps[i].trim();if(!/^\d+$/.test(q)||+q>48)return t;if(pl.a.pins[+q])hit++}if(!hit)return t;return nm+mid+'{'+numList(a)+'}'});
  o=o.replace(/\bconst(?:expr)?\s+(?:int|byte|uint8_t|gpio_num_t)\s[^;{}()]*;/g,function(st){
    return st.replace(/(\b([A-Za-z_]\w*)\s*=\s*)(\d+)(?![\w.])/g,function(t,pre,nm,val){
      if(NOPIN.test(nm))return t;
      return (pl.a.pins[+val]&&(+val>1||/PIN|LED|BTN|BOT|BUZ|SENS|REL/i.test(nm)))?pre+P(val):t})});
  o=o.replace(/\{\s*(\d+)(\s*,\s*")/g,function(s,n,r){return '{'+P(n)+r});
  o=o.replace(/^(#define\s+(?:LED|PIN\w*|BTN|BOTAO|RELE|BUZZER)\s+)(\d+)/gm,function(s,a,n){return a+P(n)});
  o=o.replace(/\b(PIN_\w+|\w+_PIN)(\s*=\s*)(\d+)\b/g,function(s,nm,e,n){return nm+e+P(n)});
  o=o.replace(/\bnew\s+Module\(([^()]*)\)/g,function(s,a){return 'new Module('+numList(a,[0,1,2,3])+')'});
  o=o.replace(/\bsd\.begin\(([^()]*)\)/g,function(s,a){return 'sd.begin('+numList(a)+')'});
  o=o.replace(/(\b\w+\s*\(\s*AccelStepper::\w+\s*,)([^()]*)\)/g,function(s,h,a){return h+numList(a)+')'});
  o=o.replace(/\bAccelStepper\s+(\w+)\(([^()]*)\)/g,function(s,nm,a){return 'AccelStepper '+nm+'('+numList(a,[1,2,3,4])+')'});
  o=o.replace(/^[ \t]*(?:static\s+)?(?:const(?:expr)?\s+)?(?:int|byte|uint8_t|gpio_num_t)\s[^;{}()]*(?:\{[^{}]*\}[^;{}()]*)*;/gm,function(st){
    if(/^\s*(?:static\s+)?(?:int|byte|uint8_t)\s+\w+\s*(=|;)/.test(st)&&!/const/.test(st)&&!/\[\w*\]\s*=\s*\{/.test(st))return st;
    return st.replace(/(\b([A-Za-z_]\w*)(?:\[\w*\])?\s*=\s*)(\{[^{}]*\}|\d+)(?![\w.])/g,function(t,pre,nm,val){
      if(/(_MS|_US|MS$|TAM|^N$|MAX|MIN|FREQ|LIM|DURACAO|TEMPO|VEL|PASSOS|NOTAS|^mel$|^dur$|^tom$|^seq$|^nt$)/i.test(nm))return t;
      if(val.charAt(0)==='{'){var inner=val.slice(1,-1),ps=inner.split(',');for(var i=0;i<ps.length;i++){var q=ps[i].trim();if(!/^\d+$/.test(q)||!pl.a.pins[+q])return t}return pre+'{'+numList(inner)+'}'}
      return (pl.a.pins[+val]&&(+val>1||/PIN|LED|BTN|BOT|BUZ|SENS|REL/i.test(nm)))?pre+P(val):t})});
  // toque: T0..T9 viram o número do pino
  o=o.replace(/\bT(\d)\b/g,function(s,k){var p=TOUCH32[+k];if(p===undefined||m[p]===undefined||m[p]===p)return s;return String(m[p])});
  if(c.uarts<3)o=o.replace(/\bSerial2\b/g,'Serial1');
  if(pl.insSPI)o=o.replace(/(void\s+setup\s*\(\s*\)\s*\{)/,'$1 SPI.begin('+c.sck+', '+c.miso+', '+c.mosi+');');
  if(pl.insI2C)o=o.replace(/(void\s+setup\s*\(\s*\)\s*\{)/,'$1 Wire.begin('+c.sda+', '+c.scl+');');
  return o;
}
var ROLEN={sda:'SDA',scl:'SCL',sck:'SCK',miso:'MISO',mosi:'MOSI',dac:'DAC',adc:'analógico',touch:'toque'};
function changed(pl){var o=[];Object.keys(pl.map).forEach(function(k){if(pl.map[k]!==+k)o.push(k+'→'+pl.map[k]+(ROLEN[pl.role[k]]?' ('+ROLEN[pl.role[k]]+')':''))});return o}

function liteCheck(oc,nc,pl){
  var strip=function(c){return c.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'').replace(/"[^"\n]*"/g,'""')};
  oc=strip(oc);nc=strip(nc);
  var has=function(c,p){return new RegExp('(^|[^0-9A-Za-z_.])'+p+'(?![0-9A-Za-z_]|\\.\\d)').test(c)};
  Object.keys(pl.map).forEach(function(k){var p=+k,q=pl.map[k];if(p!==q&&has(oc,p)&&!has(nc,q))pl.review=true});
}
var PIN8='<details class="pin8"><summary>Mapa de pinos do D1 Mini</summary><table><thead><tr><th>Rótulo</th><th>GPIO</th><th>Observação</th></tr></thead><tbody>'
 +[['D0','16','acorda do sono profundo (liga ao RST); sem PWM'],['D1','5','I2C SCL'],['D2','4','I2C SDA'],['D3','0','precisa estar em nível alto ao ligar (botão FLASH)'],['D4','2','LED da placa (aceso em nível baixo); alto ao ligar'],['D5','14','SPI SCK'],['D6','12','SPI MISO'],['D7','13','SPI MOSI'],['D8','15','precisa estar em nível baixo ao ligar'],['A0','ADC','única entrada analógica, de 0 a 3,3 V'],['TX/RX','1/3','USB serial: evite usar']].map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('')+'</tbody></table></details>';
function adapt(d){
  var id=cur(),n=d&&d.n;
  if(!n||!window.PDATA||!window.PDATA[n])return d;
  var key='d'+n+'|'+id;if(cache[key])return cache[key];
  var c=CH[id],pl=plan(n,id),out=d;
  if(d.only==='8266'){
    var o2=Object.assign({},d);
    var note=id==='esp8266'?'<div class="chipnote ok"><b>Projeto feito para o ESP8266</b><p>Os nomes D1, D2, D5… são os rótulos impressos na placa Wemos D1 Mini. O número GPIO aparece entre parênteses.</p>'+PIN8+' <button class="lk" data-chip-open="1">Trocar chip</button></div>':'<div class="chipnote bad"><b>Não roda no '+c.nome+'</b><p>Este projeto foi escrito para o ESP8266 (Wemos D1 Mini). Escolha esse chip ou outro projeto. <button class="lk" data-chip-open="1">Trocar chip</button></p></div>';
    o2.secs=(d.secs||[]).map(function(s2){return s2.k==='lig'?Object.assign({},s2,{h:note+s2.h}):s2});
    cache[key]=o2;return o2}
  var head='<div class="chipnote '+(pl.ok?((pl.warn.length||pl.review)?'warn':'ok'):'bad')+'"><b>'+(pl.ok?'Ajustado para o '+c.nome:'Não roda no '+c.nome)+'</b>';
  if(!pl.ok){head+='<p>Este projeto '+pl.why.join('; ')+'. Use outro chip ou escolha outro projeto.</p>'}
  else{
    var ch=changed(pl);
    head+='<p>'+(id==='esp32'?'Pinos e código como no ESP32 comum.':ch.length?'Pinos trocados: '+ch.join(', ')+'. O código abaixo já está com os números certos.':'Os pinos deste projeto funcionam do mesmo jeito neste chip.')+'</p>';
    pl.warn.forEach(function(w){head+='<p>'+esc(w)+'</p>'});
    if(pl.review)head+='<p>Confira os pinos no código: o ajuste automático pode estar incompleto neste projeto.</p>';
    if(id!=='esp32'&&id!=='cam'&&c.uarts)head+='<p class="sm">Para ver o Monitor Serial pela porta USB nativa, ative <i>USB CDC On Boot</i> no menu Ferramentas.</p>';
    if(id==='cam')head+='<p class="sm">Só 5 pinos livres: 13, 14, 15, 2 e 4. Os pinos 2 e 4 não podem ficar em nível alto ao ligar.</p>'
  }
  head+=' <button class="lk" data-chip-open="1">Trocar chip</button></div>';
  out=Object.assign({},d);
  out.secs=(d.secs||[]).map(function(s){
    var h=s.h;
    if(pl.ok&&id!=='esp32'){
      h=h.replace(/GPIO\s*(\d+(?:\s*\/\s*\d+)*)/g,function(t,nums){return 'GPIO '+nums.split('/').map(function(x){var p=+x.trim();return pl.map[p]!==undefined?pl.map[p]:p}).join('/')});
      if(s.k==='cod'){var mm=h.match(/(<code[^>]*>)([\s\S]*?)(<\/code>)/);if(mm){var nc=xcode(dec(mm[2]),pl,c);liteCheck(dec(mm[2]),nc,pl);var cm='// Ajustado para '+c.nome+(changed(pl).length?' (pinos: '+changed(pl).join(', ')+')':'')+'\n';h=h.replace(mm[0],mm[1]+enc(cm+nc)+mm[3])}}
      if(s.k==='mat')h=h.replace(/ESP32 DevKit/g,c.placa);
      if(s.k==='lig')h=h.replace(/<th>ESP32<\/th>/,'<th>'+c.nome+'</th>');
    }
    if(s.k==='lig')h=head+h;
    return Object.assign({},s,{h:h});
  });
  if(pl.ok&&id!=='esp32')out.placas=(d.placas||'').replace(/ESP32/,c.nome);
  if(pl.ok&&id!=='esp32'&&d.svg){
    out.svg=d.svg.replace(/>(IO|GPIO ?)(\d+)</g,function(t,pre,num){var p=+num;return '>'+pre+(pl.map[p]!==undefined?pl.map[p]:p)+'<'})
      .replace(/>ESP32 DevKit</g,'>'+esc(c.placa)+'<')
      .replace(/>WROOM-32</g,'>'+esc(c.nome.replace(/^ESP32-?/,'')||'WROOM')+'<');
  }
  cache[key]=out;return out;
}
function compat(n){var id=cur();if(!window.PDATA||!window.PDATA[n])return {ok:true};var p=plan(n,id);return {ok:p.ok,why:p.why}}

/* ===== verificação interna: todo pino da tabela aparece no código ===== */
function check(n,id){
  var prev=V.chip;V.chip=id;cache={};
  var d=adapt(window.PDATA[n]),pl=plan(n,id),iss=[];
  if(pl.ok&&id!=='esp32'){
    var strip=function(c){return c.replace(/^\/\/ Ajustado[^\n]*\n/,'').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'').replace(/#[^\n]*/g,function(m){return /^#(define|include)/.test(m)?m:''}).replace(/"[^"\n]*"/g,'""')};
    var oc=strip(codeOf(window.PDATA[n])),nc=strip(codeOf(d));
    var has=function(c,p){return new RegExp('(^|[^0-9A-Za-z_.])'+p+'(?![0-9A-Za-z_]|\\.\\d)').test(c)};
    var vals={};Object.keys(pl.map).forEach(function(k){vals[pl.map[k]]=1});
    Object.keys(pl.map).forEach(function(k){var p=+k,q=pl.map[k];if(has(oc,p)){if(!has(nc,q))iss.push('pino '+p+'→'+q+' não aparece no código');if(q!==p&&!vals[p]&&has(nc,p))iss.push('pino antigo '+p+' ainda no código')}});
  }
  V.chip=prev;cache={};return iss;
}

/* ===== interface ===== */
var ov=null;
function closeOv(){if(ov){ov.remove();ov=null;document.documentElement.classList.remove('chipov')}}
function openOv(html){closeOv();ov=document.createElement('div');ov.className='chipov';ov.innerHTML='<div class="cbox">'+html+'</div>';document.body.appendChild(ov);document.documentElement.classList.add('chipov');return ov}
var _back=window.dossieBack;window.dossieBack=function(){if(ov){closeOv();return true}return _back?_back():false};

function cams(){return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg>'}
function chipCards(sel){
  return ORDER.map(function(id){var c=CH[id];return '<button class="opt'+(sel===id?' on':'')+'" data-pick="'+id+'"><b>'+esc(c.nome)+'</b><span>'+esc(c.sub)+'</span><i class="ctg">'+c.tags.map(function(t){return '<u>'+esc(t)+'</u>'}).join('')+'</i><em>'+esc(c.dica)+'</em></button>'}).join('');
}
function openPicker(){
  var o=openOv('<h2>Qual é o seu chip?</h2><p class="lead">Cada chip tem pinos e recursos diferentes. Escolha o seu e todos os projetos mudam para ele.</p><button class="btn" id="cid">'+cams()+'<span>Identificar por foto</span></button><div class="opts" style="margin-top:14px">'+chipCards(isSet()?cur():'')+'</div><button class="btn ghost" id="cx" style="margin-top:12px">Fechar</button>');
  $('#cid',o).onclick=openIdentify;$('#cx',o).onclick=closeOv;
  $$('[data-pick]',o).forEach(function(b){b.onclick=function(){picked(b.dataset.pick)}});
}
function picked(id){setChip(id);closeOv();A.toast&&A.toast('Chip: '+CH[id].nome);refresh()}
function refresh(){A.render()}

/* ----- identificar por foto (lê o texto do módulo, tudo offline) ----- */
var RULES=[['cam',/ESP-?32-?CAM|AI-?THINKER|OV2640|ESP32CAM|AITHINKER/],['s3',/ESP-?32-?S3|S3-?(WROOM|MINI|WROVER)|ESP32S3/],['s2',/ESP-?32-?S2|S2-?(WROOM|MINI|SOLO|WROVER)|ESP32S2/],['c6',/ESP-?32-?C6|C6-?(WROOM|MINI)|ESP32C6/],['c3',/ESP-?32-?C3|C3-?(MINI|WROOM|12F|FN4)|ESP32C3/],['h2',/ESP-?32-?H2|H2-?MINI|ESP32H2/],['esp32',/ESP-?WROOM-?32|ESP-?32-?WROOM|ESP-?32-?DEVKIT|WROVER-?(B|E|IE)?\b|ESP-?32S\b|ESP32-?D0WD|ESP-?32\b|ESP-?32E\b|WROOM-?32|ESP32/]];
function normText(t){return t.toUpperCase().replace(/[\s_.,:;|]+/g,'').replace(/[‐–—−]/g,'-')}
function match(t){var s=normText(t);
  var o8=s.match(/ESP-?8266(MOD)?|ESP-?12[EFS]?|ESP-?01S?|NODEMCU|ESP-?07|WEMOS|D1MINI|D1-MINI/);if(o8&&!/ESP-?32/.test(s))return {id:'esp8266',txt:o8[0]};
  for(var i=0;i<RULES.length;i++){var m=s.match(RULES[i][1]);if(m)return {id:RULES[i][0],txt:m[0]}}
  return null}
var tessP=null;
function loadTess(){
  if(tessP)return tessP;
  tessP=new Promise(function(ok,no){
    if(window.Tesseract)return ok();
    var s=document.createElement('script');s.src='lib/tess/tesseract.min.js';s.onload=ok;s.onerror=function(){tessP=null;no(new Error('lib'))};document.head.appendChild(s)});
  return tessP}
var worker=null;
function getWorker(prog){
  if(worker)return worker;
  var base=location.href.replace(/[^\/]*$/,'')+'lib/tess/';
  worker=window.Tesseract.createWorker('eng',1,{workerPath:base+'worker.min.js',corePath:base,langPath:base,gzip:false,workerBlobURL:false,cacheMethod:'none',logger:function(m){if(prog&&m.progress!==undefined&&m.status==='recognizing text')prog(m.progress)}}).then(function(w){return w.setParameters({tessedit_pageseg_mode:'11',user_defined_dpi:'200'}).then(function(){return w})});
  worker.catch(function(){worker=null});
  return worker}
function canvasOf(img,max,mode,rot){
  var w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,k=max/Math.max(w,h),cw=Math.round(w*k),ch=Math.round(h*k);
  var c=document.createElement('canvas');
  if(rot){c.width=ch;c.height=cw}else{c.width=cw;c.height=ch}
  var x=c.getContext('2d');x.save();if(rot){x.translate(c.width/2,c.height/2);x.rotate(rot*Math.PI/180);x.drawImage(img,-cw/2,-ch/2,cw,ch)}else x.drawImage(img,0,0,cw,ch);x.restore();
  var id=x.getImageData(0,0,c.width,c.height),d=id.data,hist=new Array(256).fill(0),i,g;
  for(i=0;i<d.length;i+=4){g=(d[i]*0.3+d[i+1]*0.59+d[i+2]*0.11)|0;hist[g]++;d[i]=g}
  var tot=c.width*c.height,lo=0,hi=255,acc=0;
  for(i=0;i<256;i++){acc+=hist[i];if(acc>tot*0.02){lo=i;break}}acc=0;for(i=255;i>=0;i--){acc+=hist[i];if(acc>tot*0.02){hi=i;break}}
  if(hi<=lo)hi=lo+1;
  var thr=0;if(mode==='bin'){var sum=0,sB=0,wB=0,mx=0;for(i=0;i<256;i++)sum+=i*hist[i];for(i=0;i<256;i++){wB+=hist[i];if(!wB)continue;var wF=tot-wB;if(!wF)break;sB+=i*hist[i];var mB=sB/wB,mF=(sum-sB)/wF,bt=wB*wF*(mB-mF)*(mB-mF);if(bt>mx){mx=bt;thr=i}}}
  for(i=0;i<d.length;i+=4){g=d[i];var v=Math.max(0,Math.min(255,(g-lo)*255/(hi-lo)));if(mode==='inv')v=255-v;if(mode==='bin')v=g>thr?255:0;d[i]=d[i+1]=d[i+2]=v}
  x.putImageData(id,0,0);return c}
function loadImg(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){ok({img:im,url:u})};im.onerror=function(){no(new Error('img'))};im.src=u})}

function identifyIntro(msg){
  var o=openOv('<h2>Identifique seu chip</h2><p class="lead">Tire uma foto bem de perto da parte de metal prateada do módulo. O nome do chip vem gravado nela.</p>'+(msg?'<div class="chipnote bad"><b>'+msg+'</b></div>':'')+'<div class="card"><b>Para a foto dar certo</b><p>Chegue a uns 10 cm, com boa luz e sem reflexo. O texto precisa ocupar boa parte da foto. Se for o ESP32-CAM, pegue o lado da placa onde está escrito ESP32-CAM.</p></div><button class="btn" id="ct">'+cams()+' Tirar foto</button><button class="btn ghost" id="cg" style="margin-top:10px">Escolher da galeria</button><button class="btn ghost" id="cl" style="margin-top:10px">Não consigo: escolher na lista</button><button class="lk" id="cx" style="margin:14px auto 0;display:block">Fechar</button>');
  var fin=null;
  function pick(cap){
    if(fin&&fin.parentNode)fin.parentNode.removeChild(fin);
    var i=fin=document.createElement('input');i.type='file';i.accept='image/*';i.hidden=true;
    if(cap)i.setAttribute('capture','environment');
    i.addEventListener('change',function(){var f=i.files&&i.files[0];if(f)run(f)});
    document.body.appendChild(i);i.click()}
  $('#ct',o).onclick=function(){pick(true)};$('#cg',o).onclick=function(){pick(false)};$('#cl',o).onclick=openPicker;$('#cx',o).onclick=closeOv}
function openIdentify(){identifyIntro()}
function run(file){
  var o=openOv('<h2>Lendo a foto…</h2><div class="cprev" id="cpv"></div><div class="cbar"><i id="cb"></i></div><p class="lead" id="cs">Preparando o leitor de texto (funciona sem internet).</p>');
  var bar=$('#cb',o),st=$('#cs',o),step=0,total=5;
  function pg(p){bar.style.width=Math.round(((step+(p||0))/total)*100)+'%'}
  loadImg(file).then(function(im){
    $('#cpv',o).innerHTML='<img src="'+im.url+'" alt="Sua foto">';
    return loadTess().then(function(){st.textContent='Lendo o nome gravado no módulo…';return getWorker(pg)}).then(function(w){
      var plan=[['gray',0],['inv',0],['bin',0],['gray',90],['gray',270]],all='',best=null;
      function next(i){
        if(i>=plan.length)return Promise.resolve();
        step=i;pg(0);
        var cv=canvasOf(im.img,1800,plan[i][0],plan[i][1]);
        return w.recognize(cv).then(function(r){all+=' '+r.data.text;var m=match(all);if(m&&m.id!=='esp32'){best=m;return}if(m&&i>=2){best=m;return}if(i<plan.length-1)return next(i+1);best=m})}
      return next(0).then(function(){return {best:best,text:all,url:im.url}})})
  }).then(function(r){result(r)},function(e){identifyIntro('Não consegui abrir o leitor de texto ('+esc(String(e&&e.message||e).slice(0,120))+'). Escolha o chip pela lista.')});
}
function result(r){
  var b=r.best;
  if(!b){openOv('<h2>Não consegui ler</h2><div class="cprev"><img src="'+r.url+'" alt="Sua foto"></div><p class="lead">O texto do módulo não ficou legível. Tente de novo, mais perto e com a luz vindo de lado, ou escolha na lista.</p><button class="btn" id="ct">Tentar outra foto</button><button class="btn ghost" id="cl" style="margin-top:10px">Escolher na lista</button>');$('#ct').onclick=openIdentify;$('#cl').onclick=openPicker;return}
  var c=CH[b.id],gen=b.id==='esp32'&&!/WROOM|DEVKIT|WROVER|D0WD/.test(normText(r.text));
  var o=openOv('<h2>Parece um '+esc(c.nome)+'</h2><div class="cprev"><img src="'+r.url+'" alt="Sua foto"></div><p class="lead">Li o texto <b>'+esc(b.txt)+'</b> no módulo.'+(gen?' Como só apareceu "ESP32", confira abaixo se é mesmo a placa comum.':'')+'</p><div class="card"><b>'+esc(c.sub)+'</b><p>'+esc(c.dica)+'</p></div><button class="btn" id="ok">É esse, usar o '+esc(c.nome)+'</button><button class="btn ghost" id="no" style="margin-top:10px">Não é esse, escolher na lista</button>');
  $('#ok',o).onclick=function(){picked(b.id)};$('#no',o).onclick=openPicker}

/* ----- faixa no topo da tela inicial ----- */
function bar(){
  var b=document.createElement('div');b.className='chipbar'+(isSet()?' set':'');
  if(isSet()){var c=CH[cur()];b.innerHTML='<div><small>Sua placa</small><b>'+esc(c.nome)+'</b></div><button class="lk" data-chip-open="1">Trocar de placa</button><button class="lk" data-chip-id="1">'+cams()+'</button>'}
  else b.innerHTML='<button class="btn" data-chip-id="1">'+cams()+' Identifique seu chip</button><button class="lk" data-chip-open="1">Escolher na lista</button><p class="sm">Tire uma foto do módulo e eu ajusto todos os projetos para ele.</p>';
  return b}
function inject(){if(!view.firstChild||view.querySelector('.chipbar'))return;if(!view.querySelector('.hd'))return;view.insertBefore(bar(),view.firstChild)}
var R=A.R;
if(R&&R.home){var h0=R.home;R.home=function(){h0.apply(this,arguments);inject()}}
if(R&&R.jornada){var j0=R.jornada;R.jornada=function(){j0.apply(this,arguments);
  $$('[data-bd]',view).forEach(function(b){var o=b.onclick;b.onclick=function(){var m={devkit:'esp32',s3:'s3',c3:'c3'}[b.dataset.bd];if(m)setChip(m);o&&o.apply(this,arguments)}});
  var host=view.querySelector('.opts');if(host&&!view.querySelector('.chipbar')){var x=document.createElement('div');x.className='chipbar';x.innerHTML='<button class="btn" data-chip-id="1">'+cams()+'<span>Identificar por foto</span></button><button class="lk" data-chip-open="1">Ver todos os chips (S2, C6, CAM…)</button>';host.parentNode.insertBefore(x,host)}}}

/* ----- câmera do Mentor sem chave: identifica o chip (offline) ----- */
if(R&&R.ask){var a0=R.ask;R.ask=function(){a0.apply(this,arguments);
  var has='';try{has=localStorage.getItem('dossie.key')||''}catch(e){}
  var cam=view.querySelector('#cam');
  if(cam&&!has){cam.onclick=function(){openIdentify()};cam.setAttribute('aria-label','Identificar o chip por foto')}
  var m=view.querySelector('#msgs');
}}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-chip-open],[data-chip-id]');if(!t)return;e.preventDefault();if(t.hasAttribute('data-chip-id'))openIdentify();else openPicker()},true);


/* ----- botão no palco 3D da tela inicial ----- */
function stageBtn(){
  var st=view.querySelector('.stg');if(!st)return;
  var h1=st.querySelector('.shd h1');if(h1)h1.textContent='Seu '+CH[cur()].nome;
  var go=st.querySelector('#go');if(go){var m=/Ver os (\d+) projetos/.exec(go.textContent);if(m&&m[1]==='0'){go.textContent='Este chip não tem esse poder';go.disabled=true;go.style.opacity='.55'}}
  var el=st.querySelector('.chipstg');
  if(!el){el=document.createElement('div');el.className='chipstg';st.appendChild(el)}
  var k=isSet()?cur():'none';if(el.dataset.k===k)return;el.dataset.k=k;
  if(isSet())el.innerHTML='<button class="glass cs-set" data-chip-open="1"><small>Sua placa</small><b>'+esc(CH[cur()].nome)+'</b><span>Trocar de placa</span></button><button class="glass cs-cam" data-chip-id="1" aria-label="Identificar por foto">'+cams()+'</button>';
  else el.innerHTML='<button class="cs-main" data-chip-id="1">'+cams()+'<span>Identifique seu chip</span></button><button class="glass cs-list" data-chip-open="1">Lista</button>';
}

/* ----- marca projetos que não rodam no chip escolhido ----- */
var raf=0;
function badges(){raf=0;stageBtn();try{rename()}catch(e){}$$('.pc[data-p]',view).forEach(function(p){var id=+p.dataset.p,k=cur()+'|'+id;if(p.dataset.cb===k)return;p.dataset.cb=k;var old=p.querySelector('.nochip');if(old)old.remove();p.classList.remove('nc');var c=compat(id);if(!c.ok){p.classList.add('nc');var s=p.querySelector('.sub');if(s){var x=document.createElement('span');x.className='nochip';x.textContent=' · não roda no '+CH[cur()].nome;s.appendChild(x)}}})}
new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(badges)}).observe(view,{childList:true,subtree:true});

applyFilter();
window.CHIPX={adapt:adapt,compat:compat,plan:plan,check:check,CH:CH,ORDER:ORDER,cur:cur,set:setChip,match:match,openPicker:openPicker,openIdentify:openIdentify};

/* ===== visual e textos próprios de cada chip ===== */
function BD(){return (window.BOARDS&&BOARDS[cur()])||null}
var HPT={ant:'t',mod:'t'};
var OV={
 esp8266:{ant:['A antena','É a área preta com o zigue-zague. Por aqui entra e sai o Wi-Fi. Esta placa não tem Bluetooth.'],
  btn:['Botão RST','Reinicia a placa, como desligar e ligar. O D1 mini grava sozinho: não existe botão BOOT.'],
  tour:{en:['Botão RST','Reinicia a placa, como desligar e ligar de novo.'],boot:['Sem botão BOOT','Esta placa grava sozinha. Você não precisa segurar nenhum botão na hora de gravar.'],antena:['A antena','O zigue-zague no topo é a antena de Wi-Fi. Fica livre, sem nada por cima.'],led:['O LED azul','Fica no pino D4 e acende quando o pino vai a nível baixo. Você vai usá-lo agora.']}},
 mini32:{btn:['Botão RST','Reinicia a placa, como desligar e ligar. Esta placa grava sozinha, sem botão BOOT.'],tour:{en:['Botão RST','Reinicia a placa, como desligar e ligar de novo.'],boot:['Sem botão BOOT','Esta placa grava sozinha. Você não precisa segurar nenhum botão na hora de gravar.'],led:['O LED azul','Fica no pino D4 (GPIO 2) e o seu código pode acendê-lo. Você vai usá-lo agora.']}},
 cam:{usb:['Sem entrada USB','A ESP32-CAM não tem USB. Para gravar, use a base com USB ou um adaptador USB-serial.'],
  btn:['Botão RESET','Reinicia a placa. Para gravar, ligue o pino IO0 ao GND e aperte RESET.'],
  tour:{usb:['Sem entrada USB','Esta placa não tem USB. Use a base de gravação ou um adaptador USB-serial.'],en:['Botão RESET','Reinicia a placa, como desligar e ligar de novo.'],boot:['Pino IO0','Para gravar, ligue o IO0 ao GND e reinicie a placa. Depois de gravar, tire o fio.'],led:['O LED vermelho','É uma luzinha pequena que o seu código pode acender.']}},
 h2:{ant:['A antena','É a área preta com o zigue-zague. Por aqui entra e sai o Bluetooth LE (esta placa não tem Wi-Fi).'],tour:{antena:['A antena','O zigue-zague no topo é a antena de Bluetooth LE. Esta placa não tem Wi-Fi.']}},
 c3:{btn:['Botões RST e BOOT','RST reinicia a placa. BOOT ajuda na hora de gravar o programa.']}
};
var ORIG=null;
function applyBoard(){
  var id=cur(),H=window.HPX,T=window.TOURX,P=window.STAGE&&STAGE.parts;
  if(H&&!ORIG){ORIG={h:H.map(function(x){return {n:x.n,t:x.t,at:x.at.slice(),pw:x.pw.slice()}}),t:(T||[]).map(function(x){return x.slice()}),p:P?P.map(function(x){return {n:x.n,t:x.t,pw:x.pw.slice()}}):null}}
  var B=BD(),o=OV[id]||{};
  if(H&&ORIG){var map={antena:'ant',modulo:'mod',pc:'pc',pb:'pb',usb:'usb',btn:'btn'};
    H.forEach(function(x,i){var f=ORIG.h[i];x.n=f.n;x.t=f.t;x.pw=f.pw.slice();x.at=B&&B.parts[map[x.id]]?B.parts[map[x.id]]:f.at;
      var k=map[x.id];if(o[k]){x.n=o[k][0];x.t=o[k][1]}
      if(id==='esp8266'||id==='h2'){if(x.id==='antena'&&id==='esp8266')x.pw=['wifi']}
      if(!CH[id].ble||!CH[id].wifi){x.pw=x.pw.filter(function(q){return !(q==='ble'&&!CH[id].ble)&&!(q==='wifi'&&!CH[id].wifi)})}})}
  if(P&&ORIG&&ORIG.p){var m2={ant:'ant',mod:'mod',pc:'pc',pb:'pb',usb:'usb',btn:'btn'};
    P.forEach(function(x,i){var f=ORIG.p[i];x.n=f.n;x.t=f.t;var k=m2[x.id];if(o[k]){x.n=o[k][0];x.t=o[k][1]}})}
  if(T&&ORIG){var ids=['antena','chip','usb','en','boot','led','pinos'];
    T.forEach(function(x,i){var f=ORIG.t[i];x[1]=f[1];x[2]=f[2];var t=o.tour&&o.tour[ids[i]];if(t){x[1]=t[0];x[2]=t[1]}})}
}
/* troca o nome do chip nos textos */
var SKIP={PRE:1,CODE:1,SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1};
function rename(){
  var id=cur();if(id==='esp32')return;
  var nm=CH[id].nome,w=document.createTreeWalker(view,NodeFilter.SHOW_TEXT,null),n,list=[];
  while((n=w.nextNode())){var p=n.parentNode;if(!p||SKIP[p.nodeName]||(p.closest&&p.closest('pre,code')))continue;
    var t=n.nodeValue;if(!t||(t.indexOf('ESP32')<0&&t.indexOf('Bluetooth')<0))continue;if(/Dossi[êe]/i.test(t))continue;list.push(n)}
  list.forEach(function(n){var t=n.nodeValue,u=t.replace(/ESP32(?![-\w])(?! mini)/g,nm);
    if(!CH[id].ble)u=u.replace(/Wi-Fi e Bluetooth/g,'Wi-Fi').replace(/Bluetooth e BLE/g,'Wi-Fi');
    if(u!==t)n.nodeValue=u})
}
/* mapa de pinos de cada chip */
var PST={ok:'#16a34a',warn:'#f59e0b',in:'#06b6d4',bad:'#ef4444'},PSN={ok:'Livre',warn:'Cuidado',in:'Só entrada ou analógico',bad:'Evite'};
var P8=[['D0',16,'warn','Sem PWM nem interrupção. Acorda o chip do sono profundo (liga ao RST).','Uso geral'],['D1',5,'ok','Pino livre e seguro.','I²C SCL'],['D2',4,'ok','Pino livre e seguro.','I²C SDA'],['D3',0,'warn','Precisa estar em nível alto ao ligar (é o botão FLASH). Uma chave ligada ao GND impede a gravação.','Uso geral'],['D4',2,'warn','É o LED da placa e acende em nível baixo. Precisa estar em nível alto ao ligar.','LED da placa'],['D5',14,'ok','Pino livre e seguro.','SPI SCK'],['D6',12,'ok','Pino livre e seguro.','SPI MISO'],['D7',13,'ok','Pino livre e seguro.','SPI MOSI'],['D8',15,'warn','Precisa estar em nível baixo ao ligar. A placa já tem um resistor para o GND.','SPI CS'],['A0',17,'in','Única entrada analógica. Aceita de 0 a 3,3 V: mais que isso queima o chip.','ADC (0 a 1023)'],['TX',1,'bad','É a serial do USB. Usar atrapalha a gravação e o monitor serial.','Serial TX'],['RX',3,'bad','É a serial do USB. Usar atrapalha a gravação e o monitor serial.','Serial RX']];
var STRAP={mini32:{5:'Pino de configuração na partida (D8)'},s3:{0:'BOOT: precisa estar em nível alto ao ligar',3:'Pino de configuração na partida',45:'Define a tensão da memória flash',46:'Pino de configuração na partida'},s2:{0:'BOOT: precisa estar em nível alto ao ligar',45:'Define a tensão da memória flash',46:'Pino de configuração na partida'},c3:{2:'Pino de configuração na partida',8:'Pino de configuração (LED em algumas placas)',9:'BOOT: precisa estar em nível alto ao ligar'},c6:{8:'Pino de configuração na partida',9:'BOOT: precisa estar em nível alto ao ligar',15:'Pino de configuração na partida'},h2:{8:'Pino de configuração na partida',9:'BOOT: precisa estar em nível alto ao ligar'},cam:{0:'IO0: em nível baixo ao ligar entra no modo de gravação',2:'Pino de configuração; também usado no cartão SD',12:'Precisa estar em nível baixo ao ligar',15:'Pino de configuração; também usado no cartão SD',13:'Usado pelo cartão SD',14:'Usado pelo cartão SD',4:'Também aciona o flash (LED branco)'}};
function pinList(id){
  if(id==='esp8266')return P8.map(function(r){return {lab:r[0],g:r[1],st:r[2],tx:r[3],fn:r[4]}});
  var c=CH[id],st=STRAP[id]||{},seen={},o=[];
  (c.gen||[]).forEach(function(g){if(seen[g])return;seen[g]=1;
    var adc=(c.adc||[]).indexOf(g)>=0,tc=(c.touchl||[]).indexOf(g)>=0,dc=(c.dacl||[]).indexOf(g)>=0,fn=[];
    if(g===c.sda)fn.push('I²C SDA');if(g===c.scl)fn.push('I²C SCL');if(g===c.sck)fn.push('SPI SCK');if(g===c.miso)fn.push('SPI MISO');if(g===c.mosi)fn.push('SPI MOSI');
    if(adc)fn.push('analógico');if(tc)fn.push('toque');if(dc)fn.push('saída analógica (DAC)');
    o.push({lab:String(g),g:g,st:st[g]?'warn':'ok',tx:st[g]||'Pino livre e seguro.',fn:fn.join(', ')||'Uso geral'})});
  if(id==='mini32'){var LB={26:'D0',18:'D5',19:'D6',23:'D7',5:'D8',22:'D1',21:'D2',17:'D3',16:'D4'};o.forEach(function(p){if(LB[p.g])p.lab=LB[p.g]+' ('+p.g+')'});
    o.push({lab:'A0 (36)',g:36,st:'in',tx:'Só entrada, analógica. Aceita de 0 a 3,3 V.',fn:'ADC'},{lab:'TX',g:1,st:'bad',tx:'É a serial do USB. Usar atrapalha a gravação e o monitor serial.',fn:'Serial TX'},{lab:'RX',g:3,st:'bad',tx:'É a serial do USB. Usar atrapalha a gravação e o monitor serial.',fn:'Serial RX'})}
  return o}
var origPins=null;
function pinsPage(){
  var id=cur(),L=pinList(id),sel=null,used=[],c=CH[id];
  function draw(){
    var h='<div class="card"><b> Mapa de pinos do '+esc(c.nome)+'</b><p style="margin:.3em 0 0;color:var(--mut);font-size:.88em">Toque num pino para ver as regras. Marque os que você já usa para ver conflitos.</p></div>';
    h+='<div class="filters" style="margin-top:10px"><span class="chip btn2" id="cu">Limpar uso</span></div>';
    h+='<div class="pgrid">'+L.map(function(p,i){var u=used.indexOf(i)>=0;return '<button class="pin" data-i="'+i+'" style="border-color:'+PST[p.st]+';color:'+PST[p.st]+(sel===i?';background:var(--card2)':'')+'">'+esc(p.lab)+(u?'<i>✓</i>':'')+'</button>'}).join('')+'</div>';
    h+='<div class="meta" style="margin:6px 0 12px">'+['ok','warn','in','bad'].filter(function(k){return L.some(function(p){return p.st===k})}).map(function(k){return '<span class="chip" style="color:'+PST[k]+';border-color:'+PST[k]+'">'+PSN[k]+'</span>'}).join('')+'</div>';
    if(sel!==null){var p=L[sel];h+='<div class="card" style="border-color:'+PST[p.st]+'"><b>'+(id==='esp8266'?esc(p.lab)+' (GPIO '+(p.g===17?'ADC':p.g)+')':'GPIO '+p.g)+'</b> <span class="chip" style="color:'+PST[p.st]+';border-color:'+PST[p.st]+'">'+PSN[p.st]+'</span><p style="margin:.4em 0">'+esc(p.tx)+'</p><p style="margin:0"><b>Função:</b> '+esc(p.fn)+'</p><button class="btn ghost" id="us" style="margin-top:8px">'+(used.indexOf(sel)>=0?'Tirar dos usados':'Vou usar este')+'</button></div>'}
    if(used.length){var bad=used.map(function(i){return L[i]}).filter(function(p){return p.st==='bad'||p.st==='warn'});h+='<h3>Seu plano ('+used.length+' pinos)</h3>'+(bad.length?bad.map(function(p){return '<div class="card" style="margin-bottom:6px;border-color:'+PST[p.st]+'">'+esc(p.lab)+': '+esc(p.tx)+'</div>'}).join(''):'<div class="card" style="border-color:'+PST.ok+'">Nenhum problema nos pinos escolhidos.</div>')}
    h+='<p style="color:var(--mut);font-size:.8em">'+(id==='esp8266'?'Rótulos D0 a D8 como na placa Wemos D1 Mini. Os pinos GPIO 6 a 11 ligam a memória flash e não aparecem na placa.':'Pinos de uso geral expostos na '+esc(c.placa)+'. Confira o diagrama da sua placa: algumas variações trocam a posição dos pinos.')+'</p>';
    view.innerHTML=h;
    $$('.pin',view).forEach(function(b){b.onclick=function(){sel=+b.dataset.i;draw()}});
    $('#cu',view).onclick=function(){used=[];draw()};
    if($('#us',view))$('#us',view).onclick=function(){var k=used.indexOf(sel);if(k>=0)used.splice(k,1);else used.push(sel);draw()};
    rename();
  }
  draw()}
if(A.R&&A.R.pins){origPins=A.R.pins;A.R.pins=function(){if(cur()==='esp32')return origPins.apply(this,arguments);return pinsPage()}}
CHIPX.img=function(){var B=BD();return B?'img/p_'+B.tex+'.jpg':null};
CHIPX.zn=function(k){var B=BD();return B&&B.zn?B.zn[k]:null};
CHIPX.applyBoard=applyBoard;CHIPX.rename=rename;
applyBoard();
})();

/* ===== aba Jogos ===== */
(function(){var A=window.APP,esc=A.esc,view=A.view,IC=window.IC;
var OLD=[116,123,131,577,578,579,585,326,339,97,188,184,113,114,118,583,551,550,130,647,646,6,167,153,102,276];
var JF={lv:0,q:''};
var BANDS=[[1,2,'Brincadeiras rápidas','Para começar hoje: poucas peças e resultado no mesmo dia.','#22C55E'],[3,3,'Jogos com amigos','Dois ou mais jogadores, sensores e placar.','#F59E0B'],[4,4,'Feira de ciências e festa','Projetos para mostrar e encantar.','#EC4899'],[5,9,'Desafio','Para quem quer ir longe.','#8B5CF6']];
function isJ(p){return p.pw==='jogos'||OLD.indexOf(p.n)>=0}
A.R.jogos=function(){
  var M=A.M;var all=M.projects.filter(isJ);
  var h='<div class="hd"><div><h1>Jogos e diversão</h1><p>'+all.length+' ideias para brincar, competir e divertir.</p></div></div>';
  h+='<div class="seg" id="jf"><button data-l="0" class="'+(!JF.lv?'on':'')+'">Todos</button><button data-l="1" class="'+(JF.lv===1?'on':'')+'">Fácil</button><button data-l="2" class="'+(JF.lv===2?'on':'')+'">Médio</button><button data-l="3" class="'+(JF.lv===3?'on':'')+'">Difícil</button></div>';
  h+='<div class="search"><span class="si">'+IC('search',20)+'</span><input id="jq" placeholder="Buscar jogo" value="'+esc(JF.q)+'" autocomplete="off"></div><div id="jl"></div>';
  view.innerHTML=h;
  document.querySelectorAll('#jf button').forEach(function(b){b.onclick=function(){JF.lv=+b.dataset.l;A.R.jogos()}});
  document.getElementById('jq').oninput=function(){JF.q=this.value;list()};
  list();
  function list(){var el=document.getElementById('jl'),q=A.norm?A.norm(JF.q):JF.q.toLowerCase(),o='';
    var f=all.filter(function(p){if(JF.lv===1&&p.ng>2)return false;if(JF.lv===2&&(p.ng<3||p.ng>3))return false;if(JF.lv===3&&p.ng<4)return false;
      return !q||(A.norm?A.norm(p.t):p.t.toLowerCase()).indexOf(q)>=0});
    if(!f.length)o='<p class="empty">Nenhum jogo encontrado.</p>';
    else if(q||JF.lv){o=f.map(function(p){return A.pcard(p.n)}).join('')}
    else BANDS.forEach(function(b){var ids=f.filter(function(p){return p.ng>=b[0]&&p.ng<=b[1]});if(!ids.length)return;
      o+='<details class="acc2" style="--c:'+b[4]+'" open><summary><span class="ti">'+IC('trophy',20)+'</span><b>'+b[2]+'</b><em>'+ids.length+'</em></summary><div><p class="empty" style="margin:4px 0 8px">'+b[3]+'</p>'+ids.map(function(p){return A.pcard(p.n)}).join('')+'</div></details>'});
    el.innerHTML=o;A.wire(el)}
};
})();
