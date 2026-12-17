// CUBA PARTE 1 - a oscuras, sin petroleo, Trump avisa, Maduro cayo en horas, 150 km, pregunta
regMap('day','assets/carib_day.jpg',[-100,45],[-55,0]);regMap('night','assets/carib_night.jpg',[-100,45],[-55,0]);
const D=27;
const CU=CP('Cuba'),VE=CP('Venezuela'),USA=CP('United States of America');
const HAV=[-82.38,23.13],KW=[-81.78,24.55],CCS=[-66.9,10.49],MIA=[-80.19,25.76];
const K=[[0,-79.6,23.0,2.0],[4.2,-79.6,23.0,2.15],[5.0,-78.6,21.6,2.3],[8.8,-78.6,21.6,2.4],[9.8,-83,28,1.0],[12.4,-83,28,1.05],[13.4,-67.2,11.6,2.3],[18.4,-67.2,11.6,2.45],[19.3,-82.1,23.9,4.6],[23.2,-82.1,23.9,4.8],[24.2,-75.5,17.2,1.0],[27,-75.5,17.2,1.05]];
const cuBB=path.bounds(byName['Cuba']);
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let M='',OV='';
 // ---- fondo: noche (0-4.8 y 12.6-18.6), dia el resto
 const night=t<4.4?1:t<5.0?1-(t-4.4)/.6:t<12.6?0:t<13.2?(t-12.6)/.6:t<18.6?1:Math.max(0,1-(t-18.6)/.6);
 M+=(night<1?styledMap('day',1):'')+(night>0?mapImg('night',night):'');
 // Cuba se apaga (escena 1) y sigue apagada en noche
 {const u=lerp(-.15,1.15,clamp((t-1.0)/2.6,0,1));const fl=t>.5&&t<1.0?(Math.sin(t*90)>0?.75:0):0;const id='cud';
  const op=night*(t<1?fl:1);if(op>0)M+=`<defs><clipPath id="cuc"><path d="${CU}"/></clipPath><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${cuBB[0][0]}" y1="0" x2="${cuBB[1][0]}" y2="0"><stop offset="0" stop-color="#03050c" stop-opacity="1"/><stop offset="${clamp(t<1?1:u,0,1)}" stop-color="#03050c" stop-opacity="1"/><stop offset="${clamp((t<1?1:u)+.08,0,1)}" stop-color="#03050c" stop-opacity="0"/><stop offset="1" stop-color="#03050c" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#cuc)"><rect x="${cuBB[0][0]-5}" y="${cuBB[0][1]-5}" width="${cuBB[1][0]-cuBB[0][0]+10}" height="${cuBB[1][1]-cuBB[0][1]+10}" fill="url(#${id})" opacity="${op*.93}"/></g>`;}
 // ---- bordes neon
 if(t>4.6&&t<9.6)M+=traceV(CU,'#ff3b4a',ease(clamp((t-5.0)/.9,0,1)),winE(t,4.6,9.6,.01,.4),.1);
 if(t>9.2&&t<13.0)M+=traceV(USA,'#4d8dff',ease(clamp((t-9.6)/1.2,0,1)),winE(t,9.2,13.0,.01,.4),.12);
 if(t>12.8&&t<19.0)M+=traceV(VE,'#ffd60a',ease(clamp((t-13.4)/1.0,0,1)),winE(t,12.8,19.0,.01,.4),.12);
 if(t>18.8&&t<24.0)M+=traceV(CU,'#ff3b4a',ease(clamp((t-19.4)/1.0,0,1)),winE(t,18.8,24.0,.01,.4),.14);
 if(t>23.6){M+=traceV(CU,'#ff3b4a',ease(clamp((t-24.2)/.8,0,1)),1,.2)+traceV(VE,'#ffd60a',ease(clamp((t-24.4)/.8,0,1)),1,.2);}
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity="${.3*(1-night)}"/>`+vignette();
 // ===== 1. A OSCURAS =====
 if(t<4.8){const o=1-clamp((t-4.5)/.3,0,1);const fp=S(MIA);OV+=`<g opacity="${o}">`+bigT(540,330,['CUBA','A OSCURAS'],t-.2,[110,96],['#fff','#ff5a5a'])+pinV(fp[0],fp[1],'FLORIDA',t-.9,18,-10,30)+pinV(S(HAV)[0],S(HAV)[1],'LA HABANA',t-3.0,-60,95,30);
  OV+=stickerV(540,1620,'APAGONES DE 20 HORAS',t-2.6,52,-4)+`</g>`;}
 // ===== 2. SIN PETROLEO: petrolero da la vuelta =====
 if(t>4.4&&t<9.8){const e=t-4.4,o=winE(t,4.4,9.8,.3,.4);OV+=`<g opacity="${o}">`;
  // anillo de bloqueo
  const h=S(HAV),cc=S([-78.6,21.6]);const rb=ease(clamp((e-1.3)/.8,0,1));
  if(rb>0)OV+=`<ellipse cx="${cc[0]}" cy="${cc[1]}" rx="490" ry="290" fill="none" stroke="#4d8dff" stroke-width="18" opacity="${.25*rb}" filter="url(#bl6)"/><g opacity="${clamp(rb*3,0,1)}"><ellipse cx="${cc[0]}" cy="${cc[1]}" rx="490" ry="290" fill="none" stroke="#4d8dff" stroke-width="6" pathLength="100" stroke-dasharray="${(rb*100).toFixed(2)} 100" transform="rotate(0)"/></g>`;
  OV+=flagCirc(cc[0]+470,cc[1]+250,46,'us',e-1.9)+tagV(cc[0]+330,cc[1]+175,['BLOQUEO'],e-2.0,40,'#9fc4ff','end');
  // petrolero: viene del sureste, se detiene en el anillo y da la vuelta
  const A=[cc[0]+470,cc[1]+640],B=[cc[0]+200,cc[1]+330];let px,py,ang;
  if(e<2.6){const u=ease(clamp((e-.2)/2.4,0,1));px=lerp(A[0],B[0],u);py=lerp(A[1],B[1],u);ang=Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI;}
  else{const u=ease(clamp((e-2.6)/2.2,0,1));const a0=Math.atan2(B[1]-A[1],B[0]-A[0]);const th=a0+Math.PI*u;const r=70;px=B[0]+Math.cos(a0+Math.PI/2)*r*(1-Math.cos(Math.PI*u))*.5+Math.cos(th)*0+u*u*40;py=B[1]+Math.sin(a0+Math.PI/2)*r*(1-Math.cos(Math.PI*u))+u*90;ang=th*180/Math.PI;}
  OV+=tankerTop(px,py,240,ang,{wake:.6});
  OV+=stampV(540,1600,'SIN PETRÓLEO',e-2.9,'#ff3b4a',-8,80)+bigT(540,330,['CUBA'],e-.2,[100],['#fff'])+`</g>`;}
 // ===== 3. TRUMP AVISA =====
 if(t>9.4&&t<13.2){const e=t-9.4,o=winE(t,9.4,13.2,.3,.4);const u=S([-89,35]),cu=S([-79.5,21.8]);OV+=`<g opacity="${o}">`+flagCirc(u[0],u[1],70,'us',e-.6)+flagCirc(cu[0],cu[1],50,'cu',e-.9);
  OV+=`<line x1="${u[0]+40}" y1="${u[1]+60}" x2="${lerp(u[0]+40,cu[0]-20,ease(clamp((e-1.1)/.7,0,1)))}" y2="${lerp(u[1]+60,cu[1]-50,ease(clamp((e-1.1)/.7,0,1)))}" stroke="#fff" stroke-width="5" stroke-dasharray="14 10"/>`;
  OV+=photoCard(700,520,600,396,'assets/photos/trump_rubio_ene2026.jpg',e-1.2,3,'TRUMP Y RUBIO, 3 DE ENERO DE 2026','FOTO: CASA BLANCA');
  OV+=tagV(540,1440,['TRUMP:'],e-1.4,44,'#9fc4ff')+bigT(540,1540,['«ALGO PASARÁ','CON CUBA»'],e-1.6,[80,80],['#fff','#ffd60a'])+`</g>`;}
 // ===== 4. CARACAS, ENERO: Maduro cae en horas =====
 if(t>12.8&&t<19.0){const e=t-12.8,o=winE(t,12.8,19.0,.3,.4);const cc=S(CCS);OV+=`<g opacity="${o}">`;
  const src=[S([-67.6,15.2]),S([-66.2,15.4]),S([-65.0,14.8])];
  src.forEach((A,i)=>{const M=[(A[0]+cc[0])/2+(i-1)*60,(A[1]+cc[1])/2-60];const pts=bez(A,M,[cc[0]+(i-1)*14,cc[1]-6],60);const u=ease(clamp((e-1.2-i*.15)/1.4,0,1));OV+=trailV(pts,u,'#ff5a5a',4,'12 9');if(u>0&&u<1){const [h]=headOf(pts,u);OV+=`<circle cx="${h[0]}" cy="${h[1]}" r="9" fill="#fff"/><circle cx="${h[0]}" cy="${h[1]}" r="20" fill="#ff5a5a" opacity=".4" filter="url(#bl6)"/>`;}});
  for(let i=0;i<4;i++){const ee=e-2.7-i*.25;if(ee>0)OV+=burstV(cc[0]+[-30,25,-10,40][i],cc[1]+[10,-20,30,15][i],clamp(ee/.8,0,1),'#ffb347',60);}
  // regreso con Maduro
  if(e>3.6){const A=cc,Bk=S([-66.3,16.2]);const pts=bez(A,[(A[0]+Bk[0])/2+80,(A[1]+Bk[1])/2],Bk,60);const u=ease(clamp((e-3.6)/1.3,0,1));OV+=trailV(pts,u,'#ffd60a',5);if(u<1){const [h]=headOf(pts,u);OV+=`<circle cx="${h[0]}" cy="${h[1]}" r="11" fill="#ffd60a" stroke="#000" stroke-width="3"/>`;}}
  OV+=pinV(cc[0],cc[1],'CARACAS',e-.8,-120,90,34)+flagCirc(cc[0]+150,cc[1]+220,56,'ve',e-1.0);
  OV+=bigT(540,330,['ENERO DE 2026'],e-.2,[84],['#fff'])+tagV(540,430,['DE NOCHE'],e-.5,50,'#9fc4ff');
  OV+=photoCard(560,1100,430,526,'assets/photos/maduro_iwojima.jpg',e-3.9,-3,'A BORDO DEL USS IWO JIMA','FOTO: GOBIERNO DE EE. UU.');
  OV+=stampV(540,1520,'MADURO CAPTURADO',e-4.4,'#ff3b4a',-6,54)+stickerV(540,1700,'CAYÓ EN HORAS',e-4.9,56,-3)+`</g>`;}
 // ===== 5. 150 KM, 60 ANOS DE PIE =====
 if(t>18.8&&t<24.0){const e=t-18.8,o=winE(t,18.8,24.0,.3,.4);const a=S(KW),b=S(HAV);OV+=`<g opacity="${o}">`;const u=ease(clamp((e-1.0)/.8,0,1));
  OV+=pinV(a[0],a[1],'CAYO HUESO',e-.6,18,-12,30)+pinV(b[0],b[1],'LA HABANA',e-.8,-250,90,30);
  if(u>0){const x=lerp(a[0],b[0],u),y=lerp(a[1],b[1],u);OV+=`<line x1="${a[0]}" y1="${a[1]}" x2="${x}" y2="${y}" stroke="#fff" stroke-width="7" stroke-dasharray="18 12"/><line x1="${a[0]}" y1="${a[1]}" x2="${x}" y2="${y}" stroke="#fff" stroke-width="20" opacity=".25" filter="url(#bl6)"/>`;}
  OV+=stickerV((a[0]+b[0])/2+190,(a[1]+b[1])/2,'150 KM',e-1.7,62,-4);
  OV+=flagCirc(870,1300,64,'cu',e-2.2)+bigT(540,1560,['MÁS DE 60 AÑOS','DE PIE'],e-2.6,[78,96],['#fff','#ff5a5a'])+`</g>`;}
 // ===== 6. PREGUNTA =====
 if(t>23.6){const e=t-23.6,o=clamp(e/.3,0,1);const cu=S([-79.5,21.8]),ve=S([-66,7.5]);ve[0]=Math.min(ve[0],950);OV+=`<g opacity="${o}">`+flagCirc(cu[0],cu[1]-90,58,'cu',e-.8)+flagCirc(ve[0],ve[1],58,'ve',e-1.0);
  OV+=`<rect y="230" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp((e-1.2)/.3,0,1)}"/>`+bigT(540,350,['¿QUÉ TIENE CUBA','QUE NO TENÍA VENEZUELA?'],e-1.3,[82,60],['#fff','#ffd60a'])+`</g>`;}
 return g+OV;});
whenReady(['assets/carib_day.jpg','assets/carib_night.jpg','assets/photos/maduro_iwojima.jpg','assets/photos/trump_rubio_ene2026.jpg']);
