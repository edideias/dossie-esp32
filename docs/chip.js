(function(){
'use strict';
var A=window.APP,S=A.S,P=A.P,M=A.M,R=A.R,go=A.go,has=A.has,esc=A.esc,view=A.view,IC=window.IC;
var $=function(s,e){return (e||document).querySelector(s)};
var $$=function(s,e){return [].slice.call((e||document).querySelectorAll(s))};
/* ---------- estado novo (separado do dossie.v1) ---------- */
var V={onb:0,board:'devkit'};
try{var raw=localStorage.getItem('dossie.v2');if(raw)V=Object.assign(V,JSON.parse(raw))}catch(e){}
function saveV(){try{localStorage.setItem('dossie.v2',JSON.stringify(V))}catch(e){}}
/* ---------- Poderes ---------- */
var PW=[
{id:"wifi",n:"Wi-Fi e internet",dk:"Wi-Fi",c:"#2F7BFF",ic:"wifi",demo:"wifi",curto:"Conversar com a internet e com a sua casa",
 oque:"O chip entra na sua rede Wi-Fi, como um celular, e passa a enviar e receber informações pela internet.",
 pense:"É o mesmo que o seu celular faz para abrir o WhatsApp, só que dentro de um chip pequeno.",
 ex:"Receber um aviso no celular quando a máquina de lavar terminar, ou ligar uma luz de qualquer lugar.",
 onde:"A antena é a parte em zigue-zague no topo da placa. Não cubra essa área com fita nem com metal.",
 cuidado:"O ESP32 só entra em redes de 2,4 GHz. Se o seu roteador separa as redes, use a de 2,4.",
 re:/$^/},
{id:"ble",n:"Bluetooth e BLE",dk:"Bluetooth",c:"#8B5CF6",ic:"bt",demo:"ble",curto:"Falar com o celular, sem fio e sem internet",
 oque:"O chip conversa direto com o seu celular por Bluetooth de baixa energia, sem precisar de roteador.",
 pense:"É como os fones sem fio e os relógios: o aparelho e o celular se encontram e trocam informações.",
 ex:"Ver no celular a temperatura de uma sala, ou usar o celular como controle remoto de uma luz.",
 onde:"Usa a mesma antena do Wi-Fi, no topo da placa.",
 cuidado:"Para ver os dados no celular você usa um aplicativo de Bluetooth, como o nRF Connect, que é gratuito.",
 re:/$^/},
{id:"casa",n:"Automação residencial e predial",dk:"Casa",c:"#F97316",ic:"home",demo:"saida",curto:"Fazer a casa trabalhar sozinha",
 oque:"O chip liga e desliga luzes, ventiladores, portões e bombas, seguindo horários, sensores ou o seu celular.",
 pense:"É um mordomo que nunca esquece: quando escurece acende a luz, quando ninguém está, apaga.",
 ex:"Luz de corredor que acende com presença, cortina que abre de manhã, caixa d’água que enche sozinha.",
 onde:"Quase todos os pinos laterais podem acionar um relé que liga o aparelho.",
 cuidado:"Nunca ligue a rede elétrica direto nos pinos. Use módulos com isolamento e, para 127/220 V, caixa fechada e ajuda de eletricista.",
 re:/$^/},
{id:"seguranca",n:"Segurança e proteção",dk:"Segurança",c:"#DC2626",ic:"eye",demo:"entrada",curto:"Vigiar, avisar e proteger",
 oque:"Sensores avisam quando uma porta abre, algo se move ou alguém erra uma senha. O chip decide se toca a sirene ou manda um aviso.",
 pense:"É um vigia que não pisca: olha o tempo todo e só chama você quando algo muda.",
 ex:"Alarme de porta, cofre com senha, botão de pânico, aviso de vibração numa moto.",
 onde:"Os sensores ligam em pinos de entrada. O alerta sai por outro pino, como a sirene.",
 cuidado:"Um alarme caseiro é um auxílio, não substitui um sistema profissional. Teste sempre depois de instalar.",
 re:/$^/},
{id:"robotica",n:"Robótica e movimentação",dk:"Robôs",c:"#0EA5E9",ic:"cog",demo:"pwm",curto:"Dar movimento e decisão a máquinas",
 oque:"Motores, rodas, servos e sensores se juntam: o chip lê o ambiente e decide para onde o robô vai.",
 pense:"É o cérebro do robô: os sensores são os olhos, os motores são as pernas.",
 ex:"Carrinho que desvia de obstáculos, seguidor de linha, braço de garra, robô que dança.",
 onde:"O controle de velocidade usa pinos com PWM. A potência vem de uma ponte H, nunca do pino.",
 cuidado:"Motores pedem fonte própria. Não os ligue ao pino do ESP32 nem à saída 3V3.",
 re:/$^/},
{id:"sensores",n:"Sensores e percepção",dk:"Sensores",c:"#F59E0B",ic:"pulse",demo:"analog",curto:"Medir o mundo à sua volta",
 oque:"Sensores transformam calor, luz, distância, chuva ou movimento em números que o chip consegue ler.",
 pense:"É dar sentidos ao chip: um termômetro para o calor, uma régua invisível para a distância.",
 ex:"Termômetro, medidor de distância, detector de chuva, sensor de presença, qualidade do ar.",
 onde:"Os pinos de baixo e vários da lateral leem valores de 0 a 3,3 V.",
 cuidado:"Leituras oscilam um pouco. Os projetos mostram como tirar a média e calibrar.",
 re:/$^/},
{id:"instrum",n:"Instrumentação e medição",dk:"Medição",c:"#14B8A6",ic:"calc",demo:"analog",curto:"Transformar o chip em instrumento de bancada",
 oque:"Voltímetro, tacômetro, frequencímetro, datalogger: com poucas peças o ESP32 vira um instrumento de medição.",
 pense:"É montar a sua própria ferramenta de laboratório, do jeito que você precisa.",
 ex:"Medir tensão de uma bateria, contar pulsos, registrar dados no cartão SD, gerar um sinal.",
 onde:"Entradas analógicas até 3,3 V. Para medir mais, use divisor de tensão.",
 cuidado:"O ADC interno tem limites de precisão. Para medidas finas, use um conversor externo como o ADS1115.",
 re:/$^/},
{id:"motores",n:"Motores e potência",dk:"Motores",c:"#EF4444",ic:"bolt",demo:"pwm",curto:"Controlar motores, bombas e cargas",
 oque:"Motores de corrente contínua, servos, motores de passo, bombas e válvulas ligam por drivers que aguentam a corrente que o chip não aguenta.",
 pense:"O chip dá a ordem; o driver é o braço forte que faz o trabalho pesado.",
 ex:"Ventilador com velocidade ajustável, portão, cortina, bomba de água, esteira.",
 onde:"Os pinos de PWM mandam o sinal; a ponte H ou o MOSFET liga a potência.",
 cuidado:"Nunca ligue motor direto no pino. Sempre use driver, fonte separada e GND em comum.",
 re:/$^/},
{id:"protocolos",n:"Comunicação e protocolos",dk:"Protocolos",c:"#6366F1",ic:"layers",demo:"i2c",curto:"Fazer chips e máquinas se entenderem",
 oque:"UART, SPI, I²C, MQTT, ESP-NOW, LoRa e Modbus são as línguas que dispositivos usam para trocar dados.",
 pense:"É a diferença entre gritar e falar a mesma língua: cada protocolo é um idioma.",
 ex:"Ligar um sensor por poucos fios, mandar dados entre duas placas, falar com um inversor.",
 onde:"No ESP32 comum, I²C usa GPIO 21 e 22. Os demais podem ser configurados.",
 cuidado:"Cada protocolo tem regras próprias de tensão e endereços. Leia o datasheet do módulo.",
 re:/$^/},
{id:"telas",n:"Telas e interfaces",dk:"Telas",c:"#06B6D4",ic:"grid",demo:"i2c",curto:"Mostrar e controlar com telas, teclas e botões",
 oque:"Displays, botões, teclados, encoders e toque são a interface do seu projeto com as pessoas.",
 pense:"É o painel do carro: mostra o que acontece e deixa você mandar.",
 ex:"Relógio de mesa, painel de temperatura, menu com botões, teclado de senha.",
 onde:"A maioria das telas pequenas liga por I²C com dois fios.",
 cuidado:"Confirme a tensão e o endereço da tela antes de ligar.",
 re:/$^/},
{id:"audio",n:"Áudio e voz",dk:"Áudio",c:"#EC4899",ic:"chat",demo:"sentidos",curto:"Criar e ouvir sons",
 oque:"Buzzers, alto-falantes e microfones fazem o chip tocar notas, reagir a palmas e até reconhecer comandos.",
 pense:"É dar voz e ouvidos ao chip.",
 ex:"Campainha com melodia, metrônomo, detector de palmas, piano de toque, sirene.",
 onde:"Qualquer pino de saída toca um buzzer. O DAC (GPIO 25 e 26) gera som mais fiel.",
 cuidado:"Alto-falantes grandes pedem amplificador. O pino não aguenta a corrente.",
 re:/$^/},
{id:"camera",n:"Câmeras e visão computacional",dk:"Câmeras",c:"#E11D48",ic:"camera",demo:"sentidos",curto:"Ver o que acontece",
 oque:"Uma câmera ligada ao chip tira fotos, transmite vídeo e detecta movimento, códigos QR ou rostos.",
 pense:"É dar olhos ao chip, que decide o que fazer com o que vê.",
 ex:"Câmera de portão, time-lapse de planta, leitor de QR, monitor de impressora 3D.",
 onde:"A câmera exige uma placa própria, como a ESP32-CAM ou a ESP32-S3 com câmera.",
 cuidado:"Visão complexa pede mais memória e energia do que o ESP32 tem. Comece simples.",
 re:/$^/},
{id:"ia",n:"IA embarcada e TinyML",dk:"IA no chip",c:"#7C3AED",ic:"cpu",demo:"sentidos",curto:"Dar inteligência ao chip",
 oque:"Modelos pequenos de IA rodam no próprio chip: reconhecer gestos, sons ou padrões de vibração, sem internet.",
 pense:"É treinar o chip para reconhecer um padrão, como uma criança aprende a reconhecer o cachorro.",
 ex:"Reconhecer palavras-chave, gestos de varinha, anomalias em motores, presença por vários sensores.",
 onde:"O treino acontece no computador. O chip só roda o modelo já pronto.",
 cuidado:"Modelos precisam ser muito pequenos. Para tarefas pesadas, mande os dados a um servidor.",
 re:/$^/},
{id:"agro",n:"Agricultura e meio ambiente",dk:"Agro",c:"#16A34A",ic:"leaf",demo:"analog",curto:"Cuidar de plantas, animais e água",
 oque:"Sensores de solo, chuva e nível ligam bombas e válvulas, para cuidar de horta, estufa, aquário e viveiro.",
 pense:"É um jardineiro que nunca esquece de regar e sabe quando já é suficiente.",
 ex:"Irrigação por umidade do solo, estufa com ventilação, alerta de geada, alimentador de animais.",
 onde:"Sensores de solo e nível usam pinos analógicos. Bombas ligam por relé ou MOSFET.",
 cuidado:"Sensores de solo comuns corroem. Prefira os capacitivos e ligue só na hora de medir.",
 re:/$^/},
{id:"energia",n:"Energia e sustentabilidade",dk:"Energia",c:"#EAB308",ic:"sun",demo:"analog",curto:"Medir e economizar energia",
 oque:"Medir tensão e corrente de baterias, painéis solares e aparelhos mostra para onde a energia vai e como poupar.",
 pense:"É o extrato do banco, só que da sua energia.",
 ex:"Monitor de bateria, medidor de consumo, painel solar, nobreak, deep sleep.",
 onde:"Entradas analógicas ou sensores I²C como o INA219 medem tensão e corrente.",
 cuidado:"Qualquer medição em tensão de rede exige módulo isolado. Nunca ligue o chip direto na tomada.",
 re:/$^/},
{id:"saude",n:"Saúde e tecnologia assistiva",dk:"Saúde",c:"#F43F5E",ic:"user",demo:"analog",curto:"Cuidar de pessoas com tecnologia",
 oque:"Botão de emergência, lembrete de remédio, pedômetro e alerta de queda ajudam no dia a dia. São experimentos, não equipamentos médicos.",
 pense:"É um assistente discreto que lembra, avisa e chama ajuda.",
 ex:"Lembrete por vibração, botão de chamada, contador de passos, relógio de hidratação.",
 onde:"Sensores de batimento e movimento ligam por I²C.",
 cuidado:"Nenhum projeto aqui substitui equipamento médico certificado.",
 re:/$^/},
{id:"rfid",n:"RFID, NFC e acesso",dk:"RFID",c:"#A855F7",ic:"touch",demo:"i2c",curto:"Identificar por cartão e aproximação",
 oque:"Um leitor reconhece cartões e chaveiros por aproximação. O chip decide quem entra, quem sai e anota tudo.",
 pense:"É a chave do hotel: encosta e a porta abre.",
 ex:"Fechadura com cartão, controle de empréstimos, registro de ponto, chaveiro RFID.",
 onde:"O leitor RC522 liga por SPI, no lado direito da placa.",
 cuidado:"O RC522 trabalha em 3,3 V. Não alimente com 5 V.",
 re:/$^/},
{id:"gps",n:"GPS e rastreamento",dk:"GPS",c:"#0D9488",ic:"pin",demo:"i2c",curto:"Saber onde as coisas estão",
 oque:"Um módulo GPS informa latitude, longitude, velocidade e hora. O chip anota o trajeto e envia a posição.",
 pense:"É a bússola do mundo todo: de qualquer lugar do céu aberto o módulo descobre onde está.",
 ex:"Rastreador de bicicleta, registro de viagens, velocímetro, cerca virtual.",
 onde:"O módulo GPS liga por UART, com dois fios (TX e RX).",
 cuidado:"GPS não funciona dentro de prédios. Teste ao ar livre.",
 re:/$^/},
{id:"industria",n:"Indústria e manutenção",dk:"Indústria",c:"#64748B",ic:"wrench",demo:"entrada",curto:"Acompanhar e cuidar de máquinas",
 oque:"Contar peças, medir temperatura, ouvir vibrações e avisar antes que a máquina quebre.",
 pense:"É o médico da máquina: olha os sinais e avisa antes de doer.",
 ex:"Contador de produção, horímetro, monitor de vibração, alarme de manutenção.",
 onde:"Sensores de contagem e vibração ligam em pinos de entrada.",
 cuidado:"Em máquinas reais, mantenha isolamento e não toque em partes que se movem.",
 re:/$^/},
{id:"criativ",n:"Criatividade e entretenimento",dk:"Criativo",c:"#F472B6",ic:"star",demo:"toque",curto:"Criar jogos, luz e arte",
 oque:"Jogos, luzes, música e instalações interativas: o chip vira brinquedo e ferramenta de arte.",
 pense:"É a caixa de tintas e de brinquedos do chip.",
 ex:"Jogo de reação, piano de frutas, caixa de enigmas, painel de LEDs animado.",
 onde:"Fitas de LED, botões e buzzer são os materiais mais usados.",
 cuidado:"Divirta-se, mas lembre: fitas de LED consomem corrente alta. Use fonte adequada.",
 re:/$^/},
{id:"jogos",n:"Jogos e diversão",dk:"Jogos",c:"#F59E0B",ic:"trophy",demo:"toque",curto:"Brincar, competir e divertir com o chip",
 oque:"Jogos de reflexo, de memória, de festa, brinquedos de luz e som e até atrações para alugar. O chip vira o juiz, o placar e a graça da brincadeira.",
 pense:"É a caixa de jogos da família, só que você mesmo constrói cada um.",
 ex:"Batata quente, roleta de LEDs, corrida com largada, escape room, laser tag.",
 onde:"Botões, LEDs, buzzer e display bastam para a maioria. Os maiores usam Wi-Fi, ESP-NOW e sensores.",
 cuidado:"Com crianças, use sempre fonte de 5 V com pouca corrente e nada de laser forte ou peça pequena solta.",
 re:/$^/},
{id:"fund",n:"Fundamentos",dk:"Fundamentos",c:"#64748B",ic:"book",demo:"saida",curto:"Técnicas de base, para aprender antes de montar projetos maiores",
 oque:"Montagens curtas que ensinam uma técnica de cada vez: ler um botão, acender um LED, medir um sensor.",
 pense:"É o treino de escala antes de tocar a música: simples sozinho, mas necessário para os projetos grandes.",
 ex:"Ler um sensor de temperatura e mostrar o valor, ou acionar um relé por um botão.",
 onde:"Funciona em qualquer placa ESP32, em protoboard e com poucos componentes.",
 cuidado:"Estes projetos são para aprender. Os projetos de vitrine usam estas técnicas para resolver problemas reais.",
 re:/$^/}
];
var PWBY={};PW.forEach(function(p){PWBY[p.id]=p});
A.PWT=function(id){return PWBY[id]?PWBY[id].n:'Poder'};
function powerOf(p){if(p.pw&&PWBY[p.pw])return p.pw;var s=(p.t+' '+(p.ensina||'')+' '+(p.tags||[]).join(' '));
  var order=[];
  for(var i=0;i<order.length;i++){if(PWBY[order[i]].re.test(s))return order[i]}return 'mais'}
var GROUPS=null;
function groups(){if(GROUPS)return GROUPS;GROUPS={mais:[]};PW.forEach(function(p){GROUPS[p.id]=[]});M.projects.forEach(function(p){var g=powerOf(p);if(p.ng===7&&!p.pw)g='mais';(GROUPS[g]||GROUPS.mais).push(p.n)});return GROUPS}
function projectsOf(id){return groups()[id]||[]}
/* ---------- placa (SVG) ---------- */
var COL={pcb:'#FF8A5C',ant:'#E56B3D',trace:'#fff4e6',metal:'#FFE9C7',mt:'#6a3a1c',pin:'#FFD35A',btn:'#7a3b1d',led:'#2f8cff'};
function boardG(lit,blink){
  var pins='';for(var k=0;k<15;k++){var y=80+k*12.4;pins+='<circle cx="27" cy="'+y+'" r="3" fill="'+COL.pin+'"/><circle cx="133" cy="'+y+'" r="3" fill="'+COL.pin+'"/>'}
  return '<rect x="16" y="8" width="128" height="284" rx="12" fill="'+COL.pcb+'"/><rect x="40" y="16" width="80" height="40" rx="3" fill="'+COL.ant+'"/><path d="M46 22h68v8H46v8h68v8H46" fill="none" stroke="'+COL.trace+'" stroke-width="2.4"/><rect x="38" y="58" width="84" height="78" rx="4" fill="'+COL.metal+'"/><text x="80" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="'+COL.mt+'" font-family="monospace">ESP32</text><text x="80" y="108" text-anchor="middle" font-size="6" fill="'+COL.mt+'" font-family="monospace">WROOM-32</text><rect x="68" y="150" width="24" height="24" rx="3" fill="#2b2118"/><rect x="40" y="244" width="16" height="12" rx="2" fill="'+COL.btn+'"/><rect x="104" y="244" width="16" height="12" rx="2" fill="'+COL.btn+'"/>'+(lit?'<circle cx="80" cy="205" r="13" fill="'+COL.led+'" opacity=".28" class="'+(blink?'blk':'')+'"/><circle cx="80" cy="205" r="5" fill="'+COL.led+'" class="'+(blink?'blk':'')+'"/>':'<circle cx="80" cy="205" r="5" fill="#8a7a6a"/>')+pins+'<rect x="58" y="270" width="44" height="26" rx="3" fill="'+COL.metal+'"/><rect x="66" y="278" width="28" height="9" rx="2" fill="#2b2118"/>';
}
function tag(side,y,tx,ty,label,color,id){
  var w=label.length*6.6+22,x=side==='L'?(82-w):222;
  var lx=side==='L'?82:222,ex=side==='L'?tx:tx;
  return '<g class="tgc" data-pw="'+id+'"><path d="M'+lx+' '+y+'L'+ex+' '+ty+'" stroke="'+color+'" stroke-width="2"/><circle cx="'+tx+'" cy="'+ty+'" r="5" fill="'+color+'" class="pulse"/><rect x="'+x+'" y="'+(y-12)+'" width="'+w+'" height="24" rx="12" fill="#fff" stroke="'+color+'" stroke-width="2"/><text x="'+(x+w/2)+'" y="'+(y+4)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#2B2118">'+label+'</text><rect x="'+(x-4)+'" y="'+(y-18)+'" width="'+(w+8)+'" height="36" fill="transparent"/></g>';
}
function stage(tags,lit,blink){
  return '<div class="stage"><svg viewBox="0 0 300 322" role="img" aria-label="Placa ESP32"><g transform="translate(70,14)">'+boardG(lit,blink)+'</g>'+(tags||'')+'</svg></div>';
}
function homeTags(){
  var c=function(i){return (PWBY[i]||{c:'#8A8F98'}).c};
  return tag('L',44,116,44,'Wi-Fi',c('wifi'),'wifi')+tag('R',44,184,44,'Bluetooth',c('ble'),'ble')+tag('L',108,97,108,'Saída',c('saida'),'saida')+tag('R',108,203,108,'Analógica',c('analog'),'analog')+tag('L',158,97,158,'Entrada',c('entrada'),'entrada')+tag('R',158,203,158,'I2C',c('i2c'),'i2c')+tag('L',216,97,216,'Toque',c('toque'),'toque')+tag('R',216,150,219,'Brilho',c('pwm'),'pwm');
}
/* ---------- navegação ---------- */
var nav=$('#nav');
nav.innerHTML='<button data-t="home">'+IC('home',22)+'<span>In\u00edcio</span></button><button data-t="proj">'+IC('grid',22)+'<span>Projetos</span></button><button data-t="jogos">'+IC('trophy',22)+'<span>Jogos</span></button><button data-t="help">'+IC('eye',22)+'<span>Mentor</span></button>';
$$('#nav button').forEach(function(b){b.onclick=function(){A.reset();go({t:b.dataset.t},false)}});
/* ---------- util ---------- */
function codeBlock(txt,id){return '<div class="code" id="'+id+'">'+esc(txt)+'</div><button class="copy" data-copy="'+id+'">'+IC('copy',16)+' Copiar código</button>'}
function bindCopy(){$$('[data-copy]',view).forEach(function(b){b.onclick=function(){var t=$('#'+b.dataset.copy).textContent;var done=function(){A.toast('Código copiado')};try{navigator.clipboard.writeText(t).then(done,function(){fb(t,done)})}catch(e){fb(t,done)}}})}
function fb(t,done){var x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();try{document.execCommand('copy')}catch(e){}x.remove();done()}
function firstName(){return ''}
/* ---------- Início: o chip ---------- */
/* ---------- fotos reais da placa ---------- */
function rrot(r){return {x:1-(r[1]+r[3]),y:r[0],w:r[3],h:r[2]}}
var ZN={antena:[[.02,.2,.12,.62]],chip:[[.13,.26,.31,.54]],usb:[[.84,.39,.1,.26]],en:[[.83,.22,.09,.15]],boot:[[.83,.68,.09,.14]],pinos:[[.04,.06,.9,.1],[.04,.86,.9,.1]],cima:[[.04,.06,.9,.1]],baixo:[[.04,.86,.9,.1]]};
function zones(k){return ((window.CHIPX&&CHIPX.zn&&CHIPX.zn(k))||ZN[k]||[]).map(function(r){var q=rrot(r);return '<i class="zn" style="left:'+q.x*100+'%;top:'+q.y*100+'%;width:'+q.w*100+'%;height:'+q.h*100+'%"></i>'}).join('')}
function photo(inner,cls){return '<div class="ph '+(cls||'')+'"><img src="'+((window.CHIPX&&CHIPX.img&&CHIPX.img())||'img/placa.webp')+'" alt="Placa vista de cima">'+(inner||'')+'</div>'}
var HP=[{id:'antena',n:'A antena',at:[.08,.42],t:'É a área preta com o zigue-zague. Por aqui entram e saem o Wi-Fi e o Bluetooth.',pw:['wifi','ble']},
{id:'modulo',n:'O cérebro',at:[.28,.47],t:'A caixa prateada guarda o chip que roda o seu programa. Pensa rápido e gasta pouca energia.',pw:['wifi','ble','ia','camera','audio']},
{id:'pc',n:'Pinos de cima',at:[.55,.1],t:'Cada pino é um dedo do chip. Um acende uma luz, outro sente um botão, outro fala com um sensor.',pw:['casa','seguranca','robotica','motores','criativ','jogos','telas','industria']},
{id:'pb',n:'Pinos de baixo',at:[.45,.9],t:'Aqui estão pinos que medem coisas, como temperatura e luz, e os de energia.',pw:['sensores','instrum','agro','energia','saude','protocolos','rfid','gps']},
{id:'usb',n:'Entrada USB',at:[.9,.5],t:'Dá energia à placa e leva o seu programa do computador para dentro do chip.',pw:[]},
{id:'btn',n:'Botões EN e BOOT',at:[.87,.25],t:'EN reinicia a placa, como desligar e ligar. BOOT ajuda na hora de gravar o programa.',pw:[]}];
var HSEL=null;window.HPX=HP;
function hotDots(){return HP.map(function(h,i){var x=1-h.at[1],y=h.at[0];return '<button class="hot'+(HSEL===i?' on':'')+'" data-hp="'+i+'" style="left:'+x*100+'%;top:'+y*100+'%" aria-label="'+h.n+'"><b></b></button>'}).join('')}
var CENA={wifi:"Controlar a casa pelo celular",ble:"Falar com o celular de pertinho",casa:"Fazer a casa trabalhar sozinha",seguranca:"Proteger a casa e avisar o que mudou",robotica:"Montar um robô",sensores:"Medir temperatura, luz e distância",instrum:"Medir e registrar valores",motores:"Controlar velocidade e força",protocolos:"Ligar sensores e placas entre si",telas:"Mostrar informação e receber comandos",audio:"Fazer som e reagir ao som",camera:"Ver e fotografar",ia:"Reconhecer padrões sem internet",agro:"Cuidar de plantas e água",energia:"Economizar e medir energia",saude:"Ajudar no cuidado e no bem-estar",rfid:"Abrir com cartão e registrar acessos",gps:"Descobrir e registrar posições",industria:"Monitorar máquinas e produção",criativ:"Jogos, luz e arte",jogos:"Brincar, competir e divertir"};
function hpInfo(){
  if(HSEL===null)return '<div class="hpi"><b>Toque num ponto que pisca</b><p>Cada ponto é uma parte real da placa. Descubra para que serve.</p></div>';
  var h=HP[HSEL];return '<div class="hpi on"><b>'+h.n+'</b><p>'+h.t+'</p>'+(h.pw.length?'<div class="hpc">'+h.pw.map(function(id){return '<button data-pw="'+id+'" style="--c:'+PWBY[id].c+'">'+PWBY[id].n+'</button>'}).join('')+'</div>':'')+'</div>'}
R.home=function(){
  if(!V.onb)return R.jornada({});
  var nx=A.nextProject();
  var h='<div class="hd"><div><h1>Um chip do tamanho de um <em>dedo</em></h1><p>Ele acende luzes, mede o mundo e conversa com o celular. Veja como.</p></div><button class="rb" id="mn" aria-label="Mais">'+IC('menu',22)+'</button></div>';
  h+='<div class="hero">'+photo(hotDots())+'<div id="hpi">'+hpInfo()+'</div></div>';
  h+=((window.CHIPX&&CHIPX.cur()!=='esp32')?'':'<div class="sh"><h3>Veja de perto</h3></div><div class="gal"><img src="img/diag.webp" alt="Placa ESP32 em perspectiva"><img src="img/side.webp" alt="Placa ESP32 de lado"><img src="img/front.webp" alt="Placa ESP32 de frente"></div>')+'<div class="sh"><h3>O que você quer fazer com ele?</h3></div><div class="cenas">'+PW.map(function(p){return '<button class="cena" data-pw="'+p.id+'" style="--c:'+p.c+'"><span class="ti">'+IC(p.ic,22)+'</span><b>'+CENA[p.id]+'</b><small>Poder: '+p.n+'</small></button>'}).join('')+'</div>';
  if(nx)h+='<div class="sug"><small>Para fazer agora</small><b>'+esc(nx.t)+'</b><span>'+esc(nx.tempo)+' · usa '+esc(PWBY[powerOf(nx)]?PWBY[powerOf(nx)].n:'vários poderes')+'</span><button class="btn" data-bench="'+nx.n+'">Começar o passo a passo</button></div>';
  view.innerHTML=h;
  function bind(root){$$('[data-pw]',root).forEach(function(g){g.onclick=function(){go({t:'poder',id:g.dataset.pw})}})}
  bind(view);
  $$('[data-hp]',view).forEach(function(b){b.onclick=function(){HSEL=HSEL===+b.dataset.hp?null:+b.dataset.hp;$$('[data-hp]',view).forEach(function(x){x.classList.toggle('on',+x.dataset.hp===HSEL)});$('#hpi').innerHTML=hpInfo();bind($('#hpi'))}});
  $$('[data-bench]',view).forEach(function(b){b.onclick=function(){go({t:'bench',n:+b.dataset.bench})}});
  $('#mn').onclick=function(){go({t:'tools'})};
};
/* ---------- Poder ---------- */
R.poder=function(r){
  var p=PWBY[r.id];if(!p){go({t:'home'},false);return}
  var ids=projectsOf(p.id);
  var h='<div class="pwh" style="--c:'+p.c+'"><span class="pi">'+IC(p.ic,34)+'</span><h1>'+p.n+'</h1><p>'+p.curto+'</p></div>';
  var zk={wifi:['antena','chip'],ble:['antena','chip'],saida:['cima'],entrada:['cima'],pwm:['cima'],toque:['cima'],analog:['baixo'],i2c:['baixo']}[p.id];if(zk)h+='<div class="card pz" style="--c:'+p.c+'"><b>Onde fica na placa</b>'+photo(zk.map(zones).join(''),'sm')+'<p>'+p.onde+'</p></div>';h+='<div class="card"><b>O que é</b><p>'+p.oque+'</p></div><div class="card"><b>Pense assim</b><p>'+p.pense+'</p></div><div class="card"><b>Exemplo real</b><p>'+p.ex+'</p></div><div class="card warn"><b>Cuidado</b><p>'+p.cuidado+'</p></div>';
  if(ids.length){h+='<div class="sh"><h3>Projetos que usam este poder</h3></div>'+ids.slice(0,8).map(function(n){return A.pcard(n)}).join('');if(ids.length>8)h+='<button class="btn ghost" id="vm">Ver os '+ids.length+' projetos em Montar</button>'}
  view.innerHTML=h;A.wire(view);
  var vm=$('#vm');if(vm)vm.onclick=function(){V.open=p.id;A.reset();go({t:'proj'},false)};
};
/* ---------- Montar ---------- */
var MQ='',MT='poder';
R.proj=function(){
  var h='<div class="hd"><div><h1>Projetos</h1><p>Escolha pelo que quer fazer.</p></div></div><div class="seg" id="sg"><button data-m="poder" class="'+(MT==='poder'?'on':'')+'">Por tema</button><button data-m="pecas" class="'+(MT==='pecas'?'on':'')+'">Minhas peças</button><button data-m="fav" class="'+(MT==='fav'?'on':'')+'">Favoritos</button></div>';
  h+='<div class="search"><span class="si">'+IC('search',20)+'</span><input id="q" placeholder="Buscar projeto" value="'+esc(MQ)+'" autocomplete="off"></div><div id="ml"></div>';
  view.innerHTML=h;
  $$('#sg button').forEach(function(b){b.onclick=function(){MT=b.dataset.m;R.proj()}});
  $('#q').oninput=function(){MQ=this.value;list()};
  list();
  function list(){var el=$('#ml'),o='',q=A.norm?A.norm(MQ):MQ.toLowerCase();
    if(q){var f=M.projects.filter(function(p){return (A.norm?A.norm(p.t):p.t.toLowerCase()).indexOf(q)>=0});o=f.length?f.map(function(p){return A.pcard(p.n)}).join(''):'<p class="empty">Nenhum projeto com esse nome.</p>'}
    else if(MT==='poder'){PW.concat([{id:'mais',n:'Mais ideias',c:'#8A7B6B',ic:'box'}]).forEach(function(p){var ids=projectsOf(p.id);if(!ids.length)return;var op=V.open===p.id?' open':'';o+='<details class="acc2" style="--c:'+p.c+'"'+op+'><summary><span class="ti">'+IC(p.ic,20)+'</span><b>'+p.n+'</b><em>'+ids.length+'</em></summary><div>'+ids.map(function(n){return A.pcard(n)}).join('')+'</div></details>'});V.open=null}
    else if(MT==='fav'){o=S.fav.length?S.fav.map(function(n){return A.pcard(n)}).join(''):'<p class="empty">Toque na estrela de um projeto para guardá-lo aqui.</p>'}
    else{if(!S.own.length)o='<p class="empty">Diga quais peças você tem e eu mostro o que dá para montar.</p><button class="btn" id="gb">Marcar minhas peças</button>';else{var can=M.projects.filter(function(p){return !has(S.done,p.n)&&A.feasible(p.n,S.own).length===0});o=can.length?'<p class="empty">Você pode montar '+can.length+' projeto'+(can.length===1?'':'s')+' agora.</p>'+can.map(function(p){return A.pcard(p.n)}).join(''):'<p class="empty">Ainda falta alguma peça para todos. Veja o que falta no mapa de peças.</p><button class="btn" id="gb">Ver minhas peças</button>'}}
    var nA=(window.META&&META.projects?META.projects.length:0);
    o+='<div class="arqx" style="margin:22px 0 8px;text-align:center"><button class="btn" id="arqb" style="background:transparent;border:1px solid #64748B;color:inherit">'+(V.arq?'Esconder o arquivo (variações e ideias simples)':'Mostrar o arquivo: variações e ideias simples')+'</button><p class="empty" style="margin-top:8px">Fora da vitrine, nada foi apagado.</p></div>';
    el.innerHTML=o;A.wire(el);var g=$('#gb',el);if(g)g.onclick=function(){go({t:'build'})};var ab=$('#arqb',el);if(ab)ab.onclick=function(){V.arq=V.arq?0:1;saveV();try{location.reload()}catch(e){}}}
};
/* ---------- Mentor ---------- */
var hasKey=function(){try{return !!localStorage.getItem('dossie.key')}catch(e){return false}};
R.help=function(){
  var h='<div class="hd"><div><h1>Mentor</h1><p>Ajuda com a bancada, o código e os erros.</p></div></div>';
  h+='<button class="mbig" data-x="cam"><span class="mi">'+IC('camera',30)+'</span><div><b>Mostrar uma foto</b><span>Fotografe a placa, a fiação ou o erro. O mentor explica o que vê.</span></div></button>';
  h+='<div class="rows"><button class="row2" data-x="diag"><span class="ti" style="--c:#16A34A">'+IC('pulse',20)+'</span><div><b>Algo deu errado?</b><span>Responda 2 ou 3 perguntas e descubra a causa</span></div>'+IC('chev',18)+'</button><button class="row2" data-x="ask"><span class="ti" style="--c:#2F7BFF">'+IC('chat',20)+'</span><div><b>Tirar uma dúvida</b><span>Pergunte em português, como numa conversa</span></div>'+IC('chev',18)+'</button></div>';
  if(!hasKey())h+='<div class="note"><b>Mentor com IA desligado</b><span>Fotos e conversa precisam de internet e de uma chave de API. Sem ela, o diagnóstico e a busca no livro funcionam normalmente.</span><button class="btn ghost" data-x="me">Ativar no perfil</button></div>';
  view.innerHTML=h;
  $$('[data-x]',view).forEach(function(b){b.onclick=function(){var x=b.dataset.x;if(x==='cam')go({t:'ask',cam:1});else go({t:x})}});
};
/* ---------- Mais (menu) ---------- */
R.tools=function(){
  var it=[['box','Minhas peças','Marque o que você tem','build'],['pin','Mapa de pinos','Qual GPIO usar','pins'],['calc','Calculadoras','Resistor, divisor, bateria','calc'],['cart','Lista de compras','Junte vários projetos','shop'],['book','O livro','Capítulos e glossário','read'],['cpu','Refazer a jornada','Acorde seu chip, do início','jornada'],['user','Perfil','Progresso e ajustes','me']];
  view.innerHTML='<div class="rows">'+it.map(function(i,k){return '<button class="row2" data-k="'+k+'"><span class="ti" style="--c:var(--ac)">'+IC(i[0],20)+'</span><div><b>'+i[1]+'</b><span>'+i[2]+'</span></div>'+IC('chev',18)+'</button>'}).join('')+'</div>';
  $$('[data-k]',view).forEach(function(b){b.onclick=function(){var t=it[+b.dataset.k][3];if(t==='jornada'){JI=0;V.onb=0;saveV();go({t:'home'},false)}else go({t:t})}});
};
/* ---------- Jornada: Acorde seu chip ---------- */
var JI=0;
function wiringSVG(pin){return '<svg viewBox="0 0 290 150" class="wire"><rect x="6" y="20" width="54" height="110" rx="8" fill="'+COL.pcb+'"/><text x="33" y="78" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="monospace">ESP32</text><circle cx="60" cy="45" r="4" fill="'+COL.pin+'"/><text x="12" y="48" font-size="7" fill="#fff" font-family="monospace">GPIO'+pin+'</text><circle cx="60" cy="110" r="4" fill="'+COL.pin+'"/><text x="18" y="113" font-size="7" fill="#fff" font-family="monospace">GND</text><path d="M64 45H105" stroke="#e8453c" stroke-width="3" fill="none"/><rect x="104" y="30" width="48" height="30" rx="4" fill="#d9a066"/><text x="128" y="49" text-anchor="middle" font-size="9" font-weight="800" fill="#2B2118">330 Ω</text><path d="M152 45H190v14" stroke="#e8453c" stroke-width="3" fill="none"/><circle cx="190" cy="78" r="17" fill="#ff4d4d"/><path d="M182 78h16" stroke="#fff" stroke-width="2" opacity=".7"/><text x="212" y="62" font-size="8" font-weight="800" fill="#2B2118">perna longa (+)</text><path d="M190 96v14H64" stroke="#2B2118" stroke-width="3" fill="none"/><text x="205" y="124" font-size="8" font-weight="800" fill="#2B2118">perna curta (-)</text></svg>'}
var TOUR=[['antena','A antena','O zigue-zague no topo é a antena de Wi-Fi e Bluetooth. Fica livre, sem nada por cima.'],['chip','O cérebro','A caixa prateada com o nome ESP32 é o módulo. Dentro dela está o chip que executa o seu código.'],['usb','A entrada USB','É por aqui que a placa recebe energia e o código que você grava.'],['en','Botão EN','Reinicia a placa, como desligar e ligar de novo.'],['boot','Botão BOOT','Em algumas placas, você segura ele na hora de gravar o código.'],['led','O LED azul','Muitas placas têm uma luzinha pequena que o seu código pode acender. Você vai usá-la agora.'],['pinos','Os pinos','As bolinhas douradas nas laterais são onde você liga fios e peças.']];
window.TOURX=TOUR;var TIDX=0,t_=['antena','chip','usb','en','boot','led','pinos'];
var HL=[['rect',112,26,76,36],['rect',104,70,92,84],['rect',128,294,44,26],['circle',118,264,13],['circle',182,264,13],['circle',150,219,14],['rect',88,88,18,184]];
function hlSVG(i){var h=HL[i];if(h[0]==='circle')return '<circle cx="'+h[1]+'" cy="'+h[2]+'" r="'+h[3]+'" fill="none" stroke="#2B2118" stroke-width="3" stroke-dasharray="5 4" class="pulse"/>';return '<rect x="'+h[1]+'" y="'+h[2]+'" width="'+h[3]+'" height="'+h[4]+'" rx="8" fill="none" stroke="#2B2118" stroke-width="3" stroke-dasharray="5 4" class="pulse"/>'}
R.jornada=function(){
  var total=6,steps=[
  function(){var opts=[['devkit','ESP32 DevKit','A mais comum, com 30 ou 38 pinos'],['s3','ESP32-S3','Mais nova, com mais poder'],['c3','ESP32-C3','Pequena e econômica'],['nao','Ainda não tenho','Veja como escolher uma']];
    return {t:'Qual placa você tem?',p:'Assim eu ajusto os exemplos para a sua.',b:((window.CHIPX&&CHIPX.cur()!=='esp32')?'':'<div class="strip"><img src="img/diag.webp" alt=""><img src="img/side.webp" alt=""></div>')+'<div class="opts">'+opts.map(function(o){return '<button class="opt'+(V.board===o[0]?' on':'')+'" data-bd="'+o[0]+'"><b>'+o[1]+'</b><span>'+o[2]+'</span></button>'}).join('')+'</div>'+(V.board==='nao'?'<div class="card"><b>Como escolher</b><p>Procure por "ESP32 DevKit" ou "ESP32-WROOM-32". Confira se vem com os pinos soldados e se o cabo USB é de dados, não só de carga. Com ela e alguns LEDs e resistores você faz os primeiros projetos.</p></div>':''),ok:true}},
  function(){var t=TOUR[TIDX];return {t:'Conheça a sua placa',p:'Toque nos nomes para ver o que cada parte faz.',b:'<div class="tourst">'+photo(zones(t_[TIDX]),'sm')+'</div><div class="tours">'+TOUR.map(function(x,i){return '<button class="'+(i===TIDX?'on':'')+'" data-ti="'+i+'">'+x[1]+'</button>'}).join('')+'</div><div class="card"><b>'+t[1]+'</b><p>'+t[2]+'</p></div>',ok:true}},
  function(){return {t:'Ligue no computador',p:'Você vai precisar de um computador e de um cabo USB.',b:'<ol class="stp2"><li><b>Use um cabo USB que leva dados.</b><span>Alguns cabos só carregam. Se o computador não reconhece a placa, troque o cabo primeiro.</span></li><li><b>Conecte a placa ao computador.</b><span>Uma luz vermelha ou azul deve acender na placa.</span></li><li><b>Se nada aparece no computador,</b><span>pode faltar o driver. Procure por "driver CP210x" ou "driver CH340", conforme o chip USB da sua placa.</span></li></ol>',ok:true}},
  function(){return {t:'Prepare o programa',p:'É o Arduino IDE, gratuito. Você faz isso uma vez só.',b:'<ol class="stp2"><li><b>Instale o Arduino IDE 2</b><span>no site oficial arduino.cc, na página de downloads.</span></li><li><b>Abra Arquivo, Preferências</b><span>e cole este endereço em "URLs adicionais de placas":</span><div class="code" id="u1">https://espressif.github.io/arduino-esp32/package_esp32_index.json</div><button class="copy" data-copy="u1">'+IC('copy',16)+' Copiar endereço</button></li><li><b>Abra Ferramentas, Placa, Gerenciador de placas</b><span>procure por "esp32" e instale a opção da Espressif Systems.</span></li><li><b>Escolha a placa "ESP32 Dev Module"</b><span>e, em Porta, a porta que apareceu quando você ligou o cabo.</span></li></ol>',ok:true}},
  function(){var ext=V.board==='s3'||V.board==='c3'||V.board==='nao',pin=ext?4:2;var code='#define LED '+pin+'\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(LED, HIGH);\n  delay(1000);\n  digitalWrite(LED, LOW);\n  delay(1000);\n}';
    return {t:'Faça o LED piscar',p:ext?'Na sua placa, ligue um LED externo como no desenho. Depois grave o código.':'A luz azul da placa vai acender e apagar sozinha. Cole o código no Arduino IDE e clique em Carregar.',b:(ext?wiringSVG(pin):'<div class="tourst small">'+stage('',true,true)+'</div>')+codeBlock(code,'cd1')+'<div class="card warn"><b>Não acendeu?</b><p>Confira se a porta certa está selecionada. Se aparecer "Connecting...", segure o botão BOOT até começar a gravar. Se a placa não tem LED azul, use o LED externo do desenho.</p></div>',ok:true,okt:'Funcionou!'}},
  function(){return {t:'Sua placa está vivo',p:'Você acabou de dar a primeira ordem ao ESP32. A partir daqui, tudo é variação disso.',b:'<div class="done3">'+photo('','sm')+'</div><div class="card"><b>O que você aprendeu</b><p>O chip tem pinos. Um pino pode ligar e desligar coisas (poder Saída). O seu código decide quando.</p></div>',ok:true,okt:'Explorar o chip'}}];
  var s=steps[JI](),h='<div class="jh"><div class="jp">'+steps.map(function(_,k){return '<i class="'+(k<=JI?'f':'')+'"></i>'}).join('')+'</div><div class="jt"><span class="pill">Etapa '+(JI+1)+' de '+total+'</span><button class="skip" id="sk">Pular</button></div></div><h1>'+s.t+'</h1><p class="lead">'+s.p+'</p>'+s.b;
  h+='<div class="jb"><button class="btn" id="jn">'+(s.okt||'Continuar')+'</button>'+(JI>0?'<button class="back2" id="jbk">Voltar</button>':'')+'</div>';
  view.innerHTML=h;
  $$('[data-bd]',view).forEach(function(b){b.onclick=function(){V.board=b.dataset.bd;saveV();R.jornada()}});
  $$('[data-ti]',view).forEach(function(b){b.onclick=function(){TIDX=+b.dataset.ti;R.jornada()}});
  bindCopy();
  $('#jn').onclick=function(){if(JI<total-1){JI++;view.scrollTop=0;R.jornada()}else{V.onb=1;saveV();JI=0;go({t:'home'},false)}};
  var bk=$('#jbk');if(bk)bk.onclick=function(){JI--;R.jornada()};
  $('#sk').onclick=function(){V.onb=1;saveV();JI=0;go({t:'home'},false)};
  var nvv=$('#nav');nvv.style.display='none';
};
/* mostrar a barra de navegação de volta fora da jornada */
var _render=A.render;
var mo=new MutationObserver(function(){var nvv=$('#nav');if(!nvv)return;var j=view.querySelector('.jh');nvv.style.display=j?'none':''});
mo.observe(view,{childList:true});
/* ================= B: navegação e toques ================= */
delete R.more;
var TABS={home:1,proj:1,help:1};
Object.keys(R).forEach(function(k){var o=R[k];if(typeof o!=='function')return;R[k]=function(){document.body.classList.toggle('deep',!TABS[k]);return o.apply(this,arguments)}});
document.addEventListener('click',function(e){var f=e.target.closest&&e.target.closest('.fig svg');if(!f)return;var o=document.createElement('div');o.className='zoomov';o.innerHTML='<button class="zx">Fechar</button><div class="zin">'+f.outerHTML+'</div>';document.body.appendChild(o);o.onclick=function(){o.remove()}});
/* ================= A: tela de projeto ================= */
var PARTI=[[/led/i,'led'],[/resistor/i,'res'],[/bot[aã]o|push|chave/i,'btn'],[/buzzer|alto-falante|som/i,'buz'],[/oled|display|lcd|tela/i,'disp'],[/servo|motor/i,'mot'],[/rel[eé]/i,'rel'],[/potenci/i,'pot'],[/sensor|dht|bme|ldr|ultras|rfid|radar|gps|mpu/i,'sen'],[/jumper|protoboard|cabo|fio/i,'cab'],[/esp32|placa/i,'chip']];
var GL={led:'<circle cx="12" cy="9" r="5"/><path d="M9 14v5M15 14v5"/>',res:'<path d="M2 12h5l2-4 3 8 3-8 2 4h5"/>',btn:'<rect x="5" y="5" width="14" height="14" rx="3"/><circle cx="12" cy="12" r="3.5"/>',buz:'<path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M16 9a4 4 0 010 6"/>',disp:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 20h8"/>',mot:'<circle cx="12" cy="12" r="6"/><path d="M12 6v6l4 2"/>',rel:'<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 12h3l2-3 2 3h1"/>',pot:'<circle cx="12" cy="12" r="7"/><path d="M12 12l3-4"/>',sen:'<path d="M12 4v10"/><circle cx="12" cy="17" r="3.5"/>',cab:'<path d="M4 8h16M4 12h16M4 16h16"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>'};
function partIc(name){var k='chip';for(var i=0;i<PARTI.length;i++)if(PARTI[i][0].test(name)){k=PARTI[i][1];break}return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+GL[k]+'</svg>'}
function plain(h){var t=document.createElement('div');t.innerHTML=h;return (t.textContent||'').replace(/\s+/g,' ').trim()}
function firstSent(t,max){var m=t.match(/^(.+?[.!?])(\s|$)/),s=m?m[1]:t;if(s.length<70){var m2=t.match(/^(.+?[.!?])\s(.+?[.!?])(\s|$)/);if(m2)s=m2[1]+' '+m2[2]}return s.length>max?s.slice(0,max-1)+'…':s}
function copyBtns(root){$$('pre',root).forEach(function(pre,i){if(pre.dataset.cb)return;pre.dataset.cb=1;var id='cp'+Date.now()+i;pre.id=id;var b=document.createElement('button');b.className='copy';b.dataset.copy=id;b.innerHTML=IC('copy',16)+' Copiar código';pre.parentNode.insertBefore(b,pre.nextSibling)});bindCopy()}
function sec(by,k){return (by[k]||[]).map(function(s){return s.h}).join('')}
(function(){if(!window.WHY){var w=document.createElement('script');w.src='why.js';document.head.appendChild(w)}})();
R.p=function(r){
  var n=r.n,p=P[n];S.last=n;A.save();
  view.innerHTML='<div class="empty">Carregando…</div>';
  A.fetchJSON('p/'+(n<10?'0'+n:''+n)+'.json').then(function(d){
    var by={};d.secs.forEach(function(s){(by[s.k]=by[s.k]||[]).push(s)});
    var pid=powerOf(p),pw=PWBY[pid]||{n:'Vários poderes',c:'#8A7B6B'},isd=has(S.done,n);
    var intro=plain((d.intro||'')+sec(by,'intro'));
    var h=(window.ART?'<figure class="cvf">'+(function(){try{return window.ART.cover(d,n)}catch(e){return ''}})()+'</figure>':'')+'<div class="ph2" style="--c:'+pw.c+'"><span class="pn">Projeto '+n+'</span><h1>'+esc(d.t)+'</h1><div class="pm"><span>'+esc(A.LV[d.ng]||'')+'</span><span>'+esc(d.tempo)+'</span><span>'+pw.n+'</span></div><button class="star2" id="fv" aria-label="Favorito">'+(has(S.fav,n)?'★':'☆')+'</button></div>';
    h+='<div class="card hl fim"><b>O que você terá no final</b><p>'+esc(firstSent(intro,260))+'</p></div>';
    try{var wy=window.WHY&&window.WHY[n];if(wy&&p&&p.tier==='P')h+='<div class="card why"><b>Por que é interessante</b><p>'+esc(wy[0])+'</p><p class="wu"><span>Você usa em</span> '+esc(wy[1])+'</p></div>'}catch(e){}
    h+=(window.ART?(function(){try{return window.ART.strip(d,S.mat[n]||[])}catch(e){return ''}})():'');
    h+='<button class="btn" id="bn">'+(isd?'Refazer o passo a passo':'Começar o passo a passo')+'</button>';
    if(d.ensina)h+='<div class="card"><b>Você vai aprender</b><p>'+esc(d.ensina)+'</p></div>';
    if(d.svg)h+='<div class="sh"><h3>Como funciona</h3></div><figure class="fig">'+d.svg+'</figure>';
    var ms=S.mat[n]||(S.mat[n]=[]);
    if(d.mat.length)h+='<div class="sh"><h3>Peças que você precisa</h3></div><p class="hint">Marque o que você já tem.</p><div class="parts">'+d.mat.map(function(m,i){var on=has(ms,i);return '<label class="part'+(on?' have':'')+'"><span class="pi2">'+partIc(m.i)+'</span><span class="pt"><b>'+esc(m.i)+'</b>'+(m.q?'<small>Quantidade: '+esc(m.q)+'</small>':'')+'</span><input type="checkbox" data-m="'+i+'"'+(on?' checked':'')+'></label>'}).join('')+'</div>';
    if(sec(by,'lig')){var dg='';try{dg=(window.FZ&&window.NET&&NET[d.n])?FZ.render(NET[d.n]):(window.ART?window.ART.diagram(d):'')}catch(e){try{dg=window.ART?window.ART.diagram(d):''}catch(e2){}}h+='<div class="sh"><h3>Como ligar</h3></div>'+(dg?'<figure class="fig dgf">'+dg+'</figure>':'')+'<div class="rich">'+sec(by,'lig')+'</div>'}
    var tmp=document.createElement('div');tmp.innerHTML=sec(by,'mont');var steps=$$('ol>li',tmp).map(function(li){return li.innerHTML});if(!steps.length)steps=$$('p,li',tmp).map(function(e){return e.innerHTML});
    var st=S.step[n]||(S.step[n]=[]);
    if(steps.length)h+='<div class="sh"><h3>Passo a passo</h3></div><div class="steps2">'+steps.map(function(s,i){return '<div class="s2"><span class="sn">'+(i+1)+'</span><div class="rich">'+s+'</div></div>'}).join('')+'</div>';
    if(sec(by,'cod'))h+='<div class="sh"><h3>Código</h3></div><p class="hint">Copie, cole no Arduino IDE e clique em Carregar.</p><div class="rich" id="cd">'+sec(by,'cod')+'</div>';
    if(sec(by,'test'))h+='<div class="sh"><h3>Como saber se deu certo</h3></div><div class="card ok"><div class="rich">'+sec(by,'test')+'</div></div>';
    if(sec(by,'prob'))h+='<details class="acc3"><summary>Não deu certo? Veja o que fazer</summary><div class="rich">'+sec(by,'prob')+'</div></details>';
    if(sec(by,'evo'))h+='<details class="acc3"><summary>Quer ir além? Ideias para evoluir</summary><div class="rich">'+sec(by,'evo')+'</div></details>';
    try{
      var vs=Object.keys(P).map(function(k){return P[k]}).filter(function(x){return x.base===n&&(x.tier==='V'||x.tier==='M')});
      if(vs.length){var v8=vs.filter(function(x){return x.tier==='M'}),vv=vs.filter(function(x){return x.tier==='V'});
        h+='<div class="sh"><h3>Variações deste projeto</h3></div><p class="hint">Mesma ideia, com outro sensor ou outra placa.</p><div class="vars">'+vs.map(function(x){return '<button class="btn ghost vrb" data-vn="'+x.n+'" style="margin:4px 0;text-align:left;width:100%"><b>'+x.n+'.</b> '+esc(x.t)+(x.tier==='M'?' <small>(outra placa)</small>':'')+'</button>'}).join('')+'</div>'}
      if(p&&p.base&&(p.tier==='V'||p.tier==='M')){var bp=P[p.base];if(bp)h=h.replace('<div class="card hl fim">','<button class="btn ghost" data-vn="'+p.base+'" style="width:100%;margin:6px 0;text-align:left">Variação do projeto '+p.base+': '+esc(bp.t)+'. Toque para ver o projeto principal.</button><div class="card hl fim">')}
    }catch(e){}
    h+='<button class="btn ghost" id="dn">'+(isd?'Concluído (toque para desfazer)':'Marcar como feito')+'</button>';
    view.innerHTML=h;A.enhance(view);try{if(window.ART3)window.ART3.lazy(view,d,n)}catch(e){}
    if(A.afterTab&&$('#cd'))A.afterTab('cod',$('#cd'),d);
    $$('[data-m]',view).forEach(function(c){c.onchange=function(){var m2=S.mat[n],i=+c.dataset.m,k=m2.indexOf(i);if(k>=0)m2.splice(k,1);else m2.push(i);A.save();c.closest('.part').classList.toggle('have',c.checked)}});
    $$('.pch',view).forEach(function(b){b.onclick=function(){var t=$('.parts',view)||$('.sh',view);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}});
    $('#bn').onclick=function(){go({t:'bench',n:n})};
    $$('[data-vn]',view).forEach(function(b){b.onclick=function(){go({t:'p',n:+b.dataset.vn})}});
    $('#fv').onclick=function(){A.toggle(S.fav,n);this.textContent=has(S.fav,n)?'★':'☆'};
    $('#dn').onclick=function(){A.toggle(S.done,n);this.textContent=has(S.done,n)?'Concluído (toque para desfazer)':'Marcar como feito';A.toast(has(S.done,n)?'Parabéns!':'Marcação removida')};
  }).catch(function(){view.innerHTML='<div class="empty">Não foi possível abrir o projeto.</div>'});
};
/* ================= C: simuladores ================= */
var SIM={};
function ledH(id,c){return '<div class="led" id="'+id+'" style="--lc:'+(c||'#ffb020')+'"></div>'}
SIM.saida={h:function(){return '<div class="sim"><div class="srow2">'+ledH('s-led')+'<code id="s-code">digitalWrite(2, LOW);</code></div><div class="srow"><button class="sb" data-v="1">Ligar</button><button class="sb off" data-v="0">Desligar</button></div><p>Mande uma ordem ao pino e veja o LED responder.</p></div>'},
 b:function(r){$$('.sb',r).forEach(function(b){b.onclick=function(){var on=b.dataset.v==='1';$('#s-led',r).classList.toggle('on',on);$('#s-code',r).textContent='digitalWrite(2, '+(on?'HIGH':'LOW')+');'}})}};
SIM.pwm={h:function(){return '<div class="sim"><div class="srow2">'+ledH('p-led','#ff5ca8')+'<code id="p-c">ledcWrite(LED, 0);</code></div><input type="range" min="0" max="255" value="0" id="p-r"><p>Arraste: o brilho muda aos poucos, de 0 a 255.</p></div>'},
 b:function(r){var l=$('#p-led',r);$('#p-r',r).oninput=function(){var v=+this.value;l.style.opacity=.25+v/255*.75;l.style.boxShadow='0 0 '+(v/255*34)+'px '+(v/255*12)+'px var(--lc)';l.style.background=v>8?'var(--lc)':'';$('#p-c',r).textContent='ledcWrite(LED, '+v+');'}}};
SIM.analog={h:function(){return '<div class="sim"><div class="meter"><i id="a-b"></i></div><div class="srow2"><span id="a-v" class="big2">0</span><code id="a-c">analogRead(34); // 0.00 V</code></div><input type="range" min="0" max="100" value="0" id="a-r"><p>Arraste como se fosse esquentando um sensor. O chip lê de 0 a 4095.</p></div>'},
 b:function(r){$('#a-r',r).oninput=function(){var v=+this.value,a=Math.round(v/100*4095);$('#a-b',r).style.width=v+'%';$('#a-v',r).textContent=a;$('#a-c',r).textContent='analogRead(34); // '+(v/100*3.3).toFixed(2)+' V'}}};
SIM.entrada={h:function(){return '<div class="sim"><div class="srow2">'+ledH('e-led','#2fbf5f')+'<code id="e-c">digitalRead(4) → HIGH</code></div><button class="pad" id="e-p">Segure o botão</button><p>Enquanto você segura, o chip percebe e acende o LED.</p></div>'},
 b:function(r){var p=$('#e-p',r),l=$('#e-led',r),c=$('#e-c',r);function s(on){l.classList.toggle('on',on);c.textContent='digitalRead(4) → '+(on?'LOW (apertado)':'HIGH')}['pointerdown'].forEach(function(e){p.addEventListener(e,function(){s(true)})});['pointerup','pointerleave','pointercancel'].forEach(function(e){p.addEventListener(e,function(){s(false)})})}};
SIM.toque={h:function(){return '<div class="sim"><div class="srow2">'+ledH('t-led','#ffd23a')+'<code id="t-c">touchRead(T0) → 72</code></div><button class="pad round" id="t-p">Encoste aqui</button><p>O chip sente seu dedo sem botão nenhum. Número baixo é toque.</p></div>'},
 b:function(r){var p=$('#t-p',r),l=$('#t-led',r),c=$('#t-c',r);function s(on){var v=on?10+Math.round(Math.random()*8):70+Math.round(Math.random()*5);l.classList.toggle('on',on);c.textContent='touchRead(T0) → '+v}p.addEventListener('pointerdown',function(){s(true)});['pointerup','pointerleave','pointercancel'].forEach(function(e){p.addEventListener(e,function(){s(false)})})}};
SIM.wifi={h:function(){return '<div class="sim"><div class="net"><span class="dv">Celular</span><span class="wv" id="w-w">))) )))</span><span class="dv">ESP32</span></div><div class="srow2">'+ledH('w-led')+'<code id="w-c">aguardando…</code></div><button class="sb" id="w-b">Tocar em "Ligar a lâmpada"</button><p>O celular manda um pedido pela internet da casa e o chip obedece.</p></div>'},
 b:function(r){var on=false,b=$('#w-b',r);b.onclick=function(){on=!on;var w=$('#w-w',r);w.classList.add('go');$('#w-c',r).textContent='GET /'+(on?'ligar':'desligar');setTimeout(function(){w.classList.remove('go');$('#w-led',r).classList.toggle('on',on);$('#w-c',r).textContent=on?'ESP32: lâmpada ligada':'ESP32: lâmpada desligada';b.textContent='Tocar em "'+(on?'Desligar':'Ligar')+' a lâmpada"'},700)}}};
SIM.ble={h:function(){return '<div class="sim"><button class="sb" id="b-s">Procurar aparelhos</button><div id="b-l" class="blist"></div><p>O Bluetooth conversa de pertinho e gasta pouquíssima energia.</p></div>'},
 b:function(r){$('#b-s',r).onclick=function(){var l=$('#b-l',r);l.innerHTML='Procurando…';setTimeout(function(){l.innerHTML='<div class="bi"><b>ESP32-Sensor</b><button class="sb" id="b-c">Conectar</button></div>';$('#b-c',r).onclick=function(){l.innerHTML='<div class="bi"><b>Conectado</b><span id="b-t" class="big2">24.5 °C</span></div>';var iv=setInterval(function(){var e=$('#b-t');if(!e||!document.body.contains(e)){clearInterval(iv);return}e.textContent=(24+Math.random()*2).toFixed(1)+' °C'},800)}},800)}}};
SIM.i2c={h:function(){return '<div class="sim"><div class="bus"><span class="dv">ESP32</span><span class="dv x" data-a="0x3C">Tela</span><span class="dv x" data-a="0x76">Sensor</span></div><code id="i-c">Toque em Escanear</code><button class="sb" id="i-s">Escanear</button><p>Vários aparelhos dividem 2 fios. Cada um tem um endereço próprio.</p></div>'},
 b:function(r){$('#i-s',r).onclick=function(){var c=$('#i-c',r),xs=$$('.x',r),k=0;c.textContent='Procurando…';xs.forEach(function(x){x.classList.remove('hit')});var t=setInterval(function(){if(k>=xs.length){clearInterval(t);return}xs[k].classList.add('hit');c.textContent='Achei: '+xs.slice(0,k+1).map(function(x){return x.dataset.a}).join(', ');k++},600)}}};
SIM.sentidos={h:function(){return '<div class="sim"><div class="eq" id="q-e">'+new Array(14).join('<i></i>')+'</div><button class="pad" id="q-p">Segure e fale</button><p>Um microfone transforma som em números. A câmera faz o mesmo com a luz.</p></div>'},
 b:function(r){var p=$('#q-p',r),e=$('#q-e',r);p.addEventListener('pointerdown',function(){e.classList.add('on')});['pointerup','pointerleave','pointercancel'].forEach(function(x){p.addEventListener(x,function(){e.classList.remove('on')})})}};
function mountSim(id,root){var s=SIM[id];if(s)s.b(root)}
/* injeta o simulador no Poder e na Home */
var _poder=R.poder;R.poder=function(r){_poder(r);var s=SIM[r.id];if(!s)return;var c=document.createElement('div');c.className='card simc';c.innerHTML='<b>Experimente agora</b>'+s.h();var hd=view.querySelector('.pwh');hd.parentNode.insertBefore(c,hd.nextSibling);s.b(c)};
var _home=R.home;R.home=function(){_home.apply(this,arguments);if(!V.onb)return;var host=view.querySelector('.hero');if(!host)return;var c=document.createElement('div');c.className='card simc';c.innerHTML='<b>Experimente agora: acenda o LED do chip</b>'+SIM.saida.h();host.parentNode.insertBefore(c,host.nextSibling);SIM.saida.b(c)};

/* ===== mais interação: pisca, fios, projeto ===== */
SIM.pisca={h:function(){return '<div class="sim"><div class="srow2">'+ledH('k-led')+'<code id="k-c">delay(500);</code></div><input type="range" min="80" max="1500" value="500" id="k-r"><p>Arraste: o número é o tempo de espera em milésimos de segundo. Quanto menor, mais rápido pisca.</p></div>'},
 b:function(r){var l=$('#k-led',r),ms=500,t=null;function run(){clearTimeout(t);if(!document.body.contains(l))return;l.classList.toggle('on');t=setTimeout(run,ms)}run();$('#k-r',r).oninput=function(){ms=+this.value;$('#k-c',r).textContent='delay('+ms+');'}}};
SIM.fios={h:function(){return '<div class="sim wire"><svg class="wl"></svg><div class="wc"><button class="wn" data-n="g">GPIO 26</button><button class="wn" data-n="v">3V3</button><button class="wn" data-n="gnd">GND</button></div><div class="wc r"><button class="wn" data-n="ra">Resistor: ponta A</button><button class="wn" data-n="rb">Resistor: ponta B</button><button class="wn" data-n="lp">LED: perna longa (+)</button><button class="wn" data-n="ln">LED: perna curta (−)</button></div><p class="wh">Toque num ponto e depois no que ele deve ligar. Fios: 0 de 3.</p></div>'},
 b:function(r){var box=$('.wire',r),svg=$('.wl',r),hint=$('.wh',r),sel=null,done=0;var OK=['g-ra','rb-lp','ln-gnd'],made={};
  function nm(a,b){return OK.indexOf(a+'-'+b)>=0?a+'-'+b:OK.indexOf(b+'-'+a)>=0?b+'-'+a:null}
  function pos(el,side){var b=box.getBoundingClientRect(),e=el.getBoundingClientRect();return {x:(side==='r'?e.right:side==='l'?e.left:e.right)-b.left,y:e.top+e.height/2-b.top}}
  function draw(a,b){var A1=$('[data-n='+a.split('-')[0]+']',r),B1=$('[data-n='+a.split('-')[1]+']',r),l=A1.parentNode.classList.contains('r'),m=B1.parentNode.classList.contains('r');var p1,p2,d;
   if(l===m){p1=pos(A1,'r');p2=pos(B1,'r');d='M'+p1.x+' '+p1.y+'C'+(p1.x+34)+' '+p1.y+' '+(p2.x+34)+' '+p2.y+' '+p2.x+' '+p2.y}
   else{var L=l?B1:A1,Rr=l?A1:B1;p1=pos(L,'r');p2=pos(Rr,'l');var mx=(p1.x+p2.x)/2;d='M'+p1.x+' '+p1.y+'C'+mx+' '+p1.y+' '+mx+' '+p2.y+' '+p2.x+' '+p2.y}
   var p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke','#FF5C39');p.setAttribute('stroke-width','4');p.setAttribute('stroke-linecap','round');svg.appendChild(p)}
  $$('.wn',r).forEach(function(b){b.onclick=function(){var id=b.dataset.n;if(b.classList.contains('ok'))return;
    if(!sel){sel=b;b.classList.add('sel');return}
    if(sel===b){b.classList.remove('sel');sel=null;return}
    var a=sel.dataset.n,k=nm(a,id);sel.classList.remove('sel');var s2=sel;sel=null;
    if(k){made[k]=1;done++;s2.classList.add('ok');b.classList.add('ok');draw(k);hint.textContent=done<3?'Isso! Fios: '+done+' de 3.':'Circuito completo! O LED acenderia. É assim que você vai montar na protoboard.';if(done===3){box.classList.add('lit');A.toast('Circuito completo!')}}
    else{b.classList.add('bad');s2.classList.add('bad');setTimeout(function(){b.classList.remove('bad');s2.classList.remove('bad')},450);var ids=[a,id];hint.textContent=ids.indexOf('v')>=0?'O 3V3 fica sempre ligado: o LED ficaria aceso o tempo todo. Use o GPIO para mandar nele.':(ids.indexOf('g')>=0&&(ids.indexOf('lp')>=0||ids.indexOf('ln')>=0))?'O GPIO deve passar primeiro pelo resistor, que protege o LED.':'Esse par não funciona. Tente outro.'}}})}};
var EXTRA={saida:['pisca','fios'],pwm:['pisca']};
var _poder2=R.poder;R.poder=function(r){_poder2(r);(EXTRA[r.id]||[]).forEach(function(k){var s=SIM[k],c=document.createElement('div');c.className='card simc';c.innerHTML='<b>'+(k==='fios'?'Desafio: monte o circuito':'Mude a velocidade')+'</b>'+s.h();var first=view.querySelector('.simc');first.parentNode.insertBefore(c,first.nextSibling);s.b(c)})};
var _p2=R.p;R.p=function(r){_p2(r);var tries=0;(function w(){var bn=$('#bn');if(!bn){if(tries++<40)return setTimeout(w,100);return}
  var pid=powerOf(P[r.n]),k=SIM[pid]?pid:null;if(!k)return;var c=document.createElement('div');c.className='card simc';c.innerHTML='<b>Teste virtual antes de montar</b>'+SIM[k].h();var big=view.querySelector('.card.hl');big.parentNode.insertBefore(c,big.nextSibling);SIM[k].b(c);
  if(/led/i.test(P[r.n].t+' '+(P[r.n].ensina||'')+' '+(P[r.n].tags||[]).join(' '))||pid==='saida'){var c2=document.createElement('div');c2.className='card simc';c2.innerHTML='<b>Desafio: ligue os fios</b>'+SIM.fios.h();c.parentNode.insertBefore(c2,c.nextSibling);SIM.fios.b(c2)}})()};

A.X={PW:PW,PWBY:PWBY,projectsOf:projectsOf,powerOf:powerOf,V:V,saveV:saveV,resetGroups:function(){GROUPS=null}};
})();

window.BOARDS={"s3":{"ar":2.74,"bw":2.6,"np":22,"px0":0.31,"pdx":0.02667,"pyT":0.06,"pyB":0.94,"parts":{"ant":[0.075,0.5],"mod":[0.2,0.5],"pc":[0.55,0.06],"pb":[0.55,0.94],"usb":[0.97,0.3],"btn":[0.9,0.22]},"zn":{"antena":[[0.04,0.2,0.07,0.6]],"chip":[[0.11,0.17,0.19,0.66]],"usb":[[0.93,0.17,0.07,0.66]],"en":[[0.875,0.69,0.05,0.18]],"boot":[[0.875,0.13,0.05,0.18]],"pinos":[[0.3,0.0,0.6,0.13],[0.3,0.87,0.6,0.13]],"cima":[[0.3,0.0,0.6,0.13]],"baixo":[[0.3,0.87,0.6,0.13]]},"tex":"s3"},"s2":{"ar":2.62,"bw":2.6,"np":20,"px0":0.31,"pdx":0.02947,"pyT":0.06,"pyB":0.94,"parts":{"ant":[0.075,0.5],"mod":[0.2,0.5],"pc":[0.55,0.06],"pb":[0.55,0.94],"usb":[0.97,0.3],"btn":[0.9,0.22]},"zn":{"antena":[[0.04,0.2,0.07,0.6]],"chip":[[0.11,0.17,0.19,0.66]],"usb":[[0.93,0.17,0.07,0.66]],"en":[[0.875,0.69,0.05,0.18]],"boot":[[0.875,0.13,0.05,0.18]],"pinos":[[0.3,0.0,0.6,0.13],[0.3,0.87,0.6,0.13]],"cima":[[0.3,0.0,0.6,0.13]],"baixo":[[0.3,0.87,0.6,0.13]]},"tex":"s2"},"c6":{"ar":2.62,"bw":2.6,"np":20,"px0":0.31,"pdx":0.02947,"pyT":0.06,"pyB":0.94,"parts":{"ant":[0.075,0.5],"mod":[0.2,0.5],"pc":[0.55,0.06],"pb":[0.55,0.94],"usb":[0.97,0.3],"btn":[0.9,0.22]},"zn":{"antena":[[0.04,0.2,0.07,0.6]],"chip":[[0.11,0.17,0.19,0.66]],"usb":[[0.93,0.17,0.07,0.66]],"en":[[0.875,0.69,0.05,0.18]],"boot":[[0.875,0.13,0.05,0.18]],"pinos":[[0.3,0.0,0.6,0.13],[0.3,0.87,0.6,0.13]],"cima":[[0.3,0.0,0.6,0.13]],"baixo":[[0.3,0.87,0.6,0.13]]},"tex":"c6"},"h2":{"ar":2.5,"bw":2.6,"np":20,"px0":0.31,"pdx":0.02947,"pyT":0.06,"pyB":0.94,"parts":{"ant":[0.075,0.5],"mod":[0.2,0.5],"pc":[0.55,0.06],"pb":[0.55,0.94],"usb":[0.97,0.3],"btn":[0.9,0.22]},"zn":{"antena":[[0.04,0.2,0.07,0.6]],"chip":[[0.11,0.17,0.19,0.66]],"usb":[[0.93,0.17,0.07,0.66]],"en":[[0.875,0.69,0.05,0.18]],"boot":[[0.875,0.13,0.05,0.18]],"pinos":[[0.3,0.0,0.6,0.13],[0.3,0.87,0.6,0.13]],"cima":[[0.3,0.0,0.6,0.13]],"baixo":[[0.3,0.87,0.6,0.13]]},"tex":"h2"},"c3":{"ar":1.25,"bw":1.8,"np":8,"px0":0.1,"pdx":0.112,"pyT":0.07,"pyB":0.93,"parts":{"ant":[0.11,0.5],"mod":[0.3,0.5],"pc":[0.46,0.07],"pb":[0.46,0.93],"usb":[0.96,0.5],"btn":[0.74,0.27]},"zn":{"antena":[[0.04,0.28,0.15,0.44]],"chip":[[0.2,0.28,0.19,0.44]],"usb":[[0.9,0.3,0.1,0.4]],"en":[[0.69,0.2,0.1,0.14]],"boot":[[0.69,0.66,0.1,0.14]],"pinos":[[0.05,0,0.8,0.17],[0.05,0.83,0.8,0.17]],"cima":[[0.05,0,0.8,0.17]],"baixo":[[0.05,0.83,0.8,0.17]]},"tex":"c3"},"cam":{"ar":1.5,"bw":2.1,"np":8,"px0":0.2,"pdx":0.0972,"pyT":0.06,"pyB":0.94,"parts":{"ant":[0.08,0.5],"mod":[0.29,0.5],"pc":[0.45,0.06],"pb":[0.45,0.94],"usb":[0.67,0.5],"btn":[0.94,0.5]},"zn":{"antena":[[0.04,0.25,0.09,0.5]],"chip":[[0.14,0.2,0.3,0.6]],"usb":[[0.52,0.28,0.3,0.44]],"en":[[0.91,0.43,0.07,0.14]],"boot":[[0.91,0.43,0.07,0.14]],"pinos":[[0.15,0,0.7,0.14],[0.15,0.86,0.7,0.14]],"cima":[[0.15,0,0.7,0.14]],"baixo":[[0.15,0.86,0.7,0.14]]},"tex":"cam"},"esp8266":{"ar":1.3405,"bw":1.8,"np":8,"px0":0.2,"pdx":0.0743,"pyT":0.06,"pyB":0.94,"tex":"d1","parts":{"ant":[0.1,0.5],"mod":[0.46,0.5],"pc":[0.46,0.06],"pb":[0.46,0.94],"usb":[0.96,0.5],"btn":[0.83,0.11]},"zn":{"antena":[[0.03,0.17,0.17,0.66]],"chip":[[0.205,0.2,0.52,0.6]],"usb":[[0.915,0.34,0.085,0.32]],"en":[[0.79,0.06,0.075,0.1]],"boot":[],"pinos":[[0.18,0,0.6,0.12],[0.18,0.88,0.6,0.12]],"cima":[[0.18,0,0.6,0.12]],"baixo":[[0.18,0.88,0.6,0.12]]}},"mini32":{"ar":1.3405,"bw":1.8,"np":8,"px0":0.2,"pdx":0.0743,"pyT":0.06,"pyB":0.94,"tex":"mini32","parts":{"ant":[0.1,0.5],"mod":[0.46,0.5],"pc":[0.46,0.06],"pb":[0.46,0.94],"usb":[0.96,0.5],"btn":[0.83,0.11]},"zn":{"antena":[[0.03,0.17,0.17,0.66]],"chip":[[0.205,0.2,0.52,0.6]],"usb":[[0.915,0.34,0.085,0.32]],"en":[[0.79,0.06,0.075,0.1]],"boot":[],"pinos":[[0.18,0,0.6,0.12],[0.18,0.88,0.6,0.12]],"cima":[[0.18,0,0.6,0.12]],"baixo":[[0.18,0.88,0.6,0.12]]}}};
