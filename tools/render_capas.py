#!/usr/bin/env python3
"""Renderiza as capas (Blender Cycles, fundo branco, pecas em escala real).
uso: render_capas.py --de 1 --ate 90 [--amostras 24]  -> assets/www/img/cover/<n>.webp"""
import argparse,json,math,os,subprocess,sys,threading,http.server,functools,tempfile
from PIL import Image
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--de',type=int,default=1);ap.add_argument('--ate',type=int,default=9999);ap.add_argument('--amostras',type=int,default=24);ap.add_argument('--refazer',action='store_true');ap.add_argument('--so-produtos',action='store_true')
a=ap.parse_args()
H=os.path.dirname(os.path.abspath(__file__));WWW=os.path.join(H,'..','app','src','main','assets','www');OUT=os.path.join(WWW,'img','cover');os.makedirs(OUT,exist_ok=True)
JS="""()=>{const T=window.THREE;const R=window.__ROOT;R.updateMatrixWorld(true);const out=[];
R.traverse(o=>{if(!o.isMesh)return;const g=o.geometry;const mats=Array.isArray(o.material)?o.material:[o.material];
 const m=mats.map(x=>{let img=null;if(x.map&&x.map.image&&x.map.image.toDataURL){try{img=x.map.image.toDataURL('image/png')}catch(e){}}
  return {c:x.color?x.color.getHex():16777215,r:x.roughness==null?.5:x.roughness,m:x.metalness||0,e:x.emissive?x.emissive.getHex():0,ei:x.emissiveIntensity||0,t:!!x.transparent,o:x.opacity==null?1:x.opacity,img,sh:x.type==='ShadowMaterial'}});
 if(m[0].sh)return;
 const pos=Array.from(g.attributes.position.array),nor=g.attributes.normal?Array.from(g.attributes.normal.array):null,uv=g.attributes.uv?Array.from(g.attributes.uv.array):null,idx=g.index?Array.from(g.index.array):null;
 out.push({mw:Array.from(o.matrixWorld.elements),pos,nor,uv,idx,m,groups:g.groups.map(q=>[q.start,q.count,q.materialIndex])})});
return {meshes:out,cam:window.__CAMD}}"""
hd=functools.partial(http.server.SimpleHTTPRequestHandler,directory=WWW)
class Q(http.server.ThreadingHTTPServer):
    pass
hd.func.log_message=lambda *x:None
srv=Q(('127.0.0.1',8765),hd);threading.Thread(target=srv.serve_forever,daemon=True).start()
tmp=tempfile.mkdtemp()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or None,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':412,'height':330});pg.goto('http://127.0.0.1:8765/index.html')
    pg.evaluate("localStorage.setItem('dossie.v2',JSON.stringify({chip:'esp32',onb:1}))");pg.reload();pg.wait_for_timeout(2500)
    ns=sorted(int(k) for k in pg.evaluate("Object.keys(window.PDATA)") if a.de<=int(k)<=a.ate)
    if a.so_produtos:
        ns=[n for n in ns if pg.evaluate("(n)=>/jogo|dado|roleta|placar|genius|reflexo|rea[çc][ãa]o|sorteio|cobrinha|mem[óo]ria:|adivinha/i.test(window.PDATA[n].t)",n)]
    for n in ns:
        dst=os.path.join(OUT,'%d.webp'%n)
        if os.path.exists(dst) and not a.refazer: continue
        try:
            pg.evaluate("window.APP.go({t:'p',n:%d},false)"%n);pg.wait_for_timeout(1200)
            pg.evaluate("(n)=>{window.ART3.fidelAuto(window.PDATA[n])}",n)
            d=pg.evaluate(JS);bb=pg.evaluate("window.__BBOX")
            mn,mx=bb['min'],bb['max'];cx=(mn[0]+mx[0])/2;cz=(mn[2]+mx[2])/2;W=mx[0]-mn[0];Dp=mx[2]-mn[2];el=math.radians(50 if pg.evaluate('!!window.__PROD') else 62);fov=28;asp=1230/510
            ext=max((Dp*math.sin(el)+30*math.cos(el))*1.3,W/asp*1.55);dist=ext/2/math.tan(math.radians(fov/2))
            d['cam']={'p':[cx,dist*math.sin(el),cz+dist*math.cos(el)],'t':[cx,0,cz],'fov':fov,'asp':asp}
            json.dump(d,open(os.path.join(tmp,'scene_%d.json'%n),'w'))
            png=os.path.join(tmp,'%d.png'%n)
            subprocess.run([sys.executable,os.path.join(H,'blender_cena.py'),str(n),png,str(a.amostras),tmp],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            Image.open(png).convert('RGB').save(dst,'WEBP',quality=84)
            os.remove(png);os.remove(os.path.join(tmp,'scene_%d.json'%n));print('ok',n,flush=True)
        except Exception as e:
            print('falhou',n,e,flush=True)
    b.close()
