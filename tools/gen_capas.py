#!/usr/bin/env python3
"""Gera as capas do Dossiê ESP32 com o Gemini (modelo de imagem), uma por projeto.
Uso: GEMINI_API_KEY=... python3 gen_capas.py [--de 1] [--ate 1052] [--max 150] [--modelo gemini-2.5-flash-image]
Só gera o que ainda não existe em assets/www/img/cover/<n>.webp (pode rodar de novo sem refazer)."""
import os, sys, json, time, base64, re, io, subprocess, argparse, urllib.request, urllib.error
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
WWW = os.path.join(AQUI, '..', 'app', 'src', 'main', 'assets', 'www')
OUT = os.path.join(WWW, 'img', 'cover')
REF = os.path.join(AQUI, 'ref_estilo.jpg')

def projetos():
    js = """global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));
    const P=window.PDATA,o=[];for(const k of Object.keys(P)){const p=P[k];o.push({n:p.n,t:p.t,placas:p.placas,only:p.only||'',
    mat:(p.mat||[]).map(m=>m.i+(m.q&&m.q!='1'?' (x'+m.q+')':'')),ensina:p.ensina||''})}console.log(JSON.stringify(o))"""
    r = subprocess.run(['node', '-e', js, os.path.join(WWW, 'data.js')], capture_output=True, text=True, check=True)
    return json.loads(r.stdout)

GENERICOS = re.compile(r'cabo|jumper|protoboard|fio|usb de dados|fonte usb|resistor', re.I)

def placa(p):
    t = p['placas']
    if p['only'] == '8266': return 'placa Wemos D1 Mini (ESP8266), azul'
    if 'C3' in t: return 'placa ESP32-C3 Super Mini (minúscula, USB-C)'
    if 'S3' in t and 'CAM' not in t: return 'placa ESP32-S3 DevKit'
    if 'CAM' in t: return 'módulo ESP32-CAM'
    return 'placa ESP32 DevKit preta (módulo ESP-WROOM-32 com escudo metálico)'

def prompt(p):
    comp = [m for m in p['mat'] if not GENERICOS.search(m) and not re.search(r'esp32|esp8266|wemos', m, re.I)]
    lista = '; '.join(comp[:6]) or 'apenas a placa'
    return (
        "Gere a CAPA de um projeto de eletrônica, imagem horizontal 21:9, no MESMO ESTILO da imagem de referência anexa: "
        "render 3D fotorrealista, vista de cima levemente inclinada, objetos sobre um tapete de corte verde com grade branca "
        "(grid de pontas e linhas diagonais), iluminação suave de estúdio, sombras macias, cores vivas e limpas.\n"
        f"Projeto: \"{p['t']}\".\n"
        f"Mostre a {placa(p)} grande e bem visível, e ligue a ela com fios coloridos finos e realistas os componentes reais deste projeto: {lista}. "
        "Cada componente deve parecer o objeto real (módulos com placa, sensores, LEDs, botões, displays, motores etc.), em escala coerente, "
        "sem se sobrepor, com a composição centralizada e preenchendo bem a imagem.\n"
        "Se o projeto envolve celular, página web ou painel, mostre um smartphone deitado na mesa com uma tela de interface limpa "
        "com mostradores ou números que representem o dado do projeto (como na referência, com mostradores e valores grandes). "
        "Se envolve display ou medidor, mostre um valor legível em destaque.\n"
        "NÃO escreva textos longos, logotipos de marcas, marcas d'água nem pessoas. No máximo números e rótulos curtos."
    )

def prompt_en(p):
    comp = [m for m in p['mat'] if not GENERICOS.search(m) and not re.search(r'esp32|esp8266|wemos', m, re.I)]
    placa_en = ('Wemos D1 Mini ESP8266 blue board' if p['only'] == '8266' else 'ESP32 DevKit black development board with metal shielded WROOM module')
    return (f"photorealistic 3D render, top-down slightly angled view, electronics project on a green cutting mat with white grid lines, soft studio lighting, "
            f"clean vivid colors, large {placa_en} in the center connected with thin colorful jumper wires to real electronic components: "
            f"{', '.join(comp[:5]) or 'a small sensor module'}. Project: {p['t']}. "
            "If it involves a phone or web dashboard, a smartphone lying on the mat showing gauges and numbers. no people, no logos, no watermark, minimal text")

def png_de_url(url, cab=None, corpo=None, timeout=240):
    req = urllib.request.Request(url, corpo, cab or {})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()

