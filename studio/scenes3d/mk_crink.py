# Arma crink_PARTE.html (16:9): base de sarmat30.html + crink_parts.js + crink_common.js + crink_PARTE_shots.js
# uso: python3 scenes3d/mk_crink.py intro|c1
import re
src_=open('scenes3d/mk_sub60.py').read();exec(src_[:src_.index("h=h.replace('const W=1080")])
h=h.replace('const W=1080,H=1920,D=30;','const W=1920,H=1080,D=33.4;').replace('width:1080px;height:1920px','width:1920px;height:1080px').replace('<svg id="ov" width="1080" height="1920">','<svg id="ov" width="1920" height="1080">')
import sys
P=sys.argv[1] if len(sys.argv)>1 else 'intro'
CUTS={'intro':'[0,3,5.8,9.4,14.4,17,20,23,25.8,30.4,33.4]','c1':'[0,3,7.4,11.2,15,18.2,21.8,25.4,29,32.6,36.2,39.2,42.2,46.6]','c2':'[0,3.2,6.8,10,13.6,17.2,20.2,23.8,27,30.6,34.2,38.2]','c3':'[0,3,6.6,10,12.4,14.8,18.4,22,25.4,28.8,32.4,36,39.4,43.4]','c4':'[0,3.4,6.8,10.2,13.4,16.8,20,23.6,27.4,30.2,33.4,36.4,39,41.4,43.8,47]','c5':'[0,2.8,6.4,10,12.4,15.6,18.6,22.8,26.4,30.6,33,36.6,40,43.6,46.8]','c6':'[0,2.6,6,8.4,12.2,15,17.8,22.2,26.4,30.4,34.6,38.4,42.4,46]','c2b':'[0,3,7,10.4,13.2,17.2,20.8,24.2,28,32,35]'}[P]
h=re.sub(r'const CUTS=\[[^\]]*\];','const CUTS=%s;'%CUTS,h);h=h.replace('D=33.4;','D=%s;'%CUTS.strip('[]').split(',')[-1])
TS=1.4  # cámara y animaciones más lentas (pedido del usuario: movimientos menos bruscos)
tail='\n'.join(src[src.index('</script></body></html>'):])
open('scenes3d/crink_%s.html'%P,'w').write(h+'\n'+open('scenes3d/crink_parts.js').read()+'\n'+open('scenes3d/crink_common.js').read().replace('function render(t){','function render(t){t/=%s;'%TS)+'\n'+open('scenes3d/crink_%s_shots.js'%P).read()+'\n'+tail);print('ok')
