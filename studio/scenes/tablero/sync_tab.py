# Sincroniza "El tablero contra China" con la voz.
# Cada parte: pausas (gaps) que se meten en la voz despues de un tiempo dado, y anclas [tiempo_voz_original, tiempo_visual].
# Salida: voces/tablero/vf{N}.wav (voz con pausas, 48 kHz estereo) y sync/tablero.json (dur, map en tiempo final, trace)
import json,subprocess,numpy as np,wave
SR=48000
P={
 't1':dict(vis=34,tail=0,gaps=[],anc=[(6.3,7.4),(10.3,9.1),(13.4,12.5),(14.3,14.6),(16.4,17.0),(19.9,20.4),(22.7,23.1),(25.6,26.0),(27.8,28.4),(31.6,32.3)]),
 't2':dict(vis=41.4,tail=0,gaps=[(2.2,.8),(4.25,3.5),(10.0,1.5),(12.0,1.2)],anc=[(2.3,5.0),(4.3,14.8),(5.4,16.6),(6.6,18.8),(10.7,25.6),(12.7,30.4),(16.4,35.8)]),
 't3':dict(vis=38,tail=1.5,gaps=[(1.7,1.2),(8.8,.6),(16.3,1.2),(21.8,.7)],anc=[(2.1,5.4),(7.0,13.2),(8.9,16.4),(11.4,18.0),(14.4,21.4),(16.5,26.9),(20.9,29.4),(22.0,32.4)]),
 't4':dict(vis=40,tail=1.0,gaps=[(6.1,1.6),(7.9,2.0),(26.4,1.0)],anc=[(1.1,2.0),(4.0,6.2),(6.3,12.6),(8.0,18.9),(10.8,21.6),(13.8,22.8),(16.1,25.6),(18.3,26.9),(20.5,28.8),(24.0,32.0),(26.6,37.2)]),
}
TR=json.load(open('sync/tablero_sin.json'))
def load(mp3):
    raw=subprocess.run(['ffmpeg','-v','error','-i',mp3,'-f','s16le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,'<i2').reshape(-1,2).astype(np.float32)/32768
out={}
for n,(k,c) in enumerate(P.items(),1):
    W=json.load(open(f'voces/tablero/v{n}.json'));end=W[-1][2]+.15
    a=load(f'voces/tablero/v{n}.mp3');need=int(end*SR)
    if len(a)<need:a=np.concatenate([a,np.zeros((need-len(a),2),np.float32)])
    a=a[:need]
    gaps=sorted(c['gaps']);fin=lambda t:t+sum(g for x,g in gaps if x<=t)
    segs=[];prev=0
    for x,g in gaps:segs+=[a[int(prev*SR):int(x*SR)],np.zeros((int(g*SR),2),np.float32)];prev=x
    segs.append(a[int(prev*SR):]);v=np.concatenate(segs)
    f=int(len(v)*.0)  # sin fundidos
    dur=fin(end)+c['tail'];v=np.concatenate([v,np.zeros((int(dur*SR)-len(v),2),np.float32)]) if int(dur*SR)>len(v) else v[:int(dur*SR)]
    m=[[0,0]]+[[round(fin(x),3),y] for x,y in c['anc']]+[[round(dur,3),c['vis']]]
    for i in range(1,len(m)):assert m[i][0]>m[i-1][0] and m[i][1]>m[i-1][1],(k,m[i-1],m[i])
    sp=[(m[i][1]-m[i-1][1])/(m[i][0]-m[i-1][0]) for i in range(1,len(m))]
    print(k,'dur %.2f'%dur,'velocidad max %.2f'%max(sp),['%.2f'%s for s in sp])
    o=wave.open(f'voces/tablero/vf{n}.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((np.clip(v,-1,1)*32767).astype('<i2').tobytes());o.close()
    out[k]=dict(dur=round(dur,3),map=m,trace=TR[k]['trace'])
json.dump(out,open('sync/tablero.json','w'),indent=1)
