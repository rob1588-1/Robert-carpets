#!/bin/bash
# Une las tomas de «1. Salir por la fuerza» en el orden de la narración (a = mapa, b = mar, c = bosque/submarino). uso: bash scenes3d/cerco_p1_montaje.sh NOMBRE
rm -rf out/fr_P1; mkdir -p out/fr_P1; n=0; add(){ for ((i=$2;i<$3;i++)); do ln -s "$PWD/out/fr_P1$1/$(printf %04d $i).jpg" "out/fr_P1/$(printf %04d $n).jpg"; n=$((n+1)); done; }
add b 0 195; add a 0 552; add b 195 447; add c 0 654; add a 552 894
ffmpeg -loglevel error -y -framerate 30 -i out/fr_P1/%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart out/$1.mp4; echo FIN $n
