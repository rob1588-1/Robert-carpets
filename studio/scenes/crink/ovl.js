// genera graficos transparentes (PNG 1920x1080) para poner encima de los clips reales
// uso (desde studio/): node scenes/rusia/ovl.js
const {chromium}=require('playwright');const path=require('path');
const fs=require('fs');const b64=f=>fs.readFileSync(f).toString('base64');const FONT=`@font-face{font-family:M;font-weight:800;src:url(data:font/ttf;base64,${b64('assets/Montserrat-800.ttf')})}@font-face{font-family:M;font-weight:900;src:url(data:font/ttf;base64,${b64('assets/Montserrat-900.ttf')})}`;
const lt=(a,b)=>`<div style="position:absolute;left:70px;bottom:120px;filter:drop-shadow(0 8px 14px rgba(0,0,0,.55))"><div style="display:flex"><div style="width:14px;background:#d52b1e"></div><div style="background:#ffd60a;padding:10px 34px 8px 24px;font:900 58px M;color:#000;letter-spacing:1px">${a}</div></div>${b?`<div style="display:inline-block;background:rgba(0,0,0,.82);padding:10px 24px 9px 38px;font:800 26px M;color:#fff;letter-spacing:3px">${b}</div>`:''}</div>`;
const st=(a,rot=-3)=>`<div style="position:absolute;left:50%;top:110px;transform:translateX(-50%);white-space:nowrap;background:#000;padding:8px"><div style="background:#ffd60a;padding:10px 36px;font:900 60px M;color:#000">${a}</div></div>`;
const gq=(x,y,a,b)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:952px;height:532px;box-sizing:border-box;border:6px solid #ff2a1a;box-shadow:0 0 30px #ff2a1a"></div><div style="position:absolute;left:${x+24}px;top:${y+400}px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.6))"><div style="background:#ff2a1a;padding:6px 20px;font:900 44px M;color:#fff;display:inline-block">${a}</div><br><div style="background:rgba(0,0,0,.8);padding:6px 20px;font:800 28px M;color:#fff;display:inline-block">${b}</div></div>`;
const hud=(n,a)=>{const c='#ff2a1a';const br=(l,t,r2)=>`<div style="position:absolute;${l};${t};width:120px;height:120px;border:${r2};"></div>`;return br('left:40px','top:40px',`0;border-left:8px solid ${c};border-top:8px solid ${c}`)+br('right:40px','top:40px',`0;border-right:8px solid ${c};border-top:8px solid ${c}`)+br('left:40px','bottom:40px',`0;border-left:8px solid ${c};border-bottom:8px solid ${c}`)+br('right:40px','bottom:40px',`0;border-right:8px solid ${c};border-bottom:8px solid ${c}`)+`<div style="position:absolute;left:80px;top:80px;font:900 34px M;color:#fff;background:${c};padding:6px 18px">● ALERTA ${n}/4</div><div style="position:absolute;left:80px;top:140px;font:900 64px M;color:#fff;text-shadow:0 4px 12px #000">${a}</div><div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.12) 0 2px,transparent 2px 5px)"></div>`;};
const satH=(c,a,b)=>{const y='#5fe8ff';return `<div style="position:absolute;left:50%;top:50%;width:260px;height:260px;margin:-130px 0 0 -130px;border:3px solid ${y};border-radius:50%;box-shadow:0 0 20px ${y}"></div><div style="position:absolute;left:50%;top:50%;width:520px;height:2px;margin-left:-260px;background:${y}88"></div><div style="position:absolute;left:50%;top:50%;width:2px;height:520px;margin-top:-260px;background:${y}88"></div><div style="position:absolute;left:60px;top:60px;font:800 28px M;color:${y};text-shadow:0 2px 6px #000">● SATÉLITE · ${c}</div><div style="position:absolute;left:70px;bottom:150px;filter:drop-shadow(0 8px 14px rgba(0,0,0,.6))"><div style="display:inline-block;background:${y};padding:8px 26px;font:900 54px M;color:#000">${a}</div><br><div style="display:inline-block;background:rgba(0,0,0,.82);padding:8px 26px;font:800 32px M;color:#fff">${b}</div></div><div style="position:absolute;right:40px;bottom:34px;font:800 24px M;color:#fff;opacity:.85;text-shadow:0 2px 6px #000">Imagen: NASA HLS / Copernicus Sentinel-2</div><div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.10) 0 2px,transparent 2px 5px)"></div>`;};
const L={
 g_eu:gq(8,8,'EUROPA','RUSIA FRENTE A LA OTAN'),
 g_ho:gq(968,8,'ORMUZ','IRÁN Y EL PETRÓLEO'),
 g_ko:gq(8,548,'COREA','KIM FRENTE A SEÚL'),
 g_tw:gq(968,548,'TAIWÁN','CHINA A 130 KM'),
 st_doscuatro:st('¿DOS GUERRAS? ¿O CUATRO?'),
 a_tw:hud(1,''),
 sat_alab:satH('55°50′N · 52°02′E','ALABUGA · TARTARISTÁN','AQUÍ RUSIA FABRICA SUS PROPIOS SHAHED: «GERAN»'),
 sat_khas:satH('42°25′N · 130°38′E','RÍO TUMEN','LA FRONTERA DE COREA DEL NORTE CON RUSIA: TRENES CARGADOS DE PROYECTILES'),
 st_armas:st('RUSIA NECESITABA ARMAS… Y RÁPIDO'),
 st_ilegal:st('MOSCÚ Y PEKÍN: «ES ILEGAL»'),
 lt_ruir:lt('RUSIA E IRÁN','TRATADO DE ENERO DE 2025 · SIN DEFENSA MUTUA'),
 sub_cta:`<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,.35),rgba(0,0,0,.8))"></div><div style="position:absolute;left:0;right:0;top:300px;text-align:center;font:900 64px M;color:#fff;text-shadow:0 4px 14px #000">¿TE ESTÁ GUSTANDO?</div><div style="position:absolute;left:50%;top:430px;transform:translateX(-50%);display:flex;align-items:center;gap:40px"><div style="background:#e62117;border-radius:22px;padding:28px 70px;font:900 92px M;color:#fff;box-shadow:0 14px 40px rgba(0,0,0,.6)">SUSCRÍBETE</div><svg width="150" height="150" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#ffd21a"/><path d="M12 5a5 5 0 0 0-5 5v3.5L5.5 16h13L17 13.5V10a5 5 0 0 0-5-5zm-2 12a2 2 0 0 0 4 0z" fill="#000"/></svg></div><div style="position:absolute;left:0;right:0;top:680px;text-align:center;font:800 44px M;color:#ffd21a;text-shadow:0 3px 10px #000">Y ACTIVA LA CAMPANITA 🔔 PARA MÁS VIDEOS COMO ESTE</div>`,
 lt_tratado:lt('PUTIN Y KIM','FIRMAN EL TRATADO · JUNIO 2024'),
 lt_jamenei_m:`<div style="position:absolute;left:0;right:0;bottom:120px;text-align:center;filter:drop-shadow(0 6px 12px #000)"><div style="font:900 84px M;color:#fff;letter-spacing:3px">ALÍ JAMENEI</div><div style="font:800 40px M;color:#ffd60a;margin-top:6px">LÍDER SUPREMO DE IRÁN · 1989 – 2026</div></div>`,
 lt_b2:lt('28 DE FEBRERO DE 2026','BOMBARDEROS B-2 DE EE. UU.'),
 st_moscu:st('RUSIA: CONDENÓ LOS ATAQUES… Y NADA MÁS'),
 st_pekin:st('CHINA: PIDIÓ PAZ… Y TAMPOCO MANDÓ NADA'),
 lt_misir:lt('IRÁN','RESPONDE CON MISILES'),
 a_ko:hud(4,''),
 a_eu:hud(2,'RUSIA PRESIONA EN EUROPA'),
 a_ho:hud(3,'IRÁN CIERRA ORMUZ'),
 lt_pekin:lt('PEKÍN · 3 DE SEPTIEMBRE DE 2025','GRAN DESFILE MILITAR DE CHINA'),
 st_juntos:st('XI · PUTIN · KIM: JUNTOS POR PRIMERA VEZ'),
 lt_desfile:lt('MISILES, DRONES Y TANQUES','DESFILAN FRENTE A LOS LÍDERES'),
 st_mensaje:st('UN MENSAJE PARA WASHINGTON'),
 lt_iran:lt('28 DE FEBRERO DE 2026','EE. UU. E ISRAEL BOMBARDEAN IRÁN'),
 lt_ucr:lt('RUSIA INVADE UCRANIA','24 DE FEBRERO DE 2022'),
 lt_kim:lt('COREA DEL NORTE','KIM JONG-UN'),
 st_q:st('¿LO ABANDONARON… O LO AYUDAN EN SECRETO?'),
 st_nombres:st('XI JINPING · VLADÍMIR PUTIN · KIM JONG-UN'),
 lt_presi:lt('MASUD PEZESHKIAN','PRESIDENTE DE IRÁN · CHINA, SEPTIEMBRE DE 2025'),
 lt_jamenei:lt('ALÍ JAMENEÍ','LÍDER SUPREMO DE IRÁN'),
 st_5m:st('+5 MILLONES DE SOLDADOS'),
 lt_xi:lt('CHINA','XI JINPING'),
 lt_b1:lt('EE. UU.','BOMBARDEROS SOBRE COREA DEL SUR'),
 lt_kim2:lt('COREA DEL NORTE','KIM JONG UN'),
 lt_portaav:lt('CHINA','PORTAAVIONES LIAONING'),
 lt_sarmat:lt('RUSIA','SARMAT · EL MISIL NUCLEAR MÁS PESADO'),
 lt_cnmis:lt('CHINA','MISILES NUCLEARES EN EL DESFILE DE PEKÍN'),
 lt_kn08:lt('COREA DEL NORTE','LANZADOR DE MISIL INTERCONTINENTAL'),
 lt_cnejer:lt('CHINA','EL EJÉRCITO MÁS GRANDE DEL PLANETA'),
 lt_fujian:lt('CHINA','PORTAAVIONES FUJIAN'),
 lt_subru:lt('RUSIA','SUBMARINO NUCLEAR · FLOTA DEL NORTE'),
 crm:`<div style="position:absolute;right:40px;bottom:34px;font:800 26px M;color:#fff;opacity:.85;text-shadow:0 2px 6px #000">Video: mil.ru</div>`,
 lt_shahed:lt('DRONES SHAHED','EL PRIMERO EN LLEGAR FUE IRÁN'),
 st_cientos:st('LANZADOS POR CIENTOS CONTRA UCRANIA'),
 lt_fabrica:lt('COREA DEL NORTE','FÁBRICAS DE ARMAS A TODA MARCHA'),
 lt_plaza:lt('SOLDADOS NORCOREANOS','EN LA PLAZA ROJA DE MOSCÚ'),
 st_ycorea:st('¿Y QUÉ RECIBE COREA DEL NORTE?'),
 st_rival:st('EL GRAN RIVAL DEL SIGLO'),
 st_necesita:st('CADA UNO TIENE ALGO QUE EL OTRO NECESITA'),
 lt_jamenei2:lt('IRÁN','CASTIGADO DESDE LA REVOLUCIÓN DE 1979'),
 st_proyectiles:st('SANCIONES DE LA ONU POR SUS BOMBAS ATÓMICAS'),
 cr:`<div style="position:absolute;right:40px;bottom:34px;font:800 26px M;color:#fff;opacity:.85;text-shadow:0 2px 6px #000">Foto: kremlin.ru</div>`,
};
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1920,height:1080}});
 for(const [k,h] of Object.entries(L)){await p.setContent(`<html><head><style>${FONT}body{margin:0;background:transparent}</style></head><body><div style="position:relative;width:1920px;height:1080px">${h}</div></body></html>`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(80);
  await p.screenshot({path:`scenes/crink/ovl/${k}.png`,omitBackground:true});}
 await br.close();})();
