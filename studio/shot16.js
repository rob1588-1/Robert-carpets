const {chromium}=require('playwright');
(async()=>{const [pg,...ts]=process.argv.slice(2);const br=await chromium.launch({args:['--allow-file-access-from-files']});const p=await br.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CON',m.text())});
await p.goto('file:///home/user/Robert-carpets/studio/'+pg);await p.waitForFunction(()=>window.READY,null,{timeout:60000});
for(const t of ts){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`/tmp/claude-0/s/725034975639/scratchpad/fr/s3_${t}.jpg`,type:'jpeg',quality:85});}await br.close();})();
