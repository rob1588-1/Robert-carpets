# Arma scenes3d/pxN.html (Short "Países que ya no existen"): base de csg1.html (motor, luces, textos) + pxN_shots.js
# uso: python3 scenes3d/mk_px.py 1   (luego: sed 's#\.\./#./#g' scenes3d/px1.html > px1.html)
import sys,re
n=sys.argv[1];P=sys.argv[2] if len(sys.argv)>2 else 'px';src=open('scenes3d/csg1.html').read()
head=src[:src.index('// ================= TOMAS')]
helpers=src[src.index('// ================= TEXTOS'):src.index('const TOPS=')]
tail=src[src.index('const ov=document'):].replace('if(i==7)o+=links(lt);','if(typeof extra=="function")o+=extra(i,lt);').replace('if(!document.fonts){','if(!document.fonts||pend>0){')
rp=open('scenes3d/rodea_parts.js').read();sold=rp[rp.index('const camoS='):rp.index('const TROOPS=')]
shots=open(f'scenes3d/{P}{n}_shots.js').read()
loader="const TL=new THREE.TextureLoader(),TX={};let pend=0;function ld(k,f){pend++;TL.load('../assets/'+f,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;TX[k]=t;pend--;});}\n"
cuts=re.search(r'//CUTS=(\[[^\]]*\])',shots).group(1)
head=head.replace('R.setPixelRatio(1);','R.setPixelRatio(2);')
head=re.sub(r'const CUTS=\[[^\]]*\];',f'const CUTS={cuts};',head)
out=(head+helpers+loader+'\n'+shots+'\n'+tail).replace('AX.drawImage(R.domElement,0,0);','AX.drawImage(R.domElement,0,0,W,H);')
open(f'scenes3d/{P}{n}.html','w').write(out)
print('ok',n)
