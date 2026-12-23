# PRUEBA (no va en el video): sala de control dentro del Borei transparente -> scenes3d/subin_test.html
import re
src_=open('scenes3d/mk_sub60.py').read();exec(src_[:src_.index("open('scenes3d/sub60.html'")])
h=h.replace('D=64;','D=7;');h=re.sub(r'const CUTS=\[[^\]]*\];','const CUTS=[0];',h)
parts+='\n'+open('scenes3d/subin_parts.js').read()
i0=shots.index('const SHOTS=[');i1=shots.index('\n];',i0)+3
shots=shots[:i0]+"const SHOTS=[t=>{CR.go(t);return [[CR.s,CR.cam]];}];"+shots[i1:]
shots=shots.replace('const MAPS=[5];','const MAPS=[];')
i0=shots.index('const CAPS=');i1=shots.index(';',shots.index(']]',i0))+1
shots=shots[:i0]+"const CAPS=[[0,'DENTRO VIVEN MÁS|DE CIEN MARINEROS'],[3.6,'QUE PASAN MESES|SIN VER EL SOL.']];"+shots[i1:]
shots=re.sub(r"const TOPS=\{.*?\};","const TOPS={0:['+100 MARINEROS','MESES BAJO EL HIELO',.3]};",shots,flags=re.S)
open('scenes3d/subin_test.html','w').write(h+'\n'+parts+'\n'+shots+'\n'+tail);print('ok')
