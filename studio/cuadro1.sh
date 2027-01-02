#!/bin/bash
# un cuadro vertical a tamaño completo: bash cuadro1.sh vert_m3.html 3.5 out/c.png [recorte ancho:alto:x:y]
node -e 'const {chromium}=require("playwright");(async()=>{const [pg,t,o]=process.argv.slice(1);const b=await chromium.launch({args:["--allow-file-access-from-files"]});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on("pageerror",e=>{console.log("ERR",e.message);process.exit(1)});await p.goto("file://"+process.cwd()+"/"+pg);await p.waitForFunction(()=>window.READY,null,{timeout:40000});await p.evaluate(t=>render(t),+t);await p.screenshot({path:o});await b.close()})()' $1 $2 $3
[ -n "$4" ] && ffmpeg -v error -y -i $3 -vf crop=$4 ${3%.*}_z.png
