"""python motion/render.py salida/FECHA/dia.json salida/FECHA/
dia.json = {"nombre": {"formato":"carrusel|historia|reel","pasos":[...],"escenas":[...]}, ...}"""
import sys,json,base64,pathlib,subprocess
from playwright.sync_api import sync_playwright
import audio
R=pathlib.Path(__file__).resolve().parent;ROOT=R.parent;F=ROOT/'node_modules/@fontsource'
css=''.join(f"@font-face{{font-family:{n};font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((F/p).read_bytes()).decode()})}}" for n,p,w in [('An','anton/files/anton-latin-400-normal.woff2',400),('Ar','archivo/files/archivo-latin-500-normal.woff2',500),('Mo','jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2',500),('Se','dm-serif-display/files/dm-serif-display-latin-400-normal.woff2',400),('Sg','space-grotesk/files/space-grotesk-latin-700-normal.woff2',700),('Ca','caveat/files/caveat-latin-700-normal.woff2',700),('Ru','rubik-mono-one/files/rubik-mono-one-latin-400-normal.woff2',400)])
subprocess.run(['npx','esbuild',str(R/'motor.js'),'--bundle','--format=iife','--outfile=/tmp/motor.js','--log-level=error'],check=True,cwd=ROOT)
datos=json.loads(pathlib.Path(sys.argv[1]).read_text());out=pathlib.Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for nombre,pieza in datos.items():
        g=b.new_page();errores=[];g.on('pageerror',lambda e:errores.append(str(e)))
        g.set_content(f'<meta charset=utf-8><style>{css}</style>');g.evaluate("Promise.all(['400 40px An','500 40px Ar','500 40px Mo','400 40px Se','700 40px Sg','700 40px Ca','400 40px Ru'].map(f=>document.fonts.load(f)))")
        g.evaluate('d=>{window.G=d}',pieza);g.add_script_tag(content=pathlib.Path('/tmp/motor.js').read_text())
        if errores:sys.exit(f'{nombre}: {errores}')
        jpg=lambda js:base64.b64decode(g.evaluate(js).split(',')[1])
        if pieza['formato']=='reel':
            audio.crear(pieza['escenas'],'/tmp/r.wav')
            ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','24','-i','-','-i','/tmp/r.wav','-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-shortest','-movflags','+faststart',str(out/f'{nombre}.mp4')],stdin=subprocess.PIPE)
            for n in range(int(g.evaluate('DUR')*24)):ff.stdin.write(jpg(f'cuadro({n/24})'))
            ff.stdin.close();ff.wait()
        else:
            for i in range(len(pieza['escenas'])):(out/f'{nombre}-{i+1}.jpg').write_bytes(jpg(f'imagen({i})'))
        g.close();print('ok',nombre)
    b.close()
