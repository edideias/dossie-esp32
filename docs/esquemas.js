(function(){
'use strict';
var W={g:'#2b2f36',r:'#e03131',o:'#f08c00',y:'#f2c200',gr:'#2f9e44',b:'#1c7ed6',p:'#9c36b5',w:'#868e96'};
var LC={red:['#ff8787','#e03131'],yellow:['#ffe066','#f2c200'],green:['#8ce99a','#2f9e44']};
function G(bb){return {bx:(bb&&bb.x)||36,n:(bb&&bb.n)||14}}
function hole(g,c,h,r){var x=g.bx+(c-1)*22,y=h==='T'?184+11*r:252+11*r;return [x,y]}
function rail(g,s,c){return [g.bx+(c-1)*22,s==='+'?146:158]}
function pinPos(sc,name){var i=sc.pins.indexOf(name),k=sc.pins.length;return [k===1?180:40+i*(280/(k-1)),68]}
function mod(sc,id){var r;sc.steps.forEach(function(st){(st.add||[]).forEach(function(e){if(e.m&&e.m.id===id)r=e.m})});return r}
function ptOf(sc,g,s){
  var a=s.split(':');
  if(a[0]==='p')return pinPos(sc,a[1]);
  if(a[0]==='h'){var q=a[1].split(',');return hole(g,+q[0],q[1],+q[2])}
  if(a[0]==='r'){return rail(g,a[1],+a[2])}
  if(a[0]==='m'){var m=mod(sc,a[1]),i=+a[2];return [m.x+(i+.5)*m.w/m.pins.length,(m.y||150)-4]}
}
function wire(p,q,c,nw){
  var d=(q[1]-p[1]);
  return '<g class="'+(nw?'nw':'')+'"><path d="M'+p[0]+' '+p[1]+'C'+p[0]+' '+(p[1]+d*.55)+' '+q[0]+' '+(q[1]-d*.45)+' '+q[0]+' '+q[1]+'" fill="none" stroke="'+c+'" stroke-width="3.2" stroke-linecap="round"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.6" fill="'+c+'"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.6" fill="'+c+'"/></g>';
}
function res(a,b,band,nw){
  var y=a[1],x1=Math.min(a[0],b[0]),x2=Math.max(a[0],b[0]),m=(x1+x2)/2,bd={330:['#f08c00','#f08c00','#7a4a1d'],'10k':['#7a4a1d','#222','#f08c00'],100:['#7a4a1d','#222','#7a4a1d']}[band]||['#f08c00','#f08c00','#7a4a1d'];
  var s='<g class="'+(nw?'nw':'')+'"><path d="M'+x1+' '+y+'H'+x2+'" stroke="#9aa0a6" stroke-width="2"/><rect x="'+(m-16)+'" y="'+(y-5.5)+'" width="32" height="11" rx="5" fill="#e8d3a8" stroke="#a88c5a" stroke-width=".8"/>';
  [-8,-2,4].forEach(function(o,i){s+='<rect x="'+(m+o)+'" y="'+(y-5.5)+'" width="3" height="11" fill="'+bd[i]+'"/>'});
  return s+'<circle cx="'+x1+'" cy="'+y+'" r="2.6" fill="#555"/><circle cx="'+x2+'" cy="'+y+'" r="2.6" fill="#555"/></g>';
}
function led(a,k,col,nw){
  var c=LC[col]||LC.red,cx=(a[0]+k[0])/2,by=a[1]-5;
  return '<g class="'+(nw?'nw':'')+'"><path d="M'+a[0]+' '+a[1]+'V'+(by-2)+'M'+k[0]+' '+k[1]+'V'+(by+2)+'" stroke="#9aa0a6" stroke-width="2.2"/><path d="M'+(cx-9.5)+' '+by+'V'+(by-8)+'a9.5 9.5 0 0 1 19 0V'+by+'Z" fill="'+c[0]+'" stroke="'+c[1]+'" stroke-width="1.6"/><text x="'+(a[0])+'" y="'+(by+13)+'" font-size="10" font-weight="700" fill="#c92a2a" text-anchor="middle">+</text><text x="'+k[0]+'" y="'+(by+13)+'" font-size="11" font-weight="700" fill="#1c7ed6" text-anchor="middle">−</text></g>';
}
function ldr(a,b,nw){
  var cx=(a[0]+b[0])/2,cy=a[1]-13;
  return '<g class="'+(nw?'nw':'')+'"><path d="M'+a[0]+' '+a[1]+'V'+(cy+4)+'M'+b[0]+' '+b[1]+'V'+(cy+4)+'" stroke="#9aa0a6" stroke-width="2.2"/><circle cx="'+cx+'" cy="'+cy+'" r="9.5" fill="#e8c78a" stroke="#a07a35" stroke-width="1.4"/><path d="M'+(cx-6)+' '+(cy-2.5)+'q3-4 6 0t6 0M'+(cx-6)+' '+(cy+2.5)+'q3-4 6 0t6 0" fill="none" stroke="#7a5a1d" stroke-width="1.3"/></g>';
}
function btn(g,c,nw){
  var a=hole(g,c,'T',4),b=hole(g,c+2,'B',0);
  return '<g class="'+(nw?'nw':'')+'"><rect x="'+(a[0]-8)+'" y="'+(a[1]-6)+'" width="'+(b[0]-a[0]+16)+'" height="'+(b[1]-a[1]+12)+'" rx="5" fill="#495057"/><circle cx="'+((a[0]+b[0])/2)+'" cy="'+((a[1]+b[1])/2)+'" r="7.5" fill="#e03131" stroke="#a61e1e"/></g>';
}
function board(sc){
  var s='<rect x="10" y="6" width="340" height="46" rx="8" fill="#0e4a57"/><rect x="10" y="20" width="9" height="18" rx="2" fill="#b7bdc5"/><rect x="30" y="14" width="52" height="30" rx="4" fill="#111827"/><text x="56" y="33" font-size="9" fill="#9fd" text-anchor="middle" font-weight="700">'+(sc.board||'ESP32')+'</text><text x="14" y="49" font-size="7" fill="#9bd">USB</text>';
  var DM={14:'D5',12:'D6',13:'D7',4:'D2',5:'D1',16:'D0',0:'D3',2:'D4',15:'D8'};sc.pins.forEach(function(n){var p=pinPos(sc,n);var lbl=n.replace('GPIO','GPIO ');if(/8266|D1/i.test(sc.board||'')){var mm=n.match(/^GPIO(\d+)$/);if(mm&&DM[mm[1]]!==undefined)lbl=DM[mm[1]]+' · '+mm[1]}var tw=Math.min(48,280/Math.max(sc.pins.length-1,1)-3);s+='<rect x="'+(p[0]-tw/2)+'" y="52" width="'+tw+'" height="16" rx="8" fill="#ffc53d" stroke="#b8860b"/><text x="'+p[0]+'" y="63.2" font-size="'+(sc.pins.length>6?7:8.5)+'" font-weight="800" fill="#4a3300" text-anchor="middle">'+lbl+'</text>'});
  return s;
}
function bbDraw(sc){
  var g=G(sc.bb),w=g.n*22+16,s='<rect x="'+(g.bx-14)+'" y="136" width="'+w+'" height="172" rx="8" fill="#f1f3f5" stroke="#ced4da"/>';
  s+='<path d="M'+(g.bx-8)+' 146H'+(g.bx+(g.n-1)*22+8)+'" stroke="#fa5252" stroke-width="1.6"/><path d="M'+(g.bx-8)+' 158H'+(g.bx+(g.n-1)*22+8)+'" stroke="#339af0" stroke-width="1.6"/>';
  s+='<text x="'+(g.bx-10)+'" y="153" font-size="9" font-weight="800" fill="#e03131">+</text><text x="'+(g.bx-10)+'" y="165" font-size="10" font-weight="800" fill="#1c7ed6">−</text>';
  for(var c=1;c<=g.n;c++){
    [146,158].forEach(function(y){s+='<circle cx="'+(g.bx+(c-1)*22)+'" cy="'+(y+0)+'" r="0"/>'});
    for(var r=0;r<5;r++){var a=hole(g,c,'T',r),b=hole(g,c,'B',r);s+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="2.3" fill="#adb5bd"/><circle cx="'+b[0]+'" cy="'+b[1]+'" r="2.3" fill="#adb5bd"/>'}
    s+='<text x="'+(g.bx+(c-1)*22)+'" y="243" font-size="8" fill="#868e96" text-anchor="middle">'+c+'</text>';
  }
  return s;
}
function partOf(m){var n=m.name||'';if(!window.PECAS)return '';if(m.free&&PECAS.kind(n)==='mod')return PECAS.inner('pin');var k=/^gnd|terra/i.test(n)?'cab':/toque|área/i.test(n)?'cab':/^\s*[\d,]+ ?kΩ/i.test(n)?'res':PECAS.kind(n);var o;if(k==='led')o=(m.c==='#c9a200'?'yellow':m.c==='#2b8a3e'?'green':'red');if(k==='res')o=/100 ?k/i.test(n)?'100k':/10 ?k/i.test(n)?'10k':/\b2 ?k/i.test(n)?'2k':/\b1 ?k/i.test(n)?'1k':'330';return PECAS.inner(k,o)}
function modDraw(m,nw){
  var Y=m.y||150,H=Math.max(m.h||0,84),cx=m.x+m.w/2,sc=Math.min(.55,(m.w-8)/100),pw=100*sc;
  var s='<g class="'+(nw?'nw':'')+'"><rect x="'+m.x+'" y="'+Y+'" width="'+m.w+'" height="'+H+'" rx="9" fill="#fff" stroke="'+(m.c||'#1f3b73')+'" stroke-width="2"/>';
  s+='<g transform="translate('+(cx-pw/2)+' '+(Y+22)+') scale('+sc+')">'+partOf(m)+'</g>';
  var nl=wrapTxt(String(m.name),Math.max(8,Math.floor(m.w/4.6)));nl.forEach(function(t,k){s+='<text x="'+cx+'" y="'+(Y+H-6-(nl.length-1-k)*10)+'" font-size="8.5" font-weight="800" fill="#343a40" text-anchor="middle">'+t+'</text>'});
  m.pins.forEach(function(p,i){var x=m.x+(i+.5)*m.w/m.pins.length;s+='<rect x="'+(x-5)+'" y="'+(Y-4)+'" width="10" height="12" rx="2" fill="#ffc53d"/><text x="'+x+'" y="'+(Y+18)+'" font-size="7.5" font-weight="800" fill="#495057" text-anchor="middle">'+p+'</text>'});
  return s+'</g>';
}
function render(sc,upTo){
 var st0=0;sc.steps.forEach(function(st,i){if(i<=upTo&&st.restart)st0=i});if(st0>0){var ps=sc.steps[st0].pins;sc={pins:ps||sc.pins,bb:null,board:sc.board,steps:sc.steps.map(function(st,i){return i<st0?{t:st.t,add:[]}:st})}}
  var g=G(sc.bb),h=sc.bb?316:250;sc.steps.forEach(function(st){(st.add||[]).forEach(function(e){if(e.m&&!sc.bb)h=Math.max(h,(e.m.y||150)+Math.max(e.m.h||0,84)+14)})});
  var s='<svg viewBox="0 0 360 '+h+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de ligação">'+(window.PECAS?PECAS.defs:'')+'<style>.nw{filter:drop-shadow(0 0 3px #ff7a00)}.nw>*{stroke-opacity:1}</style>'+board(sc);
  if(sc.bb)s+=bbDraw(sc);
  sc.steps.forEach(function(st,i){
    if(i>upTo)return;var nw=i===upTo;
    (st.add||[]).forEach(function(e){
      if(e.m)s+=modDraw(e.m,nw);
    });
  });
  sc.steps.forEach(function(st,i){
    if(i>upTo)return;var nw=i===upTo;
    (st.add||[]).forEach(function(e){
      if(e.res)s+=res(ptOf(sc,g,'h:'+e.res[0]),ptOf(sc,g,'h:'+e.res[1]),e.band,nw);
      if(e.led)s+=led(ptOf(sc,g,'h:'+e.led[0]),ptOf(sc,g,'h:'+e.led[1]),e.col,nw);
      if(e.ldr)s+=ldr(ptOf(sc,g,'h:'+e.ldr[0]),ptOf(sc,g,'h:'+e.ldr[1]),nw);
      if(e.btn)s+=btn(g,e.btn,nw);
    });
  });
  sc.steps.forEach(function(st,i){
    if(i>upTo)return;var nw=i===upTo;
    (st.add||[]).forEach(function(e){if(e.w)s+=wire(ptOf(sc,g,e.w[0]),ptOf(sc,g,e.w[1]),W[e.c]||e.c,nw)});
  });
  return s+'</svg>';
}
function ledGroup(wc,a,k,pin,col){return [{res:[wc+',T,4',a+',T,4'],band:330},{led:[a+',T,2',k+',T,2'],col:col},{w:['p:'+pin,'h:'+wc+',T,0'],c:col==='red'?'r':col==='yellow'?'y':'gr'},{w:['h:'+k+',T,0','r:-:'+k],c:'g'}]}
var L='Monte o LED ';
var S={};
S[1]={pins:['GPIO25','GPIO26','GPIO27','GND'],bb:{},steps:[
 {t:'Ligue o pino GND da placa ao trilho azul (−) da protoboard com um fio preto. Esse trilho vai ser o GND de todo o circuito.',add:[{w:['p:GND','r:-:1'],c:'g'}]},
 {t:'LED vermelho: perna <strong>comprida (+)</strong> na coluna 2 e perna <strong>curta (−)</strong> na coluna 3. Resistor de 330 Ω entre as colunas 1 e 2. Fio do GPIO 25 na coluna 1 e fio da coluna 3 ao trilho azul.',add:ledGroup(1,2,3,'GPIO25','red')},
 {t:'LED amarelo, do mesmo jeito: resistor entre as colunas 5 e 6, LED nas colunas 6 (+) e 7 (−), fio do GPIO 26 na coluna 5 e fio da coluna 7 ao trilho azul.',add:ledGroup(5,6,7,'GPIO26','yellow')},
 {t:'LED verde: resistor entre as colunas 9 e 10, LED nas colunas 10 (+) e 11 (−), fio do GPIO 27 na coluna 9 e fio da coluna 11 ao trilho azul.',add:ledGroup(9,10,11,'GPIO27','green')},
 {t:'Confira: em cada LED, a perna comprida fica do lado do resistor, e a perna curta do lado do fio que vai ao trilho azul. Se algum estiver ao contrário, tire e vire o LED.',add:[]}]};
function LB(id,x,col){return {m:{id:id,x:x,w:96,name:'LED + resistor 330 Ω',pins:['+ (longa)','− (curta)'],c:col||'#c92a2a'}}}
S[2]={pins:['GND','GPIO27','GPIO26'],steps:[
 {t:'Botão: um lado vai no GPIO 27 e o outro no GND. Não importa qual é qual. Não precisa de resistor, a placa tem um interno.',add:[{m:{id:'bt',x:20,w:110,name:'Botão',pins:['Lado A','Lado B'],c:'#495057'}},{w:['p:GPIO27','m:bt:0'],c:'b'},{w:['p:GND','m:bt:1'],c:'g'}]},
 {t:'LED com resistor de 330 Ω: a perna comprida (+) vai no GPIO 26 e a perna curta (−) no GND.',add:[LB('ld',240),{w:['p:GPIO26','m:ld:0'],c:'r'},{w:['p:GND','m:ld:1'],c:'g'}]}]};
S[7]={pins:['3V3','GND','GPIO35','GPIO18'],steps:[
 {t:'Sensor de luz (LDR): uma perna no 3V3 e a outra no GPIO 35. Ele não tem lado certo.',add:[{m:{id:'ld1',x:10,w:100,name:'LDR',pins:['Perna A','Perna B'],c:'#a07a35'}},{w:['p:3V3','m:ld1:0'],c:'r'},{w:['p:GPIO35','m:ld1:1'],c:'o'}]},
 {t:'Resistor de 10 kΩ: uma ponta no GPIO 35 (junto com o LDR) e a outra no GND.',add:[{m:{id:'rs',x:120,w:100,name:'Resistor 10 kΩ',pins:['Ponta A','Ponta B'],c:'#7a4a1d'}},{w:['p:GPIO35','m:rs:0'],c:'o'},{w:['p:GND','m:rs:1'],c:'g'}]},
 {t:'LED da luz noturna com resistor de 330 Ω: perna comprida (+) no GPIO 18 e perna curta (−) no GND.',add:[LB('ld2',244,'#c9a200'),{w:['p:GPIO18','m:ld2:0'],c:'y'},{w:['p:GND','m:ld2:1'],c:'g'}]}]};
S[10]={pins:['GPIO26','GND'],steps:[
 {t:'Se preferir, nem monte nada: o servidor pode usar o LED que já vem na placa (GPIO 2). Para usar um LED externo, ligue a perna comprida (+) com o resistor de 330 Ω ao GPIO 26 e a curta (−) ao GND.',add:[LB('ld',130),{w:['p:GPIO26','m:ld:0'],c:'r'},{w:['p:GND','m:ld:1'],c:'g'}]}]};
S[3]={pins:['GPIO18','GND','3V3','GPIO34'],steps:[
 {t:'LED com resistor de 330 Ω: a perna comprida (+) vai no GPIO 18 e a curta (−) no GND.',add:[LB('ld',10),{w:['p:GPIO18','m:ld:0'],c:'r'},{w:['p:GND','m:ld:1'],c:'g'}]},
 {t:'Potenciômetro: as pernas das pontas vão no 3V3 e no GND (a ordem só inverte o sentido do giro). A perna do meio vai no GPIO 34.',add:[{m:{id:'pot',x:190,w:150,name:'Potenciômetro',pins:['Ponta','Meio','Ponta'],c:'#7048e8'}},{w:['p:3V3','m:pot:0'],c:'r'},{w:['p:GPIO34','m:pot:1'],c:'o'},{w:['p:GND','m:pot:2'],c:'g'}]}]};
S[4]={pins:['3V3','GPIO4','GND'],mods:[{id:'dht',x:110,w:140}],steps:[
 {t:'Sensor DHT22: ligue o 3V3 em VCC (+), o GPIO 4 em DATA (OUT) e o GND em GND (−). Leia os nomes impressos no seu sensor. Se ele tiver 4 pernas, a terceira não é usada; sem placa, ligue um resistor de 10 kΩ entre VCC e DATA.',add:[{m:{id:'dht',x:110,w:140,name:'Sensor DHT22',pins:['VCC (+)','DATA','GND (−)'],c:'#1c7ed6'}},{w:['p:3V3','m:dht:0'],c:'r'},{w:['p:GPIO4','m:dht:1'],c:'o'},{w:['p:GND','m:dht:2'],c:'g'}]}]};
S[5]={pins:['GND','3V3','GPIO22','GPIO21'],mods:[{id:'oled',x:90,w:180}],steps:[
 {t:'Display OLED: ligue GND em GND, 3V3 em VCC, GPIO 22 em SCL e GPIO 21 em SDA. A ordem dos pinos muda de um display para outro, então siga sempre os nomes impressos.',add:[{m:{id:'oled',x:90,w:180,name:'Display OLED',pins:['GND','VCC','SCL','SDA'],c:'#212529'}},{w:['p:GND','m:oled:0'],c:'g'},{w:['p:3V3','m:oled:1'],c:'r'},{w:['p:GPIO22','m:oled:2'],c:'y'},{w:['p:GPIO21','m:oled:3'],c:'b'}]}]};
function MD(id,x,w,y,name,pins,c){var m={id:id,x:x,w:w,name:name,pins:pins,c:c||'#1c7ed6'};if(y)m.y=y;return {m:m}}
function BME(id,x,w,y){return MD(id,x,w,y,'Sensor BME280',['VCC','GND','SCL','SDA'],'#1c7ed6')}
function bmeW(id,v,g,sc,sd){return [{w:['p:'+v,'m:'+id+':0'],c:'r'},{w:['p:'+g,'m:'+id+':1'],c:'g'},{w:['p:'+sc,'m:'+id+':2'],c:'y'},{w:['p:'+sd,'m:'+id+':3'],c:'b'}]}
function DIV(id1,id2,x,y,pin,top,topId,topIdx,gnd){return [MD(id1,x,90,y,'Resistor 100 kΩ',['Ponta A','Ponta B'],'#7a4a1d'),MD(id2,x+100,90,y,'Resistor 100 kΩ',['Ponta A','Ponta B'],'#7a4a1d')]}
var BMET='Sensor BME280: VCC no 3V3, GND no GND, SDA no GPIO 21 e SCL no GPIO 22. Siga os nomes impressos no módulo.';
S[16]={pins:['3V3','GND','GPIO21','GPIO22','GPIO26'],steps:[
 {t:BMET,add:[BME('bm',10,200)].concat(bmeW('bm','3V3','GND','GPIO22','GPIO21'))},
 {t:'LED com resistor de 330 Ω: perna comprida (+) no GPIO 26 e perna curta (−) no GND.',add:[LB('ld',230),{w:['p:GPIO26','m:ld:0'],c:'o'},{w:['p:GND','m:ld:1'],c:'g'}]}]};
S[17]={pins:['3V3','GND','GPIO21','GPIO22','GPIO26','GPIO27'],steps:[
 {t:BMET,add:[BME('bm',10,200)].concat(bmeW('bm','3V3','GND','GPIO22','GPIO21'))},
 {t:'Relé: o pino de sinal (IN) vai no GPIO 26 e o GND do módulo no GND. Ligue o VCC do módulo como a etiqueta dele pede (a maioria usa 5 V). A carga (lâmpada, bomba) vai nos contatos do relé, com fonte própria.',add:[MD('rl',6,120,275,'Módulo relé',['IN','GND'],'#2b8a3e'),{w:['p:GPIO26','m:rl:0'],c:'o'},{w:['p:GND','m:rl:1'],c:'g'}]},
 {t:'Botão: um lado no GPIO 27 e o outro no GND. Não precisa de resistor, a placa tem um interno.',add:[MD('bt',150,110,275,'Botão',['Lado A','Lado B'],'#495057'),{w:['p:GPIO27','m:bt:0'],c:'b'},{w:['p:GND','m:bt:1'],c:'g'}]}]};
S[24]={pins:['3V3','GND','GPIO21','GPIO22','GPIO26'],steps:[
 {t:'LED com resistor de 330 Ω: perna comprida (+) no GPIO 26 e perna curta (−) no GND. Se preferir controlar um aparelho, troque o LED por um módulo de relé com o sinal (IN) no GPIO 26.',add:[LB('ld',10),{w:['p:GPIO26','m:ld:0'],c:'o'},{w:['p:GND','m:ld:1'],c:'g'}]},
 {t:'Opcional: sensor BME280 no GPIO 21 (SDA) e GPIO 22 (SCL), VCC no 3V3 e GND no GND.',add:[BME('bm',120,200)].concat(bmeW('bm','3V3','GND','GPIO22','GPIO21'))}]};
S[29]={pins:['3V3','GND','GPIO27','GPIO34'],steps:[
 {t:'Placa transmissora, botão: um lado no GPIO 27 e o outro no GND.',add:[MD('bt',6,110,150,'Botão',['Lado A','Lado B'],'#495057'),{w:['p:GPIO27','m:bt:0'],c:'b'},{w:['p:GND','m:bt:1'],c:'g'}]},
 {t:'Placa transmissora, potenciômetro: uma ponta no 3V3, a outra no GND e a perna do meio no GPIO 34.',add:[MD('pt',130,150,150,'Potenciômetro',['Ponta','Meio','Ponta'],'#7048e8'),{w:['p:3V3','m:pt:0'],c:'r'},{w:['p:GPIO34','m:pt:1'],c:'y'},{w:['p:GND','m:pt:2'],c:'g'}]},
 {restart:1,pins:['GPIO18','GND'],t:'Agora o segundo ESP32, o receptor: LED com resistor de 330 Ω, perna comprida (+) no GPIO 18 e perna curta (−) no GND.',add:[LB('ld',130),{w:['p:GPIO18','m:ld:0'],c:'o'},{w:['p:GND','m:ld:1'],c:'g'}]}]};
var LORA=['3V3','GND','GPIO5','GPIO14','GPIO18','GPIO19','GPIO23','GPIO26'];
function loraAdd(){return [MD('lr',6,250,150,'Módulo LoRa',['VCC','GND','SCK','MISO','MOSI','NSS','RST','DIO0'],'#c2255c'),{w:['p:3V3','m:lr:0'],c:'r'},{w:['p:GND','m:lr:1'],c:'g'},{w:['p:GPIO18','m:lr:2'],c:'y'},{w:['p:GPIO19','m:lr:3'],c:'gr'},{w:['p:GPIO23','m:lr:4'],c:'b'},{w:['p:GPIO5','m:lr:5'],c:'o'},{w:['p:GPIO14','m:lr:6'],c:'p'},{w:['p:GPIO26','m:lr:7'],c:'w'}]}
var LORAT='Módulo LoRa: VCC no 3V3 (ponha um capacitor de 100 µF perto, entre VCC e GND), GND no GND, SCK no GPIO 18, MISO no GPIO 19, MOSI no GPIO 23, NSS no GPIO 5, RST no GPIO 14 e DIO0 no GPIO 26.';
S[35]={pins:LORA.concat(['GPIO21','GPIO22']),steps:[
 {t:'Nó sensor, módulo LoRa: '+LORAT.slice(13),add:loraAdd()},
 {t:'Nó sensor, BME280: VCC no 3V3, GND no GND, SDA no GPIO 21 e SCL no GPIO 22.',add:[BME('bm',6,170,270)].concat(bmeW('bm','3V3','GND','GPIO22','GPIO21'))},
 {restart:1,pins:LORA,t:'Agora o gateway (o outro ESP32 com LoRa): a ligação do módulo é a mesma do nó sensor. Ele não leva BME280.',add:loraAdd()}]};
S[37]={pins:['GPIO26','GND','GPIO27'],steps:[
 {t:'Em cada placa: LED com resistor de 330 Ω, perna comprida (+) no GPIO 26 e perna curta (−) no GND. Também dá para usar o LED que já vem na placa (GPIO 2) e não montar nada.',add:[LB('ld',10),{w:['p:GPIO26','m:ld:0'],c:'o'},{w:['p:GND','m:ld:1'],c:'g'}]},
 {t:'Em um dos nós: botão com um lado no GPIO 27 e o outro no GND.',add:[MD('bt',140,110,150,'Botão',['Lado A','Lado B'],'#495057'),{w:['p:GPIO27','m:bt:0'],c:'b'},{w:['p:GND','m:bt:1'],c:'g'}]}]};
S[39]={pins:['GPIO4','GND'],steps:[
 {t:'LED com resistor de 330 Ω: perna comprida (+) no GPIO 4 e perna curta (−) no GND. Se preferir, use o LED RGB que já vem na placa (GPIO 8) e não monte nada.',add:[LB('ld',130),{w:['p:GPIO4','m:ld:0'],c:'o'},{w:['p:GND','m:ld:1'],c:'g'}]}]};
S[46]={pins:['3V3','GND','GPIO4','GPIO5','GPIO6','GPIO26'],steps:[
 {t:'Microfone INMP441: VDD no 3V3, GND no GND e também o L/R no GND, SCK no GPIO 4, WS no GPIO 5 e SD no GPIO 6.',add:[MD('mic',6,240,150,'Microfone INMP441',['VDD','GND','L/R','SCK','WS','SD'],'#1c7ed6'),{w:['p:3V3','m:mic:0'],c:'r'},{w:['p:GND','m:mic:1'],c:'g'},{w:['p:GND','m:mic:2'],c:'g'},{w:['p:GPIO4','m:mic:3'],c:'y'},{w:['p:GPIO5','m:mic:4'],c:'b'},{w:['p:GPIO6','m:mic:5'],c:'o'}]},
 {t:'LED com resistor de 330 Ω (ou módulo de relé com o sinal IN): perna comprida (+) no GPIO 26 e perna curta (−) no GND.',add:[LB('ld',260,'#c92a2a'),{w:['p:GPIO26','m:ld:0'],c:'gr'},{w:['p:GND','m:ld:1'],c:'g'}]}]};
function LDRS(pin){return [MD('ls',6,150,150,'Sensor de luz (fototransistor)',['Perna A','Perna B'],'#a07a35'),MD('r10',170,150,150,'Resistor 10 kΩ',['Ponta A','Ponta B'],'#7a4a1d'),{w:['p:3V3','m:ls:0'],c:'r'},{w:['p:'+pin,'m:ls:1'],c:'o'},{w:['m:ls:1','m:r10:0'],c:'o'},{w:['p:GND','m:r10:1'],c:'g'}]}
var LDT='Agora o segundo ESP32, o receptor: o sensor de luz (fototransistor) com uma perna no 3V3 e a outra no GPIO 34, e um resistor de 10 kΩ entre o GPIO 34 e o GND. Se não responder, inverta as pernas do sensor.';
var TXT='Transmissor: GPIO 4, resistor de 220 Ω, LED (perna comprida +) e GND. Aponte o LED para o sensor, a 10 a 50 cm, com pouca luz ambiente.';
S[67]={pins:['GPIO4','GND'],steps:[
 {t:TXT,add:[MD('ld',130,100,150,'LED + resistor 220 Ω',['+ (longa)','− (curta)'],'#c92a2a'),{w:['p:GPIO4','m:ld:0'],c:'o'},{w:['p:GND','m:ld:1'],c:'g'}]},
 {restart:1,pins:['3V3','GND','GPIO34'],t:LDT,add:LDRS('GPIO34')}]};
S[69]={pins:['GPIO4','GND'],steps:[
 {t:TXT+' Um tubo escuro (canudo preto) em volta ajuda a direcionar a luz.',add:[MD('ld',130,100,150,'LED + resistor 220 Ω',['+ (longa)','− (curta)'],'#c92a2a'),{w:['p:GPIO4','m:ld:0'],c:'o'},{w:['p:GND','m:ld:1'],c:'g'}]},
 {restart:1,pins:['3V3','GND','GPIO34'],t:LDT,add:LDRS('GPIO34')}]};
function BATD(pin,txt){return {t:txt,add:[MD('bat',6,100,150,'Bateria',['+','−'],'#e03131'),MD('ra',130,90,150,'100 kΩ',['A','B'],'#7a4a1d'),MD('rb',240,90,150,'100 kΩ',['A','B'],'#7a4a1d'),{w:['m:bat:0','m:ra:0'],c:'r'},{w:['p:'+pin,'m:ra:1'],c:'o'},{w:['m:ra:1','m:rb:0'],c:'o'},{w:['p:GND','m:rb:1'],c:'g'},{w:['p:GND','m:bat:1'],c:'g'}]}}
S[89]={pins:['GPIO34','GND'],steps:[BATD('GPIO34','Leitura da bateria: o positivo (+) vai em um resistor de 100 kΩ. A outra ponta dele vai no GPIO 34 e em um segundo resistor de 100 kΩ, que termina no GND. O negativo (−) da bateria vai no GND. Nunca ligue a bateria direto no GPIO. A alimentação do ESP32 pelo VIN não aparece no desenho: siga a dica de segurança do projeto.')]};
S[220]={pins:['GPIO35','GND'],steps:[BATD('GPIO35','Leitura da bateria: o positivo (+) vai em um resistor de 100 kΩ. A outra ponta dele vai no GPIO 35 e em um segundo resistor de 100 kΩ, que termina no GND. O negativo (−) da bateria vai no GND. Nunca ligue a bateria direto no GPIO.')]};
S[230]={pins:['GPIO34','GND'],steps:[{t:'Sensor de falta de energia: o + de 5 V do carregador vai em um resistor de 10 kΩ. A outra ponta dele vai no GPIO 34 e em um segundo resistor de 10 kΩ, que termina no GND. O − do carregador também vai no GND.',add:[MD('ch',6,100,150,'Entrada do carregador',['+ 5 V','−'],'#e03131'),MD('ra',130,90,150,'10 kΩ',['A','B'],'#7a4a1d'),MD('rb',240,90,150,'10 kΩ',['A','B'],'#7a4a1d'),{w:['m:ch:0','m:ra:0'],c:'r'},{w:['p:GPIO34','m:ra:1'],c:'o'},{w:['m:ra:1','m:rb:0'],c:'o'},{w:['p:GND','m:rb:1'],c:'g'},{w:['p:GND','m:ch:1'],c:'g'}]}]};
S[322]={pins:['3V3','GND','GPIO5','GPIO18','GPIO23','GPIO19','GPIO22','GPIO25','GPIO21','GPIO4'],steps:[
 {t:'Leitor RC522 (nunca em 5 V): 3.3V no 3V3, GND no GND, SDA (SS) no GPIO 5, SCK no GPIO 18, MOSI no GPIO 23, MISO no GPIO 19 e RST no GPIO 22.',add:[MD('rc',6,300,150,'Leitor RC522',['SDA','SCK','MOSI','MISO','RST','3.3V','GND'],'#1c7ed6'),{w:['p:GPIO5','m:rc:0'],c:'o'},{w:['p:GPIO18','m:rc:1'],c:'y'},{w:['p:GPIO23','m:rc:2'],c:'b'},{w:['p:GPIO19','m:rc:3'],c:'gr'},{w:['p:GPIO22','m:rc:4'],c:'p'},{w:['p:3V3','m:rc:5'],c:'r'},{w:['p:GND','m:rc:6'],c:'g'}]},
 {t:'Display OLED: o GPIO 22 já está ocupado pelo leitor, então o OLED usa SDA no GPIO 21 e SCL no GPIO 4. VCC no 3V3 e GND no GND.',add:[MD('ol',120,200,260,'Display OLED',['GND','VCC','SCL','SDA'],'#212529'),{w:['p:GND','m:ol:0'],c:'g'},{w:['p:3V3','m:ol:1'],c:'r'},{w:['p:GPIO4','m:ol:2'],c:'y'},{w:['p:GPIO21','m:ol:3'],c:'b'}]},
 {t:'Botão de recarga: um lado no GPIO 25 e o outro no GND.',add:[MD('bt',6,100,260,'Botão',['Lado A','Lado B'],'#495057'),{w:['p:GPIO25','m:bt:0'],c:'w'},{w:['p:GND','m:bt:1'],c:'g'}]}]};
S[104]={pins:['3V3','GND','GPIO4'],steps:[
 {t:'Placa transmissora, sensor DHT22: VCC no 3V3, DATA no GPIO 4 e GND no GND. Leia os nomes impressos no seu sensor.',add:[MD('dht',110,140,150,'Sensor DHT22',['VCC (+)','DATA','GND (−)'],'#1c7ed6'),{w:['p:3V3','m:dht:0'],c:'r'},{w:['p:GPIO4','m:dht:1'],c:'o'},{w:['p:GND','m:dht:2'],c:'g'}]},
 {restart:1,pins:[],t:'Segundo ESP32, o receptor: não tem nenhuma ligação. Só o cabo USB no computador, para ler o Monitor Serial.',add:[]}]};
S[542]={pins:['GPIO34','3V3','GND'],steps:[
 {t:'Placa do sensor, ímã e sensor magnético (reed): um lado no GPIO 34 e o outro no GND.',add:[MD('rd',6,130,150,'Sensor magnético (reed)',['Lado A','Lado B'],'#495057'),{w:['p:GPIO34','m:rd:0'],c:'b'},{w:['p:GND','m:rd:1'],c:'g'}]},
 {t:'O GPIO 34 não tem pull-up interno: ponha um resistor de 10 kΩ entre o GPIO 34 e o 3V3.',add:[MD('pu',150,120,150,'Resistor 10 kΩ (pull-up)',['Ponta A','Ponta B'],'#7a4a1d'),{w:['p:3V3','m:pu:0'],c:'r'},{w:['p:GPIO34','m:pu:1'],c:'o'}]},
 {restart:1,pins:[],t:'A placa central não tem nenhuma ligação externa: só alimentação por USB.',add:[]}]};

S[13]=JSON.parse(JSON.stringify(S[5]));
S[6]={pins:['GPIO25','GND'],mods:[{id:'bz',x:140,w:80}],steps:[
 {t:'Buzzer: ligue o GPIO 25 ao positivo (+), que costuma ter um sinal de + ou a perna mais comprida, e o GND ao negativo (−). Para volume menor, ponha um resistor de 100 Ω em série.',add:[{m:{id:'bz',x:140,w:80,name:'Buzzer',pins:['+','−'],c:'#343a40'}},{w:['p:GPIO25','m:bz:0'],c:'o'},{w:['p:GND','m:bz:1'],c:'g'}]}]};
S[9]={pins:['GPIO13','VIN','GND','3V3','GPIO34'],mods:[],steps:[
 {t:'Servo: o fio laranja ou amarelo (sinal) vai no GPIO 13, o vermelho no VIN (5 V) e o marrom ou preto no GND.',add:[{m:{id:'sv',x:12,w:104,name:'Servo',pins:['Sinal','5 V','GND'],c:'#1971c2'}},{w:['p:GPIO13','m:sv:0'],c:'o'},{w:['p:VIN','m:sv:1'],c:'r'},{w:['p:GND','m:sv:2'],c:'g'}]},
 {t:'Potenciômetro: uma ponta no 3V3, a outra no GND e a perna do meio no GPIO 34.',add:[{m:{id:'pt',x:128,w:104,name:'Potenciômetro',pins:['Ponta','Meio','Ponta'],c:'#7048e8'}},{w:['p:3V3','m:pt:0'],c:'r'},{w:['p:GPIO34','m:pt:1'],c:'y'},{w:['p:GND','m:pt:2'],c:'g'}]},
 {t:'Capacitor de 470 µF perto do servo: a perna longa (+) no VIN (5 V) e a perna curta (−) no GND. Ele evita que o servo derrube a placa.',add:[{m:{id:'cp',x:244,w:104,name:'Capacitor 470 µF',pins:['+ (longa)','− (curta)'],c:'#2b8a3e'}},{w:['p:VIN','m:cp:0'],c:'r'},{w:['p:GND','m:cp:1'],c:'g'}]}]};
S[8]={pins:['GPIO5','GPIO18','GPIO21','GPIO22','GPIO25','3V3','VIN','GND'],steps:[
 {t:'Sensor de distância HC-SR04: VCC no VIN (5 V), GND no GND, TRIG no GPIO 5. O ECHO não vai direto: ele passa por um divisor de tensão no próximo passo.',add:[{m:{id:'hc',x:6,w:150,y:150,name:'HC-SR04',pins:['VCC','TRIG','ECHO','GND'],c:'#1c7ed6'}},{w:['p:VIN','m:hc:0'],c:'r'},{w:['p:GPIO5','m:hc:1'],c:'y'},{w:['p:GND','m:hc:3'],c:'g'}]},
 {t:'Divisor de tensão: ECHO no resistor de 1 kΩ. A outra ponta do 1 kΩ vai no GPIO 18 e também no resistor de 2 kΩ. A outra ponta do 2 kΩ vai no GND. Sem isso, o GPIO 18 recebe 5 V e pode queimar.',add:[{m:{id:'r1',x:166,w:76,y:150,h:56,name:'1 kΩ',pins:['A','B'],c:'#7a4a1d'}},{m:{id:'r2',x:252,w:76,y:150,h:56,name:'2 kΩ',pins:['A','B'],c:'#7a4a1d'}},{w:['m:hc:2','m:r1:0'],c:'b'},{w:['p:GPIO18','m:r1:1'],c:'o'},{w:['m:r1:1','m:r2:0'],c:'o'},{w:['p:GND','m:r2:1'],c:'g'}]},
 {t:'Display OLED: GND no GND, VCC no 3V3, SCL no GPIO 22 e SDA no GPIO 21. Siga os nomes impressos no seu display.',add:[{m:{id:'ol',x:6,w:200,y:250,name:'Display OLED',pins:['GND','VCC','SCL','SDA'],c:'#212529'}},{w:['p:GND','m:ol:0'],c:'g'},{w:['p:3V3','m:ol:1'],c:'r'},{w:['p:GPIO22','m:ol:2'],c:'y'},{w:['p:GPIO21','m:ol:3'],c:'b'}]},
 {t:'Buzzer: positivo (+) no GPIO 25 e negativo (−) no GND. Confira a polaridade.',add:[{m:{id:'bz',x:226,w:100,y:250,h:60,name:'Buzzer',pins:['+','−'],c:'#343a40'}},{w:['p:GPIO25','m:bz:0'],c:'o'},{w:['p:GND','m:bz:1'],c:'g'}]}]};
S[11]={pins:['GPIO4','GPIO14','GPIO27','GPIO25','GPIO26','GPIO33','GND'],steps:[
 {t:'Os três botões de toque são fios soltos (ou tiras de alumínio): um no GPIO 4, outro no GPIO 14 e outro no GPIO 27. A ponta solta é o botão. No ESP32 clássico, esses são os pinos de toque.',add:[{m:{id:'t1',x:6,w:84,y:150,h:50,name:'Toque 1',pins:['Fio'],c:'#868e96'}},{m:{id:'t2',x:96,w:84,y:150,h:50,name:'Toque 2',pins:['Fio'],c:'#868e96'}},{m:{id:'t3',x:186,w:84,y:150,h:50,name:'Toque 3',pins:['Fio'],c:'#868e96'}},{w:['p:GPIO4','m:t1:0'],c:'b'},{w:['p:GPIO14','m:t2:0'],c:'y'},{w:['p:GPIO27','m:t3:0'],c:'gr'}]},
 {t:'Três LEDs, cada um com resistor de 330 Ω: perna comprida (+) nos GPIO 25, 26 e 33, e perna curta (−) no GND.',add:[LB('l1',6,'#c92a2a'),LB('l2',112,'#c9a200'),LB('l3',218,'#2b8a3e'),{w:['p:GPIO25','m:l1:0'],c:'r'},{w:['p:GPIO26','m:l2:0'],c:'y'},{w:['p:GPIO33','m:l3:0'],c:'gr'},{w:['p:GND','m:l1:1'],c:'g'},{w:['p:GND','m:l2:1'],c:'g'},{w:['p:GND','m:l3:1'],c:'g'}]}]};
S[12]={pins:['GPIO33','GPIO34','GND'],steps:[
 {t:'Botão que acorda a placa: um lado no GPIO 33 e o outro no GND.',add:[{m:{id:'bt',x:6,w:110,y:150,h:56,name:'Botão',pins:['Lado A','Lado B'],c:'#495057'}},{w:['p:GPIO33','m:bt:0'],c:'b'},{w:['p:GND','m:bt:1'],c:'g'}]},
 {t:'Leitura da bateria: monte um divisor com dois resistores de 100 kΩ. O positivo da bateria vai no primeiro resistor. A outra ponta dele vai no GPIO 34 e no segundo resistor. A outra ponta do segundo vai no GND, junto com o negativo da bateria. Nunca ligue a bateria direto no GPIO.',add:[{m:{id:'bat',x:6,w:100,y:280,h:60,name:'Bateria',pins:['+','−'],c:'#e03131'}},{m:{id:'ra',x:130,w:90,y:280,h:60,name:'100 kΩ',pins:['A','B'],c:'#7a4a1d'}},{m:{id:'rb',x:240,w:90,y:280,h:60,name:'100 kΩ',pins:['A','B'],c:'#7a4a1d'}},{w:['m:bat:0','m:ra:0'],c:'r'},{w:['p:GPIO34','m:ra:1'],c:'o'},{w:['m:ra:1','m:rb:0'],c:'o'},{w:['p:GND','m:rb:1'],c:'g'},{w:['p:GND','m:bat:1'],c:'g'}]}]};

function normPin(t,prev){t=t.replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();var m;
 if(/^gnd$/i.test(t))return 'GND';
 if(/^3v3$|^3,3 ?v$/i.test(t))return '3V3';
 if(/^(vin|5 ?v)$/i.test(t))return 'VIN';
 if(m=t.match(/^gpio ?(\d{1,2})$/i))return 'GPIO'+m[1];
 if((m=t.match(/^(\d{1,2})$/))&&prev)return 'GPIO'+m[1];
 return null}
function splitL(t){return t.split(/\s*(?:\/|,| e )\s*/).filter(function(x){return x.length})}
function auto(d){
 try{
  var l=(d.secs||[]).filter(function(x){return x.k==='lig'})[0];if(!l||l.h.indexOf('<table')<0)return null;
  var doc=new DOMParser().parseFromString(l.h,'text/html'),tb=doc.querySelector('table');if(!tb)return null;
  var ths=tb.querySelectorAll('th');if(ths.length!==2)return null;var bd=ths[0].textContent.trim().slice(0,12);
  var name=ths[1].textContent.trim();if(/^(componente|ligação|liga em|liga)$/i.test(name))name=((d.mat&&d.mat[0]&&d.mat[0].i)&&!/esp32|cabo/i.test(d.mat[0].i))?d.mat[0].i:'Componente';
  var wires=[];var rows=tb.querySelectorAll('tbody tr');
  for(var r=0;r<rows.length;r++){
   var td=rows[r].querySelectorAll('td');if(td.length!==2)return null;
   var L=splitL(td[0].textContent.trim()),R=splitL(td[1].textContent.trim());
   if(L.length!==R.length||!L.length)return null;
   var prev=false;
   for(var i=0;i<L.length;i++){var p=normPin(L[i],prev);if(!p)return null;prev=prev||/gpio/i.test(L[i]);var lab=R[i].trim();if(lab.length>16||/→|->|resistor|botão|led|fonte|bateria|\+/i.test(lab))return null;wires.push([p,lab])}
  }
  if(!wires.length||wires.length>12)return null;
  if(name==='Componente'){var g3=null,ok=true;wires.forEach(function(w){var m=w[1].match(/^(.+?) (?:do|da|de) (.+)$/);if(!m){ok=false;return}if(g3===null)g3=m[2];else if(g3!==m[2])ok=false;});
   if(!ok){var anyDe=wires.some(function(w){return /^.+? (?:do|da|de) .+$/.test(w[1])});if(anyDe)return null}
   else{wires.forEach(function(w){w[1]=w[1].match(/^(.+?) (?:do|da|de) /)[1]});name=g3.charAt(0).toUpperCase()+g3.slice(1)}}
  var pins=[],labs=[];wires.forEach(function(w){if(pins.indexOf(w[0])<0)pins.push(w[0]);if(labs.indexOf(w[1])<0)labs.push(w[1])});
  if(pins.length>9||labs.length>8)return null;
  var order={'3V3':0,'VIN':1};pins.sort(function(a,b){return (a in order?-2:a==='GND'?99:0)-(b in order?-2:b==='GND'?99:0)||(+a.replace(/\D/g,''))-(+b.replace(/\D/g,''))});
  var w=Math.min(340,Math.max(110,labs.length*62)),x=(360-w)/2;
  var col={'GND':'g','3V3':'r','VIN':'r'},cyc=['b','o','y','gr','p'],ci=0;
  var mdef={m:{id:'am',x:x,w:w,name:name.slice(0,30),pins:labs,c:'#1c7ed6'}};
  var steps=[{t:'',add:[mdef]}];
  wires.forEach(function(wi,k){var c=col[wi[0]]||cyc[ci++%cyc.length];steps[0].add.push({w:['p:'+wi[0],'m:am:'+labs.indexOf(wi[1])],c:c})});
  return {pins:pins,steps:steps,auto:1,board:bd}
 }catch(e){return null}
}

function pinsOfLeft(t){
 t=t.replace(/[()]/g,' ').replace(/\s+/g,' ').trim();var out=[],m;
 if(/nenhuma/i.test(t))return [];
 var g=/GPIO ?(\d{1,2})((?:\s*[\/,]\s*\d{1,2})*)/gi;
 while(m=g.exec(t)){out.push('GPIO'+m[1]);(m[2].match(/\d+/g)||[]).forEach(function(n){out.push('GPIO'+n)})}
 if(out.length)return out;
 var u=t.replace(/\bou\b|\be\b/gi,' ');
 if(/\bGND\b/i.test(t))out.push('GND');
 if(/(^|[^A-Za-z0-9])3V3|3,3 ?V/i.test(t))out.push('3V3');
 if(/\bVIN\b|(^|\s)5 ?V\b/i.test(t))out.push('VIN');
 return out.length&&!/bateria|fonte/i.test(t)?out:null}
function wrapTxt(t,n){var w=t.split(' '),l=[],c='';w.forEach(function(x){if((c+' '+x).trim().length>n&&c){l.push(c);c=x}else c=(c+' '+x).trim()});if(c)l.push(c);return l.slice(0,3)}
function auto2(d){
 try{
  var l=(d.secs||[]).filter(function(x){return x.k==='lig'})[0];if(!l||l.h.indexOf('<table')<0)return null;
  var doc=new DOMParser().parseFromString(l.h,'text/html'),tb=doc.querySelector('table');if(!tb||tb.querySelectorAll('th').length!==2)return null;var bd=tb.querySelector('th').textContent.trim().slice(0,12);
  var rows=tb.querySelectorAll('tbody tr'),blocks=[],wires=[],pins=[];
  for(var r=0;r<rows.length;r++){
   var td=rows[r].querySelectorAll('td');if(td.length!==2)return null;
   if(/\bou\b/i.test(td[0].textContent))return null;var P=pinsOfLeft(td[0].textContent);if(P===null)return null;if(!P.length)continue;
   var txt=td[1].textContent.replace(/\s+/g,' ').trim();if(!txt||txt.length>48)return null;
   var bi=-1;blocks.forEach(function(b,k){if(b===txt)bi=k});if(bi<0){blocks.push(txt);bi=blocks.length-1}
   P.forEach(function(p){if(pins.indexOf(p)<0)pins.push(p);wires.push([p,bi])});
  }
  if(wires.length<2||wires.length>14||blocks.length>8||pins.length>9||(pins.length===1&&pins[0]==='GND'))return null;
  var order={'3V3':-2,'VIN':-2,'GND':99};pins.sort(function(a,b){return (order[a]||0)-(order[b]||0)||(+a.replace(/\D/g,''))-(+b.replace(/\D/g,''))});
  var per=blocks.length>4?4:blocks.length,bw=Math.floor(344/per)-6,mods=[];
  blocks.forEach(function(t,k){var row=Math.floor(k/4),col=k%4;var cnt=row===Math.floor((blocks.length-1)/4)?(blocks.length-row*4):4;var w2=Math.floor(344/cnt)-6;
   mods.push({id:'b'+k,x:8+col*(w2+6),w:w2,y:150+row*120,h:96,name:t,free:1,pins:[''],c:/^gnd|terra/i.test(t)?'#495057':'#1c7ed6'})});
  var col={'GND':'g','3V3':'r','VIN':'r'},cyc=['b','o','y','gr','p'],ci=0,add=mods.map(function(m){return {m:m}});
  wires.forEach(function(w){add.push({w:['p:'+w[0],'m:b'+w[1]+':0'],c:col[w[0]]||cyc[ci++%cyc.length]})});
  return {pins:pins,steps:[{t:'',add:add}],auto:2,board:bd}
 }catch(e){return null}
}

function extract(t){
 var s=' '+t.replace(/\s+/g,' ')+' ',pins=[],m,rest=s;
 var re=/GPIO ?(\d{1,2})((?:\s*[\/,]\s*\d{1,2})*)/gi;
 while(m=re.exec(s)){pins.push('GPIO'+m[1]);(m[2].match(/\d+/g)||[]).forEach(function(n){pins.push('GPIO'+n)})}
 rest=rest.replace(re,' ');
 var simple=[[/(^|[^A-Za-z0-9])GND(?![A-Za-z0-9])/i,'GND'],[/(^|[^A-Za-z0-9])(3V3|3[,.]3 ?V)(?![A-Za-z0-9])/i,'3V3'],[/(^|[^A-Za-z0-9])(VIN|5 ?V)(?![A-Za-z0-9])/i,'VIN'],[/(^|[^A-Za-z0-9])U0R(?![A-Za-z0-9])/,'U0R'],[/(^|[^A-Za-z0-9])U0T(?![A-Za-z0-9])/,'U0T'],[/(^|[^A-Za-z0-9])IO0(?![A-Za-z0-9])/,'IO0'],[/(^|[^A-Za-z0-9])A0(?![A-Za-z0-9])/,'A0']];
 simple.forEach(function(x){if(x[0].test(rest)){pins.push(x[1])}});
 [['U0R','GPIO3'],['U0T','GPIO1'],['IO0','GPIO0']].forEach(function(x){if(pins.indexOf(x[0])>=0&&pins.indexOf(x[1])>=0)pins.splice(pins.indexOf(x[0]),1)});
 var extra=rest.replace(/\(?\bD\d\b\)?/g,' ').replace(/GND|3V3|3[,.]3 ?V|\bVIN\b|\b5 ?V\b|U0R|U0T|IO0|\bA0\b|\(|\)|\/|,|\be\b/gi,' ').replace(/\s+/g,' ').trim();
 return {pins:pins,extra:extra,pure:extra.length===0}}
function espSide(h1,h2){var re=/esp|placa|^ligação$/i;return /esp/i.test(h1)?0:/esp/i.test(h2)?1:-1}
function auto3(d){
 try{
  var l=(d.secs||[]).filter(function(x){return x.k==='lig'})[0];if(!l||l.h.indexOf('<table')<0)return null;
  var doc=new DOMParser().parseFromString(l.h,'text/html'),tb=doc.querySelector('table');if(!tb)return null;
  var ths=tb.querySelectorAll('th');if(ths.length!==2)return null;var bd=ths[0].textContent.trim().slice(0,12),hs=espSide(ths[0].textContent,ths[1].textContent);
  if(hs===1)bd=ths[1].textContent.trim().slice(0,12);
  var rows=tb.querySelectorAll('tbody tr'),blocks=[],wires=[],pins=[],skipped=0,skip=[];
  for(var r=0;r<rows.length;r++){
   var td=rows[r].querySelectorAll('td');if(td.length!==2)return null;
   var a=td[0].textContent.replace(/\s+/g,' ').trim(),b=td[1].textContent.replace(/\s+/g,' ').trim();
   var QS=/^\(?(D\d\s*\(?)?\s*(GPIO ?\d|GND\b|3V3|3[,.]3 ?V|VIN(?![+\-−])\b|5 ?V\b|A0\b|U0[RT]\b|IO0\b)/i;var ea=QS.test(a)?extract(a):{pins:[],extra:'',pure:false},eb=QS.test(b)?extract(b):{pins:[],extra:'',pure:false},side=-1;
   if(ea.pins.length&&!eb.pins.length)side=0;else if(eb.pins.length&&!ea.pins.length)side=1;
   else if(ea.pins.length&&eb.pins.length){if(hs>=0)side=hs;else if(ea.pure&&!eb.pure)side=0;else if(eb.pure&&!ea.pure)side=1}
   if(side<0){skipped++;skip.push(a+' → '+b);continue}
   var E=side===0?ea:eb,O=side===0?b:a,txt=O;
   if(E.extra&&E.extra.length>1&&!/^(ou|via|com)?$/i.test(E.extra))txt=txt+' · '+E.extra;
   if(/\bou\b/i.test(side===0?a:b)&&E.pins.length>1)E={pins:[E.pins[0]]};
   if(/\bou\b/i.test(side===0?a:b)&&!/ou/.test(txt))txt=txt+' (ou '+(side===0?a:b).replace(/.*\bou\b/i,'').trim()+')';
   txt=txt.replace(/\s+/g,' ').trim();if(!txt||txt.length>70)txt=txt.slice(0,70);if(!txt){skipped++;continue}
   var bi=blocks.indexOf(txt);if(bi<0){blocks.push(txt);bi=blocks.length-1}
   E.pins.forEach(function(p){if(pins.indexOf(p)<0)pins.push(p);wires.push([p,bi])});
  }
  if(wires.length<1||(pins.length===1&&pins[0]==='GND')||wires.length>40)return null;
  var groups=[],cur={p:[],b:[],w:[]};
  wires.forEach(function(w){var bt=blocks[w[1]];var np=cur.p.indexOf(w[0])<0?1:0,nb=cur.b.indexOf(bt)<0?1:0;
   if(cur.w.length&&(cur.p.length+np>8||cur.b.length+nb>8)){groups.push(cur);cur={p:[],b:[],w:[]}}
   if(cur.p.indexOf(w[0])<0)cur.p.push(w[0]);var bi=cur.b.indexOf(bt);if(bi<0){cur.b.push(bt);bi=cur.b.length-1}cur.w.push([w[0],bi])});
  groups.push(cur);
  var sc=build3(groups[0].p,groups[0].b,groups[0].w,bd,skipped);sc.skip=skip;sc.extra=groups.slice(1).map(function(g){return build3(g.p,g.b,g.w,bd,0)});return sc
 }catch(e){return null}}
function build3(pins,blocks,wires,bd,skipped){
  var order={'3V3':-2,'VIN':-2,'GND':99};pins.sort(function(a,b){return (order[a]||0)-(order[b]||0)||(+a.replace(/\D/g,''))-(+b.replace(/\D/g,''))});
  var mods=[];
  blocks.forEach(function(t,k){var row=Math.floor(k/4),col=k%4;var cnt=row===Math.floor((blocks.length-1)/4)?(blocks.length-row*4):4;var w2=Math.floor(344/cnt)-6;
   mods.push({id:'b'+k,x:8+col*(w2+6),w:w2,y:150+row*120,h:96,name:t,free:1,pins:[''],c:/^gnd|terra/i.test(t)?'#495057':'#1c7ed6'})});
  var col={'GND':'g','3V3':'r','VIN':'r'},cyc=['b','o','y','gr','p'],ci=0,add=mods.map(function(m){return {m:m}});
  wires.forEach(function(w){add.push({w:['p:'+w[0],'m:b'+w[1]+':0'],c:col[w[0]]||cyc[ci++%cyc.length]})});
  return {pins:pins,steps:[{t:'',add:add}],auto:3,board:bd,partial:skipped>0}}

var CN={g:'preto',r:'vermelho',o:'laranja',y:'amarelo',gr:'verde',b:'azul',p:'roxo',w:'cinza'};
function pn(p){return p==='VIN'?'5V (VIN)':p.replace('GPIO','GPIO ')}
function esc2(t){return String(t).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function stepify(sc){
  var out=[],mods={};
  sc.steps[0].add.forEach(function(e){if(e.m)mods[e.m.id]=e.m});
  var wires=sc.steps[0].add.filter(function(e){return e.w});
  var per={};
  wires.forEach(function(e){var id=e.w[1].split(':')[1],idx=+e.w[1].split(':')[2];(per[id]=per[id]||[]).push({p:e.w[0].slice(2),idx:idx,c:e.c})});
  var order=Object.keys(mods);
  if(sc.auto===1){
    var m=mods[order[0]],ws=per[order[0]]||[];
    ws.forEach(function(w,k){
      var add=k===0?[{m:m}]:[];add.push({w:['p:'+w.p,'m:'+m.id+':'+w.idx],c:w.c});
      out.push({t:'Fio <b>'+CN[w.c]+'</b>: do <b>'+pn(w.p)+'</b> da placa ao <b>'+esc2(m.pins[w.idx])+'</b> '+(m.name&&m.name!=='Componente'?'do módulo <b>'+esc2(m.name)+'</b>':'do componente')+'.',add:add});
    });
  }else{
    order.forEach(function(id,k){
      var m=mods[id],ws=per[id]||[];
      var li=ws.map(function(w){return '<li>Fio <b>'+CN[w.c]+'</b>: pino <b>'+pn(w.p)+'</b> da placa → '+esc2(m.name)+'</li>'}).join('');
      var add=[{m:m}].concat(ws.map(function(w){return {w:['p:'+w.p,'m:'+id+':0'],c:w.c}}));
      out.push({t:'<b>Ligue: '+esc2(m.name)+'</b><ul>'+li+'</ul>',add:add});
    });
  }
  return {pins:sc.pins,board:sc.board,steps:out};
}
function autoSteps(d){
  var AU=auto(d)||auto2(d)||auto3(d);if(!AU)return null;
  var scs=[AU].concat(AU.extra||[]),list=[];
  scs.forEach(function(s,si){var sp=stepify(s);sp.steps.forEach(function(st,k){list.push({sc:sp,k:k,t:st.t,part:scs.length>1?si+1:0})})});
  var tot=list.length;
  return {list:list,skip:AU.skip||[],partial:!!AU.partial||AU.auto>=3,n:tot}
}
function auto4(d){
 try{
  var l=(d.secs||[]).filter(function(x){return x.k==='lig'})[0];if(!l||l.h.indexOf('<table')>=0)return null;
  var t=l.h.replace(/<br\s*\/?>/g,'. ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  if(/ou\s+\d|igual ao projeto|como no projeto/i.test(t))return null;
  var cl=t.split(/\.\s+|;\s+|,\s+(?=[A-Za-zÀ-ú])/),blocks=[],wires=[],pins=[];
  cl.forEach(function(c){
   var m=c.match(/^(?:[A-Za-zÀ-ú]+:\s*)?(.{2,34}?)\s+(?:em|no|nos|nas|na)\s+(.+)$/);if(!m)return;
   var E=extract(m[2].replace(/^(\d{1,2})/,'GPIO $1').replace(/\/(\d{1,2})/g,'/$1'));if(!E.pins.length)return;
   var lab=m[1].replace(/^(ou|e)\s+/i,'').trim();if(/→/.test(lab))return;
   var tail=m[2].match(/→.*$/);if(tail&&/GND/i.test(tail[0])&&E.pins.indexOf('GND')<0)E.pins.push('GND');
   if(E.extra&&E.extra.length>1)lab=lab+' · '+E.extra.replace(/→/g,'→');
   var bi=blocks.indexOf(lab);if(bi<0){blocks.push(lab);bi=blocks.length-1}
   E.pins.forEach(function(p){if(pins.indexOf(p)<0)pins.push(p);wires.push([p,bi])});
  });
  if(wires.length<2||wires.length>14||blocks.length>8||pins.length>9)return null;
  var s=build3(pins,blocks,wires,'ESP32',1);s.auto=4;return s
 }catch(e){return null}}
function none(d){
 var l=(d.secs||[]).filter(function(x){return x.k==='lig'})[0];var t=l?l.h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim():'';
 if(l&&l.h.indexOf('<table')>=0){var doc=new DOMParser().parseFromString(l.h,'text/html'),tot=0,rows=doc.querySelectorAll('tbody tr');for(var r=0;r<rows.length;r++){var ee=extract(rows[r].textContent.replace(/\s+/g,' '));ee.pins.forEach(function(p){if(p!=='GND')tot++})}if(rows.length&&tot===0)return true}
 if(!l||/sem ligações|nenhuma ligação externa|^nenhuma|nada além|nenhum (fio|componente)|só o esp32|a placa já é|tudo está na placa|câmera já vem/i.test(t)||/Nenhuma/.test(t.slice(0,12)))return true;return false}
window.SCHEMES={scenes:S,render:render,auto:function(d){return auto(d)||auto2(d)||auto3(d)},none:none,autoSteps:autoSteps};
})();
