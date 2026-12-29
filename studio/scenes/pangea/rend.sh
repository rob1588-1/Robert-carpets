#!/bin/bash
# Renderiza las partes sin audio y las une: bash scenes/pangea/rend.sh  -> out/PANGEA_silent.mp4
cd "$(dirname "$0")/../.."
for pd in "1 21.6" "2 23.6" "3 23.6"; do set -- $pd; n=$(python3 -c "print(round($2*30))"); h=$((n/2)); o=out/fr_PG$1; rm -rf $o
 node rendv.js scenes/pangea/p$1.html $o 0 $h & node rendv.js scenes/pangea/p$1.html $o $h $n & wait
 ffmpeg -loglevel error -y -framerate 30 -i $o/%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 17 out/PG$1_silent.mp4 && rm -rf $o; done
printf "file 'PG1_silent.mp4'\nfile 'PG2_silent.mp4'\nfile 'PG3_silent.mp4'\n" > out/pg_list.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i out/pg_list.txt -c copy -movflags +faststart out/PANGEA_silent.mp4; echo FIN
