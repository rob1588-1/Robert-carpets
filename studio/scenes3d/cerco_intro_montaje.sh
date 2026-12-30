#!/bin/bash
# Une las tomas de la entrada en el orden de la narración: 1ª y 2ª (intro) · 3ª y 4ª (intro2) · 5ª y pregunta (intro). uso: bash scenes3d/cerco_intro_montaje.sh NOMBRE
rm -rf out/fr_CX; mkdir -p out/fr_CX; n=0; add(){ for ((i=$2;i<$3;i++)); do ln -s "$PWD/$1/$(printf %04d $i).jpg" "out/fr_CX/$(printf %04d $n).jpg"; n=$((n+1)); done; }
add out/fr_CERCO 0 324; add out/fr_CERCO2 0 231; add out/fr_CERCO 324 648
ffmpeg -loglevel error -y -framerate 30 -i out/fr_CX/%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 17 -movflags +faststart out/$1.mp4; echo FIN $n
