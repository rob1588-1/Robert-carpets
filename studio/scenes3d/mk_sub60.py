# Arma scenes3d/sub60.html: base de sarmat30.html + corea60_parts.js + sub_parts.js + sub_shots.js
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
h=h.replace('const W=1080,H=1920,D=30;','const W=1080,H=1920,D=64;')
h=re.sub(r'const CUTS=\[[^\]]*\];','const CUTS=[0,3.4,6.6,12.6,15.4,19,56,64];',h)
h=h.replace("ld('sa','clouds_sa.jpg');","ld('sa','clouds_sa.jpg');ld('dc','dc_hls.jpg');ld('namN','nam2_night.jpg');")
parts=open('scenes3d/corea60_parts.js').read()+'\n'+open('scenes3d/sub_parts.js').read()+'\n'+open('scenes3d/subin_parts.js').read()
shots=open('scenes3d/sub_shots.js').read()
tail='\n'.join(src[src.index('</script></body></html>'):])
open('scenes3d/sub60.html','w').write(h+'\n'+parts+'\n'+shots+'\n'+tail)
print('ok')
