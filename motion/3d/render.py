"""npx esbuild motion/3d/escena.js --bundle --outfile=/tmp/b.js && python motion/3d/render.py salida/"""
import sys,base64,pathlib
from playwright.sync_api import sync_playwright
F=pathlib.Path(__file__).parents[2]/'node_modules/@fontsource';out=pathlib.Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
css=''.join(f"@font-face{{font-family:{n};font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((F/p).read_bytes()).decode()})}}" for n,p,w in [('An','anton/files/anton-latin-400-normal.woff2',400),('Ar','archivo/files/archivo-latin-500-normal.woff2',500),('Mo','jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2',500)])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page()
    g.on('pageerror',lambda e:print(e))
    g.set_content(f'<meta charset=utf-8><style>{css}</style>')
    g.evaluate("Promise.all(['400 40px An','500 40px Ar','500 40px Mo'].map(f=>document.fonts.load(f)))")
    g.add_script_tag(content=pathlib.Path('/tmp/b.js').read_text())
    n=len(sys.argv)>2
    for i in range(4 if n else 5):(out/f'carrusel-{i+1}.jpg').write_bytes(base64.b64decode(g.evaluate(f'slide({i},{int(n)})').split(',')[1]))
    b.close()
