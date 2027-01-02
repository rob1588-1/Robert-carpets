# une cuadros + voz + efecto de línea: python3 scenes3d/cerco_final.py es voces/cerco out/plan_es.json out/fr_ES out/CERCO_ES   -> .mp4 (maestro 1080p) y _ver.mp4 (ligero)
import json,sys,os,subprocess,wave,numpy as np
sys.path.insert(0,'sync')
L,D,PL,FR,OUT=sys.argv[1:6]
if L=='corea':from corea import T
elif L=='moab':from moab import T
elif L=='iranq':from iranq import T
else:from cerco_lineas import T
J=json.load(open(PL));P=J['plan'];SR=48000;N=int(len(P)/30*SR)
v=np.zeros((N,2));
for k,t in J['partes'].items():
    o=wave.open(f'{D}/t{k}.wav');b=np.frombuffer(o.readframes(o.getnframes()),'<i2').reshape(-1,2)/32768;i=int(t*SR);v[i:i+len(b)]+=b[:N-i]
s=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','assets/sfx_linea.wav','-ar',str(SR),'-ac','2','-f','s16le','-'],capture_output=True,check=True).stdout,'<i2').reshape(-1,2)/32768
x=np.zeros((N,2));
for k,W in T.items():
    for a,b in W:
        f=[p[0] for p in P if p[3]==k and a<=p[4]<=b]
        if not f:print('sin cuadros',k,a,b);continue
        i,j=int(f[0]/30*SR),int(f[-1]/30*SR);r=np.tile(s,((j-i)//len(s)+1,1))[:j-i].copy();h=int(.03*SR);r[:h]*=np.linspace(0,1,h)[:,None];r[-h:]*=np.linspace(1,0,h)[:,None];x[i:j]+=r;print(k,round(i/SR,1),round(j/SR,1))
g=.89/np.abs(v).max();m=np.clip(v*g+x*.04,-1,1);o=wave.open(OUT+'.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((m*32767).astype('<i2').tobytes());o.close()
miss=[p[0] for p in P if not os.path.exists(f'{FR}/{p[0]:05d}.jpg')];assert not miss or '--audio' in sys.argv,(len(miss),miss[:5])
if '--audio' in sys.argv:sys.exit()
c=['ffmpeg','-v','error','-y','-framerate','30','-i',f'{FR}/%05d.jpg','-i',OUT+'.wav','-map','0:v','-map','1:a','-c:a','aac','-b:a','256k','-ar','48000','-ac','2','-pix_fmt','yuv420p','-movflags','+faststart','-c:v','libx264']
subprocess.run(c+['-preset','fast','-crf','17',OUT+'.mp4'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',OUT+'.mp4','-vf','scale=1280:720','-c:v','libx264','-preset','veryfast','-crf','25','-c:a','copy','-movflags','+faststart',OUT+'_ver.mp4'],check=True)
