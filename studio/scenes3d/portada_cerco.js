// portada del largo del cerco y marco vertical para Facebook: node scenes3d/portada_cerco.js [es|en] fondo   (saca fondos limpios)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+process.cwd()+'/cerco_p1a.html');await p.waitForFunction(()=>window.READY,null,{timeout:120000});
for(const t of [26.2,27.2,28.4,29.5]){await p.evaluate(t=>{render(t);document.getElementById('ov').innerHTML='';},t);await p.screenshot({path:`out/pf_${t}.jpg`,type:'jpeg',quality:95});}
await b.close();})();
