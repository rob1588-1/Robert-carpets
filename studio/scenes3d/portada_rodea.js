// Portada del Short "EE. UU. rodea a China". Uso: node scenes3d/portada_rodea.js -> out/PORTADA_RODEA.jpg
const {chromium}=require('playwright');const fs=require('fs');
const b64=f=>fs.readFileSync(f).toString('base64');const S='/home/user/Robert-carpets/studio/assets/';
const html=`<html><head><style>
@font-face{font-family:O;font-weight:700;src:url(data:font/ttf;base64,${b64(S+'Oswald-700.ttf')})}
@font-face{font-family:M;font-weight:900;src:url(data:font/ttf;base64,${b64(S+'Montserrat-900.ttf')})}
body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#000}
#bg{position:absolute;inset:0;background:url(data:image/jpeg;base64,${b64('/home/user/Robert-carpets/studio/assets/bg_portada_rodea.jpg')}) center/cover;filter:saturate(1.15) contrast(1.05)}
#sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.6) 0%,rgba(0,0,0,.1) 25%,rgba(0,0,0,.15) 38%,rgba(0,0,0,.5) 50%,rgba(0,0,0,.15) 64%,rgba(0,0,0,.5) 100%)}
.c{position:absolute;left:0;right:0;text-align:center}
.a{top:610px;font:700 138px/1 O;color:#fff;letter-spacing:2px;text-shadow:0 6px 18px #000,0 0 4px #000}
.b{top:790px;font:900 118px/1 M;color:#ffd21a;text-shadow:0 6px 18px #000,0 0 4px #000}
.d{top:935px;font:700 58px/1 O;color:#fff;letter-spacing:4px;text-shadow:0 4px 12px #000}
.e{top:1040px;display:flex;justify-content:center}
.e span{background:#d52b1e;color:#fff;font:900 70px/1 M;padding:18px 34px;border:6px solid #fff;transform:rotate(-3deg);box-shadow:0 10px 30px rgba(0,0,0,.6)}
</style></head><body><div id="bg"></div><div id="sh"></div>
<div class="c a">CHINA RODEADA</div><div class="c b">+80.000</div><div class="c d">SOLDADOS DE EE. UU.</div>
<div class="c e"><span>¿ROMPERÁ EL CERCO?</span></div></body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);
await p.screenshot({path:'/home/user/Robert-carpets/studio/out/PORTADA_RODEA.jpg',type:'jpeg',quality:92});await br.close();})();
