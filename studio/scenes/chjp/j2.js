// CHINA Y JAPON parte 2: 1931 Manchuria -> 1937 invasion total -> Nankin (la capital) -> 300.000 segun China -> 8 anos, al menos 14 millones -> 1945 rendicion -> China no olvida, 13 de diciembre
const D=28;
const K=[[0,118,38,.5],[5.5,120,40,.6],[7.0,116,34,.5],[11.0,116,34,.52],[12.4,118.8,32.1,1.6],[17.4,118.8,32.1,1.75],[18.8,116,34,.55],[28,117,33.5,.6]];
const MAN=[[115.5,43.5],[118.5,53.8],[127,53.6],[135.2,48.5],[131,42.6],[124.4,39.9],[121.6,38.7],[120.8,40.4],[118.6,39.4],[117.2,40.6],[115.2,41.8]];
const OCC=[[115.2,41.8],[117.2,40.6],[118.6,39.4],[122,37.6],[122.8,36.8],[120,34.5],[121.9,31.0],[122,29.6],[121.8,28],[120.4,26.5],[119.6,25.2],[117.5,23.4],[114.6,22.2],[113.2,21.6],[110,20.6],[110,22.5],[112.8,23.8],[113.8,25.8],[114.6,28.2],[113.2,29.6],[112.2,30.6],[111.0,31.2],[110.6,33.6],[110.2,35.5],[111.2,37.8],[111.2,40.0],[112.4,41.8]];
const ARR=[[[123.8,41.8],[120.5,40.6],[116.4,39.9]],[[116.4,39.9],[116.8,36.6],[117.6,34.2],[118.8,32.1]],[[125.0,30.8],[122.4,31.1],[121.5,31.2],[120.3,31.6],[118.8,32.1]],[[118.8,32.1],[116.6,31.0],[114.3,30.6]],[[116.0,21.5],[114.8,22.4],[113.3,23.1]]];
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=baseAsia(z,.32);
 // Manchuria (1931) y zona ocupada (1937-1945) en rojo; se retira en 1945
 const ret=1-clamp((t-23.2)/1.0,0,1);
 M+=zoneFill('China',MAN,'#c8102e',clamp((t-2.4)/.8,0,1)*.55*ret,'zm');
 const occ=clamp((t-7.0)/3.0,0,1);if(occ>0&&ret>0){const cc=P([118.8,33]);M+=`<defs><clipPath id="zgrow"><circle cx="${cc[0]}" cy="${cc[1]}" r="${occ*1500}"/></clipPath></defs><g clip-path="url(#zgrow)">${zoneFill('China',OCC,'#c8102e',.5*ret*(z>1?.6:1),'zo')}</g>`;}
 // Nankin resaltado
 const nk=winE(t,12.0,17.6,.4,.4);if(nk>0){const q=P([118.8,32.06]);M+=`<circle cx="${q[0]}" cy="${q[1]}" r="${14/z+6*Math.sin(t*6)/z}" fill="#ff1a1a" opacity="${.7*nk}"/><circle cx="${q[0]}" cy="${q[1]}" r="${60/z}" fill="#ff1a1a" opacity="${.25*nk}" filter="url(#bl6)"/>`;}
 g+=`<g transform="${camT(c)}">${M}</g>`;
 if(t>2.4&&t<3.6)g+=`<g transform="${camT(c)}">${zapV('M'+MAN.map(p=>P(p).join(' ')).join('L')+'Z','#ffb3b3',t,winE(t,2.4,3.6,.15,.4),8,.035,.05,3,z)}</g>`;
 g+=names(S,NAMES,clamp((t-.2)/.5,0,1));
 {const q=S([110,34]);if(q[0]>150)g+=flagCirc(q[0],q[1]-92,44,'cn',t-.3);const p=S([138.6,36.6]);if(p[0]<960)g+=flagCirc(p[0]+10,p[1]-86,40,'jp',t-.5);}
 // 1) lo peor vino despues
 g+=`<g opacity="${1-clamp((t-2.2)/.3,0,1)}">${stickerV(540,330,'LO PEOR VINO DESPUÉS',t-.3,54,0,'#c8102e','#fff')}</g>`;
 // 2) 1931 Manchuria
 if(t>2.2&&t<7.2){const o=winE(t,2.2,7.2,.2,.4);const q=S([126,45.5]);g+=`<g opacity="${o}">${sh(q[0],q[1],'MANCHURIA',44,1,'middle',900,'#fff',3)}${stampV(540,1390,'1931',t-2.5,'#ff3b4a',-6,96)}${stickerV(540,330,'JAPÓN OCUPA MANCHURIA',t-2.8,50,0,'#bc002d','#fff')}</g>`;}
 // 3) 1937 invasion total: flechas rojas
 if(t>6.8&&t<12.4){const o=winE(t,6.8,12.4,.3,.4);let A='';ARR.forEach((r,i)=>{const pts=routeS(S,r,14);const u=ease(clamp((t-7.2-i*.45)/1.6,0,1));A+=trailV(pts,u,'#ff2a3a',9,'',1)+head(pts,u,'#ff2a3a',1.1);});
  [['PEKÍN',[116.4,39.9]],['SHANGHÁI',[121.47,31.23]],['CANTÓN',[113.26,23.13]],['WUHAN',[114.3,30.6]]].forEach(([n,ll],i)=>{const q=S(ll);A+=`<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="#fff" stroke="#000" stroke-width="2"/>`+sh(q[0]+12,q[1]-12,n,24,clamp((t-7.6-i*.4)/.4,0,1),'start',800);});
  g+=`<g opacity="${o}">${A}${stampV(540,1390,'1937',t-7.1,'#ff3b4a',-6,96)}${stickerV(540,330,'INVASIÓN TOTAL',t-7.3,60,0,'#bc002d','#fff')}</g>`;}
 // 4) Nankin, la capital
 if(t>12.2&&t<17.8){const o=winE(t,12.2,17.8,.3,.4);const q=S([118.8,32.06]);
  g+=`<rect width="1080" height="1920" fill="#04081a" opacity="${.55*o}"/>`+fireV(q[0],q[1],t,o,1.1)+`<g opacity="${o}">${sh(q[0],q[1]-46,'NANKÍN',58,1,'middle',900,'#fff',3)}${sh(q[0],q[1]+70,'LA CAPITAL',30,clamp((t-12.8)/.4,0,1),'middle',800,'#ffd60a',3)}${stickerV(540,330,'DICIEMBRE DE 1937',t-12.8,54,0)}</g>`;
  g+=`<g opacity="${o}">${bigNum(1290,'300.000','CIVILES ASESINADOS, SEGÚN CHINA',t-15.4,'#fff',150)}</g>`;}
 // 5) ocho anos, al menos 14 millones
 if(t>18.4&&t<23.6){const o=winE(t,18.4,23.6,.3,.4);const u=clamp((t-18.8)/2.4,0,1);
  const bx=140,bw=800,by=1320;g+=`<g opacity="${o}"><rect x="${bx}" y="${by}" width="${bw}" height="22" rx="11" fill="#000" opacity=".55"/><rect x="${bx}" y="${by}" width="${bw*ease(u)}" height="22" rx="11" fill="#ff2a3a"/>${sh(bx,by-20,'1937',40,1,'start',900)}${sh(bx+bw,by-20,'1945',40,clamp((t-21)/.3,0,1),'end',900)}${sh(540,by+70,'8 AÑOS DE GUERRA',36,1,'middle',900,'#ffd60a',3)}</g>`;
  const n=Math.round(14000000*ease(clamp((t-19.6)/1.8,0,1))/100000)*100000;g+=`<g opacity="${o}">${bigNum(330,(n>=14000000?'+':'')+n.toLocaleString('es-ES').replace(/,/g,'.'),'VIDAS CHINAS',t-19.4,'#fff',120)}</g>`;}
 // 6) 1945 Japon se rinde
 if(t>23.5&&t<26.0){const o=winE(t,23.5,26.0,.2,.3);g+=`<g opacity="${o}">${stampV(540,1390,'1945',t-23.6,'#ffffff',-6,96)}${stickerV(540,330,'JAPÓN SE RINDE',t-23.7,60,0)}</g>`;}
 // 7) China no olvido: 13 de diciembre
 if(t>25.6){const e=t-25.9;const q=S([118.8,32.06]);g+=`<g opacity="${clamp((t-25.6)/.3,0,1)}">${sh(q[0],q[1]-46,'NANKÍN',50,1,'middle',900,'#fff',3)}</g>`;
  if(e>0){const a=clamp(e/.3,0,1),k=back(clamp(e/.45,0,1));g+=`<g opacity="${a}" transform="translate(540,1250) scale(${k})"><rect x="-150" y="-150" width="300" height="300" rx="22" fill="#fff" stroke="#000" stroke-width="5"/><rect x="-150" y="-150" width="300" height="86" rx="22" fill="#c8102e"/><rect x="-150" y="-90" width="300" height="26" fill="#c8102e"/><text y="-88" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="46" fill="#fff">DIC</text><text y="100" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="150" fill="#111">13</text></g>`;}
  g+=stickerV(540,330,'CHINA NO OLVIDA',t-25.8,62,0,'#c8102e','#fff');}
 g+=vignette();g+=flashV(t,2.5,.5,.3)+flashV(t,7.1,.5,.3)+flashV(t,23.6,.6,.3);
 return shakeW(g,t,[[2.5,14],[7.1,14],[23.6,12]]);});
whenReady(['assets/easia_day.jpg']);
