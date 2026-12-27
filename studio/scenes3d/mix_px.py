# Short "Países que ya no existen" parte 1: re-cronometra out/fr_PX1 a la voz (voces/px/v1), mezcla pasitos. Uso: python3 scenes3d/mix_px.py PX1_voz
import json,os,subprocess,sys,shutil
NAME=sys.argv[1] if len(sys.argv)>1 else 'PX1_voz';FPS=30
C=[0,3.4,7.0,10.4,13.8,17.4,20.8,24.2,27.6,31.4,34.8,38.6,42.6,46.2]
V=[0,4.54,7.09,11.13,14.04,17.16,20.62,25.16,27.60,33.09,36.07,39.60,48.51]
TAIL=1.0;TRACE=[[25.8,26.4],[28.0,30.9],[41.4,43.2]]
T='out/mix_px';shutil.rmtree(T,ignore_errors=True);os.makedirs(T)
W=json.load(open('voces/px/v1.json'));dur=round(W[-1][2]+TAIL,3);V=V+[dur];nf=len(os.listdir('out/fr_PX1'));lst=[]
for i in range(len(C)-1):
    dv=V[i+1]-V[i];ds=C[i+1]-C[i];sp=min(ds/dv,1.3) if dv<ds else max(ds/dv,.55)
    a=round(V[i]*FPS);b=round(V[i+1]*FPS)
    for j in range(a,b):
        src=min(C[i]+(j-a)/FPS*sp,C[i+1]-1/FPS);k=min(nf-1,int(round(src*FPS)));lst.append(f"file '{os.path.abspath(f'out/fr_PX1/{k:04d}.jpg')}'\nduration {1/FPS:.6f}")
    print(i,f'voz {dv:.2f}s visual {ds:.2f}s x{sp:.2f}')
json.dump({'p1':{'dur':dur,'map':[[0,0],[60,60]],'trace':TRACE}},open('sync/px.json','w'))
open(f'{T}/l.txt','w').write('\n'.join(lst)+'\n');tot=len(lst)/FPS
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','voces/px/v1.mp3','-af',f"apad,atrim=0:{dur},aformat=sample_rates=48000:channel_layouts=stereo",f'{T}/voz.wav'],check=True)
subprocess.run(['python3','sfx.py','sync/px.json','p1',f'{T}/sfx.wav'],check=True)
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',f'{T}/l.txt','-i',f'{T}/voz.wav','-i',f'{T}/sfx.wav',
  '-filter_complex',f"[1:a]apad,atrim=0:{tot}[v];[2:a]volume=0.07,apad,atrim=0:{tot}[x];[v][x]amix=inputs=2:normalize=0,aformat=sample_rates=48000:channel_layouts=stereo[a]",
  '-map','0:v','-map','[a]','-r',str(FPS),'-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t',f'{tot}',f'out/{NAME}.mp4'],check=True)
print('listo',f'out/{NAME}.mp4',round(tot,2),'s')
