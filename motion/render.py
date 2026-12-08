"""python motion/render.py dia.json salida/"""
import sys,json,base64,pathlib,subprocess,wave,numpy as np
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).parent; F=R.parent/'node_modules/@fontsource'
def face(n,p,w): return f"@font-face{{font-family:{n};font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((F/p).read_bytes()).decode()})}}"
css=face('An','anton/files/anton-latin-400-normal.woff2',400)+face('Ar','archivo/files/archivo-latin-500-normal.woff2',500)+face('Mo','jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2',500)
def audio(dur,path,cuts):
    sr=44100;t=np.arange(int(dur*sr))/sr;a=np.zeros_like(t);beat=60/112;rng=np.random.default_rng(1)
    def add(at,s):
        i=int(at*sr);n=min(len(s),len(a)-i)
        if n>0:a[i:i+n]+=s[:n]
    x=np.arange(int(.3*sr))/sr
    for k in range(int(dur/(beat/2))):
        at=k*beat/2
        if k%2==0:add(at,.7*np.sin(2*np.pi*(48*x+90*(1-np.exp(-x*30))/30))*np.exp(-x*12))
        else:add(at,.09*rng.standard_normal(len(x))*np.exp(-x*60))
        add(at,.13*np.sin(2*np.pi*[55,55,65.4,49][(k//8)%4]*2*x)*np.exp(-x*8))
    y=np.arange(int(.35*sr))/sr
    for c in cuts:add(c-.25,.22*rng.standard_normal(len(y))*np.sin(np.pi*y/.35)**3)
    a*=np.minimum(1,(dur-t)/.5);a=np.int16(np.clip(a,-1,1)*30000)
    with wave.open(path,'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes(a.tobytes())
def generar(spec,salida):
    D=json.loads(pathlib.Path(spec).read_text());out=pathlib.Path(salida);out.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as p:
        b=p.chromium.launch()
        for nombre,pieza in D.items():
            g=b.new_page(viewport={'width':1080,'height':1920})
            g.set_content(f'<meta charset=utf-8><style>{css}body{{margin:0}}</style><canvas id=c></canvas>')
            g.evaluate("Promise.all(['400 40px An','500 40px Ar','500 40px Mo'].map(f=>document.fonts.load(f)))")
            g.evaluate("d=>{window.D=d}",pieza);g.add_script_tag(content=(R/'engine.js').read_text())
            jpg=lambda js:base64.b64decode(g.evaluate(js+";c.toDataURL('image/jpeg',.93)").split(',')[1])
            if pieza['formato']=='reel':
                dur=g.evaluate('DUR');audio(dur,'/tmp/a.wav',[3.3*k for k in range(1,len(pieza['slides']))])
                ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-i','-','-i','/tmp/a.wav','-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-shortest','-movflags','+faststart',str(out/f'{nombre}.mp4')],stdin=subprocess.PIPE)
                for n in range(int(dur*30)):ff.stdin.write(jpg(f"draw({n/30})"))
                ff.stdin.close();ff.wait()
            else:
                for i in range(len(pieza['slides'])):(out/f'{nombre}-{i+1}.jpg').write_bytes(jpg(f"still({i})"))
            g.close()
        b.close()
generar(sys.argv[1],sys.argv[2])
