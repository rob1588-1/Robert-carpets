# Arma scenes3d/crink3d.html: piezas base de sarmat30.html + corea60_parts.js + tomas
import re
src=open('scenes3d/sarmat30.html').read().split('\n')
keep=[]
skip=False
drop=('const CL=','const CAM=','const EV1=','const MS=','const PA=','const GL=','const ST=','const MP=')
i=0
head=[]
for ln in src:
    if ln.startswith('// ---------- tomas'):break
    if any(ln.startswith(d) for d in drop):
        skip=not ln.rstrip().endswith('})();') and not ln.startswith('const CAM=') and not ln.startswith('const EV1=')
        continue
    if skip:
        if ln.rstrip().endswith('})();'):skip=False
        continue
    head.append(ln)
h='\n'.join(head)
h=h.replace('const W=1080,H=1920,D=30;','const W=1920,H=1080,D=24;').replace('width:1080px;height:1920px','width:1920px;height:1080px').replace('<svg id="ov" width="1080" height="1920">','<svg id="ov" width="1920" height="1080">')
h=re.sub(r'const CUTS=\[[^\]]*\];','const CUTS=[0,3.4,6.4,9.4,13.0,16.4,19.6,24.0];',h)
h=h.replace("ld('sa','clouds_sa.jpg');","ld('sa','clouds_sa.jpg');ld('dc','dc_hls.jpg');ld('namN','nam2_night.jpg');")
parts=open('scenes3d/corea60_parts.js').read()
shots=open('scenes3d/crink3d_shots.js').read()
tail='\n'.join(src[src.index('</script></body></html>'):])
open('scenes3d/crink3d.html','w').write(h+'\n'+parts+'\n'+shots+'\n'+tail)
print('ok')
