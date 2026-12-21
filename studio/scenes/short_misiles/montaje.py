# Short vertical del video largo de misiles: voz x_gancho + x_cierre (ya generadas), mapas verticales y clips.
# Uso desde studio/: python3 scenes/short_misiles/montaje.py
import subprocess,numpy as np,wave
V='voces/misiles/';O='out/';T='/tmp/sh_';SR=48000
G=20.3;FIN=38.3
# (inicio_salida, fin_salida, fuente, inicio_fuente, velocidad, modo) modo: crop=x0 de un recorte 9:16 / fit = encajado sobre fondo difuminado
SH=[(0,4.0,O+'SH_s1.mp4',0,1.8,'v'),
 (4.0,7.4,'real/kn_icbm_anim.mp4',47.6,1,'crop:1000:0:540:960'),
 (7.4,11.9,O+'SARMAT3D_v3.mp4',12,1,'fit'),
 (11.9,G,O+'SH_s2.mp4',0,1.1,'v'),
 (G,G+1.5,O+'CN_c1b.mp4',1,1,'crop:656:0:608:1080'),
 (G+1.5,G+2.9,'real/marcha_convoy.mp4',14,1,'crop:700:0:608:1080'),
 (G+2.9,G+4.8,'real/bulava_noche.mp4',.3,1,'crop:656:0:608:1080'),
 (G+4.8,G+9.6,O+'SH_s3.mp4',0,1.4,'v'),
 (G+9.6,FIN,O+'SH_s4.mp4',0,1,'v')]
parts=[]
for i,(a,b,src,ss,sp,m) in enumerate(SH):
  d=b-a;n=round(d*30)
  if m=='v':vf=f'setpts=PTS/{sp}'
  elif m=='fit':vf=('split[a][b];[a]scale=-2:1920,crop=1080:1920,boxblur=30:3,eq=brightness=-.25[bg];'
    '[b]crop=1760:1080:40:0,scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2')
  else:
    x,y,w,h=m.split(':')[1:];vf=f'crop={w}:{h}:{x}:{y},scale=1080:1920'
  p=f'{T}{i}.mp4';parts.append(p)
  subprocess.run(['ffmpeg','-v','error','-y','-ss',str(ss),'-i',src,'-an','-filter_complex',vf+',fps=30,format=yuv420p','-frames:v',str(n),'-c:v','libx264','-crf','17','-preset','fast',p],check=True)
open(T+'l.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',T+'l.txt','-c','copy',T+'v.mp4'],check=True)
# pasitos solo mientras se dibujan lineas (tiempos de salida), nunca al principio
buf=np.zeros(int((FIN+1)*SR));R=np.random.default_rng(3)
def tick(g):
  n=int(.03*SR);t=np.arange(n)/SR;x=R.normal(0,1,n)*np.exp(-t*160)
  x=np.convolve(x,np.ones(9)/9,'same');x+=.6*np.sin(2*np.pi*(900+R.uniform(-80,80))*t)*np.exp(-t*120)
  return g*x/np.abs(x).max()
for ta,tb in [(1.0,3.3),(12.1,13.2),(15.2,16.4),(18.3,19.4),(G+9.6+.4,G+9.6+4.4)]:
  t=ta
  while t<tb:i=int(t*SR);x=tick(R.uniform(.7,1));buf[i:i+len(x)]+=.10*x;t+=1/13
w=wave.open(T+'sfx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(buf,-1,1)*32767).astype('<i2').tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i',T+'v.mp4','-i',V+'x_gancho.mp3','-i',V+'x_cierre.mp3','-i',T+'sfx.wav','-filter_complex',
 f'[1]aresample=48000[g];[2]aresample=48000,adelay={int(G*1000)}:all=1[c];[3]aresample=48000[s];[g][c][s]amix=inputs=3:normalize=0,apad,atrim=0:{FIN},pan=stereo|c0=c0|c1=c0[a]',
 '-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-t',str(FIN),O+'SHORT_misiles.mp4'],check=True)
print('OK',O+'SHORT_misiles.mp4')
