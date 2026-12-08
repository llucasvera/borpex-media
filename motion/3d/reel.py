import sys,base64,pathlib,subprocess,wave,numpy as np
from playwright.sync_api import sync_playwright
F=pathlib.Path(__file__).parents[2]/'node_modules/@fontsource'
css=''.join(f"@font-face{{font-family:{n};font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((F/p).read_bytes()).decode()})}}" for n,p,w in [('An','anton/files/anton-latin-400-normal.woff2',400),('Ar','archivo/files/archivo-latin-500-normal.woff2',500),('Mo','jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2',500)])
subprocess.run([sys.executable,str(pathlib.Path(__file__).with_name('audio.py')),'/tmp/r.wav'],check=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.on('pageerror',lambda e:print(e))
    g.set_content(f'<meta charset=utf-8><style>{css}</style>');g.evaluate("Promise.all(['400 40px An','500 40px Ar','500 40px Mo'].map(f=>document.fonts.load(f)))")
    g.add_script_tag(content=pathlib.Path('/tmp/reel.js').read_text())
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','24','-i','-','-i','/tmp/r.wav','-c:v','libx264','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-shortest','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
    for n in range(18*24):ff.stdin.write(base64.b64decode(g.evaluate(f'draw({n/24})').split(',')[1]))
    ff.stdin.close();ff.wait();b.close()
