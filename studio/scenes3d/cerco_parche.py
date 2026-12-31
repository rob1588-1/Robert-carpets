# mete los cuadros corregidos en el video ya codificado, sin redibujar lo demás:
# python3 scenes3d/cerco_parche.py out/CERCO_ES.mp4 out/fr_ESfix out/plan_esfix.json out/CERCO_ES_final.mp4
import sys,json,subprocess,os
V,FR,PL,OUT=sys.argv[1:5];F={p[0] for p in json.load(open(PL))['plan']};n=1920*1080*3//2;miss=[f for f in F if not os.path.exists(f'{FR}/{f:05d}.jpg')];assert not miss,len(miss)
a=subprocess.Popen(['ffmpeg','-v','error','-i',V,'-map','0:v','-f','rawvideo','-pix_fmt','yuv420p','-'],stdout=subprocess.PIPE,bufsize=n)
# los arreglos llegan en orden por otra tubería
L=sorted(F);b=subprocess.Popen(['ffmpeg','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-f','rawvideo','-'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,bufsize=n)
import threading
def al():
    for f in L:b.stdin.write(open(f'{FR}/{f:05d}.jpg','rb').read())
    b.stdin.close()
threading.Thread(target=al,daemon=True).start()
c=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','yuv420p','-s','1920x1080','-framerate','30','-i','-','-i',V,'-map','0:v','-map','1:a','-c:a','copy','-c:v','libx264','-preset','veryfast','-crf','20','-maxrate','10M','-bufsize','20M','-movflags','+faststart',OUT],stdin=subprocess.PIPE)
i=0
while True:
    x=a.stdout.read(n)
    if len(x)<n:break
    if i in F:x=b.stdout.read(n);assert len(x)==n
    c.stdin.write(x);i+=1
c.stdin.close();c.wait();print(i,'cuadros,',len(F),'corregidos')
