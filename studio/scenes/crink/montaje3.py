# Montaje CRINK CON VOZ (dic-2026): cada toma empieza en una palabra de la narración (tiempos de voces/crink/v_*.json).
# Toma = índice en SHS[cap] (montaje.py) o tupla nueva. Mapas 3D: se ajusta su velocidad (0.8x–1.5x); si no cabe, se corta el final.
# Fundidos entre todas las tomas. Audio estéreo 48 kHz. Uso desde studio/: python3 scenes/crink/montaje3.py NOMBRE [caps]
import subprocess,sys,os,json
from concurrent.futures import ThreadPoolExecutor
src=open('scenes/crink/montaje.py').read();exec(src[src.index('SHS={'):src.index('SH=SHS[CH]')])
NAME=sys.argv[1] if len(sys.argv)>1 else 'CRINK_con_voz'
CHS=(sys.argv[2] if len(sys.argv)>2 else 'intro,c1,c2,c3,sus,c4,c5,c6').split(',')
O='scenes/crink/ovl/';TMP='out/seg_voz';os.makedirs(TMP,exist_ok=True)
TS=1.4;XF=0.4;TAIL=0.7;VPRE=0.25
SUBV=('clip','real/crink/kr_buques_baltico.mp4',0,7,['sub_cta','cr'],{'nodrift':1})
X3=lambda n,d:('map','real/crink/m3d/x3d_'+n+'.mp4',0,d,[],{})
PH=lambda f,ovs=[]:('clip','real/crink/'+f+'.mp4',0,3.4,ovs,{'nodrift':1})
KIMV=('clip','real/crink/kr_kim_vostochny.mp4',0,3.4,['cr'],{'nodrift':1})
PLAN={
'sus':[(SUBV,0)],
'intro':[(0,0),(1,3.1),(2,5.2),(3,8.8),(5,11.1),(6,13.3),(9,17.4),(11,21.9),(12,26.3),(13,28.9),(14,31.6),(15,33.5),(17,36.6),(18,38.9),(19,40.9),(20,44.3)],
'c1':[(0,0),(1,2.5),(4,4.8),(5,7.6),(6,12.2),(8,15.4),(9,19.5),(12,22.5),(13,26.3),(14,29.0),(15,31.6),(16,34.3),(17,36.5),(18,38.3),(19,40.4),(20,46.8)],
'c2':[(1,0),(2,2.8),(3,5.5),(6,10.3),(7,13.1),(KIMV,18.2),(8,21.8),(9,23.4),(10,27.5),(PH('kr_pionyang_ceremonia'),30.0),(11,32.0),(12,34.6),(13,38.3),(14,42.4),(15,47.4),(16,52.5),(17,55.6),(18,58.8),(20,66.3)],
'c3':[(0,0),(1,2.3),(2,4.9),(4,6.8),(X3('hwasong',6.4),10.0),(X3('ojivas',6.6),13.5),(10,17.5),(11,19.6),(12,21.8),(PH('kr_marineros_desfile'),26.8),(14,28.3),(15,30.3),(16,36.0),(PH('kr_submarino_desfile'),39.1),(21,41.3),(22,43.6)],
'c4':[(0,0),(1,3.3),(2,6.5),(4,8.9),(5,12.0),(6,14.9),(8,17.7),(10,20.9),(12,25.2),(14,27.6),(15,30.3),(16,33.1),(17,35.2),(18,36.7),(20,38.0)],
'c5':[(0,0),(1,3.6),(3,4.9),(5,7.6),(6,13.5),(X3('radar',6.6),14.8),(8,17.9),(9,19.6),(10,22.1),(11,25.5),(12,28.5),(13,34.1),(14,35.4),(15,38.8),(PH('kr_putin_xi_2026',['st_ilegal']),41.7),(16,43.8),(17,46.0),(18,51.6),(19,59.3),(20,65.3)],
'c6':[(0,0),(2,2.4),(3,6.0),(4,7.6),(5,10.0),(6,12.7),(7,15.2),(PH('kr_putin_pezeshkian_2025',['lt_ruir']),18.0),(9,20.0),(10,24.5),(11,30.0),(13,35.5),(14,41.5),(16,46.5),(17,51.2)],
}
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def shots(ch):
 W=json.load(open(f'voces/crink/v_{ch}.json'));vend=W[-1][2]+TAIL+(1.6 if ch=='c6' else 0)+(0.5 if ch=='sus' else 0)
 P=PLAN[ch];out=[]
 for k,(s,t0) in enumerate(P):
  sh=SHS[ch][s] if isinstance(s,int) else s
  t1=P[k+1][1] if k+1<len(P) else vend
  out.append((sh,round(t1-t0,3)))
 return out,vend
