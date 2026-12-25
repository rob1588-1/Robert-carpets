#!/bin/bash
# uso: bash mk.sh scenes/cuba/c1.js  -> c1.html en studio/
for f in "$@"; do n=$(basename $f .js); {
cat <<'H'
<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Montserrat;font-weight:800;src:url(assets/Montserrat-800.ttf)}
@font-face{font-family:Montserrat;font-weight:900;src:url(assets/Montserrat-900.ttf)}
body{margin:0;background:#000}</style>
<script src="node_modules/d3-array/dist/d3-array.min.js"></script><script src="node_modules/d3-geo/dist/d3-geo.min.js"></script><script src="node_modules/topojson-client/dist/topojson-client.min.js"></script>
<script src="lib/world.js"></script><script src="lib/core16.js"></script><script src="lib/ships.js"></script><script src="lib/drones.js"></script><script src="lib/ficha.js"></script><script src="lib/states.js"></script>
</head><body><div id="c"></div><script>
H
cat $(dirname $f)/comun.js $f; echo '</script></body></html>'; } > $n.html; done
