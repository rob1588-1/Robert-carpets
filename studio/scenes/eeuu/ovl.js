// genera graficos transparentes (PNG 1920x1080) para poner encima de los clips reales
// uso (desde studio/): node scenes/rusia/ovl.js
const {chromium}=require('playwright');const path=require('path');
const fs=require('fs');const b64=f=>fs.readFileSync(f).toString('base64');const FONT=`@font-face{font-family:M;font-weight:800;src:url(data:font/ttf;base64,${b64('assets/Montserrat-800.ttf')})}@font-face{font-family:M;font-weight:900;src:url(data:font/ttf;base64,${b64('assets/Montserrat-900.ttf')})}`;
const ru=`<svg width="120" height="120" viewBox="0 0 120 120"><defs><clipPath id="c"><circle cx="60" cy="60" r="54"/></clipPath></defs><circle cx="60" cy="62" r="58" fill="#000" opacity=".4"/><g clip-path="url(#c)"><rect width="120" height="120" fill="#fff"/>${[0,2,4,6,8,10,12].map(i=>`<rect y="${i*120/13}" width="120" height="${120/13+.3}" fill="#b22234"/>`).join('')}<rect width="60" height="${120*7/13}" fill="#3c3b6e"/>${Array.from({length:20},(_,k)=>`<circle cx="${6+(k%5)*12}" cy="${6+Math.floor(k/5)*14}" r="2.6" fill="#fff"/>`).join('')}</g><circle cx="60" cy="60" r="54" fill="none" stroke="#fff" stroke-width="5"/></svg>`;
// tercio inferior: barra amarilla + linea negra
const lt=(a,b)=>`<div style="position:absolute;left:70px;bottom:120px;filter:drop-shadow(0 8px 14px rgba(0,0,0,.55))"><div style="display:flex"><div style="width:14px;background:#d52b1e"></div><div style="background:#ffd60a;padding:10px 34px 8px 24px;font:900 58px M;color:#000;letter-spacing:1px">${a}</div></div>${b?`<div style="display:inline-block;background:rgba(0,0,0,.82);padding:10px 24px 9px 38px;font:800 26px M;color:#fff;letter-spacing:3px">${b}</div>`:''}</div>`;
const st=(a,rot=-3)=>`<div style="position:absolute;left:50%;top:110px;transform:translateX(-50%);white-space:nowrap;background:#000;padding:8px"><div style="background:#ffd60a;padding:10px 36px;font:900 60px M;color:#000">${a}</div></div>`;
const cr=`<div style="position:absolute;right:28px;bottom:22px;font:800 19px M;color:#fff;opacity:.85;text-shadow:0 0 4px #000,0 2px 3px #000">Video: mil.ru · Ministerio de Defensa de Rusia (CC BY 4.0)</div>`;
const title=`<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,.55) 0%,rgba(0,0,0,.15) 60%,rgba(0,0,0,0) 100%)"></div><div style="position:absolute;left:0;right:0;top:300px;text-align:center;filter:drop-shadow(0 6px 16px rgba(0,0,0,.8))">${ru}<div style="font:800 34px M;color:#ffd60a;letter-spacing:14px;margin-top:14px">CAPÍTULO 2</div><div style="font:900 150px M;color:#fff;letter-spacing:14px;line-height:1">ESTADOS UNIDOS</div><div style="display:inline-block;margin-top:16px;background:#ffd60a;padding:10px 30px;font:900 36px M;color:#000">LA TRÍADA MÁS CARA DEL MUNDO</div></div>`;
const L={
 title,
 lt_mm:lt('MINUTEMAN III','SILO DE LANZAMIENTO'),
 lt_mmv:lt('MINUTEMAN III','PRUEBA DESDE VANDENBERG, CALIFORNIA'),
 lt_ohio:lt('SUBMARINO CLASE OHIO','USS WYOMING'),
 lt_tri:lt('TRIDENT II D5','LANZADO DESDE EL USS WYOMING'),
 lt_b2:lt('B-2 SPIRIT','BASE WHITEMAN, MISSOURI'),
 st_radar:st('CASI INVISIBLE AL RADAR'),
 st_esp:st('OJIVAS DE PRUEBA EN EL ESPACIO',2),
};
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1920,height:1080}});
 for(const [k,h] of Object.entries(L)){await p.setContent(`<html><head><style>${FONT}body{margin:0;background:transparent}</style></head><body><div style="position:relative;width:1920px;height:1080px">${h}</div></body></html>`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(80);
  await p.screenshot({path:`scenes/eeuu/ovl/${k}.png`,omitBackground:true});}
 await br.close();})();
