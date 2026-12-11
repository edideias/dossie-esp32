/* Ilustrações geradas na hora: capa + diagrama de ligação de cada projeto */
(function(){
var PWC={wifi:'#2F7BFF',ble:'#8B5CF6',casa:'#F97316',seguranca:'#DC2626',robotica:'#0EA5E9',sensores:'#F59E0B',instrum:'#14B8A6',motores:'#EF4444',protocolos:'#6366F1',telas:'#06B6D4',audio:'#EC4899',camera:'#E11D48',ia:'#7C3AED',agro:'#16A34A',energia:'#EAB308',saude:'#F43F5E',rfid:'#A855F7',gps:'#0D9488',industria:'#64748B',criativ:'#F472B6',jogos:'#F59E0B'};
var WIRE=['#EF4444','#F59E0B','#22C55E','#3B82F6','#A855F7','#EC4899','#14B8A6','#F97316','#84CC16','#06B6D4','#E11D48','#8B5CF6'];
var LEDC={vermelh:'#EF4444',verde:'#22C55E',amarel:'#FACC15',azul:'#3B82F6',branc:'#F8FAFC',laranj:'#FB923C'};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function hsl(h){h=h.replace('#','');var r=parseInt(h.substr(0,2),16)/255,g=parseInt(h.substr(2,2),16)/255,b=parseInt(h.substr(4,2),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,s=0,H=0;if(mx!==mn){var d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);H=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;H*=60}return[H,s,l]}
function col(H,s,l){return 'hsl('+Math.round(((H%360)+360)%360)+','+Math.round(s*100)+'%,'+Math.round(l*100)+'%)'}
function pal(c){var v=hsl(c);return{a:col(v[0]-8,Math.min(1,v[1]+.05),Math.min(.62,v[2]+.08)),b:col(v[0]+(v[0]<75?-18:22),Math.min(1,v[1]),Math.max(.2,v[2]-.26)),soft:col(v[0],.7,.95),mid:col(v[0],.75,.86),dk:col(v[0],.6,.22)}}
function ledColor(l){l=l.toLowerCase();for(var k in LEDC)if(l.indexOf(k)>-1)return LEDC[k];return '#EF4444'}
var KEYS=[['led',['led','luz ','lâmpada','lampada','vermelh','verde','amarel','azul']],['btn',['botão','botao','botõe','botoe','jogador','equipe','liberar','pular','tecla','candidato','encerrar','chave']],['buz',['buzzer','alto-falante','sirene','speaker']],['oled',['display','sda','scl','tela','oled','lcd']],['ws',['fita','neopixel','ws2812']],['ldr',['ldr','fotorresistor','sensor de luz']],['mic',['microfone','mic ']],['rele',['relé','rele','solenoide','fechadura','válvula','valvula','bomba']],['servo',['servo']],['pot',['potenci','raquete']],['us',['trig','echo','ultrass','hc-sr04']],['rfid',['rfid','rc522','nfc']],['temp',['dht','ds18b20','temperatura','umidade']],['mpu',['mpu','acelerôm','giroscóp']],['motor',['motor','ventilador','hélice']],['gps',['gps']],['bat',['bateria','pilha','alimenta','5v','3v3','vin']]];
function K2(l){l=(l||'').toLowerCase();
 if(/computador|servidor|conta gratuita|celular|smartphone|aplicativo|navegador|wi-?fi do|roteador|controlador matter|homepod|python/.test(l))return 'phone';
 if(/rc522|rfid-rc|leitor rfid|módulo rfid/.test(l))return 'rfid';
 if(/microsd/.test(l)||(/\bsd\b|módulo sd/.test(l)&&!/esp32|esp8266|xiao|sense/.test(l)))return 'sd';
 if(/broker|mosquitto/.test(l))return 'phone';
 if(/limõ|limoes|prego|aro para|mangueira|chassi|objetos para|controle remoto/.test(l))return 'misc';
 if(/cart(ão|ões|ao|oes)|chaveiro|etiqueta|tag rfid|mifare/.test(l))return 'card';
 if(/placas? (de )?(cobre|metál|metal)|cobre e zinco|moedas|papel alum|alumínio|aluminio|papelão|papelao|ímã|ima |ímãs|frutas|caixa|estrutura|lanterna|argola|arame|fita (isolante|dupla|métrica|metrica|adesiva)|suporte|parafuso|madeira|acrílico|acrilico|3d|garrafa|copo/.test(l)&&!/sensor|módulo|modulo|rele|relé|fonte|usb/.test(l))return /cobre|zinco|moedas|metál|metal|alum/.test(l)?'plate':'misc';
 if(/ws2812|neopixel|anel ws|fita (de )?led|matriz (de )?led/.test(l))return 'ws';
 if(/infravermelho 940|led infra/.test(l))return 'led';if(/\bleds?\b|led rgb/.test(l)&&/resistor/.test(l))return 'led';
 if(/receptor ir|tsop|vs1838|infravermelho|\bir\b/.test(l)&&!/ultrass/.test(l))return 'ir';
 if(/piezo/.test(l))return 'buz';
 if(/encoder|ky-040/.test(l))return 'pot';
 if(/umidade do solo|umidade de solo|sensor de solo|soil/.test(l))return 'sens';
 return null}
function kind(l){var _k=K2(l);if(_k)return _k;l=(l||'').toLowerCase();if(/tm1637|7 seg|7-seg|dígitos|digitos/.test(l))return 'tm';if(/oled|ssd1306|lcd|display|tela/.test(l)&&!/\bled\b/.test(l))return 'oled';if(/sensor|módulo|modulo/.test(l)&&/\bled\b/.test(l)===false&&/(vermelh|verde|amarel|azul)/.test(l)&&!/(led|luz|lâmpada)/.test(l))return 'chip';for(var i=0;i<KEYS.length;i++)for(var j=0;j<KEYS[i][1].length;j++)if(l.indexOf(KEYS[i][1][j])>-1)return KEYS[i][0];if(/sensor|reed|pir|infraverm|gol|canaleta|alvo|fim|hall/.test(l))return 'sens';return 'chip'}
function resist(cx,cy,s){return '<g transform="translate('+cx+' '+cy+') scale('+s+')"><rect x="-24" y="-8" width="48" height="16" rx="8" fill="#E7C98B" stroke="#7C5A1B" stroke-width="2.2"/><rect x="-14" y="-8" width="5" height="16" fill="#92400E"/><rect x="-5" y="-8" width="5" height="16" fill="#F97316"/><rect x="4" y="-8" width="5" height="16" fill="#92400E"/><rect x="14" y="-8" width="4" height="16" fill="#CA8A04"/></g>'}
function icon(k,l,cx,cy,s,pc){
  var g='<g transform="translate('+cx+' '+cy+') scale('+s+')">',INK='#0f172a';
  if(k==='led'){var c=ledColor(l);g+='<circle r="27" fill="'+c+'" opacity=".2"/><circle r="20" fill="'+c+'" opacity=".16"/><path d="M-13 8V-6a13 13 0 0 1 26 0V8z" fill="'+c+'" stroke="'+INK+'" stroke-width="2.4"/><rect x="-17" y="8" width="34" height="5" rx="2" fill="'+INK+'"/><path d="M-6 13v14M6 13v10" stroke="#64748B" stroke-width="3" stroke-linecap="round"/><ellipse cx="-4" cy="-8" rx="3.5" ry="6" fill="#fff" opacity=".6"/>'}
  else if(k==='btn')g+='<rect x="-22" y="-8" width="44" height="26" rx="7" fill="#334155"/><rect x="-22" y="-8" width="44" height="7" rx="3.5" fill="#64748B"/><circle cy="-8" r="15" fill="#F43F5E" stroke="'+INK+'" stroke-width="2.4"/><circle cx="-5" cy="-13" r="4.5" fill="#fff" opacity=".45"/><path d="M-22 14h-6M22 14h6" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>';
  else if(k==='buz')g+='<circle r="19" fill="#1e293b" stroke="'+INK+'" stroke-width="2.4"/><circle r="12" fill="none" stroke="#475569" stroke-width="2"/><circle r="5" fill="#94A3B8"/><path d="M26 -10a14 14 0 0 1 0 20M33 -16a22 22 0 0 1 0 32" fill="none" stroke="'+pc+'" stroke-width="3.2" stroke-linecap="round"/>';
  else if(k==='oled')g+='<rect x="-27" y="-19" width="54" height="38" rx="5" fill="#1e293b" stroke="'+INK+'" stroke-width="2.4"/><rect x="-22" y="-14" width="44" height="28" rx="2" fill="#0b2a3a"/><path d="M-16 5l7-10 6 7 6-13 9 16" fill="none" stroke="#38BDF8" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-23" cy="-16" r="1.6" fill="#94A3B8"/>';
  else if(k==='ws')g+='<rect x="-29" y="-10" width="58" height="20" rx="6" fill="#1e293b" stroke="'+INK+'" stroke-width="2"/>'+[-21,-7,7,21].map(function(x,i){return '<circle cx="'+x+'" r="5.8" fill="'+['#EF4444','#FACC15','#22C55E','#3B82F6'][i]+'"/>'}).join('');
  else if(k==='ldr')g+='<circle r="17" fill="#B45309" stroke="'+INK+'" stroke-width="2.4"/><path d="M-9 -4q4-6 9 0t9 0M-9 4q4-6 9 0t9 0" fill="none" stroke="#FDE68A" stroke-width="2.6"/><path d="M-25 -25l7 7M0 -31v9M25 -25l-7 7" stroke="#FACC15" stroke-width="3.2" stroke-linecap="round"/>';
  else if(k==='mic')g+='<rect x="-10" y="-23" width="20" height="31" rx="10" fill="#94A3B8" stroke="'+INK+'" stroke-width="2.4"/><path d="M-6 -12h12M-6 -6h12" stroke="#475569" stroke-width="2"/><path d="M-17 -2a17 17 0 0 0 34 0M0 15v8M-8 23h16" fill="none" stroke="'+INK+'" stroke-width="2.6" stroke-linecap="round"/>';
  else if(k==='rele')g+='<rect x="-27" y="-17" width="54" height="34" rx="5" fill="#2563EB" stroke="'+INK+'" stroke-width="2.4"/><rect x="-15" y="-11" width="24" height="22" rx="2" fill="#93C5FD"/><circle cx="18" cy="-6" r="3.4" fill="#22C55E"/><path d="M13 6h10" stroke="#fff" stroke-width="2.4"/>';
  else if(k==='servo')g+='<rect x="-25" y="-15" width="42" height="30" rx="4" fill="#1d4ed8" stroke="'+INK+'" stroke-width="2.4"/><circle cx="19" r="8.5" fill="#E2E8F0" stroke="'+INK+'" stroke-width="2.4"/><rect x="15" y="-26" width="8" height="21" rx="3" fill="#E2E8F0" stroke="'+INK+'" stroke-width="2"/>';
  else if(k==='motor')g+='<rect x="-24" y="-15" width="40" height="30" rx="6" fill="#94A3B8" stroke="'+INK+'" stroke-width="2.4"/><rect x="16" y="-4" width="12" height="8" fill="#E2E8F0" stroke="'+INK+'" stroke-width="2"/><rect x="-24" y="-15" width="10" height="30" fill="#475569"/>';
  else if(k==='pot')g+='<circle r="21" fill="#2563EB" stroke="'+INK+'" stroke-width="2.4"/><circle r="13" fill="#E2E8F0" stroke="'+INK+'" stroke-width="2"/><path d="M0 -2V-12" stroke="'+INK+'" stroke-width="3.4" stroke-linecap="round"/>';
  else if(k==='us')g+='<rect x="-31" y="-17" width="62" height="34" rx="4" fill="#1d4ed8" stroke="'+INK+'" stroke-width="2.4"/><circle cx="-14" r="11" fill="#CBD5E1" stroke="'+INK+'" stroke-width="2.4"/><circle cx="14" r="11" fill="#CBD5E1" stroke="'+INK+'" stroke-width="2.4"/><circle cx="-14" r="4.5" fill="#475569"/><circle cx="14" r="4.5" fill="#475569"/>';
  else if(k==='rfid')g+='<rect x="-27" y="-19" width="40" height="38" rx="4" fill="#047857" stroke="'+INK+'" stroke-width="2.4"/><rect x="-18" y="-10" width="22" height="20" rx="2" fill="#064E3B"/><path d="M21 -10a14 14 0 0 1 0 20M28 -16a22 22 0 0 1 0 32" fill="none" stroke="'+pc+'" stroke-width="3.2" stroke-linecap="round"/>';
  else if(k==='temp')g+='<rect x="-18" y="-25" width="36" height="48" rx="6" fill="#38BDF8" stroke="'+INK+'" stroke-width="2.4"/>'+[[-6,-13],[-6,-3],[6,-13],[6,-3]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.6" fill="'+INK+'"/>'}).join('')+'<path d="M-9 10h18" stroke="#fff" stroke-width="2.4" opacity=".7"/>';
  else if(k==='mpu')g+='<rect x="-25" y="-19" width="50" height="38" rx="4" fill="#7C3AED" stroke="'+INK+'" stroke-width="2.4"/><rect x="-9" y="-9" width="18" height="18" rx="2" fill="'+INK+'"/><circle cx="-19" cy="-13" r="2.2" fill="#fff"/>';
  else if(k==='gps')g+='<circle r="19" fill="#0D9488" stroke="'+INK+'" stroke-width="2.4"/><path d="M-19 0h38M0 -19v38" stroke="#99F6E4" stroke-width="2"/><circle r="6" fill="#fff"/><circle r="3" fill="#EF4444"/>';
  else if(k==='bat')g+='<rect x="-24" y="-14" width="44" height="28" rx="5" fill="#16A34A" stroke="'+INK+'" stroke-width="2.4"/><rect x="20" y="-6" width="6" height="12" rx="2" fill="'+INK+'"/><path d="M-9 -4v8M-13 0h8M3 0h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  else if(k==='sens')g+='<rect x="-27" y="-15" width="54" height="30" rx="6" fill="#0EA5E9" stroke="'+INK+'" stroke-width="2.4"/><circle cx="-10" r="8" fill="'+INK+'"/><circle cx="-10" r="3.4" fill="#7DD3FC"/><circle cx="13" r="8" fill="'+INK+'"/><circle cx="13" r="3.4" fill="#7DD3FC"/>';
  else if(k==='resist')return resist(cx,cy,s);
  else g+='<rect x="-21" y="-21" width="42" height="42" rx="6" fill="#334155" stroke="'+INK+'" stroke-width="2.4"/>'+[-8,8].map(function(x){return '<path d="M'+x+' -27v6M'+x+' 21v6M-27 '+x+'h6M21 '+x+'h6" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>'}).join('')+'<circle cx="-10" cy="-10" r="3" fill="#94A3B8"/><rect x="-8" y="-6" width="18" height="12" rx="2" fill="#475569"/>';
  return g+'</g>';
}
function cleanLabel(c){c=String(c||'').replace(/<[^>]+>/g,'');var m=c.split('→');c=m[m.length-1].trim();c=c.replace(/\s*\([^)]*\)\s*/g,' ').trim();c=c.replace(/^(ligar|ligue)\s+/i,'');return c.charAt(0).toUpperCase()+c.slice(1)}
function wrap(t,n){var w=t.split(' '),l=[],c='';w.forEach(function(x){if((c+' '+x).trim().length>n&&c){l.push(c);c=x}else c=(c+' '+x).trim()});if(c)l.push(c);if(l.length>2){l=l.slice(0,2);l[1]=l[1].replace(/.{0,2}$/,'')+'…'}return l}
function parseLig(d){var h='';(d.secs||[]).forEach(function(s){if(s.k==='lig'&&!h)h=s.h});var out=[],re=/<tr>\s*<td>([\s\S]*?)<\/td>\s*<td>([\s\S]*?)<\/td>/g,m;while((m=re.exec(h))){var a=m[1].replace(/<[^>]+>/g,'').trim(),b=m[2].replace(/<[^>]+>/g,'').trim();if(a)out.push([a,b])}if(!out.length&&h)out=parseProse(h);return out}

function parseProse(h){
  h=h.replace(/<div class="chipnote[\s\S]*?<\/div>/g,'');var t=h.split('</p>')[0].replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim(),out=[],gnd=false,seen={};
  t.split(/\.\s+|;\s+|\n/).forEach(function(cl){
    var re=/(GPIO\s*\d+|\bD\d{1,2}\b|\bA0\b|\b\d{1,2}(?=\s*\((?:SDA|SCL|TX|RX|MOSI|MISO|SCK|CS|CLK|DT)\)))\s*(?:\(([^)]*)\))?/g,m,first=-1,subj='';
    var pins=[];while((m=re.exec(cl)))pins.push({i:m.index,p:m[1],x:m[2]||''});
    if(!pins.length){if(/GND/.test(cl))gnd=true;return}
    subj=cl.slice(0,pins[0].i).replace(/\s*(no|nos|na|nas|em|ao|à|ligado|ligada|ligue|ligar|→|:)\s*$/i,'').replace(/^(ligue|ligar)\s+/i,'').trim();
    var tail=cl.split('→');tail=tail.length>1?tail[tail.length-1].replace(/GND.*$/,'').trim():'';
    pins.forEach(function(p){var pin=/^\d/.test(p.p)?'GPIO '+p.p:p.p.replace(/\s+/g,' ');var lab=p.x&&!/^(SDA|SCL|TX|RX|MOSI|MISO|SCK|CS|CLK|DT)$/i.test(p.x)?p.x:(subj||tail||'Componente');if(p.x&&/^(SDA|SCL|TX|RX|MOSI|MISO|SCK|CS|CLK|DT)$/i.test(p.x))pin+=' ('+p.x+')';
      if(!seen[pin]){seen[pin]=1;out.push([pin,lab.length>40?lab.slice(0,40):lab])}});
    if(/GND/.test(cl))gnd=true});
  if(out.length&&gnd)out.push(['GND','GND']);
  return out.length>=1?out.slice(0,12):[]}
function pinName(p){var m=p.match(/^([^(]+)(?:\(([^)]*)\))?/);return{n:(m?m[1]:p).trim(),x:m&&m[2]?m[2].trim():''}}
var GROUPK={oled:1,us:1,rfid:1,mpu:1,temp:0};
function group(rows){var g=[];rows.forEach(function(r){var pn=pinName(r[0]),isG=/^GND/i.test(pn.n),isP=/^(3V3|5V|VIN|VCC|3\.3V)/i.test(pn.n),k=isG?'gnd':kind(r[1]+' '+pn.x),L=cleanLabel(r[1]);var last=g[g.length-1];
  if(!isG&&last&&last.k===k&&GROUPK[k]&&!isP){last.pins.push({p:pn.n,x:pn.x||L});return}
  g.push({k:k,isG:isG,isP:isP,lbl:L,pins:[{p:pn.n,x:pn.x}]})});return g}
var NAMES={oled:'Display',us:'Sensor ultrassônico',rfid:'Leitor RFID',mpu:'Acelerômetro MPU6050'};
function diagram(d){
  var rows=parseLig(d);if(!rows.length)return '';
  var pc=PWC[d.pw]||'#F59E0B',P=pal(pc),gs=group(rows);
  var gnd=gs.filter(function(x){return x.isG}).slice(0,1),sg=gs.filter(function(x){return !x.isG});
  var all=sg.concat(gnd);
  var cnt=0;all.forEach(function(g){cnt+=g.pins.length});
  var gap=cnt<=7?70:cnt<=11?62:56,top=34,bw=150,bx=14,W=640,H=Math.max(300,cnt*gap+100),px=bx+bw,ex=352;
  var placa=d.placas?String(d.placas).replace(/^qualquer\s+/i,'').replace(/\s*\(.*$/,''):'ESP32';if(/^ESP32$/.test(placa))placa='ESP32';
  var o='<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" font-family="Poppins,Arial,sans-serif" role="img" aria-label="Diagrama de ligação">';
  o+='<defs><linearGradient id="dbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+P.soft+'"/><stop offset="1" stop-color="#fff"/></linearGradient><pattern id="dp" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="'+P.mid+'"/></pattern><linearGradient id="pcb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14606E"/><stop offset="1" stop-color="#0B3B46"/></linearGradient></defs>';
  o+='<rect width="'+W+'" height="'+H+'" rx="18" fill="url(#dbg)"/><rect width="'+W+'" height="'+H+'" rx="18" fill="url(#dp)"/><rect x="1" y="1" width="'+(W-2)+'" height="'+(H-2)+'" rx="17" fill="none" stroke="'+P.mid+'" stroke-width="2"/>';
  o+='<rect x="'+bx+'" y="'+top+'" width="'+bw+'" height="'+(H-2*top)+'" rx="16" fill="url(#pcb)" stroke="#082A33" stroke-width="3"/><rect x="'+(bx+bw/2-24)+'" y="'+(top-12)+'" width="48" height="20" rx="5" fill="#E2E8F0" stroke="#64748B" stroke-width="2.4"/>';
  o+='<rect x="'+(bx+14)+'" y="'+(top+42)+'" width="56" height="56" rx="7" fill="#111827" stroke="#334155" stroke-width="2"/><circle cx="'+(bx+bw-24)+'" cy="'+(top+28)+'" r="5" fill="#22C55E"/>';
  o+='<text x="'+(bx+14)+'" y="'+(top+28)+'" font-size="17" font-weight="800" fill="#E2F5F2">'+esc(placa)+'</text>';
  var y=top+78,wi=0;
  all.forEach(function(g){
    var n=g.pins.length,ys=g.pins.map(function(_,i){return y+i*gap}),cy=(ys[0]+ys[n-1])/2;
    var wc=g.isG?'#1E293B':g.isP?'#DC2626':WIRE[wi++%WIRE.length];
    var hh=Math.max(60,(n-1)*gap+60);
    g.pins.forEach(function(p,i){var yy=ys[i];
      var pn=p.p.length>11?p.p.slice(0,10)+'…':p.p,pfs=pn.length>6?(pn.length>8?12:14.5):17;
      o+='<rect x="'+(px-62)+'" y="'+(yy-17)+'" width="82" height="34" rx="17" fill="#FBBF24" stroke="#78350F" stroke-width="2.2"/><text x="'+(px-21)+'" y="'+(yy+6)+'" font-size="'+pfs+'" font-weight="800" fill="#451A03" text-anchor="middle">'+esc(pn)+'</text><circle cx="'+(px+26)+'" cy="'+yy+'" r="6" fill="#fff" stroke="#78350F" stroke-width="2.4"/>';
      var wcol=n>1?WIRE[(wi+i)%WIRE.length]:wc;
      o+='<path d="M'+(px+26)+' '+yy+'H'+(ex-6)+'" stroke="'+wcol+'" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M'+(px+26)+' '+(yy-1.8)+'H'+(ex-6)+'" stroke="#fff" stroke-opacity=".32" stroke-width="1.8" stroke-linecap="round" fill="none"/>';
      if(g.k==='led'&&!g.isG&&!g.isP)o+=resist((px+ex)/2+14,yy,.85);
      if(n>1&&p.x)o+='<text x="'+(ex-12)+'" y="'+(yy-10)+'" font-size="13.5" font-weight="800" fill="'+wcol+'" text-anchor="end">'+esc(p.x.slice(0,8))+'</text>';
      o+='<circle cx="'+ex+'" cy="'+yy+'" r="7" fill="'+wcol+'" stroke="#fff" stroke-width="2.4"/>'});
    if(g.isG){o+='<g transform="translate('+(ex+34)+' '+(cy-12)+')"><path d="M0 0v10M-17 10h34M-11 17h22M-5 24h10" stroke="#1E293B" stroke-width="4.4" stroke-linecap="round"/></g><text x="'+(ex+64)+'" y="'+(cy+6)+'" font-size="17" font-weight="700" fill="#334155">GND comum</text>'}
    else{var lab=n>1&&NAMES[g.k]?NAMES[g.k]:g.lbl,ls=wrap(lab,15);
      o+='<rect x="'+(ex+14)+'" y="'+(cy-hh/2)+'" width="'+(W-ex-28)+'" height="'+hh+'" rx="15" fill="#fff" stroke="'+P.mid+'" stroke-width="2"/><rect x="'+(ex+14)+'" y="'+(cy-hh/2)+'" width="10" height="'+hh+'" rx="5" fill="'+pc+'"/>';
      o+='<g class="ic3" data-k="'+g.k+'" data-l="'+esc(g.lbl||'')+'" data-x="'+(ex+62)+'" data-y="'+cy+'">'+icon(g.k,g.lbl,ex+62,cy,.82,pc)+'</g>';
      ls.forEach(function(t,i){o+='<text x="'+(ex+98)+'" y="'+(cy+(ls.length>1?(i?13:-6):6))+'" font-size="17" font-weight="700" fill="#0F172A">'+esc(t)+'</text>'})}
    y+=n*gap});
  return o+'</svg>'}
var CP={};
function cover(d,n){
  var pc=PWC[d.pw]||'#F59E0B',P=pal(pc),v=hsl(pc),rows=parseLig(d),parts=[],seen={};
  rows.forEach(function(r){var k=kind(r[1]+' '+r[0]);if(/^GND/i.test(r[0])||k==='bat'||k==='chip')return;var key=k+(k==='led'?ledColor(r[1]):'');if(seen[key])return;seen[key]=1;parts.push([k,r[1]])});
  if(!parts.length)(d.mat||[]).forEach(function(m){var t=m.i||'';if(/esp|protoboard|jumper|cabo|fio|resistor|usb|fonte/i.test(t))return;var k=kind(t);if(k==='chip'||k==='bat'||seen[k])return;seen[k]=1;parts.push([k,t])});
  if(!parts.length)parts.push(['chip','']);
  var hasLed=parts.some(function(p){return p[0]==='led'}),seed=(n||1)*7;
  var plc=String(d.placas||'ESP32').replace(/^qualquer\s+/i,'').replace(/\s*\(.*$/,'');if(/8266/.test(plc))plc='ESP8266';else if(/^ESP32$/.test(plc))plc='ESP32';else plc=plc.replace('ESP32-','');if(plc.length>9)plc='ESP32';
  var o='<svg viewBox="0 0 820 340" xmlns="http://www.w3.org/2000/svg" font-family="Poppins,Arial,sans-serif" role="img" aria-label="Ilustração do projeto"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+P.a+'"/><stop offset="1" stop-color="'+P.b+'"/></linearGradient><linearGradient id="cgl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="sh" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="9" stdDeviation="9" flood-color="#000" flood-opacity=".3"/></filter><pattern id="ph" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="2.6" fill="#CBD5E1"/></pattern></defs>';
  o+='<rect width="820" height="340" rx="20" fill="url(#cg)"/><rect width="820" height="170" rx="20" fill="url(#cgl)"/>';
  o+='<circle cx="690" cy="40" r="170" fill="#fff" opacity=".08"/><circle cx="90" cy="330" r="130" fill="#000" opacity=".1"/><circle cx="760" cy="320" r="90" fill="'+col(v[0]+60,.8,.6)+'" opacity=".25"/>';
  for(var i=0;i<6;i++){var y=26+i*52+(seed%4)*4,x=(i*149+seed*29)%340;o+='<path d="M'+x+' '+y+'h'+(90+i*14)+'l20 20h80" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="none" stroke="#fff" stroke-opacity=".24" stroke-width="3"/>'}
  var conf=['#FDE047','#F472B6','#22D3EE','#A3E635','#FFFFFF'];
  for(i=0;i<16;i++){var cx=(i*97+seed*53)%800+10,cy=(i*61+seed*31)%320+8,cc=conf[i%5],r=(i*37+seed)%360;o+=i%3===0?'<circle cx="'+cx+'" cy="'+cy+'" r="'+(3+i%4)+'" fill="'+cc+'" opacity=".7"/>':'<rect x="'+cx+'" y="'+cy+'" width="'+(8+i%3*3)+'" height="'+(4+i%2*2)+'" rx="2" fill="'+cc+'" opacity=".65" transform="rotate('+r+' '+cx+' '+cy+')"/>'}
  o+='<!--P-->';CP[n]={parts:parts,plc:plc};
  o+='<g filter="url(#sh)" transform="translate(372 52) rotate(3 200 120)"><rect width="400" height="236" rx="18" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="3"/><rect x="14" y="14" width="372" height="208" rx="10" fill="url(#ph)"/><rect x="14" y="14" width="372" height="9" rx="4" fill="#EF4444" opacity=".8"/><rect x="14" y="213" width="372" height="9" rx="4" fill="#3B82F6" opacity=".8"/><rect x="186" y="26" width="28" height="184" fill="#E2E8F0"/></g>';
  /* placa */
  o+='<g filter="url(#sh)" transform="translate(74 62) rotate(-7 100 110)"><rect width="206" height="226" rx="18" fill="#0F3B46" stroke="#082A33" stroke-width="3.4"/><rect x="66" y="-14" width="76" height="28" rx="6" fill="#E2E8F0" stroke="#64748B" stroke-width="2.6"/><rect x="62" y="70" width="82" height="82" rx="8" fill="#111827" stroke="#334155" stroke-width="2.4"/><text x="103" y="119" font-size="16" font-weight="800" fill="#94A3B8" text-anchor="middle">'+esc(plc)+'</text>';
  for(i=0;i<10;i++)o+='<rect x="-7" y="'+(18+i*20)+'" width="16" height="10" rx="2.4" fill="#FBBF24"/><rect x="197" y="'+(18+i*20)+'" width="16" height="10" rx="2.4" fill="#FBBF24"/>';
  o+='<circle cx="34" cy="200" r="7" fill="#22C55E"/><circle cx="56" cy="200" r="7" fill="#F43F5E"/></g>';
  /* fios saindo da placa para a protoboard */
  var slots=[[470,120],[580,200],[690,120],[620,262]],wcs=['#F43F5E','#22D3EE','#FACC15','#A3E635'];
  var use=parts.slice(0,4);
  use.forEach(function(p,i){var sx=282,sy=96+i*34;o+='<path d="M'+sx+' '+sy+'C'+(sx+60)+' '+sy+' '+(slots[i][0]-70)+' '+slots[i][1]+' '+(slots[i][0]-30)+' '+slots[i][1]+'" fill="none" stroke="'+wcs[i%4]+'" stroke-width="6" stroke-linecap="round"/><path d="M'+sx+' '+(sy-1.6)+'C'+(sx+60)+' '+(sy-1.6)+' '+(slots[i][0]-70)+' '+(slots[i][1]-1.6)+' '+(slots[i][0]-30)+' '+(slots[i][1]-1.6)+'" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.8" stroke-linecap="round"/>'});
  use.forEach(function(p,i){var s=p[0]==='oled'||p[0]==='ws'||p[0]==='us'?1.45:1.7;o+='<g filter="url(#sh)">'+icon(p[0],p[1],slots[i][0],slots[i][1],s,pc)+'</g>'});
  if(hasLed)o+=resist(535,170,1.25);
  return o+'</svg>'}

function partKind(n){n=(n||'').toLowerCase();var _k=K2(n);if(_k)return _k;
  if(/resistor/.test(n))return 'resist';
  if(/esp32|esp8266|devkit|wemos|nodemcu|esp-?01|d1 mini|placa/.test(n)&&!/sensor|módulo|modulo/.test(n))return 'esp';
  if(/protoboard|breadboard/.test(n))return 'proto';
  if(/jumper|fio|cabo(?!.*usb)|dupont/.test(n))return 'wire';
  if(/usb|carregador/.test(n))return 'usb';
  if(/fonte|adaptador de energia|alimenta|bateria|pilha|power/.test(n))return /fonte/.test(n)?'psu':'bat';
  if(/capacitor|diodo|transistor|mosfet|regulador|divisor/.test(n))return 'cap';
  var k=kind(n);return k;}
function extraIcon(k,cx,cy,s,pc){var g='<g transform="translate('+cx+' '+cy+') scale('+s+')">',INK='#0f172a';
  if(k==='esp')g+='<rect x="-17" y="-26" width="34" height="52" rx="5" fill="#0F3B46" stroke="'+INK+'" stroke-width="2.4"/><rect x="-8" y="-33" width="16" height="9" rx="2" fill="#E2E8F0" stroke="#64748B" stroke-width="2"/><rect x="-9" y="-10" width="18" height="18" rx="2" fill="#111827"/>'+[-18,-9,0,9,18].map(function(y){return '<rect x="-21" y="'+y+'" width="6" height="4" rx="1" fill="#FBBF24"/><rect x="15" y="'+y+'" width="6" height="4" rx="1" fill="#FBBF24"/>'}).join('');
  else if(k==='proto')g+='<rect x="-27" y="-20" width="54" height="40" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2.4"/><rect x="-27" y="-20" width="54" height="5" fill="#EF4444"/><rect x="-27" y="15" width="54" height="5" fill="#3B82F6"/>'+[-18,-9,0,9,18].map(function(x){return [-8,0,8].map(function(y){return '<circle cx="'+x+'" cy="'+y+'" r="1.8" fill="#64748B"/>'}).join('')}).join('');
  else if(k==='wire')g+='<path d="M-26 12C-10 12 -14 -12 2 -12S14 4 26 -8" fill="none" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/><path d="M-26 -4C-8 -4 -12 16 4 16S16 0 26 8" fill="none" stroke="#3B82F6" stroke-width="5" stroke-linecap="round"/>';
  else if(k==='usb')g+='<rect x="-22" y="-8" width="26" height="16" rx="3" fill="#CBD5E1" stroke="'+INK+'" stroke-width="2.4"/><rect x="-16" y="-3" width="6" height="6" fill="'+INK+'"/><rect x="-7" y="-3" width="6" height="6" fill="'+INK+'"/><path d="M4 0h8c8 0 8-14 16-14" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>';
  else if(k==='psu')g+='<rect x="-20" y="-18" width="40" height="36" rx="6" fill="#1e293b" stroke="'+INK+'" stroke-width="2.4"/><path d="M-4 -10l-6 12h8l-4 10 12-14h-8l4-8z" fill="#FACC15"/><path d="M20 0h8" stroke="#475569" stroke-width="4" stroke-linecap="round"/>';
  else if(k==='cap')g+='<rect x="-10" y="-18" width="20" height="30" rx="4" fill="#1D4ED8" stroke="'+INK+'" stroke-width="2.4"/><rect x="-10" y="-18" width="6" height="30" fill="#93C5FD"/><path d="M-5 12v12M5 12v12" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>';
  else return '';
  return g+'</g>'}
var _icon=icon;icon=function(k,l,cx,cy,s,pc){return extraIcon(k,cx,cy,s,pc)||_icon(k,l,cx,cy,s,pc)};
var GEN={esp:1,usb:1,wire:1,proto:1,resist:1,psu:1,bat:1,cap:1,misc:1,phone:1};
function short(n){n=String(n||'').replace(/\s*\(.*?\)/g,'').split(/[,;]/)[0].trim();return n.length>26?n.slice(0,25)+'…':n}
function mini(k,l,pc,sz){return '<svg viewBox="-36 -36 72 72" width="'+sz+'" height="'+sz+'" aria-hidden="true">'+(k==='resist'?resist(0,0,1.15):icon(k,l,0,0,1,pc))+'</svg>'}
function strip(d,have){
  var m=(d.mat||[]).map(function(x,i){return{i:i,n:x.i,q:x.q,k:partKind(x.i)}});if(!m.length)return '';
  var pc=PWC[d.pw]||'#F59E0B',P=pal(pc);
  var ord=m.filter(function(x){return !GEN[x.k]}).concat(m.filter(function(x){return GEN[x.k]}));
  return '<div class="pstrip" style="--pc:'+pc+'"><div class="pst"><b>Peças necessárias</b><span>'+m.length+' '+(m.length>1?'itens':'item')+' · toque para ver a lista</span></div><div class="psc">'+ord.map(function(x){return '<button type="button" class="pch'+(have&&have.indexOf(x.i)>-1?' have':'')+'" data-go="parts"><span class="pci" data-k="'+x.k+'" data-l="'+esc(x.n)+'" style="background:'+P.soft+'">'+mini(x.k,x.n,pc,38)+'</span><span class="pct"><b>'+esc(short(x.n))+'</b>'+(x.q?'<small>×'+esc(x.q)+'</small>':'')+'</span></button>'}).join('')+'</div></div>'}
var TH={};
function thumb(n){if(TH[n])return TH[n];var raw=window.PDATA&&window.PDATA[n];if(!raw)return '';var pc=PWC[raw.pw]||'#F59E0B',P=pal(pc),rows=[];try{rows=parseLig(raw)}catch(e){}
  var k='chip',lbl='';for(var i=0;i<rows.length;i++){if(/^GND/i.test(rows[i][0]))continue;var kk=kind(rows[i][1]+' '+rows[i][0]);if(kk!=='chip'&&kk!=='bat'){k=kk;lbl=rows[i][1];break}}
  if(k==='chip')(raw.mat||[]).some(function(x){var pk=partKind(x.i);if(!GEN[pk]&&pk!=='chip'){k=pk;lbl=x.i;return true}return false});
  if(k==='chip'){k='esp'}
  var id='t'+n,svg='<svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true" data-k="'+k+'" data-l="'+esc(lbl)+'"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+P.a+'"/><stop offset="1" stop-color="'+P.b+'"/></linearGradient></defs><rect width="44" height="44" fill="url(#'+id+')"/><circle cx="36" cy="6" r="14" fill="#fff" opacity=".14"/>'+(k==='resist'?resist(22,22,.8):icon(k,lbl,22,22,.62,pc))+'</svg>';
  return TH[n]=svg}
var U=0;function uid(x){var u='_'+(++U);return x.replace(/(id="|url\(#)(cgl|cg|sh|ph|dbg|dp|pcb)/g,'$1$2'+u)}
var _c=cover,_d=diagram;cover=function(d,n){return uid(_c(d,n))};diagram=function(d){var r=_d(d);return r?uid(r):r};
window.ART={cover:cover,diagram:diagram,strip:strip,thumb:thumb,PWC:PWC,CP:CP,esc:esc,pk:partKind};
})();

/* Capas: quando o projeto tem diagrama de ligação, a capa é o próprio diagrama (estilo Fritzing). */
(function(){
  var A=window.ART;if(!A||A.__fz)return;A.__fz=1;var c0=A.cover;
  A.cover=function(d,n){
    try{
      if(window.FZ&&window.NET&&window.NET[n]){
        var s=window.FZ.render(window.NET[n]);
        var m=s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
        if(m){
          s=s.replace('<svg class="fz"','<svg class="fz fzcover" preserveAspectRatio="xMidYMid meet"');
          s=s.replace(/(<svg[^>]*>)/,'$1<rect x="0" y="0" width="'+m[1]+'" height="'+m[2]+'" fill="#1b1f24"/>');
          return s;
        }
      }
    }catch(e){}
    return c0(d,n);
  };
})();
