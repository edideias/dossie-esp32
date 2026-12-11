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
window.NET=window.NET||{};for(var k in N)window.NET[k]=N[k];
})();
