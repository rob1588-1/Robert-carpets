# Short "Los 5 países que Rusia protege": re-cronometra los cuadros ya renderizados (out/fr_RP1..3) al ritmo de la voz,
# mezcla voz + pasitos y saca out/NOMBRE.mp4.  Uso: python3 scenes3d/mix_rp.py RP_voz
import json,os,subprocess,sys,shutil
NAME=sys.argv[1] if len(sys.argv)>1 else 'RP_voz'
FPS=30
CUTS={1:[0,3.6,7.2,10.6,13.6,17.4,20.4,24.4,28.4],2:[0,3.4,7.0,10.6,14.2,17.8,21.4,24.8,28.4],3:[0,3.4,7.0,10.4,14.0,17.6,21.2,24.6,27.6,33.0]}
# inicio de cada toma en la voz (palabra ancla); el último valor = fin de la parte
VO={1:[0,2.80,8.73,12.00,16.87,19.20,21.53,27.56],
    2:[0,2.33,5.86,8.29,10.69,13.96,18.40,23.27],
    3:[0,3.64,5.64,7.86,10.18,14.11,17.53,20.66,24.14]}
TAIL={1:.15,2:.15,3:2.0}   # el cierre se queda un poco más con la pregunta
TRACE={1:[[2.9,5.3],[6.0,8.2],[23.2,25.8]],2:[[8.7,10.5],[14.3,17.6]],3:[[1.2,2.8],[3.9,5.6],[5.9,7.7],[17.8,20.0]]}
T='out/mix_rp';shutil.rmtree(T,ignore_errors=True);os.makedirs(T)
sync={};lst=[];n=0
for p in (1,2,3):
    W=json.load(open(f'voces/rp/v{p}.json'));dur=round(W[-1][2]+TAIL[p],3);sync[f'p{p}']={'dur':dur,'map':[[0,0],[60,60]],'trace':TRACE[p]}
    C=CUTS[p];V=VO[p]+[dur];nf=len(os.listdir(f'out/fr_RP{p}'))
    f0=round(sum(sync[f'p{k}']['dur'] for k in range(1,p))*FPS)
    for i in range(len(C)-1):
        dv=V[i+1]-V[i];ds=C[i+1]-C[i]
        sp=min(ds/dv,1.3) if dv<ds else max(ds/dv,.55)
        a=round(V[i]*FPS);b=round(V[i+1]*FPS)
        for j in range(a,b):
            src=C[i]+(j-a)/FPS*sp;src=min(src,C[i+1]-1/FPS)
            k=min(nf-1,int(round(src*FPS)));lst.append(f"file '{os.path.abspath(f'out/fr_RP{p}/{k:04d}.jpg')}'\nduration {1/FPS:.6f}")
        print(p,i,f'voz {dv:.2f}s visual {ds:.2f}s x{sp:.2f}')
json.dump(sync,open('sync/rp.json','w'))
open(f'{T}/l.txt','w').write('\n'.join(lst)+'\n')
tot=len(lst)/FPS
# voz: cada parte recortada a su duración (sin pausas largas entre partes)
for p in (1,2,3):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'voces/rp/v{p}.mp3','-af',f"apad,atrim=0:{sync[f'p{p}']['dur']},aformat=sample_rates=48000:channel_layouts=stereo",f'{T}/v{p}.wav'],check=True)
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'{T}/v1.wav','-i',f'{T}/v2.wav','-i',f'{T}/v3.wav','-filter_complex','[0:a][1:a][2:a]concat=n=3:v=0:a=1[a]','-map','[a]',f'{T}/voz.wav'],check=True)
subprocess.run(['python3','sfx.py','sync/rp.json','p1,p2,p3',f'{T}/sfx.wav'],check=True)
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',f'{T}/l.txt','-i',f'{T}/voz.wav','-i',f'{T}/sfx.wav',
  '-filter_complex',f"[1:a]apad,atrim=0:{tot}[v];[2:a]volume=0.07,apad,atrim=0:{tot}[x];[v][x]amix=inputs=2:normalize=0,aformat=sample_rates=48000:channel_layouts=stereo[a]",
  '-map','0:v','-map','[a]','-r',str(FPS),'-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t',f'{tot}',f'out/{NAME}.mp4'],check=True)
print('listo',f'out/{NAME}.mp4',round(tot,2),'s')
