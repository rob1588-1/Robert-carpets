# hoja de revisión de un Short: un cuadro por 1,2 s con las palabras de la voz debajo: python3 scenes3d/shorts_hoja.py A hoja.jpg (usa out/NOMBRE.mp4 si se da)
import json,sys,subprocess,tempfile,glob
from PIL import Image,ImageDraw,ImageFont
sys.path.insert(0,'scenes3d');from shorts_cerco import S as Q
n,out,mp4=sys.argv[1:4];k,L=Q[n][:2];w=json.load(open(f'voces/cerco/t{k}.json'));W3=[];c=0
for a,b in L:
    W3+=[(q[0],c+(q[1]+q[2])/2-a) for q in w if a-.02<=(q[1]+q[2])/2<b];c+=round((b-a)*30)/30
T=tempfile.mkdtemp();subprocess.run(['ffmpeg','-v','error','-i',mp4,'-vf','fps=1/1.2:start_time=0:round=near,scale=165:-1',T+'/%03d.jpg'],check=True)
F=sorted(glob.glob(T+'/*.jpg'));C=12;W=165;H=293;M=Image.new('RGB',(C*W,-(-len(F)//C)*(H+34)),'#111');d=ImageDraw.Draw(M);f=ImageFont.truetype('assets/Oswald-600.ttf',11)
for j,p in enumerate(F):
    x,y=j%C*W,j//C*(H+34);M.paste(Image.open(p).resize((W,H)),(x,y));t=j*1.2;s=' '.join(q for q,m in W3 if t-.6<=m<t+.6);d.text((x+3,y+H+2),f'{t:.1f} '+s[:28],font=f,fill='#fff');d.text((x+3,y+H+16),s[28:58],font=f,fill='#fff')
M.save(out,quality=88)