def gerar(prov, p, chave, modelo, ref):
    if prov == 'gemini':
        return chamar(chave, modelo, prompt(p), ref)
    q = prompt_en(p)
    if prov == 'pollinations':
        import urllib.parse
        seed = p['n'] * 7 + 3
        u = 'https://image.pollinations.ai/prompt/' + urllib.parse.quote(q) + f'?width=1024&height=432&model=flux&nologo=true&seed={seed}'
        return png_de_url(u)
    if prov == 'hf':
        corpo = json.dumps({'inputs': q, 'parameters': {'width': 1024, 'height': 432}}).encode()
        return png_de_url('https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell',
                          {'Authorization': 'Bearer ' + chave, 'Content-Type': 'application/json'}, corpo)
    if prov == 'cloudflare':
        conta = os.environ.get('CF_ACCOUNT_ID', '')
        corpo = json.dumps({'prompt': q, 'steps': 6}).encode()
        r = json.loads(png_de_url(f'https://api.cloudflare.com/client/v4/accounts/{conta}/ai/run/@cf/black-forest-labs/flux-1-schnell',
                                  {'Authorization': 'Bearer ' + chave, 'Content-Type': 'application/json'}, corpo))
        return base64.b64decode(r['result']['image'])
    raise SystemExit('provedor desconhecido')

def chamar(chave, modelo, texto, ref_b64):
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{modelo}:generateContent'
    corpo = {
        'contents': [{'parts': [{'text': texto}, {'inline_data': {'mime_type': 'image/jpeg', 'data': ref_b64}}]}],
        'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': '21:9'}},
    }
    req = urllib.request.Request(url, json.dumps(corpo).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': chave})
    with urllib.request.urlopen(req, timeout=180) as r:
        d = json.loads(r.read())
    for c in d.get('candidates', []):
        for part in c.get('content', {}).get('parts', []):
            im = part.get('inlineData') or part.get('inline_data')
            if im: return base64.b64decode(im['data'])
    raise RuntimeError('sem imagem na resposta: ' + json.dumps(d)[:300])

def salvar(png, n):
    im = Image.open(io.BytesIO(png)).convert('RGB')
    alvo = 820 / 340
    w, h = im.size
    if w / h > alvo:  # corta lados
        nw = int(h * alvo); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / alvo); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    im = im.resize((1230, 510), Image.LANCZOS)
    im.save(os.path.join(OUT, f'{n}.webp'), 'WEBP', quality=82, method=6)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--de', type=int, default=1); ap.add_argument('--ate', type=int, default=99999)
    ap.add_argument('--max', type=int, default=150); ap.add_argument('--modelo', default='gemini-2.5-flash-image')
    ap.add_argument('--pausa', type=float, default=-1); ap.add_argument('--provedor', default='gemini', choices=['gemini','pollinations','hf','cloudflare'])
    a = ap.parse_args()
    chave = {'gemini': os.environ.get('GEMINI_API_KEY'), 'hf': os.environ.get('HF_TOKEN'), 'cloudflare': os.environ.get('CF_API_TOKEN'), 'pollinations': 'sem-chave'}[a.provedor]
    if not chave: sys.exit('Falta a chave/token do provedor ' + a.provedor)
    if a.pausa < 0: a.pausa = 16.0 if a.provedor == 'pollinations' else 4.0
    os.makedirs(OUT, exist_ok=True)
    ref = base64.b64encode(open(REF, 'rb').read()).decode()
    feitos = falhas = 0
    for p in projetos():
        n = p['n']
        if n < a.de or n > a.ate or os.path.exists(os.path.join(OUT, f'{n}.webp')): continue
        if feitos >= a.max: break
        for t in range(4):
            try:
                salvar(gerar(a.provedor, p, chave, a.modelo, ref), n); feitos += 1
                print(f'ok {n} {p["t"][:50]}', flush=True); break
            except urllib.error.HTTPError as e:
                msg = e.read().decode()[:200]; print(f'erro {n} http {e.code} {msg}', flush=True)
                if e.code in (401, 403): sys.exit('Chave sem permissão para este modelo.')
                time.sleep(20 * (t + 1))
            except Exception as e:
                print(f'erro {n} {e}', flush=True); time.sleep(10 * (t + 1))
        else:
            falhas += 1
        time.sleep(a.pausa)
    print(f'feitos={feitos} falhas={falhas}')

if __name__ == '__main__': main()
