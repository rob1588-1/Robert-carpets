// CHINA Y JAPON parte 3: la herida sigue en el mar -> Senkaku/Diaoyu (5 islotes, 3 rocas) -> 1895 Japon, 1972 EE.UU. las devuelve, China las reclama -> guardacostas casi todos los dias -> nov-2025 Takaichi y Taiwan -> Pekin estalla -> vuelven a medirse en el mar
const D=33;
const SK=[123.48,25.75];
const K=[[0,126,31,.55],[2.6,124,27,.9],[4.4,123.9,25.85,4.6],[17.0,123.9,25.85,4.8],[17.8,123.9,25.9,2.4],[20.4,123.9,25.9,2.5],[21.6,123.3,25.6,.95],[26.6,123.3,25.8,.92],[28.0,125.8,29.6,2.1],[33,125.8,29.6,2.2]];
// 5 islotes + 3 rocas (posiciones aproximadas)
const ISL=[['Uotsuri',[123.47,25.74],1],['Kitakojima',[123.54,25.73],.6],['Minamikojima',[123.55,25.72],.6],['Kuba',[123.68,25.93],.8],['Taisho',[124.56,25.92],.7],['Okinokitaiwa',[123.60,25.78],.35],['Okinominamiiwa',[123.61,25.76],.35],['Tobise',[123.52,25.73],.3]];
const CNP=[[[122.6,26.8],[123.3,26.4],[124.1,26.0],[123.9,25.4],[123.2,25.4],[122.6,25.9],[122.6,26.8]],[[122.9,25.2],[123.6,25.0],[124.4,25.3],[124.8,26.0],[124.4,26.6],[123.5,26.7],[122.9,25.2]]];
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=baseAsia(z,.32);
 // Taiwan resaltado en 2025
 const oT=winE(t,20.6,27.4,.4,.4);if(oT>0)M+=`<path d="${CP('Taiwan')}" fill="#fff176" opacity="${.45*oT}"/><path d="${CP('Taiwan')}" fill="none" stroke="#ffd60a" stroke-width="${5/z}" opacity="${oT}"/>`;
 g+=`<g transform="${camT(c)}">${M}</g>`;
 if(t>24.6&&t<25.8)g+=`<g transform="${camT(c)}">${zapV(CP('China'),'#ff4d4d',t,winE(t,24.6,25.8,.15,.4),10,.035,.05,4,z)}</g>`;
 g+=names(S,NAMES.concat([['OKINAWA',[127.8,26.6],26]]),clamp((t-.2)/.5,0,1)*(z<2?1:0));
 {const q=S([110,34]);if(q[0]>150&&z<2)g+=flagCirc(q[0],q[1]-92,44,'cn',t-.3);const p=S([138.6,36.6]);if(p[0]<960&&z<2)g+=flagCirc(p[0]+10,p[1]-86,40,'jp',t-.5);}
 // 1) la herida sigue abierta en el mar
 g+=`<g opacity="${1-clamp((t-2.6)/.3,0,1)}">${stickerV(540,330,'LA HERIDA SIGUE ABIERTA',t-.3,52,0,'#c8102e','#fff')}</g>`;
 // islotes
 if(z>1.6&&t<27.6){const zo=clamp((z-1.6)/.6,0,1)*(1-winE(t,5.1,11.3,.4,.3));[['TAIWÁN',[121.6,24.4],38],['ISHIGAKI (JAPÓN)',[124.2,24.25],26],['MAR DE CHINA ORIENTAL',[124.6,27.0],24]].forEach(([n,ll,fs])=>{const q=S(ll);if(q[0]>120&&q[0]<960&&q[1]>380&&q[1]<1450)g+=sh(q[0],q[1],n,fs,zo,'middle',900,'#fff',3);});}
 if(z>2&&t<27.6){const o=clamp((z-2)/1,0,1);
  // islas reales recortadas de la imagen satelital (NASA HLS / Sentinel-2, 12-mar-2024), algo agrandadas y separadas
  const IS=[['uotsuri',[123.47,25.74],-38,0,112,56,0],['kojima',[123.55,25.72],34,14,62,50,1],['kuba',[123.68,25.93],14,-18,44,37,2],['kuba',[124.56,25.92],0,0,32,27,3]];
  IS.forEach(([f,ll,dx,dy,w,h,i])=>{const q=S(ll);const k=back(clamp((t-4.8-i*.15)/.35,0,1));if(k<=0)return;
   g+=`<g opacity="${o}" transform="translate(${q[0]+dx},${q[1]+dy}) scale(${k})"><ellipse rx="${w*.62}" ry="${h*.62}" fill="#9fd8ff" opacity=".35" filter="url(#bl6)"/><image href="assets/isl_${f}.png" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" style="filter:drop-shadow(0 0 3px rgba(255,255,255,.9)) drop-shadow(3px 5px 4px rgba(0,0,0,.55))"/></g>`;});
  [[123.60,25.78,70,4],[123.61,25.76,80,14],[123.52,25.73,0,28]].forEach(([lo,la,dx,dy],i)=>{const q=S([lo,la]);const k=back(clamp((t-5.4-i*.12)/.3,0,1));if(k>0)g+=`<circle cx="${q[0]+dx}" cy="${q[1]+dy}" r="${4*k}" fill="#d8d2c4" stroke="#fff" stroke-width="1.5" opacity="${o}"/>`;});
  const q=S([123.9,26.25]);g+=`<g opacity="${o*(1-clamp((t-16.8)/.3,0,1))}">`+stickerV(540,1390,'5 ISLOTES + 3 ROCAS',t-5.6,52,0)+stickerV(540,1475,'NO VIVE NADIE',t-6.4,44,0,'#fff','#000')+`</g>`;
  // nombres Senkaku / Diaoyu
  if(t>8.0&&t<11.4){const a=winE(t,8.0,11.4,.3,.3);g+=`<g opacity="${a}">${flagCirc(250,300,44,'jp',t-8.1)}${sh(250,390,'SENKAKU',50,clamp((t-8.2)/.3,0,1),'middle',900,'#fff',3)}${sh(540,330,'/',60,clamp((t-8.9)/.3,0,1),'middle',900,'#ffd60a',0)}${flagCirc(830,300,44,'cn',t-9.0)}${sh(830,390,'DIAOYU',50,clamp((t-9.1)/.3,0,1),'middle',900,'#fff',3)}</g>`;}
  // linea de tiempo 1895 / 1972 / China las reclama
  if(t>11.2&&t<17.6){const a=winE(t,11.2,17.6,.3,.3);const isl=S([123.75,25.82]);
   const st=t<13.2?['jp','1895','JAPÓN LAS TOMA']:t<15.2?['us','1972','EE. UU. SE LAS DEVUELVE A JAPÓN']:['cn','','CHINA LAS RECLAMA'];
   g+=`<g opacity="${a}">${flagCirc(isl[0],isl[1]-210,62,st[0],t-(t<13.2?11.3:t<15.2?13.3:15.3))}${st[1]?stampV(540,1220,st[1],t-(t<13.2?11.4:13.4),'#ffd60a',0,86):''}${stickerV(540,330,st[2],t-(t<13.2?11.5:t<15.2?13.5:15.4),st[2].length>20?38:54,0,st[0]=='cn'?'#de2910':'#ffd60a',st[0]=='cn'?'#fff':'#000')}</g>`;
   if(t>15.2){const u=ease(clamp((t-15.4)/1.4,0,1));const q0=S([123.35,25.62]);g+=`<g opacity="${a}"><ellipse cx="${(S([123.75,25.8]))[0]}" cy="${(S([123.75,25.8]))[1]}" rx="380" ry="240" fill="none" stroke="#de2910" stroke-width="9" stroke-dasharray="${u*2000} 4000"/></g>`;}}}
 // lupa: imagen satelital real de las islas (NASA HLS / Sentinel-2, 22-mar-2025)
 if(t>5.0&&t<11.4){const q=S([123.52,25.74]);g+=lupaV('assets/senkaku_hls.jpg',q[0],q[1],540,860,400,t,5.1,11.3,[[.32,.46,'UOTSURI',6.0,0],[.67,.55,'KITA Y MINAMI KOJIMA',6.6,'b']],'IMAGEN SATELITAL REAL');}
 // 2) guardacostas casi todos los dias
 if(t>17.2&&t<21.0){const o=winE(t,17.2,21.0,.3,.4);const cx=123.7,cy=25.85;
  for(let i=0;i<3;i++){const an=t*.35+i*2.1;const ll=[cx+2.2*Math.cos(an),cy+1.4*Math.sin(an)];const q=S(ll);const dir=Math.atan2(1.4*Math.cos(an),-2.2*Math.sin(an))*180/Math.PI;
   g+=`<g opacity="${o}">${cgTop(q[0],q[1],150,-dir,{cn:1,flag:'cn',t:t+i})}</g>`;
   const an2=an+1.05;const l2=[cx+3.1*Math.cos(an2),cy+2.0*Math.sin(an2)];const q2=S(l2);const d2=Math.atan2(2.0*Math.cos(an2),-3.1*Math.sin(an2))*180/Math.PI;
   g+=`<g opacity="${o}">${cgTop(q2[0],q2[1],140,-d2,{flag:'jp',t:t+i+5})}</g>`;}
  const q=S([cx,cy]);g+=`<g opacity="${o}"><circle cx="${q[0]}" cy="${q[1]}" r="12" fill="#ffd60a" stroke="#000" stroke-width="3"/>${sh(q[0],q[1]-24,'SENKAKU / DIAOYU',26,1,'middle',900,'#ffd60a',2)}${stickerV(540,330,'CASI TODOS LOS DÍAS DEL AÑO',t-17.6,44,0)}${stickerV(540,1370,'GUARDACOSTAS CHINOS',t-18.2,40,0,'#de2910','#fff')}${stickerV(540,1455,'Y JAPONESES',t-18.6,40,0,'#fff','#000')}</g>`;}
 // 3) noviembre 2025: Taiwan y la primera ministra
 if(t>20.6&&t<27.6){const o=winE(t,20.6,27.6,.3,.4);const qt=S([121,23.6]),qy=S([123.0,24.45]);
  g+=`<g opacity="${o}">${stampV(540,330,'NOVIEMBRE 2025',t-20.8,'#ffd60a',0,64)}<line x1="${qt[0]+40}" y1="${qt[1]}" x2="${qy[0]}" y2="${qy[1]}" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>${sh((qt[0]+qy[0])/2+60,(qt[1]+qy[1])/2+40,'110 KM',30,clamp((t-21.4)/.3,0,1),'middle',900,'#fff',2)}</g>`;
  const e=t-21.6;if(e>0){const a=clamp(e/.3,0,1)*o,k=ease(clamp(e/.4,0,1));g+=`<g opacity="${a}" transform="translate(0,${(1-k)*60})"><rect x="70" y="1150" width="940" height="270" rx="18" fill="#0b0f16" fill-opacity=".88" stroke="#ffd60a" stroke-width="4"/>${flagCirc(150,1230,40,'jp',e)}<text x="215" y="1220" font-family="Montserrat" font-weight="800" font-size="26" fill="#ffd60a" letter-spacing="2">PRIMERA MINISTRA DE JAPÓN</text><text x="540" y="1300" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="40" fill="#fff">«UN ATAQUE A TAIWÁN PODRÍA</text><text x="540" y="1355" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="40" fill="#fff">AMENAZAR LA SUPERVIVENCIA</text><text x="540" y="1405" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="40" fill="#fff">DE JAPÓN»</text></g>`;}
  if(t>24.8)g+=`<g opacity="${o}">${stickerV(540,450,'PEKÍN ESTALLA',t-24.9,64,0,'#de2910','#fff')}</g>`;}
 // 4) vuelven a medirse en el mar: portaaviones y destructores actuales
 if(t>27.6){const o=clamp((t-27.6)/.5,0,1);const mv=clamp((t-27.8)/5,0,1)*40;
  const P1=[400+mv,800],P2=[360+mv,955],P3=[700-mv,1110],P4=[740-mv,1265];
  g+=`<g opacity="${o}">${fujianTop(P1[0],P1[1],400,0,{flag:'cn'})}${t055Top(P2[0],P2[1],270,0,{flag:'cn',num:'101'})}${izumoTop(P3[0],P3[1],350,180,{flag:'jp'})}${destroyerTop(P4[0],P4[1],260,180,{flag:'jp',moving:1})}</g>`;
  const lab=(q,dy,txt,a)=>sh(q[0],q[1]+dy,txt,30,a,'middle',900,'#ffd60a',2);
  g+=lab(P1,-62,'PORTAAVIONES FUJIAN',clamp((t-28.4)/.4,0,1)*o)+lab(P2,58,'DESTRUCTOR TIPO 055',clamp((t-28.7)/.4,0,1)*o)+lab(P3,-48,'PORTAAVIONES KAGA (F-35B)',clamp((t-29.0)/.4,0,1)*o)+lab(P4,56,'DESTRUCTOR CLASE MAYA',clamp((t-29.3)/.4,0,1)*o);
  g+=bigTxt2(300,'EL ALUMNO Y EL MAESTRO','VUELVEN A MEDIRSE',t-29.4,60);}
 g+=vignette();g+=flashV(t,11.4,.45,.25)+flashV(t,20.8,.5,.3);
 return shakeW(g,t,[[11.4,10],[24.9,14]]);});
whenReady(['assets/easia_day.jpg','assets/senkaku_hls.jpg','assets/isl_uotsuri.png','assets/isl_kojima.png','assets/isl_kuba.png']);
