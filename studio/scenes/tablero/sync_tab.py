# Sincroniza "El tablero contra China" con la voz.
# Cada parte: pausas (gaps) que se meten en la voz despues de un tiempo dado, y anclas [tiempo_voz_original, tiempo_visual].
# Salida: voces/tablero/vf{N}.wav (voz con pausas, 48 kHz estereo) y sync/tablero.json (dur, map en tiempo final, trace)
import json,subprocess,numpy as np,wave
SR=48000
# anc: (voz, visual) o (voz, visual_hasta, visual_desde) = corte directo a otra toma (sin acelerar ni meter silencio)
# La voz va SEGUIDA: no se meten pausas; al reves, toda pausa natural de mas de PM s se recorta a PM s (al usuario no le gustan los silencios).
PM=.20
P={
 't1':dict(vis=34,tail=0,quita=[(17.46,17.8583,('y','cinco'))],anc=[(6.3,7.4,8.6),(14.04,14.15),(14.3,14.6),(16.4,17.0),(19.9,20.4),(22.7,23.1),(25.6,26.0),(27.8,28.4),(31.6,32.3)]),
 't2':dict(vis=41.3,tail=0,anc=[(1.86,3.4,5.45),(5.38,'3d',16.55),(6.58,18.2,19.8),(10.66,24.9,26.2),(12.62,28.9,30.4),(16.42,35.7)]),
 't3':dict(vis=36.8,tail=0,anc=[(2.05,3.0,5.8),(5.85,9.0),(6.95,11.0,13.5),(8.9,16.35),(11.35,18.0),(14.35,20.0,21.8),(16.45,24.8,27.1),(20.9,29.8),(21.8,31.0,32.6)]),
 't4':dict(vis=39.9,tail=.55,anc=[(1.1,1.6),(4.0,5.0,6.4),(6.25,10.0,13.2),(8.0,16.3,17.0),(16.05,'3d',26.0),(18.3,27.1),(20.5,28.8),(24.0,31.1,32.5),(26.58,36.6,37.3),(28.4,38.25)]),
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
    _q=np.abs(a).max(1)>10**(-34/20);a=a[:min(len(a),len(a)-int(np.argmax(_q[::-1]))+int(.17*SR))]  # cola corta: la parte siguiente entra enseguida
    # recorta las pausas naturales largas: se quita el centro del silencio (con fundido de 8 ms para que no haga clic)
    w=int(.01*SR);e=np.sqrt((a[:len(a)//w*w].mean(1).reshape(-1,w)**2).mean(1));q=e<10**(-36/20);cut=[];st=None
    for z in range(len(q)+1):
        if z<len(q) and q[z]:st=z if st is None else st
        elif st is not None:
            L=(z-st)*.01
            if L>PM and st>0 and z<len(q):cut.append((st*.01+PM*.55,z*.01-PM*.45))
            st=None
    # palabras quitadas sin volver a gastar creditos: censo de 2020 (35 M) -> dato actual (~29 M): «treinta y cinco» pasa a «treinta»
    for x,y,pal in c.get('quita',[]):cut.append((x,y));W=[z for z in W if not (x-.1<z[1]<y and z[0] in pal)]
    cut.sort()
    fin=lambda t:t-sum(max(0,min(t,y)-x) for x,y in cut)
    v=a;F=int(.008*SR);r=np.linspace(0,1,F)[:,None].astype('f4')
    for x,y in cut[::-1]:
        x,y=int(x*SR),int(y*SR);v=np.concatenate([v[:x-F],v[x-F:x]*(1-r)+v[y-F:y]*r,v[y:]])
    dur=len(v)/SR+c['tail'];v=np.concatenate([v,np.zeros((int(dur*SR)-len(v),2),np.float32)]);dur=len(v)/SR
    print(k,'recortadas',len(cut),'pausas, %.2f s'%sum(y-x for x,y in cut))
    m=[[0,0]]
    for A in c['anc']:
        if A[0]=='f':T,A=A[1],A[1:]  # tiempo final directo
        else:T=fin(A[0])
        if A[1]=='3d':A=(A[0],m[-1][1]+T-m[-1][0],A[2])  # el 3D va siempre a velocidad real
        m.append([round(T,3),round(A[1],3)])
        if len(A)>2:m.append([round(T+.001,3),A[2]])
    m.append([round(dur,3),c['vis']])
    for i in range(1,len(m)):assert m[i][0]>m[i-1][0] and m[i][1]>m[i-1][1],(k,m[i-1],m[i])
    sp=[(m[i][1]-m[i-1][1])/(m[i][0]-m[i-1][0]) for i in range(1,len(m)) if m[i][0]-m[i-1][0]>.01]
    print(k,'dur %.2f'%dur,'velocidad max %.2f'%max(sp),['%.2f'%s for s in sp])
    o=wave.open(f'voces/tablero/vf{n}.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((np.clip(v,-1,1)*32767).astype('<i2').tobytes());o.close()
    json.dump([[z[0],round(fin(z[1]),3),round(fin(z[2]),3)] for z in W],open(f'voces/tablero/wf{n}.json','w'),ensure_ascii=False)
    out[k]=dict(dur=round(dur,3),map=m,trace=TR[k]['trace'])
json.dump(out,open('sync/tablero.json','w'),indent=1)
