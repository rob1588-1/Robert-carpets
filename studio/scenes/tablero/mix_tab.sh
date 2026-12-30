#!/bin/bash
# uso: bash scenes/tablero/mix_tab.sh NOMBRE  -> out/NOMBRE.mp4 (4 partes con voz + sonido de lineas suave)
set -e; N=$1
python3 sfx_linea.py sync/tablero.json t1,t2,t3,t4 out/tab_sfx_v.wav
printf "file 'TABV_t1.mp4'\nfile 'TABV_t2.mp4'\nfile 'TABV_t3.mp4'\nfile 'TABV_t4.mp4'\n" > out/tabv_list.txt
printf "file '../voces/tablero/vf1.wav'\nfile '../voces/tablero/vf2.wav'\nfile '../voces/tablero/vf3.wav'\nfile '../voces/tablero/vf4.wav'\n" > out/tabv_voz.txt
ffmpeg -v error -y -f concat -safe 0 -i out/tabv_voz.txt -c pcm_s16le out/tab_voz.wav
ffmpeg -v error -y -f concat -safe 0 -i out/tabv_list.txt -i out/tab_voz.wav -i out/tab_sfx_v.wav -filter_complex "[1:a]aresample=48000,aformat=channel_layouts=stereo[v];[2:a]volume=0.04,aresample=48000,aformat=channel_layouts=stereo[s];[v][s]amix=inputs=2:normalize=0:duration=first[a]" -map 0:v -map "[a]" -c:v libx264 -crf 21 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart out/$N.mp4
echo FIN $N
