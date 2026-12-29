#!/bin/bash
# Arma scenes/pangea/pN.html con el motor + pN.js. Uso: bash scenes/pangea/mk.sh 1 2 3
cd "$(dirname "$0")"
for n in "$@"; do cat > p$n.html <<H
<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:Oswald;font-weight:700;src:url(../../assets/Oswald-700.ttf)}body{margin:0;background:#000;width:1080px;height:1920px;overflow:hidden}canvas{position:absolute;inset:0}#ov{position:absolute;inset:0}#vg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 46%,rgba(0,0,0,0) 62%,rgba(0,0,0,.35) 100%)}</style>
<script src="../../node_modules/three/build/three.min.js"></script><script src="pg_data.js"></script></head><body><svg id="ov" width="1080" height="1920"></svg><div id="vg"></div>
<script src="engine.js"></script><script src="common.js"></script>$( [ $n = 2 ] && echo '<script src="him3d.js"></script>')<script src="p$n.js"></script><script>boot(()=>render(0));</script></body></html>
H
echo ok p$n; done
