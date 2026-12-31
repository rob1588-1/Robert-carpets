#!/usr/bin/env python3
"""Une los cuadros de cada parte de «5 maneras de romper el cerco» en el orden de la narración.
Uso: python3 scenes3d/cerco_montaje.py 3|4|5|todo NOMBRE   (video SIN audio)"""
import os,sys,subprocess as sp
P={'e':[('CERCO',0,324),('CERCO2',0,72),('FOTO',0,66),('CERCO2',138,231),('CERCO',324,648)],
'1':[('P1b',0,195),('P1a',0,552),('P1b',195,447),('P1c',0,654),('P1a',552,894)],
'2':[('P2v2a',0,540),('P2v2b',15,342),('P2v2c',0,195),('P2v2c',201,324),('P2v2c',324,654),('P2v2a',540,924),('P2v2c',657,960),('P2v2b',342,573),('P2v2b',576,792),('FOTO',66,162),('P2v2a',924,1086)],
'3':[('P3a',0,870),('P3b',0,168),('FOTO',162,411),('P3a',870,1014),('P3b',417,552),('FOTO',411,570),('P3a',1014,1152),('P3b',711,1032),('P3c',0,543),('P3b',1032,1182),('P3c',543,2049)],
'4':[('P4a',0,237),('FOTO',570,978),('P4b',0,1230)],
'5':[('P5a',0,1266),('P5b',0,1560)]}
q,N=sys.argv[1:3];L=[];ini={}
for k in ('e12345' if q=='todo' else q):
    ini[k]=len(L)/30
    for d,a,b in P[k]:L+=[f'{os.getcwd()}/out/fr_{d}/{i:04d}.jpg' for i in range(a,b)]
F=[f for f in L if not os.path.exists(f)]
if F:sys.exit(f'faltan {len(F)} cuadros, el primero {F[0]}')
D=f'out/fr_{N}';sp.run(['rm','-rf',D]);os.makedirs(D)
for i,f in enumerate(L):os.symlink(f,f'{D}/{i:05d}.jpg')
print(len(L),'cuadros',round(len(L)/30,1),'s; empieza cada parte en',{k:round(v,1) for k,v in ini.items()})
if len(sys.argv)>3:sys.exit()
sp.run(['ffmpeg','-loglevel','error','-y','-framerate','30','-i',D+'/%05d.jpg','-c:v','libx264','-preset','veryfast','-pix_fmt','yuv420p','-crf','23','-movflags','+faststart',f'out/{N}.mp4'],check=True);print('FIN',os.path.getsize(f'out/{N}.mp4')>>20,'MB')
