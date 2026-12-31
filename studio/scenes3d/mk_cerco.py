# Arma scenes3d/cerco_<n>.html (16:9) = modelos de csg1.html + cerco_base.js + cerco_<n>_shots.js  ->  y la copia en studio/
# uso: python3 scenes3d/mk_cerco.py intro
import sys,re
n=sys.argv[1];src=open('scenes3d/csg1.html').read()
head=src[:src.index('// ================= ESCENA DEL MAR')]
proj=src[src.index('// ---------------- proyección a pantalla'):src.index('// ================= TOMAS')]
tail=src[src.index('const ov=document'):].replace('if(i==7)o+=links(lt);','').replace('if(!document.fonts){','if(!document.fonts||pend>0){')
tail=re.sub(r" const d=t-CUTS\[i\];if\(i>0&&d<\.25\).*?\n",'',tail)
shots=open(f'scenes3d/cerco_{n}_shots.js').read();cuts=re.search(r'//CUTS=(\[[^\]]*\])',shots).group(1)
head=re.sub(r'const CUTS=\[[^\]]*\];',f'const CUTS={cuts};',head)
pt=re.search(r'//PARTS=(\S+)',shots);parts=''.join(open(f'scenes3d/{q}.js').read()+'\n' for q in pt.group(1).split(',')) if pt else ''
en=re.search(r'//WARP=(\{.*\})',shots);end='\n'+open('scenes3d/cerco_ritmo.js').read()+f'setWarp({en.group(1)});' if en else ''
h=head+proj+open('scenes3d/cerco_base.js').read()+parts+shots+end+'\n'+tail
h=h.replace('const W=1080,H=1920;','const W=1920,H=1080;').replace('width:1080px;height:1920px','width:1920px;height:1080px').replace('<svg id="ov" width="1080" height="1920">','<svg id="ov" width="1920" height="1080">')
# mar sin vibración: cada capa de olas se apaga cuando es más fina que un punto de la pantalla
OLD=re.search(r" float Hh\(vec2 p\)\{.*?return s;\}\n",h,re.S).group(0)
h=h.replace(OLD,""" float Hh(vec2 p,float w){float k0=1.-smoothstep(12.,40.,w);float s=k0*(sin(dot(p,vec2(.05,.017))+t*1.1)*.55+sin(dot(p,vec2(-.026,.06))+t*.9)*.45+sin(dot(p,vec2(.1,-.045))+t*1.7)*.22);
  mat2 r=mat2(.8,.6,-.6,.8);vec2 q=p*.07;float m=w*.07;s+=mix(.5,ns(q+vec2(t*.05,0.)),1.-smoothstep(.12,.45,m))*.9;q=r*q*3.1;m*=3.1;s+=mix(.5,ns(q-vec2(0.,t*.12)),1.-smoothstep(.12,.45,m))*.38;q=r*q*3.3;m*=3.3;s+=mix(.5,ns(q+t*.3),1.-smoothstep(.12,.45,m))*.13;q=r*q*3.2;m*=3.2;s+=mix(.5,ns(q-t*.5),1.-smoothstep(.12,.45,m))*.05;return s;}
""")
A="float e=.35+d*.002;";B="float h0=Hh(p),hx=Hh(p+vec2(e,0.)),hz=Hh(p+vec2(0.,e));"
assert h.count(A)==1 and h.count(B)==1
h=h.replace(A,"float w=max(length(dFdx(p)),length(dFdy(p)));float e=.35+d*.002;").replace(B,"float h0=Hh(p,w),hx=Hh(p+vec2(e,0.),w),hz=Hh(p+vec2(0.,e),w);")
open(f'scenes3d/cerco_{n}.html','w').write(h);open(f'cerco_{n}.html','w').write(h.replace('../','./'));print('ok',n,cuts)
