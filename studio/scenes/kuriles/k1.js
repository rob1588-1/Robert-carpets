// KURILES PARTE 1 - nunca firmaron la paz; islas heladas; dos siglos; 1855 reparto; 1875 Sajalin por las Kuriles; 1905 medio Sajalin; hasta 1945
regMap('asia','assets/asia_day.jpg',[95,68],[180,8]);regMap('day','assets/kuril_day.jpg',[128,62],[168,36]);regMap('night','assets/kuril_night.jpg',[128,62],[168,36]);
const D=27;const JPC='#3d8bff',RUC='#ff3b4a';
const RUM=subPath('Russia',b=>!(b[0][0]>=141.3&&b[1][0]<=157.2&&b[0][1]>=43.2&&b[1][1]<=54.6));const CNP=CP('China');
const tint=(d,col,a)=>`<path d="${d}" fill="${col}" fill-opacity="${a}" stroke="none"/>`;
const JP=CP('Japan'),RU=CP('Russia');
const inB=(b,w,s,e,n)=>b[0][0]>=w&&b[1][0]<=e&&b[0][1]>=s&&b[1][1]<=n;
const KS=subPath('Russia',b=>inB(b,145.0,43.2,149.3,45.7)); // 4 islas del sur
const KN=subPath('Russia',b=>inB(b,149.3,45.7,157.2,51.0)); // resto de la cadena
const SAK=subPath('Russia',b=>inB(b,141.3,45.7,145.0,54.6)); // Sajalin
const Y50=P([143,50])[1];
const ISL=[['ITURUP',[147.9,45.1]],['KUNASHIR',[145.9,44.1]],['SHIKOTAN',[146.75,43.8]],['HABOMAI',[146.0,43.45]]];
const K=[[0,134.0,44.0,0.47],[3.2,140.0,45.5,0.55],[4.6,145.0,47.0,0.7],[5.6,149.5,47.2,0.95],[9.6,149.5,47.2,1.0],[10.4,146.0,47.0,0.66],[13.0,146.0,47.0,0.7],[13.6,147.4,45.0,1.3],[16.2,147.4,45.0,1.36],[16.9,147.0,48.0,0.75],[20.0,147.0,48.0,0.78],[20.7,144.5,48.0,0.95],[23.8,144.5,48.0,1.0],[24.5,143.0,46.0,0.6],[27,143.0,46.0,0.62]];
const RS=rng(4);const SNOW=[];for(let i=0;i<70;i++)SNOW.push([RS()*1080,RS()*1920,1.5+RS()*3.5,20+RS()*40,RS()*6]);
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let M=styledMap('asia',1)+styledMap('day',1),OV='';
 M+=tint(RUM,'#c8102e',.55)+tint(JP,'#1e5bff',.55)+tint(CNP,'#d9a400',.5);
 // colores de soberania por epoca
 const e55=t>=13.6,e75=t>=16.9,e05=t>=20.7;
 const fill=(d,col,a)=>a>0?`<path d="${d}" fill="${col}" fill-opacity="${.55*a}" stroke="${col}" stroke-width="3" stroke-opacity="${a}" vector-effect="non-scaling-stroke"/>`:'';
 {const nb=1-clamp((t-4.4)/.6,0,1)+clamp((t-24.5)/.6,0,1);if(nb>0)M+=`<g opacity="${clamp(nb,0,1)}">`+traceV(CNP,'#ffd60a',ease(clamp((t-.4)/1.4,0,1)),.8,.04)+traceV(CP('North Korea'),'#c8d6ea',ease(clamp((t-.6)/1,0,1)),.8,.04)+traceV(CP('South Korea'),'#c8d6ea',ease(clamp((t-.6)/1,0,1)),.8,.04)+`</g>`;}
 // relampagos recorriendo los bordes (se dibujan encima de la capa oscura)
 let ZP='';{const z=clamp((t-2.2)/.6,0,1)*(t>25.6?1-clamp((t-25.6)/.6,0,1):1);if(z>0)ZP=zapV(RUM,'#ff3b4a',t,z,26,.006,.012,1,c.z)+zapV(JP,'#5aa0ff',t,z,8,.02,.04,2,c.z)+(t<5||t>24.4?zapV(CNP,'#ffd60a',t,z,10,.015,.03,3,c.z):'');}
 // fase 1-3: bordes de Japon y Rusia
 {const o=t<13.3?1:.55;M+=traceV(JP,JPC,ease(clamp((t-.6)/1.2,0,1)),o,.14)+traceV(RU,RUC,ease(clamp((t-1.2)/1.6,0,1)),o,.06);}
 // islas brillando (fase 2)
 if(t>5.6&&t<10.6){const a=winE(t,5.6,10.6,.4,.4);M+=`<g opacity="${a}">`+fill(KS,'#e8f4ff',1)+fill(KN,'#e8f4ff',1)+`</g>`;}
 // 1855: sur para Japon, norte para Rusia
 if(e55){const a=clamp((t-14.2)/.6,0,1);const s75=clamp((t-18.0)/.8,0,1);
  M+=fill(KS,JPC,a)+fill(KN,RUC,a*(1-s75))+fill(KN,JPC,s75);
  const sk=clamp((t-17.4)/.8,0,1);// Sajalin: compartida -> rusa en 1875
  if(t>=16.9)M+=fill(SAK,RUC,sk);
  if(e05){const h=clamp((t-22.3)/.6,0,1);M+=`<defs><clipPath id="s50"><rect x="0" y="${Y50}" width="20000" height="20000"/></clipPath></defs><g clip-path="url(#s50)">${fill(SAK,JPC,h)}</g>`;}
  if(t>=24.5){const g=clamp((t-24.5)/.6,0,1);M+=`<g opacity="${g}">`+traceV(JP,JPC,1,1,.22)+`</g>`;}}
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity=".55"/><g transform="${camT(c)}">${ZP}</g>`+vignette();
 // nieve suave (islas heladas)
 if(t>5.0&&t<10.8){const a=winE(t,5.0,10.8,.5,.5);SNOW.forEach(([x,y,r,v,ph])=>{const yy=(y+t*v*3)%1920,xx=x+Math.sin(t*.8+ph)*20;g+=`<circle cx="${xx}" cy="${yy}" r="${r}" fill="#fff" opacity="${.55*a}"/>`;});}
 // ===== 1. NUNCA FIRMARON LA PAZ =====
 if(t<5.4){const e=t,o=1-clamp((t-5.0)/.4,0,1);const j=S([136.8,33.4]),r=[820,640];OV+=`<g opacity="${o}">`+flagCirc(j[0],j[1],66,'jp',e-.8)+flagCirc(r[0],r[1],66,'ru',e-1.3);
  OV+=`<line x1="${j[0]}" y1="${j[1]-80}" x2="${lerp(j[0],r[0]+40,ease(clamp((e-1.8)/.6,0,1)))}" y2="${lerp(j[1]-80,r[1]+80,ease(clamp((e-1.8)/.6,0,1)))}" stroke="#fff" stroke-width="5" stroke-dasharray="14 12" opacity=".8"/>`;
  OV+=`<rect y="230" width="${Wd}" height="270" fill="#000" opacity="${.45*clamp(e/.3,0,1)}"/>`+bigT(540,350,['JAPÓN Y RUSIA'],e-.1,[88],['#fff'])+tagV(540,440,['NUNCA FIRMARON LA PAZ'],e-.5,48,'#ffd60a');
  OV+=stampV(540,1720,'SIN PAZ DESDE 1945',e-2.4,'#ff3b4a',-6,48)+`</g>`;}
 if(t<5.0){const q=S([150.5,46.8]);const e=t-1.6,o=1-clamp((t-4.6)/.4,0,1);if(e>0){const r=lerp(260,120,ease(clamp(e/.8,0,1)));OV+=`<g opacity="${o*clamp(e/.3,0,1)}"><ellipse cx="${q[0]}" cy="${q[1]}" rx="${r}" ry="${r*.55}" transform="rotate(-38 ${q[0]} ${q[1]})" fill="none" stroke="#ffd60a" stroke-width="6"/></g>`+tagV(q[0]+110,q[1]+175,['ISLAS KURILES'],e-.5,40,'#ffd60a');}}
 // ===== 2. ISLAS HELADAS =====
 if(t>5.2&&t<10.6){const e=t-5.2,o=winE(t,5.2,10.6,.3,.4);OV+=`<g opacity="${o}">`;
  const a=S([151.2,47.0]);OV+=tagV(a[0]+40,a[1]+150,['ISLAS KURILES'],e-.6,52,'#e8f4ff');
  const h=S([142.8,43.6]),k=S([158.5,53.3]);OV+=tagV(clamp(h[0],180,900),clamp(h[1]+20,560,1500),['HOKKAIDO'],e-.9,32,'#fff')+tagV(clamp(k[0],200,900),Math.max(k[1],560),['KAMCHATKA'],e-1.1,32,'#fff');
  OV+=`<rect y="230" width="${Wd}" height="200" fill="#000" opacity="${.45*clamp(e/.3,0,1)}"/>`+bigT(540,350,['ISLAS HELADAS'],e-.2,[84],['#e8f4ff'])+stickerV(540,1640,'PACÍFICO NORTE',e-1.4,52,-3)+`</g>`;}
 // ===== 3. DOS IMPERIOS, CASI DOS SIGLOS =====
 if(t>10.4&&t<13.8){const e=t-10.4,o=winE(t,10.4,13.8,.3,.4);OV+=`<g opacity="${o}">`+flagCirc(250,640,74,'jp',e-.2)+flagCirc(830,640,74,'ru',e-.4);
  OV+=bigT(540,350,['DOS IMPERIOS'],e-.1,[90],['#fff'])+bigT(540,1580,['CASI 200 AÑOS'],e-.8,[96],['#ffd60a'])+tagV(540,1680,['PELEANDO POR LAS ISLAS'],e-1.1,44,'#fff')+`</g>`;}
 // ===== 4. 1855: SE LAS REPARTIERON =====
 if(t>13.6&&t<16.9){const e=t-13.6,o=winE(t,13.6,16.9,.3,.35);OV+=`<g opacity="${o}">`;
  const p1=S([148.6,46.9]),p2=S([150.6,44.6]);const u=ease(clamp((e-.3)/.8,0,1));
  OV+=`<line x1="${p1[0]}" y1="${p1[1]}" x2="${lerp(p1[0],p2[0],u)}" y2="${lerp(p1[1],p2[1],u)}" stroke="#ffd60a" stroke-width="7" stroke-dasharray="18 12"/>`+tagV(p2[0]+20,p2[1]+40,['FRONTERA'],e-1.0,34,'#ffd60a','start');
  ISL.forEach(([n,ll],i)=>{const q=S(ll);OV+=tagV(q[0]-(i==1||i==3?60:0),q[1]+(i==3?40:-20),[n],e-1.2-i*.15,26,'#fff',(i==1||i==3)?'end':'middle');});
  OV+=bigT(540,350,['1855'],e-.1,[110],['#ffd60a'])+tagV(540,440,['PRIMER REPARTO'],e-.4,46,'#fff');
  OV+=flagCirc(250,1560,56,'jp',e-1.4)+tagV(250,1660,['LAS 4 DEL SUR'],e-1.5,32,JPC)+flagCirc(830,1560,56,'ru',e-1.7)+tagV(830,1660,['EL RESTO'],e-1.8,32,RUC)+`</g>`;}
 // ===== 5. 1875: SAJALIN POR TODA LA CADENA =====
 if(t>16.7&&t<20.7){const e=t-16.7,o=winE(t,16.7,20.7,.3,.35);OV+=`<g opacity="${o}">`;
  const s=S([142.8,50.5]),kk=S([152.5,47.8]);const u=ease(clamp((e-.5)/.9,0,1));
  OV+=trailV(bez([s[0]+60,s[1]],[(s[0]+kk[0])/2,s[1]-160],[kk[0],kk[1]-40],40),u,'#fff',6)+trailV(bez([kk[0],kk[1]+40],[(s[0]+kk[0])/2,kk[1]+180],[s[0]+60,s[1]+60],40),u,'#fff',6);
  OV+=tagV(s[0]-40,s[1]-60,['SAJALÍN'],e-.4,40,'#fff','end')+tagV(s[0]-40,s[1]-10,['➜ RUSIA'],e-1.4,32,RUC,'end')+tagV(kk[0]+30,kk[1]+110,['KURILES ➜ JAPÓN'],e-1.6,34,JPC,'middle');
  OV+=bigT(540,350,['1875'],e-.1,[110],['#ffd60a'])+tagV(540,440,['UN CAMBIO INSÓLITO'],e-.4,46,'#fff')+`</g>`;}
 // ===== 6. 1905: MEDIO SAJALIN =====
 if(t>20.5&&t<24.6){const e=t-20.5,o=winE(t,20.5,24.6,.3,.35);OV+=`<g opacity="${o}">`;
  const a=S([141.0,50]),b=S([145.6,50]);const u=ease(clamp((e-1.9)/.6,0,1));
  OV+=`<line x1="${a[0]}" y1="${a[1]}" x2="${lerp(a[0],b[0],u)}" y2="${b[1]}" stroke="#ffd60a" stroke-width="7" stroke-dasharray="18 12"/>`+tagV(b[0]+20,b[1]+12,['PARALELO 50'],e-2.2,30,'#ffd60a','start');
  {const u=ease(clamp((e-.4)/1.6,0,1)),jf=lerp(45.0,49.5,u),sx=la=>142.05+.28*(la-46);const sh=Math.sin(t*40)*3*(u>0&&u<1?1:0);
   for(let k=2;k>=0;k--){const la=Math.max(47.6+.95*k,jf+1.2+.95*k);const q=S([sx(la),la]);OV+=`<g opacity="${clamp(1-(la-50.7-.95*k)/1,0.75,1)}">`+flagCirc(q[0]+sh,q[1],25,'ru',e-.1-k*.1)+`</g>`;}
   for(let k=0;k<3;k++){const la=jf-.95*k;const q=S([sx(la),la]);OV+=flagCirc(q[0]-sh,q[1],25,'jp',e-.2-k*.12);}}
  OV+=bigT(540,350,['1905'],e-.1,[110],['#ffd60a'])+tagV(540,440,['JAPÓN VENCE A RUSIA'],e-.4,46,'#fff')+stickerV(540,1620,'MEDIO SAJALÍN PARA JAPÓN',e-2.4,48,-3)+`</g>`;}
 // ===== 7. DUENO DEL NORTE... HASTA 1945 =====
 if(t>24.4){const e=t-24.4,o=clamp(e/.3,0,1);OV+=`<g opacity="${o}">`+flagCirc(540,640,80,'jp',e-.2)+bigT(540,350,['EL DUEÑO DEL NORTE'],e-.1,[76],['#fff']);
  const dk=clamp((e-1.4)/.8,0,1);OV+=`<rect width="${Wd}" height="${Hd}" fill="#000" opacity="${.55*dk}"/>`+bigT(540,1500,['HASTA 1945'],e-1.6,[120],['#ff3b4a'])+`</g>`;}
 {const r=S([134,58.5]),j=S([142.9,43.2]);const a=clamp((t-1.0)/.6,0,1)*(t>24.4?1-clamp((t-25.8)/.6,0,1):1);const aj=a*(1-winE(t,5.2,10.6,.3,.3))*(1-winE(t,13.6,16.9,.3,.3));
  OV=`<g opacity="${a}">`+`<text x="${clamp(r[0],150,930)}" y="${clamp(r[1],560,1700)}" ${FF} font-size="46" fill="${RUC}" text-anchor="middle" stroke="#000" stroke-width="6" paint-order="stroke" letter-spacing="6">RUSIA</text>`+`<text opacity="${aj/Math.max(a,.001)}" x="${clamp(j[0],150,930)}" y="${clamp(j[1],560,1700)}" ${FF} font-size="46" fill="${JPC}" text-anchor="middle" stroke="#000" stroke-width="6" paint-order="stroke" letter-spacing="6">JAPÓN</text></g>`+OV;}
 {const nb=clamp(1-clamp((t-4.2)/.5,0,1)+clamp((t-24.6)/.6,0,1),0,1);if(nb>0){const L=(ll,n,col,fs)=>{const q=S(ll);return q[0]>60&&q[0]<1020&&q[1]>520&&q[1]<1800?`<text x="${q[0]}" y="${q[1]}" ${FF} font-size="${fs}" fill="${col}" text-anchor="middle" stroke="#000" stroke-width="6" paint-order="stroke" letter-spacing="4">${n}</text>`:'';};
  OV+=`<g opacity="${nb*clamp((t-1)/.6,0,1)}">`+L([125.5,45.5],'CHINA','#ffd60a',40)+L([127.2,39.6],'COREA','#e8eef8',26)+L([149,35],'OCÉANO PACÍFICO','#9ec8ff',30)+`</g>`;}}
 return g+OV;});
whenReady(['assets/kuril_day.jpg']);
