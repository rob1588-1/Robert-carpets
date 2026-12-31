#!/bin/bash
# Une las tomas de «2. Asfixiar a Taiwán» en el orden de la narración (a = mapa, b = mar y puerto, c = ciudad, chips, Arizona, tablero). uso: bash scenes3d/cerco_p2_montaje.sh NOMBRE
rm -rf out/fr_P2; mkdir -p out/fr_P2; n=0; add(){ for ((i=$2;i<$3;i++)); do ln -s "$PWD/out/fr_P2$1/$(printf %04d $i).jpg" "out/fr_P2/$(printf %04d $n).jpg"; n=$((n+1)); done; }
add a 0 486; add b 0 297; add c 0 582; add a 486 852; add c 582 849; add b 297 735; add a 852 1020
ffmpeg -loglevel error -y -framerate 30 -i out/fr_P2/%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart out/$1.mp4
ffmpeg -loglevel error -y -i out/$1.mp4 -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -movflags +faststart out/$1_ver.mp4; echo FIN $n
