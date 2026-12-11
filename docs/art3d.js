/* Peças em 3D (three.js) -> imagens. Mesma linguagem visual da placa 3D da tela inicial. */
(function(){
if(!window.THREE&&!window.__t3){window.__t3=1;var _s=document.createElement('script');_s.src='lib/three.min.js';document.head.appendChild(_s)}
var T=null,R=null,CACHE={},BUSY=false;
function ok(){return !!(window.THREE)}
function CT(w,h,fn){var c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
function lin(c){return new T.Color(c).convertSRGBToLinear()}
function M(c,r,m,o){o=o||{};var x=Object.assign({color:lin(c),roughness:r==null?.5:r,metalness:m||0},o);if(o.emissive!=null)x.emissive=lin(o.emissive);return new T.MeshStandardMaterial(x)}
function add(g,geo,mat,x,y,z,rx,ry,rz){var m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);if(rx)m.rotation.x=rx;if(ry)m.rotation.y=ry;if(rz)m.rotation.z=rz;m.castShadow=m.receiveShadow=true;g.add(m);return m}
function box(g,w,h,d,mat,x,y,z,ry){return add(g,new T.BoxGeometry(w,h,d),mat,x,y,z,0,ry||0)}
function cyl(g,rt,rb,h,mat,x,y,z,rx,rz,seg){return add(g,new T.CylinderGeometry(rt,rb,h,seg||28),mat,x,y,z,rx||0,0,rz||0)}
function rbox(w,h,d,r){var s=new T.Shape(),x=-w/2,y=-d/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+d-r);s.quadraticCurveTo(x+w,y+d,x+w-r,y+d);s.lineTo(x+r,y+d);s.quadraticCurveTo(x,y+d,x,y+d-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);var geo=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:h*.06,bevelSize:r*.25,bevelSegments:2,curveSegments:6});geo.rotateX(-Math.PI/2);geo.translate(0,0,0);return geo}
var GOLD,SILV,BLK,PLASTIC;
function mats(){if(GOLD)return;GOLD=M(0xd9b44a,.28,1);SILV=M(0xd4d7dc,.25,.95);BLK=M(0x17181b,.55,.1);PLASTIC=M(0x202226,.6,.05)}
function pins(g,n,x0,z,pitch,h,dir){for(var i=0;i<n;i++){box(g,.64,h||6,.64,GOLD,x0+i*pitch,dir>0?(h||6)/2:-(h||6)/2,z)}}
function hdr(g,n,x0,z,y){box(g,n*2.54,2.5,2.54,BLK,x0+(n-1)*1.27,y==null?1.25:y,z);pins(g,n,x0,z,2.54,10,1)}
function leg(g,x,z,len,r){cyl(g,r||.24,r||.24,len,SILV,x,-len/2,z,0,0,8)}
/* ---------- modelos ---------- */
var MODEL={};
MODEL.led=function(c){var g=new T.Group(),mt=M(c,.1,0,{transparent:true,opacity:.9,emissive:c,emissiveIntensity:.42});
  cyl(g,3.05,3.05,1,mt,0,.5,0);cyl(g,2.5,2.5,5.5,mt,0,3.75,0);
  var d=add(g,new T.SphereGeometry(2.5,28,14,0,Math.PI*2,0,Math.PI/2),mt,0,6.5,0);
  box(g,.5,3.6,.9,SILV,-1.27,3.2,0);box(g,2.2,.5,.9,SILV,.4,5.4,0);box(g,.5,2.6,.9,SILV,1.27,2.7,0);
  leg(g,-1.27,0,17,.28);leg(g,1.27,0,14.5,.28);
  add(g,new T.SphereGeometry(.9,12,8),M(0xffffff,.2,0,{transparent:true,opacity:.35}),-1,7.4,1.2);return g};
MODEL.btn=function(c){var g=new T.Group();
  box(g,12,3.4,12,M(0x1c1d20,.5),0,1.7,0);box(g,11.4,.5,11.4,SILV,0,3.5,0);
  [[-4,-4],[4,-4],[-4,4],[4,4]].forEach(function(p){cyl(g,1.1,1.1,.5,SILV,p[0]*1.1,3.7,p[1]*1.1,0,0,10)});
  var cap=M(c,.35,.05);cyl(g,3.6,3.6,4.2,cap,0,5.8,0,0,0,32);cyl(g,3.3,3.6,.6,M(c,.25),0,8.2,0);
  [[-6,-3.75],[-6,3.75],[6,-3.75],[6,3.75]].forEach(function(p){box(g,1.6,.5,1,SILV,p[0],1.2,p[1]);leg(g,p[0]*1.05,p[1],6,.3)});return g};
MODEL.buz=function(){var g=new T.Group(),top=CT(256,256,function(x,w){x.fillStyle='#141416';x.fillRect(0,0,w,w);x.fillStyle='#0a0a0b';x.beginPath();x.arc(128,128,22,0,7);x.fill();x.strokeStyle='#2a2b30';x.lineWidth=6;x.beginPath();x.arc(128,128,90,0,7);x.stroke();x.fillStyle='#e8e8e8';x.font='bold 40px Arial';x.fillText('+',60,70)});
  var side=M(0x16171a,.5),tm=new T.MeshStandardMaterial({map:top,roughness:.45});
  var c=new T.Mesh(new T.CylinderGeometry(6,6,9,40),[side,tm,side]);c.castShadow=c.receiveShadow=true;c.position.y=4.5;g.add(c);
  box(g,1,.4,1,M(0xfafafa,.4),-4.8,9.1,0);leg(g,-3.8,0,12,.3);leg(g,3.8,0,10,.3);return g};
MODEL.resist=function(){var g=new T.Group(),tex=CT(256,64,function(x,w,h){x.fillStyle='#e0c58e';x.fillRect(0,0,w,h);var b=[['#7a3b12',70],['#111',100],['#e3601a',130],['#c9a227',190]];b.forEach(function(q){x.fillStyle=q[0];x.fillRect(q[1],0,16,h)})}),m=new T.MeshStandardMaterial({map:tex,roughness:.7});
  var body=new T.Mesh(new T.CylinderGeometry(1.7,1.7,9,24),m);body.rotation.z=Math.PI/2;body.position.y=1.7;body.castShadow=true;g.add(body);
  [[-4.5,-1],[4.5,1]].forEach(function(p){var e=add(g,new T.SphereGeometry(1.9,16,10),M(0xe0c58e,.7),p[0],1.7,0)});
  cyl(g,.24,.24,9,SILV,-9,1.7,0,0,Math.PI/2,8);cyl(g,.24,.24,9,SILV,9,1.7,0,0,Math.PI/2,8);leg(g,-13,0,1.7,.24);leg(g,13,0,1.7,.24);return g};
MODEL.oled=function(){var g=new T.Group(),scr=CT(256,128,function(x,w,h){x.fillStyle='#02060a';x.fillRect(0,0,w,h);x.strokeStyle='#38BDF8';x.lineWidth=5;x.lineJoin='round';x.beginPath();x.moveTo(12,100);x.lineTo(50,52);x.lineTo(80,84);x.lineTo(120,26);x.lineTo(160,92);x.lineTo(200,44);x.lineTo(244,70);x.stroke();x.fillStyle='#7dd3fc';x.font='bold 22px Arial';x.fillText('ESP32',12,28)});
  box(g,27,1.2,27,M(0x16327f,.45,.1),0,.6,0);var sm=new T.MeshStandardMaterial({map:scr,emissiveMap:scr,emissive:0xffffff,emissiveIntensity:.9,roughness:.2});
  var glass=new T.Mesh(new T.BoxGeometry(25.5,1.4,15),[M(0x050505,.2),M(0x050505,.2),sm,M(0x050505),M(0x050505),M(0x050505)]);glass.position.set(0,1.9,-3.2);glass.castShadow=true;g.add(glass);
  box(g,25.5,.2,2,M(0x111,.6),0,2.5,5.4);for(var i=0;i<4;i++){box(g,.64,6,.64,GOLD,-3.8+i*2.54,-1.5,12);box(g,.9,2.4,.9,BLK,-3.8+i*2.54,1.2,12)}
  [[-12,-12],[12,-12],[-12,12],[12,12]].forEach(function(p){cyl(g,1.1,1.1,1.3,M(0xd8d8d8,.3,1),p[0],.65,p[1],0,0,12)});g.position.y=2;return g};
var TMTXT='12:34';
MODEL.tm=function(){var g=new T.Group(),tex=CT(512,256,function(x,w,h){x.fillStyle='#07090c';x.fillRect(0,0,w,h);x.fillStyle='#ff2a2a';var bg=TMTXT.trim().length<=2;x.font='bold '+(bg?250:150)+'px "Courier New",monospace';x.shadowColor='#ff3030';x.shadowBlur=26;if(bg){x.textAlign='center';x.fillText(TMTXT.trim(),256,205)}else x.fillText(TMTXT,22,180)});
  box(g,42,1.4,24,M(0x16171a,.5),0,.7,0);var sm=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.9,roughness:.3});
  var d=new T.Mesh(new T.BoxGeometry(30,3,14),[M(0x0a0a0a),M(0x0a0a0a),sm,M(0x0a0a0a),M(0x0a0a0a),M(0x0a0a0a)]);d.position.set(0,2.8,-1);d.castShadow=true;g.add(d);
  for(var i=0;i<4;i++)box(g,.64,6,.64,GOLD,-3.8+i*2.54,-1,10.5);box(g,10.5,2.4,2.5,BLK,0,1.3,10.5);g.position.y=1.6;return g};
MODEL.proto=function(){var g=new T.Group(),W=96,D=60,tex=CT(960,600,function(x,w,h){x.fillStyle='#f1f3f5';x.fillRect(0,0,w,h);var sx=w/W;
  function holes(x0,x1,y0,y1){x.fillStyle='#4a4f57';for(var X=x0;X<x1;X+=2.54)for(var Y=y0;Y<y1;Y+=2.54){x.fillRect(X*sx-3,Y*sx-3,7,7)}}
  x.fillStyle='#e3e6ea';x.fillRect(0,h*.43,w,h*.14);x.fillStyle='#ff4d4d';x.fillRect(12,18,w-24,5);x.fillStyle='#3b82f6';x.fillRect(12,h-25,w-24,5);x.fillRect(12,h-52,0,0);
  holes(6,W-6,4,13);holes(6,W-6,D-13,D-4);holes(6,W-6,17,D*.43-1);holes(6,W-6,D*.57+3,D-17)});
  var tm=new T.MeshStandardMaterial({map:tex,roughness:.55}),sd=M(0xe9ecef,.6);var b=new T.Mesh(new T.BoxGeometry(W,8,D),[sd,sd,tm,sd,sd,sd]);b.position.y=-4;b.castShadow=b.receiveShadow=true;g.add(b);return g};
MODEL.rele=function(){var g=new T.Group();box(g,34,1.5,26,M(0x0e7a45,.5),0,.75,0);
  var rb=M(0x1b66d8,.35);box(g,19,15,15.5,rb,-3,9,-1.5);box(g,19.2,.4,15.7,M(0x1450ad,.4),-3,16.6,-1.5);
  [0,1,2].forEach(function(i){box(g,6,9,8,M(0x2563eb,.4),-10+i*8.5,5.5,10);box(g,3.5,.6,3.5,SILV,-10+i*8.5,10.1,10)});
  box(g,5,2,3,BLK,11,2.2,-4);add(g,new T.SphereGeometry(1.2,10,8),M(0xff2020,.3,0,{emissive:0xff1010,emissiveIntensity:.8}),12,1.6,6);for(var i=0;i<3;i++)box(g,.64,8,.64,GOLD,10+i*2.54,-1,-11.5);g.position.y=1.5;return g};
MODEL.servo=function(){var g=new T.Group(),bl=M(0x1f5fd0,.4);box(g,23,22,12,bl,0,11,0);box(g,32.5,2.4,12,bl,0,16.5,0);box(g,32.5,.6,12.2,M(0x174a9f),0,17.8,0);
  cyl(g,2.6,2.6,3,M(0xdddddd,.35,.5),6,23,0);box(g,20,1.6,4,M(0xf4f4f4,.35),-2,25,0);cyl(g,3,3,1.6,M(0xf4f4f4,.35),6,24.2,0);
  [[0x6b3a1c,-1.4],[0xd62828,0],[0xf59e0b,1.4]].forEach(function(w){var cu=new T.CatmullRomCurve3([new T.Vector3(-11.5,8,w[1]),new T.Vector3(-19,6,w[1]*1.4),new T.Vector3(-27,1.5,w[1]*2)]);add(g,new T.TubeGeometry(cu,12,.65,8),M(w[0],.5),0,0,0)});g.position.y=0;return g};
MODEL.pot=function(){var g=new T.Group();cyl(g,5.2,5.2,6.5,M(0xc0c4ca,.3,.9),0,3.25,0,0,0,32);cyl(g,3.4,3.4,2,SILV,0,7.5,0);cyl(g,5,5,8,M(0x16171a,.45),0,11,0,0,0,40);var dot=box(g,.9,.5,4,M(0xffffff,.4),0,15.1,-2);cyl(g,5,5,.5,M(0x2a2b30,.4),0,15,0,0,0,40);dot.position.y=15.3;[-2.5,0,2.5].forEach(function(x){leg(g,x,6,5,.3)});box(g,12,2,5,M(0x1b4fb8,.5),0,1,6);return g};
MODEL.us=function(){var g=new T.Group();box(g,45,1.5,20,M(0x1450c8,.45),0,.75,0);[-10.5,10.5].forEach(function(x){cyl(g,8.2,8.2,12,SILV,x,7.5,0,Math.PI/2,0);var f=cyl(g,6.6,6.6,.6,M(0x111,.5),x,7.5,6.1,Math.PI/2,0);cyl(g,3,3,.6,M(0x666,.4,.8),x,7.5,6.3,Math.PI/2,0);});
  box(g,6,3.6,3,SILV,0,3,6);for(var i=0;i<4;i++)box(g,.64,8,.64,GOLD,-3.8+i*2.54,-1,-9);box(g,10.2,2.4,2.5,BLK,0,1.5,-9);g.rotation.x=0;
  g.children.forEach(function(m){if(m.geometry&&m.geometry.type==='CylinderGeometry'&&m.position.y===7.5){m.rotation.x=Math.PI/2;m.position.z=3;m.position.y=7.8}});return g};
MODEL.rfid=function(){var g=new T.Group(),tex=CT(512,768,function(x,w,h){x.fillStyle='#1b57c9';x.fillRect(0,0,w,h);x.strokeStyle='#d8dce2';x.lineWidth=18;x.lineJoin='round';x.strokeRect(70,60,372,430);x.lineWidth=10;x.strokeRect(120,110,272,330);x.fillStyle='#16171a';x.fillRect(190,540,130,110);x.fillStyle='#d9b44a';for(var i=0;i<8;i++)x.fillRect(40+i*58,710,26,32);x.fillStyle='#fff';x.font='bold 34px Arial';x.fillText('RC522',185,520)});
  var tm=new T.MeshStandardMaterial({map:tex,roughness:.5}),sd=M(0x143f96,.5);var b=new T.Mesh(new T.BoxGeometry(40,1.6,60),[sd,sd,tm,sd,sd,sd]);b.position.y=.8;b.castShadow=true;g.add(b);hdr(g,8,-8.9,28.5,2.3);g.scale.setScalar(.8);return g};
