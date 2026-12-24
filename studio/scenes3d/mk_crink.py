# Arma crink_intro.html (16:9): base de sarmat30.html + crink_parts.js + crink_intro_shots.js
import re
src_=open('scenes3d/mk_sub60.py').read();exec(src_[:src_.index("h=h.replace('const W=1080")])
h=h.replace('const W=1080,H=1920,D=30;','const W=1920,H=1080,D=33.4;').replace('width:1080px;height:1920px','width:1920px;height:1080px').replace('<svg id="ov" width="1080" height="1920">','<svg id="ov" width="1920" height="1080">')
h=re.sub(r'const CUTS=\[[^\]]*\];','const CUTS=[0,3,5.8,9.4,14.4,17,20,23,25.8,30.4,33.4];',h)
tail='\n'.join(src[src.index('</script></body></html>'):])
open('scenes3d/crink_intro.html','w').write(h+'\n'+open('scenes3d/crink_parts.js').read()+'\n'+open('scenes3d/crink_intro_shots.js').read()+'\n'+tail);print('ok')
