/* Ligações reais por projeto (fonte do esquema). Cada fio: de (pino da placa) → peça.pino, cor, resistor opcional. */
(function(){
function W(f,to,c,res){var o={f:f,to:to,c:c};if(res)o.res=res;return o}
var N={};
N[4]={parts:[{id:'dht',t:'dht22',name:'Sensor DHT22'},{id:'led',t:'led',cor:'red',name:'LED de alerta'}],
 wires:[W('3V3','dht.VCC','p'),W('GPIO4','dht.DATA','s'),W('GND','dht.GND','g'),W('GPIO2','led.A','o','330'),W('GND','led.K','g')]};
N[6]={parts:[{id:'bz',t:'buz',name:'Buzzer'}],
 wires:[W('GPIO25','bz.P','s'),W('GND','bz.N','g')]};
N[5]={parts:[{id:'oled',t:'oled',name:'Display OLED'}],
 wires:[W('3V3','oled.VCC','p'),W('GND','oled.GND','g'),W('GPIO21','oled.SDA','d'),W('GPIO22','oled.SCL','c')]};
N[2]={parts:[{id:'b',t:'btn',name:'Botão'},{id:'led',t:'led',cor:'red',name:'LED'}],
 wires:[W('GPIO27','b.A','s'),W('GND','b.B','g'),W('GPIO26','led.A','o','330'),W('GND','led.K','g')]};
N[1]={parts:[{id:'lr',t:'led',cor:'red',name:'LED vermelho'},{id:'ly',t:'led',cor:'yellow',name:'LED amarelo'},{id:'lg',t:'led',cor:'green',name:'LED verde'}],
 wires:[W('GPIO25','lr.A','o','330'),W('GPIO26','ly.A','o','330'),W('GPIO27','lg.A','o','330'),W('GND','lr.K','g'),W('GND','ly.K','g'),W('GND','lg.K','g')]};
N[3]={parts:[{id:'pot',t:'pot',name:'Potenciômetro 10 kΩ'},{id:'led',t:'led',cor:'red',name:'LED'}],
 wires:[W('3V3','pot.P1','p'),W('GPIO34','pot.W','s'),W('GND','pot.P3','g'),W('GPIO18','led.A','o','330'),W('GND','led.K','g')]};
N[9]={parts:[{id:'sv',t:'servo',name:'Servo SG90'},{id:'pot',t:'pot',name:'Potenciômetro 10 kΩ'},{id:'cap',t:'cap',name:'Capacitor 470 µF'}],
 wires:[W('VIN','sv.VCC','p'),W('GND','sv.GND','g'),W('GPIO13','sv.SIG','s'),W('3V3','pot.P1','p'),W('GPIO34','pot.W','s'),W('GND','pot.P3','g'),W('VIN','cap.P','p'),W('GND','cap.N','g')]};
N[14]={parts:[{id:'rl',t:'rele',name:'Módulo relé'},{id:'b',t:'btn',name:'Botão'}],
 wires:[W('VIN','rl.VCC','p'),W('GND','rl.GND','g'),W('GPIO26','rl.IN','s'),W('GPIO27','b.A','s'),W('GND','b.B','g')]};

var FON=function(id,v){return {id:id,t:'mod',name:'Fonte de '+v+' V',pins:['5V','GND'],title:'Fonte '+v+' V',col:'red'}};
N[82]={parts:[{id:'bz',t:'buz',name:'Buzzer ativo'}],wires:[W('GPIO27','bz.P','s'),W('GND','bz.N','g')]};
N[83]={parts:[{id:'sv',t:'servo',name:'Servo SG90'}],wires:[W('VIN','sv.VCC','p'),W('GND','sv.GND','g'),W('GPIO18','sv.SIG','s')]};
N[25]={parts:[{id:'sv',t:'servo',name:'Servo MG995'},FON('fo',5),{id:'b',t:'btn',name:'Botão servir agora'}],
 wires:[W('GPIO13','sv.SIG','s'),W('fo.5V','sv.VCC','p'),W('fo.GND','sv.GND','g'),W('GND','fo.GND','g'),W('GPIO27','b.A','s'),W('GND','b.B','g')]};
N[54]={parts:[{id:'s1',t:'servo',name:'Servo base (MG996R)'},{id:'s2',t:'servo',name:'Servo ombro (MG996R)'},{id:'s3',t:'servo',name:'Servo cotovelo (MG996R)'},{id:'s4',t:'servo',name:'Servo garra (SG90)'},FON('fo',5),{id:'cp',t:'cap',name:'Capacitor 1000 µF'}],
 wires:[W('GPIO13','s1.SIG','s'),W('GPIO12','s2.SIG','s'),W('GPIO14','s3.SIG','s'),W('GPIO27','s4.SIG','s'),
  W('fo.5V','s1.VCC','p'),W('fo.5V','s2.VCC','p'),W('fo.5V','s3.VCC','p'),W('fo.5V','s4.VCC','p'),
  W('fo.GND','s1.GND','g'),W('fo.GND','s2.GND','g'),W('fo.GND','s3.GND','g'),W('fo.GND','s4.GND','g'),W('GND','fo.GND','g'),
  W('fo.5V','cp.P','p'),W('fo.GND','cp.N','g')]};
N[455]={parts:[{id:'vl',t:'mod',name:'VL53L0X',pins:['VIN','GND','SCL','SDA'],title:'VL53L0X',col:'purple'},{id:'ol',t:'oled',name:'Display OLED 0,96 pol'},{id:'b',t:'btn',name:'Botão'}],
 wires:[W('GPIO21','vl.SDA','d'),W('GPIO22','vl.SCL','c'),W('3V3','vl.VIN','p'),W('GND','vl.GND','g'),
  W('GPIO21','ol.SDA','d'),W('GPIO22','ol.SCL','c'),W('3V3','ol.VCC','p'),W('GND','ol.GND','g'),W('GPIO25','b.A','s'),W('GND','b.B','g')]};
N[20]={parts:[{id:'fi',t:'mod',name:'Fita WS2812B',pins:['DIN','5V','GND'],title:'Fita WS2812B',col:'black'},FON('fo',5),{id:'cp',t:'cap',name:'Capacitor 1000 µF'}],
 wires:[W('GPIO18','fi.DIN','s','330'),W('fo.5V','fi.5V','p'),W('fo.GND','fi.GND','g'),W('GND','fo.GND','g'),W('fo.5V','cp.P','p'),W('fo.GND','cp.N','g')]};

N[49]={parts:[{id:'tb',t:'mod',name:'Driver TB6612FNG',pins:['VM','VCC','GND','STBY','PWMA','AIN1','AIN2','AO1','AO2'],title:'TB6612FNG',col:'red'},
 {id:'bt',t:'mod',name:'Bateria dos motores (6 V)',pins:['+','GND'],title:'Bateria 6 V',col:'red'},
 {id:'mt',t:'mod',name:'Motor DC com caixa de redução',pins:['M1','M2'],title:'Motor DC',col:'gray'},
 {id:'pt',t:'pot',name:'Potenciômetro 10 kΩ'}],
 wires:[W('bt.+','tb.VM','p'),W('3V3','tb.VCC','p'),W('GND','tb.GND','g'),W('bt.GND','tb.GND','g'),W('3V3','tb.STBY','p'),
  W('GPIO25','tb.PWMA','s'),W('GPIO26','tb.AIN1','s'),W('GPIO27','tb.AIN2','s'),W('tb.AO1','mt.M1','o'),W('tb.AO2','mt.M2','o'),
  W('3V3','pt.P1','p'),W('GPIO34','pt.W','s'),W('GND','pt.P3','g')]};
N[28]={parts:[{id:'ul',t:'mod',name:'Driver ULN2003 (do motor 28BYJ-48)',pins:['IN1','IN2','IN3','IN4','GND','5V'],title:'ULN2003',col:'blue'},FON('fo',5)],
 wires:[W('GPIO16','ul.IN1','s'),W('GPIO17','ul.IN2','s'),W('GPIO18','ul.IN3','s'),W('GPIO19','ul.IN4','s'),W('fo.5V','ul.5V','p'),W('fo.GND','ul.GND','g'),W('GND','ul.GND','g')],
 note:'O motor 28BYJ-48 encaixa direto no conector branco do driver, sem fios soltos.'};
N[23]={parts:[{id:'b',t:'btn',name:'Botão da campainha'},{id:'bz',t:'buz',name:'Buzzer'}],
 wires:[W('GPIO27','b.A','s'),W('GND','b.B','g'),W('GPIO25','bz.P','s'),W('GND','bz.N','g')]};

N[19]={parts:[{id:'se',t:'mod',name:'Sensor de umidade de solo capacitivo',pins:['VCC','GND','AOUT'],title:'Umidade do solo',col:'green'},
 {id:'mo',t:'mod',name:'Módulo MOSFET',pins:['SIG','GND','5V','OUT+','OUT−'],title:'Módulo MOSFET',col:'blue'},
 {id:'bo',t:'mod',name:"Mini bomba d'água 3–6 V",pins:['+','−'],title:'Bomba',col:'gray'}],
 wires:[W('3V3','se.VCC','p'),W('GND','se.GND','g'),W('GPIO34','se.AOUT','s'),W('GPIO26','mo.SIG','s'),W('GND','mo.GND','g'),W('VIN','mo.5V','p'),W('mo.OUT+','bo.+','p'),W('mo.OUT−','bo.−','g')],
 note:'Ligação sugerida: a tabela do projeto não diz como a bomba liga ao módulo. Usei o padrão: 5 V entra no módulo e a bomba fica nas saídas dele.'};
N[354]={parts:[{id:'us',t:'mod',name:'Sensor JSN-SR04T (à prova d água)',pins:['5V','TRIG','ECHO','GND'],title:'JSN-SR04T',col:'black'},
 {id:'r1',t:'rp',name:'Resistor 1 kΩ',val:'1k'},{id:'r2',t:'rp',name:'Resistor 2 kΩ',val:'2k'},{id:'rl',t:'rele',name:'Módulo relé'}],
 wires:[W('VIN','us.5V','p'),W('GND','us.GND','g'),W('GPIO5','us.TRIG','s'),W('us.ECHO','r1.A','d'),W('GPIO18','r1.B','d'),W('r1.B','r2.A','d'),W('GND','r2.B','g'),
  W('VIN','rl.VCC','p'),W('GND','rl.GND','g'),W('GPIO26','rl.IN','s')],
 note:'Ligação sugerida: o divisor de 1 kΩ + 2 kΩ baixa o sinal ECHO de 5 V para 3,3 V. A bomba liga nos contatos do relé (lado da carga, não desenhado).'};
N[18]={parts:[{id:'rf',t:'mod',name:'Leitor RFID RC522',pins:['SDA','SCK','MOSI','MISO','GND','RST','3V3'],title:'RC522',col:'blue'},
 {id:'rl',t:'rele',name:'Módulo relé (solenoide)'},{id:'l',t:'led',cor:'green',name:'LED verde'},{id:'bz',t:'buz',name:'Buzzer'}],
 wires:[W('GPIO5','rf.SDA','d'),W('GPIO18','rf.SCK','c'),W('GPIO23','rf.MOSI','s'),W('GPIO19','rf.MISO','s'),W('GPIO22','rf.RST','s'),W('3V3','rf.3V3','p'),W('GND','rf.GND','g'),
  W('GPIO26','rl.IN','s'),W('VIN','rl.VCC','p'),W('GND','rl.GND','g'),W('GPIO25','l.A','o','330'),W('GND','l.K','g'),W('GPIO27','bz.P','s'),W('GND','bz.N','g')],
 note:'Ligação sugerida para a energia do relé (5 V). O lado do solenoide (fonte 12 V e diodo) não está desenhado.'};
N[21]={parts:[{id:'ld',t:'mod',name:'Radar HLK-LD2410C',pins:['VCC','GND','TX','RX','OUT'],title:'LD2410C',col:'green'},{id:'rl',t:'rele',name:'Módulo relé'}],
 wires:[W('VIN','ld.VCC','p'),W('GND','ld.GND','g'),W('GPIO16','ld.TX','d'),W('GPIO17','ld.RX','d'),W('GPIO27','ld.OUT','s'),
  W('GPIO26','rl.IN','s'),W('VIN','rl.VCC','p'),W('GND','rl.GND','g')],
 note:'Ligação sugerida: a tabela diz "relé / LED" no pino 26; desenhei o módulo de relé. O fio TX do radar vai no pino de recepção (16) e o RX no de envio (17).'};

N[99]={parts:[{id:'dr',t:'mod',name:'Ponte H L298N',pins:['IN1','IN2','IN3','IN4','12V','GND','OUT1','OUT2','OUT3','OUT4'],title:'Ponte H L298N',col:'red'},
 {id:'bt',t:'mod',name:'Bateria dos motores',pins:['+','GND'],title:'Bateria',col:'red'},
 {id:'m1',t:'mod',name:'Motor esquerdo',pins:['M1','M2'],title:'Motor E',col:'gray'},{id:'m2',t:'mod',name:'Motor direito',pins:['M1','M2'],title:'Motor D',col:'gray'}],
 wires:[W('GPIO26','dr.IN1','s'),W('GPIO27','dr.IN2','s'),W('GPIO14','dr.IN3','s'),W('GPIO12','dr.IN4','s'),W('GND','dr.GND','g'),W('bt.+','dr.12V','p'),W('bt.GND','dr.GND','g'),
  W('dr.OUT1','m1.M1','o'),W('dr.OUT2','m1.M2','o'),W('dr.OUT3','m2.M1','o'),W('dr.OUT4','m2.M2','o')],
 note:'Ligação sugerida nos motores: esquerdo nas saídas OUT1/OUT2 e direito em OUT3/OUT4 (se o carro andar ao contrário, troque os dois fios do motor).'};
N[399]={parts:[{id:'dr',t:'mod',name:'Ponte H L298N',pins:['IN1','IN2','ENA','12V','GND','OUT1','OUT2'],title:'Ponte H L298N',col:'red'},
 {id:'bt',t:'mod',name:'Fonte do motor',pins:['+','GND'],title:'Fonte',col:'red'},{id:'m1',t:'mod',name:'Motor DC',pins:['M1','M2'],title:'Motor DC',col:'gray'}],
 wires:[W('GPIO25','dr.IN1','s'),W('GPIO26','dr.IN2','s'),W('GPIO27','dr.ENA','s'),W('bt.+','dr.12V','p'),W('bt.GND','dr.GND','g'),W('GND','dr.GND','g'),W('dr.OUT1','m1.M1','o'),W('dr.OUT2','m1.M2','o')],
 note:'Ligação sugerida no motor: nas saídas OUT1 e OUT2 do módulo.'};

N[414]={parts:[{id:'sv',t:'servo',name:'Servo'},{id:'us',t:'mod',name:'Ultrassônico HC-SR04',pins:['VCC','TRIG','ECHO','GND'],title:'HC-SR04',col:'blue'},{id:'r1',t:'rp',name:'Resistor 1 kΩ',val:'1k'},{id:'r2',t:'rp',name:'Resistor 2 kΩ',val:'2k'}],wires:[W('GPIO18','sv.SIG','s'),W('VIN','sv.VCC','p'),W('GND','sv.GND','g'),W('VIN','us.VCC','p'),W('GND','us.GND','g'),W('GPIO5','us.TRIG','s'),W('us.ECHO','r1.A','d'),W('GPIO19','r1.B','d'),W('r1.B','r2.A','d'),W('GND','r2.B','g')],note:'Ligação sugerida: o divisor de 1 kΩ + 2 kΩ baixa o sinal ECHO de 5 V para 3,3 V; o sensor é alimentado pelo pino de 5 V. Servo alimentado pelo pino de 5 V (sugerido).'};
N[499]={parts:[{id:'us',t:'mod',name:'Ultrassônico HC-SR04',pins:['VCC','TRIG','ECHO','GND'],title:'HC-SR04',col:'blue'},{id:'r1',t:'rp',name:'Resistor 1 kΩ',val:'1k'},{id:'r2',t:'rp',name:'Resistor 2 kΩ',val:'2k'},{id:'bz',t:'buz',name:'Buzzer'}],wires:[W('VIN','us.VCC','p'),W('GND','us.GND','g'),W('GPIO5','us.TRIG','s'),W('us.ECHO','r1.A','d'),W('GPIO19','r1.B','d'),W('r1.B','r2.A','d'),W('GND','r2.B','g'),W('GPIO27','bz.P','s'),W('GND','bz.N','g')],note:'Ligação sugerida: o divisor de 1 kΩ + 2 kΩ baixa o sinal ECHO de 5 V para 3,3 V; o sensor é alimentado pelo pino de 5 V.'};
N[90]={parts:[{id:'sw',t:'btn',name:'Sensor magnético reed'}],wires:[W('GPIO13','sw.A','s'),W('GND','sw.B','g')]};
N[143]={parts:[{id:'sw',t:'btn',name:'Sensor magnético reed'},{id:'bz',t:'buz',name:'Buzzer ativo'}],wires:[W('GPIO13','sw.A','s'),W('GND','sw.B','g'),W('GPIO27','bz.P','s'),W('GND','bz.N','g')]};
N[504]={parts:[{id:'sw1',t:'btn',name:'Sensor reed ou Hall (anemômetro)'},{id:'pu1',t:'rp',name:'Resistor 10 kΩ (puxa para 3,3 V)',val:'10k'}],wires:[W('GPIO34','sw1.A','s'),W('GND','sw1.B','g'),W('3V3','pu1.A','p'),W('GPIO34','pu1.B','s')]};
N[364]={parts:[{id:'sw1',t:'btn',name:'Sensor magnético reed'},{id:'pu1',t:'rp',name:'Resistor 10 kΩ (puxa para 3,3 V)',val:'10k'},{id:'l',t:'led',cor:'red',name:'LED de alerta'}],wires:[W('GPIO34','sw1.A','s'),W('GND','sw1.B','g'),W('3V3','pu1.A','p'),W('GPIO34','pu1.B','s'),W('GPIO26','l.A','o','330'),W('GND','l.K','g')]};
N[491]={parts:[{id:'sw1',t:'btn',name:'Sensor reed do pluviômetro'},{id:'pu1',t:'rp',name:'Resistor 10 kΩ (puxa para 3,3 V)',val:'10k'}],wires:[W('GPIO34','sw1.A','s'),W('GND','sw1.B','g'),W('3V3','pu1.A','p'),W('GPIO34','pu1.B','s')]};
N[496]={parts:[{id:'sw1',t:'btn',name:'Boia de nível'},{id:'pu1',t:'rp',name:'Resistor 10 kΩ (puxa para 3,3 V)',val:'10k'},{id:'rl',t:'rele',name:'Módulo relé da bomba'}],wires:[W('GPIO34','sw1.A','s'),W('GND','sw1.B','g'),W('3V3','pu1.A','p'),W('GPIO34','pu1.B','s'),W('GPIO26','rl.IN','s'),W('VIN','rl.VCC','p'),W('GND','rl.GND','g')],note:'Ligação sugerida: relé alimentado por 5 V; a bomba liga nos contatos do relé (não desenhado).'};
N[160]={parts:[{id:'b1',t:'btn',name:'Boia de baixo'},{id:'b2',t:'btn',name:'Boia de cima'},{id:'rl',t:'rele',name:'Módulo relé da bomba'}],wires:[W('GPIO13','b1.A','s'),W('GND','b1.B','g'),W('GPIO14','b2.A','s'),W('GND','b2.B','g'),W('GPIO26','rl.IN','s'),W('VIN','rl.VCC','p'),W('GND','rl.GND','g')],note:'Ligação sugerida: boias ligadas ao GND (o código usa resistor interno) e relé alimentado por 5 V. A bomba de 12 V e a fonte ficam nos contatos do relé (não desenhado).'};

N[307]={parts:[{id:'mc',t:'mod',name:'Microfone MAX9814',pins:['VCC','GND','OUT'],title:'Microfone',col:'blue'},{id:'rl',t:'rele',name:'Módulo relé ou LED'}],wires:[W('GPIO34','mc.OUT','s'),W('3V3','mc.VCC','p'),W('GND','mc.GND','g'),W('GPIO26','rl.IN','s'),W('VIN','rl.VCC','p'),W('GND','rl.GND','g')],note:'Ligação sugerida: microfone no 3,3 V e relé no 5 V. Se você usar um LED no lugar do relé, ligue-o ao pino 26 com resistor de 330 Ω.'};
N[463]={parts:[{id:'mc',t:'mod',name:'Microfone MAX9814',pins:['VCC','GND','OUT'],title:'Microfone',col:'blue'},{id:'ol',t:'oled',name:'Display OLED 0,96 pol'}],wires:[W('GPIO34','mc.OUT','s'),W('3V3','mc.VCC','p'),W('GND','mc.GND','g'),W('GPIO21','ol.SDA','d'),W('GPIO22','ol.SCL','c'),W('3V3','ol.VCC','p'),W('GND','ol.GND','g')],note:'Ligação sugerida: o módulo é alimentado pelo 3,3 V.'};
N[464]={parts:[{id:'mc',t:'mod',name:'Microfone MAX9814',pins:['VCC','GND','OUT'],title:'Microfone',col:'blue'}],wires:[W('GPIO34','mc.OUT','s'),W('3V3','mc.VCC','p'),W('GND','mc.GND','g')],note:'Ligação sugerida: o módulo é alimentado pelo 3,3 V.'};
N[346]={parts:[{id:'sn',t:'mod',name:'Sensor óptico reflexivo/barreira',pins:['VCC','GND','OUT'],title:'Sensor óptico',col:'black'}],wires:[W('GPIO34','sn.OUT','s'),W('3V3','sn.VCC','p'),W('GND','sn.GND','g')],note:'Ligação sugerida: o módulo é alimentado pelo 3,3 V.'};
N[348]={parts:[{id:'sn',t:'mod',name:'Sensor de peça',pins:['VCC','GND','OUT'],title:'Sensor de peça',col:'black'},{id:'ch',t:'btn',name:'Chave rodando/parada'}],wires:[W('GPIO34','sn.OUT','s'),W('3V3','sn.VCC','p'),W('GND','sn.GND','g'),W('GPIO25','ch.A','s'),W('GND','ch.B','g')],note:'Ligação sugerida: o módulo é alimentado pelo 3,3 V.'};
N[262]={parts:[{id:'sf',t:'mod',name:'Sensor flexível de estiramento',pins:['A','B'],title:'Sensor de estiramento',col:'gray'},{id:'r1',t:'rp',name:'Resistor 10 kΩ',val:'10k'}],wires:[W('3V3','sf.A','p'),W('GPIO34','sf.B','s'),W('GPIO34','r1.A','s'),W('GND','r1.B','g')]};

N[322]={parts:[{id:'rf',t:'mod',name:'Leitor RFID RC522',pins:['SDA','SCK','MOSI','MISO','GND','RST','3V3'],title:'RC522',col:'blue'},{id:'ol',t:'oled',name:'Display OLED 0,96 pol'},{id:'b',t:'btn',name:'Botão recarga'}],wires:[W('GPIO5','rf.SDA','d'),W('GPIO18','rf.SCK','c'),W('GPIO23','rf.MOSI','s'),W('GPIO19','rf.MISO','s'),W('GPIO22','rf.RST','s'),W('3V3','rf.3V3','p'),W('GND','rf.GND','g'),W('GPIO21','ol.SDA','d'),W('GPIO22','ol.SCL','c'),W('3V3','ol.VCC','p'),W('GND','ol.GND','g'),W('GPIO25','b.A','s'),W('GND','b.B','g')],note:'Ligação sugerida: o display usa o par padrão de dados 21 (dados) e 22 (ritmo), no 3,3 V.'};
N[327]={parts:[{id:'rf',t:'mod',name:'Leitor RFID RC522',pins:['SDA','SCK','MOSI','MISO','GND','RST','3V3'],title:'RC522',col:'blue'},{id:'ol',t:'oled',name:'Display OLED 0,96 pol'},{id:'rl',t:'rele',name:'Módulo relé'}],wires:[W('GPIO5','rf.SDA','d'),W('GPIO18','rf.SCK','c'),W('GPIO23','rf.MOSI','s'),W('GPIO19','rf.MISO','s'),W('GPIO22','rf.RST','s'),W('3V3','rf.3V3','p'),W('GND','rf.GND','g'),W('GPIO21','ol.SDA','d'),W('GPIO22','ol.SCL','c'),W('3V3','ol.VCC','p'),W('GND','ol.GND','g'),W('GPIO26','rl.IN','s'),W('VIN','rl.VCC','p'),W('GND','rl.GND','g')],note:'Ligação sugerida: display nos pinos padrão 21 e 22, relé no 5 V.'};
N[321]={parts:[{id:'rf',t:'mod',name:'Leitor RFID RC522',pins:['SDA','SCK','MOSI','MISO','GND','RST','3V3'],title:'RC522',col:'blue'},{id:'sd',t:'mod',name:'Módulo SD',pins:['3V3','CS','MOSI','SCK','MISO','GND'],title:'microSD',col:'blue'}],wires:[W('GPIO5','rf.SDA','d'),W('GPIO18','rf.SCK','c'),W('GPIO23','rf.MOSI','s'),W('GPIO19','rf.MISO','s'),W('GPIO22','rf.RST','s'),W('3V3','rf.3V3','p'),W('GND','rf.GND','g'),W('GPIO14','sd.SCK','c'),W('GPIO12','sd.MISO','s'),W('GPIO13','sd.MOSI','s'),W('GPIO15','sd.CS','s'),W('3V3','sd.3V3','p'),W('GND','sd.GND','g')],note:'O módulo SD usa um segundo barramento, separado do leitor de cartão RFID. Confira a alimentação do seu módulo SD: alguns modelos pedem 5 V.'};
window.NET=window.NET||{};for(var k in N)window.NET[k]=N[k];
})();
