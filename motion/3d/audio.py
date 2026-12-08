"""Voz (Piper es_AR) + efectos + música. python motion/3d/audio.py salida.wav  (modelo en /tmp/voz/x/*)"""
import sys,glob,wave,numpy as np
from piper import PiperVoice,SynthesisConfig
M=glob.glob('/tmp/voz/x/*')[0];sr=44100;D=18;rng=np.random.default_rng(2)
tts=PiperVoice.load(glob.glob(M+'/*.onnx')[0],config_path=glob.glob(M+'/*.onnx.json')[0])
voz=np.zeros(D*sr);fx=np.zeros(D*sr);mus=np.zeros(D*sr)
def add(b,at,s):
    i=int(at*sr);n=min(len(s),len(b)-i)
    if n>0:b[i:i+n]+=s[:n]
def t(d):return np.arange(int(d*sr))/sr
# frase = trozos (texto, velocidad, semitonos, ganancia, pausa): la actuación se dirige trozo a trozo
LINEAS=[(.1,[('Once y cuarenta y siete.',1.05,-1,.8,.12),('¡Vos dormís!',1.1,.5,.85,0)]),
 (2.2,[('Y alguien...',.85,0,.85,.22),('¡con muchísimo dolor!',1.08,1.8,1,.12),('¡te necesita!',1.0,2.2,1,0)]),
 (6.15,[('Pero esos mensajes...',1.1,-1.5,.8,.1),('¡nunca te llegaron!',1.02,.5,1,0)]),
 (8.45,[('No tenían dónde escribirte.',1.18,-1.5,.82,.08),('¡Y eligieron a otro!',1.08,.3,1,0)]),
 (11.25,[('¡Ahora imaginalo...',1.0,2,.95,.18),('con tu propia web!',.95,1.6,1,0)]),
 (15.1,[('¿Cuántos perdiste anoche?',1.1,1,.95,.15),('¡Escribinos! ¡Web!',1.0,2.2,1,0)])]
for n,(ini,trozos) in enumerate(LINEAS):
    partes=[]
    for txt,vel,st,gan,pausa in trozos:
        r=2**(st/12)  # al remuestrear sube el tono y acorta; se compensa en length_scale
        ch=list(tts.synthesize(txt,SynthesisConfig(length_scale=r/vel,noise_scale=.85,noise_w_scale=1.0)))
        rate=ch[0].sample_rate;x=np.concatenate([c.audio_float_array for c in ch]);nz=np.where(np.abs(x)>.01)[0];x=x[nz[0]:nz[-1]+1]
        x=np.interp(np.arange(0,len(x),rate*r/sr),np.arange(len(x)),x);x*=gan/np.abs(x).max();partes+=[x,np.zeros(int(pausa*sr))]
    x=np.concatenate(partes)
    fin=(LINEAS[n+1][0] if n+1<len(LINEAS) else D)-.08
    if len(x)/sr>fin-ini:  # acelera apenas si se pisa con la siguiente
        x=np.interp(np.arange(0,len(x),len(x)/sr/(fin-ini)),np.arange(len(x)),x)
    x=x+.35*np.diff(x,prepend=0)          # presencia
    x=np.tanh(x*1.8);x*=.9/np.abs(x).max()  # compresión
    print(ini,round(len(x)/sr,2),round(fin-ini,2));add(voz,ini,x)
def ruido(d):return rng.standard_normal(int(d*sr))
x=t(.28);vib=.22*np.sign(np.sin(2*np.pi*160*x))*(.5+.5*np.sin(2*np.pi*28*x))*np.sin(np.pi*x/.28)**.3
for at in [.8,1.15]:add(fx,at,vib)
y=t(.16)
for k,at in enumerate([2,2.9,3.6,4.2,4.7,5.1]):
    add(fx,at,vib*.6);add(fx,at,.35*np.sin(2*np.pi*(500+k*110)*y*(1+2*y))*np.exp(-y*28))
