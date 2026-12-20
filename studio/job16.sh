#!/bin/bash
# uso: bash job.sh pagina.html duracion NOMBRE   -> out/NOMBRE.mp4 (sin audio)
pg=$1; dur=$2; name=$3; out=out/fr_$name
n=$(python3 -c "print(round($dur*30))"); q=$(( (n+3)/4 ))
rm -rf $out; mkdir -p $out
for k in 0 1 2 3; do a=$((k*q)); b=$(( (k+1)*q )); [ $b -gt $n ] && b=$n; VW=1920 VH=1080 node rend16.js $pg $out $a $b & done; wait
ffmpeg -loglevel error -y -framerate 30 -i $out/%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 17 -movflags +faststart out/${name}.mp4
rm -rf $out; echo FIN $name