MODEL.temp=function(){var g=new T.Group(),tex=CT(128,128,function(x,w,h){x.fillStyle='#f4f6f8';x.fillRect(0,0,w,h);x.fillStyle='#8d97a3';for(var i=0;i<6;i++)for(var j=0;j<6;j++)x.fillRect(12+i*18,12+j*18,10,10)});
  var tm=new T.MeshStandardMaterial({map:tex,roughness:.5}),wh=M(0xeef0f3,.5);var b=new T.Mesh(new T.BoxGeometry(15.1,20.2,7.7),[wh,wh,wh,wh,tm,wh]);b.position.y=10.1;b.castShadow=true;g.add(b);for(var i=0;i<4;i++)leg(g,-3.8+i*2.54,0,10,.3);g.position.y=0;return g};
MODEL.ldr=function(){var g=new T.Group(),tex=CT(256,256,function(x,w){x.fillStyle='#b9894f';x.fillRect(0,0,w,w);x.strokeStyle='#4c3216';x.lineWidth=14;x.lineJoin='round';x.beginPath();for(var i=0;i<7;i++){var y=40+i*30;x.moveTo(50,y);x.lineTo(206,y);x.lineTo(206,y+14)}x.stroke()});
  var s=M(0xb9894f,.5),tm=new T.MeshStandardMaterial({map:tex,roughness:.4});var c=new T.Mesh(new T.CylinderGeometry(2.8,2.8,1.8,36),[s,tm,s]);c.position.y=1.5;c.castShadow=true;g.add(c);leg(g,-1.3,0,12,.25);leg(g,1.3,0,12,.25);return g};
MODEL.mic=function(){var g=new T.Group();box(g,16,1.4,25,M(0x14409a,.5),0,.7,0);cyl(g,4.8,4.8,5,SILV,0,3.9,-5,0,0,32);cyl(g,3.6,3.6,.4,M(0x111,.6),0,6.5,-5);box(g,5,3.4,5,BLK,0,2.1,6);for(var i=0;i<3;i++)box(g,.64,8,.64,GOLD,-2.54+i*2.54,-1,11);g.position.y=1;return g};
MODEL.ws=function(){var g=new T.Group(),tex=CT(1024,128,function(x,w,h){x.fillStyle='#17181b';x.fillRect(0,0,w,h);var cs=['#ff3b3b','#ffd23b','#34d66a','#3b82ff','#c13bff','#3bf0ff'];for(var i=0;i<6;i++){var X=90+i*168;x.fillStyle='#f4f4f4';x.fillRect(X-30,34,60,60);x.fillStyle=cs[i];x.shadowColor=cs[i];x.shadowBlur=30;x.fillRect(X-16,48,32,32);x.shadowBlur=0}});
  var tm=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.6,roughness:.4}),sd=M(0x17181b,.5);var b=new T.Mesh(new T.BoxGeometry(64,1.4,9),[sd,sd,tm,sd,sd,sd]);b.position.y=.7;b.castShadow=true;g.add(b);
  [0,1,2].forEach(function(i){var cu=new T.CatmullRomCurve3([new T.Vector3(-32,.7,-1.5+i*1.5),new T.Vector3(-40,1,-1.5+i*2),new T.Vector3(-48,4,-2+i*2.5)]);add(g,new T.TubeGeometry(cu,8,.55,6),M([0xd62828,0xf4f4f4,0x2a9d4a][i],.5),0,0,0)});return g};
MODEL.mpu=function(){var g=new T.Group();box(g,16,1.4,21,M(0x5b2a9a,.45),0,.7,0);box(g,4.2,.9,4.2,M(0x111,.4),0,1.8,-3);box(g,2,.8,2,SILV,3,1.7,3);hdr(g,8,-8.9,9,1.6);g.scale.setScalar(1.1);return g};
MODEL.motor=function(){var g=new T.Group(),can=M(0xb9bdc4,.3,.9);cyl(g,12,12,22,can,0,12,0,0,Math.PI/2,40);cyl(g,12.2,12.2,3,M(0x16171a,.5),-12.5,12,0,0,Math.PI/2,40);cyl(g,1.2,1.2,10,SILV,17,12,0,0,Math.PI/2,12);cyl(g,5,5,.6,SILV,-14.2,12,0,0,Math.PI/2);box(g,1,4,1.2,GOLD,-15.5,18.5,-3);box(g,1,4,1.2,GOLD,-15.5,18.5,3);return g};
MODEL.gps=function(){var g=new T.Group(),tex=CT(256,256,function(x,w){x.fillStyle='#e8d9a5';x.fillRect(0,0,w,w);x.strokeStyle='#bba765';x.lineWidth=6;x.strokeRect(10,10,236,236);x.fillStyle='#8a7a40';x.font='bold 30px Arial';x.fillText('GPS',92,140)});
  box(g,36,1.4,26,M(0x15409c,.5),0,.7,0);var tm=new T.MeshStandardMaterial({map:tex,roughness:.5}),sd=M(0xdccb8a,.5);var a=new T.Mesh(new T.BoxGeometry(17,4,17),[sd,sd,tm,sd,sd,sd]);a.position.set(-6,3.4,0);a.castShadow=true;g.add(a);box(g,9,1.5,9,BLK,12,2,0);for(var i=0;i<4;i++)box(g,.64,8,.64,GOLD,12.5,-1,-3.8+i*2.54);return g};
