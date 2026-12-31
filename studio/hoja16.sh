#!/bin/bash
# uso: bash hoja16.sh pagina.html salida.jpg t1 t2 ...  (hoja de cuadros 16:9, 3 procesos a la vez)
pg=$1; o=$2; shift 2; for x in "$@"; do rm -f "out/chk_$x.jpg"; done; T=("$@"); for k in 0 1 2; do A=(); for ((i=k;i<${#T[@]};i+=3)); do A+=("${T[$i]}"); done; [ ${#A[@]} -gt 0 ] && node chk16.js $pg "${A[@]}" & done; wait
python3 - "$o" "$@" <<'P'
import sys
from PIL import Image
o,*T=sys.argv[1:];n=len(T);r=(n+2)//3;c=Image.new('RGB',(1920,360*r))
for i,t in enumerate(T):c.paste(Image.open(f'out/chk_{t}.jpg').resize((640,360)),(i%3*640,i//3*360))
c.save(o,quality=88)
P