w=t(.4);sw=ruido(.4)*np.sin(np.pi*w/.4)**4
for at in [1.7,5.75,8.1,10.75,14.7]:add(fx,at,.22*sw)
x=t(.7);boom=np.sin(2*np.pi*(40*x+80*(1-np.exp(-x*18))/18))*np.exp(-x*5)
for at,g in [(2,.35),(6,.8),(8.3,.7),(15,.5)]:add(fx,at,g*boom)
x=t(1.4);add(fx,4.6,.12*np.sin(2*np.pi*(200*x+260*x**2))*(x/1.4)**2)
for k in range(70):
    z=t(.03);add(fx,8.3+rng.random()*1.6,.1*np.sin(2*np.pi*rng.uniform(1500,5000)*z)*np.exp(-z*180))
for at in [6.9,7.5,9.5,10.1]:
    z=t(.14);h=np.sin(2*np.pi*52*z)*np.exp(-z*22);add(fx,at,.5*h);add(fx,at+.18,.35*h)
x=t(.6);add(fx,10.7,.18*ruido(.6)*np.sin(2*np.pi*(2000-2600*x)*x)*(x/.6))
x=t(1.4)
for at,f in [(12,1318),(12.12,1760),(12.7,2093),(15.8,1568)]:add(fx,at,.2*np.sin(2*np.pi*f*x)*np.exp(-x*5))
x=t(.35)
for k in range(48):
    at=k*.25
    if 2<=at<6 or 12<=at<17.8:add(mus,at,.4*np.sin(2*np.pi*(50*x+80*(1-np.exp(-x*30))/30))*np.exp(-x*12) if k%2==0 else .05*ruido(.35)*np.exp(-x*50));add(mus,at,.08*np.sin(2*np.pi*[110,110,131,98][(k//8)%4]*x)*np.exp(-x*7))
x=t(4.8);add(mus,6.2,.09*(np.sin(2*np.pi*55*x)+np.sin(2*np.pi*58.3*x))*np.sin(np.pi*x/4.8))
# capa de impacto: golpes con cuerpo, monedas, burbujas y brillo
def reverb(b,g=.35):
    o=b.copy()
    for d,k in [(.031,.6),(.047,.5),(.071,.4),(.113,.3),(.167,.2)]:
        n=int(d*sr);o[n:]+=b[:-n]*k*g
    return o
x=t(1.6);golpe=np.tanh(3*np.sin(2*np.pi*(32*x+110*(1-np.exp(-x*14))/14)))*np.exp(-x*3.2)
for at,g in [(6,.7),(8.3,.6),(12,.35),(15,.55)]:add(fx,at,g*golpe);add(fx,at,.25*g*ruido(.12)*np.exp(-t(.12)*40))
y=t(.22)
for k,at in enumerate([2,2.9,3.6,4.2,4.7,5.1]):add(fx,at,.5*np.sin(2*np.pi*np.cumsum(300+k*90+1400*np.exp(-y*35))/sr)*np.exp(-y*20))
x=t(.9)
for at,f in [(12.62,987),(12.7,1318),(12.78,1975),(15.8,1318),(15.86,1760),(15.92,2637)]:add(fx,at,.22*(np.sin(2*np.pi*f*x)+.4*np.sin(2*np.pi*f*2.76*x))*np.exp(-x*6))
x=t(1.0);r=ruido(1.0);r=np.diff(r,prepend=0)
for at in [5.0,11.0,14.0]:add(fx,at,.16*r*(x)**3)   # subida antes del golpe
fx=reverb(fx)
env=np.convolve((np.abs(voz)>.02).astype(float),np.ones(8000)/8000,'same');duck=1-.55*np.clip(env*3,0,1)
mix=reverb(voz,.08)+(fx*.95+mus*1.1)*duck;mix=np.tanh(mix*1.1)*.92
with wave.open(sys.argv[1],'wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes(np.int16(mix*32000).tobytes())
