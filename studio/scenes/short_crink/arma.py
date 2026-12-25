# Shorts verticales CRINK (1080x1920) armados con las tomas del video largo.
# python3 scenes/short_crink/arma.py s1|s2  -> out/SC_<s>_silent.mp4
import sys,os,subprocess
from PIL import Image,ImageDraw,ImageFont
R='real/crink/';M=R+'m3d/'
SH={
's1':[(M+'c5_1.mp4',0.3,3.6,'BOMBARDEAN IRÁN'),
      (R+'j01_jamenei_memorial.mp4',0,2.6,'SU LÍDER MUERE|EL PRIMER DÍA'),
      (M+'c5_2.mp4',0.6,2.2,'IRÁN|TENÍA AMIGOS'),
      (M+'c3_1.mp4',0.3,3.0,'RUSIA|EL MAYOR ARSENAL'),
      (M+'c3_6.mp4',0.3,3.0,'CHINA|EL EJÉRCITO MÁS GRANDE'),
      (M+'c5_10.mp4',0.5,2.6,'PACTOS|FIRMADOS'),
      (R+'fz_z03_putin_pezeshkian_caminan.mp4',0,3.8,'¿Y QUÉ HICIERON?'),
      (M+'c5_7.mp4',0.3,3.0,'CHINA|PIDIÓ PAZ'),
      (M+'m8.mp4',0.3,3.6,'NI UN AVIÓN|NI UN SOLDADO'),
      (M+'c5_9.mp4',0.3,2.6,'¿LO DEJARON|SOLO?'),
      (M+'c5_13.mp4',0.3,4.0,'UNA AYUDA|QUE NO SE VE'),
      ('END',0,4.0,'')],
's2':[(M+'c3_7.mp4',0.3,3.0,'NUNCA|HABÍA PASADO'),
      (R+'fz_f07_soldados_nk_plaza_roja.mp4',0,3.0,'SOLDADOS DE KIM|EN EUROPA'),
      (M+'c2b_2.mp4',0.3,4.8,'11.000 SOLDADOS|EN TREN HASTA KURSK'),
      (M+'c2b_1.mp4',1.6,3.6,'+12 MILLONES|DE PROYECTILES'),
      (R+'kr_kim_vostochny.mp4',0,2.2,'¿POR QUÉ?'),
      (R+'kr_putin_kim_tratado_2024.mp4',0,3.0,'TRATADO|DE DEFENSA MUTUA'),
      (M+'c6_4.mp4',0.3,2.6,'SI ATACAN A UNO…'),
      (M+'m3.mp4',0.5,2.6,'ALGO|MÁS GRANDE'),
      (M+'x3d_ojivas.mp4',0.3,3.6,'+6.000|OJIVAS NUCLEARES'),
      (M+'c6_8.mp4',0.3,3.2,'UN MUNDO|SIN LAS REGLAS DE EE. UU.'),
      ('END',0,3.6,'')]}
# inicio de cada toma = tiempo de la palabra ancla en la voz (voces/short_crink/<s>.json)
VO={'s2':[0,3.564,6.473,11.636,14.982,16.8,19.491,22.0,24.509,27.964,31.309]}
W,H=1080,1920
F=lambda s:ImageFont.truetype('assets/Oswald-700.ttf',s)
def card(txt,path):
    im=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(im)
    ls=txt.split('|');y=235
    for k,l in enumerate(ls):
        f=F(118 if k==0 else 84);w=d.textlength(l,font=f)
        d.text(((W-w)/2,y),l,font=f,fill=(255,210,26) if k==0 else (255,255,255),stroke_width=7,stroke_fill=(0,0,0))
        y+=135 if k==0 else 100
    im.save(path)
def endcard(path):
    im=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(im)
    for k,(l,s,c) in enumerate([('MÍRALO COMPLETO',110,(255,210,26)),('EN MI CANAL',90,(255,255,255))]):
        f=F(s);w=d.textlength(l,font=f);d.text(((W-w)/2,300+k*140),l,font=f,fill=c,stroke_width=7,stroke_fill=(0,0,0))
    f=F(70);l='VER VIDEO COMPLETO';w=d.textlength(l,font=f)
    d.rounded_rectangle(((W-w)/2-40,1400,(W+w)/2+40,1520),24,fill=(200,20,20),outline=(255,255,255),width=5)
    d.text(((W-w)/2,1410),l,font=f,fill=(255,255,255))
    im.save(path)
def main(s,voz=False):
    T=f'out/sc_{s}';os.makedirs(T,exist_ok=True);parts=[];L=SH[s]
    if voz:
        import json;W_=json.load(open(f'voces/short_crink/{s}.json'));st=VO[s]+[W_[-1][2]+1.0]
        L=[(f,ss,round(st[i+1]-st[i],3),txt) for i,(f,ss,d,txt) in enumerate(L)]
    for i,(f,ss,d,txt) in enumerate(L):
        png=f'{T}/t{i}.png';o=f'{T}/p{i:02d}.mp4';parts.append(o)
        if f=='END':
            endcard(png)
            vf=(f"[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.25[b];"
                f"[0:v]scale=1080:608,fps=30[f];[b][f]overlay=0:656[v];[v][1:v]overlay=0:0,format=yuv420p[o]")
            cmd=['ffmpeg','-nostdin','-v','error','-y','-loop','1','-t',str(d),'-i','portadas/CRINK_portada.jpg','-i',png]
        else:
            card(txt,png)
            vf=(f"[0:v]fps=30,tpad=stop_mode=clone:stop_duration=6,trim=0:{d},setpts=PTS-STARTPTS,split[a][c];"
                f"[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.3[b];"
                f"[c]scale=-2:1000,crop=1080:1000[f];[b][f]overlay=0:520[v];[v][1:v]overlay=0:0,format=yuv420p[o]")
            cmd=['ffmpeg','-nostdin','-v','error','-y','-ss',str(ss),'-i',f,'-loop','1','-t',str(d),'-i',png]
        cmd+=['-filter_complex',vf,'-map','[o]','-t',str(d),'-r','30','-c:v','libx264','-crf','19','-preset','veryfast',o]
        subprocess.run(cmd,check=True)
    open(f'{T}/l.txt','w').write(''.join(f"file '{os.path.abspath(p)}'\n" for p in parts))
    if not voz:
        out=f'out/SC_{s}_silent.mp4'
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',f'{T}/l.txt','-f','lavfi','-i','anullsrc=r=48000:cl=stereo',
                    '-map','0:v','-map','1:a','-shortest','-c:v','copy','-c:a','aac',out],check=True)
    else:
        out=f'out/SC_{s}_voz.mp4';tot=sum(x[2] for x in L)
        subprocess.run(['python3','sfx.py','sync/short_crink.json',s,f'{T}/sfx.wav'],check=True)
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',f'{T}/l.txt','-i',f'voces/short_crink/{s}.mp3','-i',f'{T}/sfx.wav',
          '-filter_complex',f"[1:a]apad,atrim=0:{tot}[v];[2:a]volume=0.07,apad,atrim=0:{tot}[x];[v][x]amix=inputs=2:normalize=0,aformat=sample_rates=48000:channel_layouts=stereo[a]",
          '-map','0:v','-map','[a]','-t',str(tot),'-c:v','copy','-c:a','aac','-b:a','192k',out],check=True)
    print('OK',out)
main(sys.argv[1],len(sys.argv)>2 and sys.argv[2]=='voz')
