// genera graficos transparentes (PNG 1920x1080) para poner encima de los clips reales
// uso (desde studio/): node scenes/rusia/ovl.js
const {chromium}=require('playwright');const path=require('path');
const fs=require('fs');const b64=f=>fs.readFileSync(f).toString('base64');const FONT=`@font-face{font-family:M;font-weight:800;src:url(data:font/ttf;base64,${b64('assets/Montserrat-800.ttf')})}@font-face{font-family:M;font-weight:900;src:url(data:font/ttf;base64,${b64('assets/Montserrat-900.ttf')})}`;
const ru=`<svg width="120" height="120" viewBox="0 0 120 120"><defs><clipPath id="c"><circle cx="60" cy="60" r="54"/></clipPath></defs><circle cx="60" cy="62" r="58" fill="#000" opacity=".4"/><g clip-path="url(#c)"><rect width="120" height="40" fill="#fff"/><rect y="40" width="120" height="40" fill="#0039a6"/><rect y="80" width="120" height="40" fill="#d52b1e"/></g><circle cx="60" cy="60" r="54" fill="none" stroke="#fff" stroke-width="5"/></svg>`;
// tercio inferior: barra amarilla + linea negra
const lt=(a,b)=>`<div style="position:absolute;left:70px;bottom:120px;filter:drop-shadow(0 8px 14px rgba(0,0,0,.55))"><div style="display:flex"><div style="width:14px;background:#d52b1e"></div><div style="background:#ffd60a;padding:10px 34px 8px 24px;font:900 58px M;color:#000;letter-spacing:1px">${a}</div></div>${b?`<div style="display:inline-block;background:rgba(0,0,0,.82);padding:10px 24px 9px 38px;font:800 26px M;color:#fff;letter-spacing:3px">${b}</div>`:''}</div>`;
const st=(a,rot=-3)=>`<div style="position:absolute;left:50%;top:110px;transform:translateX(-50%);white-space:nowrap;background:#000;padding:8px"><div style="background:#ffd60a;padding:10px 36px;font:900 60px M;color:#000">${a}</div></div>`;
const cr=`<div style="position:absolute;right:28px;bottom:22px;font:800 19px M;color:#fff;opacity:.85;text-shadow:0 0 4px #000,0 2px 3px #000">Video: mil.ru · Ministerio de Defensa de Rusia (CC BY 4.0)</div>`;
const title=`<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,.55) 0%,rgba(0,0,0,.15) 60%,rgba(0,0,0,0) 100%)"></div><div style="position:absolute;left:0;right:0;top:300px;text-align:center;filter:drop-shadow(0 6px 16px rgba(0,0,0,.8))">${ru}<div style="font:800 34px M;color:#ffd60a;letter-spacing:14px;margin-top:14px">CAPÍTULO 1</div><div style="font:900 190px M;color:#fff;letter-spacing:22px;line-height:1">RUSIA</div><div style="display:inline-block;margin-top:16px;background:#ffd60a;padding:10px 30px;font:900 36px M;color:#000">EL MAYOR ARSENAL NUCLEAR DEL PLANETA</div></div>`;
const L={
 title, cr,
 lt_silo:lt('1 · SILOS','MISILES BAJO TIERRA'),
 lt_cam:lt('2 · CAMIONES','LANZADORES QUE SE MUEVEN'),
 lt_sub:lt('3 · SUBMARINOS','MISILES BAJO EL MAR'),
 lt_sarmat:lt('RS-28 SARMAT','LANZAMIENTO REAL · PLESETSK'),
 st_200:st('MÁS DE 200 TONELADAS'),
 lt_yars:lt('RS-24 YARS','LANZADOR MÓVIL DE 16 RUEDAS'),
 lt_patr:lt('EN PATRULLA','DIVISIÓN DE MISILES DE NOVOSIBIRSK'),
 st_arb:st('SE PIERDE ENTRE LOS ÁRBOLES',2),
 lt_yarsl:lt('LANZAMIENTO DE UN YARS','DESDE UN LANZADOR MÓVIL'),
 lt_subm:lt('SUBMARINO NUCLEAR RUSO','SALE A LA SUPERFICIE PARA LA PRUEBA'),
 lt_bulava:lt('RSM-56 BULAVA','LANZADO DESDE EL SUBMARINO YURI DOLGORUKI'),
 lt_isk:lt('ISKANDER-M','LANZADOR MÓVIL'),
 lt_iskl:lt('LANZAMIENTO DE UN ISKANDER','POLÍGONO DE KAPUSTIN YAR'),
};
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1920,height:1080}});
 for(const [k,h] of Object.entries(L)){await p.setContent(`<html><head><style>${FONT}body{margin:0;background:transparent}</style></head><body><div style="position:relative;width:1920px;height:1080px">${h}</div></body></html>`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(80);
  await p.screenshot({path:`scenes/rusia/ovl/${k}.png`,omitBackground:true});}
 await br.close();})();