MODEL.bat=function(){var g=new T.Group(),tex=CT(512,128,function(x,w,h){x.fillStyle='#1b8a4a';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 52px Arial';x.fillText('18650  3.7V',90,78)});var s=M(0x1b8a4a,.35),tm=new T.MeshStandardMaterial({map:tex,roughness:.35});
  var c=new T.Mesh(new T.CylinderGeometry(9,9,65,40),[tm,M(0xcfd2d6,.25,1),M(0xcfd2d6,.25,1)]);c.rotation.z=Math.PI/2;c.position.y=9;c.castShadow=true;g.add(c);cyl(g,3.2,3.2,2,SILV,34,9,0,0,Math.PI/2,16);return g};

MODEL.bat9=function(){var g=new T.Group();box(g,26,17,48.5,M(0x15171b,.45),0,8.5,0);box(g,26.2,17.2,9,M(0x2a6fd0,.4),0,8.5,19.8);cyl(g,4,4,3,SILV,-6,18.5,-24,0,0,0,16);cyl(g,3,3,3,SILV,6,18.5,-24,0,0,0,16);return g};
MODEL.batAA=function(){var g=new T.Group(),c=new T.Mesh(new T.CylinderGeometry(7.2,7.2,50.5,32),[M(0xc9a227,.3,.4),M(0xcfd2d6,.25,1),M(0xcfd2d6,.25,1)]);c.rotation.z=Math.PI/2;c.position.y=7.2;c.castShadow=true;g.add(c);cyl(g,2.6,2.6,1.6,SILV,25.8,7.2,0,0,Math.PI/2,16);return g};
MODEL.ina=function(){var g=new T.Group();box(g,26,1.6,24,M(0x1f5fbf,.45),0,.8,0);box(g,6,2,6,M(0x16181c,.5),0,2.6,0);for(var i=0;i<3;i++){box(g,8,9,8,M(0x2a7de1,.4),-8+i*8,6,-8);cyl(g,2.4,2.4,.4,SILV,-8+i*8,10.7,-8,0,0,0,12)}for(var j=0;j<6;j++)box(g,1.2,2.2,1.2,M(0xd9b44a,.3,1),-6.4+j*2.54,1.8,11);return g};

function pcbm(g,w,d,col,chip){box(g,w,1.6,d,M(col,.45),0,.8,0);if(chip)box(g,Math.min(7,w*.3),1.8,Math.min(7,d*.3),M(0x16181c,.5),0,2.5,0);return g}
function pins(g,n,x0,z,step){for(var i=0;i<n;i++)box(g,1.1,2.2,1.1,M(0xd9b44a,.3,1),x0+i*(step||2.54),1.8,z)}
MODEL.reed=function(){var g=new T.Group();cyl(g,1.3,1.3,14,M(0xbfe3e8,.1,0,{transparent:true,opacity:.6}),0,2,0,0,Math.PI/2,16);cyl(g,.3,.3,10,M(0xb8860b,.3,1),0,2,0,0,Math.PI/2,6);cyl(g,.35,.35,24,SILV,0,2,0,0,Math.PI/2,6);return g};
MODEL.pir=function(){var g=new T.Group();pcbm(g,32,24,0x2f7d3a,0);var d=new T.Mesh(new T.SphereGeometry(11.5,28,18,0,Math.PI*2,0,Math.PI/2),M(0xf4f4ee,.35));d.position.set(0,1.6,0);d.castShadow=true;g.add(d);cyl(g,5.5,5.5,.2,M(0xe2e2dc,.4),0,12.9,0,0,0,24);box(g,5,6,4,M(0x1f2125,.5),-12,4.5,-9);pins(g,3,-3,11);return g};
MODEL.soil=function(){var g=new T.Group();pcbm(g,23,98,0x1e1e22,0);box(g,23,.2,60,M(0x25282d,.4),0,1.7,18);box(g,7,2,10,M(0x222,.5),0,2.6,-38);box(g,10,3,14,M(0xf4f4ee,.5),0,2.5,-42);pins(g,3,-2.5,-47);return g};
MODEL.rain=function(){var g=new T.Group();pcbm(g,50,40,0x16181c,0);for(var i=0;i<9;i++)box(g,44,.25,1.6,M(0xc8c8cc,.3,1),0,1.75,-15+i*3.8);box(g,18,2,12,M(0x2d7ae0,.5),-14,2.6,15);return g};
MODEL.magnet=function(){var g=new T.Group();box(g,10,5,5,M(0x9aa0a8,.3,1),0,2.5,0);box(g,5,5.2,5.2,M(0xc0392b,.4),-2.5,2.5,0);return g};
MODEL.l298=function(){var g=new T.Group();pcbm(g,43,43,0xb3262d,0);box(g,16,22,26,M(0x1a1a1d,.5),-6,12,-4);for(var i=0;i<12;i++)box(g,14,.8,1.2,SILV,-6,23.4+(i%2)*0,-14+i*2.2+0);box(g,6,9,11,M(0x2d7ae0,.5),17,5.5,14);box(g,6,9,11,M(0x2d7ae0,.5),17,5.5,-14);pins(g,6,-6,19.5);return g};
MODEL.hbr=function(){var g=new T.Group();pcbm(g,29,23,0x1d4ed8,1);pins(g,6,-6,10);box(g,6,6,6,M(0x2d7ae0,.5),11,4.5,-5);return g};
MODEL.brk=function(){var g=new T.Group();pcbm(g,15,12,0x6d28d9,1);pins(g,6,-6,5,2.0);return g};
MODEL.ntc=function(){var g=new T.Group();var s=new T.Mesh(new T.SphereGeometry(2.6,16,12),M(0x1a1a1a,.4));s.position.y=2.6;g.add(s);cyl(g,.3,.3,28,SILV,0,.4,0,0,Math.PI/2,6);return g};
MODEL.cell=function(){var g=new T.Group();box(g,80,13,13,M(0xc8ccd2,.3,1),0,6.5,0);cyl(g,3.6,3.6,13.2,M(0x333,.5),0,6.5,-7,Math.PI/2,0,16);cyl(g,3.6,3.6,13.2,M(0x333,.5),0,6.5,7,Math.PI/2,0,16);box(g,3,2,12,M(0xc9a227,.5),32,13.5,0);return g};
MODEL.hx=function(){var g=new T.Group();pcbm(g,34,21,0x2f7d3a,1);pins(g,4,-4,9);box(g,6,5,5,M(0x2d7ae0,.5),-12,4,-6);return g};
MODEL.rtc=function(){var g=new T.Group();pcbm(g,38,22,0x2563eb,1);cyl(g,10,10,3,SILV,8,3.4,0,0,0,24);pins(g,6,-17,9);return g};
MODEL.laser=function(){var g=new T.Group();cyl(g,3.2,3.2,14,M(0x222,.4,.6),0,3.2,0,0,Math.PI/2,18);cyl(g,2,2,2,M(0xdd2222,.2,0,{emissive:0xff2222,emissiveIntensity:.8}),-8,3.2,0,0,Math.PI/2,12);cyl(g,.3,.3,16,SILV,5,1,0,0,Math.PI/2,6);return g};
MODEL.remote=function(){var g=new T.Group();box(g,45,8,120,M(0x1a1a1d,.5),0,4,0);for(var i=0;i<10;i++)box(g,8,1,8,M(i%3?0x9aa0a8:0xdd3333,.5),-10+(i%3)*10,8.4,-34+Math.floor(i/3)*16);return g};
MODEL.chassi=function(){var g=new T.Group();box(g,100,3,150,M(0xe8c15a,.5),0,14,0);for(var s=-1;s<=1;s+=2){cyl(g,33,33,20,M(0x16181c,.8),s*60,33,-20,0,Math.PI/2,32);box(g,22,22,65,M(0xf0c419,.4),s*44,22,-20)}cyl(g,10,10,8,SILV,0,10,58,0,0,20);return g};
MODEL.psu=function(){var g=new T.Group();box(g,34,26,22,M(0x1c1d21,.5),0,13,0);box(g,24,.5,14,M(0x2c2e33,.4),0,26.2,0);cyl(g,3.5,3.5,1,M(0xd9b44a,.3,1),17.5,13,0,0,Math.PI/2);box(g,.9,6,2.4,SILV,-14,13,-11.5);box(g,.9,6,2.4,SILV,-14,13,11.5);var cu=new T.CatmullRomCurve3([new T.Vector3(17,5,0),new T.Vector3(28,2,5),new T.Vector3(40,1,2)]);add(g,new T.TubeGeometry(cu,14,1.3,8),M(0x111,.6),0,0,0);return g};
MODEL.usb=function(){var g=new T.Group();box(g,14,7,9,SILV,0,3.5,0);box(g,12,.4,6,M(0x111,.6),0,6.8,0);box(g,8,3,6,M(0x24262b,.5),9,3.5,0);var cu=new T.CatmullRomCurve3([new T.Vector3(12,3.5,0),new T.Vector3(24,1.5,10),new T.Vector3(34,1.5,-6),new T.Vector3(48,1.5,6)]);add(g,new T.TubeGeometry(cu,30,1.5,10),M(0x1b1c20,.55),0,0,0);box(g,9,4.5,6.5,M(0x24262b,.5),53,2.3,6);return g};
MODEL.wire=function(){var g=new T.Group();[[0xef4444,-6,0],[0x3b82f6,0,6],[0xfacc15,6,12]].forEach(function(w,i){var cu=new T.CatmullRomCurve3([new T.Vector3(-26,2,w[1]),new T.Vector3(-8,16,w[1]+2),new T.Vector3(10,14,w[1]-2),new T.Vector3(26,2,w[1]+w[2]*.1)]);add(g,new T.TubeGeometry(cu,30,1.4,10),M(w[0],.35),0,0,0);box(g,3,6,3,M(0x15161a,.5),-26,3,w[1]);box(g,3,6,3,M(0x15161a,.5),26,3,w[1]+w[2]*.1);box(g,.7,5,.7,GOLD,-26,-1,w[1]);box(g,.7,5,.7,GOLD,26,-1,w[1]+w[2]*.1)});g.position.z=-6;return g};
MODEL.cap=function(){var g=new T.Group(),tex=CT(256,256,function(x,w){x.fillStyle='#1d4ed8';x.fillRect(0,0,w,w);x.fillStyle='#c8d6ff';x.fillRect(30,0,40,w);x.fillStyle='#fff';x.font='bold 36px Arial';x.fillText('470',100,140)});var s=M(0x1d4ed8,.35),tm=new T.MeshStandardMaterial({map:tex,roughness:.35});
  var c=new T.Mesh(new T.CylinderGeometry(4.2,4.2,11,36),[tm,M(0xb8bcc4,.3,.8),s]);c.position.y=5.5;c.castShadow=true;g.add(c);leg(g,-1.3,0,8,.3);leg(g,1.3,0,8,.3);return g};
MODEL.sens=function(){var g=new T.Group();box(g,32,1.4,14,M(0x1450c8,.45),0,.7,0);cyl(g,3,3,5.4,M(0xe9eef5,.12,0,{transparent:true,opacity:.9}),-8,4,2.5,0,0,20);cyl(g,3,3,5.4,M(0x1a1a1d,.2),-2,4,2.5,0,0,20);add(g,new T.SphereGeometry(3,16,8,0,7,0,Math.PI/2),M(0xe9eef5,.12,0,{transparent:true,opacity:.9}),-8,6.7,2.5);add(g,new T.SphereGeometry(3,16,8,0,7,0,Math.PI/2),M(0x1a1a1d,.2),-2,6.7,2.5);
  box(g,5,1.6,4,BLK,9,2,-1);cyl(g,2.6,2.6,4,M(0x3a7cff,.4),12,2.4,4,0,0,16);for(var i=0;i<3;i++)box(g,.64,8,.64,GOLD,-2.54+i*2.54,-1,-6);g.position.y=1;return g};
MODEL.chip=function(){var g=new T.Group();box(g,26,1.4,18,M(0x14409a,.5),0,.7,0);box(g,9,1.6,9,BLK,0,2.2,0);for(var i=0;i<4;i++)box(g,.8,.5,1.4,SILV,-3+i*2,1.7,-5.3),box(g,.8,.5,1.4,SILV,-3+i*2,1.7,5.3);for(var j=0;j<4;j++)box(g,.64,8,.64,GOLD,-3.8+j*2.54,-1,-7.6);g.position.y=1;return g};

MODEL.misc=function(){var g=new T.Group();box(g,26,1.4,18,M(0x1c7a4a,.45),0,.7,0);box(g,9,2.4,9,BLK,-3,2.6,0);box(g,5,1.6,3,M(0x2563eb,.4),7,2.2,-4);box(g,4,1.2,4,M(0xeab308,.4),7,2,4);for(var i=0;i<5;i++)box(g,.64,6,.64,GOLD,-10+i*2.54,-1.2,8.2);return g};
MODEL.plate=function(){var g=new T.Group();box(g,24,1,17,M(0x2f6b4f,.5),0,.5,0);box(g,18,.7,11,M(0xd9985a,.3,.9),0,1.3,0);box(g,5,.5,5,M(0xf1c27d,.25,.9),0,1.9,0);return g};
MODEL.card=function(){var g=new T.Group(),tex=CT(512,320,function(x,w,h){x.fillStyle='#f4f6f8';x.fillRect(0,0,w,h);x.strokeStyle='#8fa3b8';x.lineWidth=7;x.strokeRect(40,70,200,170);x.strokeRect(70,100,140,110);x.beginPath();x.arc(360,160,70,0,7);x.stroke();x.fillStyle='#2563eb';x.fillRect(40,255,432,18)});
  var sd=M(0xdde3ea,.5),tm=new T.MeshStandardMaterial({map:tex,roughness:.45});var c=new T.Mesh(new T.BoxGeometry(34,.9,21.5),[sd,sd,tm,sd,sd,sd]);c.position.y=.45;c.castShadow=true;g.add(c);return g};
MODEL.ir=function(){var g=new T.Group();box(g,9,10,5,BLK,0,7,0);add(g,new T.SphereGeometry(3.2,16,10,0,Math.PI*2,0,Math.PI/2),M(0x15161a,.2,.1),0,12,0).scale.set(1,.8,.7);cyl(g,2,2,.6,M(0x2b0a0a,.15),0,9,2.6,Math.PI/2);box(g,9,.4,5,SILV,0,2,0);for(var i=0;i<3;i++)leg(g,-2.54+i*2.54,0,10,.3);return g};
MODEL.sd=function(){var g=new T.Group();box(g,24,1.4,20,M(0x14409a,.5),0,.7,0);box(g,14,2.2,15,SILV,-3,2.2,0);box(g,11,.6,13,M(0x111,.4),-2,3.6,0);hdr(g,6,-6.4,9,1.6);return g};
MODEL.phone=function(title){title=(title||'Painel ao vivo');var g=new T.Group(),sc=CT(360,720,function(x,w,h){x.fillStyle='#0f172a';x.fillRect(0,0,w,h);x.fillStyle='#1e3a8a';x.fillRect(0,0,w,96);x.fillStyle='#fff';x.font='bold 25px Arial';var ws=title.split(' '),ln='',y=40,L=[];ws.forEach(function(q){if((ln+' '+q).length>22){L.push(ln);ln=q}else ln=(ln?ln+' ':'')+q});L.push(ln);L.slice(0,3).forEach(function(t,k){x.fillText(t,18,38+k*28)});
  [['#22c55e',.72],['#38bdf8',.45],['#f59e0b',.88]].forEach(function(c,k){var cx=180,cy=210+k*0,r=0;});
  for(var k=0;k<3;k++){var cx=70+k*110,cy=190;x.lineWidth=14;x.strokeStyle='#334155';x.beginPath();x.arc(cx,cy,42,Math.PI*.8,Math.PI*2.2);x.stroke();x.strokeStyle=['#22c55e','#38bdf8','#f59e0b'][k];x.beginPath();x.arc(cx,cy,42,Math.PI*.8,Math.PI*(.8+1.4*[.7,.45,.85][k]));x.stroke();x.fillStyle='#fff';x.font='bold 22px Arial';x.fillText(['3.9','1.8','4.1'][k],cx-18,cy+8)}
  x.fillStyle='#1e293b';x.fillRect(18,290,324,200);x.strokeStyle='#38bdf8';x.lineWidth=4;x.beginPath();for(var q=0;q<=16;q++){var X=28+q*18.5,Y=440-Math.sin(q*.6)*40-q*4;q?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();
  x.fillStyle='#22c55e';x.fillRect(18,510,324,56);x.fillStyle='#fff';x.font='bold 24px Arial';x.fillText('ONLINE',130,547);x.fillStyle='#334155';x.fillRect(18,584,324,40);x.fillRect(18,640,200,40)});
  var sd=M(0x16171a,.4,.4),sm=new T.MeshStandardMaterial({map:sc,emissiveMap:sc,emissive:0xffffff,emissiveIntensity:.7,roughness:.25});var b=new T.Mesh(new T.BoxGeometry(18,1.4,36),[sd,sd,sm,sd,sd,sd]);b.position.y=.7;b.castShadow=true;g.add(b);return g};
MODEL.esp=function(kind){var g=new T.Group(),big=kind!=='esp8266',W=big?28:25.6,L=big?52:34.5;
  var tex=CT(512,Math.round(512*L/W),function(x,w,h){x.fillStyle=big?'#0d1013':'#0d3a5c';x.fillRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=3;x.font='bold 26px Arial';x.fillStyle='rgba(255,255,255,.8)';x.fillText(big?'ESP32':'D1 mini',w*.34,h*(big?.9:.86));x.lineWidth=2;x.strokeRect(14,14,w-28,h-28)});
  var sd=M(0x0d1013,.5),tm=new T.MeshStandardMaterial({map:tex,roughness:.45,metalness:.1});var b=new T.Mesh(new T.BoxGeometry(W,1.3,L),[sd,sd,tm,sd,sd,sd]);b.position.y=.65;b.castShadow=true;g.add(b);
  var sh=CT(256,256,function(x,w){x.fillStyle='#c9ccd1';x.fillRect(0,0,w,w);x.fillStyle='#8b9098';x.font='bold 30px Arial';x.fillText(big?'ESP-WROOM-32':'ESP-12F',18,120);x.fillRect(16,150,224,3)});
  var smt=new T.MeshStandardMaterial({map:sh,roughness:.25,metalness:.9}),sw=big?18:16,sl=big?25.5:12;var s=new T.Mesh(new T.BoxGeometry(sw,3,sl),[SILV,SILV,smt,SILV,SILV,SILV]);s.position.set(0,2.8,big?-L/2+sl/2+4.5:-L/2+sl/2+7);s.castShadow=true;g.add(s);
  if(big){var an=CT(256,128,function(x,w,h){x.fillStyle='#0d1013';x.fillRect(0,0,w,h);x.strokeStyle='#d9b44a';x.lineWidth=7;x.beginPath();x.moveTo(10,110);for(var i=0;i<6;i++){x.lineTo(10+i*40,20);x.lineTo(30+i*40,110)}x.stroke()});box(g,W-3,.2,5.5,new T.MeshStandardMaterial({map:an,roughness:.5}),0,1.4,-L/2+3)}
  var nP=big?19:8,pz0=big?-L/2+8:-L/2+8;for(var i=0;i<nP;i++){[-1,1].forEach(function(sx){var X=sx*(W/2-1.27),Z=-L/2+(big?7.8:6.5)+i*2.54;box(g,.64,3.2,.64,GOLD,X,2.5,Z);box(g,.64,5,.64,GOLD,X,-2.5,Z);})}
  [-1,1].forEach(function(sx){box(g,2.54,2.5,nP*2.54,BLK,sx*(W/2-1.27),1.9,-L/2+(big?7.8:6.5)+(nP-1)*1.27)});
  var ux=box(g,8,3,6,SILV,0,2.4,L/2-2.5);box(g,5.5,1.4,.6,BLK,0,2.4,L/2+.6);
  if(big){[-1,1].forEach(function(sx){box(g,3.8,1.6,3.8,BLK,sx*8,1.9,L/2-8);cyl(g,1.2,1.2,.7,SILV,sx*8,2.9,L/2-8,0,0,12)});box(g,5,.9,5,BLK,0,1.6,L/2-13);add(g,new T.SphereGeometry(.8,8,6),M(0x2090ff,.3,0,{emissive:0x1070ff,emissiveIntensity:.9}),9,1.6,L/2-14)}
  g.position.y=3;return g};
/* ---------- objetos temáticos (o "assunto" do projeto) ---------- */
var PR={};
function lamp(g,c,x,y,z,r){return add(g,new T.SphereGeometry(r,20,14),M(c,.2,0,{emissive:c,emissiveIntensity:.8}),x,y,z)}
PR.traffic=function(){var g=new T.Group();box(g,12,34,9,M(0x23262b,.5),0,17,0);[[0xef2b2b,27],[0xffc800,17],[0x22c55e,7]].forEach(function(p){lamp(g,p[0],0,p[1],4.6,3.4);box(g,8.4,1.2,3.5,M(0x15161a),0,p[1]+3.6,5.2)});cyl(g,1.6,1.6,8,SILV,0,-2,0);box(g,14,2,12,M(0x3a3d44,.6),0,-5,0);g.position.y=5;return g};
PR.car=function(){var g=new T.Group(),c=M(0xef4444,.3,.2);box(g,38,7,18,c,0,7,0);box(g,20,7,16,c,-2,13.5,0);box(g,17,5,16.4,M(0x9fd8ff,.1,.3,{transparent:true,opacity:.8}),-2,13.6,0);
  [[-11,-9.5],[11,-9.5],[-11,9.5],[11,9.5]].forEach(function(p){cyl(g,5,5,4,M(0x15161a,.7),p[0],5,p[1],Math.PI/2);cyl(g,2.6,2.6,4.4,SILV,p[0],5,p[1],Math.PI/2)});lamp(g,0xfff3b0,19.2,8,-5.5,1.6);lamp(g,0xfff3b0,19.2,8,5.5,1.6);return g};
PR.arm=function(){var g=new T.Group(),m=M(0xf59e0b,.35,.2);cyl(g,11,12,4,M(0x2b2e34,.5),0,2,0,0,0,32);cyl(g,6.5,6.5,9,m,0,8.5,0,0,0,28);
  var p1=new T.Group();p1.position.set(0,13,0);p1.rotation.z=-.5;box(p1,6,22,6,m,0,11,0);cyl(p1,4,4,8,M(0x2b2e34,.5),0,22,0,Math.PI/2);
  var p2=new T.Group();p2.position.set(0,22,0);p2.rotation.z=1.5;box(p2,5,18,5,m,0,9,0);p1.add(p2);
  var p3=new T.Group();p3.position.set(0,18,0);p2.add(p3);box(p3,3,8,2,SILV,0,0,0);box(p3,6.4,1.6,2,SILV,0,4,0);var fa=box(p3,1.6,8,2,SILV,-2.8,8,0),fb=box(p3,1.6,8,2,SILV,2.8,8,0);g.add(p1);return g};
function sphereAt(g,c,r,x,y,z){return add(g,new T.SphereGeometry(r,16,12),M(c,.3,.8),x,y,z)}
PR.pad=function(){var g=new T.Group();box(g,34,5,24,M(0x2d3340,.45),0,2.5,0);cyl(g,4.5,5.5,3,M(0x15161a),-8,6,0);cyl(g,1.8,1.8,11,SILV,-8,11,0);sphereAt(g,0xef4444,4.3,-8,17.5,0).material.metalness=.1;
  [[0x22c55e,8,-4],[0xef4444,13,0],[0x3b82f6,8,4],[0xfacc15,3,0]].forEach(function(b){cyl(g,2.6,2.6,2.2,M(b[0],.3),b[1]+4,5.8,b[2],0,0,20)});return g};
PR.house=function(){var g=new T.Group();box(g,32,18,26,M(0xf5efe2,.7),0,9,0);var r=new T.Mesh(new T.ConeGeometry(25,12,4),M(0xc2410c,.6));r.rotation.y=Math.PI/4;r.scale.set(1,1,.85);r.position.y=24;r.castShadow=true;g.add(r);
  box(g,7,11,1.2,M(0x7c4a21,.6),-6,5.5,13.2);box(g,7,6,1.2,M(0xfde68a,.3,0,{emissive:0xfbbf24,emissiveIntensity:.8}),8,10,13.2);box(g,2,5,2,M(0x8b3a1a,.7),9,28,-3);return g};
PR.plant=function(){var g=new T.Group();add(g,new T.CylinderGeometry(9,6.5,13,32),M(0xc2653a,.75),0,6.5,0);cyl(g,9.8,9.8,2.4,M(0xb45a31,.75),0,13.4,0);cyl(g,8.2,8.2,.6,M(0x4a2f1a,.9),0,14.4,0);
  cyl(g,.9,.9,16,M(0x2f9e44,.6),0,22,0);[[1,0],[-1,.6],[1,1.8],[-1,2.6]].forEach(function(l,i){var s=add(g,new T.SphereGeometry(5,16,12),M(0x3fbf5a,.5),l[0]*5.5,20+i*4,Math.sin(i)*3);s.scale.set(1.5,.25,.8);s.rotation.z=l[0]*.5});lamp(g,0xff5577,0,31,0,3);return g};
PR.water=function(){var g=new T.Group();cyl(g,12,12,28,M(0xbfe3ff,.05,0,{transparent:true,opacity:.3}),0,14,0,0,0,36);cyl(g,11.5,11.5,17,M(0x2563eb,.1,0,{transparent:true,opacity:.75}),0,9,0,0,0,36);cyl(g,12.6,12.6,1.6,SILV,0,.8,0,0,0,36);cyl(g,12.6,12.6,1.6,SILV,0,28.4,0,0,0,36);
  var d=add(g,new T.SphereGeometry(3.4,16,12),M(0x38bdf8,.1,0,{emissive:0x0ea5e9,emissiveIntensity:.3}),0,36,0);d.scale.y=1.3;return g};
PR.clock=function(){var g=new T.Group(),tex=CT(512,512,function(x,w){x.fillStyle='#f8fafc';x.fillRect(0,0,w,w);x.strokeStyle='#0f172a';x.lineWidth=10;for(var i=0;i<12;i++){var a=i*Math.PI/6;x.beginPath();x.moveTo(256+Math.sin(a)*200,256-Math.cos(a)*200);x.lineTo(256+Math.sin(a)*230,256-Math.cos(a)*230);x.stroke()}x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(256,256);x.lineTo(256,130);x.stroke();x.lineWidth=10;x.strokeStyle='#ef4444';x.beginPath();x.moveTo(256,256);x.lineTo(340,200);x.stroke();x.beginPath();x.arc(256,256,10,0,7);x.fill()});
  var rim=M(0xef4444,.3,.3),face=new T.MeshStandardMaterial({map:tex,roughness:.4}),c=new T.Mesh(new T.CylinderGeometry(15,15,4,48),[rim,face,rim]);c.rotation.x=Math.PI/2;c.position.y=19;c.castShadow=true;g.add(c);cyl(g,15.8,15.8,3,rim,0,19,-.8,Math.PI/2,0,48);box(g,6,6,6,M(0x2b2e34),-8,2,0);box(g,6,6,6,M(0x2b2e34),8,2,0);return g};
PR.thermo=function(){var g=new T.Group();cyl(g,3.2,3.2,32,M(0xeaf4ff,.05,0,{transparent:true,opacity:.6}),0,19,0,0,0,24);cyl(g,1.5,1.5,22,M(0xef4444,.2,0,{emissive:0xff2020,emissiveIntensity:.5}),0,13,0,0,0,16);add(g,new T.SphereGeometry(6,24,16),M(0xef4444,.2,0,{emissive:0xff2020,emissiveIntensity:.5}),0,4,0);
  add(g,new T.SphereGeometry(6.8,24,16),M(0xeaf4ff,.05,0,{transparent:true,opacity:.35}),0,4,0);for(var i=0;i<7;i++)box(g,i%2?3:5,.5,.8,M(0x334155),5,9+i*3.6,0);return g};
PR.safe=function(){var g=new T.Group();box(g,28,28,22,M(0x4b5563,.35,.6),0,14,0);box(g,22,22,1.6,M(0x6b7280,.3,.7),0,14,11.4);var d=add(g,new T.TorusGeometry(4.5,.9,10,32),M(0xd9b44a,.25,1),-1,15,12.6);cyl(g,1.4,1.4,3,GOLD,-1,15,12.6,Math.PI/2);
  box(g,10,2,2,GOLD,7,14,12.4);lamp(g,0x22c55e,8,23,12.4,1.3);box(g,3,6,1.4,GOLD,-11,8,11.6);box(g,3,6,1.4,GOLD,-11,22,11.6);return g};
PR.cards=function(){var g=new T.Group(),cs=[0x2563eb,0xf43f5e,0x22c55e];cs.forEach(function(c,i){var m=MODEL.card();m.children[0].material=[M(c,.4),M(c,.4),new T.MeshStandardMaterial({color:lin(c),roughness:.4}),M(c,.4),M(c,.4),M(c,.4)];m.rotation.set(-.9,i*.4-.4,0);m.position.set(i*7-7,12+i*2,-i*2);m.scale.setScalar(.8);g.add(m)});
  g.add(MODEL.rfid());g.children[g.children.length-1].scale.setScalar(.55);g.children[g.children.length-1].position.set(0,0,10);return g};
PR.piano=function(){var g=new T.Group();box(g,44,6,8,M(0x1f2937,.5),0,3,-6.5);for(var i=0;i<7;i++)box(g,5.6,4.5,22,M(0xf8fafc,.3),-18+i*6,3,4);[0,1,3,4,5].forEach(function(i){box(g,3.6,5,13,M(0x111827,.3),-15+i*6,7.4,-.5)});
  [0xef4444,0xf59e0b,0x22c55e].forEach(function(c,i){lamp(g,c,-8+i*8,8,-6.5,1.6)});return g};
PR.dice=function(){var g=new T.Group();
  function rbox(S,r){var geo=new T.BoxGeometry(S,S,S,10,10,10),p=geo.attributes.position,h=S/2-r,v=new T.Vector3(),q=new T.Vector3();for(var i=0;i<p.count;i++){v.fromBufferAttribute(p,i);q.set(Math.max(-h,Math.min(h,v.x)),Math.max(-h,Math.min(h,v.y)),Math.max(-h,Math.min(h,v.z)));v.sub(q).normalize().multiplyScalar(r).add(q);p.setXYZ(i,v.x,v.y,v.z)}geo.computeVertexNormals();return geo}
  var PIP={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
  var FACES=[[1,0,0,6,0,1,0],[-1,0,0,1,0,-1,0],[0,1,0,5,1,0,0],[0,-1,0,2,1,0,0],[0,0,1,3,1,0,0],[0,0,-1,4,-1,0,0]];
  function die(S){var d=new T.Group(),body=new T.Mesh(rbox(S,S*.16),M(0xd62828,.3,0));body.castShadow=body.receiveShadow=true;d.add(body);var pm=M(0xfffdf8,.4,0),u=S*.25,pr=S*.075;
    FACES.forEach(function(f){var n=new T.Vector3(f[0],f[1],f[2]),t1=new T.Vector3(f[4],f[5],f[6]),t2=new T.Vector3().crossVectors(n,t1);PIP[f[3]].forEach(function(p){var m=new T.Mesh(new T.SphereGeometry(pr,14,10),pm);m.scale.set(1,1,.35);m.position.copy(n).multiplyScalar(S/2-.05).addScaledVector(t1,p[0]*u).addScaledVector(t2,p[1]*u);m.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),n);m.castShadow=false;d.add(m)})});return d}
  var d1=die(17);d1.position.set(-4,8.5,2);d1.rotation.set(.15,.7,.08);g.add(d1);var d2=die(13);d2.position.set(14,6.5,-3);d2.rotation.set(-.1,-.35,.1);g.add(d2);g.position.y=0;return g};
PR.matrix=function(){var g=new T.Group(),tex=CT(512,512,function(x,w){x.fillStyle='#0b0d12';x.fillRect(0,0,w,w);var cs=['#ff3b3b','#ffd23b','#34d66a','#3b82ff','#c13bff','#3bf0ff'];for(var i=0;i<8;i++)for(var j=0;j<8;j++){var c=cs[(i+j*2)%6];x.fillStyle=c;x.shadowColor=c;x.shadowBlur=22;x.beginPath();x.arc(32+i*64,32+j*64,17,0,7);x.fill()}});
  var sd=M(0x0b0d12,.5),sm=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.8,roughness:.4});var p=new T.Mesh(new T.BoxGeometry(30,30,3),[sd,sd,sd,sd,sm,sd]);p.position.y=17;p.castShadow=true;g.add(p);box(g,22,2,8,M(0x23262b),0,1,-1);box(g,5,3,5,M(0x23262b),0,3,-2);return g};
