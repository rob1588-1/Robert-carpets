// IRAN PARTE 2 - Shahed 3D, Patriot caro, Sting 3D, persecucion, Sky Map, base Principe Sultan
regMap('me','assets/mideast_day.jpg',[28,44],[68,8]);
const D=29;
// clips 3D: Shahed (0-5.2 s, acelerado) y Sting (9.0-13.6 s)
clip3d('shahed3d.html',0,5.2,e=>Math.min(e*1.55,8.3));
clip3d('sting3d.html',9.0,13.6,e=>Math.min(e*1.5,7.4));
const SA=CP('Saudi Arabia'),IR=CP('Iran');
const RIY=[46.7,24.7],PSAB=[47.58,24.06];
const K=[[5.0,48.6,25.8,2.0],[9.0,48.0,25.4,2.2],[13.6,49.6,26.2,2.1],[17.0,49.0,25.8,2.3],[17.4,48.4,25.4,1.7],[23.8,48.4,25.4,1.8],[24.4,47.58,24.3,3.2],[29,47.58,24.3,3.5]];
const R1=rng(3);const SENS=[];for(let i=0;i<46;i++)SENS.push([44+R1()*9,22+R1()*7]);
const RAD=[[46.2,26.0],[49.8,26.9],[45.4,23.2],[50.6,24.1]];
setScene(t=>{if(t<5.0||(t>=9.0&&t<13.6)){const fl=winE(t,4.75,5.25,.25,.25)+winE(t,8.8,9.2,.2,.2)+winE(t,13.35,13.85,.25,.25);return fl>0?`<rect width="${Wd}" height="${Hd}" fill="#fff" opacity="${clamp(fl,0,1)*.9}"/>`:'';}
 const c=cam(K,t);const S=ll=>scr(c,ll);let M=styledMap('me',1),OV='';
 if(t<9.2)M+=traceV(SA,'#3de0ff',ease(clamp((t-5.3)/1,0,1)),winE(t,5.0,9.2,.01,.3),.08);
 if(t>17.2)M+=traceV(SA,'#3de0ff',ease(clamp((t-17.6)/1.2,0,1)),1,.06);
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity=".65"/>`+vignette();
 // ===== 1. PATRIOT: 3 MILLONES contra un dron =====
 if(t>=5.0&&t<9.2){const e=t-5.0,o=winE(t,5.0,9.2,.01,.3);const L=S(RIY),A=S([51.2,28.2]),B=S([47.6,25.4]);OV+=`<g opacity="${o}">`;
  const ud=clamp(e/3.6,0,1);const sp=bez(A,[(A[0]+B[0])/2+80,(A[1]+B[1])/2-60],B,60);const [sh,sa]=headOf(sp,Math.max(ud,.02));
  const hitT=2.3;const um=ease(clamp((e-.9)/(hitT-.9),0,1));const mp=bez(L,[L[0]+40,L[1]-280],headOf(sp,clamp(hitT/3.6,0,1))[0],60);
  OV+=trailV(sp,Math.min(ud,hitT/3.6),'#ff5a5a',3,'10 8');
  if(e<hitT){OV+=shahedTop(sh[0],sh[1],80,sa,t,{color:'#e8e8e8'});if(um>0){OV+=trailV(mp,um,'#fff',4,'',1);const [mh,ma]=headOf(mp,Math.max(um,.03));OV+=missileTop(mh[0],mh[1],90,ma,t);}}
  else{const P=headOf(sp,hitT/3.6)[0];OV+=trailV(mp,1,'#fff',4,'',1)+burstV(P[0],P[1],clamp((e-hitT)/.7,0,1),'#ffb347',110);}
  OV+=pinV(L[0],L[1],'PATRIOT',e-.4,-190,70,32);
  OV+=`<rect y="1330" width="${Wd}" height="420" fill="#000" opacity="${.5*clamp((e-.3)/.3,0,1)}"/>`;
  OV+=tagV(300,1420,['DRON'],e-.5,40,'#ff9a9a')+bigT(300,1520,['$35.000'],e-.6,[78],['#fff'])+tagV(780,1420,['MISIL PATRIOT'],e-1.0,40,'#9fc4ff')+bigT(780,1520,['$3.000.000'],e-1.1,[78],['#ffd60a']);
  OV+=stickerV(540,1660,'85 VECES MÁS CARO',e-1.8,54,-3)+`</g>`;}
 // ===== 2. PERSECUCION: Sting revienta al Shahed =====
 if(t>=13.6&&t<17.4){const e=t-13.6,o=winE(t,13.6,17.4,.01,.35);OV+=`<g opacity="${o}">`;
  const A=S([51.6,27.6]),B=S([47.9,25.0]);const sp=bez(A,[(A[0]+B[0])/2,(A[1]+B[1])/2-80],B,60);const ud=clamp(e/3.4,0,1);const hit=.62;
  const C0=S([47.3,24.3]);const P=headOf(sp,hit*3.4/3.4)[0];const cp=bez(C0,[C0[0]+260,C0[1]-40],P,60);const uc=ease(clamp((e-.3)/(hit*3.4-.3),0,1));
  OV+=trailV(sp,Math.min(ud,hit),'#ff5a5a',3,'10 8');
  if(ud<hit){const [sh,sa]=headOf(sp,Math.max(ud,.02));OV+=shahedTop(sh[0],sh[1],110,sa,t,{color:'#e8e8e8'});const [ch,ca]=headOf(cp,Math.max(uc,.03));OV+=trailV(cp,uc,'#3de0ff',4,'',1)+stingTop(ch[0],ch[1],80,ca,t);
   OV+=tagV(ch[0],ch[1]+90,['+300 KM/H'],e-.5,34,'#3de0ff');}
  else{OV+=trailV(cp,1,'#3de0ff',4,'',1)+burstV(P[0],P[1],clamp((e-hit*3.4)/.8,0,1),'#ffb347',140);OV+=stampV(540,1560,'DERRIBADO',e-hit*3.4-.2,'#ffd60a',-6,80);}
  OV+=flagCirc(170,560,56,'ua',e-.2)+bigT(540,330,['$2.500'],e-.1,[110],['#3de0ff'])+tagV(540,420,['EL CAZADOR'],e-.4,46,'#fff')+`</g>`;}
 // ===== 3. SKY MAP: radares + red de microfonos =====
 if(t>=17.2&&t<24.6){const e=t-17.2,o=winE(t,17.2,24.6,.3,.4);const H=S(PSAB);OV+=`<g opacity="${o}">`;
  // microfonos (aparecen como red)
  SENS.forEach((p,i)=>{const a=clamp((e-2.6-i*.035)/.3,0,1);if(a<=0)return;const q=S(p);OV+=`<line x1="${q[0]}" y1="${q[1]}" x2="${H[0]}" y2="${H[1]}" stroke="#3de0ff" stroke-width="1.2" opacity="${.22*a}"/><circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#3de0ff" opacity="${a}"/>`;});
  // radares con barrido
  RAD.forEach((p,i)=>{const a=clamp((e-1.4-i*.2)/.3,0,1);if(a<=0)return;const q=S(p),R=150,an=(t*2.2+i)%(Math.PI*2);OV+=`<g opacity="${a}"><circle cx="${q[0]}" cy="${q[1]}" r="${R}" fill="#3de0ff" fill-opacity=".06" stroke="#3de0ff" stroke-width="2" stroke-opacity=".5"/><path d="M${q[0]} ${q[1]} L${q[0]+Math.cos(an)*R} ${q[1]+Math.sin(an)*R} A${R} ${R} 0 0 0 ${q[0]+Math.cos(an-.5)*R} ${q[1]+Math.sin(an-.5)*R}Z" fill="#3de0ff" opacity=".3"/><circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#fff"/></g>`;});
  // dron detectado por sonido
  if(e>3.6){const A=S([51.0,28.4]),B=S([48.6,25.9]);const u=clamp((e-3.6)/3.4,0,1);const x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u);const an=Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI;
   for(let k=0;k<3;k++){const ph=((e*1.4+k/3)%1);OV+=`<circle cx="${x}" cy="${y}" r="${30+ph*140}" fill="none" stroke="#ffd60a" stroke-width="3" opacity="${(1-ph)*.8}"/>`;}
   OV+=shahedTop(x,y,80,an,t,{color:'#e8e8e8'})+(e>4.4?tagV(x+120,y-60,['DETECTADO'],e-4.4,32,'#ffd60a','start'):'');}
  OV+=`<rect y="230" width="${Wd}" height="270" fill="#000" opacity="${.45*clamp(e/.3,0,1)}"/>`+bigT(540,360,['SKY MAP'],e-.2,[110],['#3de0ff'])+tagV(540,450,['EL ARMA SECRETA DE UCRANIA'],e-.6,40,'#fff');
  OV+=stickerV(300,1560,'RADARES',e-1.5,48,-4)+stickerV(760,1650,'MICRÓFONOS',e-2.7,48,3)+`</g>`;}
 // ===== 4. BASE PRINCIPE SULTAN (imagen satelital real NASA HLS / Sentinel-2): soldados de EE.UU., entrenados por Ucrania =====
 if(t>=24.2){const e=t-24.2,o=clamp(e/.3,0,1);const im=ease(clamp((e-.2)/.6,0,1));const z=1+.22*ease(clamp(e/4.8,0,1));
  const tf=(x,y)=>[540+(x-540)*z,1000+(y-1000)*z-80*ease(clamp(e/4.8,0,1))];
  OV+=`<g opacity="${im}"><g transform="translate(${tf(0,0)[0]},${tf(0,0)[1]}) scale(${z})"><image href="assets/psab_hls.jpg" width="1080" height="1920"/></g><rect width="${Wd}" height="${Hd}" fill="#081a3a" opacity=".22"/>`+vignette();
  // pistas reales que se dibujan en neon
  [[[300,625],[330,1150]],[[732,805],[770,1335]]].forEach(([A,B],i)=>{const u=ease(clamp((e-.8-i*.3)/.8,0,1));if(u<=0)return;const a=tf(...A),b=tf(...B);const x=lerp(a[0],b[0],u),y=lerp(a[1],b[1],u);
   OV+=`<line x1="${a[0]}" y1="${a[1]}" x2="${x}" y2="${y}" stroke="#3de0ff" stroke-width="16" opacity=".35" filter="url(#bl6)"/><line x1="${a[0]}" y1="${a[1]}" x2="${x}" y2="${y}" stroke="#3de0ff" stroke-width="5"/>`;});
  const P1=tf(330,640),P2=tf(770,1345);OV+=tagV(P1[0]-20,P1[1]-24,['PISTA'],e-1.5,30,'#3de0ff','end')+tagV(P2[0]+20,P2[1]+44,['PISTA'],e-1.8,30,'#3de0ff','start');
  // radar Sky Map girando sobre la base
  const H=tf(560,1020),R=330*z,an=(t*2.0)%(Math.PI*2),ra=clamp((e-1.2)/.4,0,1);
  OV+=`<g opacity="${ra}"><circle cx="${H[0]}" cy="${H[1]}" r="${R}" fill="none" stroke="#3de0ff" stroke-width="3" opacity=".6"/><circle cx="${H[0]}" cy="${H[1]}" r="${R*.6}" fill="none" stroke="#3de0ff" stroke-width="2" stroke-dasharray="10 8" opacity=".5"/><path d="M${H[0]} ${H[1]} L${H[0]+Math.cos(an)*R} ${H[1]+Math.sin(an)*R} A${R} ${R} 0 0 0 ${H[0]+Math.cos(an-.6)*R} ${H[1]+Math.sin(an-.6)*R}Z" fill="#3de0ff" opacity=".22"/><circle cx="${H[0]}" cy="${H[1]}" r="10" fill="#fff"/></g>`;
  OV+=`<text x="1050" y="1880" text-anchor="end" font-family="Montserrat" font-weight="800" font-size="20" fill="#fff" opacity=".75" stroke="#000" stroke-width="3" paint-order="stroke">IMAGEN: NASA HLS / COPERNICUS SENTINEL-2</text></g>`;
  OV+=`<g opacity="${o}"><rect y="220" width="${Wd}" height="270" fill="#000" opacity=".45"/>`+bigT(540,340,['BASE PRÍNCIPE SULTÁN'],e-.4,[68],['#fff'])+tagV(540,430,['ARABIA SAUDITA'],e-.7,44,'#ffd60a');
  OV+=flagCirc(170,1470,60,'us',e-1.0)+stickerV(600,1480,'SOLDADOS DE EE. UU.',e-1.2,50,-3)+flagCirc(170,1650,60,'ua',e-2.8)+stampV(630,1650,'ENTRENADOS POR UCRANIA',e-3.0,'#ffd60a',-4,38)+`</g>`;}
 return g+OV;});
whenReady(['assets/mideast_day.jpg','assets/psab_hls.jpg']);
