/* Linguagem simples: troca siglas técnicas por palavras do dia a dia, só no que aparece na tela.
   Código, dados e desenhos ficam intactos. */
(function(){
var ART={o:'a',no:'na',do:'da',pelo:'pela',ao:'à',um:'uma',num:'numa',neste:'nesta',esse:'essa',desse:'dessa',deste:'desta',aquele:'aquela'};
var PREP={de:1,em:1,via:1,por:1,com:1,a:1,para:1,sem:1,na:1,da:1,pela:1,à:1,uma:1,numa:1,nesta:1,essa:1,dessa:1,desta:1,nas:1,das:1,pelas:1,e:1,ou:1,que:1,'(':1};
function plainTxt(t){
  if(!/GPIO|SDA|SCL|I[²2]C|baud|PWM|ADC|pull-?up|UART|SPI|debounce|histerese/i.test(t))return t;
  t=t.replace(/ \(a ligação de 2 fios que displays e sensores usam para conversar com a placa\)/g,'');
  t=t.replace(/[Ss]canner (?:de )?I[²2]C/g,function(m){return m[0]==='S'?'Localizador de sensores':'localizador de sensores'});
  t=t.replace(/SDA \(SS\)/g,'seleção (SS)');
  t=t.replace(/\bSDA\/SCL\b/g,'fios de dados e de ritmo');
  t=t.replace(/\bSDA\b/g,'fio de dados').replace(/\bSCL\b/g,'fio de ritmo');
  t=t.replace(/\bGPIOs\b/g,'pinos').replace(/\bGPIO\s?(\d+)/g,'pino $1').replace(/\bGPIO\b/g,'pino');
  t=t.replace(/\b(\w+)\s+I[²2]C\b/gi,function(m,w){var l=w.toLowerCase();
    if(ART[l])return ART[l]+' ligação de 2 fios';
    if(PREP[l])return w+' ligação de 2 fios';
    return w+' de 2 fios'});
  t=t.replace(/\bI[²2]C\b/g,'ligação de 2 fios');
  t=t.replace(/(\d{3,6}) baud\b/gi,'velocidade $1').replace(/\bbaud\b/gi,'velocidade');
  t=t.replace(/\bPWM\b/g,'controle de intensidade');
  t=t.replace(/\bADC(\d)\b/g,'leitor analógico $1').replace(/\bADC\b/g,'leitor analógico');
  t=t.replace(/\bpull-?ups?\b/gi,'resistor de apoio');
  t=t.replace(/\bUART\b/g,'ligação serial').replace(/\bSPI\b/g,'ligação de 4 fios');
  t=t.replace(/\bpino\s+pino\b/g,'pino').replace(/\b(ao|do|no|pelo|o) pino (fio de (?:dados|ritmo))/g,'$1 $2');
  t=t.replace(/\bdebounce\b/gi,'filtro de tremor').replace(/\bhisterese\b/gi,'margem entre ligar e desligar');
  return t}
var SKIP={PRE:1,CODE:1,SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1};
function inSvg(n){for(var p=n.parentNode;p;p=p.parentNode)if(p.nodeName&&p.nodeName.toLowerCase()==='svg')return true;return false}
function svgTxt(t){return t.replace(/SDA\/SCL/g,'dados/ritmo').replace(/\bSDA\b/g,'dados').replace(/\bSCL\b/g,'ritmo').replace(/\bGPIOs\b/g,'pinos').replace(/\bGPIO\s?(\d+)/g,'pino $1').replace(/\bI[²2]C\b/g,'2 fios').replace(/\bUART(\d?)\b/g,'serial $1').replace(/\bSPI\b/g,'4 fios').replace(/\bPWM\b/g,'intensidade').replace(/\bADC(\d?)\b/g,'analógico $1').replace(/pull-?up/gi,'apoio')}
function walk(root){
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    for(var p=n.parentNode;p&&p!==root.parentNode;p=p.parentNode){if(p.nodeType===1&&(SKIP[p.nodeName]||p.closest&&0))return NodeFilter.FILTER_REJECT}
    return n.nodeValue&&n.nodeValue.length>2?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
  var a=[],n;while(n=w.nextNode())a.push(n);
  a.forEach(function(n){var v=inSvg(n)?svgTxt(n.nodeValue.trim()===n.nodeValue?n.nodeValue:n.nodeValue):plainTxt(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v});
}
var pend=false;
function run(){pend=false;try{walk(document.body)}catch(e){}}
function sched(){if(pend)return;pend=true;(window.requestAnimationFrame||setTimeout)(run)}
function start(){run();new MutationObserver(sched).observe(document.body,{childList:true,subtree:true})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
window.LEIGO=plainTxt;
})();
