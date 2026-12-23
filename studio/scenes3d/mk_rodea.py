# Arma scenes3d/rodea1.html: base de sarmat30.html + corea60_parts.js + rodea_parts.js + rodea_shots.js
import re
src_=open('scenes3d/mk_sub60.py').read();exec(src_[:src_.index("open('scenes3d/sub60.html'")])
h=h.replace('D=64;','D=27;');h=re.sub(r'const CUTS=\[[^\]]*\];','const CUTS=[0,2.6,5.8,8.8,12.4,15.6,19.6,23.5,27];',h)
parts=open('scenes3d/corea60_parts.js').read()+'\n'+open('scenes3d/rodea_parts.js').read()
shots=open('scenes3d/rodea_shots.js').read()
open('scenes3d/rodea1.html','w').write(h+'\n'+parts+'\n'+shots+'\n'+tail);print('ok')
