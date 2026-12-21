# Video largo con voz: re-cronometra cada toma del montaje al ritmo de la voz.
# Uso desde studio/: python3 scenes/voz_largo.py rusia|eeuu|china|corea
# PLAN = lista en orden de (indice de toma en SH, palabra ancla). Palabra None = misma ventana que la anterior.
# La primera entrada lleva ('lead',seg) = segundos sin voz antes de empezar a hablar.
# Mapas: se aceleran/frenan (0.75x..1.6x); si no cabe, la voz espera (pausa). Clips/fotos: se recortan.
import subprocess,sys,os,json,re
from concurrent.futures import ThreadPoolExecutor
CAP=sys.argv[1];N={'rusia':'1','eeuu':'2','china':'3','corea':'4','intro':'_gancho','cierre':'_cierre'}[CAP]
src=open(f'scenes/{CAP}/montaje.py').read().split('\nENC=')[0]
g={'__name__':'x'};sys.argv=[sys.argv[0],'x'];exec(src,g);SH=g['SH'];O=g['O']
if N[0]=='_':W=json.load(open(f'voces/misiles/x{N}.json'));VOZ=f'voces/misiles/x{N}.mp3'
else:W=json.load(open(f'voces/misiles/w{N}.json'));VOZ=f'voces/misiles/v{N}.mp3'
# frases nuevas metidas dentro de la voz de un capitulo: (despues de la palabra k, archivo)
INS={'eeuu':(148,'x_b2'),'corea':(112,'x_corea')}
KX=None
if CAP in INS:
  KX,xn=INS[CAP];XW=json.load(open(f'voces/misiles/{xn}.json'));tc=W[KX+1][1]-0.06;xl=XW[-1][2]+0.35
  VC=f'voces/misiles/c{N}.wav'
  subprocess.run(['ffmpeg','-v','error','-y','-i',VOZ,'-i',f'voces/misiles/{xn}.mp3','-filter_complex',
   f'[0:a]aresample=48000,asplit[m1][m2];[m1]atrim=0:{tc:.3f}[p1];[1:a]aresample=48000,atrim=0:{xl:.3f},apad=whole_dur={xl:.3f}[p2];[m2]atrim={tc:.3f},asetpts=PTS-STARTPTS[p3];[p1][p2][p3]concat=n=3:v=0:a=1[o]','-map','[o]',VC],check=True)
  W=W[:KX+1]+[[w,a+tc,b+tc] for w,a,b in XW]+[[w,a+xl,b+xl] for w,a,b in W[KX+1:]];VOZ=VC;NX=len(XW)
def mw(w):
  if isinstance(w,tuple) and w[0]=='x':return KX+1+w[1]
  return w if KX is None or w<=KX else w+NX
AN=('clip','real/kn_icbm_anim.mp4')
PLAN={
'intro':[(('map','out/IN_i1.mp4',0,8,[],{}),('lead',0.4,0)),(AN+(47.6,3.6,['st_vel'],{'crop':'1120:630:800:140','nodrift':1,'flash':1}),11),
 (('clip','out/SARMAT3D_v3.mp4',12.0,6,[],{'nodrift':1}),23),(('map','out/IN_i2.mp4',0,10,[],{'flash':1}),35)],
'rusia':[(0,('lead',1.2,0)),(1,8),(2,25),(3,29),(4,37),(5,50),(6,66),(7,73),(8,90),(9,101),(10,125),(11,143),(12,160),
 (15,168),(14,173),(13,181),(17,196),(16,213),(18,228),(20,239),(21,258),(22,None),(23,273),(24,276),(25,280),(26,284)],
'eeuu':[(0,('lead',0.9,0)),(1,6),(2,16),(3,36),(5,47),(4,53),(6,68),(7,88),(8,107),(9,None),(10,122),(11,128),(14,133),
 (12,('x',0)),(13,149),(16,168),(18,212),(19,236),(20,None),(21,None)],
'china':[(0,('lead',0.6,0)),(2,4),(1,36),(3,75),(8,94),(9,110),(10,128),(14,145),(13,164),(15,176)],
'corea':[(0,('lead',0.6,0)),(1,12),(2,56),(4,67),(5,91),
 (3,('x',0)),
 (AN+(47.6,3.6,['st_sep'],{'crop':'1120:630:800:140','nodrift':1,'flash':1}),('x',5)),
 (AN+(75.5,3.4,['st_esp'],{'crop':'1120:630:800:140','nodrift':1}),('x',12)),
 (AN+(107.4,4.4,['st_ojiva'],{'crop':'1671:940:124:0','nodrift':1}),('x',25)),
 (7,113),(9,123),(10,130),(11,156)],
'cierre':[(('clip','out/CN_c1b.mp4',4,3,[],{'nodrift':1}),('lead',0.3,0)),(('clip','real/marcha_convoy.mp4',14,3,[],{}),4),
 (('clip','real/bulava_noche.mp4',0.3,3,[],{}),8),(('map','out/FN_f1.mp4',0,8,[],{'flash':1}),12),(('map','out/FN_f2.mp4',0,10,[],{}),29)],
}[CAP]
TAIL=3.0 if CAP=='cierre' else 0.4;SMIN,SMAX=0.75,2.0
vend=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',VOZ]))
def wt(k):return max(0,W[k][1]-0.06)
# ventanas de voz
groups=[];lead=0
for q,(idx,w) in enumerate(PLAN):
  if isinstance(idx,tuple):SH.append(idx);idx=len(SH)-1
  if isinstance(w,tuple) and w[0]=='lead':
    lead=w[1];groups.append({'shots':[idx],'a':None if len(w)<3 else wt(mw(w[2])),'lead':lead if len(w)>2 else 0});continue
  if w is None:groups[-1]['shots'].append(idx)
  else:groups.append({'shots':[idx],'a':wt(mw(w))})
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
    kind,s,st,d0,ovs,op=SH[i];d=gr['T']*d0/tot;spd=1;hold=0;skip=0
    if kind=='map':
      spd=d0/d
      if spd>SMAX:spd=SMAX;skip=d0-d*SMAX
      elif spd<SMIN:spd=SMIN;hold=d-d0/spd
    elif kind=='clip':
      av=srcdur(s)-st-.05
      if d>av:spd=max(.6,av/d);d=min(d,av/spd)
    d=round(max(d,1.0)*30)/30;segs.append((i,d,spd,hold,skip));act+=d
  gr['act']=act
