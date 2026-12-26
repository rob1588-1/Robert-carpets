# Arma scenes3d/rpN.html (Short "Los 5 países que Rusia protege"): base de csg1.html (motor, luces, textos) + soldados de rodea_parts.js + rpN_shots.js
# uso: python3 scenes3d/mk_rp.py 1   (luego: sed 's#\.\./#./#g' scenes3d/rp1.html > rp1.html)
import sys,re
n=sys.argv[1];src=open('scenes3d/csg1.html').read()
head=src[:src.index('// ================= TOMAS')]
helpers=src[src.index('// ================= TEXTOS'):src.index('const TOPS=')]
tail=src[src.index('const ov=document'):].replace('if(i==7)o+=links(lt);','if(typeof extra=="function")o+=extra(i,lt);').replace('if(!document.fonts){','if(!document.fonts||pend>0){')
rp=open('scenes3d/rodea_parts.js').read();sold=rp[rp.index('const camoS='):rp.index('const TROOPS=')]
shots=open(f'scenes3d/rp{n}_shots.js').read()
if n!='1':# reutiliza el mapa MR, el Il-76 y las flechas de la parte 1
  r1=open('scenes3d/rp1_shots.js').read();shots=r1[r1.index("['day'"):r1.index('const SHOTS=')]+'\n'+shots
loader="const TL=new THREE.TextureLoader(),TX={};let pend=0;function ld(k,f){pend++;TL.load('../assets/'+f,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;TX[k]=t;pend--;});}\n"
cuts=re.search(r'//CUTS=(\[[^\]]*\])',shots).group(1)
head=re.sub(r'const CUTS=\[[^\]]*\];',f'const CUTS={cuts};',head)
open(f'scenes3d/rp{n}.html','w').write(head+helpers+loader+sold+'\n'+shots+'\n'+tail)
print('ok',n)
