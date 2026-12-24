# Montaje CRINK suave (dic-2026): fundidos entre tomas, tomas más largas, textos que entran despacio.
# Uso desde studio/: python3 scenes/crink/montaje2.py [intro,c1,c2,...] NOMBRE
# Las listas de tomas están en montaje.py (SHS). Las tomas 3D (m3d) están renderizadas a 1/1.4 de velocidad.
import subprocess,sys,os,re,json
from concurrent.futures import ThreadPoolExecutor
src=open('scenes/crink/montaje.py').read();exec(src[src.index('SHS={'):src.index('SH=SHS[CH]')])
CHS=(sys.argv[1] if len(sys.argv)>1 else 'intro,c1,c2,c3,c4,c5,c6').split(',');NAME=sys.argv[2] if len(sys.argv)>2 else 'CRINK_suave'
O='scenes/crink/ovl/';TMP='out/seg_suave';os.makedirs(TMP,exist_ok=True)
TS=1.4;XF=0.45;MINC=3.0
ENC=['-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','30','-an']
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def plan(ch):
 out=[]
 for kind,s,st,d,ovs,op in SHS[ch]:
  if '/m3d/' in s:st,d=st*TS,d*TS
  elif kind=='clip':d=max(d,MINC)
  out.append((kind,s,st,d,ovs,op))
 return out
def seg(a):
 ch,i,n,(kind,s,st,d,ovs,op)=a;out=f'{TMP}/{ch}_{i:02d}.mp4'
 L=d+(XF if i<n-1 else 0)  # cada toma dura XF más para el fundido con la siguiente
 sp=1.0
 if kind=='clip':
  av=dur(s)-st
  if av<L:sp=min(L/av,1.5)   # clip corto: se ralentiza un poco
 cmd=['ffmpeg','-v','error','-y','-ss',str(st),'-i',s]
 for o in ovs:cmd+=['-loop','1','-t',str(L),'-framerate','30','-i',O+o+'.png']
 f=[];base=f'[0]setpts={sp:.3f}*PTS,fps=30,tpad=stop_mode=clone:stop_duration=6,'
 if kind=='map' or op.get('nodrift'):f.append(base+'scale=1920:1080,setsar=1[v0]')
 else:
  dr=1 if i%2 else -1;f.append(base+f"scale=2016:1134,setsar=1,crop=1920:1080:x='48+{dr}*22*(2*t/{L:.2f}-1)':y='27'[v0]")
 cur='v0'
 for j,o in enumerate(ovs):
  k=j+1;fo=max(.8,d-.5)
  if o=='title':f.append(f'[{k}]format=rgba,fade=in:st=0.9:d=0.8:alpha=1[o{k}]');x='0'
  elif o.startswith('a_'):f.append(f'[{k}]format=rgba,fade=in:st=0.1:d=0.5:alpha=1[o{k}]');x='0'
  elif o.startswith('cr'):f.append(f'[{k}]format=rgba,fade=in:st=0.5:d=0.6:alpha=1,fade=out:st={fo:.2f}:d=0.4:alpha=1[o{k}]');x='0'
  elif o.startswith('lt'):f.append(f'[{k}]format=rgba,fade=in:st=0.4:d=0.7:alpha=1,fade=out:st={fo:.2f}:d=0.45:alpha=1[o{k}]');x="'-160*pow(max(0,1-max(0,t-0.4)/0.9),3)'"
  else:f.append(f'[{k}]format=rgba,fade=in:st=0.5:d=0.7:alpha=1,fade=out:st={fo:.2f}:d=0.45:alpha=1[o{k}]');x="'120*pow(max(0,1-max(0,t-0.5)/0.9),3)'"
  f.append(f'[{cur}][o{k}]overlay=x={x}:y=0:shortest=1[w{k}]');cur=f'w{k}'
 f.append(f'[{cur}]trim=duration={L:.3f},setpts=PTS-STARTPTS[out]')
 subprocess.run(cmd+['-filter_complex',';'.join(f),'-map','[out]']+ENC+[out],check=True)
 return out,L
def join(files,out,fade0=False):
 # cadena de fundidos (xfade) entre todas las tomas
 cmd=['ffmpeg','-v','error','-y'];[cmd.extend(['-i',f]) for f,_ in files]
 f=[];cur='0:v';t=0
 for i in range(1,len(files)):
  t+=files[i-1][1]-XF;f.append(f'[{cur}][{i}:v]xfade=transition=fade:duration={XF}:offset={t:.3f}[x{i}]');cur=f'x{i}'
 last=f'[{cur}]'+('fade=in:st=0:d=0.6' if fade0 else 'null')+'[out]';f.append(last)
 subprocess.run(cmd+['-filter_complex',';'.join(f),'-map','[out]']+ENC+[out],check=True)
parts=[]
for ci,ch in enumerate(CHS):
 P=plan(ch);n=len(P)
 with ThreadPoolExecutor(4) as ex:segs=list(ex.map(seg,[(ch,i,n,P[i]) for i in range(n)]))
 co=f'{TMP}/CAP_{ch}.mp4';join(segs,co,fade0=(ci==0));parts.append((co,dur(co)+(XF if ci<len(CHS)-1 else 0)))
 print('capítulo',ch,round(dur(co),1),'s',flush=True)
if len(parts)==1:os.replace(parts[0][0],f'out/{NAME}.mp4')
else:
 # entre capítulos también fundido (sin cortes largos)
 cmd=['ffmpeg','-v','error','-y'];[cmd.extend(['-i',f]) for f,_ in parts]
 f=[];cur='0:v';t=0
 for i in range(1,len(parts)):
  t+=dur(parts[i-1][0])-XF;f.append(f'[{cur}][{i}:v]xfade=transition=fade:duration={XF}:offset={t:.3f}[x{i}]');cur=f'x{i}'
 subprocess.run(cmd+['-filter_complex',';'.join(f),'-map',f'[{cur}]']+ENC+['-movflags','+faststart',f'out/{NAME}.mp4'],check=True)
print('FIN',NAME,round(dur(f'out/{NAME}.mp4'),1),'s')