t=0
for gr in groups:gr['t']=t;t+=gr['act']
TOT=t
TMP=f'out/segv_{CAP}';os.makedirs(TMP,exist_ok=True)
ENC=['-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','30','-an']
def hasaud(p):return bool(subprocess.run(['ffprobe','-v','error','-select_streams','a','-show_entries','stream=index','-of','csv=p=0',p],capture_output=True,text=True).stdout.strip())
def seg(n):
  i,d,spd,hold,skip=segs[n];kind,src,st,d0,ovs,op=SH[i];st=round(st+skip,3);out=f'{TMP}/{n:02d}.mp4'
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
  if kind=='clip' and hasaud(src):
    at=f'atempo={max(.5,spd):.4f},' if spd!=1 else ''
    vol=.35 if n==0 else .16
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(st),'-t',str(need),'-i',src,'-vn','-af',f'{at}aresample=48000,volume={vol},afade=in:d=0.3,afade=out:st={max(0,d-.4):.3f}:d=0.4,atrim=duration={d}','-ac','2',f'{TMP}/{n:02d}.wav'],check=True)
  fc=re.sub(r'(st|d)=\.(\d)',r'\1=0.\2',';'.join(f))
  subprocess.run(cmd+['-filter_complex',fc,'-map','[out]']+ENC+[out],check=True)
  return out
with ThreadPoolExecutor(4) as ex:outs=list(ex.map(seg,range(len(segs))))
open(f'{TMP}/list.txt','w').write(''.join(f"file '{os.path.basename(o)}'\n" for o in outs))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{TMP}/list.txt','-c','copy',f'{TMP}/vid.mp4'],check=True)
# tiempos REALES de cada toma (cuadros) para que la voz caiga exacta
def vdur(p):return int(subprocess.check_output(['ffprobe','-v','error','-count_frames','-select_streams','v','-show_entries','stream=nb_read_frames','-of','csv=p=0',p]))/30
real=[vdur(o) for o in outs];starts=[sum(real[:k]) for k in range(len(real))]
n=0
for gr in groups:
  gr['t']=starts[n];n+=len(gr['shots'])
TOT=sum(real)
ins=['-i',VOZ];fc=[];lab=[]
vg=[gr for gr in groups if gr['a'] is not None]
fc.append(f'[0:a]aresample=48000,asplit={len(vg)}'+''.join(f'[s{j}]' for j in range(len(vg))))
for j,gr in enumerate(vg):
  ms=int(round((gr['t']+gr.get('lead',0))*1000))
  fc.append(f"[s{j}]atrim={gr['a']:.3f}:{gr['b']:.3f},asetpts=PTS-STARTPTS,adelay={ms}|{ms}[c{j}]");lab.append(f'[c{j}]')
k=1
for n in range(len(segs)):
  w=f'{TMP}/{n:02d}.wav'
  if os.path.exists(w) and os.path.getmtime(w)>=os.path.getmtime(outs[n])-600:
    ms=int(round(starts[n]*1000));ins+=['-i',w];fc.append(f'[{k}:a]adelay={ms}|{ms}[x{k}]');lab.append(f'[x{k}]');k+=1
fc.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0,apad,atrim=duration={TOT:.3f},alimiter=limit=0.95[a]')
subprocess.run(['ffmpeg','-v','error','-y']+ins+['-filter_complex',';'.join(fc),'-map','[a]','-t',f'{TOT:.3f}','-c:a','pcm_s16le',f'{TMP}/audio.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{TMP}/vid.mp4','-i',f'{TMP}/audio.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-shortest','-movflags','+faststart',f'out/{CAP.upper()}_voz.mp4'],check=True)
gaps=[(round(gr['t'],1),round(gr['act']-gr['T'],1)) for gr in vg if gr['act']-gr['T']>.3]
for n,(i,d,spd,hold,skip) in enumerate(segs):print(f'{starts[n]:6.1f} {SH[i][1].split("/")[-1]:24s} d={d:5.2f} vel={spd:.2f} salta={skip:.1f} congela={hold:.1f}')
print('FIN',CAP,round(TOT,1),'s  pausas (inicio, seg):',gaps)
