# Arma scenes3d/cerco_<n>.html (16:9) = modelos de csg1.html + cerco_base.js + cerco_<n>_shots.js  ->  y la copia en studio/
# uso: python3 scenes3d/mk_cerco.py intro
import sys,re
n=sys.argv[1];src=open('scenes3d/csg1.html').read()
head=src[:src.index('// ================= ESCENA DEL MAR')]
proj=src[src.index('// ---------------- proyección a pantalla'):src.index('// ================= TOMAS')]
tail=src[src.index('const ov=document'):].replace('if(i==7)o+=links(lt);','').replace('if(!document.fonts){','if(!document.fonts||pend>0){')
tail=re.sub(r" const d=t-CUTS\[i\];if\(i>0&&d<\.25\).*?\n",'',tail)
shots=open(f'scenes3d/cerco_{n}_shots.js').read();cuts=re.search(r'//CUTS=(\[[^\]]*\])',shots).group(1)
head=re.sub(r'const CUTS=\[[^\]]*\];',f'const CUTS={cuts};',head)
pt=re.search(r'//PARTS=(\S+)',shots);parts=''.join(open(f'scenes3d/{q}.js').read()+'\n' for q in pt.group(1).split(',')) if pt else ''
en=re.search(r'//WARP=(\{.*\})',shots);end='\n'+open('scenes3d/cerco_ritmo.js').read()+f'setWarp({en.group(1)});' if en else ''
h=head+proj+open('scenes3d/cerco_base.js').read()+parts+shots+end+'\n'+tail
h=h.replace('const W=1080,H=1920;','const W=1920,H=1080;').replace('width:1080px;height:1920px','width:1920px;height:1080px').replace('<svg id="ov" width="1080" height="1920">','<svg id="ov" width="1920" height="1080">')
open(f'scenes3d/cerco_{n}.html','w').write(h);open(f'cerco_{n}.html','w').write(h.replace('../','./'));print('ok',n,cuts)
