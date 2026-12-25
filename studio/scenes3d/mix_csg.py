# Short "Cómo se defiende un portaaviones": re-cronometra los cuadros ya renderizados (out/fr_CSG1..3) al ritmo de la voz,
# mezcla voz + pasitos y saca out/NOMBRE.mp4.  Uso: python3 scenes3d/mix_csg.py CSG_voz
import json,os,subprocess,sys,shutil
NAME=sys.argv[1] if len(sys.argv)>1 else 'CSG_voz'
FPS=30
CUTS={1:[0,3.6,7.0,10.0,16.0,19.0,22.6,25.6,29.2],2:[0,3.4,6.6,10.6,14.0,18.4,21.4,25.0,29.4],3:[0,3.0,6.2,9.8,13.2,16.8,20.8,24.6,28.6]}
# inicio de cada toma en la voz (palabra ancla); el último valor = fin de la parte
VO={1:[0,1.96,3.60,5.75,12.33,15.86,19.05,24.55],
    2:[0,4.66,5.96,7.64,11.71,16.36,18.47,23.64],
    3:[0,2.54,4.73,8.34,12.58,15.96,19.45,24.29]}
TAIL={1:.15,2:.15,3:1.1}   # el cierre se queda un poco más con la pregunta
TRACE={1:[[24.7,26.2]],2:[[6.2,7.4],[13.4,15.2]],3:[[16.4,18.2]]}
T='out/mix_csg';shutil.rmtree(T,ignore_errors=True);os.makedirs(T)
sync={};lst=[];n=0
for p in (1,2,3):
    W=json.load(open(f'voces/csg/v{p}.json'));dur=round(W[-1][2]+TAIL[p],3);sync[f'p{p}']={'dur':dur,'map':[[0,0],[60,60]],'trace':TRACE[p]}
    C=CUTS[p];V=VO[p]+[dur];nf=len(os.listdir(f'out/fr_CSG{p}'))
    f0=round(sum(sync[f'p{k}']['dur'] for k in range(1,p))*FPS)
    for i in range(8):
        dv=V[i+1]-V[i];ds=C[i+1]-C[i]
        sp=min(ds/dv,1.3) if dv<ds else max(ds/dv,.55)
        a=round(V[i]*FPS);b=round(V[i+1]*FPS)
        for j in range(a,b):
            src=C[i]+(j-a)/FPS*sp;src=min(src,C[i+1]-1/FPS)
            k=min(nf-1,int(round(src*FPS)));lst.append(f"file '{os.path.abspath(f'out/fr_CSG{p}/{k:04d}.jpg')}'\nduration {1/FPS:.6f}")
        print(p,i,f'voz {dv:.2f}s visual {ds:.2f}s x{sp:.2f}')
json.dump(sync,open('sync/csg.json','w'))
open(f'{T}/l.txt','w').write('\n'.join(lst)+'\n')
tot=len(lst)/FPS
# voz: cada parte recortada a su duración (sin pausas largas entre partes)
for p in (1,2,3):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'voces/csg/v{p}.mp3','-af',f"apad,atrim=0:{sync[f'p{p}']['dur']},aformat=sample_rates=48000:channel_layouts=stereo",f'{T}/v{p}.wav'],check=True)
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'{T}/v1.wav','-i',f'{T}/v2.wav','-i',f'{T}/v3.wav','-filter_complex','[0:a][1:a][2:a]concat=n=3:v=0:a=1[a]','-map','[a]',f'{T}/voz.wav'],check=True)
subprocess.run(['python3','sfx.py','sync/csg.json','p1,p2,p3',f'{T}/sfx.wav'],check=True)
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',f'{T}/l.txt','-i',f'{T}/voz.wav','-i',f'{T}/sfx.wav',
  '-filter_complex',f"[1:a]apad,atrim=0:{tot}[v];[2:a]volume=0.07,apad,atrim=0:{tot}[x];[v][x]amix=inputs=2:normalize=0,aformat=sample_rates=48000:channel_layouts=stereo[a]",
  '-map','0:v','-map','[a]','-r',str(FPS),'-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t',f'{tot}',f'out/{NAME}.mp4'],check=True)
print('listo',f'out/{NAME}.mp4',round(tot,2),'s')