PR.wifi=function(){var g=new T.Group();cyl(g,1.8,3.5,26,M(0xcbd5e1,.3,.8),0,13,0,0,0,16);box(g,12,2,12,M(0x3a3d44),0,1,0);sphereAt(g,0x2f7bff,3.6,0,28,0).material=M(0x2f7bff,.2,0,{emissive:0x2f7bff,emissiveIntensity:.7});
  [7,12,17].forEach(function(r,i){var t=add(g,new T.TorusGeometry(r,.9,10,40,Math.PI*.9),M(0x2f7bff,.25,0,{emissive:0x2f7bff,emissiveIntensity:.55}),0,28,0);t.rotation.set(0,0,Math.PI*.55)});return g};
PR.gps=function(){var g=new T.Group(),tex=CT(512,512,function(x,w){x.fillStyle='#d9ead3';x.fillRect(0,0,w,w);x.strokeStyle='#ffffff';x.lineWidth=22;[[0,170,512,230],[150,0,230,512],[0,380,512,330]].forEach(function(l){x.beginPath();x.moveTo(l[0],l[1]);x.lineTo(l[2],l[3]);x.stroke()});x.fillStyle='#93c5fd';x.beginPath();x.ellipse(400,90,80,50,0,0,7);x.fill()});
  var sd=M(0xdddddd,.5),mp=new T.MeshStandardMaterial({map:tex,roughness:.6}),b=new T.Mesh(new T.BoxGeometry(36,1.6,30),[sd,sd,mp,sd,sd,sd]);b.position.y=.8;b.castShadow=true;g.add(b);
  var cone=add(g,new T.ConeGeometry(5,11,24),M(0xef4444,.3),4,12,0,Math.PI,0,0);add(g,new T.SphereGeometry(5.2,24,16),M(0xef4444,.3),4,17.5,0);add(g,new T.SphereGeometry(2,12,8),M(0xffffff,.3),4,18,3.3);return g};
PR.camera=function(){var g=new T.Group();box(g,30,18,14,M(0x1f2937,.4,.3),0,14,0);box(g,30,5,14.4,M(0xd1d5db,.3,.8),0,20.5,0);cyl(g,7.5,8,9,M(0x111,.3,.4),0,14,10,Math.PI/2);cyl(g,5.4,5.4,1,M(0x1d4ed8,.05,.3,{transparent:true,opacity:.9}),0,14,14.7,Math.PI/2);cyl(g,8.2,8.2,1.2,SILV,0,14,6,Math.PI/2);lamp(g,0xfff7c2,10,19,7.3,2);box(g,7,3,4,M(0x15161a),-8,25,0);box(g,12,2,12,M(0x3a3d44),0,2,0);cyl(g,1.2,1.2,6,SILV,0,5,0);return g};
PR.battery=function(){var g=new T.Group();cyl(g,9,9,28,M(0x22c55e,.3,.2),0,14,0,0,0,36);cyl(g,9.2,9.2,5,M(0x15161a,.4),0,25.5,0,0,0,36);cyl(g,3.4,3.4,3,SILV,0,29.5,0);var s=new T.Shape();s.moveTo(1.5,10);s.lineTo(-4,0);s.lineTo(-.5,0);s.lineTo(-2,-9);s.lineTo(4,1);s.lineTo(.5,1);s.lineTo(1.5,10);
  var bg=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}),bm=new T.Mesh(bg,M(0xfde047,.25,0,{emissive:0xfacc15,emissiveIntensity:.5}));bm.position.set(0,14,9.1);bm.castShadow=true;g.add(bm);return g};
PR.graph=function(){var g=new T.Group(),tex=CT(512,320,function(x,w,h){x.fillStyle='#04141c';x.fillRect(0,0,w,h);x.strokeStyle='rgba(56,189,248,.18)';x.lineWidth=2;for(var i=1;i<8;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke()}for(i=1;i<5;i++){x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64);x.stroke()}x.strokeStyle='#22d3ee';x.lineWidth=7;x.shadowColor='#22d3ee';x.shadowBlur=14;x.beginPath();for(i=0;i<=64;i++){var X=i*8,Y=160+Math.sin(i*.35)*70*Math.sin(i*.07+1);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.strokeStyle='#f472b6';x.beginPath();for(i=0;i<=64;i++){X=i*8;Y=170+Math.cos(i*.25)*50;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()});
  var sd=M(0x23262b,.5),sm=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.85,roughness:.3});var m=new T.Mesh(new T.BoxGeometry(36,23,2.4),[sd,sd,sd,sd,sm,sd]);m.position.y=20;m.castShadow=true;g.add(m);cyl(g,1.8,1.8,8,sd,0,6,-1.5);box(g,16,1.5,10,sd,0,1,-1.5);return g};
PR.speaker=function(){var g=new T.Group(),bm=M(0x2b2e34,.55);box(g,24,34,16,bm,0,17,0);[[9,.5],[24,.5]].forEach(function(p,i){cyl(g,i?5:7.5,i?5:7.5,1.6,M(0x15161a,.6),0,p[0]+(i?0:0),8.4,Math.PI/2,0,32);cyl(g,i?2:3,i?2:3,2,M(0x9ca3af,.3,.8),0,p[0],9,Math.PI/2,0,24)});
  [7,12].forEach(function(r){var t=add(g,new T.TorusGeometry(r,.6,8,36,Math.PI*.7),M(0xec4899,.3,0,{emissive:0xec4899,emissiveIntensity:.6}),0,24,9.5);t.rotation.z=-Math.PI*.35});return g};
PR.radar=function(){var g=new T.Group(),tex=CT(512,512,function(x,w){x.fillStyle='#04180e';x.beginPath();x.arc(256,256,250,0,7);x.fill();x.strokeStyle='#22c55e';x.lineWidth=5;[80,150,225].forEach(function(r){x.beginPath();x.arc(256,256,r,0,7);x.stroke()});x.beginPath();x.moveTo(256,6);x.lineTo(256,506);x.moveTo(6,256);x.lineTo(506,256);x.stroke();var gr=x.createConicGradient?x.createConicGradient(-1.5,256,256):null;if(gr){gr.addColorStop(0,'rgba(34,197,94,.7)');gr.addColorStop(.15,'rgba(34,197,94,0)');x.fillStyle=gr;x.beginPath();x.arc(256,256,250,0,7);x.fill()}x.fillStyle='#bbf7d0';[[330,160],[170,330],[300,350]].forEach(function(p){x.beginPath();x.arc(p[0],p[1],11,0,7);x.fill()})});
  var sd=M(0x23262b,.5),tp=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.6,roughness:.4}),c=new T.Mesh(new T.CylinderGeometry(15,15,3,48),[sd,tp,sd]);c.position.y=3;c.castShadow=true;g.add(c);cyl(g,15.8,15.8,4,sd,0,2,0,0,0,48);return g};
