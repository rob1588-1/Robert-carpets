# Short vertical del Sarmat (gancho para el video largo de misiles).
# Voz: x_sgancho (nueva) + trozo del capitulo de Rusia v1 (25.45-43.6 s, sin gastar creditos) + x_scierre (nueva).
# Uso desde studio/: python3 scenes/short_misiles/montaje_sarmat.py
import subprocess,numpy as np,wave
V='voces/misiles/';O='out/';T='/tmp/shs_';SR=48000;OV='out/ovs/'
M0,M1=25.45,43.6;M=7.25;C=M+(M1-M0)+.3;FIN=C+12.9+1.8
# (ini, fin, fuente, ini_fuente, modo, rotulo, volumen_audio_clip)
SH=[(0,2.3,'real/sar_cam5.mp4',4.2,'crop:976',1,.45),
 (2.3,4.8,'real/sar_cam6.mp4',1.5,'crop:570',2,.3),
 (4.8,M,'real/sar_cam2.mp4',3.2,'crop:456',2,.3),
 (M,9.4,'real/sar_cam1.mp4',2.3,'crop:936',0,.3),
 (9.4,12.0,'real/sar_cam3.mp4',3.3,'crop:496',0,.3),
 (12.0,16.1,O+'SARMAT3D_v3.mp4',13.8,'fit',0,0),
 (16.1,C,O+'SH_sm.mp4',0,'v',0,0),
 (C,C+4.1,'real/sar_cam7.mp4',3.5,'crop:776',3,.25),
 (C+4.1,C+6.0,'real/marcha_dron.mp4',5.5,'crop:976',4,.2),
 (C+6.0,C+7.1,'real/sub_lanza.mp4',0.8,'crop:676',5,.2),
 (C+7.1,FIN,O+'SH_sn.mp4',0,'v',0,0)]
parts=[];clipa=[]
for i,(a,b,src,ss,m,ov,va) in enumerate(SH):
  n=round((b-a)*30);p=f'{T}{i}.mp4';parts.append(p)
  if m=='v':fc='[0:v]null'
  elif m=='fit':fc=('[0:v]split[a][b];[a]scale=-2:1920,crop=1080:1920,boxblur=30:3,eq=brightness=-.25[bg];'
    '[b]crop=1760:1080:40:0,scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2')
  else:fc=f'[0:v]crop=608:1080:{m.split(":")[1]}:0,scale=1080:1920'
  ins=['-ss',str(ss),'-i',src]
  if ov:ins+=['-loop','1','-i',f'{OV}ov{ov}.png'];fc+=f'[base];[1:v]format=rgba,fade=in:st=0:d=0.25:alpha=1[o];[base][o]overlay=0:0:shortest=1'
  subprocess.run(['ffmpeg','-v','error','-y',*ins,'-an','-filter_complex',fc+',fps=30,format=yuv420p','-frames:v',str(n),'-c:v','libx264','-crf','17','-preset','fast',p],check=True)
  if va:clipa.append((a,b-a,src,ss,va))
open(T+'l.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',T+'l.txt','-c','copy',T+'v.mp4'],check=True)
# pasitos solo mientras se dibujan lineas
buf=np.zeros(int((FIN+1)*SR));R=np.random.default_rng(5)
def tick(g):
  n=int(.03*SR);t=np.arange(n)/SR;x=R.normal(0,1,n)*np.exp(-t*160)
  x=np.convolve(x,np.ones(9)/9,'same');x+=.6*np.sin(2*np.pi*(900+R.uniform(-80,80))*t)*np.exp(-t*120)
  return g*x/np.abs(x).max()
for ta,tb in [(16.3,17.4),(16.1+3.5,16.1+5.1),(16.1+5.3,16.1+7.5),(C+7.2,C+8.8)]:
  t=ta
  while t<tb:i=int(t*SR);x=tick(R.uniform(.7,1));buf[i:i+len(x)]+=.10*x;t+=1/13
w=wave.open(T+'sfx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(buf,-1,1)*32767).astype('<i2').tobytes());w.close()
ins=['-i',T+'v.mp4','-i',V+'x_sgancho.mp3','-ss',str(M0),'-t',str(M1-M0),'-i',V+'v1.mp3','-i',V+'x_scierre.mp3','-i',T+'sfx.wav']
f=[f'[1]aresample=48000[g]',f'[2]aresample=48000,afade=t=out:st={M1-M0-.12}:d=0.12,adelay={int(M*1000)}:all=1[m]',f'[3]aresample=48000,adelay={int(C*1000)}:all=1[c]','[4]aresample=48000[s]']
lab=['[g]','[m]','[c]','[s]']
for k,(a,d,src,ss,va) in enumerate(clipa):
  ins+=['-ss',str(ss),'-t',str(d),'-i',src];j=5+k
  f.append(f'[{j}:a]aresample=48000,pan=mono|c0=c0,volume={va},afade=t=in:d=0.05,afade=t=out:st={d-.15}:d=0.15,adelay={int(a*1000)}:all=1[k{k}]');lab.append(f'[k{k}]')
f.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0,apad,atrim=0:{FIN},pan=stereo|c0=c0|c1=c0[a]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(f),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-t',str(FIN),O+'SHORT_sarmat.mp4'],check=True)
print('OK',O+'SHORT_sarmat.mp4',round(FIN,2))
