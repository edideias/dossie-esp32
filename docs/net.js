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
window.NET=window.NET||{};for(var k in N)window.NET[k]=N[k];
})();
