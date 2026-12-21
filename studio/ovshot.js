// uso: node ovshot.js pagina.html carpeta N  -> carpeta/ov1.png ... ovN.png (fondo transparente, 1080x1920)
const {chromium}=require('playwright');
(async()=>{const [pg,dir,N]=process.argv.slice(2);const br=await chromium.launch({args:['--allow-file-access-from-files']});const p=await br.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/'+pg);await p.waitForFunction(()=>window.READY,null,{timeout:60000});
await p.addStyleTag({content:'html,body{background:transparent!important}'});
for(let i=1;i<=+N;i++){await p.evaluate(t=>render(t),i);await p.screenshot({path:`${dir}/ov${i}.png`,omitBackground:true});}await br.close();})();
