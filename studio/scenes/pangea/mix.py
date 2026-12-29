# Arma el Short de Pangea con voz: python3 scenes/pangea/mix.py NOMBRE  (desde studio/)
# Cada toma empieza en su palabra (VC) y se renderiza a la duración de la voz; luego une, mezcla sfx_linea a 0.06.
import json,subprocess,sys,os
name=sys.argv[1]
ANC={'p1':['Todos','Al','Al','Y'],'p2':['Después,','Por','La','Ese'],'p3':['Pero','El','Y','En']}
# ventanas de línea (en tiempo de voz)
TR={'p1':[[3.7,4.9],[19.4,20.8]],'p2':[[5.5,8.9],[13.2,16.0],[18.6,19.8]],'p3':[[2.6,4.2],[6.8,8.3]]}
CFG={}
for i,p in enumerate(['p1','p2','p3'],1):
  W=json.load(open(f'voces/pangea/v{i}.json'));vc=[0];k=0
  for a in ANC[p]:
    while not (W[k][0]==a and W[k][1]>vc[-1]+1):k+=1
    vc.append(W[k][1]-.1)
  dur=round(W[-1][2]+.15+(1.0 if p=='p3' else 0),3);vc.append(dur);CFG[p]={'map':[[0,0],[dur,dur]],'trace':TR[p],'dur':dur,'vc':vc}
  h=open(f'scenes/pangea/{p}.html').read().replace(f'<script src="{p}.js">',f'<script>window.VC={json.dumps(vc)};</script><script src="{p}.js">')
  open(f'scenes/pangea/{p}v.html','w').write(h)
json.dump(CFG,open('sync/pangea.json','w'))
L=open(f'out/{name}_list.txt','w')
for i,p in enumerate(['p1','p2','p3'],1):
  L.write(f"file '{name}_{p}.mp4'\n")
  if p in os.environ.get('KEEP','').split(',') and os.path.exists(f'out/{name}_{p}.mp4'):continue
  d=CFG[p]['dur'];n=round(d*30);h=n//2;out=f'out/fr_{name}_{p}';subprocess.run(['rm','-rf',out])
  pr=[subprocess.Popen(['node','rendv.js',f'scenes/pangea/{p}v.html',out,str(a),str(b)]) for a,b in [(0,h),(h,n)]];[x.wait() for x in pr]
  subprocess.run(['ffmpeg','-v','error','-y','-framerate','30','-i',f'{out}/%04d.jpg','-i',f'voces/pangea/v{i}.mp3','-filter_complex','[1:a]aresample=48000,aformat=channel_layouts=stereo,apad[a]','-map','0:v','-map','[a]','-t',str(d),'-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-c:a','aac','-b:a','192k','-ar','48000',f'out/{name}_{p}.mp4'],check=True)
  subprocess.run(['rm','-rf',out])
L.close()
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'out/{name}_list.txt','-c','copy',f'out/{name}_voz.mp4'],check=True)
subprocess.run(['python3','sfx_linea.py','sync/pangea.json','p1,p2,p3',f'out/{name}_sfx.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{name}_voz.mp4','-i',f'out/{name}_sfx.wav','-filter_complex','[1:a]aresample=48000,volume=0.06[s];[0:a][s]amix=inputs=2:duration=first:normalize=0[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',f'out/{name}.mp4'],check=True)
print('FIN',CFG)
