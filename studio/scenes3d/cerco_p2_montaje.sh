#!/bin/bash
# Une las tomas de «2. Asfixiar a Taiwán» en el orden de la narración (a = mapa, b = mar y puerto, c = ciudad, chips, Arizona, tablero). uso: bash scenes3d/cerco_p2_montaje.sh NOMBRE
rm -rf out/fr_P2; mkdir -p out/fr_P2; n=0; add(){ for ((i=$2;i<$3;i++)); do ln -s "$PWD/out/fr_P2v2$1/$(printf %04d $i).jpg" "out/fr_P2/$(printf %04d $n).jpg"; n=$((n+1)); done; }
add a 0 540; add b 15 342; add c 0 195; add c 201 324; add c 324 654; add a 540 924; add c 657 960; add b 342 573; add b 576 888; add a 924 1086
ffmpeg -loglevel error -y -framerate 30 -i out/fr_P2/%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart out/$1.mp4
ffmpeg -loglevel error -y -i out/$1.mp4 -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -movflags +faststart out/$1_ver.mp4; echo FIN $n
