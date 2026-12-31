// lista cuándo aparece cada rótulo en la línea de tiempo del montaje: node scenes3d/dump_rotulos.js segmentos.json salida.json
const {chromium}=require('playwright');const fs=require('fs');const [sg,out]=process.argv.slice(2);const G=JSON.parse(fs.readFileSync(sg));
(async()=>{const br=await chromium.launch({args:['--allow-file-access-from-files']});const R=[];const pages=[...new Set(G.map(x=>x[0]))];
const one=async pg=>{const p=await br.newPage({viewport:{width:1920,height:1080}});await p.goto('file://'+process.cwd()+'/'+pg);await p.waitForFunction(()=>window.READY,null,{timeout:90000});
for(const [q,a,b,t0] of G)if(q==pg){const r=await p.evaluate(([a,b,foto])=>{const o=[];for(let f=a;f<b;f+=3){const t=f/30+1e-4;let s;if(foto){render(t);s=document.getElementById('ov').innerHTML;}else{const [i,lt]=shotAt(t);SHOTS[i](lt);s=labels(i,lt);}
 const d=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+s+'</svg>','text/html');o.push([f-a,[...d.querySelectorAll('text')].map(x=>x.textContent)]);}return o;},[a,b,pg.includes('foto')]);R.push([t0,pg,a,b,r]);}await p.close();};
const W=[...pages];await Promise.all([0,1,2].map(async()=>{while(W.length)await one(W.shift());}));fs.writeFileSync(out,JSON.stringify(R));await br.close();})();
