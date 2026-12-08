import sys,base64,pathlib,subprocess,wave,numpy as np
from playwright.sync_api import sync_playwright
F=pathlib.Path(__file__).parents[2]/'node_modules/@fontsource'
css=''.join(f"@font-face{{font-family:{n};font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((F/p).read_bytes()).decode()})}}" for n,p,w in [('An','anton/files/anton-latin-400-normal.woff2',400),('Ar','archivo/files/archivo-latin-500-normal.woff2',500),('Mo','jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2',500)])
sr=44100;a=np.zeros(18*sr);rng=np.random.default_rng(1)
def add(at,s):
    i=int(at*sr);n=min(len(s),len(a)-i);a[i:i+n]+=s[:n]
def t(d):return np.arange(int(d*sr))/sr
x=t(.28);vib=.35*np.sign(np.sin(2*np.pi*160*x))*(0.5+0.5*np.sin(2*np.pi*28*x))*np.sin(np.pi*x/.28)**.3
for at in [.8,1.15,2,2.9,3.6,4.2,4.7,5.1,5.4,5.65,5.85]:add(at,vib)
x=t(.5);add(6,.9*np.sin(2*np.pi*(45*x+60*(1-np.exp(-x*20))/20))*np.exp(-x*6))
x=t(4.6);add(6.4,.16*(np.sin(2*np.pi*55*x)+np.sin(2*np.pi*58.3*x))*np.sin(np.pi*x/4.6))
x=t(1.2)
for at,f in [(12,1318),(12.12,1760)]:add(at,.3*np.sin(2*np.pi*f*x)*np.exp(-x*5))
x=t(.35)
for k in range(24):
    at=12+k*.25
    if at<17.8:add(at,.4*np.sin(2*np.pi*(50*x+80*(1-np.exp(-x*30))/30))*np.exp(-x*12) if k%2==0 else .05*rng.standard_normal(len(x))*np.exp(-x*50))
with wave.open('/tmp/r.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes(np.int16(np.clip(a,-1,1)*28000).tobytes())
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.on('pageerror',lambda e:print(e))
    g.set_content(f'<meta charset=utf-8><style>{css}</style>');g.evaluate("Promise.all(['400 40px An','500 40px Ar','500 40px Mo'].map(f=>document.fonts.load(f)))")
    g.add_script_tag(content=pathlib.Path('/tmp/reel.js').read_text())
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','24','-i','-','-i','/tmp/r.wav','-c:v','libx264','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-shortest','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
    for n in range(18*24):ff.stdin.write(base64.b64decode(g.evaluate(f'draw({n/24})').split(',')[1]))
    ff.stdin.close();ff.wait();b.close()