PR.heart=function(){var g=new T.Group(),s=new T.Shape();s.moveTo(0,-9);s.bezierCurveTo(-16,2,-12,13,0,6);s.bezierCurveTo(12,13,16,2,0,-9);var m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:5,bevelEnabled:true,bevelThickness:2,bevelSize:1.6,bevelSegments:4}),M(0xf43f5e,.25,0,{emissive:0xe11d48,emissiveIntensity:.35}));m.position.set(0,18,0);m.rotation.x=0;m.castShadow=true;g.add(m);
  var ln=[[-18,0],[-12,0],[-9,6],[-5,-6],[-1,9],[3,0],[18,0]],cu=new T.CatmullRomCurve3(ln.map(function(p){return new T.Vector3(p[0]*1.2,4,12)}));add(g,new T.TubeGeometry(cu,40,.8,8),M(0x22c55e,.2,0,{emissive:0x22c55e,emissiveIntensity:.7}),0,0,0);box(g,34,1.2,10,M(0x1f2937),0,1,12);return g};
PR.gear=function(){var g=new T.Group(),m=M(0x64748b,.35,.8),n=12;cyl(g,10,10,5,m,0,16,0,Math.PI/2,0,40);for(var i=0;i<n;i++){var a=i*Math.PI*2/n;var t=box(g,4.2,5,5.4,m,Math.cos(a)*11.2,16+Math.sin(a)*11.2,0);t.rotation.z=a}cyl(g,3.4,3.4,6,M(0x1f2937,.5),0,16,0,Math.PI/2);cyl(g,3.4,3.4,2,GOLD,0,16,3.4,Math.PI/2);box(g,20,2,14,M(0x3a3d44),0,3,0);box(g,4,10,5,M(0x3a3d44),0,8,-.5);return g};
PR.fan=function(){var g=new T.Group(),m=M(0x38bdf8,.35);cyl(g,3.4,3.4,5,M(0x1f2937,.5),0,20,2,Math.PI/2);for(var i=0;i<4;i++){var b=add(g,new T.SphereGeometry(8,16,10),m,Math.cos(i*Math.PI/2)*8,20+Math.sin(i*Math.PI/2)*8,3);b.scale.set(1,.35,.2);b.rotation.z=i*Math.PI/2+.35}
  var r=add(g,new T.TorusGeometry(17,1.2,10,48),M(0x1f2937,.4,.5),0,20,2);cyl(g,1.8,1.8,18,M(0x3a3d44),0,9,-1);box(g,18,2,12,M(0x3a3d44),0,1,-1);return g};
