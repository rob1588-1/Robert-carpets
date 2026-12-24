# Pruebas de sonidos para cuando se dibuja una línea (alternativas a los "pasitos"). Todo sintetizado, sin muestras con derechos.
# uso: python3 scenes3d/sfx_pruebas.py carpeta_salida  -> p1.wav ... p7.wav (3.2 s, dibujo de 0.15 a 2.75 s)
import sys,wave,numpy as np
SR=48000;OUT=sys.argv[1];D=3.2;A,Bt=.15,2.75
R=np.random.default_rng(5)
def env(n,dec):t=np.arange(n)/SR;return t,np.exp(-t*dec)
def lp(x,k):return np.convolve(x,np.ones(k)/k,'same')
def save(name,x):
    x=x/max(1e-9,np.abs(x).max())*.5;x=np.repeat(x[:,None],2,1);w=wave.open(f'{OUT}/{name}.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
def place(fn,rate):
    b=np.zeros(int(D*SR));t=A
    while t<Bt:
        k=fn();i=int(t*SR);b[i:i+len(k)]+=k[:len(b)-i];t+=1/rate
    return b
# 1 los pasitos actuales (referencia)
def tick():
    n=int(.03*SR);t,e=env(n,160);x=lp(R.normal(0,1,n)*e,9);x+=.6*np.sin(2*np.pi*(900+R.uniform(-80,80))*t)*np.exp(-t*120);return R.uniform(.7,1)*x/np.abs(x).max()
# 2 "datos": blips digitales suaves y agudos
def blip():
    n=int(.045*SR);t,e=env(n,90);f=R.choice([1760,1980,2350]);return np.sin(2*np.pi*f*t)*e*(1-np.exp(-t*3000))
# 3 marcador sobre papel: roce continuo con vaivén
def marker():
    n=int((Bt-A)*SR);t=np.arange(n)/SR;x=R.normal(0,1,n);x=lp(x,3)-lp(x,40);m=.55+.45*np.abs(np.sin(2*np.pi*3.2*t))
    a=np.minimum(1,t/.05)*np.minimum(1,(t[-1]-t)/.08);b=np.zeros(int(D*SR));i=int(A*SR);b[i:i+n]=x*m*a;return b
# 4 teletipo / máquina de escribir muy suave
def type_():
    n=int(.025*SR);t,e=env(n,260);x=R.normal(0,1,n)*e;x=x-lp(x,6);x+=.4*np.sin(2*np.pi*R.uniform(2400,3000)*t)*np.exp(-t*400);return R.uniform(.6,1)*x
# 5 sonar: pings cortos con eco
def ping():
    n=int(.18*SR);t,e=env(n,22);return np.sin(2*np.pi*1250*t)*e*(1-np.exp(-t*800))
# 6 haz de luz: zumbido que sube con brillo
def laser():
    n=int((Bt-A)*SR);t=np.arange(n)/SR;f=320+520*(t/t[-1])**1.4;ph=2*np.pi*np.cumsum(f)/SR;x=.6*np.sin(ph)+.25*np.sin(2*ph)+.12*np.sin(3.01*ph)
    x+=.08*lp(R.normal(0,1,n),2)*np.sin(2*np.pi*14*t);a=np.minimum(1,t/.12)*np.minimum(1,(t[-1]-t)/.25);b=np.zeros(int(D*SR));i=int(A*SR);b[i:i+n]=x*a;return b
# 7 golpecitos de madera (tipo marimba) que suben de tono
mi=[0]
def wood():
    n=int(.12*SR);t,e=env(n,45);sc=[523,587,659,784,880,1047];f=sc[mi[0]%6];mi[0]+=1;return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.9*t)*np.exp(-t*80))*e*(1-np.exp(-t*2000))
save('p1',place(tick,13));save('p2',place(blip,9));save('p3',marker());save('p4',place(type_,16));save('p5',place(ping,3.2));save('p6',laser());save('p7',place(wood,6))
print('ok')
