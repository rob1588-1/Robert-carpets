# versión vertical para reels de Facebook con título fijo: bash scenes3d/vertical_fb.sh video.mp4 marco.png salida.mp4
ffmpeg -v error -y -i "$1" -i "$2" -filter_complex "[0:v]scale=1080:608:flags=lanczos,pad=1080:1920:0:760[a];[a][1:v]overlay=format=auto,format=yuv420p[v]" -map "[v]" -map 0:a -c:a copy -c:v libx264 -preset veryfast -crf 20 -maxrate 8M -bufsize 16M -movflags +faststart "$3"
echo FINFB
