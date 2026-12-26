// Portada del Short "Los 5 países que Rusia protege". Uso: node scenes3d/portada_rp.js -> portadas/RP_portada.jpg
const {chromium}=require('playwright');const fs=require('fs');
const b64=f=>fs.readFileSync(f).toString('base64');const S='/home/user/Robert-carpets/studio/assets/';
function flagC(k,x,y,r){const id='fc'+k;let b='';const R2=r*2;
 if(k=='kz')b=`<rect x="${x-r}" y="${y-r}" width="${R2}" height="${R2}" fill="#00afca"/><circle cx="${x}" cy="${y-r*.1}" r="${r*.32}" fill="#fec50c"/><path d="M${x-r*.5},${y+r*.45} q${r*.5},${-r*.25} ${r},0" stroke="#fec50c" stroke-width="${r*.12}" fill="none"/>`;
 if(k=='abso')b=`<rect x="${x-r}" y="${y-r}" width="${R2}" height="${R2*.34}" fill="#fff"/><rect x="${x-r}" y="${y-r+R2*.33}" width="${R2}" height="${R2*.34}" fill="#0039a6"/><rect x="${x-r}" y="${y-r+R2*.66}" width="${R2}" height="${R2*.34}" fill="#d52b1e"/>`;
 if(k=='tj')b=`<rect x="${x-r}" y="${y-r}" width="${R2}" height="${R2*.3}" fill="#cc0000"/><rect x="${x-r}" y="${y-r+R2*.3}" width="${R2}" height="${R2*.4}" fill="#fff"/><rect x="${x-r}" y="${y-r+R2*.7}" width="${R2}" height="${R2*.3}" fill="#006600"/><path d="M${x-r*.3},${y+r*.08} L${x-r*.2},${y-r*.15} L${x-r*.08},${y+r*.02} L${x},${y-r*.2} L${x+r*.08},${y+r*.02} L${x+r*.2},${y-r*.15} L${x+r*.3},${y+r*.08}Z" fill="#f8c300"/>`;
 if(k=='kp')b=`<rect x="${x-r}" y="${y-r}" width="${R2}" height="${R2}" fill="#024fa2"/><rect x="${x-r}" y="${y-r*.62}" width="${R2}" height="${r*1.24}" fill="#fff"/><rect x="${x-r}" y="${y-r*.55}" width="${R2}" height="${r*1.1}" fill="#ed1c27"/><circle cx="${x-r*.25}" cy="${y}" r="${r*.36}" fill="#fff"/><circle cx="${x-r*.25}" cy="${y}" r="${r*.25}" fill="#ed1c27"/>`;
 if(k=='by')b=`<rect x="${x-r}" y="${y-r}" width="${R2}" height="${R2*.67}" fill="#cf101a"/><rect x="${x-r}" y="${y-r+R2*.67}" width="${R2}" height="${R2*.34}" fill="#007d2c"/><rect x="${x-r}" y="${y-r}" width="${r*.35}" height="${R2}" fill="#fff"/>`;
 return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${b}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="6"/>`;}

const F=[[5,'kz'],[4,'abso'],[3,'tj'],[2,'kp'],[1,'q']];
let fl='';F.forEach(([n,k],i)=>{const x=150+i*195,y=1140;fl+=(k=='q'?`<circle cx="${x}" cy="${y}" r="72" fill="#d52b1e" stroke="#fff" stroke-width="6"/><text x="${x}" y="${y+38}" text-anchor="middle" font-family="M" font-weight="900" font-size="110" fill="#fff">?</text>`:flagC(k,x,y,72))+`<circle cx="${x+52}" cy="${y-52}" r="30" fill="#ffd21a" stroke="#000" stroke-width="4"/><text x="${x+52}" y="${y-40}" text-anchor="middle" font-family="O" font-weight="700" font-size="38" fill="#000">${n}</text>`;});
const bg=`data:image/jpeg;base64,${b64(S+'bg_portada_rp.jpg')}`;
const html=`<html><head><style>
@font-face{font-family:O;font-weight:700;src:url(data:font/ttf;base64,${b64(S+'Oswald-700.ttf')})}
@font-face{font-family:M;font-weight:900;src:url(data:font/ttf;base64,${b64(S+'Montserrat-900.ttf')})}
body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#000}
#bb{position:absolute;inset:0;background:url(${bg}) center/cover;filter:blur(26px) brightness(.75);transform:scale(1.3) translateY(-120px)}
#bg{position:absolute;left:0;top:330px;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 260px);width:1080px;height:1920px;background:url(${bg}) center/cover;filter:saturate(1.2) contrast(1.08)}
#sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.7) 0%,rgba(0,0,0,.55) 30%,rgba(0,0,0,.2) 44%,rgba(0,0,0,.15) 70%,rgba(0,0,0,.6) 100%)}
.c{position:absolute;left:0;right:0;text-align:center}
.a{top:560px;font:700 150px/1 O;color:#fff;letter-spacing:3px;text-shadow:0 6px 18px #000,0 0 4px #000}
.b{top:740px;font:900 86px/1 M;color:#ffd21a;text-shadow:0 6px 18px #000,0 0 4px #000}
.d{top:880px;display:flex;justify-content:center}
.d span{background:#d52b1e;color:#fff;font:900 64px/1 M;padding:16px 34px;border:6px solid #fff;box-shadow:0 10px 30px rgba(0,0,0,.6)}
svg{position:absolute;left:0;top:0}
</style></head><body><div id="bb"></div><div id="bg"></div><div id="sh"></div>
<div class="c a">LOS 5 PAÍSES</div><div class="c b">QUE RUSIA PROTEGE</div><div class="c d"><span>¿Y EL Nº 1?</span></div>
<svg width="1080" height="1920">${fl}</svg></body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);
await p.screenshot({path:'/home/user/Robert-carpets/studio/portadas/RP_portada.jpg',type:'jpeg',quality:92});await br.close();})();
