// CHINA c1b: imagen satelital real del campo de Yumen (HLS / Sentinel-2, 15-sep-2023) (9 s)
const D=9;
const IW=2310,IH=1840;
// contorno aproximado de la red de caminos de los silos (px de la imagen)
const POLY=[[200,215],[740,215],[805,300],[805,690],[640,705],[380,600],[110,470],[110,330]].map(([x,y])=>[x*2.31,y*2.31]);
setScene(t=>{const u=ease(clamp(t/D,0,1));
 const s=lerp(1.35,.84,u),cx=lerp(1000,1050,u),cy=lerp(880,1060,u);
 const T=`translate(960,540) scale(${s}) translate(${-cx},${-cy})`;
 const d='M'+POLY.map(p=>p.join(' ')).join(' L')+'Z';
 const tr=ease(clamp((t-3.6)/1.8,0,1));
 let g=`<rect width="1920" height="1080" fill="#000"/><g transform="${T}"><image style="filter:sepia(.45) saturate(1.25)" href="assets/yumen_hls.jpg" width="${IW}" height="${IH}"/>`;
 if(tr>0)g+=`<path d="${d}" fill="#ff4d4d" fill-opacity="${.10*tr}"/><path d="${d}" fill="none" stroke="#ff4d4d" stroke-width="14" opacity=".18" vector-effect="non-scaling-stroke" pathLength="1" stroke-dasharray="${tr} 1"/><path d="${d}" fill="none" stroke="#ff4d4d" stroke-width="4" vector-effect="non-scaling-stroke" pathLength="1" stroke-dasharray="${tr} 1" stroke-linejoin="round"/>`;
 g+=`</g>`;
 // marca de escala: 3 km
 const ppk=s*2600/(0.54*85.1); // px por km en pantalla (1 grado de lon a 40N = 85,1 km)
 const sc=clamp((t-1.0)/.4,0,1)*(1-clamp((t-3.6)/.4,0,1));
 if(sc>0)g+=`<g opacity="${sc}" transform="translate(1500,860)"><rect x="-20" y="-50" width="${ppk*3+40}" height="80" fill="#000" fill-opacity=".55" rx="6"/><line x1="0" y1="0" x2="${ppk*3*ease(sc)}" y2="0" stroke="#ffd60a" stroke-width="6"/><line x1="0" y1="-10" x2="0" y2="10" stroke="#ffd60a" stroke-width="4"/><line x1="${ppk*3}" y1="-10" x2="${ppk*3}" y2="10" stroke="#ffd60a" stroke-width="4"/><text x="${ppk*1.5}" y="-18" text-anchor="middle" ${FF} font-size="26" fill="#fff">3 KM</text></g>`;
 g+=secTitle(['YUMEN · GANSU','IMAGEN SATELITAL REAL'],t-.5);
 g+=stickerV(960,980,'≈ 120 SILOS EN ESTA RED DE CAMINOS',t-5.6,46,0);
 g+=vignette();g+=`<rect width="1920" height="1080" fill="#000" opacity="${1-clamp(t/.35,0,1)}"/>`;return g;});
whenReady(['assets/yumen_hls.jpg']);
