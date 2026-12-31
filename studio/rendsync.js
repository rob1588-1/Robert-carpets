// uso: node rendsync.js plan.json pagina.html carpeta bloque nbloques [idioma]  -> dibuja los cuadros del plan de esa página
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [pl,pg,out,a,b,lang]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const L=JSON.parse(fs.readFileSync(pl)).plan.filter(x=>x[1]==pg).slice(+a,+b).filter(x=>{try{return fs.statSync(`${out}/${String(x[0]).padStart(5,'0')}.jpg`).size<9000}catch(e){return true}});if(!L.length)return;
const br=await chromium.launch({args:['--allow-file-access-from-files']});const p=await br.newPage({viewport:process.env.VERT?{width:1080,height:1920}:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',pg,e.message));
if(process.env.SS)await p.addInitScript('window.SS='+process.env.SS);if(lang)await p.addInitScript({path:__dirname+'/scenes3d/cerco_'+lang+'.js'});await p.goto('file://'+__dirname+'/'+pg);await p.waitForFunction(()=>window.READY,null,{timeout:120000});
for(const x of L){await p.evaluate(t=>render(t),x[2]);const f=`${out}/${String(x[0]).padStart(5,'0')}.jpg`;await p.screenshot({path:f+'.t',type:'jpeg',quality:92});fs.renameSync(f+'.t',f);}
await br.close();})();
