# Video largo con voz: re-cronometra cada toma del montaje al ritmo de la voz.
# Uso desde studio/: python3 scenes/voz_largo.py rusia|eeuu|china|corea
# PLAN = lista en orden de (indice de toma en SH, palabra ancla). Palabra None = misma ventana que la anterior.
# La primera entrada lleva ('lead',seg) = segundos sin voz antes de empezar a hablar.
# Mapas: se aceleran/frenan (0.75x..1.6x); si no cabe, la voz espera (pausa). Clips/fotos: se recortan.
import subprocess,sys,os,json,re
from concurrent.futures import ThreadPoolExecutor
CAP=sys.argv[1];N={'rusia':1,'eeuu':2,'china':3,'corea':4}[CAP]
src=open(f'scenes/{CAP}/montaje.py').read().split('\nENC=')[0]
g={'__name__':'x'};sys.argv=[sys.argv[0],'x'];exec(src,g);SH=g['SH'];O=g['O']
W=json.load(open(f'voces/misiles/w{N}.json'))
VOZ=f'voces/misiles/v{N}.mp3'
PLAN={
'rusia':[(0,('lead',4.0)),(1,0),(2,25),(3,29),(4,37),(5,50),(6,66),(7,73),(8,90),(9,101),(10,125),(11,143),(12,160),
 (15,168),(14,173),(13,181),(17,196),(16,213),(18,228),(20,239),(21,258),(22,None),(23,273),(24,276),(25,280),(26,284)],
'eeuu':[(0,('lead',4.0)),(1,0),(2,16),(3,36),(5,47),(4,53),(6,68),(7,88),(8,107),(9,None),(10,122),(11,128),(12,133),
 (13,149),(16,168),(18,212),(19,236),(20,None),(21,None)],
'china':[(0,('lead',3.5)),(2,0),(1,36),(3,75),(8,94),(9,118),(10,128),(11,145),(14,153),(13,164),(15,176)],
'corea':[(0,('lead',1.5,0)),(1,12),(2,56),(3,67),(4,73),(5,95),(7,113),(9,123),(10,130),(11,156)],
}[CAP]
TAIL=1.8;SMIN,SMAX=0.75,1.6
vend=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',VOZ]))
def wt(k):return max(0,W[k][1]-0.06)
# ventanas de voz
groups=[];lead=0
for idx,w in PLAN:
  if isinstance(w,tuple):
    lead=w[1];groups.append({'shots':[idx],'a':None if len(w)<3 else wt(w[2]),'lead':lead if len(w)>2 else 0});continue
  if w is None:groups[-1]['shots'].append(idx)
  else:groups.append({'shots':[idx],'a':wt(w)})
for j,gr in enumerate(groups):
  if gr['a'] is None:gr['T']=lead;continue
  gr.setdefault('lead',0)
  nxt=next((x['a'] for x in groups[j+1:] if x['a'] is not None),None)
  gr['b']=nxt if nxt is not None else vend;gr['T']=gr['lead']+gr['b']-gr['a']+(0 if nxt is not None else TAIL)
def srcdur(p):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]))
segs=[]  # (shot, d, spd, hold)
for gr in groups:
  sh=[SH[i] for i in gr['shots']];tot=sum(s[3] for s in sh);act=0
  for i in gr['shots']:
    kind,s,st,d0,ovs,op=SH[i];d=gr['T']*d0/tot;spd=1;hold=0
    if kind=='map':
      spd=d0/d
      if spd>SMAX:spd=SMAX;d=d0/spd
      elif spd<SMIN:spd=SMIN;hold=d-d0/spd
    elif kind=='clip':
      av=srcdur(s)-st-.05
      if d>av:spd=max(.6,av/d);d=min(d,av/spd)
    d=round(max(d,1.0),3);segs.append((i,d,spd,hold));act+=d
  gr['act']=act
