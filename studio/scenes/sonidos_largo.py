# Sonidos del video largo: "pasitos" mientras se dibujan lineas + golpe suave al empezar cada capitulo.
# Uso desde studio/: python3 scenes/sonidos_largo.py ENTRADA.mp4 SALIDA.mp4
# Necesita sync/misiles_trazos.json (ventanas de dibujo de cada mapa, tiempo de escena)
# y sync/misiles_tomas.json (inicio, fuente, duracion, velocidad y salto de cada toma por capitulo).
import json,sys,wave,subprocess,numpy as np
SR=48000;IN,OUT=sys.argv[1],sys.argv[2]
caps=['intro','rusia','eeuu','china','corea','cierre']
TR=json.load(open('sync/misiles_trazos.json'));SG=json.load(open('sync/misiles_tomas.json'))
dur=lambda p:float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]))
off={};o=0
for c in caps:off[c]=o;o+=dur(f'out/{c.upper()}_voz.mp4')
TOT=o;buf=np.zeros(int((TOT+2)*SR))
R=np.random.default_rng(3)
def tick(g):
  n=int(.03*SR);t=np.arange(n)/SR;x=R.normal(0,1,n)*np.exp(-t*160)
  x=np.convolve(x,np.ones(9)/9,'same');x+=.6*np.sin(2*np.pi*(900+R.uniform(-80,80))*t)*np.exp(-t*120)
  return g*x/np.abs(x).max()
def add(t,x,gain=1):
  i=int(t*SR);n=min(len(x),len(buf)-i)
  if n>0:buf[i:i+n]+=gain*x[:n]
ventanas=[]
for c in caps:
  for st,src,d,spd,skip in SG[c]:
    k='tr_'+src.replace('.mp4','.html')
    for a,b in TR.get(k,[]):
      ta=max(0,(a-skip)/spd);tb=min(d,(b-skip)/spd)
      if tb-ta<.15:continue
      ta+=off[c]+st;tb+=off[c]+st
      if ta<3:continue          # nunca al principio del video
      ventanas.append((round(ta,2),round(tb,2)));t=ta
      while t<tb:add(t,tick(R.uniform(.7,1)),.10);t+=1/13
# golpe de transicion: barrido de ruido que sube + golpe grave, al empezar cada capitulo (no en el primero)
def whoosh():
  n=int(1.1*SR);t=np.arange(n)/SR;x=R.normal(0,1,n)
  env=np.clip(t/0.9,0,1)**2*np.exp(-np.clip(t-0.9,0,None)*18)
  # paso bajo que se abre (filtro de un polo con corte creciente)
  y=np.zeros(n);a=0
  for i in range(n):
    fc=300+4500*(t[i]/1.1)**2;al=1-np.exp(-2*np.pi*fc/SR);a+=al*(x[i]-a);y[i]=a
  y*=env;y/=np.abs(y).max()
  bt=np.arange(int(.9*SR))/SR;boom=np.sin(2*np.pi*(55*np.exp(-bt*2))*bt*1.0+0)*np.exp(-bt*5)
  out=np.zeros(n+len(boom));out[:n]+=.55*y;out[int(.9*SR):int(.9*SR)+len(boom)]+=.9*boom
  return out
W=whoosh()
for c in caps[1:]:add(off[c]-0.9,W,.30)
buf=np.clip(buf,-1,1)
wv=wave.open('out/sfx_largo.wav','wb');wv.setnchannels(1);wv.setsampwidth(2);wv.setframerate(SR);wv.writeframes((buf*32767).astype('<i2').tobytes());wv.close()
subprocess.run(['ffmpeg','-v','error','-y','-i',IN,'-i','out/sfx_largo.wav','-filter_complex','[1:a]aformat=channel_layouts=stereo[s];[0:a][s]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]',
 '-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-movflags','+faststart',OUT],check=True)
print('pasitos en',len(ventanas),'ventanas; segundos con pasitos:',round(sum(b-a for a,b in ventanas),1),'; transiciones:',len(caps)-1)
print(ventanas)
