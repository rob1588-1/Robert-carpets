#!/bin/bash
# uso: bash mkv9.sh scenes/cuba/c1.js sync/cuba.json  -> c1v.html (imagenes sincronizadas con la voz)
f=$1; n=$(basename $f .js); bash mk9.sh $f
m=$(python3 -c "import json;print(json.dumps(json.load(open('$2'))['$n']['map']))")
sed "s#<div id=\"c\"></div><script>#<div id=\"c\"></div><script>window.TMAP=$m;#" $n.html > ${n}v.html