PR.balloon=function(){var g=new T.Group(),tex=CT(256,256,function(x,w){for(var i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':'#ef4444';x.fillRect(i*32,0,32,w)}}),b=add(g,new T.SphereGeometry(13,32,24),new T.MeshStandardMaterial({map:tex,roughness:.35}),0,30,0);b.scale.y=1.18;
  [[-6,-6],[6,-6],[-6,6],[6,6]].forEach(function(p){cyl(g,.18,.18,17,M(0x555555),p[0]*.55,14,p[1]*.55,0,0,6)});box(g,9,6,9,M(0xc08a4a,.7),0,5,0);box(g,5,3,3,M(0x15161a),0,9.2,0);return g};
PR.pet=function(){var g=new T.Group(),b=add(g,new T.SphereGeometry(13,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2),M(0x60a5fa,.3,.2),0,13,0);cyl(g,13.2,13.2,1.4,M(0x2563eb,.3),0,13.2,0,0,0,40);cyl(g,11,11,.6,M(0x7c4a21,.8),0,12,0,0,0,40);
  for(var i=0;i<22;i++){var a=i*2.4,r=Math.sqrt(i)*2.4;add(g,new T.SphereGeometry(1.5,8,6),M(0x92400e,.8),Math.cos(a)*r,13.4,Math.sin(a)*r)}
  var bn=new T.Group();cyl(bn,1.6,1.6,14,M(0xf5f5f4,.5),0,0,0,0,Math.PI/2);[[-7,1.8],[-7,-1.8],[7,1.8],[7,-1.8]].forEach(function(p){sphereAt(bn,0xf5f5f4,2.4,p[0],p[1]*.6,0)});bn.position.set(0,2.4,16);bn.rotation.y=.3;g.add(bn);return g};
PR.pendulum=function(){var g=new T.Group(),m=M(0x9ca3af,.3,.9);cyl(g,.9,.9,36,m,-16,18,0);cyl(g,.9,.9,36,m,16,18,0);cyl(g,.9,.9,34,m,0,36,0,0,Math.PI/2);box(g,40,2,12,M(0x3a3d44),0,1,0);
  var cu=new T.Group();cyl(cu,.2,.2,22,M(0xdddddd),0,-11,0);sphereAt(cu,0xd9b44a,5,0,-24,0);cu.position.set(0,35,0);cu.rotation.z=.5;g.add(cu);return g};
PR.lemon=function(){var g=new T.Group(),l=add(g,new T.SphereGeometry(10,32,24),M(0xfacc15,.45),0,10,0);l.scale.set(1.25,.95,.95);add(g,new T.SphereGeometry(2.2,12,8),M(0xeab308,.5),12.6,10,0).scale.set(1,.7,.7);box(g,2,16,1.2,M(0xb87333,.3,1),-3,17,0).rotation.z=.2;box(g,2,16,1.2,M(0xaab0b8,.3,1),4,17,0).rotation.z=-.2;
  var lf=add(g,new T.SphereGeometry(5,12,8),M(0x4ade80,.5),-9,20,0);lf.scale.set(1.5,.25,.8);lf.rotation.z=.5;return g};
PR.pinball=function(){var g=new T.Group(),tex=CT(256,512,function(x,w,h){var gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7c3aed');gr.addColorStop(1,'#1e1b4b');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='#fbbf24';[[70,110],[180,90],[125,200]].forEach(function(p){x.beginPath();x.arc(p[0],p[1],26,0,7);x.fill()});x.fillStyle='#fff';x.font='bold 36px Arial';x.fillText('PINBALL',50,430)});
  var sd=M(0x23262b,.5),t=new T.Mesh(new T.BoxGeometry(26,2,38),[sd,sd,new T.MeshStandardMaterial({map:tex,roughness:.35}),sd,sd,sd]);t.position.y=9;t.rotation.x=-.22;t.castShadow=true;g.add(t);[[-6,-9],[5,-12],[0,-3]].forEach(function(p){cyl(g,2.6,2.6,2.4,M(0xef4444,.3),p[0],11+p[1]*-.2,p[1],0,0,20)});sphereAt(g,0xe5e7eb,1.8,3,12.5,6);box(g,4,2,2,M(0xdddddd,.3,.8),-5,10.5,15);box(g,4,2,2,M(0xdddddd,.3,.8),5,10.5,15);box(g,3,10,3,sd,-10,4,14);box(g,3,10,3,sd,10,4,14);return g};
PR.quiz=function(){var g=new T.Group(),tex=CT(256,256,function(x,w){var gr=x.createLinearGradient(0,0,w,w);gr.addColorStop(0,'#8b5cf6');gr.addColorStop(1,'#4c1d95');x.fillStyle=gr;x.fillRect(0,0,w,w);x.fillStyle='#fde047';x.shadowColor='#fde047';x.shadowBlur=24;x.font='bold 190px Arial';x.textAlign='center';x.fillText('?',128,196)}),ms=[0,1,2,3,4,5].map(function(){return new T.MeshStandardMaterial({map:tex,roughness:.35,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.35})});
  var c=new T.Mesh(new T.BoxGeometry(20,20,20),ms);c.position.y=11;c.rotation.y=.5;c.castShadow=true;g.add(c);box(g,26,2,26,M(0x2b2e34,.5),0,1,0);return g};
PR.target=function(){var g=new T.Group(),tex=CT(512,512,function(x,w){var cs=['#ffffff','#ef4444','#ffffff','#ef4444','#fde047'];for(var i=0;i<5;i++){x.fillStyle=cs[i];x.beginPath();x.arc(256,256,250-i*50,0,7);x.fill()}}),sd=M(0xb45309,.6),c=new T.Mesh(new T.CylinderGeometry(15,15,3,48),[sd,new T.MeshStandardMaterial({map:tex,roughness:.5}),sd]);c.rotation.x=Math.PI/2;c.position.y=19;c.castShadow=true;g.add(c);
  box(g,3,19,3,M(0x7c4a21,.7),0,9,-2.5);box(g,22,2,12,M(0x7c4a21,.7),0,1,-2.5);var d=cyl(g,.5,.5,14,SILV,6,21,9,Math.PI/2);cyl(g,.4,2.4,4,M(0xef4444),6,21,17,Math.PI/2);return g};
PR.trophy=function(){var g=new T.Group(),gm=M(0xf5c542,.25,.85,{side:T.DoubleSide}),pts=[[0,0],[9,0],[9,2],[3,4],[2.2,11],[3.5,13],[11,18],[13,30],[0,30]].map(function(p){return new T.Vector2(p[0],p[1])}),lg=new T.LatheGeometry(pts,40),m=new T.Mesh(lg,gm);m.castShadow=true;g.add(m);
  [-1,1].forEach(function(s){var t=add(g,new T.TorusGeometry(5.5,1,10,24,Math.PI),gm,s*13.4,23,0);t.rotation.z=s>0?-Math.PI/2:Math.PI/2});box(g,18,4,18,M(0x3b2a1a,.5),0,-2,0);box(g,11,2,.8,gm,0,-2,9.2);lamp(g,0xfffbd0,0,25,11,0);return g};
PR.alarm=function(){var g=new T.Group();cyl(g,13,14,4,M(0x2b2e34,.5),0,2,0,0,0,36);cyl(g,8,9,3,M(0x3a3d44,.5),0,5.5,0);var d=add(g,new T.SphereGeometry(8.5,32,20,0,Math.PI*2,0,Math.PI/2),M(0xef2b2b,.15,0,{transparent:true,opacity:.88,emissive:0xff1010,emissiveIntensity:.7}),0,7,0);
  box(g,2,7,1,M(0xfff1f1,.3,0,{emissive:0xffffff,emissiveIntensity:.8}),0,11,0);var w=box(g,12,.8,1,M(0xffffff,.3,0,{emissive:0xffffff,emissiveIntensity:.6}),0,11,0);[0,1].forEach(function(i){var t2=add(g,new T.TorusGeometry(12+i*4,.5,8,36,Math.PI*.6),M(0xff3030,.3,0,{emissive:0xff2020,emissiveIntensity:.6}),0,11,0);t2.rotation.z=Math.PI*.2+i*0})
  return g};
var THEME=[
 [/detector de mentira|batimento|card[íi]ac|ecg|ox[íi]metro|gsr|resist[êe]ncia da pele/,'heart'],
 [/pulso|batimento|card[íi]ac|ecg|ox[íi]metro|gsr|pele/,'heart'],
 [/anúncio|advertis|farol ble|ibeacon|beacon/,'wifi'],[/li-?fi/,'wifi'],
 [/sem[áa]foro/,'traffic'],[/garra(?![a-zà-ú])|bra[çc]o rob|bra[çc]o articulado|servo/,'arm'],[/pinball|flipper|pebolim/,'pinball'],[/lim[ãa]o|batata|frutas/,'lemon'],[/p[êe]ndulo|queda livre|gravidade/,'pendulum'],
 [/gps|rastreador de|rastreador gps|localizador|mapa|veloc[íi]metro|salvar o local|georreferen|geofence|cerca virtual/,'gps'],
 [/solar/,'battery'],
 [/carro(?![a-zà-ú])|carrinho|rob[ôo](?![a-zà-ú])|seguidor de linha|kart|triciclo|bicicleta|moto(?![a-zà-ú])|ve[íi]culo|rover|chassi|estacionamento|velocímetro de carrinho/,'car'],
 [/bal[ãa]o|cansat|drone|foguete/,'balloon'],[/pet(?![a-zà-ú])|bichinho|feeder|coleira|cachorro|gato|alimentador/,'pet'],
 [/joystick|console|pong|gamepad|volante|breakout/,'pad'],
 [/cofre|fechadura|tranca|cadeado|senha(?![a-zà-ú])|combina[çc][ãa]o|teclado de c[óo]digo|controle de acesso|impress[ãa]o digital|anti-?intrus/,'safe'],
 [/etiqueta|rfid|tag(?![a-zà-ú])|cart[ãa]o|cart[õo]es|crach[áa]|livros|ficha(?![a-zà-ú])/,'cards'],
 [/radar|dist[âa]ncia|ultrass|proximidade|sensor de r[ée]/,'radar'],
 [/alarme|sirene|giroflex|detector de (movimento|queda|fuma|g[áa]s|raios)|pir(?![a-zà-ú])|intrus|ladr[ãa]o|g[áa]s|fuma[çc]a|inc[êe]ndio/,'alarm'],
 [/piano|teremim|theremin|tocar|notas? musicais|bateria eletr[ôo]nica|musical|m[úu]sica|melodia|campainha|metr[ôo]nomo|buzzer/,'piano'],
 [/alvo|tiro(?![a-zà-ú])|laser tag|acerte|toupeira|barata/,'target'],
 [/jogo da mem[óo]ria|genius|simon|adivinhe|n[úu]mero secreto|quiz|enigma|senha secreta|perguntas e respostas/,'quiz'],
 [/placar|ranking|recorde|torneio|campe[ãa]o|vencedor|medalha|trof[ée]u|pontua/,'trophy'],
 [/dado|sorte|sorteio|sorteador|cara ou coroa|bingo|roleta|reflexo|cabo de guerra|m[ãa]o-de-ferro|fio da m[ãa]o|est[áa]tua|pinguim|batata quente|quem apertou/,'dice'],
 [/fita|letreiro|matriz|rgb|arco-[íi]ris|lava(?![a-zà-ú])|cobra de luz|vitrine|corrida de leds|l[âa]mpada de humor|colorid|neopixel|ws2812|cubo de led|vela eletr|luz giratória|despertador de crian/,'matrix'],
 [/planta|irriga|estufa|solo(?![a-zà-ú])|jardim|horta|vaso|germin|higr[ôo]metro|hidrop|cultivo/,'plant'],
 [/caixa d.[áa]gua|n[íi]vel de ([áa]gua|l[íi]quido|caixa|reservat)|boia|aqu[áa]rio|chuva|pluvi[ôo]metro|[áa]gua|vaz[ãa]o|piscina|cisterna|turbidez|silo|reservat[óo]rio|tds|peixe/,'water'],
 [/dorme|sono(?![a-zà-ú])|deep sleep|sleep/,'clock'],
 [/rel[óo]gio|cron[ôo]metro|despertar|despertador|timer|temporiz|hor[áa]rio|calend[áa]rio|agenda|turno/,'clock'],
 [/temperatura|term[ôo]metro|clima|umidade|termostato|meteorol|ds18b20|dht|febre|bar[ôo]metro|altímetro/,'thermo'],
 [/ox[íi]metro|corpo|sa[úu]de|batimento|emg|ecg|idoso|cama(?![a-zà-ú])|respira|spo2|card[íi]aco|pulso(?![a-zà-ú])|hrv|biossinais|postura|p[ôo]d[ôo]metro/,'heart'],
 [/detector de som|som(?![a-zà-ú])|sonar|microfone|decib[ée]|voz|[áa]udio|wav|grito|fala(?![a-zà-ú])|ru[íi]do|alto-falante|speaker|palmas|vu meter|volume|karaok/,'speaker'],
 [/c[âa]mera|fotos?(?![a-zà-ú])|fotografia|imagem|vis[ãa]o computacional|esp32-cam|qr code|time-lapse/,'camera'],
 [/bateria|energia|nobreak|corrente|tens[ãa]o|volt[íi]metro|consumo|gerador (de )?(energia|dc)|pzem|ina219|carga(?![a-zà-ú])|watt/,'battery'],
 [/ventilador|h[ée]lice|fan(?![a-zà-ú])/,'fan'],
 [/casa(?![a-zà-ú])|l[âa]mpada|interruptor|quarto|resid[êe]ncia|sala(?![a-zà-ú])|ilumina[çc][ãa]o|automa[çc][ãa]o|tomada|luz(?![a-zà-ú])|luminos|dimmer|ldr|porta(?![a-zà-ú] ?l[óo]gica)(?! l[óo]gica)/,'house'],
 [/motor|encoder|rampa|esteira|engrenagem|industr|produ[çc][ãa]o|scada|modbus|vibra[çc]|rel[ée](?![a-zà-ú])|solen[óo]ide|bomba/,'gear'],
 [/wi-?fi|esp-now|bluetooth|ble(?![a-zà-ú])|mqtt|http|servidor|ponto de acesso|portal|api(?![a-zà-ú])|web|p[áa]gina|lora|rede(?![a-zà-ú])|nuvem|sheets|remoto|celular|app(?![a-zà-ú])|ota(?![a-zà-ú])|ntp|internet|telegram|e-mail|433 mhz/,'wifi'],
 [/gr[áa]fico|fft|analisador|osciloscópio|espectro|logger|registrador|serial|spi(?![a-zà-ú])|i2c|previs|regress|ia(?![a-zà-ú])|machine|edge|modelo|dados|painel|display|oled|lcd|tela/,'graph']];
function theme0(t){var r=THEME_RX;for(var i=0;i<r.length;i++)if(r[i][0].test(t))return r[i][1];return null}
var CATPR={wifi:'wifi',ble:'wifi',casa:'house',seguranca:'safe',robotica:'car',sensores:'thermo',instrum:'graph',motores:'gear',protocolos:'wifi',telas:'graph',audio:'speaker',camera:'camera',ia:'graph',agro:'plant',energia:'battery',saude:'heart',rfid:'cards',gps:'gps',industria:'gear',criativ:'matrix',jogos:'dice'};
var BYPART={oled:'graph',tm:'clock',ws:'matrix',buz:'piano',servo:'arm',rele:'gear',motor:'fan',mic:'speaker',us:'radar',mpu:'pad',pot:'pad',rfid:'cards',gps:'gps',temp:'thermo',ldr:'house',bat:'battery',sens:'house',btn:'dice',led:'dice'};
var THEME_RX=THEME.map(function(x){return [new RegExp('(^|[^a-zà-úç])(?:'+x[0].source+')'),x[1]]});
function theme1(d,parts){var t=((d&&d.t)||'').toLowerCase();var m=theme0(t);if(m)return m;
  if(parts){var seen={};for(var j=0;j<parts.length;j++){var k=parts[j][0];if(BYPART[k]&&!seen[k]){if(d&&d.pw==='jogos'||!CATPR[d&&d.pw])return BYPART[k];seen[k]=1}}}
  return CATPR[d&&d.pw]||'graph'}
var STRONG={
graph:/gr[áa]fico|oscilosc|espectro|datalog|registrador de dados|analisador|mult[ií]metro|frequenc[ií]metro|plotter|telemetria|painel de leituras|curva/,
house:/casa|home ?assistant|esphome|matter|l[âa]mpada|interruptor|tomada|dimmer|luz (noturna|de leitura|de cabeceira|de presen)|ilumina|sala de fuga/,
wifi:/wi-?fi|bluetooth|\bble\b|lora|mesh|esp-?now|mqtt|beacon|r[áa]dio|433 mhz|nrf24|http|servidor|telegram|\bota\b|mdns|rssi|li-?fi|rede de/,
gear:/motor|passo|servo|ponte h|esteira|bomba|engrenagem|rpm|tac[ôo]metro|m[áa]quina|modbus|hor[íi]metro|persiana|cortina|atuador|vibra|oee|andon|carrossel|bolhas/,
battery:/bateria|solar|energia|tens[ãa]o|volt[ií]metro|corrente|ina219|acs712|consumo|nobreak|carga|amper|pzem|gerador dc|18650|li-?ion/,
heart:/cora[çc]|batiment|ecg|ox[ií]metro|\bpulso\b|respira|hrv|biossinal|spo2|emg|mentira|sono\b|fotopletism/,
piano:/piano|theremin|teremim|m[úu]sic|melodi|metr[ôo]nomo|notas|gaita|bateria eletr/,
dice:/\bdado\b|^dados no celular|sorteio|sorteador|sorte\b|cara ou coroa|bingo|roleta|ca[çc]a-n[ií]quel|aleat|trapaceiro/,
thermo:/temperatura|term[ôo]metro|termostato|febre|forno|estufa|t[ée]rmic|ntc|ds18b20|clima|calor|termopar|mlx90614/,
alarm:/alarme|sirene|p[âa]nico|antifurto|intrus|queda|g[áa]s\b|fuma[çc]a|detector de|giroflex|campainha/,
matrix:/matriz|fita|letreiro|ws2812|neopixel|rgb|endere[çc]|cubo de led|vela|lava|cobrinha|painel de led|vagalumes|arco-?[íi]ris|pisca-?pisca|luzes/,
cards:/rfid|mifare|nfc|etiqueta|\btags?\b|cart[ãa]o (mestre|de acesso|pr[ée]|de cr[ée]dito|de visita)|cart[õo]es|ficha/,
clock:/rel[óo]gio|cron[ôo]metro|hor[áa]rio|despertador|\bntp\b|timer|contagem|tempo|hora|bomba-rel/,
radar:/radar|ultrass|dist[âa]ncia|sonar|presen[çc]a|ld2410|vl53/,
gps:/gps|mapa|rastread|geofence|cerca virtual|localiz|waypoint|gpx|trajeto|veloc[ií]metro|od[ôo]metro|b[úu]ssola/,
trophy:/placar|ranking|recorde|pontos|torneio|trof[ée]u|campe/,
speaker:/\bsom\b|sonoro|microfone|voz|[áa]udio|palma|grito|decib|volume|karaok|ronco|afinador|vu meter|fft|dan[çc]a das luzes|i2s/,
car:/carro|carrinho|rob[ôo]|triciclo|kart|ve[íi]culo|bicicleta|moto\b|seguidor de linha|obd|rover|chassi|od[ôo]metro/,
safe:/cofre|fechadura|tranca|cadeado|senha|rfid|acesso|anti-?intrus|impress[ãa]o digital|teclado matricial/,
plant:/planta|solo|irriga|estufa|horta|hidrop|composteira|jardim|vaso|geada/,
water:/[áa]gua|chuva|vaz[ãa]o|reservat|caixa d|pluvi|n[ií]vel|turbidez|tds|aqu[áa]rio|\bph\b|bolhas/,
camera:/c[âa]mera|\bcam\b|foto|imagem|\bqr\b|vigia|visual|time-?lapse|v[ií]deo/};
var OVR={'medidor de energia (quanto cada aparelho gasta)':'battery','macro pad usb':'pad','reconhecimento de objetos 100%':'camera','leitor obd-ii':'car','aviso de movimento no celular':'alarm','quiz com 4 campainhas':'quiz','teclado de toque com 4 teclas':'pad','controle de jogo com 4 setas':'pad','botão de pânico com buzzer e luz':'alarm','relógio de parede com matriz':'clock','controle de motor de passo':'gear','contagem regressiva para escape':'clock','temperatura da bateria com ntc':'thermo','pistola de laser tag':'','colete de laser tag':'','contador de passos no pulso':'','testador de pilhas':'battery','luz que respira':'','luz de leitura que acende':'','campainha de bicicleta':'','máquina de bolhas por moeda':'','luz da quadra':'','bloqueador de anúncios':'wifi','proteção do esp32':'','magnetômetro':'','sensor hall para vel':'','lâmpada de despertar':'','monitor de temperatura de forno':'thermo','abrigo meteorológico':'thermo','alarme que avisa no telegram':'alarm','controlar uma lâmpada de baixa':'house','quatro saídas por relé':'','cortina motorizada':'gear','luz de presença com fot':'house','aviso de ficar ligado':'','pêndulo que mede':'pendulum','piano de frutas':'lemon','pilha de limão':'lemon','voltímetro de limão':'lemon','balança musical de frutas':'lemon'};
function theme(d,parts){var t=((d&&d.t)||'').toLowerCase();
  for(var k in OVR)if(t.indexOf(k)===0)return OVR[k];
  if(/c[âa]mera|foto |fotos |time-?lapse|captura peri|diferen[çc]a de quadros/.test(t)&&!/c[âa]mera t[ée]rmica/.test(t))return 'camera';
  var r=theme1(d,parts);var st=STRONG[r];if(st&&!st.test(t))return '';return r}


/* ---------- render ---------- */
function init(){if(R)return true;if(!ok())return false;T=window.THREE;mats();try{var cv=document.createElement('canvas');R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});}catch(e){R=null;return false}
  R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0x000000,0);return true}
function rebuildMats(){GOLD=SILV=BLK=PLASTIC=null;mats()}
function scene(g,w,h,opt){opt=opt||{};var sc=new T.Scene();sc.add(g);g.updateMatrixWorld(true);var bb=new T.Box3().setFromObject(g),c=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3()),rad=sz.length()/2;
  sc.add(new T.HemisphereLight(0xffffff,0x5a6688,.5));
  var key=new T.DirectionalLight(0xffffff,1.25);key.position.set(c.x+rad*.9,c.y+rad*1.9,c.z+rad*1.2);key.target.position.copy(c);key.castShadow=true;key.shadow.mapSize.set(1024,1024);var sr=rad*1.5;key.shadow.camera.left=-sr;key.shadow.camera.right=sr;key.shadow.camera.top=sr;key.shadow.camera.bottom=-sr;key.shadow.camera.near=.1;key.shadow.camera.far=rad*8;key.shadow.bias=-.0006;key.shadow.radius=5;sc.add(key);sc.add(key.target);
  var fill=new T.DirectionalLight(0xbcd0ff,.35);fill.position.set(c.x-rad*1.4,c.y+rad*.6,c.z-rad*.6);sc.add(fill);var rim=new T.DirectionalLight(0xffffff,.45);rim.position.set(c.x-rad*.4,c.y+rad,c.z-rad*1.6);sc.add(rim);
  var gp=new T.Mesh(new T.PlaneGeometry(rad*8,rad*8),new T.ShadowMaterial({opacity:opt.shadow==null?.34:opt.shadow}));gp.rotation.x=-Math.PI/2;gp.position.set(c.x,opt.ground==null?bb.min.y-.01:opt.ground,c.z);gp.receiveShadow=true;sc.add(gp);
  var cam=new T.PerspectiveCamera(opt.fov||26,w/h,.1,rad*40),el=opt.el==null?.62:opt.el,az=opt.az==null?.7:opt.az,d=(opt.dist||1)*rad/Math.sin((opt.fov||26)*Math.PI/360)*1.04;if(opt.fitW){var tv=Math.tan((opt.fov||26)*Math.PI/360),th=tv*(w/h);d=Math.max(sz.x*.54/th,sz.z*.95/tv,(sz.y*.95+sz.z*.45)/tv*.62)*(opt.fitW)}
  cam.position.set(c.x+Math.sin(az)*Math.cos(el)*d,c.y+Math.sin(el)*d,c.z+Math.cos(az)*Math.cos(el)*d);cam.lookAt(c.x+(opt.ox||0),c.y+(opt.oy||0),c.z);
  window.__CAMD={p:cam.position.toArray(),t:[c.x+(opt.ox||0),c.y+(opt.oy||0),c.z],fov:cam.fov,asp:w/h};R.setSize(w,h,false);R.render(sc,cam);var url;try{url=R.domElement.toDataURL(opt.webp?'image/webp':'image/png',.92)}catch(e){url=''}
  sc.traverse(function(o){if(o.geometry)o.geometry.dispose()});return url}
function build(k,l){var f=MODEL[k]||MODEL.chip;var c=ledHex(l);return f(k==='led'?c:k==='btn'?btnHex(l):k==='esp8266'?'esp8266':l)}
var LEDC={vermelh:0xef2b2b,verde:0x22c55e,amarel:0xffc800,azul:0x2f6bff,branc:0xf0f0f0,laranj:0xff8a1f};
function ledHex(l){l=(l||'').toLowerCase();for(var k in LEDC)if(l.indexOf(k)>-1)return LEDC[k];return 0xef2b2b}
function btnHex(l){l=(l||'').toLowerCase();if(/verde/.test(l))return 0x22a652;if(/azul/.test(l))return 0x2f6bff;if(/amarel/.test(l))return 0xf5c400;return 0xe0262e}
function key(k,l){return k==='led'?'led'+ledHex(l):k==='btn'?'btn'+btnHex(l):k==='esp'&&/8266|d1|wemos/i.test(l||'')?'esp8266':k}
var ROT={led:.5,btn:.5,esp:.9,esp8266:.9,proto:.4,wire:.2,usb:.3};
function sprite(k,l,sz){sz=sz||192;if(!init())return '';var kk=key(k,l),id=kk+'_'+sz;if(CACHE[id])return CACHE[id];
  var g;try{g=build(kk==='esp8266'?'esp8266':k,kk==='esp8266'?'esp8266':l)}catch(e){g=MODEL.chip()}
  if(k==='esp'||k==='esp8266'){g=(kk==='esp8266'?MODEL.esp('esp8266'):MODEL.esp('esp32'))}
  var w=new T.Group();w.add(g);w.rotation.y=(ROT[kk]!=null?ROT[kk]:ROT[k]!=null?ROT[k]:.6)+(k==='esp'?0:0);
  var url=scene(w,sz,sz,{el:.62,az:.55,fov:24,shadow:.3});return CACHE[id]=url}
/* ---------- capa: placa + protoboard + peças + fios ---------- */
var COVC={},HEROI={},HERO_ON=''.split(' ');
function heroLoad(th,cb){if(HERO_ON.indexOf(th)<0)return cb();var h=HEROI[th];if(h&&h.ok)return cb();if(h&&h.bad)return cb();
  if(!h){h=HEROI[th]={cbs:[]};var im=new Image();im.onload=function(){h.im=im;h.ok=1;var c=h.cbs;h.cbs=[];c.forEach(function(f){f()})};im.onerror=function(){h.bad=1;var c=h.cbs;h.cbs=[];c.forEach(function(f){f()})};im.src='img/hero/'+th+'.webp'}
  h.cbs.push(cb)}
function heroSprite(th){var h=HEROI[th];if(!h||!h.ok)return null;var t=new T.Texture(h.im);t.encoding=T.sRGBEncoding;t.anisotropy=4;t.needsUpdate=true;
  var sp=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}));return sp}
