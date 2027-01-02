# recorta las pausas de la voz (>0,22 s -> 0,20 s): python3 scenes3d/cerco_voz.py voces/cerco  -> tX.wav (48k estéreo) + tX.json
import json,subprocess,sys,numpy as np,wave
import os
KS=os.environ.get('KS','e12345');D=sys.argv[1];SR=48000;MAX=.22;KEEP=.20;tot=0
for k in KS:
    W=json.load(open(f'{D}/v{k}.json'))
    raw=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{D}/v{k}.mp3','-ar',str(SR),'-ac','1','-f','s16le','-'],capture_output=True,check=True).stdout,'<i2').astype(float)
    raw=np.pad(raw,(0,SR//2))
    # nivel cada 10 ms, para medir el silencio de verdad y no solo las marcas
    h=SR//100;rms=np.sqrt(np.mean(raw[:len(raw)//h*h].reshape(-1,h)**2,axis=1));umb=max(90,np.percentile(rms,95)*.022)
    cuts=[]
    for a,b in zip(W,W[1:]):
        if b[1]-a[2]<.1:continue
        i0,i1=int((a[2]-.12)*100),int((b[1]+.12)*100);best=(0,0);s=None
        for i in range(max(0,i0),min(i1,len(rms))+1):
            q=i<min(i1,len(rms)) and rms[i]<umb
            if q and s is None:s=i
            if not q and s is not None:
                if i-s>best[1]-best[0]:best=(s,i)
                s=None
        d=(best[1]-best[0])/100
        if d>MAX:m=(best[0]+best[1])/200;x=(d-KEEP)/2;cuts.append((m-x,m+x))
    fin=W[-1][2]+.15;cuts.append((fin,9e9));out=np.zeros(0);p=0.;f=int(.006*SR)
    for a,b in cuts:
        seg=raw[int(p*SR):int(a*SR)].copy();seg[:f]*=np.linspace(0,1,f);seg[-f:]*=np.linspace(1,0,f);out=np.concatenate([out,seg]);p=b
    T=lambda t:t-sum(min(t,b)-a for a,b in cuts if t>a)
    json.dump([[w,round(T(x),3),round(T(y),3)] for w,x,y in W],open(f'{D}/t{k}.json','w'),ensure_ascii=False)
    o=wave.open(f'{D}/t{k}.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes(np.repeat(np.clip(out,-32767,32767).astype('<i2'),2).tobytes());o.close()
    tot+=len(out)/SR;print(k,round(W[-1][2],1),'->',round(len(out)/SR,2),len(cuts)-1,'recortes')
print('total',round(tot,1))