t=0
for gr in groups:gr['t']=t;t+=gr['act']
TOT=t
TMP=f'out/segv_{CAP}';os.makedirs(TMP,exist_ok=True)
ENC=['-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','160k','-ar','48000','-ac','2']
def hasaud(p):return bool(subprocess.run(['ffprobe','-v','error','-select_streams','a','-show_entries','stream=index','-of','csv=p=0',p],capture_output=True,text=True).stdout.strip())
def seg(n):
  i,d,spd,hold=segs[n];kind,src,st,d0,ovs,op=SH[i];out=f'{TMP}/{n:02d}.mp4'
  need=d*spd+.1
  cmd=['ffmpeg','-v','error','-y']+(['-loop','1','-framerate','30','-t',str(d),'-i',src] if kind=='photo' else ['-ss',str(st),'-t',str(need),'-i',src])
  for o in ovs:cmd+=['-loop','1','-t',str(d),'-framerate','30','-i',O+o+'.png']
  pre=f'setpts=PTS/{spd:.4f},' if spd!=1 else ''
  if hold>0:pre+=f'tpad=stop_mode=clone:stop_duration={hold+.2:.3f},'
  f=[]
  if kind=='map' or op.get('nodrift'):f.append(f'[0]{pre}fps=30,scale=1920:1080,setsar=1[v0]')
  elif kind=='photo' and op.get('full'):
    f.append(f"[0]scale=2112:1188:force_original_aspect_ratio=increase,crop=2112:1188,setsar=1,crop=1920:1080:x='96+80*(2*t/{d}-1)':y='54'[v0]")
  elif kind=='photo':
    dr=1 if i%2 else -1
    f.append(f"[0]split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=28:2,eq=brightness=-0.15:saturation=.8,setsar=1[bg];[b]scale=1480:830:force_original_aspect_ratio=decrease,pad=iw+16:ih+16:8:8:white[fg];[bg][fg]overlay=x='(W-w)/2+{dr}*22*(2*t/{d}-1)':y='(H-h)/2-10'[v0]")
  elif op.get('frame'):
    f.append(f'[0]{pre}fps=30,scale=1920:1080,setsar=1,split[a][b];[a]boxblur=24:2,eq=brightness=-0.12:saturation=.8[bg];[b]scale=1400:788,pad=1416:804:8:8:white[fg];[bg][fg]overlay=252:118[v0]')
  else:
    dr=1 if i%2 else -1;f.append(f"[0]{pre}fps=30,scale=2016:1134,setsar=1,crop=1920:1080:x='48+{dr}*44*(2*t/{d}-1)':y='27'[v0]")
  if op.get('crop'):f[0]=f[0].replace('[0]',f"[0]crop={op['crop']},",1)
  cur='v0'
  for j,o in enumerate(ovs):
    k=j+1
    if o=='title':f.append(f'[{k}]format=rgba,fade=in:st=1.1:d=.7:alpha=1[o{k}]');x='0'
    elif o.startswith('lt'):f.append(f'[{k}]format=rgba,fade=in:st=.45:d=.25:alpha=1,fade=out:st={d-.55}:d=.4:alpha=1[o{k}]');x="'if(lt(t,.45),-500,-500*pow(max(0,1-(t-.45)/.5),3))'"
    else:f.append(f'[{k}]format=rgba,fade=in:st=.6:d=.2:alpha=1,fade=out:st={d-.5}:d=.35:alpha=1[o{k}]');x="'if(lt(t,.6),300,300*pow(max(0,1-(t-.6)/.35),3))'"
    f.append(f'[{cur}][o{k}]overlay=x={x}:y=0:shortest=1[w{k}]');cur=f'w{k}'
  post=[]
  if op.get('flash'):post.append('fade=in:st=0:d=.22:color=white')
  if n==0:post.append('fade=in:st=0:d=.5')
  if op.get('fadeout') or n==len(segs)-1:post.append(f'fade=out:st={d-1.2}:d=1.2')
  f.append(f'[{cur}]'+(','.join(post) if post else 'null')+f',trim=duration={d}[out]')
  # sonido real del clip, bajo (la voz manda)
  if kind=='clip' and hasaud(src):
    at=f'atempo={max(.5,spd):.4f},' if spd!=1 else ''
    vol=.35 if n==0 else .16
    f.append(f'[0:a]{at}aresample=48000,volume={vol},afade=in:d=.3,afade=out:st={max(0,d-.4)}:d=.4,apad,atrim=duration={d}[aout]')
  else:
    f.append(f'anullsrc=r=48000:cl=stereo,atrim=duration={d}[aout]')
  fc=re.sub(r'(st|d)=\.(\d)',r'\1=0.\2',';'.join(f))
  subprocess.run(cmd+['-filter_complex',fc,'-map','[out]','-map','[aout]']+ENC+[out],check=True)
  return out
with ThreadPoolExecutor(4) as ex:outs=list(ex.map(seg,range(len(segs))))
open(f'{TMP}/list.txt','w').write(''.join(f"file '{os.path.basename(o)}'\n" for o in outs))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{TMP}/list.txt','-c','copy',f'{TMP}/vid.mp4'],check=True)
# voz: cada ventana empieza cuando empieza su toma
fc=[];k=0
vg=[gr for gr in groups if gr['a'] is not None]
fc.append(f'[1:a]aresample=48000,asplit={len(vg)}'+''.join(f'[s{j}]' for j in range(len(vg))))
for j,gr in enumerate(vg):
  ms=int((gr['t']+gr['lead'])*1000)
  fc.append(f"[s{j}]atrim={gr['a']:.3f}:{gr['b']:.3f},asetpts=PTS-STARTPTS,adelay={ms}|{ms}[c{j}]")
fc.append(''.join(f'[c{j}]' for j in range(len(vg)))+f'amix=inputs={len(vg)}:normalize=0[voz]')
fc.append('[0:a][voz]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]')
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{TMP}/vid.mp4','-i',VOZ,'-filter_complex',';'.join(fc),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',f'out/{CAP.upper()}_voz.mp4'],check=True)
gaps=[(round(gr['t'],1),round(gr['act']-gr['T'],1)) for gr in vg if gr['act']-gr['T']>.3]
print('FIN',CAP,round(TOT,1),'s  pausas (inicio, seg):',gaps)