var SX={1:[30],2:[14,46],3:[2,30,58],4:[-4,18,42,64],5:[-8,10,30,50,68]};
var BIGK={oled:1,tm:1,us:1,rfid:1,servo:1,rele:1,ws:1,gps:1,motor:1,mpu:1,esp:1,sens:1,chip:1,temp:1,bat:1,psu:1,misc:1,phone:1,plate:1,card:1,sd:1,mic:1,pot:1,cap:1,ir:1};
function cover(parts,placa,w,h,seed,th){if(!init())return '';var hs=HEROI[th]&&HEROI[th].ok?'H':'';var id=hs+th+'|'+parts.map(function(p){return key(p[0],p[1])}).join(',')+'|'+placa+'|'+w+'x'+h;if(COVC[id])return COVC[id];
  var root=new T.Group();
  var eb=placa==='esp8266'?MODEL.esp('esp8266'):MODEL.esp('esp32');eb.scale.setScalar(placa==='esp8266'?1.9:1.45);eb.position.set(-60,2.5,2);eb.rotation.y=.22;root.add(eb);
  var wc=[0xf43f5e,0x22d3ee,0xfacc15,0xa3e635,0xc084fc,0xfb923c],used=[];
  var hsp=hs?heroSprite(th):null;if(hsp){hsp.scale.set(60,60,1);hsp.position.set(34+((seed||0)%5-2)*1.5,29,-16);root.add(hsp)}
  var CT_=window.__CURT||'';if(/celular|p[áa]gina|web|wi-?fi|painel|app\b|telegram|bluetooth|ble\b|bloqueador|rede|servidor|mqtt|nuvem|pilhas/i.test(CT_)){var ph=MODEL.phone();ph.scale.setScalar(1.25);ph.rotation.set(0,.25,0);ph.position.set(36,0,-12);root.add(ph)}
  var pr=!hsp&&th==='dice'&&PR[th]?PR[th]():null;if(pr){var ps=th==='car'||th==='arm'||th==='pad'?1.05:th==='dice'?1.6:1.2;pr.scale.setScalar(ps);pr.position.set(32+((seed||0)%5-2)*2.2,0,-16);pr.rotation.y=-.55+((seed||0)%7)*.13;root.add(pr)}
  TMTXT=th==='dice'?'  5 ':th==='trophy'?'03:02':'12:34';
  var PP=parts.filter(function(p){return p[0]!=='proto'&&p[0]!=='wire'}).slice(0,5),SLT=SX[PP.length]||[];
  PP.forEach(function(p,i){var kk=p[0];var m;try{m=(kk==='resist')?MODEL.resist():build(kk,p[1])}catch(e){m=MODEL.chip()}
    var sc=(PP.length<=2?1.35:PP.length===3?1.2:1.0)*1.25*(th&&PR[th]?1:1.3);if(BIGK[kk]||kk==='servo')sc*=.8;if(PP.length>=2&&(kk==='servo'||kk==='rele'||kk==='motor'))sc*=.8;if(kk==='ws')sc*=.7;if(kk==='motor'||kk==='bat')sc*=.8;sc=Math.min(sc,1.3);
    m.scale.multiplyScalar(sc);var x=SLT[i],z=19;m.position.set(x+(m.position.x||0),(m.position.y||0),z);m.rotation.y=(i%2?-.12:.1);root.add(m);used.push([x,z,(kk==='oled'||kk==='servo'||kk==='rele'||kk==='ws'||kk==='us'||kk==='gps'||kk==='motor')?15:8])});
  root.updateMatrixWorld(true);var big=placa!=='esp8266',nP=big?19:8,L=big?52:34.5,W=big?28:25.6,PL=big?-L/2+7.8:-L/2+6.5,ids=[2,4,6,8,10,12,14,16];
  used.forEach(function(u,i){var pin=eb.localToWorld(new T.Vector3(W/2-1.27,5.5,PL+Math.min(nP-1,ids[i])*2.54)),px=u[0],pz=u[1],pc=wc[i%6];
    var cu=new T.CatmullRomCurve3([pin,new T.Vector3(pin.x+10,pin.y+13+i%3*2,pin.z*.6+pz*.4),new T.Vector3(px-5,14+i%3*2,pz),new T.Vector3(px,7.4,pz)]);
    add(root,new T.TubeGeometry(cu,48,.95,10),M(pc,.3),0,0,0);
    add(root,new T.SphereGeometry(1.3,10,8),M(pc,.3),px,7.4,pz);
    add(root,new T.SphereGeometry(1.25,10,8),M(pc,.3),pin.x,pin.y,pin.z)});
  window.__ROOT=root;var url=scene(root,w,h,{el:1.05,az:.06,fov:28,shadow:.25,fitW:.58,webp:true,oy:-2});return COVC[id]=url}

/* ---------- cena fiel ao projeto (para render no Blender) ---------- */
var MAPK=[[/ina3221|ina219|ina226/i,'ina'],[/reed|magn[ée]tico/i,'reed'],[/\bpir\b|hc-sr501/i,'pir'],[/umidade (de )?solo|sensor de solo/i,'soil'],[/chuva/i,'rain'],[/(^|\s)[íi]m[ãa]/i,'magnet'],[/l298|tb6612/i,'l298'],[/ponte h|l9110/i,'hbr'],[/ntc|termistor/i,'ntc'],[/c[ée]lula de carga/i,'cell'],[/hx711/i,'hx'],[/ds3231|rtc/i,'rtc'],[/laser/i,'laser'],[/controle remoto/i,'remote'],[/chassi/i,'chassi'],[/bme280|bmp280|vl53|max30102|bh1750|tcs34725|acs712|scd4|tds|a3144|hall|ld2410|pzem|mpx|tcrt|seguidor/i,'brk']];
var SKIPM=/esp32|esp8266|esp-?32|wemos|nodemcu|protoboard|jumper|cabo|\bfios?\b|usb|fonte|carregador|mult[ií]metro|software|conta |internet|roteador|notebook|computador|\bpc\b|impressora|solda|ferramenta|caixa|case|parafuso|fita|cola|chave|caixa|estrutura|arame|mangueira|frutas|lim[õo]es|pregos|objetos|recipiente|argola|polia|fio com|aro |lanterna|garrafa|papel|moeda|ferro/i;
function projParts(d){var A=window.ART,out=[];(d.mat||[]).forEach(function(m){var t=m.i||'';if(SKIPM.test(t)&&!/resistor/i.test(t))return;var q=Math.max(1,parseInt(m.q)||1);var k=A.pk(t);MAPK.some(function(r){if(r[0].test(t)){k=r[1];return true}});if(/pilha|bateria|18650|lipo|li-?ion/i.test(t)&&!/m[oó]dulo|carregador|tp4056/i.test(t))k=/9 ?v/i.test(t)?'bat9':/\baa\b|\baaa\b/i.test(t)?'batAA':'bat';
  if(k==='led'){var cs=[];['vermelh','verde','amarel','azul','branc','laranj'].forEach(function(c){if(t.toLowerCase().indexOf(c)>-1)cs.push(c)});if(cs.length>1){cs.forEach(function(c){out.push(['led',c])});return}}
  if(/resistor/i.test(t)){var c=Math.min(q,3);for(var i=0;i<c;i++)out.push(['resist',t]);return}
  var c2=Math.min(q,k==='led'||k==='btn'||k==='ldr'?4:2);for(var i2=0;i2<c2;i2++)out.push([k,t])});
  if(!out.some(function(o){return o[0]==='phone'})&&/celular|web|wi-?fi|rede|painel|navegador|ao vivo|app\b|telegram|bluetooth/i.test((d.t||'')+' '+(d.ensina||'')))out.push(['phone','']);
  return out.slice(0,9)}
