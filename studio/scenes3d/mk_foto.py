# Escenas con FOTOS REALES (16:9, sin 3D, rápidas de renderizar) para «5 maneras de romper el cerco».
# uso: python3 scenes3d/mk_foto.py  ->  cerco_foto.html ; cuadros en out/fr_FOTO ; los rangos se usan en cerco_montaje.py
import re
src=open('scenes3d/csg1.html').read().replace('../','./');fonts='\n'.join(re.findall(r'@font-face\{.*?\}',src,re.S))
C=open('scenes3d/cerco_comun.js').read();C3=open('scenes3d/cerco_comun3.js').read()
def L(s,k):return next(l for l in s.split('\n') if l.startswith(k))
a=C3.index('const PIC=');PIC=C3[a:C3.index('function icon(')]
fn='\n'.join([L(C,'const fade='),L(C,'const txt='),L(C,'function big('),L(C,'function num('),PIC,L(C3,'function icon(')])
js=open('scenes3d/cerco_foto_shots.js').read()
h=f'''<!doctype html><meta charset="utf-8"><style>{fonts}
body{{margin:0;background:#000;overflow:hidden}}canvas,svg{{position:absolute;left:0;top:0}}</style>
<canvas id="c" width="1920" height="1080"></canvas><svg id="ov" width="1920" height="1080"></svg><script>
const W=1920,H=1080,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u,eo=x=>1-Math.pow(1-x,3),io=x=>x*x*(3-2*x);
{fn}
{js}</script>'''
open('cerco_foto.html','w').write(h);print('ok',len(h)>>10,'KB, fuentes',fonts.count('@font-face'))