def seg(a):
 ch,i,n,(sh,w)=a;kind,s,st,d,ovs,op=sh;ovs=[o for o in ovs if not o.startswith('cr')]  # sin créditos en pantalla (pedido del usuario): van en la descripción
 out=f'{TMP}/{ch}_{i:02d}.mp4'
 L=w+(XF if i<n-1 else 0)
 if '/m3d/' in s:
  N=dur(s);sp=min(1.5,max(.8,N/L))      # mapa 3D: velocidad entre 0.8x y 1.5x
  st=0
 else:
  av=dur(s)-st;sp=1.0 if av>=L else max(av/L,1/1.5)   # clip corto: hasta 1.5x más lento
 cmd=['ffmpeg','-v','error','-y','-ss',str(st),'-i',s]
 for o in ovs:cmd+=['-loop','1','-t',str(L),'-framerate','30','-i',O+o+'.png']
 f=[];base=f'[0]setpts={1/sp:.4f}*PTS,fps=30,tpad=stop_mode=clone:stop_duration=8,'
 if kind=='map' or op.get('nodrift'):f.append(base+'scale=1920:1080,setsar=1[v0]')
 else:
  dr=1 if i%2 else -1;f.append(base+f"scale=2016:1134,setsar=1,crop=1920:1080:x='48+{dr}*22*(2*t/{L:.2f}-1)':y='27'[v0]")
 cur='v0'
 for j,o in enumerate(ovs):
  k=j+1;fo=max(.8,w-.45)
  if o=='title':f.append(f'[{k}]format=rgba,fade=in:st=0.9:d=0.8:alpha=1[o{k}]');x='0'
  elif o.startswith('a_'):f.append(f'[{k}]format=rgba,fade=in:st=0.1:d=0.5:alpha=1[o{k}]');x='0'
  elif o.startswith('cr'):f.append(f'[{k}]format=rgba,fade=in:st=0.5:d=0.6:alpha=1,fade=out:st={fo:.2f}:d=0.4:alpha=1[o{k}]');x='0'
  elif o.startswith('lt'):f.append(f'[{k}]format=rgba,fade=in:st=0.3:d=0.6:alpha=1,fade=out:st={fo:.2f}:d=0.4:alpha=1[o{k}]');x="'-160*pow(max(0,1-max(0,t-0.3)/0.8),3)'"
  else:f.append(f'[{k}]format=rgba,fade=in:st=0.4:d=0.6:alpha=1,fade=out:st={fo:.2f}:d=0.4:alpha=1[o{k}]');x="'120*pow(max(0,1-max(0,t-0.4)/0.8),3)'"
  f.append(f'[{cur}][o{k}]overlay=x={x}:y=0:shortest=1[w{k}]');cur=f'w{k}'
 f.append(f'[{cur}]trim=duration={L:.3f},setpts=PTS-STARTPTS[out]')
 subprocess.run(cmd+['-filter_complex',';'.join(f),'-map','[out]','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','30','-an',out],check=True)
 return out,L
def xchain(files,out,extra=[]):
 cmd=['ffmpeg','-v','error','-y'];[cmd.extend(['-i',f]) for f,_ in files]
 f=[];cur='0:v';t=0
 for i in range(1,len(files)):
  t+=files[i-1][1]-XF;f.append(f'[{cur}][{i}:v]xfade=transition=fade:duration={XF}:offset={t:.3f}[x{i}]');cur=f'x{i}'
 if len(files)==1:f.append('[0:v]null[x0]');cur='x0'
 subprocess.run(cmd+['-filter_complex',';'.join(f),'-map',f'[{cur}]','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','30','-an']+extra+[out],check=True)
caps=[];starts=[];t=0
for ch in CHS:
 S,vend=shots(ch);n=len(S)
 with ThreadPoolExecutor(4) as ex:segs=list(ex.map(seg,[(ch,i,n,S[i]) for i in range(n)]))
 co=f'{TMP}/CAP_{ch}.mp4';xchain(segs,co);d=dur(co);caps.append((co,d));starts.append(t);t+=d-XF
 print('capítulo',ch,round(d,1),'s (voz',round(vend,1),')',flush=True)
xchain(caps,f'{TMP}/video.mp4')
# audio: cada voz empieza con su capítulo
cmd=['ffmpeg','-v','error','-y'];fl=[]
for k,ch in enumerate(CHS):
 cmd+=['-i',f'voces/crink/v_{ch}.mp3'];ms=int((starts[k]+(VPRE if k else .4))*1000)
 fl.append(f'[{k}]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[a{k}]')
fl.append(''.join(f'[a{k}]' for k in range(len(CHS)))+f'amix=inputs={len(CHS)}:normalize=0,apad[am]')
cmd+=['-i',f'{TMP}/video.mp4','-filter_complex',';'.join(fl),'-map',f'{len(CHS)}:v','-map','[am]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-shortest','-movflags','+faststart',f'out/{NAME}.mp4']
subprocess.run(cmd,check=True)
print('FIN',NAME,round(dur(f'out/{NAME}.mp4'),1),'s')
