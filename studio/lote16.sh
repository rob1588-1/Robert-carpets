#!/bin/bash
# uso: bash lote16.sh pagina.html carpeta desde hasta   (cuadros 16:9 en trozos de 30, 4 procesos)
for ((a=$3;a<$4;a+=30)); do b=$((a+30)); [ $b -gt $4 ] && b=$4; echo "$1 $2 $a $b"; done | xargs -P4 -L1 node rendv16s.js; echo FIN
