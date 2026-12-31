# comprueba con Whisper que no falta ninguna palabra: python3 scenes3d/oye.py voces/cerco es e 1 2
import re,unicodedata,json,sys,subprocess,difflib,numpy as np
from faster_whisper import WhisperModel
D,L,*K=sys.argv[1:];m=WhisperModel('small',compute_type='int8',cpu_threads=2)
n=lambda s:re.findall(r'[a-z0-9]+',unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode())
for k in K:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{D}/t{k}.wav','-ar','16000','-ac','1','-f','s16le','-'],capture_output=True,check=True).stdout,'<i2').astype('float32')/32768
    s,_=m.transcribe(a,language=L,beam_size=1);h=n(' '.join(x.text for x in s));w=n(' '.join(x[0] for x in json.load(open(f'{D}/t{k}.json'))))
    print(k,[(' '.join(w[a:b]),' '.join(h[c:d])) for t,a,b,c,d in difflib.SequenceMatcher(None,w,h,False).get_opcodes() if t!='equal'],flush=True)
