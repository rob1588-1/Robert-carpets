#!/bin/bash
# uso: bash lote.sh sync/X.json PREFIJO t1 t2 ...  -> out/PREFIJO_tN.mp4 (sin audio). Usa tNv.html ya construidos.
# Reparte todas las partes en trozos de 40 cuadros entre 4 procesos (asi las tomas 3D pesadas no dejan nucleos parados).
sy=$1; P=$2; shift 2
dur(){ python3 -c "import json;print(round(json.load(open('$sy'))['$1']['dur']*30))"; }
for n in "$@"; do rm -rf out/fr_${P}_$n; N=$(dur $n); for ((a=0;a<N;a+=40)); do b=$((a+40)); [ $b -gt $N ] && b=$N; echo "${n}v.html out/fr_${P}_$n $a $b"; done; done | xargs -P4 -L1 node rendv.js
for n in "$@"; do N=$(dur $n); f=$(ls out/fr_${P}_$n | wc -l)
 [ "$f" = "$N" ] || { echo "FALTAN CUADROS $n $f/$N"; continue; }
 ffmpeg -loglevel error -y -framerate 30 -i out/fr_${P}_$n/%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 17 -movflags +faststart out/${P}_$n.mp4 && echo FIN $n; done
echo TODO_FIN
