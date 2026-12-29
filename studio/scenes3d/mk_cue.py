# Arma scenes3d/cueN.html = base de cue1.html (mapa, luces, helicópteros, submarino, antenas y ayudas) + scenes3d/cueN_shots.js
# Uso: python3 scenes3d/mk_cue.py 2   (luego: sed 's#\.\./#./#g' scenes3d/cue2.html > cue2.html)
import sys
n=sys.argv[1];s=open('scenes3d/cue1.html').read()
a=s.index('// ---------- tomas ----------');b=s.index('function render(t)')
keep=('function setLay','function hideAll','function placeHelis','const HP0','function fog','function shotAt','const ov=')
common='\n'.join(l for l in s[a:b].split('\n') if l.startswith(keep))
open(f'scenes3d/cue{n}.html','w').write(s[:a]+'// ---------- comunes ----------\n'+common+'\n// ---------- tomas ----------\n'+open(f'scenes3d/cue{n}_shots.js').read()+'\n'+s[b:])
print('ok',n)
