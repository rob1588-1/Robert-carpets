# Arma scenes3d/rodea1.html: base de sarmat30.html + corea60_parts.js + rodea_parts.js + rodea_shots.js
import re,sys
PART=sys.argv[1] if len(sys.argv)>1 else '1'
src_=open('scenes3d/mk_sub60.py').read();exec(src_[:src_.index("open('scenes3d/sub60.html'")])
CF={'1':(27,'[0,2.6,5.8,8.8,12.4,15.6,19.6,23.5,27]'),'2':(26,'[0,3.4,7,10.4,13.8,17.4,21,26]'),'3':(28,'[0,3.4,6.8,10.2,13.6,17,20.4,24,28]')}[PART]
h=h.replace('D=64;','D=%d;'%CF[0]);h=re.sub(r'const CUTS=\[[^\]]*\];','const CUTS=%s;'%CF[1],h)
parts=open('scenes3d/corea60_parts.js').read()+'\n'+open('scenes3d/rodea_parts.js').read()
shots=open('scenes3d/rodea_shots.js').read()+('\n'+open('scenes3d/rodea2_shots.js').read() if PART in '23' else '')+('\n'+open('scenes3d/rodea3_shots.js').read() if PART=='3' else '')
open('scenes3d/rodea%s.html'%PART,'w').write(h+'\n'+parts+'\n'+shots+'\n'+tail);print('ok')
