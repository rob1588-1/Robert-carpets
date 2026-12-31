# Genera una frase con ElevenLabs (con marcas de tiempo), aplica atempo 1.1 y guarda mp3 + json [palabra, ini, fin].
# Uso: python3 voz_x.py voces/misiles/x_NOMBRE "texto"
import sys,json,base64,subprocess,urllib.request
out,txt=sys.argv[1],sys.argv[2]
VOZ=sys.argv[3] if len(sys.argv)>3 else 'dlGxemPxFMTY7iXagmOj'  # por defecto Fernando
req=urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/'+VOZ+'/with-timestamps?output_format=mp3_44100_128',
 data=json.dumps({'text':txt,'model_id':'eleven_v4'}).encode(),headers={'xi-api-key':'proxy-injected','Content-Type':'application/json'})
r=json.load(urllib.request.urlopen(req,timeout=180))
d,n=out.rsplit('/',1);raw=f'{d}/raw_{n}.mp3'
open(raw,'wb').write(base64.b64decode(r['audio_base64']))
subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af','atempo=1.1',out+'.mp3'],check=True)
a=r['alignment'];ch,st,en=a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']
W=[];cur='';s=None;e=0
for c,x,y in zip(ch,st,en):
  if c.isspace():
    if cur:W.append([cur,round(s/1.1,3),round(e/1.1,3)]);cur=''
  else:
    if not cur:s=x
    cur+=c;e=y
if cur:W.append([cur,round(s/1.1,3),round(e/1.1,3)])
json.dump(W,open(out+'.json','w'),ensure_ascii=False)
print(out,len(txt),'car.',W[-1][2],'s')
