# Montaje del Short "Espías en Cuba": parte 1 re-cronometrada a la voz (map [t_voz,t_visual]); partes 2 y 3 ya van al ritmo de la voz.
# Renderiza cue1v/cue2v/cue3v, mete la voz, une, añade el sonido de línea (vol 0.06). Uso: python3 scenes3d/mix_cue.py NOMBRE
import json,subprocess,sys,os
J=lambda p:json.load(open(p))
dur={i:J(f'voces/cuba_esp/v{i}.json')[-1][2]+.15 for i in (1,2,3)};dur[3]+=1.6
CFG={'c1':{'map':[[0,0],[4.7,5.0],[6.9,8.2],[9.2,11.6],[11.6,14.6],[16.0,16.6],[19.1,19.6],[24.3,20.4],[27.0,23.0],[28.9,25.6],[33.0,27.0],[34.9,28.8],[dur[1],31.6]],'trace':[[12.2,13.6],[25.8,27.8]]},
     'c2':{'map':[[0,0],[dur[2],dur[2]]],'trace':[[10.5,12.0],[18.0,19.0]]},
     'c3':{'map':[[0,0],[dur[3],dur[3]]],'trace':[[12.8,14.0],[19.5,21.0]]}}
for i in (1,2,3):CFG[f'c{i}']['dur']=round(dur[i],3)
os.makedirs('sync',exist_ok=True);json.dump(CFG,open('sync/cuba_esp.json','w'))
name=sys.argv[1]
for i in (1,2,3):
    p=f'c{i}';m=CFG[p]['map'];src=open(f'cue{i}.html').read()
    warp=f"<script>(()=>{{const M={json.dumps(m)};const w=t=>{{let k=0;while(k<M.length-2&&t>M[k+1][0])k++;const a=M[k],b=M[k+1];return a[1]+(b[1]-a[1])*Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));}};const r0=render;render=t=>r0(w(t));}})();</script></body>"
    open(f'cue{i}v.html','w').write(src.replace('</body>',warp))
    n=round(CFG[p]['dur']*30);h=n//2;out=f'out/fr_{name}_{p}'
    if not (os.path.isdir(out) and len(os.listdir(out))>=n):
        os.makedirs(out,exist_ok=True)
        a=subprocess.Popen(['node','rendv.js',f'cue{i}v.html',out,'0',str(h)]);b=subprocess.Popen(['node','rendv.js',f'cue{i}v.html',out,str(h),str(n)]);a.wait();b.wait()
    subprocess.run(['ffmpeg','-v','error','-y','-framerate','30','-i',f'{out}/%04d.jpg','-i',f'voces/cuba_esp/v{i}.mp3','-filter_complex','[1:a]aresample=48000,aformat=channel_layouts=stereo,apad[a]','-map','0:v','-map','[a]','-t',str(CFG[p]['dur']),'-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-c:a','aac','-b:a','192k','-ar','48000',f'out/{name}_{p}.mp4'],check=True)
open(f'out/{name}_list.txt','w').write(''.join(f"file '{name}_c{i}.mp4'\n" for i in (1,2,3)))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'out/{name}_list.txt','-c','copy',f'out/{name}_voz.mp4'],check=True)
subprocess.run(['python3','sfx_linea.py','sync/cuba_esp.json','c1,c2,c3',f'out/{name}_sfx.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{name}_voz.mp4','-i',f'out/{name}_sfx.wav','-filter_complex','[1:a]aresample=48000,volume=0.06[s];[0:a][s]amix=inputs=2:duration=first:normalize=0[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',f'out/{name}.mp4'],check=True)
print('FIN',name,sum(CFG[p]['dur'] for p in CFG))
