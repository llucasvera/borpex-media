"""Música y efectos según las escenas del reel. Sin voz."""
import wave,numpy as np
sr=44100
def crear(escenas,path):
    D=sum(e.get('dur',3) for e in escenas);N=int(D*sr);fx=np.zeros(N);mus=np.zeros(N);rng=np.random.default_rng(len(escenas))
    def t(d):return np.arange(int(d*sr))/sr
    def ruido(d):return rng.standard_normal(int(d*sr))
    def add(b,at,s):
        i=int(max(0,at)*sr);n=min(len(s),N-i)
        if n>0:b[i:i+n]+=s[:n]
    x=t(1.6);golpe=np.tanh(3*np.sin(2*np.pi*(32*x+110*(1-np.exp(-x*14))/14)))*np.exp(-x*3.2)
    w=t(.4);soplo=ruido(.4)*np.sin(np.pi*w/.4)**4
    x=t(.28);vib=.25*np.sign(np.sin(2*np.pi*160*x))*(.5+.5*np.sin(2*np.pi*28*x))*np.sin(np.pi*x/.28)**.3
    y=t(.22);z=t(.9);k4=t(.35);ini=0
    for n,e in enumerate(escenas):
        d=e.get('dur',3);est=e.get('estado')
        add(fx,ini-.2,.3*soplo)
        if e.get('impacto') or est:add(fx,ini,.75*golpe);add(fx,ini,.2*ruido(.12)*np.exp(-t(.12)*40))
        else:add(fx,ini,.3*golpe)
        if e.get('avisos') and not est:
            for i in range(min(6,len(e['avisos']))):
                at=ini+.15+i*e.get('ritmo',.5);add(fx,at,vib);add(fx,at,.5*np.sin(2*np.pi*np.cumsum(300+i*90+1400*np.exp(-y*35))/sr)*np.exp(-y*20))
        if est=='polvo':
            for _ in range(80):
                q=t(.03);add(fx,ini+rng.random()*1.6,.12*np.sin(2*np.pi*rng.uniform(1500,5000)*q)*np.exp(-q*180))
        for i,o in enumerate(e.get('objetos',[])):
            add(fx,ini+.1+i*.3,.3*np.sin(2*np.pi*np.cumsum(220+i*120+900*np.exp(-y*30))/sr)*np.exp(-y*18))
            if o.get('o')=='check' or e.get('boton'):
                for k,f in enumerate([987,1318,1975]):add(fx,ini+.6+k*.08,.18*(np.sin(2*np.pi*f*z)+.4*np.sin(2*np.pi*f*2.76*z))*np.exp(-z*6))
        tenso=e.get('fondo') in ('rojo','gris')
        for k in range(int(d/.25)):
            at=ini+k*.25
            if tenso:
                if k%4<2:add(fx,at,(.4 if k%4==0 else .28)*np.sin(2*np.pi*52*k4)*np.exp(-k4*22))
            else:
                add(mus,at,.4*np.sin(2*np.pi*(50*k4+80*(1-np.exp(-k4*30))/30))*np.exp(-k4*12) if k%2==0 else .06*ruido(.35)*np.exp(-k4*50))
                add(mus,at,.1*np.sin(2*np.pi*[110,110,131,98][(int(at*4)//8)%4]*k4)*np.exp(-k4*7))
        if tenso:
            q=t(d);add(mus,ini,.1*(np.sin(2*np.pi*55*q)+np.sin(2*np.pi*58.3*q))*np.sin(np.pi*q/d))
        q=t(.9);add(fx,ini+d-.9,.1*np.diff(ruido(.9),prepend=0)*q**3)
        ini+=d
    k4=t(.35);bombo=np.sin(2*np.pi*(48*k4+110*(1-np.exp(-k4*28))/28))*np.exp(-k4*11)
    palma=np.diff(ruido(.2),prepend=0)*np.exp(-t(.2)*28);platillo=np.diff(ruido(.05),prepend=0)*np.exp(-t(.05)*90)
    for k in range(int(D/.25)):
        at=k*.25
        if k%2==0:add(mus,at,.45*bombo)
        if k%4==2:add(mus,at,.22*palma)
        add(mus,at+.125,.09*platillo)
        if k%8 in (0,3,6):add(mus,at,.2*np.tanh(2*np.sin(2*np.pi*[55,55,65,49][(k//8)%4]*k4))*np.exp(-k4*6))
    rev=fx.copy()
    for dl,k in [(.031,.6),(.047,.5),(.071,.4),(.113,.3),(.167,.2)]:
        m=int(dl*sr);rev[m:]+=fx[:-m]*k*.35
    mix=np.tanh((rev+mus)*1.2)*.92;mix[-sr//2:]*=np.linspace(1,0,sr//2)
    with wave.open(path,'wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes(np.int16(mix*31000).tobytes())
