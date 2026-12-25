# Arma scenes3d/csgN.html: base (modelos, mar, curva de la Tierra) de csg1.html + tomas de csgN_shots.js
# uso: python3 scenes3d/mk_csg.py 2   |  parte 3 reutiliza piezas de la 2: python3 scenes3d/mk_csg.py 3 2
# antes: python3 scenes3d/mk_csg.py 2   -> scenes3d/csg2.html  (luego: sed 's#\.\./#./#g' scenes3d/csg2.html > csg2.html)
import sys,re
n=sys.argv[1];src=open('scenes3d/csg1.html').read()
head=src[:src.index('// ================= TOMAS')]
helpers=src[src.index('// ================= TEXTOS'):src.index('const TOPS=')]
tail=src[src.index('const ov=document'):].replace('if(i==7)o+=links(lt);','if(typeof extra=="function")o+=extra(i,lt);').replace('if(!document.fonts){','if(!document.fonts||pend>0){')
shots=open(f'scenes3d/csg{n}_shots.js').read()
# piezas de partes anteriores (solo lo que va antes de 'const SHOTS=[')
pre=''
for k in sys.argv[2:]:
    t=open(f'scenes3d/csg{k}_shots.js').read();pre+=t[:t.index('const SHOTS=[')]+'\n'
pre=re.sub(r'//CUTS=\[[^\]]*\]','',pre)
loader="const TL=new THREE.TextureLoader(),TX={};let pend=0;function ld(k,f){pend++;TL.load('../assets/'+f,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;TX[k]=t;pend--;});}\n"
shots=loader+pre+shots
cuts=re.search(r'//CUTS=(\[[^\]]*\])',shots).group(1)
head=re.sub(r'const CUTS=\[[^\]]*\];',f'const CUTS={cuts};',head)
open(f'scenes3d/csg{n}.html','w').write(head+helpers+shots+'\n'+tail)
print('ok',n)
