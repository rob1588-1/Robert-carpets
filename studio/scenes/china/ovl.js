// genera graficos transparentes (PNG 1920x1080) para poner encima de los clips reales
// uso (desde studio/): node scenes/rusia/ovl.js
const {chromium}=require('playwright');const path=require('path');
const fs=require('fs');const b64=f=>fs.readFileSync(f).toString('base64');const FONT=`@font-face{font-family:M;font-weight:800;src:url(data:font/ttf;base64,${b64('assets/Montserrat-800.ttf')})}@font-face{font-family:M;font-weight:900;src:url(data:font/ttf;base64,${b64('assets/Montserrat-900.ttf')})}`;
function star(cx,cy,r){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.4:r;d+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(2)+' '+(cy+Math.sin(a)*rr).toFixed(2);}return `<path d="${d}Z" fill="#ffde00"/>`;}
const ru=`<svg width="120" height="120" viewBox="0 0 120 120"><defs><clipPath id="c"><circle cx="60" cy="60" r="54"/></clipPath></defs><circle cx="60" cy="62" r="58" fill="#000" opacity=".4"/><g clip-path="url(#c)"><rect width="120" height="120" fill="#de2910"/>${star(46,52,20)}${[[72,30],[82,44],[82,62],[72,76]].map(([x,y])=>star(x,y,6)).join('')}</g><circle cx="60" cy="60" r="54" fill="none" stroke="#fff" stroke-width="5"/></svg>`;
// tercio inferior: barra amarilla + linea negra
const lt=(a,b)=>`<div style="position:absolute;left:70px;bottom:120px;filter:drop-shadow(0 8px 14px rgba(0,0,0,.55))"><div style="display:flex"><div style="width:14px;background:#d52b1e"></div><div style="background:#ffd60a;padding:10px 34px 8px 24px;font:900 58px M;color:#000;letter-spacing:1px">${a}</div></div>${b?`<div style="display:inline-block;background:rgba(0,0,0,.82);padding:10px 24px 9px 38px;font:800 26px M;color:#fff;letter-spacing:3px">${b}</div>`:''}</div>`;
const st=(a,rot=-3)=>`<div style="position:absolute;left:50%;top:110px;transform:translateX(-50%);white-space:nowrap;background:#000;padding:8px"><div style="background:#ffd60a;padding:10px 36px;font:900 60px M;color:#000">${a}</div></div>`;
const cr=`<div style="position:absolute;right:28px;bottom:22px;font:800 19px M;color:#fff;opacity:.85;text-shadow:0 0 4px #000,0 2px 3px #000"></div>`;
const title=`<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,.55) 0%,rgba(0,0,0,.15) 60%,rgba(0,0,0,0) 100%)"></div><div style="position:absolute;left:0;right:0;top:300px;text-align:center;filter:drop-shadow(0 6px 16px rgba(0,0,0,.8))">${ru}<div style="font:800 34px M;color:#ffd60a;letter-spacing:14px;margin-top:14px">CAPÍTULO 3</div><div style="font:900 150px M;color:#fff;letter-spacing:14px;line-height:1">CHINA</div><div style="display:inline-block;margin-top:16px;background:#ffd60a;padding:10px 30px;font:900 36px M;color:#000">EL ARSENAL QUE MÁS RÁPIDO CRECE</div></div>`;
const L={
 title,
 lt_df41:lt('DF-41','DESFILE MILITAR · PEKÍN, 2019'),
 lt_df31:lt('DF-31AG','DESFILE MILITAR · PEKÍN, 2019'),
 lt_pekin:lt('PEKÍN · 3 DE SEPTIEMBRE DE 2025','80 AÑOS DEL FIN DE LA SEGUNDA GUERRA MUNDIAL'),
 lt_lideres:lt('XI JINPING · PUTIN · KIM JONG UN','JUNTOS EN EL DESFILE DE PEKÍN'),
 st_triada:st('TIERRA, MAR Y AIRE: POR PRIMERA VEZ JUNTOS'),
};
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1920,height:1080}});
 for(const [k,h] of Object.entries(L)){await p.setContent(`<html><head><style>${FONT}body{margin:0;background:transparent}</style></head><body><div style="position:relative;width:1920px;height:1080px">${h}</div></body></html>`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(80);
  await p.screenshot({path:`scenes/china/ovl/${k}.png`,omitBackground:true});}
 await br.close();})();