function fidelScene(d){if(!init())return null;var root=new T.Group(),placa=(d.only==='8266')?'esp8266':'esp32',small=/C3 Super Mini|C3 Mini|supermini/i.test((d.placas||'')+' '+(d.t||''));
  var eb=placa==='esp8266'?MODEL.esp('esp8266'):MODEL.esp('esp32');var big=placa!=='esp8266',es=small?.42:1;eb.scale.setScalar(es);eb.rotation.y=Math.PI/2;eb.position.set(0,0,0);root.add(eb);
  var PP=projParts(d),items=[];
  PP.forEach(function(p){var kk=p[0],m;try{m=kk==='resist'?MODEL.resist():kk==='phone'?MODEL.phone((d.t||'').replace(/\s*\(.*$/,'').slice(0,60)):build(kk,p[1])}catch(e){m=MODEL.chip()}
    if(kk==='phone'){m.scale.setScalar(3.6)}m.updateMatrixWorld(true);var b=new T.Box3().setFromObject(m),sz=b.getSize(new T.Vector3());items.push({k:kk,m:m,w:sz.x,d:sz.z,cx:(b.min.x+b.max.x)/2,cz:(b.min.z+b.max.z)/2})});
  var ph=null;items=items.filter(function(i){if(i.k==='phone'){ph=i;return false}return true});
  items.sort(function(a,b){return b.d-a.d});
  // empacotamento em prateleiras: linhas de até RW mm, abaixo da placa
  var RW=Math.max(118,items.reduce(function(a,i){return a+i.w+9},0)/Math.ceil(items.length/4)),gap=9,rows=[],cur=[],cw=0;
  items.forEach(function(it){if(cw+it.w+gap>RW&&cur.length){rows.push(cur);cur=[];cw=0}cur.push(it);cw+=it.w+gap});if(cur.length)rows.push(cur);
  var z=(big?14:12.8)*es+20,pins=[];
  rows.forEach(function(r){var rd=Math.max.apply(null,r.map(function(i){return i.d})),tw=r.reduce(function(a,i){return a+i.w+gap},-gap),x=-tw/2+ (rows.length>1?0:0);z+=rd/2;
    r.forEach(function(it){var px=x+it.w/2;it.m.position.set(px-it.cx,it.m.position.y||0,z-it.cz);it.px=px;it.pz=z;root.add(it.m);x+=it.w+gap;pins.push(it)});z+=rd/2+14});
  if(ph){var b0=new T.Box3().setFromObject(root);ph.m.position.set(b0.max.x+ph.w/2+40-ph.cx,0,(b0.min.z+b0.max.z)/2-ph.cz+8);root.add(ph.m)}
  root.updateMatrixWorld(true);
  var nP=big?19:8,L=big?52:34.5,Wd=big?28:25.6,PL=big?-L/2+7.8:-L/2+6.5,wc=[0xe11d2a,0x1e88e5,0xf5b301,0x2e9d46,0x8e44ad,0xf57c00,0x111111,0xffffff,0x00acc1];
  var order=pins.slice().sort(function(a,b){return a.px-b.px}),span=Math.min(nP-1,(order.length-1)*2+2);
  order.forEach(function(it,i){var idx=order.length>1?Math.round(1+i*(nP-3)/(order.length-1)):Math.floor(nP/2);
    var pin=eb.localToWorld(new T.Vector3(-(Wd/2-1.27),5.5,PL+Math.min(nP-1,idx)*2.54)),top=it.m.position.y+Math.max(6,(function(){var b=new T.Box3().setFromObject(it.m);return Math.min(b.max.y,12)})());
    var cu=new T.CatmullRomCurve3([pin,new T.Vector3(pin.x,pin.y+6,pin.z+8),new T.Vector3((pin.x+it.px)/2,4.5,(pin.z+it.pz)/2-it.d/2*.6),new T.Vector3(it.px,2.6,it.pz-it.d/2+1.5)]),pc=wc[i%wc.length];
    add(root,new T.TubeGeometry(cu,40,.55,8),M(pc,.45),0,0,0)});
  root.updateMatrixWorld(true);var bb=new T.Box3().setFromObject(root);window.__ROOT=root;window.__PROD=0;window.__BBOX={min:bb.min.toArray(),max:bb.max.toArray()};return root}

/* ---------- modo produto: gabinete acabado (jogos e gadgets) ---------- */
var PRODRE=/jogo|dado|roleta|placar|genius|reflexo|rea[çc][ãa]o|sorteio|cobrinha|mem[óo]ria:|adivinha/i;
function rrect(w,d,r){var sh=new T.Shape(),x=-w/2,y=-d/2;sh.moveTo(x+r,y);sh.lineTo(x+w-r,y);sh.quadraticCurveTo(x+w,y,x+w,y+r);sh.lineTo(x+w,y+d-r);sh.quadraticCurveTo(x+w,y+d,x+w-r,y+d);sh.lineTo(x+r,y+d);sh.quadraticCurveTo(x,y+d,x,y+d-r);sh.lineTo(x,y+r);sh.quadraticCurveTo(x,y,x+r,y);return sh}
function rbox(g,w,h,d,r,mat,x,y,z){var geo=new T.ExtrudeGeometry(rrect(w,d,r),{depth:h,bevelEnabled:true,bevelThickness:1.6,bevelSize:1.6,bevelSegments:4,curveSegments:10});geo.rotateX(-Math.PI/2);geo.translate(0,0,0);var m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);m.castShadow=m.receiveShadow=true;g.add(m);return m}
var LCOL={vermelh:0xe0222e,verde:0x22b24c,amarel:0xf6c400,azul:0x1f6fe5,branc:0xf3f3f3,laranj:0xf57c00};
function ledCol(t,i){t=(t||'').toLowerCase();for(var k in LCOL)if(t.indexOf(k)>-1)return LCOL[k];return [0xe0222e,0x22b24c,0xf6c400,0x1f6fe5,0xf57c00,0xf3f3f3][i%6]}
function pipLed(g,x,y,z,c,r){cyl(g,r+2.2,r+2.6,2,M(0x1a1c20,.4,.3),x,y+1,z,0,0,32);var d=new T.Mesh(new T.SphereGeometry(r,28,16,0,Math.PI*2,0,Math.PI/2),M(c,.12,0,{emissive:c,emissiveIntensity:.55,transparent:true,opacity:.92}));d.position.set(x,y+2,z);d.castShadow=true;g.add(d)}
function arcBtn(g,x,y,z,c,r){cyl(g,r+3,r+4,3,M(0x15171b,.45,.3),x,y+1.5,z,0,0,36);cyl(g,r,r+.4,5.2,M(c,.18),x,y+5.4,z,0,0,36);var cap=new T.Mesh(new T.SphereGeometry(r,32,12,0,Math.PI*2,0,Math.PI/5),M(c,.15));cap.scale.y=.5;cap.position.set(x,y+8,z);cap.castShadow=true;g.add(cap)}
function fidelProduct(d){if(!init())return null;var root=new T.Group(),mat=d.mat||[],txt=(d.t||''),L=[],B=[],disp=null,buz=false,pot=false,mx=false,joy=false;
  mat.forEach(function(m){var t=m.i||'',q=Math.max(1,parseInt(m.q)||1),k=window.ART.pk(t);
    if(/esp32|esp8266|usb|cabo|resistor|fonte|jumper|protoboard/i.test(t)&&!/led/i.test(t))return;
    if(/led/i.test(t)&&!/matriz|max7219|display|tm1637/i.test(t)){var cs=[];['vermelh','verde','amarel','azul','branc','laranj'].forEach(function(c){if(t.toLowerCase().indexOf(c)>-1)cs.push(c)});if(cs.length>1)cs.forEach(function(c){L.push(ledCol(c,0))});else for(var i=0;i<Math.min(q,6);i++)L.push(ledCol(t,L.length));return}
    if(k==='btn'||/bot[ãa]o|touch|chave/i.test(t)){for(var j=0;j<Math.min(q,4);j++)B.push(1);return}
    if(k==='tm')disp='tm';else if(k==='oled'||/oled|lcd|display/i.test(t))disp=disp||'oled';else if(/max7219|matriz/i.test(t))mx=true;
    else if(k==='buz')buz=true;else if(k==='pot')pot=true;else if(/joystick/i.test(t))joy=true});
  var die=/dado/i.test(txt)&&L.length>=6,W=die?96:Math.max(128,28*Math.max(L.length,B.length)+34),D=die?96:(disp||mx?100:78),H=22;
  var pal=[[0x2f6bff],[0xff5a4e],[0x16b58a],[0xffb020],[0x8b5cf6]],pp=pal[(txt.length+mat.length)%5];
  rbox(root,W,H,D,12,M(pp[0],.38,.05),0,0,0);rbox(root,W-14,1.2,D-14,8,M(0x12141a,.35,.2),0,H+1.4,0);
  var y=H+2.6,z0=-D/2+24;
  if(die){var pips=[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]];pips.forEach(function(p,i){pipLed(root,p[0]*22,y,p[1]*22,i%2?0xf3f3f3:0xf3f3f3,7.5)});B.length&&arcBtn(root,0,y,D/2-9,0xe0222e,0)}
  else{
    if(disp==='tm'){var tm=MODEL.tm();tm.position.set(0,y,-D/2+22);tm.scale.setScalar(1.25);root.add(tm);z0=-D/2+52}
    else if(disp==='oled'){var o=MODEL.oled?MODEL.oled():MODEL.chip();o.position.set(0,y,-D/2+22);o.scale.setScalar(1.6);root.add(o);z0=-D/2+52}
    else if(mx){box(root,40,3,40,M(0x151821,.4),0,y+1.5,-D/2+30);for(var a=0;a<8;a++)for(var b=0;b<8;b++)if((a*3+b*5)%7<3)add(root,new T.SphereGeometry(1.8,10,8),M(0xff2a2a,.3,0,{emissive:0xff2020,emissiveIntensity:.9}),-14+b*4,y+3.2,-D/2+30-14+a*4);z0=-D/2+62}
    var n=L.length;if(n){var sp=Math.min(26,(W-30)/Math.max(n,1));L.forEach(function(c,i){pipLed(root,(i-(n-1)/2)*sp,y,z0,c,6.5)});z0+=22}
    var nb=B.length;if(nb){var cols=[0xe0222e,0x22b24c,0xf6c400,0x1f6fe5];var sp2=Math.min(30,(W-30)/nb);for(var i=0;i<nb;i++)arcBtn(root,(i-(nb-1)/2)*sp2,y,z0+4,nb>1&&L.length===nb?(L[i]||cols[i]):cols[i%4],10)}
    if(/setas|direcion/i.test(txt)&&!L.length&&!B.length&&!disp&&!mx&&!joy){box(root,16,6,52,M(0x2b2e34,.4),0,y+3,0);box(root,52,6,16,M(0x2b2e34,.4),0,y+3,0);[[0,-17],[0,17],[-17,0],[17,0]].forEach(function(p,i){cyl(root,3,3,1,M([0xe0222e,0x22b24c,0xf6c400,0x1f6fe5][i],.3),p[0],y+6.4,p[1],0,0,16)})}
    if(joy){cyl(root,12,13,2,M(0x15171b,.4),W/2-30,y+1,D/2-26,0,0,32);cyl(root,3,3,16,M(0x2b2e34,.4),W/2-30,y+9,D/2-26,0,0,16);var jb=new T.Mesh(new T.SphereGeometry(8,24,16),M(0xdd2222,.3));jb.position.set(W/2-30,y+18,D/2-26);jb.castShadow=true;root.add(jb)}
    if(pot){cyl(root,9,9,9,M(0xd6d9de,.25,.9),-W/2+26,y+4.5,D/2-24,0,0,32);box(root,1.6,1,8,M(0x222,.4),-W/2+26,y+9.3,D/2-27)}
  }
  if(buz)for(var i=0;i<7;i++)cyl(root,1,1,1,M(0x050505,.8),W/2-22+(i%3)*0,y+.2,-D/2+14+i*0,0,0,8);
  if(!L.length&&!B.length&&!disp&&!mx&&!joy&&!pot&&!/setas|direcion/i.test(txt)){pipLed(root,0,y,-4,0x1f6fe5,9);[14,22,30].forEach(function(r,i){var t=new T.Mesh(new T.TorusGeometry(r,1.1,8,40,Math.PI*.7),M(0x38bdf8,.3,0,{emissive:0x38bdf8,emissiveIntensity:.6}));t.rotation.x=-Math.PI/2;t.rotation.z=Math.PI*.65;t.position.set(0,y+.8,-4);root.add(t)})}
  box(root,5,9,9,M(0xb9bcc2,.3,.9),-W/2-3,H/2,8);var cu=new T.CatmullRomCurve3([new T.Vector3(-W/2-5,H/2,8),new T.Vector3(-W/2-18,H/2,8),new T.Vector3(-W/2-30,3,20),new T.Vector3(-W/2-48,2.5,26)]);add(root,new T.TubeGeometry(cu,30,2.2,10),M(0x16171a,.6),0,0,0);
  // pecas externas (sensores, modulos, motores...) em tamanho real, arrumadas na frente
  var SURF={led:1,btn:1,tm:1,oled:1,buz:1,pot:1,resist:1},ex=[],ph=null;
  projParts(d).forEach(function(p){if(SURF[p[0]]||/max7219|matriz|joystick/i.test(p[1]||''))return;var m;try{m=p[0]==='phone'?MODEL.phone((d.t||'').replace(/\s*\(.*$/,'').slice(0,60)):build(p[0],p[1])}catch(e){return}m.updateMatrixWorld(true);var bx=new T.Box3().setFromObject(m),sz=bx.getSize(new T.Vector3()),it={k:p[0],m:m,w:sz.x,d:sz.z,cx:(bx.min.x+bx.max.x)/2,cz:(bx.min.z+bx.max.z)/2};if(p[0]==='phone')ph=it;else ex.push(it)});
  if(ph){ph.m.position.set(W/2+ph.w/2+34-ph.cx,0,0-ph.cz);root.add(ph.m)}
  var rows=[],cur=[],cw=0,GP=10,RW=Math.max(W+40,120);ex.forEach(function(it){if(cw+it.w+GP>RW&&cur.length){rows.push(cur);cur=[];cw=0}cur.push(it);cw+=it.w+GP});if(cur.length)rows.push(cur);
  var zz=D/2+34;rows.forEach(function(r){var rd=Math.max.apply(null,r.map(function(i){return i.d})),tw=r.reduce(function(q,i){return q+i.w+GP},-GP),xx=-tw/2;zz+=rd/2;r.forEach(function(it){var px=xx+it.w/2;it.m.position.set(px-it.cx,0,zz-it.cz);root.add(it.m);
    var c1=new T.Vector3(Math.max(-W/2+14,Math.min(W/2-14,px*.5)),H*.6,D/2+2),cv=new T.CatmullRomCurve3([c1,new T.Vector3(c1.x,H*.5,D/2+14),new T.Vector3(px,3,zz-it.d/2-14),new T.Vector3(px,3,zz-it.d/2+2)]);add(root,new T.TubeGeometry(cv,30,1.3,8),M([0xe0222e,0x1f6fe5,0xf6c400,0x22b24c][ex.indexOf(it)%4],.4),0,0,0);xx+=it.w+GP});zz+=rd/2+14});
  root.updateMatrixWorld(true);var bb=new T.Box3().setFromObject(root);window.__ROOT=root;window.__PROD=1;window.__BBOX={min:bb.min.toArray(),max:bb.max.toArray()};return root}
function fidelAuto(d){return fidelProduct(d)}
/* ---------- hidratação: troca os desenhos 2D por renders 3D ---------- */
function mixW(hex,t){var n=parseInt((hex||'#f59e0b').replace('#',''),16),r=n>>16&255,g=n>>8&255,b=n&255;function m(c){return Math.round(c*t+255*(1-t))}return '#'+[m(r),m(g),m(b)].map(function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
function lightBg(pw){var pc=(window.ART&&window.ART.PWC&&window.ART.PWC[pw])||'#f59e0b';return '<svg viewBox="0 0 820 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração do projeto"><defs><radialGradient id="lbg" cx=".62" cy=".42" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="'+mixW(pc,.07)+'"/><stop offset="1" stop-color="'+mixW(pc,.18)+'"/></radialGradient></defs><rect width="820" height="340" fill="url(#lbg)"/>'}
function matBg(){var g='',i;for(i=0;i<=820;i+=41)g+='M'+i+' 0V340';for(i=0;i<=340;i+=41)g+='M0 '+i+'H820';var m='';for(i=0;i<=820;i+=205)m+='M'+i+' 0V340';for(i=0;i<=340;i+=205)m+='M0 '+i+'H820';return '<svg viewBox="0 0 820 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração do projeto"><defs><radialGradient id="mbg" cx=".55" cy=".4" r=".9"><stop offset="0" stop-color="#2f8a5c"/><stop offset=".65" stop-color="#1f6f47"/><stop offset="1" stop-color="#155538"/></radialGradient><clipPath id="mcl"><rect width="820" height="340"/></clipPath></defs><rect width="820" height="340" fill="url(#mbg)"/><g clip-path="url(#mcl)"><g transform="rotate(-6 410 170) scale(1.15) translate(-60 -25)"><path d="'+g+'" stroke="#e9fff2" stroke-opacity=".22" stroke-width="1"/><path d="'+m+'" stroke="#e9fff2" stroke-opacity=".45" stroke-width="1.6"/><path d="M0 0L820 820M820 0L0 820M-300 0L520 820M300 0L1120 820M0 340L340 0M200 340L540 0" stroke="#e9fff2" stroke-opacity=".3" stroke-width="1.2"/></g></g><rect width="820" height="340" fill="url(#mbg)" opacity=".18"/>'}
var PO={1050:[['chip','INA3221'],['bat','']],1051:[['chip','ESP32-C3 Super Mini']],1052:[['resist','1k'],['resist','2k'],['us','HC-SR04']]};
function img(u,w,h,x,y){return '<image href="'+u+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>'}
function hydrate(root,d,n){var A=window.ART;if(!A||!init())return;root=root||document;
  try{var cv=root.querySelector&&root.querySelector('.cvf');if(cv&&d&&!cv.getAttribute('data-3d')&&!cv.querySelector('.fzcover')){window.__CURT=d.t||'';var full=A.cover(d,n),cp=A.CP[n];if(cp&&PO[n])cp.parts=PO[n];var th0=cp?theme(d,cp.parts):'';if(cp&&HERO_ON.indexOf(th0)>-1&&!HEROI[th0]){heroLoad(th0,function(){hydrate(root,d,n)});cp=null}
    if(cp&&full.indexOf('<!--P-->')>-1){var ps=cp.parts.map(function(p){return [p[0],p[1]]}),u=cover(ps,/8266/.test(cp.plc)?'esp8266':'esp32',1640,680,n,theme(d,cp.parts));
      if(u){cv.innerHTML=matBg()+img(u,820,340,0,0)+'</svg>';cv.setAttribute('data-3d','1')}}}}catch(e){}
  try{var cv2=root.querySelector&&root.querySelector('.cvf');if(cv2&&d&&n&&!cv2.getAttribute('data-ai')&&!cv2.querySelector('.fzcover')){var im2=new Image();im2.onload=function(){cv2.setAttribute('data-ai','1');cv2.setAttribute('data-3d','1');cv2.innerHTML='<svg viewBox="0 0 820 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração do projeto"><image href="img/cover/'+n+'.webp" width="820" height="340" preserveAspectRatio="xMidYMid slice"/></svg>'};im2.src='img/cover/'+n+'.webp'}}catch(e){}
  try{root.querySelectorAll('.pci[data-k]:not([data-3d])').forEach(function(el){var u=sprite(el.getAttribute('data-k'),el.getAttribute('data-l'),96);if(u){el.innerHTML='<img src="'+u+'" width="38" height="38" alt="" style="display:block;width:100%;height:100%;object-fit:contain">';el.setAttribute('data-3d','1')}})}catch(e){}
  try{root.querySelectorAll('.ic3').forEach(function(g){if(g.getAttribute('data-3d'))return;var u=sprite(g.getAttribute('data-k'),g.getAttribute('data-l'),128),x=+g.getAttribute('data-x'),y=+g.getAttribute('data-y');if(u){g.innerHTML=img(u,84,84,x-42,y-42);g.setAttribute('data-3d','1')}})}catch(e){}
  try{root.querySelectorAll('.ti.thb svg[data-k]').forEach(function(sv){var p=sv.parentNode;if(!p||p.getAttribute('data-3d'))return;var u=sprite(sv.getAttribute('data-k'),sv.getAttribute('data-l'),96);if(u){p.setAttribute('data-3d','1');sv.querySelectorAll(':scope > g').forEach(function(g){g.style.display='none'});p.insertAdjacentHTML('beforeend','<img src="'+u+'" alt="" style="position:absolute;inset:2px;width:calc(100% - 4px);height:calc(100% - 4px);object-fit:contain;z-index:1">')}})}catch(e){}
}
function lazy(root,d,n){if(!ok())return;var run=function(){try{hydrate(root,d,n)}catch(e){}};if(window.requestIdleCallback)requestIdleCallback(run,{timeout:400});else setTimeout(run,30)}
function propSprite(k,sz){if(!init())return '';var w=new T.Group(),g=PR[k]();w.add(g);w.rotation.y=-.5;return scene(w,sz,sz,{el:.55,az:.5,fov:24,shadow:.3})}
window.ART3={heroLoad:heroLoad,propSprite:propSprite,theme:theme,PR:PR,ok:ok,init:init,sprite:sprite,cover:cover,MODEL:MODEL,key:key,hydrate:hydrate,lazy:lazy,fidelScene:fidelScene,fidelProduct:fidelProduct,fidelAuto:fidelAuto};

})();
