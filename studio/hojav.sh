#!/bin/bash
# uso: bash hojav.sh vert_m1.html out/hoja.jpg t1 t2 …  (hoja de cuadros VERTICALES, 2 procesos)
pg=$1;o=$2;shift 2;T=("$@");d=$(mktemp -d);for k in 0 1;do A=();for((i=k;i<${#T[@]};i+=2));do A+=("${T[$i]}");done;[ ${#A[@]} -gt 0 ]&&node -e '
const {chromium}=require("playwright");(async()=>{const [pg,d,...T]=process.argv.slice(1);const b=await chromium.launch({args:["--allow-file-access-from-files"]});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on("pageerror",e=>{console.log("ERR",e.message);process.exit(1)});p.on("console",m=>{if(/ERR|rror/.test(m.text()))console.log(m.text().slice(0,300))});await p.goto("file://"+process.cwd()+"/"+pg);await p.waitForFunction(()=>window.READY,null,{timeout:40000});for(const t of T){await p.evaluate(t=>render(t),+t);await p.screenshot({path:d+"/"+t+".jpg",type:"jpeg",quality:90});}await b.close();})();' "$pg" "$d" "${A[@]}" & done;wait
python3 - "$o" "$d" "$@" <<'P'
import sys
from PIL import Image
o,d,*T=sys.argv[1:];n=len(T);c=min(n,int(__import__("os").environ.get("COL",5)));r=(n+c-1)//c;I=Image.new('RGB',(450*c,800*r))
for i,t in enumerate(T):I.paste(Image.open(f'{d}/{t}.jpg').resize((446,796)),(i%c*450,i//c*800))
I.save(o,quality=86)
P
