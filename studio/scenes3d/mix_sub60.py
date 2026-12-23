# Monta el Short del submarino: cuadros 3D (out/fr_SUB) + mapas del video original (19–32 s y 44–56 s)
# con sus subtítulos difuminados y nuestros rótulos encima (out/ov_SUB). Uso: python3 scenes3d/mix_sub60.py ORIGINAL.mp4 NOMBRE
import sys,os,subprocess,glob
from PIL import Image,ImageFilter
src,name=sys.argv[1],sys.argv[2]
FPS=30;D=64
MAPS=[(19,32),(44,56)]
tmp='out/tmp_submap';os.makedirs(tmp,exist_ok=True)
seq='out/fr_SUB_all';os.makedirs(seq,exist_ok=True)
for f in glob.glob(seq+'/*'):os.remove(f)
for a,b in MAPS:
    for f in glob.glob(tmp+'/*'):os.remove(f)
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-t',str(b-a),'-i',src,'-vf','fps=30,scale=1080:1920:flags=lanczos','-q:v','2',tmp+'/%04d.jpg'],check=True)
    fr=sorted(glob.glob(tmp+'/*.jpg'))
    for k in range((b-a)*FPS):
        n=a*FPS+k;im=Image.open(fr[min(k,len(fr)-1)]).convert('RGB')
        band=im.crop((0,1545,1080,1745)).filter(ImageFilter.GaussianBlur(18));im.paste(band,(0,1545))
        ov=f'out/ov_SUB/{n:04d}.png'
        if os.path.exists(ov):
            o=Image.open(ov).convert('RGBA');im=im.convert('RGBA');im.alpha_composite(o);im=im.convert('RGB')
        im.save(f'{seq}/{n:04d}.jpg',quality=92)
for n in range(D*FPS):
    p=f'{seq}/{n:04d}.jpg'
    if not os.path.exists(p):os.symlink(os.path.abspath(f'out/fr_SUB/{n:04d}.jpg'),p)
subprocess.run(['ffmpeg','-v','error','-y','-framerate','30','-i',seq+'/%04d.jpg','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium',f'out/{name}.mp4'],check=True)
print('ok',f'out/{name}.mp4')
