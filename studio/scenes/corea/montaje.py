# Montaje del capitulo COREA DEL NORTE (16:9, sin audio). Uso desde studio/: python3 scenes/corea/montaje.py NOMBRE
# tipo 'photo': foto fija en marco blanco sobre la misma foto difuminada (o 'full' = a pantalla completa con desplazamiento)
import subprocess,sys,os,json
from concurrent.futures import ThreadPoolExecutor
NAME=sys.argv[1] if len(sys.argv)>1 else 'COREA_cap4_mudo'
O='scenes/corea/ovl/';TMP='out/seg_corea';os.makedirs(TMP,exist_ok=True)
# (tipo, fuente, inicio, duracion, rotulos, opciones)
F='real/fotos_china/';KR='real/fotos_china/kremlin/'
SH=[
 ('clip','real/kn_desfile2.mp4',0,4.2,['title'],{}),
 ('map','out/KP_k1.mp4',0,12,[],{}),
 ('map','out/KP_k2.mp4',0,8,[],{}),
 ('clip','real/kn_icbm_anim.mp4',20.5,6.2,['lt_anim'],{'crop':'1671:940:124:0','flash':1}),
 ('map','out/KP_k3.mp4',0,12,[],{'flash':1}),
 ('map','out/KP_k4.mp4',0,11,[],{}),
 ('clip','real/kn_icbm_anim.mp4',108.3,3.7,['st_ojiva'],{'crop':'1671:940:124:0','flash':1}),
 ('map','out/KP_f1.mp4',0,9,[],{'flash':1}),
 ('map','out/KP_k5.mp4',0,10,[],{'flash':1}),
 ('clip','real/b1_corea.mp4',38,5,['lt_b1'],{'crop':'654:368:33:56'}),
 ('map','out/KP_k6.mp4',0,13,[],{'flash':1}),
 ('photo',KR+'p78.jpg',0,5.5,['lt_lideres'],{'fadeout':1}),
]
ENC=['-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','30','-an']
def seg(i):
 kind,src,st,d,ovs,op=SH[i];out=f'{TMP}/{i:02d}.mp4'
 cmd=['ffmpeg','-v','error','-y']+(['-loop','1','-framerate','30','-t',str(d),'-i',src] if kind=='photo' else ['-ss',str(st),'-t',str(d),'-i',src])
 for o in ovs:cmd+=['-loop','1','-t',str(d),'-framerate','30','-i',O+o+'.png']
 f=[]
 if kind=='map' or op.get('nodrift'):f.append('[0]fps=30,scale=1920:1080,setsar=1[v0]')
 elif kind=='photo' and op.get('full'):
  f.append(f"[0]scale=2112:1188:force_original_aspect_ratio=increase,crop=2112:1188,setsar=1,crop=1920:1080:x='96+80*(2*t/{d}-1)':y='54'[v0]")
 elif kind=='photo':
  dr=1 if i%2 else -1
  f.append(f"[0]split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=28:2,eq=brightness=-0.15:saturation=.8,setsar=1[bg];[b]scale=1480:830:force_original_aspect_ratio=decrease,pad=iw+16:ih+16:8:8:white[fg];[bg][fg]overlay=x='(W-w)/2+{dr}*22*(2*t/{d}-1)':y='(H-h)/2-10'[v0]")
 elif op.get('frame'):
  f.append('[0]fps=30,scale=1920:1080,setsar=1,split[a][b];[a]boxblur=24:2,eq=brightness=-0.12:saturation=.8[bg];[b]scale=1400:788,pad=1416:804:8:8:white[fg];[bg][fg]overlay=252:118[v0]')
 else:
  dr=1 if i%2 else -1;f.append(f"[0]fps=30,scale=2016:1134,setsar=1,crop=1920:1080:x='48+{dr}*44*(2*t/{d}-1)':y='27'[v0]")
 if op.get('crop'):f[0]=f[0].replace('[0]',f"[0]crop={op['crop']},",1)
 cur='v0'
 for j,o in enumerate(ovs):
  k=j+1
  if o=='title':f.append(f'[{k}]format=rgba,fade=in:st=1.1:d=.7:alpha=1[o{k}]');x='0'
  elif o=='cr':f.append(f'[{k}]format=rgba,fade=in:st=.3:d=.4:alpha=1,fade=out:st={d-.4}:d=.3:alpha=1[o{k}]');x='0'
  elif o.startswith('lt'):f.append(f'[{k}]format=rgba,fade=in:st=.45:d=.25:alpha=1,fade=out:st={d-.55}:d=.4:alpha=1[o{k}]');x="'if(lt(t,.45),-500,-500*pow(max(0,1-(t-.45)/.5),3))'"
  else:f.append(f'[{k}]format=rgba,fade=in:st=.6:d=.2:alpha=1,fade=out:st={d-.5}:d=.35:alpha=1[o{k}]');x="'if(lt(t,.6),300,300*pow(max(0,1-(t-.6)/.35),3))'"
  f.append(f'[{cur}][o{k}]overlay=x={x}:y=0:shortest=1[w{k}]');cur=f'w{k}'
 post=[]
 if op.get('flash'):post.append('fade=in:st=0:d=.22:color=white')
 if i==0:post.append('fade=in:st=0:d=.5')
 if op.get('fadeout'):post.append(f'fade=out:st={d-1.2}:d=1.2')
 f.append(f'[{cur}]'+(','.join(post) if post else 'null')+f',trim=duration={d}[out]')
 import re
 fc=re.sub(r'(st|d)=\.(\d)',r'\1=0.\2',';'.join(f))
 subprocess.run(cmd+['-filter_complex',fc,'-map','[out]']+ENC+[out],check=True)
 return out
with ThreadPoolExecutor(4) as ex:outs=list(ex.map(seg,range(len(SH))))
open(f'{TMP}/list.txt','w').write(''.join(f"file '{os.path.basename(o)}'\n" for o in outs))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{TMP}/list.txt','-c','copy','-movflags','+faststart',f'out/{NAME}.mp4'],check=True)
t=0;marks=[]
for s in SH:marks.append((round(t,2),s[1].split('/')[-1]));t+=s[3]
json.dump(marks,open(f'{TMP}/marcas.json','w'));print('FIN',NAME,round(t,2),'s')
