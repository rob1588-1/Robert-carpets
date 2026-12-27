# Montaje del Short del Ártico: re-cronometra cada parte a la voz (map = pares [t_voz, t_visual]),
# renderiza p1v/p2v/p3v, añade el sonido de línea (un solo efecto, vol 0.06) y une todo. Uso: python3 scenes/artico/mix_artico.py NOMBRE
import json,subprocess,sys,os
J=lambda p:json.load(open(p))
dur={i:J(f'voces/artico/v{i}.json')[-1][2]+.15 for i in (1,2,3)}
dur[3]+=1.6   # cola para leer la pregunta final
CFG={
 'p1':{'map':[[0,0],[4.5,1.8],[8.0,5.4],[12.6,7.0],[17.4,10.6],[20.4,13.1],[23.9,15.4],[25.3,17.0],[26.7,18.2],[27.5,21.4],[29.8,28.3],[30.0,28.4],[dur[1],28.4+dur[1]-30.0]],
       'trace':[[4.6,6.8],[7.0,8.4],[22.6,26.4]]},
 'p2':{'map':[[0,0],[1.2,.6],[4.4,5.0],[6.5,5.8],[8.9,10.9],[13.2,13.4],[17.0,16.8],[19.0,17.6],[20.6,18.7],[21.4,20.0],[23.3,22.0],[24.5,22.8],[25.3,25.0],[dur[2],28.0]],
       'trace':[[5.0,6.0],[6.2,7.6],[11.8,13.4],[16.8,17.8],[25.0,26.2]]},
 'p3':{'map':[[0,0],[1.4,.6],[3.8,3.6],[6.8,7.0],[9.4,10.0],[11.8,13.0],[15.1,15.8],[19.0,19.6],[22.3,25.9],[24.4,29.4],[24.7,30.6],[dur[3],34.0]],
       'trace':[[3.6,5.4],[7.0,7.7],[10.0,10.7],[13.0,13.7]]}}
for i in (1,2,3):CFG[f'p{i}']['dur']=round(dur[i],3)
json.dump(CFG,open('sync/artico.json','w'))
name=sys.argv[1]
for i in (1,2,3):
    p=f'p{i}';m=CFG[p]['map']
    src=open(f'scenes/artico/{p}.html').read()
    warp=f"<script>(()=>{{const M={json.dumps(m)};const w=t=>{{let k=0;while(k<M.length-2&&t>M[k+1][0])k++;const a=M[k],b=M[k+1];return a[1]+(b[1]-a[1])*Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));}};const r0=render;render=t=>r0(w(t));}})();</script></body>"
    open(f'scenes/artico/{p}v.html','w').write(src.replace('</body>',warp))
    n=round(CFG[p]['dur']*30);h=n//2;out=f'out/fr_{name}_{p}'
    if not (os.path.isdir(out) and len(os.listdir(out))>=n):
        os.makedirs(out,exist_ok=True)
        a=subprocess.Popen(['node','rendv.js',f'scenes/artico/{p}v.html',out,'0',str(h)]);b=subprocess.Popen(['node','rendv.js',f'scenes/artico/{p}v.html',out,str(h),str(n)]);a.wait();b.wait()
    subprocess.run(['ffmpeg','-v','error','-y','-framerate','30','-i',f'{out}/%04d.jpg','-i',f'voces/artico/v{i}.mp3','-filter_complex',f'[1:a]aresample=48000,aformat=channel_layouts=stereo,apad[a]','-map','0:v','-map','[a]','-t',str(CFG[p]['dur']),'-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-c:a','aac','-b:a','192k','-ar','48000',f'out/{name}_{p}.mp4'],check=True)
open(f'out/{name}_list.txt','w').write(''.join(f"file '{name}_p{i}.mp4'\n" for i in (1,2,3)))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'out/{name}_list.txt','-c','copy',f'out/{name}_voz.mp4'],check=True)
subprocess.run(['python3','sfx_linea.py','sync/artico.json','p1,p2,p3',f'out/{name}_sfx.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{name}_voz.mp4','-i',f'out/{name}_sfx.wav','-filter_complex','[1:a]aresample=48000,volume=0.06[s];[0:a][s]amix=inputs=2:duration=first:normalize=0[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',f'out/{name}.mp4'],check=True)
print('FIN',name,sum(CFG[p]['dur'] for p in CFG))
