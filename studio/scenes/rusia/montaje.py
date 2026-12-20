# Montaje del capitulo RUSIA (16:9, sin audio). Uso desde studio/: python3 scenes/rusia/montaje.py NOMBRE
import subprocess,sys,os,json
from concurrent.futures import ThreadPoolExecutor
NAME=sys.argv[1] if len(sys.argv)>1 else 'RUSIA_cap1_mudo'
O='scenes/rusia/ovl/';TMP='out/seg_rusia';os.makedirs(TMP,exist_ok=True)
# (tipo, fuente, inicio, duracion, rotulos, opciones)
SH=[
 ('clip','real/sar_cam5.mp4',2.5,5.5,['title'],{}),
 ('map','out/RU_m1.mp4',0,10,[],{}),
 ('clip','real/yars_silo.mp4',.5,2.8,['lt_silo','cr'],{}),
 ('clip','real/marcha_dron.mp4',3,2.8,['lt_cam','cr'],{}),
 ('clip','real/sub_lanza.mp4',.3,2.9,['lt_sub','cr'],{}),
 ('map','out/RU_m2.mp4',0,7,[],{}),
 ('clip','real/sar_cam2.mp4',1.0,6,['lt_sarmat','cr'],{'flash':1}),
 ('clip','real/sar_cam1.mp4',1.5,4.5,['st_200','cr'],{}),
 ('clip','out/SARMAT3D_v3.mp4',12.0,6,[],{'nodrift':1}),
 ('map','out/RU_m3.mp4',0,8,[],{}),
 ('clip','real/marcha_hangar.mp4',.5,4.5,['lt_yars','cr'],{}),
 ('clip','real/marcha_convoy.mp4',14,4,['cr'],{}),
 ('map','out/RU_m4.mp4',0,8,[],{}),
 ('clip','real/marcha_dron.mp4',5.5,4.5,['st_arb','cr'],{}),
 ('clip','real/yars_lanzador.mp4',10.5,5.5,['lt_yarsl','cr'],{}),
 ('map','out/RU_m5.mp4',0,7,[],{}),
 ('clip','real/sub_escolta.mp4',2.0,4.5,['lt_subm','cr'],{}),
 ('clip','real/bulava_noche.mp4',.3,6.5,['lt_bulava','cr'],{'flash':1}),
 ('clip','real/sub_estela.mp4',0,4,['cr'],{}),
 ('map','out/RU_m6.mp4',0,9,[],{}),
 ('clip','real/isk_llegada.mp4',0,4,['lt_isk','cr'],{'frame':1}),
 ('clip','real/isk_lanza.mp4',1.0,6,['lt_iskl','cr'],{'frame':1}),
 ('clip','real/sar_cam6.mp4',2,1.8,['cr'],{'flash':1}),
 ('clip','real/yars_suelo.mp4',2.5,1.8,['cr'],{'flash':1}),
 ('clip','real/bulava_noche.mp4',3,1.6,['cr'],{'flash':1}),
 ('map','out/RU_m7.mp4',0,6.5,[],{}),
]
ENC=['-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','30','-an']
def seg(i):
 kind,src,st,d,ovs,op=SH[i];out=f'{TMP}/{i:02d}.mp4'
 cmd=['ffmpeg','-v','error','-y','-ss',str(st),'-t',str(d),'-i',src]
 for o in ovs:cmd+=['-loop','1','-t',str(d),'-framerate','30','-i',O+o+'.png']
 f=[]
 if kind=='map' or op.get('nodrift'):f.append('[0]fps=30,scale=1920:1080,setsar=1[v0]')
 elif op.get('frame'):
  f.append('[0]fps=30,scale=1920:1080,setsar=1,split[a][b];[a]boxblur=24:2,eq=brightness=-0.12:saturation=.8[bg];[b]scale=1400:788,pad=1416:804:8:8:white[fg];[bg][fg]overlay=252:118[v0]')
 else:
  dr=1 if i%2 else -1;f.append(f"[0]fps=30,scale=2016:1134,setsar=1,crop=1920:1080:x='48+{dr}*44*(2*t/{d}-1)':y='27'[v0]")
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
 if i==len(SH)-1:pass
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
