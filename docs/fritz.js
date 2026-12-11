/* Esquema de ligação no estilo "Fritzing": placa no centro, peças desenhadas ao redor,
   fios coloridos por função e legenda. Gera o SVG a partir de uma lista de ligações (NET). */
(function(){
'use strict';
var K=3.55;                       // unidades por mm
var BW=100,BH=190,PITCH=9.02;     // placa DevKit de 38 pinos, vertical, USB embaixo
var PADL=5,PADR=95,PY0=12,NP=19;
var LEFT=['3V3','EN','VP','VN','GPIO34','GPIO35','GPIO32','GPIO33','GPIO25','GPIO26','GPIO27','GPIO14','GPIO12','GND','GPIO13','SD2','SD3','CMD','VIN'];
var RIGHT=['GND','GPIO23','GPIO22','TX','RX','GPIO21','GND','GPIO19','GPIO18','GPIO5','GPIO17','GPIO16','GPIO4','GPIO0','GPIO2','GPIO15','SD1','SD0','CLK'];
var SILKL=['3V3','EN','VP','VN','34','35','32','33','25','26','27','14','12','GND','13','D2','D3','CMD','5V'];
var SILKR=['GND','23','22','TX','RX','21','GND','19','18','5','17','16','4','0','2','15','D1','D0','CLK'];
var ALIAS={'TX0':'TX','RX0':'RX','TXD':'TX','RXD':'RX','5V':'VIN','V5':'VIN','VP':'GPIO36','VN':'GPIO39','GPIO1':'TX','GPIO3':'RX'};
LEFT[2]='GPIO36';LEFT[3]='GPIO39';
var BOARDS={
 esp32:{BW:100,BH:190,PADL:5,PADR:95,PY0:12,n:19,LEFT:LEFT.slice(),RIGHT:RIGHT.slice(),SILKL:SILKL.slice(),SILKR:SILKR.slice(),ALIAS:ALIAS,gnd:[{s:'L',i:13},{s:'R',i:0},{s:'R',i:6}]},
 cam:{BW:92,BH:134,PADL:5,PADR:87,PY0:52,n:8,LEFT:['5V','GND','GPIO12','GPIO13','GPIO15','GPIO14','GPIO2','GPIO4'],RIGHT:['3V3','GPIO16','GPIO0','GND','VCC','U0R','U0T','GND'],SILKL:['5V','GND','IO12','IO13','IO15','IO14','IO2','IO4'],SILKR:['3V3','IO16','IO0','GND','VCC','U0R','U0T','GND'],ALIAS:{'VIN':'5V','V5':'5V','RX':'U0R','TX':'U0T','RXD':'U0R','TXD':'U0T','U0RXD':'U0R','U0TXD':'U0T'},gnd:[{s:'L',i:1},{s:'R',i:3},{s:'R',i:7}]},
 s3:{gen:'ESP32-S3',BW:100,BH:250,PADL:5,PADR:95,PY0:12,n:22,LEFT:['3V3','3V3','RST','GPIO4','GPIO5','GPIO6','GPIO7','GPIO15','GPIO16','GPIO17','GPIO18','GPIO8','GPIO3','GPIO46','GPIO9','GPIO10','GPIO11','GPIO12','GPIO13','GPIO14','5V','GND'],RIGHT:['GND','GPIO43','GPIO44','GPIO1','GPIO2','GPIO42','GPIO41','GPIO40','GPIO39','GPIO38','GPIO37','GPIO36','GPIO35','GPIO0','GPIO45','GPIO48','GPIO47','GPIO21','GPIO20','GPIO19','GND','GND'],SILKL:['3V3','3V3','RST','4','5','6','7','15','16','17','18','8','3','46','9','10','11','12','13','14','5V','GND'],SILKR:['GND','43','44','1','2','42','41','40','39','38','37','36','35','0','45','48','47','21','20','19','GND','GND'],ALIAS:{'VIN':'5V','V5':'5V','TX':'GPIO43','RX':'GPIO44'},gnd:[{s:'L',i:21},{s:'R',i:0},{s:'R',i:20},{s:'R',i:21}]},
 c3:{gen:'ESP32-C3',BW:92,BH:128,PADL:5,PADR:87,PY0:44,n:8,LEFT:['5V','GND','3V3','GPIO4','GPIO3','GPIO2','GPIO1','GPIO0'],RIGHT:['GPIO5','GPIO6','GPIO7','GPIO8','GPIO9','GPIO10','GPIO20','GPIO21'],SILKL:['5V','G','3V3','4','3','2','1','0'],SILKR:['5','6','7','8','9','10','20','21'],ALIAS:{'VIN':'5V','V5':'5V'},gnd:[{s:'L',i:1}]},
 d1:{BW:92,BH:128,PADL:5,PADR:87,PY0:44,n:8,LEFT:['RST','A0','D0','D5','D6','D7','D8','3V3'],RIGHT:['TX','RX','D1','D2','D3','D4','GND','5V'],SILKL:['RST','A0','D0','D5','D6','D7','D8','3V3'],SILKR:['TX','RX','D1','D2','D3','D4','G','5V'],ALIAS:{'VIN':'5V','V5':'5V','TXD':'TX','RXD':'RX'},gnd:[{s:'R',i:6}]}
};
var CUR=BOARDS.esp32;
function useBoard(nm){CUR=BOARDS[nm||'esp32']||BOARDS.esp32;BW=CUR.BW;BH=CUR.BH;PADL=CUR.PADL;PADR=CUR.PADR;PY0=CUR.PY0;NP=CUR.n;LEFT=CUR.LEFT;RIGHT=CUR.RIGHT;SILKL=CUR.SILKL;SILKR=CUR.SILKR;ALIAS=CUR.ALIAS}
function pinInfo(name,pref,y){
  name=ALIAS[name]||name;
  var li=LEFT.indexOf(name),ri=RIGHT.indexOf(name);
  if(name==='GND'){
    var opts=CUR.gnd.slice();
    var best=null,bd=1e9;opts.forEach(function(o){if(pref&&o.s!==pref)return;var d=Math.abs(PY0+o.i*PITCH-(y==null?BH/2:y));if(d<bd){bd=d;best=o}});
    if(!best)best=opts[0];return best}
  if(li>=0&&ri>=0)return {s:pref||'L',i:pref==='R'?ri:li};
  if(li>=0)return {s:'L',i:li};
  if(ri>=0)return {s:'R',i:ri};
  return null}
var COL={p:['#d92d20','#7a1410','Energia (+): 3,3 V ou 5 V'],g:['#1f2328','#000','Terra (−)'],s:['#f2b705','#8a6500','Sinal'],d:['#2f7ae5','#123e80','Dados'],c:['#f08c00','#7a4700','Ritmo'],o:['#2fa84f','#14502a','Sinal para luz ou saída']};
var uid=0;
function G(){return '<defs>'+
'<linearGradient id="fzPcbB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b6fd1"/><stop offset="1" stop-color="#174a9a"/></linearGradient>'+
'<linearGradient id="fzPcbR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e03a3a"/><stop offset="1" stop-color="#a51d1d"/></linearGradient>'+
'<linearGradient id="fzPcbK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3238"/><stop offset="1" stop-color="#14171a"/></linearGradient>'+
'<linearGradient id="fzPcbG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f9e44"/><stop offset="1" stop-color="#1b6b2d"/></linearGradient>'+
'<linearGradient id="fzPcbP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7048c6"/><stop offset="1" stop-color="#432a85"/></linearGradient>'+
'<linearGradient id="fzSil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f5f6"/><stop offset=".5" stop-color="#bfc4c9"/><stop offset="1" stop-color="#8e949a"/></linearGradient>'+
'<linearGradient id="fzSilH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8e949a"/><stop offset=".4" stop-color="#f4f5f6"/><stop offset="1" stop-color="#9aa0a6"/></linearGradient>'+
'<linearGradient id="fzWht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe3e7"/></linearGradient>'+
'<linearGradient id="fzLed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".55" stop-color="#e03131"/><stop offset="1" stop-color="#a61e1e"/></linearGradient>'+
'<linearGradient id="fzLedG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#69db7c"/><stop offset=".55" stop-color="#2f9e44"/><stop offset="1" stop-color="#1b6b2d"/></linearGradient>'+
'<linearGradient id="fzLedY" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset=".55" stop-color="#f2b705"/><stop offset="1" stop-color="#b58100"/></linearGradient>'+
'<linearGradient id="fzLedB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74c0fc"/><stop offset=".55" stop-color="#1c7ed6"/><stop offset="1" stop-color="#0b4f8f"/></linearGradient>'+
'<linearGradient id="fzSrv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b8ff0"/><stop offset="1" stop-color="#1b56b0"/></linearGradient>'+
'<linearGradient id="fzBrn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dcae"/><stop offset=".55" stop-color="#d9b877"/><stop offset="1" stop-color="#a98445"/></linearGradient>'+
'<radialGradient id="fzHi" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
'<filter id="fzSh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0b1b3a" flood-opacity=".28"/></filter>'+
'</defs>'}

/* ---------- placa ---------- */
function board(used){
  if(CUR===BOARDS.d1)return boardD1(used);
  if(CUR===BOARDS.cam)return boardCam(used);
  if(CUR.gen)return boardGen(used);
  var s='<g filter="url(#fzSh)"><rect x="0" y="0" width="'+BW+'" height="'+BH+'" rx="5" fill="url(#fzPcbK)"/></g>';
  // antena
  s+='<rect x="28" y="4" width="44" height="26" rx="2" fill="#0d0f11"/><path d="M32 10h36M32 10v6h28v6h-22v5" fill="none" stroke="#c9a227" stroke-width="1.6" opacity=".85"/>';
  // módulo
  s+='<rect x="28" y="28" width="44" height="76" rx="2.5" fill="url(#fzSil)" stroke="#7d8389" stroke-width=".6"/><rect x="28" y="28" width="44" height="76" rx="2.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".8"/>'+
   '<g fill="#6d7378" font-family="Arial,sans-serif"><text x="50" y="62" font-size="4.6" font-weight="700" text-anchor="middle">ESP-WROOM-32</text></g>'+
   '<circle cx="50" cy="44" r="7.5" fill="none" stroke="#7d8389" stroke-width="1"/><path d="M45.5 46.5a6 6 0 0 1 9 0M47.5 44a3.4 3.4 0 0 1 5 0" fill="none" stroke="#7d8389" stroke-width="1"/><circle cx="50" cy="48" r=".9" fill="#7d8389"/>'+
   '<rect x="58" y="84" width="9" height="9" rx="1" fill="#9aa0a6"/>';
  // componentes pequenos
  s+='<rect x="30" y="112" width="15" height="15" rx="1.5" fill="#0b0c0d" stroke="#3a3f44" stroke-width=".6"/><g fill="#8f959b"><rect x="28" y="115" width="3" height="1.6"/><rect x="28" y="119" width="3" height="1.6"/><rect x="28" y="123" width="3" height="1.6"/><rect x="44" y="115" width="3" height="1.6"/><rect x="44" y="119" width="3" height="1.6"/><rect x="44" y="123" width="3" height="1.6"/></g>'+
   '<rect x="52" y="112" width="18" height="14" rx="1" fill="#0b0c0d" stroke="#3a3f44" stroke-width=".6"/><rect x="56" y="108" width="14" height="6" fill="#9aa0a6"/>'+
   '<rect x="34" y="134" width="8" height="11" rx="1" fill="#c9a227"/><rect x="58" y="134" width="8" height="11" rx="1" fill="#c9a227"/>'+
   '<g fill="#2a2e33" stroke="#555b61" stroke-width=".5"><rect x="30" y="150" width="13" height="11" rx="1.5"/><rect x="57" y="150" width="13" height="11" rx="1.5"/></g><circle cx="36.5" cy="155.5" r="3.2" fill="#d9dde1"/><circle cx="63.5" cy="155.5" r="3.2" fill="#d9dde1"/>';
  // usb micro
  s+='<rect x="34" y="166" width="32" height="25" rx="2" fill="url(#fzSil)" stroke="#7d8389" stroke-width=".7"/><rect x="39" y="170" width="22" height="9" rx="1" fill="#2a2e33"/><rect x="39" y="172" width="22" height="2.4" fill="#454b52"/>';
  // pinos + legendas
  for(var i=0;i<NP;i++){
    var y=PY0+i*PITCH,uL=used.L[i],uR=used.R[i];
    s+=pad(PADL,y,uL)+pad(PADR,y,uR);
    s+='<text x="'+(PADL+7)+'" y="'+(y+2.2)+'" font-size="5.6" fill="'+(uL?'#fff':'#9aa3ab')+'" font-weight="'+(uL?700:500)+'" font-family="Arial,sans-serif">'+SILKL[i]+'</text>';
    s+='<text x="'+(PADR-7)+'" y="'+(y+2.2)+'" font-size="5.6" text-anchor="end" fill="'+(uR?'#fff':'#9aa3ab')+'" font-weight="'+(uR?700:500)+'" font-family="Arial,sans-serif">'+SILKR[i]+'</text>';
  }
  return s}
function boardGen(used){
  var s='<g filter="url(#fzSh)"><rect x="0" y="0" width="'+BW+'" height="'+BH+'" rx="4" fill="url(#fzPcbK)"/></g>';
  s+='<rect x="26" y="4" width="'+(BW-52)+'" height="20" rx="1.5" fill="#0d0f11"/><path d="M30 9h'+(BW-60)+'M30 9v5h'+(BW-70)+'v5h-20" fill="none" stroke="#c9a227" stroke-width="1.4" opacity=".85"/>';
  s+='<rect x="24" y="26" width="'+(BW-48)+'" height="34" rx="2" fill="url(#fzSil)" stroke="#7d8389" stroke-width=".6"/><text x="'+(BW/2)+'" y="46" font-size="5" font-weight="700" text-anchor="middle" fill="#6d7378" font-family="Arial,sans-serif">'+CUR.gen+'</text>';
  s+='<rect x="'+(BW/2-16)+'" y="'+(BH-26)+'" width="32" height="24" rx="2" fill="url(#fzSil)" stroke="#7d8389" stroke-width=".7"/><rect x="'+(BW/2-11)+'" y="'+(BH-21)+'" width="22" height="8" rx="1" fill="#2a2e33"/>';
  for(var i=0;i<NP;i++){var y=PY0+i*PITCH,uL=used.L[i],uR=used.R[i];
    s+=pad(PADL,y,uL)+pad(PADR,y,uR);
    s+='<text x="'+(PADL+7)+'" y="'+(y+2.2)+'" font-size="5.6" fill="'+(uL?'#fff':'#9aa3ab')+'" font-weight="'+(uL?700:500)+'" font-family="Arial,sans-serif">'+SILKL[i]+'</text>';
    s+='<text x="'+(PADR-7)+'" y="'+(y+2.2)+'" font-size="5.6" text-anchor="end" fill="'+(uR?'#fff':'#9aa3ab')+'" font-weight="'+(uR?700:500)+'" font-family="Arial,sans-serif">'+SILKR[i]+'</text>'}
  return s}
function boardCam(used){
  var s='<g filter="url(#fzSh)"><rect x="0" y="0" width="'+BW+'" height="'+BH+'" rx="4" fill="url(#fzPcbB)"/></g>';
  s+='<rect x="26" y="5" width="40" height="30" rx="2" fill="#1b1d20" stroke="#3a3f44" stroke-width=".7"/><circle cx="46" cy="20" r="10" fill="#0b0c0d" stroke="#8d9399" stroke-width="1.4"/><circle cx="46" cy="20" r="5.2" fill="#243447"/><circle cx="43.6" cy="17.6" r="1.6" fill="#6f8fb3" opacity=".8"/>';
  s+='<rect x="30" y="38" width="32" height="9" rx="1" fill="#c9a227" opacity=".85"/>';
  s+='<rect x="24" y="52" width="44" height="34" rx="2" fill="url(#fzSil)" stroke="#7d8389" stroke-width=".6"/><text x="46" y="73" font-size="5.2" font-weight="700" text-anchor="middle" fill="#6d7378" font-family="Arial,sans-serif">ESP32-S</text>';
  s+='<rect x="30" y="92" width="32" height="16" rx="1.5" fill="#0b0c0d" stroke="#3a3f44" stroke-width=".6"/><rect x="26" y="112" width="40" height="18" rx="2" fill="#2a2e33"/><path d="M30 118h32M30 124h32" stroke="#8d9399" stroke-width=".6"/><text x="46" y="108" font-size="3.6" text-anchor="middle" fill="#9aa1a8" font-family="Arial,sans-serif">microSD</text>';
  for(var i=0;i<NP;i++){var y=PY0+i*PITCH,uL=used.L[i],uR=used.R[i];
    s+=pad(PADL,y,uL)+pad(PADR,y,uR);
    s+='<text x="'+(PADL+7)+'" y="'+(y+2.2)+'" font-size="5.8" fill="'+(uL?'#fff':'#c3d3f0')+'" font-weight="'+(uL?700:500)+'" font-family="Arial,sans-serif">'+SILKL[i]+'</text>';
    s+='<text x="'+(PADR-7)+'" y="'+(y+2.2)+'" font-size="5.8" text-anchor="end" fill="'+(uR?'#fff':'#c3d3f0')+'" font-weight="'+(uR?700:500)+'" font-family="Arial,sans-serif">'+SILKR[i]+'</text>'}
  return s}
function boardD1(used){
  var s='<g filter="url(#fzSh)"><rect x="0" y="0" width="'+BW+'" height="'+BH+'" rx="4" fill="url(#fzPcbB)"/></g>';
  s+='<rect x="26" y="4" width="40" height="22" rx="1.5" fill="#0d0f11"/><path d="M30 9h32M30 9v5h26v5h-20" fill="none" stroke="#c9a227" stroke-width="1.4" opacity=".85"/>';
  s+='<rect x="24" y="24" width="44" height="40" rx="2" fill="url(#fzSil)" stroke="#7d8389" stroke-width=".6"/><text x="46" y="48" font-size="5.2" font-weight="700" text-anchor="middle" fill="#6d7378" font-family="Arial,sans-serif">ESP-12F</text>';
  s+='<rect x="30" y="76" width="14" height="14" rx="1.5" fill="#0b0c0d" stroke="#3a3f44" stroke-width=".6"/><rect x="52" y="78" width="12" height="9" rx="1" fill="#0b0c0d" stroke="#3a3f44" stroke-width=".6"/><rect x="34" y="96" width="9" height="7" rx="1" fill="#c9a227"/>';
  s+='<rect x="28" y="110" width="36" height="18" rx="2" fill="url(#fzSil)" stroke="#7d8389" stroke-width=".7"/><rect x="33" y="115" width="26" height="8" rx="1" fill="#2a2e33"/>';
  for(var i=0;i<NP;i++){var y=PY0+i*PITCH,uL=used.L[i],uR=used.R[i];
    s+=pad(PADL,y,uL)+pad(PADR,y,uR);
    s+='<text x="'+(PADL+7)+'" y="'+(y+2.2)+'" font-size="5.8" fill="'+(uL?'#fff':'#c3d3f0')+'" font-weight="'+(uL?700:500)+'" font-family="Arial,sans-serif">'+SILKL[i]+'</text>';
    s+='<text x="'+(PADR-7)+'" y="'+(y+2.2)+'" font-size="5.8" text-anchor="end" fill="'+(uR?'#fff':'#c3d3f0')+'" font-weight="'+(uR?700:500)+'" font-family="Arial,sans-serif">'+SILKR[i]+'</text>'}
  return s}
function pad(x,y,u){return '<circle cx="'+x+'" cy="'+y+'" r="3.4" fill="#c9a227"/><circle cx="'+x+'" cy="'+y+'" r="1.5" fill="#14171a"/>'+(u?'<circle cx="'+x+'" cy="'+y+'" r="5" fill="none" stroke="#ffd43b" stroke-width="1"/>':'')}

/* ---------- peças (terminais no x=0, lado esquerdo) ---------- */
var LEG='stroke="#b9bfc6" stroke-width="2.2" stroke-linecap="round"';
function legs(ys,x2){return ys.map(function(y){return '<path d="M1.5 '+y+'H'+x2+'" '+LEG+' fill="none"/>'}).join('')}
var PART={};
PART.led=function(o){var g={red:'fzLed',green:'fzLedG',yellow:'fzLedY',blue:'fzLedB'}[o.cor||'red']||'fzLed';
  return {w:68,h:30,pins:{A:[0,10],K:[0,20]},lab:{A:'+',K:'−'},ptxt:{A:'perna mais longa do LED (+)',K:'perna mais curta do LED (−)'},
  svg:legs([10,20],32)+'<rect x="30" y="4" width="5" height="23" rx="1.5" fill="#8d1f1f" opacity=".75"/><path d="M35 5H54A11 11 0 0 1 54 26H35z" fill="url(#'+g+')"/><path d="M37 8H53" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/><path d="M42 10v11M42 15.5h9" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/><ellipse cx="57" cy="15.5" rx="5" ry="7" fill="url(#fzHi)" opacity=".7"/>'}};
PART.btn=function(){return {w:52,h:44,pins:{A:[0,10],B:[0,34]},ptxt:{A:'um lado do botão',B:'o outro lado do botão'},
  svg:legs([10,34],14)+'<path d="M38 10H50M38 34H50" '+LEG+' fill="none"/><rect x="12" y="2" width="28" height="40" rx="4" fill="#2b2f34"/><rect x="14" y="4" width="24" height="36" rx="3" fill="url(#fzSil)" opacity=".92"/><circle cx="26" cy="22" r="10.5" fill="#1b1e22"/><circle cx="26" cy="22" r="8.5" fill="#3a3f46"/><ellipse cx="23" cy="19" rx="4" ry="3" fill="url(#fzHi)"/>'}};
PART.dht22=function(){var d='';for(var r=0;r<5;r++)for(var c=0;c<6;c++)d+='<circle cx="'+(30+c*6)+'" cy="'+(10+r*6)+'" r="1.7" fill="#9aa3ac"/>';
  return {w:68,h:42,pins:{VCC:[0,9],DATA:[0,19],GND:[0,29]},
  svg:legs([9,19,29],22)+'<rect x="22" y="1" width="46" height="40" rx="3" fill="url(#fzWht)" stroke="#b7bec6" stroke-width=".8"/><rect x="26" y="5" width="38" height="32" rx="2" fill="#e8ecef"/>'+d+'<rect x="22" y="1" width="46" height="40" rx="3" fill="none" stroke="#fff" stroke-opacity=".8"/>'}};
PART.buz=function(){return {w:58,h:44,pins:{P:[0,12],N:[0,32]},lab:{P:'+',N:'−'},ptxt:{P:'perna + do buzzer',N:'perna − do buzzer'},
  svg:legs([12,32],20)+'<circle cx="38" cy="22" r="20" fill="#1c1f23"/><circle cx="38" cy="22" r="17" fill="url(#fzPcbK)" stroke="#4a5058" stroke-width=".8"/><circle cx="38" cy="22" r="4" fill="#07080a"/><ellipse cx="32" cy="14" rx="9" ry="5" fill="#fff" opacity=".13"/><path d="M50 9v7M46.5 12.5h7" stroke="#adb5bd" stroke-width="1.6"/>'}};
PART.oled=function(){return {w:80,h:58,pins:{GND:[0,10],VCC:[0,22],SCL:[0,34],SDA:[0,46]},
  svg:legs([10,22,34,46],16)+'<rect x="14" y="0" width="66" height="58" rx="3" fill="url(#fzPcbB)"/><rect x="20" y="5" width="54" height="40" rx="1.5" fill="#05070a"/><rect x="22" y="7" width="50" height="36" fill="#0b1220"/><g fill="#7fe3ff"><rect x="26" y="12" width="26" height="3" rx="1"/><rect x="26" y="19" width="38" height="3" rx="1"/><rect x="26" y="26" width="18" height="3" rx="1"/><rect x="26" y="33" width="30" height="3" rx="1"/></g><rect x="20" y="47" width="54" height="8" fill="#0f3d86" opacity=".55"/><circle cx="19" cy="52" r="1.8" fill="#0a2a5e"/><circle cx="75" cy="52" r="1.8" fill="#0a2a5e"/>'}};
PART.servo=function(){return {w:90,h:46,pins:{GND:[0,14],VCC:[0,23],SIG:[0,32]},lab:{GND:'',VCC:'',SIG:''},ptxt:{GND:'fio marrom do servo',VCC:'fio vermelho do servo',SIG:'fio laranja do servo'},
  svg:'<path d="M12 14C24 14 28 18 36 18M12 23C24 23 28 23 36 23M12 32C24 32 28 28 36 28" fill="none" stroke-width="2.6" stroke-linecap="round" stroke="#7a4a1d"/><path d="M12 23C24 23 28 23 36 23" fill="none" stroke="#d92d20" stroke-width="2.6" stroke-linecap="round"/><path d="M12 32C24 32 28 28 36 28" fill="none" stroke="#f08c00" stroke-width="2.6" stroke-linecap="round"/>'+
  '<rect x="0" y="9" width="12" height="28" rx="2" fill="#1b1e22"/><g fill="#d4af37"><rect x="1.5" y="12.3" width="4" height="3.4"/><rect x="1.5" y="21.3" width="4" height="3.4"/><rect x="1.5" y="30.3" width="4" height="3.4"/></g>'+
  '<rect x="36" y="9" width="40" height="28" rx="2.5" fill="url(#fzSrv)"/><rect x="30" y="20" width="52" height="6" rx="1" fill="#1b56b0"/><circle cx="35" cy="23" r="1.8" fill="#0b2a5a"/><circle cx="77" cy="23" r="1.8" fill="#0b2a5a"/><rect x="50" y="4" width="20" height="38" rx="2" fill="url(#fzSrv)" opacity="0"/><circle cx="66" cy="15" r="5.5" fill="#e9ecef" stroke="#adb5bd" stroke-width=".8"/><path d="M66 15L88 8" stroke="#f1f3f5" stroke-width="5.6" stroke-linecap="round"/><circle cx="66" cy="15" r="1.8" fill="#8a9097"/>'}};
PART.pot=function(){return {w:62,h:54,pins:{P1:[0,10],W:[0,27],P3:[0,44]},lab:{P1:'1',W:'cursor',P3:'3'},ptxt:{P1:'perna 1 (lateral)',W:'perna do meio (cursor)',P3:'perna 3 (lateral oposta)'},
  svg:legs([10,27,44],22)+'<rect x="20" y="1" width="40" height="52" rx="4" fill="url(#fzPcbB)"/><circle cx="42" cy="27" r="16" fill="#e9ecef" stroke="#9aa0a6" stroke-width=".8"/><circle cx="42" cy="27" r="12" fill="url(#fzSil)"/><path d="M42 27L51 18" stroke="#2b2f34" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="27" r="2.2" fill="#6c757d"/><circle cx="26" cy="7" r="1.6" fill="#0a2a5e"/><circle cx="26" cy="47" r="1.6" fill="#0a2a5e"/>'}};
PART.cap=function(){return {w:56,h:44,pins:{P:[0,14],N:[0,30]},lab:{P:'+',N:'−'},ptxt:{P:'perna longa (+) do capacitor',N:'perna com a faixa (−) do capacitor'},
  svg:legs([14,30],18)+'<rect x="18" y="4" width="30" height="36" rx="3" fill="#1c3f8f"/><rect x="18" y="4" width="8" height="36" rx="3" fill="#cfd4da"/><path d="M22 10v24" stroke="#1c3f8f" stroke-width="1.4"/><rect x="48" y="6" width="5" height="32" rx="2" fill="url(#fzSil)"/><path d="M30 10h12M30 16h12" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/>'}};
PART.rele=function(){return {w:92,h:62,pins:{VCC:[0,14],GND:[0,31],IN:[0,48]},
  svg:legs([14,31,48],16)+'<rect x="14" y="0" width="78" height="62" rx="3" fill="url(#fzPcbR)"/><rect x="26" y="7" width="36" height="32" rx="2" fill="#2d5fd1"/><rect x="26" y="7" width="36" height="32" rx="2" fill="none" stroke="#fff" stroke-opacity=".45"/><g fill="#fff" opacity=".7"><rect x="31" y="14" width="24" height="2.2" rx="1"/><rect x="31" y="21" width="18" height="2.2" rx="1"/></g><rect x="66" y="8" width="23" height="30" rx="2" fill="#1c7ed6"/><g fill="#d4af37"><circle cx="72" cy="18" r="3.2"/><circle cx="72" cy="31" r="3.2"/><circle cx="83" cy="18" r="3.2"/><circle cx="83" cy="31" r="3.2"/></g><rect x="20" y="46" width="8" height="5" fill="#101214"/><rect x="34" y="46" width="6" height="5" fill="#2fa84f"/><rect x="46" y="46" width="14" height="10" fill="#0f1113"/>'}};

/* módulo genérico (placa de expansão): corpo colorido + pinos nomeados */
var MCOL={blue:['fzPcbB','#0f3d86'],red:['fzPcbR','#7a1410'],black:['fzPcbK','#3a3f44'],green:['fzPcbG','#14502a'],purple:['fzPcbP','#3d1f66'],brown:['fzBrn','#a98445'],gray:['fzSil','#7d8389']};
PART.mod=function(o){
  var pins=o.pins||['A','B'],n=pins.length,step=12,top=8,h=Math.max(30,top*2+(n-1)*step),W0=Math.max(64,28+(o.title?Math.min(48,String(o.title).length*3.4):0)),ps={},y=[],i;
  for(i=0;i<n;i++){ps[pins[i]]=[0,top+i*step];y.push(top+i*step)}
  var c=MCOL[o.col||'blue']||MCOL.blue,bx=24,bw=W0-bx;
  var chips='<rect x="'+(bx+6)+'" y="'+(h-17)+'" width="12" height="9" rx="1" fill="#0b0c0d" stroke="#3a3f44" stroke-width=".5"/><rect x="'+(bx+bw-18)+'" y="5" width="10" height="7" rx="1" fill="#0b0c0d" stroke="#3a3f44" stroke-width=".5"/><circle cx="'+(bx+bw-8)+'" cy="'+(h-8)+'" r="2" fill="#d4af37"/>';
  var g=o.pt&&PART._deco&&PART._deco[o.pt]?PART._deco[o.pt](bx,bw,h):'';
  return {w:W0,h:h,pins:ps,ptxt:o.ptxt||{},
   svg:legs(y,bx+2)+'<rect x="'+bx+'" y="0" width="'+bw+'" height="'+h+'" rx="3" fill="url(#'+c[0]+')" stroke="'+c[1]+'" stroke-width=".8"/>'+chips+g+'<g fill="#d4af37">'+y.map(function(yy){return '<circle cx="'+(bx+3)+'" cy="'+yy+'" r="1.7"/>'}).join('')+'</g>',
   title:{x:bx+bw/2,y:h/2,w:bw-6,t:o.title||''}}};
PART.rp=function(o){return {w:56,h:46,pins:{A:[0,10],B:[0,36]},ptxt:{A:'uma perna do resistor',B:'a outra perna do resistor'},
  svg:'<path d="M1.5 10H40V12M1.5 36H40V34" '+LEG+' fill="none"/>'+resistor(40,23,90,o.val||'10k')}};
PART.res=function(v){return null};

/* resistor: desenhado em cima do fio */
function resistor(cx,cy,ang,val){
  var b={'330':['#f08c00','#f08c00','#7a4a1d'],'220':['#d92d20','#d92d20','#7a4a1d'],'1k':['#7a4a1d','#212529','#d92d20'],'10k':['#7a4a1d','#212529','#f08c00'],'100':['#7a4a1d','#212529','#7a4a1d'],'100k':['#7a4a1d','#212529','#f2b705'],'4k7':['#f2c200','#9c36b5','#d92d20'],'2k':['#d92d20','#212529','#d92d20'],'33k':['#f08c00','#f08c00','#f08c00'],'20k':['#d92d20','#212529','#f08c00'],'10':['#7a4a1d','#212529','#212529'],'47k':['#f2c200','#9c36b5','#f08c00'],'30k':['#f08c00','#212529','#f08c00'],'7k5':['#9c36b5','#2f9e44','#d92d20'],'1M':['#7a4a1d','#212529','#2f9e44'],'120':['#7a4a1d','#d92d20','#7a4a1d'],'3M9':['#f08c00','#fff','#2f9e44']}[val]||['#f08c00','#f08c00','#7a4a1d'];
  return '<g transform="translate('+cx+' '+cy+') rotate('+ang+')"><rect x="-13" y="-4" width="26" height="8" rx="2.4" fill="url(#fzBrn)" stroke="#a98445" stroke-width=".6"/><rect x="-8" y="-4" width="2.6" height="8" fill="'+b[0]+'"/><rect x="-3.4" y="-4" width="2.6" height="8" fill="'+b[1]+'"/><rect x="1.4" y="-4" width="2.6" height="8" fill="'+b[2]+'"/><rect x="7" y="-4" width="2" height="8" fill="#d4af37"/><rect x="-12" y="-3.4" width="24" height="2" rx="1" fill="#fff" opacity=".35"/></g>'}

/* ---------- roteamento ---------- */
function esc(t){return String(t).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function pinLabel(n){n=ALIAS[n]||n;if(n==='3V3')return '3,3 V';if(n==='VIN'||n==='5V')return '5 V';if(n==='A0')return 'entrada A0';if(/^D\d$/.test(n))return 'pino '+n;if(n==='GND')return 'terra';if(/^GPIO(\d+)/.test(n))return 'pino '+n.slice(4);if(n==='TX'||n==='RX')return n;return n}

function nameLines(p,T){var fs=8.4*T,mw=fs*0.56,words=String(p.name).split(' '),ls=[''];words.forEach(function(w){var cur=ls[ls.length-1];if((cur+' '+w).trim().length*mw>Math.max(p.w+24,90)&&cur)ls.push(w);else ls[ls.length-1]=(cur+' '+w).trim()});return {ls:ls,fs:fs,mw:mw}}
function render(net,opt){
  opt=opt||{};var ST=opt.step==null?null:opt.step;useBoard(net.board);
  var parts=net.parts.map(function(p){var f=PART[p.t];if(!f)return null;var d=f(p);d.id=p.id;d.name=p.name||p.t;d.t=p.t;return d});
  if(parts.indexOf(null)>=0)return null;
  var byId={};parts.forEach(function(p){byId[p.id]=p});
  parts.forEach(function(p){p.ws=[];p.sig=[]});
  var PW=[],NW=[];net.wires.forEach(function(w){(w.f.indexOf('.')>0?PW:NW).push(w)});
  PW.forEach(function(w){[w.f,w.to].forEach(function(r){var q=r.split('.');if(!byId[q[0]]||!byId[q[0]].pins[q[1]])throw new Error('pino de peça inexistente: '+r)})});
  NW.forEach(function(w){var q=w.to.split('.');var p=byId[q[0]];if(!p||!p.pins[q[1]])throw new Error('pino de peça inexistente: '+w.to);p.ws.push(w);
    var pi=pinInfo(w.f);if(!pi)throw new Error('pino da placa inexistente: '+w.f);if(w.f!=='GND'&&w.f!=='3V3'&&w.f!=='VIN'&&w.f!=='5V')p.sig.push(pi)});
  parts.forEach(function(p){var l=0,r=0;p.sig.forEach(function(s){s.s==='L'?l++:r++});p.side=(l===0&&r===0)?'L':(r>l?'R':'L');
    var ys=p.sig.map(function(s){return PY0+s.i*PITCH});p.want=ys.length?ys.reduce(function(a,b){return a+b},0)/ys.length:BH/2});
  PW.forEach(function(w){var a=byId[w.f.split('.')[0]],b=byId[w.to.split('.')[0]];if(a===b)return;if(!a.sig.length&&b.sig.length)a.side=b.side;else b.side=a.side});
  PW.forEach(function(w){var a=byId[w.f.split('.')[0]],b=byId[w.to.split('.')[0]];if(a.side!==b.side)b.side=a.side});
  var cols={L:[],R:[]};parts.forEach(function(p){cols[p.side].push(p)});
  var PWL=0,PWR=0;cols.L.forEach(function(p){PWL=Math.max(PWL,p.w)});cols.R.forEach(function(p){PWR=Math.max(PWR,p.w)});
  var BY=26,M=6;if(!NW.some(function(w){var pi=pinInfo(w.f);var q=w.to.split('.');var pp=byId[q[0]];return pi&&pp&&pi.s!==pp.side}))BY=14;
  // alturas
  var bottom=BY+BH;
  ['L','R'].forEach(function(s){var arr=cols[s].sort(function(a,b){return a.want-b.want});var prev=BY-4;
    arr.forEach(function(p){var nl0=nameLines(p,1).ls.length,top=Math.max(BY+p.want-p.h/2,prev+22+nl0*10);p.y=top;prev=top+p.h;if(prev>bottom)bottom=prev});});
  // fios -> pinos da placa
  var wires=[];
  NW.forEach(function(w){var q=w.to.split('.'),p=byId[q[0]];var ty=p.y+p.pins[q[1]][1];var pi=pinInfo(w.f,p.side,ty-BY);wires.push({w:w,p:p,pn:q[1],bp:pi,ty:ty,around:pi.s!==p.side})});
  wires.forEach(function(x){x.idx=parts.indexOf(x.p)});var used={L:{},R:{}};wires.forEach(function(x){if(ST==null||x.idx<ST)used[x.bp.s][x.bp.i]=1});
  // lanes (por cima/baixo) para os fios que dão a volta
  var lT=0,lB=0;wires.forEach(function(x){if(x.around){var top=x.bp.i<NP/2;x.top=top;x.laneY=top?BY-8-(lT++)*6:bottom+8+(lB++)*6}});
  var bot2=bottom+(lB?8+lB*6:0);
  // segmentos verticais por lado
  var segs={L:[],R:[]};
  wires.forEach(function(x){var py=BY+PY0+x.bp.i*PITCH;x.py=py;
    if(!x.around)segs[x.p.side].push({x:x,k:'a',y1:py,y2:x.ty});
    else{segs[x.bp.s].push({x:x,k:'a',y1:py,y2:x.laneY});segs[x.p.side].push({x:x,k:'b',y1:x.laneY,y2:x.ty})}});
  var nCh={L:0,R:0};
  ['L','R'].forEach(function(s){var dn=segs[s].filter(function(g){return g.y2>=g.y1}).sort(function(a,b){return b.y2-a.y2}),up=segs[s].filter(function(g){return g.y2<g.y1}).sort(function(a,b){return a.y2-b.y2});
    var k=0;dn.concat(up).forEach(function(g){g.x['ch'+g.k]=k++});nCh[s]=k});
  var ppw=[];PW.forEach(function(w){var a=w.f.split('.'),b=w.to.split('.'),pa=byId[a[0]],pb=byId[b[0]];var sd=pa.side;ppw.push({w:w,pa:pa,pb:pb,side:sd,ya:pa.y+pa.pins[a[1]][1],yb:pb.y+pb.pins[b[1]][1],k:nCh[sd]++,idx:Math.max(parts.indexOf(pa),parts.indexOf(pb))})});
  var STEP=6,GL=PWL||nCh.L?10+nCh.L*STEP+(PWL?44:6):0,GR=(PWR||nCh.R)?10+nCh.R*STEP+(PWR?44:6):0;
  var left0=M+PWL,BX=left0+GL,right0=BX+BW+GR,W=right0+PWR+M;
  var T=Math.max(1,W/330);
  var lb=0;parts.forEach(function(p){var nl=nameLines(p,T);lb=Math.max(lb,p.y+p.h+11*T+nl.ls.length*nl.fs*1.15+6)});var H=Math.max(bot2,lb)+24,out='';
  var wsvg='',lab='';
  wires.forEach(function(x){
    if(ST!=null&&x.idx>=ST)return;var wop=(ST!=null&&x.idx<ST-1)?.55:1;
    var p=x.p,side=p.side,bp=x.bp,py=x.py,px=bp.s==='L'?BX+PADL:BX+PADR,ty=x.ty,c=COL[x.w.c||'s'];
    function chx(s,k){return s==='L'?BX-10-k*STEP:BX+BW+10+k*STEP}
    var termX=side==='L'?left0:right0,pts;
    if(!x.around)pts=[[px,py],[chx(side,x.cha),py],[chx(side,x.cha),ty],[termX,ty]];
    else pts=[[px,py],[chx(bp.s,x.cha),py],[chx(bp.s,x.cha),x.laneY],[chx(side,x.chb),x.laneY],[chx(side,x.chb),ty],[termX,ty]];
    var d='M'+pts.map(function(q){return q[0].toFixed(1)+' '+q[1].toFixed(1)}).join('L');
    wsvg+='<g opacity="'+wop+'"><path d="'+d+'" fill="none" stroke="'+c[1]+'" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="'+c[0]+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
    if(x.w.res){var a=pts[pts.length-2],b=pts[pts.length-1];wsvg+=resistor((a[0]+b[0])/2,ty,0,x.w.res)}wsvg+='</g>';
    var f=x.w.f,pl=(f==='GND')?'':pinLabel(f);
    if(pl){var a2=pts[pts.length-2],b2=pts[pts.length-1],mx=(a2[0]+b2[0])/2;
      lab+='<text x="'+mx.toFixed(1)+'" y="'+(x.w.res?ty+11*T:ty-4)+'" font-size="'+(7*T).toFixed(1)+'" font-weight="700" fill="#e4e7ec" text-anchor="middle" font-family="Arial,sans-serif" style="paint-order:stroke" stroke="#2a2f36" stroke-width="2">'+esc(pl)+'</text>'}
  });
  ppw.forEach(function(x){if(ST!=null&&x.idx>=ST)return;var c=COL[x.w.c||'s'],tx=x.side==='L'?left0:right0,cx=x.side==='L'?BX-10-x.k*STEP:BX+BW+10+x.k*STEP;
    var d='M'+tx+' '+x.ya+'L'+cx+' '+x.ya+'L'+cx+' '+x.yb+'L'+tx+' '+x.yb;
    wsvg+='<g><path d="'+d+'" fill="none" stroke="'+c[1]+'" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="'+c[0]+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
    if(x.w.res)wsvg+=resistor(cx,(x.ya+x.yb)/2,90,x.w.res);wsvg+='</g>'});
  var psvg='';
  parts.forEach(function(p,pi){var tx=p.side==='L'?left0:right0;var gh=(ST!=null&&pi>=ST);psvg+='<g opacity="'+(gh?.2:1)+'">';
    psvg+=p.side==='L'?'<g transform="translate('+left0+' '+p.y+') scale(-1 1)">'+p.svg+'</g>':'<g transform="translate('+right0+' '+p.y+')">'+p.svg+'</g>';
    var cx=p.side==='L'?left0-p.w/2:right0+p.w/2,nlx=nameLines(p,T),fs=nlx.fs,mw=nlx.mw,ls=nlx.ls;
    var half=Math.max.apply(null,ls.map(function(l){return l.length*mw/2}));cx=Math.min(Math.max(cx,half+4),W-half-4);
    ls.forEach(function(l,i){psvg+='<text x="'+cx.toFixed(1)+'" y="'+(p.y+p.h+11*T+i*fs*1.15).toFixed(1)+'" font-size="'+fs.toFixed(1)+'" font-weight="700" fill="#f2f4f7" text-anchor="middle" font-family="Arial,sans-serif">'+esc(l)+'</text>'});
    if(p.title&&p.title.t){var fs2=6.2*T,cw=fs2*0.58,mx=Math.max(4,Math.floor(p.title.w/cw)),tl=[''];String(p.title.t).split(' ').forEach(function(w){var c=tl[tl.length-1];if((c+' '+w).trim().length>mx&&c)tl.push(w);else tl[tl.length-1]=(c+' '+w).trim()});
      var tcx=p.side==='L'?left0-p.title.x:right0+p.title.x,tcy=p.y+p.title.y-(tl.length-1)*fs2*.6;
      tl.slice(0,4).forEach(function(l,i){psvg+='<text x="'+tcx.toFixed(1)+'" y="'+(tcy+i*fs2*1.2+fs2*.35).toFixed(1)+'" font-size="'+fs2.toFixed(1)+'" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial,sans-serif" style="paint-order:stroke" stroke="#0b1b3a" stroke-width="1.6">'+esc(l)+'</text>'})}
    Object.keys(p.pins).forEach(function(k){var q=p.pins[k],t=(p.lab&&p.lab[k]!==undefined)?p.lab[k]:k;if(!t)return;
      var ax=p.side==='L'?left0-q[0]:right0+q[0];
      psvg+='<text x="'+(p.side==='L'?ax-3:ax+3)+'" y="'+(p.y+q[1]-3.4)+'" font-size="'+(6.4*T).toFixed(1)+'" font-weight="700" fill="#e4e7ec" text-anchor="'+(p.side==='L'?'end':'start')+'" font-family="Arial,sans-serif" style="paint-order:stroke" stroke="#2a2f36" stroke-width="1.8">'+esc(t)+'</text>'});psvg+='</g>';
  });
  var seen={},leg=[];net.wires.forEach(function(w,wi){var pp=byId[w.to.split('.')[0]];if(ST!=null&&parts.indexOf(pp)>=ST)return;var k=w.c||'s';if(!seen[k]){seen[k]=1;leg.push(k)}});
  var order=['p','g','s','d','c','o'];leg.sort(function(a,b){return order.indexOf(a)-order.indexOf(b)});
  var ly=H+4,lsv='',LH=14*T;leg.forEach(function(k,i){var c=COL[k],yy=ly+i*LH;lsv+='<path d="M12 '+yy+'H36" stroke="'+c[1]+'" stroke-width="4.2" stroke-linecap="round"/><path d="M12 '+yy+'H36" stroke="'+c[0]+'" stroke-width="2.4" stroke-linecap="round"/><text x="44" y="'+(yy+3.4*T)+'" font-size="'+(9*T).toFixed(1)+'" fill="#e4e7ec" font-family="Arial,sans-serif">'+c[2]+'</text>'});
  var note=net.note||'Confira os nomes impressos na sua peça: a ordem dos pinos muda de um fabricante para outro.',nf=7*T,nw=Math.floor((W-24)/(nf*0.5)),nl=[''];note.split(' ').forEach(function(w){var c=nl[nl.length-1];if((c+' '+w).trim().length>nw&&c)nl.push(w);else nl[nl.length-1]=(c+' '+w).trim()});var TH=ly+leg.length*LH+6+nl.length*nf*1.3+6;nl.forEach(function(l,i){lsv+='<text x="12" y="'+(ly+leg.length*LH+4+nf+i*nf*1.3).toFixed(1)+'" font-size="'+nf.toFixed(1)+'" fill="#98a2b3" font-family="Arial,sans-serif">'+esc(l)+'</text>'});
  return '<svg class="fz" viewBox="0 0 '+W.toFixed(0)+' '+TH.toFixed(0)+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de ligação">'+G()+
   '<rect width="'+W.toFixed(0)+'" height="'+TH.toFixed(0)+'" rx="14" fill="#2a2f36"/>'+
   '<g transform="translate('+BX+' '+BY+')">'+board(used2(used))+'</g>'+wsvg+psvg+lab+lsv+'</svg>';
}
function used2(u){var L=[],R=[];for(var i=0;i<NP;i++){L[i]=!!u.L[i];R[i]=!!u.R[i]}return {L:L,R:R}}

var CN={p:'vermelho',g:'preto',s:'amarelo',d:'azul',c:'laranja',o:'verde'};
function steps(net){useBoard(net.board);
  var byId={};net.parts.forEach(function(p){byId[p.id]=p});var list=[];
  net.parts.forEach(function(p,k){
    var d=PART[p.t](p),li=net.wires.filter(function(w){return w.to.split('.')[0]===p.id}).map(function(w){
      var pk=w.to.split('.')[1],pt=(d.ptxt&&d.ptxt[pk])||(d.lab&&d.lab[pk])||pk;
      if(w.f.indexOf('.')>0){var fq=w.f.split('.'),fp=byId[fq[0]];return '<li>Fio <b>'+CN[w.c||'s']+'</b>: '+esc(fp.name||fp.t)+' (<b>'+esc(fq[1])+'</b>)'+(w.res?', passando pelo <b>resistor de '+String(w.res).replace('k',' kΩ').replace(/^(\d+)$/,'$1 Ω')+'</b>,':'')+' → <b>'+esc(pt)+'</b></li>'}
      return '<li>Fio <b>'+CN[w.c||'s']+'</b>: '+(w.f==='GND'?'<b>terra</b>':'<b>'+esc(pinLabel(w.f))+'</b>')+' da placa'+(w.res?', passando pelo <b>resistor de '+String(w.res).replace('k',' kΩ').replace(/^(\d+)$/,'$1 Ω')+'</b>,':'')+' → <b>'+esc(pt)+'</b>'+(p.name?' ('+esc(p.name)+')':'')+'</li>'}).join('');
    list.push({t:'<b>Ligue: '+esc(p.name||p.t)+'</b><ul>'+li+'</ul>',fz:k+1,part:0})});
  return {list:list,skip:[],partial:false,n:list.length}}
window.FZ={steps:steps,render:render,PART:PART,COL:COL,pinInfo:pinInfo};
})();
