#!/usr/bin/env python3
"""Paquete ligero para que el agente revisor analice un video terminado.
Uso: python3 paquete_revision.py out/VIDEO.mp4 NOMBRE [segundos_por_cuadro=1]
Crea revision/NOMBRE/: hoja_NN.jpg (cuadros con su segundo), voz.txt (lo que se oye), medidas.txt"""
import sys,os,re,subprocess as sp,glob
V,N=sys.argv[1:3];P=float(sys.argv[3]) if len(sys.argv)>3 else 1
D=f'revision/{N}';os.makedirs(D,exist_ok=True)
for f in glob.glob(D+'/hoja_*.jpg'):os.remove(f)
w,h=map(int,sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',V],text=True).strip().split(',')[:2])
vert=h>w;cols,rows,sw=(6,3,300) if vert else (4,4,460)
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
vf=f"select='isnan(prev_selected_t)+gte(t-prev_selected_t\\,{P}-0.001)',scale={sw}:-2,drawtext=fontfile={F}:text='%{{eif\\:round(t)\\:d}}s':x=6:y=6:fontsize=26:fontcolor=white:box=1:boxcolor=black@0.7,tile={cols}x{rows}:padding=4"
hojas=sp.Popen(['ffmpeg','-v','error','-y','-i',V,'-vf',vf,'-fps_mode','vfr','-q:v','5',D+'/hoja_%02d.jpg'])
_a=sp.run(['ffprobe','-v','error','-select_streams','a','-show_entries','stream=index','-of','csv=p=0',V],capture_output=True,text=True).stdout.strip()
m=sp.run(['ffmpeg','-hide_banner','-nostats','-i',V,'-vf','scale=240:-2,blackdetect=d=0.05:pix_th=0.1,freezedetect=n=0.0008:d=1.5']+(['-af','silencedetect=n=-38dB:d=0.3,ebur128=framelog=quiet'] if _a else ['-an'])+['-f','null','-'],capture_output=True,text=True).stderr
o=[f'video: {N}  {w}x{h}']
o+=[re.sub(r'^\[.*?\]\s*','',l).strip() for l in m.splitlines() if re.search(r'black_start|silence_end|freeze_(start|duration)|^\s+(I|LRA):|Duration',l)]
open(D+'/medidas.txt','w').write('\n'.join(o)+'\n')
con_audio=sp.run(['ffprobe','-v','error','-select_streams','a','-show_entries','stream=index','-of','csv=p=0',V],capture_output=True,text=True).stdout.strip()
if not con_audio:  # video de prueba sin voz: voz.txt se escribe aparte con la narración prevista
    hojas.wait();print(D,len(glob.glob(D+'/hoja_*.jpg')),'hojas (sin audio)');sys.exit()
from faster_whisper import WhisperModel
import numpy as np
pcm=sp.run(['ffmpeg','-v','error','-i',V,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
pcm=np.frombuffer(pcm,np.int16).astype(np.float32)/32768
s,_=WhisperModel('small',device='cpu',compute_type='int8').transcribe(pcm,language='es',word_timestamps=True)
lin={}
for g in s:
    for x in g.words:lin.setdefault(int(x.start//5)*5,[]).append(x.word.strip())
open(D+'/voz.txt','w').write('(transcripcion automatica: puede fallar en nombres)\n'+'\n'.join(f'{k:>4}s  '+' '.join(v) for k,v in sorted(lin.items()))+'\n')
hojas.wait();print(D,len(glob.glob(D+'/hoja_*.jpg')),'hojas')
