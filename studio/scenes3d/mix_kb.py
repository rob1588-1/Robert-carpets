# Karl Bushby (vertical, 3 tramos): re-cronometra out/fr_KB1..3 a la voz (voces/kb/v1..3), mezcla pasitos y une todo.
# Cada segmento: (toma, [(t_visual_local, t_voz), ...]) -> interpolación lineal; las tomas pueden reordenarse.
# Uso: python3 scenes3d/mix_kb.py KB_voz
import json,os,subprocess,sys,shutil
NAME=sys.argv[1] if len(sys.argv)>1 else 'KB_voz';FPS=30
CUTS={1:[0,3.4,7.0,10.4,14.4,18.4,22.0,26.0,30.0],
      2:[0,3.8,7.6,11.2,15.0,18.6,22.2,26.0,29.6,33.6,37.2],
      3:[0,4,8,11.8,16,19.6,23.6,27.4,31.4,35.6,39.4,43.4]}
SEG={1:[(0,[(0,0),(3.38,6.47)]),
        (2,[(0,6.47),(3.38,14.11)]),
        (1,[(0,14.11),(.35,14.9),(.42,18.2),(.85,18.95),(1.3,19.85),(2.4,20.9),(3.58,21.31)]),
        (3,[(0,21.31),(3.98,22.85)]),
        (4,[(1.2,22.85),(3.98,23.9)]),
        (5,[(.3,23.9),(3.0,25.0)]),
        (6,[(0,25.0),(3.98,30.76)]),
        (7,[(0,30.76),(2.3,32.9),(3.98,'END')])],
     2:[(0,[(0,0),(3.78,2.0)]),
        (1,[(0,2.0),(3.78,4.29)]),
        (2,[(0,4.29),(3.58,6.62)]),
        (3,[(0,6.62),(3.78,11.56)]),
        (4,[(0,11.56),(3.58,18.62)]),
        (5,[(0,18.62),(3.58,20.51)]),
        (6,[(0,20.51),(3.78,27.13)]),
        (7,[(0,27.13),(3.58,30.47)]),
        (8,[(0,30.47),(3.98,35.24)]),
        (9,[(0,35.24),(3.58,'END')])],
     3:[(0,[(0,0),(3.98,2.65)]),
        (1,[(0,2.65),(3.98,5.27)]),
        (2,[(0,5.27),(3.78,11.27)]),
        (3,[(0,11.27),(4.18,17.89)]),
        (4,[(0,17.89),(3.58,20.95)]),
        (5,[(0,20.95),(3.98,23.96)]),
        (6,[(0,23.96),(3.78,27.49)]),
        (7,[(0,27.49),(3.98,32.26)]),
        (8,[(0,32.26),(4.18,35.34)]),
        (9,[(0,35.34),(3.78,37.41)]),
        (10,[(0,37.41),(3.98,'END')])]}
TAIL={1:.15,2:.15,3:1.6}
# pasitos: ventanas (tiempo de voz) donde se dibujan rutas
TRACE={1:[[21.4,25.0],[31.0,33.4]],2:[[.1,4.2],[6.8,10.9],[30.7,34.0]],3:[[.2,2.6],[2.8,5.2],[11.6,16.6],[21.0,23.0],[24.1,26.2],[27.8,30.5],[32.3,35.3]]}
T='out/mix_kb';shutil.rmtree(T,ignore_errors=True);os.makedirs(T);lst=[];sync={}
for n in (1,2,3):
    W=json.load(open(f'voces/kb/v{n}.json'));dur=round(W[-1][2]+TAIL[n],3);C=CUTS[n];fr=f'out/fr_KB{n}';nf=len(os.listdir(fr))
    for k,(i,A) in enumerate(SEG[n]):
        A=[(a,dur if b=='END' else b) for a,b in A]
        v0=A[0][1];v1=SEG[n][k+1][1][0][1] if k+1<len(SEG[n]) else dur
        for j in range(round(v0*FPS),round(v1*FPS)):
            v=j/FPS
            if v<=A[-1][1]:
                for (a,b),(c,d) in zip(A,A[1:]):
                    if v<=d:lt=a+(c-a)*(v-b)/max(d-b,1e-6);break
            else:lt=A[-1][0]
            src=min(C[i]+lt,C[i+1]-1/FPS);f=min(nf-1,int(round(src*FPS)))
            lst.append(f"file '{os.path.abspath(f'{fr}/{f:04d}.jpg')}'\nduration {1/FPS:.6f}")
        print(n,i,f'voz {v0:.2f}-{v1:.2f}')
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'voces/kb/v{n}.mp3','-af',f"apad,atrim=0:{dur},aformat=sample_rates=48000:channel_layouts=stereo",f'{T}/voz{n}.wav'],check=True)
    sync[f'p{n}']={'dur':dur,'map':[[0,0],[60,60]],'trace':TRACE[n]}
    # alinear cuadros con la duración exacta de cada tramo
    want=round(sum(s['dur'] for s in sync.values())*FPS)
    while len(lst)<want:lst.append(lst[-1])
    del lst[want:]
json.dump(sync,open('sync/kb.json','w'))
open(f'{T}/l.txt','w').write('\n'.join(lst)+'\n');tot=len(lst)/FPS
open(f'{T}/v.txt','w').write(''.join(f"file '{os.path.abspath(f'{T}/voz{n}.wav')}'\n" for n in (1,2,3)))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',f'{T}/v.txt',f'{T}/voz.wav'],check=True)
subprocess.run(['python3','sfx_linea.py','sync/kb.json','p1,p2,p3',f'{T}/sfx.wav'],check=True)  # sonido de línea elegido por el usuario
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',f'{T}/l.txt','-i',f'{T}/voz.wav','-i',f'{T}/sfx.wav',
  '-filter_complex',f"[1:a]apad,atrim=0:{tot}[v];[2:a]volume=0.06,apad,atrim=0:{tot}[x];[v][x]amix=inputs=2:normalize=0,aformat=sample_rates=48000:channel_layouts=stereo[a]",
  '-map','0:v','-map','[a]','-r',str(FPS),'-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t',f'{tot}',f'out/{NAME}.mp4'],check=True)
print('listo',f'out/{NAME}.mp4',round(tot,2),'s')
