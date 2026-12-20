// uso: node rendv.js pagina.html carpeta desde hasta  (cuadros a 30 fps)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [pg,out,a,b]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const br=await chromium.launch({args:['--allow-file-access-from-files']});const p=await br.newPage({viewport:{width:+(process.env.VW||1080),height:+(process.env.VH||1920)}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/'+pg);await p.waitForFunction(()=>window.READY,null,{timeout:60000});
for(let i=+a;i<+b;i++){await p.evaluate(t=>render(t),i/30);await p.screenshot({path:`${out}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
await br.close();})();
