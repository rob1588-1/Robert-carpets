# Segunda tanda de pruebas: sonidos MUY suaves para cuando se dibuja una línea. Todo sintetizado.
# uso: python3 scenes3d/sfx_suaves.py carpeta -> s1.wav ... s6.wav
import sys,wave,numpy as np
SR=48000;OUT=sys.argv[1];D=3.2;A,Bt=.15,2.75;n=int((Bt-A)*SR);t=np.arange(n)/SR;T=t[-1]
R=np.random.default_rng(8)
def lp(x,k):return np.convolve(x,np.ones(k)/k,'same')
def fade(a,b):return np.minimum(1,t/a)*np.minimum(1,(T-t)/b)
def put(x):b=np.zeros(int(D*SR));i=int(A*SR);b[i:i+len(x)]+=x[:len(b)-i];return b
def save(name,x):
    x=x/max(1e-9,np.abs(x).max())*.45;x=np.repeat(x[:,None],2,1);w=wave.open(f'{OUT}/{name}.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
# 1 soplo de aire: ruido muy filtrado que respira (como viento suave)
x=lp(lp(R.normal(0,1,n),30),30);save('s1',put(x*fade(.4,.6)*(.7+.3*np.sin(2*np.pi*.8*t))))
# 2 brillo de cristal: notas altas muy suaves que se desvanecen (campanita lejana)
def chime(f):m=int(1.2*SR);u=np.arange(m)/SR;return (np.sin(2*np.pi*f*u)+.3*np.sin(2*np.pi*f*2.01*u))*np.exp(-u*3.5)*(1-np.exp(-u*200))
x=np.zeros(n+SR*2);[x.__setitem__(slice(int(k*.42*SR),int(k*.42*SR)+int(1.2*SR)),x[int(k*.42*SR):int(k*.42*SR)+int(1.2*SR)]+chime(f)) for k,f in enumerate([1318,1568,1760,2093,1760,2349])];save('s2',put(x[:int(D*SR)]))
# 3 colchón suave: acorde tibio que aparece mientras se dibuja (tipo documental)
x=sum(np.sin(2*np.pi*f*t+R.uniform(0,6))*a for f,a in [(220,.5),(277.2,.35),(329.6,.35),(440,.2)]);x*=fade(.5,.8)*(.85+.15*np.sin(2*np.pi*3*t));save('s3',put(x))
# 4 burbujitas: gotitas graves y redondas, muy espaciadas
b=np.zeros(int(D*SR));k=A
while k<Bt:
    m=int(.09*SR);u=np.arange(m)/SR;f=420+R.uniform(-30,60);g=np.sin(2*np.pi*(f+900*u)*u)*np.exp(-u*55)*(1-np.exp(-u*900));i=int(k*SR);b[i:i+m]+=g*R.uniform(.6,1);k+=.22
save('s4',b)
# 5 lápiz muy suave: roce casi imperceptible y grave
x=R.normal(0,1,n);x=lp(x,12)-lp(x,80);x*=fade(.08,.15)*(.6+.4*np.abs(np.sin(2*np.pi*2.2*t)));save('s5',put(x))
# 6 brillo que sube: tono suave que sube despacito con soplo (rayo de luz delicado)
f=600+300*(t/T);ph=2*np.pi*np.cumsum(f)/SR;x=np.sin(ph)*.5+.15*np.sin(2*ph)+.25*lp(lp(R.normal(0,1,n),20),20);x*=fade(.35,.5);save('s6',put(x))
print('ok')
