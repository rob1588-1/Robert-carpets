#!/bin/bash
# uso: bash mix.sh sync/cuba.json c1,c2,c3 carpeta_voces(v1.mp3..) NOMBRE  -> out/NOMBRE.mp4
# renderiza cada parte sincronizada con su voz, genera pasitos y mezcla todo
cfg=$1; parts=$2; vd=$3; name=$4; IFS=, read -ra P <<< "$parts"; n=${#P[@]}
in=""; fc=""; lst=out/lista_$name.txt; : > $lst; i=0
for p in "${P[@]}"; do
 d=$(python3 -c "import json;print(json.load(open('$cfg'))['$p']['dur'])")
 bash mkv9.sh scenes/*/$p.js $cfg; bash job.sh ${p}v.html $d ${p^^}_voz >/dev/null 2>&1
 echo "file '${p^^}_voz.mp4'" >> $lst
 in="$in -i $vd/v$((i+1)).mp3"; fe=$(python3 -c "print($d-0.08)")
 fc="$fc[$i:a]apad,atrim=0:$d,afade=t=out:st=$fe:d=0.08[a$i];"; i=$((i+1))
done
python3 sfx.py $cfg $parts out/sfx_$name.wav
cat_in=$(for k in $(seq 0 $((n-1))); do printf "[a$k]"; done)
ffmpeg -loglevel error -y $in -filter_complex "${fc}${cat_in}concat=n=$n:v=0:a=1[v]" -map "[v]" -ar 48000 out/voz_$name.wav
ffmpeg -loglevel error -y -f concat -safe 0 -i $lst -c copy out/vid_$name.mp4
tot=$(python3 -c "import json;c=json.load(open('$cfg'));print(sum(c[p]['dur'] for p in '$parts'.split(',')))")
ffmpeg -loglevel error -y -i out/vid_$name.mp4 -i out/voz_$name.wav -i out/sfx_$name.wav -filter_complex "[1:a]apad[v];[2:a]volume=0.10[s];[v][s]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t $tot out/$name.mp4
echo FIN $name $tot
