/* Mini dicionário: na 1ª vez que um termo difícil aparece em cada tela de projeto,
   ganha uma explicação curta entre parênteses. Só na tela; dados e código não mudam. */
(function(){
function W(w){return w.replace(/(^|\|)([a-zà-ÿ])/g,function(m,a,c){return a+'['+c.toUpperCase()+c+']'})}
var E=[
['bibliotecas?','pacote de código pronto, feito por outras pessoas, que ensina a placa a usar uma peça'],
['sensor(?:es)? digita(?:l|is)','sensor que já entrega a medida pronta, em forma de número'],
['monitor serial','a janelinha do computador onde a placa escreve mensagens'],
['relés?','interruptor que a placa liga e desliga, para comandar coisas que usam mais força'],
['MOSFETs?','interruptor eletrônico, rápido e silencioso, para coisas que usam mais força'],
['transistor(?:es)?','pequeno interruptor eletrônico comandado pela placa'],
['optoacopladore?s?','peça que passa o sinal por luz, para separar dois circuitos'],
['OLED','tela pequena e nítida, em que cada pontinho acende sozinho'],
['LDR','sensor de luz: muda conforme a claridade'],
['PIR','sensor que percebe o movimento de pessoas'],
['RFID','leitura de cartões e chaveiros só de aproximar'],
['UID','número único do cartão'],
['BLE','Bluetooth de baixo consumo, bom para bateria'],
['MQTT','jeito de aparelhos trocarem mensagens curtas pela internet'],
['ESP-NOW','as placas conversam direto entre si, sem roteador'],
['NTP','serviço da internet que informa a hora certa'],
['DHCP','o roteador entrega um endereço para a placa sozinho'],
['JSON','formato de texto organizado para trocar informações'],
['API','porta que um site oferece para outros programas pedirem dados'],
['HTTP','a conversa que o navegador faz com os sites'],
['servidor(?: web)?','programa que responde quando alguém pede uma página ou um dado'],
['RTC','relógio que continua contando mesmo com a placa desligada'],
['mDNS','acessar a placa por um nome em vez de números'],
['PID','controle que se corrige sozinho até chegar ao valor desejado'],
['interrupç(?:ão|ões)','a placa para o que está fazendo assim que o botão ou sensor avisa'],
['firmware','o programa gravado dentro da placa'],
['protocolo','combinação de como duas peças conversam'],
['potenciômetros?','botão giratório que varia o valor, como o de volume'],
['buzzer','pequeno alto-falante que apita'],
['servo(?: ?motor(?:es)?)?','motor que gira até um ângulo certo e para'],
['motor(?:es)? de passo','motor que gira em pequenos passos precisos'],
['ponte H','circuito que inverte o sentido de giro do motor'],
['ultrassônico','mede distância mandando um som e esperando o eco'],
['infravermelho','luz invisível, a mesma do controle remoto'],
['acelerômetro','mede inclinação e balanço'],
['giroscópio','mede giro'],
['célula de carga','sensor de peso'],
['Home Assistant','programa gratuito de casa inteligente'],
['deep sleep|sono profundo','modo de economia: a placa dorme e acorda de tempos em tempos'],
['OTA','atualizar a placa pelo Wi-Fi, sem cabo'],
['Arduino IDE','programa gratuito do computador para gravar código na placa'],
['GND','o fio de volta, o negativo'],
['VCC','o fio que leva a energia, o positivo'],
['3V3','saída de 3,3 volts da placa'],
['resistor de apoio','resistor que deixa o fio num estado definido quando ninguém mexe nele'],
['resistor(?:es)?','peça que limita a corrente para não queimar o resto'],
['capacitor(?:es)?','guarda um pouco de energia e suaviza oscilações'],
['diodo','deixa a corrente passar só num sentido'],
['displays?','tela pequena'],
['leitor analógico(?: \\d)?','lê valores que variam aos poucos, como a luz do dia'],
['controle de intensidade','liga e desliga muito rápido para dar mais ou menos força'],
['ligação de 2 fios','dois fios compartilhados por vários aparelhos'],
['ligação serial','conversa pelo fio, um dado depois do outro'],
['ligação de 4 fios','parecida, mais rápida, com 4 fios'],
['ponto de acesso|access point','a placa cria a própria rede Wi-Fi'],
['broker','central que distribui as mensagens'],
['RGB','vermelho, verde e azul misturados para formar qualquer cor'],
['RSSI','força do sinal Wi-Fi'],
['FAT32','formato do cartão de memória'],
['ESP8266','primo mais simples do ESP32'],
['DHT(?:11|22)','sensor de temperatura e umidade'],
['MPU6050','sensor de movimento e inclinação'],
['RC522','leitor de cartões por aproximação'],
['TM1637','display de 4 números'],
['NEO-6M','módulo de GPS'],
['BME280','sensor de temperatura, umidade e pressão do ar'],
['L298N|TB6612','módulo que comanda motores'],
['SG90','servo motor pequeno'],
['HC-SR04','sensor de distância por som'],
['HC-SR501','sensor de movimento'],
['DS18B20','termômetro que aguenta água'],
['INA219','mede corrente e consumo de energia'],
['WS2812B?','LED colorido que se controla um a um'],
['ESP32-CAM','ESP32 com câmera'],
['ADS1115','leitor analógico de maior precisão'],
['SSD1306','tela OLED'],
['HX711','amplificador para o sensor de peso'],
['MAX4466','microfone com amplificador'],
['18650','bateria recarregável cilíndrica'],
['TP4056','carregador de bateria'],
['LiPo','bateria recarregável fina']
];
var src=[];E.forEach(function(e){src.push('('+(/^[A-Z0-9]/.test(e[0])?e[0]:W(e[0]))+')')});
var RX=new RegExp('(?<![\\wÀ-ÿ-])(?:'+src.join('|')+')(?![\\wÀ-ÿ-])','g');
var BAD={PRE:1,CODE:1,SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,H1:1,H2:1,H3:1,H4:1,SUMMARY:1,BUTTON:1,A:1,TD:1,TH:1,LABEL:1,SELECT:1,OPTION:1};
function ok(n){var good=false;
  for(var p=n.parentNode;p&&p!==document.body;p=p.parentNode){
    if(p.nodeType!==1)continue;
    if(BAD[p.nodeName]||(p.namespaceURI&&p.namespaceURI.indexOf('svg')>0))return false;
    var c=p.className;if(typeof c==='string'&&/(^|\s)(gl|pt|pst|chip|chipnote|tag|nav|ph2)(\s|$)/.test(c))return false;
    if(p.nodeName==='P'||p.nodeName==='LI'||(typeof c==='string'&&/(^|\s)rich(\s|$)/.test(c)))good=true}
  return good}
var DEF=new WeakMap();
function run(){
  var pg=document.querySelector('.ph2,.gdt');if(!pg)return;
  var seen=DEF.get(pg);if(!seen){seen={};DEF.set(pg,seen)}
  document.querySelectorAll('.gl[data-k]').forEach(function(s){seen[s.getAttribute('data-k')]=1});
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),a=[],n;
  while(n=w.nextNode())if(n.nodeValue.length>3&&ok(n))a.push(n);
  a.forEach(function(n){
    var t=n.nodeValue,last=0,m,frag=null;RX.lastIndex=0;
    while(m=RX.exec(t)){
      var idx=0;for(var i=1;i<m.length;i++)if(m[i]!==undefined){idx=i-1;break}
      var k=String(idx);if(seen[k])continue;seen[k]=1;
      var rest=t.slice(m.index+m[0].length);
      var nxt=rest;if(!rest.trim()){var nx=n.nextSibling||(n.parentNode&&n.parentNode.nextSibling);nxt=nx?(nx.textContent||''):''}
      if(/^\s*\((?!\s*Projeto)/.test(nxt))continue;
      if(!frag)frag=document.createDocumentFragment();
      var end=m.index+m[0].length;
      frag.appendChild(document.createTextNode(t.slice(last,end)));
      var s=document.createElement('span');s.className='gl';s.setAttribute('data-k',k);
      s.textContent=' ('+E[idx][1]+')';frag.appendChild(s);last=end}
    if(frag){frag.appendChild(document.createTextNode(t.slice(last)));n.parentNode.replaceChild(frag,n)}
  })}
var pend=false;
function sched(){if(pend)return;pend=true;(window.requestAnimationFrame||setTimeout)(function(){pend=false;try{run()}catch(e){}})}
function start(){var st=document.createElement('style');st.textContent='.gl{opacity:.72;font-size:.93em;font-weight:400;font-style:normal}';document.head.appendChild(st);
  setTimeout(function(){sched()},60);new MutationObserver(sched).observe(document.body,{childList:true,subtree:true})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
window.GLOSS=E;
})();
