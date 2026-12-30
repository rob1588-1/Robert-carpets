# Sincroniza "El tablero contra China" con la voz.
# Cada parte: pausas (gaps) que se meten en la voz despues de un tiempo dado, y anclas [tiempo_voz_original, tiempo_visual].
# Salida: voces/tablero/vf{N}.wav (voz con pausas, 48 kHz estereo) y sync/tablero.json (dur, map en tiempo final, trace)
import json,subprocess,numpy as np,wave
SR=48000
# anc: (voz, visual) o (voz, visual_hasta, visual_desde) = corte directo a otra toma (sin acelerar ni meter silencio)
P={
 't1':dict(vis=34,tail=0,gaps=[],anc=[(6.3,7.4,8.6),(10.3,9.1),(13.4,12.5),(14.3,14.6),(16.4,17.0),(19.9,20.4),(22.7,23.1),(25.6,26.0),(27.8,28.4),(31.6,32.3)]),
 't2':dict(vis=41.3,tail=0,gaps=[(4.25,2.7)],anc=[(2.25,3.4,5.5),('f',4.35,8.6,9.3),('f',6.05,11.8,12.3),('f',6.98,13.6,14.6),(5.4,16.2,16.6),(6.55,18.1,19.8),(10.62,24.9,26.2),(12.6,28.9,30.4),(16.35,35.7)]),
 't3':dict(vis=37.2,tail=.8,gaps=[],anc=[(2.05,3.0,5.8),(5.85,9.0),(6.95,11.0,13.5),(8.9,16.35),(11.35,18.0),(14.35,20.0,21.8),(16.45,24.8,27.1),(20.9,29.8),(21.8,31.0,32.6)]),
 't4':dict(vis=39.8,tail=1.0,gaps=[(7.95,.6)],anc=[(1.1,1.6),(4.0,5.0,6.4),(6.25,10.0,12.9),(8.0,16.4,19.2),(10.8,21.6),(13.8,22.7),(16.05,23.75,25.9),(18.3,27.0),(20.5,28.7),(24.0,31.0,32.4),(26.58,36.5,37.2),(28.4,38.15)]),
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
    # la pausa se mete en el punto mas callado entre las dos palabras (para no cortar el final de ninguna)
    def quiet(x):
        p=[w for w in W if w[1]<=x][-1];q=[w for w in W if w[1]>x][0];lo,hi=min(p[2],q[1])-.06,q[1]+.02
        g=np.arange(lo,hi,.005);return float(min(g,key=lambda z:np.abs(a[int((z-.01)*SR):int((z+.01)*SR)]).mean()))
    gaps=sorted((quiet(x),g) for x,g in c['gaps']);fin=lambda t:t+sum(g for x,g in gaps if x<=t)
    segs=[];prev=0
    for x,g in gaps:segs+=[a[int(prev*SR):int(x*SR)],np.zeros((int(g*SR),2),np.float32)];prev=x
    segs.append(a[int(prev*SR):]);v=np.concatenate(segs)
    f=int(len(v)*.0)  # sin fundidos
    dur=fin(end)+c['tail'];v=np.concatenate([v,np.zeros((int(dur*SR)-len(v),2),np.float32)]) if int(dur*SR)>len(v) else v[:int(dur*SR)]
    m=[[0,0]]
    for A in c['anc']:
        if A[0]=='f':T,A=A[1],A[1:]  # tiempo final directo
        else:T=fin(A[0])
        m.append([round(T,3),A[1]])
        if len(A)>2:m.append([round(T+.001,3),A[2]])
    m.append([round(dur,3),c['vis']])
    for i in range(1,len(m)):assert m[i][0]>m[i-1][0] and m[i][1]>m[i-1][1],(k,m[i-1],m[i])
    sp=[(m[i][1]-m[i-1][1])/(m[i][0]-m[i-1][0]) for i in range(1,len(m)) if m[i][0]-m[i-1][0]>.01]
    print(k,'dur %.2f'%dur,'velocidad max %.2f'%max(sp),['%.2f'%s for s in sp])
    o=wave.open(f'voces/tablero/vf{n}.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((np.clip(v,-1,1)*32767).astype('<i2').tobytes());o.close()
    out[k]=dict(dur=round(dur,3),map=m,trace=TR[k]['trace'])
json.dump(out,open('sync/tablero.json','w'),indent=1)
