# Tercera tanda: variantes del "marcador sobre papel" (prueba 1, sonido 3), más suaves. Todo sintetizado.
# uso: python3 scenes3d/sfx_marcador.py carpeta -> m1.wav ... m6.wav
import sys,wave,numpy as np
SR=48000;OUT=sys.argv[1];D=3.2;A,Bt=.15,2.75;n=int((Bt-A)*SR);t=np.arange(n)/SR;T=t[-1]
R=np.random.default_rng(11)
def lp(x,k):return np.convolve(x,np.ones(k)/k,'same')
def bp(x,a,b):return lp(x,a)-lp(x,b)          # paso banda simple
def fade(a,b):return np.minimum(1,t/a)*np.minimum(1,(T-t)/b)
def put(x):b=np.zeros(int(D*SR));i=int(A*SR);b[i:i+n]=x;return b
def save(name,x):
    x=x/max(1e-9,np.abs(x).max())*.45;x=np.repeat(x[:,None],2,1);w=wave.open(f'{OUT}/{name}.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
N=lambda:R.normal(0,1,n)
# 1 el original (prueba 1, sonido 3) un poco más suave y redondo
save('m1',put(bp(N(),5,40)*(.6+.4*np.abs(np.sin(2*np.pi*3.2*t)))*fade(.06,.1)))
# 2 plumón de fieltro: más grave y aterciopelado, vaivén lento
save('m2',put(bp(N(),10,70)*(.7+.3*np.abs(np.sin(2*np.pi*2.2*t)))*fade(.08,.15)))
# 3 marcador con trazos: se oyen trazos cortos (se levanta y vuelve a apoyar)
g=np.zeros(n);k=0
while k<T:L=R.uniform(.28,.42);m=(t>=k)&(t<k+L);u=(t[m]-k)/L;g[m]=np.sin(np.pi*u)**.6;k+=L+R.uniform(.05,.09)
save('m3',put(bp(N(),6,45)*g))
# 4 lápiz de carbón suave: grano fino, muy bajito y parejo
save('m4',put(bp(N(),3,25)*(.8+.2*np.sin(2*np.pi*4*t))*fade(.05,.1)*(.8+.2*lp(np.abs(N()),2000))))
# 5 pincel seco: roce ancho y suave con aire
save('m5',put((bp(N(),14,120)+.3*lp(lp(N(),25),25))*(.65+.35*np.abs(np.sin(2*np.pi*1.6*t)))*fade(.12,.2)))
# 6 marcador lejano: como el 1 pero con más cuerpo grave y sin agudos
save('m6',put(bp(N(),9,55)*(.55+.45*np.abs(np.sin(2*np.pi*2.8*t)))*fade(.07,.12)))
print('ok')
