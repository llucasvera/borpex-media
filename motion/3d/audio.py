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
LINEAS=[(.15,2.0,'Once y cuarenta y siete. Vos dormís.'),(2.3,5.9,'Y alguien, con mucho dolor, te necesita.'),(6.15,8.2,'Esos mensajes, nunca te llegaron.'),(8.4,10.9,'No tenían dónde escribirte. Eligieron a otro.'),(11.2,14.8,'Ahora imaginalo con tu propia web.'),(15.1,17.9,'¿Cuántos perdiste anoche? Escribinos web.')]
for ini,fin,txt in LINEAS:
    vel=1.0
    while True:
        ch=list(tts.synthesize(txt,SynthesisConfig(length_scale=1/vel)));rate=ch[0].sample_rate;x=np.concatenate([c.audio_float_array for c in ch]);nz=np.where(np.abs(x)>.01)[0];x=x[nz[0]:nz[-1]+1]
        if len(x)/rate<=fin-ini or vel>=1.35:break
        vel+=.05
    x=np.interp(t(len(x)/rate),np.arange(len(x))/rate,x);x*=.85/np.abs(x).max()
    print(ini,round(len(x)/sr,2),fin-ini,round(vel,2));add(voz,ini,x)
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
env=np.convolve((np.abs(voz)>.02).astype(float),np.ones(8000)/8000,'same');duck=1-.55*np.clip(env*3,0,1)
mix=voz+(fx*.8+mus)*duck;mix=np.tanh(mix*1.1)*.92
with wave.open(sys.argv[1],'wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes(np.int16(mix*32000).tobytes())
