// uso: node chk.js pagina.html t1 t2 ...  -> out/chk_t.jpg
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [pg,...ts]=process.argv.slice(2);fs.mkdirSync(__dirname+'/out',{recursive:true});const br=await chromium.launch({args:['--allow-file-access-from-files']});const p=await br.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()=='error')console.log('CONSOLE',m.text())});
await p.goto('file://'+__dirname+'/'+pg);await p.waitForFunction(()=>window.READY,null,{timeout:60000});
for(const t of ts){await p.evaluate(t=>render(t),+t);await p.waitForTimeout(50);await p.screenshot({path:`${__dirname}/out/chk_${t}.jpg`,type:'jpeg',quality:85});}
await br.close();})();
