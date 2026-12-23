# Arma scenes3d/corea60.html: piezas base de sarmat30.html + corea60_parts.js + tomas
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
h=h.replace('const W=1080,H=1920,D=30;','const W=1080,H=1920,D=77;')
h=re.sub(r'const CUTS=\[[^\]]*\];','const CUTS=[0,1.6,3.4,6.0,10.6,14.4,16.4,18.6,21.2,23.8,28.2,35.8,38.1,43.2,47.0,49.8,52.2,55.0,58.0,60.6,62.8,68.2,70.0,72.6,77];',h)
h=h.replace("ld('sa','clouds_sa.jpg');","ld('sa','clouds_sa.jpg');ld('dc','dc_hls.jpg');ld('namN','nam2_night.jpg');")
parts=open('scenes3d/corea60_parts.js').read()
shots=open('scenes3d/corea60_shots.js').read()
tail='\n'.join(src[src.index('</script></body></html>'):])
open('scenes3d/corea60.html','w').write(h+'\n'+parts+'\n'+shots+'\n'+tail)
print('ok')
