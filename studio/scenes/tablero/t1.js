// TABLERO PARTE 1 - bombardeo de Cuba (28-dic), 5 piezas, China, 35 M, economia, 12.600 km, quitarle las piezas
// v2: todo mas calmado, aviones que bajan desde Florida, paises con el color de su bandera, fichas FUERA del pais
const D=34;
const E=(t,a,b)=>clamp((t-a)/(b-a),0,1);
const HAV=[-82.36,23.13],DC=[-77.04,38.9],BJ=[116.4,39.9],TW=[121,23.7],SD=[-117.2,32.7];
const PZ=[ // [pais, nombre, bandera, ancla, etiqueta toma 1 (dx,dy), etiqueta final (dx,dy), color del borde]
 ['Venezuela','VENEZUELA','ve',[-66.2,7.2],[250,80],[150,95],'#ffcc00'],
 ['Panama','PANAMÁ','pa',[-80.0,8.6],[30,215],[10,150],'#ff4d5e'],
 ['Iran','IRÁN','ir',[54,32.4],[-10,200],[0,120],'#39d353'],
 ['Greenland','GROENLANDIA','gl',[-41,72],[330,60],[170,40],'#ff4d5e'],
 ['Cuba','CUBA','cu',[-78.6,21.8],[250,-95],[150,-70],'#4d8dff']];
const TP=[9.2,10.0,10.8,11.6,12.4];      // aparecen las piezas
const TC=[29.6,30.3,31.0,31.7,32.4];     // se cortan los lazos con China
const K=[[0,-81.4,26.3,1.0,0],[3.4,-81.9,25.1,1.3,0],[6.4,-82.3,23.7,1.9,0],[7.2,-82.3,23.6,1.95,0],[8.9,-13,50,.14,0],[13.4,-13,50,.15,0],[15.2,104,33,.42,0],[20.2,106,32,.47,0],[22.0,-166,40,.122,TWW],[27.6,-166,40,.13,TWW],[29.2,19,36,.099,0],[34,19,36,.103,0]];
function camX(t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];const u=ease(clamp((t-a[0])/((b[0]-a[0])||1),0,1));
 const pa=P([a[1],a[2]]),pb=P([b[1],b[2]]);return {f:[lerp(pa[0]+a[4],pb[0]+b[4],u),lerp(pa[1],pb[1],u)],z:Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),u))};}
const CU=CP('Cuba'),CN=CP('China');
// ruta de los cazas (lon/lat): bajan por Florida, sueltan misiles frente a La Habana y viran al este
const JR=[[-81.3,29.4],[-81.5,27.6],[-81.9,25.9],[-82.25,24.55],[-82.2,23.95],[-81.4,23.75],[-80.4,24.3],[-79.6,25.4]];
const T0J=.4,T1J=7.0,REL=.52;            // tiempo de vuelo y punto de suelta (fraccion de la ruta)
// ficha de pieza fuera del pais: punto en el pais, linea guia, bandera en circulo, numero y nombre
function pieceTag(p,q,fl,num,name,e,fs=34,r=34){if(e<=0)return '';const k=ease(E(e,0,.6));const x=lerp(p[0],q[0],k),y=lerp(p[1],q[1],k);
 const w=name?name.length*fs*.72+30:0;const bx=clamp(q[0],r+w/2+40,Wd-w/2-20);
 let g=`<g opacity="${E(e,0,.25)}"><circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#fff" stroke="#000" stroke-width="2"/><line x1="${p[0]}" y1="${p[1]}" x2="${x}" y2="${y}" stroke="#fff" stroke-width="3" opacity=".85"/></g>`;
 if(k>=.99){g+=`<g transform="translate(${bx},${q[1]})">`;if(name)g+=`<rect x="${-w/2+r*.4}" y="${-fs*.75}" width="${w+r*.6}" height="${fs*1.5}" rx="${fs*.4}" fill="#000" fill-opacity=".72" stroke="#ffd60a" stroke-width="2.5"/><text x="${r*.7}" y="${fs*.36}" text-anchor="middle" ${FF} font-size="${fs}" fill="#fff">${name}</text>`;g+=`</g>`;
  g+=flagCirc(name?bx-w/2-r*.2:bx,q[1],r,fl,e-.55);
  if(num)g+=`<g transform="translate(${(name?bx-w/2-r*.2:bx)+r*.75},${q[1]-r*.8})" opacity="${E(e,.7,.9)}"><circle r="15" fill="#ffd60a" stroke="#000" stroke-width="2.5"/><text y="7" text-anchor="middle" ${FF} font-size="20" fill="#000">${num}</text></g>`;}
 return g;}
setScene(t=>{const c=camX(t);const S=(ll,dx=0)=>{const p=P(ll);return [Wd/2+(p[0]+dx-c.f[0])*c.z,Hd/2+(p[1]-c.f[1])*c.z];};
 let M='',OV='';
 // ---------- MAPA ----------
 M+=natMap('world',1,0);
 if(t>19.6&&t<29.4)M+=natMap('world',1,TWW);
 if(t<8.6)M+=natMap('carib',1-E(t,7.4,8.4));
 if(t>14.4&&t<21.4)M+=natMap('asia',E(t,14.4,15.2)*(1-E(t,20.4,21.2)));
 M+=bordAll(1);if(t>19.6&&t<29.4)M+=`<g transform="translate(${TWW},0)">${bordAll(1)}</g>`;
 // ===== 0. 28 DE DICIEMBRE: EE. UU. BOMBARDEA CUBA (0-7.6) =====
 if(t<8.2){const o=1-E(t,7.4,8.2);
  M+=flagFillS('Cuba','cu',.6*o*E(t,.6,1.6))+traceV(CU,'#4d8dff',ease(E(t,.4,1.8)),o,.0);
  const h=S(HAV);const R=routeS(S,JR,16);
  // destructor de EE. UU. que avanza despacio por el estrecho
  {const p=S([-81.0-t*.06,24.25]);OV+=`<g opacity="${o}">`+destroyerTop(p[0],p[1],120,185,{flag:'us',wake:.7})+`</g>`;}
  // tres cazas en formacion
  const uj=E(t,T0J,T1J);
  if(uj>0&&uj<1){for(let i=0;i<3;i++){const ui=clamp(uj-[0,.035,.035][i],0,1);const [p,an]=headOf(R,ui);const a=an*Math.PI/180,side=[0,-1,1][i]*46;
    const x=p[0]-Math.sin(a)*side,y=p[1]+Math.cos(a)*side;
    // estela blanca
    const n=Math.round(ui*(R.length-1)),m0=Math.max(0,n-22);const tr=R.slice(m0,n+1).map(q=>[q[0]-Math.sin(a)*side,q[1]+Math.cos(a)*side]);
    if(tr.length>1)OV+=`<path d="M${tr.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L')}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="${.35*o}" filter="url(#bl2)"/>`;
    OV+=`<g opacity="${o}">`+jetTop(x,y,108,-an,t,{shx:12,shy:18})+`</g>`;}}
  // misiles: se sueltan en REL y tardan 1.4 s
  const tRel=T0J+REL*(T1J-T0J);
  const TG=[[-38,10],[10,-8],[52,18]];
  for(let i=0;i<3;i++){const t0=tRel+i*.22;const B=[h[0]+TG[i][0]*c.z/1.9,h[1]+TG[i][1]*c.z/1.9];
   if(t>t0&&t<t0+1.4){const [p0]=headOf(R,clamp((t0-T0J)/(T1J-T0J),0,1));const u=ease(E(t,t0,t0+1.4));const x=lerp(p0[0],B[0],u),y=lerp(p0[1],B[1],u),an=Math.atan2(B[1]-p0[1],B[0]-p0[0])*180/Math.PI;
    OV+=`<line x1="${p0[0]}" y1="${p0[1]}" x2="${x}" y2="${y}" stroke="#e8e8e8" stroke-width="4" opacity=".35" filter="url(#bl2)"/>`+missileTop(x,y,34,an,t);}
   const k=E(t,t0+1.4,t0+4.4);if(k>0&&k<1)OV+=fireballV(B[0],B[1],k,100,3+i);}
  const cu=S([-79.0,21.7]),fl=S([-81.6,28.2]);
  OV+=`<g opacity="${o}">`+topBand(1,470)+pinV(h[0],h[1],'LA HABANA',t-1.4,-300,-70,34)+nameV(cu[0]+40,cu[1]+90,'CUBA',t-1.0,64)+nameV(fl[0]+60,fl[1],'FLORIDA',t-.6,46)+nameV(fl[0]+20,fl[1]-70,'EE. UU.',t-.8,40,'#c8d6ea')
   +flagCirc(880,1420,62,'cu',t-1.3)+flagCirc(170,640,58,'us',t-.5)
   +bigT(540,250,['28 DE DICIEMBRE'],t-.15,[92],['#fff'])+tagV(540,360,['EE. UU. BOMBARDEA CUBA'],t-.9,60,'#ff5a5a')
   +stickerV(540,1660,'ASTILLERO MILITAR DESTRUIDO',t-6.1,46,0)+`</g>`;}
 // ===== 1. NO ES UN ATAQUE SUELTO: 5 PIEZAS (7.6-14.4) =====
 if(t>7.6&&t<14.6){const o=E(t,7.8,8.4)*(1-E(t,14.0,14.6));
  PZ.forEach(([n,lab,fl,,,,col],i)=>{const e=t-TP[i];if(e<=0)return;M+=flagFillS(n,fl,.75*o*E(e,0,.8))+traceV(CP(n),col,ease(E(e,0,1.0)),o,0);});
  // lineas del tablero entre piezas
  let g='';for(let i=1;i<5;i++){const e=t-TP[i];if(e<=0)continue;const A=S(PZ[i-1][3]),B=S(PZ[i][3]);const u=ease(E(e,0,.7));g+=`<line x1="${A[0]}" y1="${A[1]}" x2="${lerp(A[0],B[0],u)}" y2="${lerp(A[1],B[1],u)}" stroke="#ffd60a" stroke-width="3" stroke-dasharray="12 10" opacity=".7"/>`;}
  OV+=`<g opacity="${o}">`+g;
  PZ.forEach(([n,lab,fl,ll,q],i)=>{const e=t-TP[i];const p=S(ll);if(e>0&&n=='Panama')OV+=pulseV(p[0],p[1],t,'#ff4d5e',55,.9);OV+=pieceTag(p,[p[0]+q[0],p[1]+q[1]],fl,i+1,lab,e,32,32);});
  OV+=topBand(1,520)+tagV(540,230,['NO ES UN','ATAQUE SUELTO'],t-8.2,74,'#fff');
  if(t>8.9)OV+=`<g opacity="${E(t,8.9,9.3)}">`+bigT(540,420,['5 PIEZAS · 1 TABLERO'],t-9.0,[66],['#ffd60a'])+`</g>`;
  OV+=`</g>`;}
 // ===== 2. EL RIVAL DE FONDO: CHINA (14.4-17) / 3. 35 MILLONES (17-20.4) =====
 if(t>14.4&&t<21.2){const o=E(t,14.6,15.0)*(1-E(t,20.6,21.2));
  M+=flagFill('China','cn',.7*o*E(t,15.4,16.4))+traceV(CN,'#ff3b4a',ease(E(t,15.0,16.4)),o,0);
  const cc=S([103,35]);OV+=`<g opacity="${o}">`+pulseV(S(BJ)[0],S(BJ)[1],t,'#ffd60a',80,.9)+pinV(S(BJ)[0],S(BJ)[1],'PEKÍN',t-16.0,18,-18,30);
  [['RUSIA',[100,56]],['INDIA',[79,22]],['JAPÓN',[138.5,37]],['TAIWÁN',[121,23.7]],['MONGOLIA',[103,46.5]]].forEach(([l,ll],i)=>{const p=S(ll);OV+=nameV(p[0],p[1],l,t-15.8-i*.1,30,'#e8eef6');});
  OV+=bigT(cc[0],cc[1]+30,['CHINA'],t-15.6,[96],['#fff'])+flagCirc(cc[0],cc[1]+150,58,'cn',t-15.9);
  OV+=topBand(1,470);
  if(t<17.4)OV+=`<g opacity="${1-E(t,17.0,17.4)}">`+tagV(540,250,['EL VERDADERO'],t-14.9,70,'#fff')+tagV(540,345,['RIVAL'],t-15.2,80,'#ff5a5a')+`</g>`;
  else{const e=t-17.4;const n=34.9*ease(E(e,0,1.6));OV+=bigT(540,250,[n.toFixed(1).replace('.',',')+' MILLONES'],e,[90],['#ffd60a'])+tagV(540,350,['MÁS HOMBRES QUE MUJERES'],e-.5,50,'#fff');
   const ee=e-1.0;if(ee>0){const u=ease(E(ee,0,1.2));const W0=620;OV+=`<g opacity="${E(ee,0,.3)}"><rect x="90" y="1380" width="900" height="300" rx="26" fill="#000" opacity=".55"/>`
    +`<text x="130" y="1460" ${FF} font-size="40" fill="#8fc0ff">HOMBRES</text><rect x="130" y="1478" width="${W0*u}" height="46" rx="10" fill="#4d8dff"/><text x="${150+W0*u}" y="1515" ${FF} font-size="38" fill="#fff">723 M</text>`
    +`<text x="130" y="1590" ${FF} font-size="40" fill="#ffa6c9">MUJERES</text><rect x="130" y="1608" width="${W0*.952*u}" height="46" rx="10" fill="#ff6fa8"/><text x="${150+W0*.952*u}" y="1645" ${FF} font-size="38" fill="#fff">688 M</text></g>`;}}
  OV+=`</g>`;}
 // ===== 4. ECONOMIA QUE COMPITE (20.4-23.2) =====
 if(t>20.4&&t<23.6){const e=t-20.4,o=E(t,20.4,20.8)*(1-E(t,23.1,23.6));const u=ease(E(e,.5,1.8));const H0=470;
  OV+=`<g opacity="${o}"><rect x="140" y="560" width="800" height="900" rx="30" fill="#000" opacity=".6"/>`
   +tagV(540,660,['ECONOMÍA N.º 1 Y N.º 2'],e,52,'#fff')+tagV(540,725,['BILLONES DE DÓLARES · 2026'],e-.1,32,'#c8d6ea');
  [[340,32.6,'us','EE. UU.','#4d8dff'],[740,21.5,'cn','CHINA','#ff3b4a']].forEach(([x,v,f,l,col],i)=>{const h=H0*v/32.6*u;
   OV+=`<rect x="${x-90}" y="${1380-h}" width="180" height="${h}" rx="12" fill="${col}"/><rect x="${x-90}" y="${1380-h}" width="180" height="${Math.min(h,40)}" rx="12" fill="#fff" opacity=".18"/>`
    +`<text x="${x}" y="${1360-h}" text-anchor="middle" ${FF} font-size="54" fill="#fff" stroke="#000" stroke-width="8" paint-order="stroke" opacity="${u}">${(v*u).toFixed(1).replace('.',',')}</text>`
    +flagCirc(x,1380-h-120,46,f,e-.3-i*.1)+tagV(x,1430,[l],e-.2,40,'#fff');});
  OV+=`</g>`;}
 // ===== 5. A 12.600 KM DE WASHINGTON: UNA PESADILLA (23.2-28.4) =====
 if(t>22.8&&t<29.0){const o=E(t,22.9,23.3)*(1-E(t,28.4,29.0));const e=t-23.2;
  M+=flagFill('China','cn',.6*o)+traceV(CN,'#ff3b4a',1,o*.9,0)+`<g transform="translate(${TWW},0)">${flagFill('United States of America','us',.4*o)}</g>`;
  const a=S(DC,TWW),b=S(TW),sd=S(SD,TWW);const pts=bez(a,[(a[0]+b[0])/2,Math.min(a[1],b[1])-260],b,90);const u=ease(E(e,.6,2.8));
  OV+=`<g opacity="${o}">`+trailV(pts,u,'#ffd60a',6,'16 10');
  if(u>0&&u<1){const [h]=headOf(pts,u);OV+=`<circle cx="${h[0]}" cy="${h[1]}" r="10" fill="#fff"/><circle cx="${h[0]}" cy="${h[1]}" r="24" fill="#ffd60a" opacity=".4" filter="url(#bl6)"/>`;}
  OV+=pulseV(a[0],a[1],t,'#4d8dff',60)+pinV(a[0],a[1],'WASHINGTON',e-.2,-330,40,32)+pulseV(b[0],b[1],t,'#ff3b4a',60)+pinV(b[0],b[1],'TAIWÁN',e-.4,-60,70,32);
  {const k=Math.round(12600*u);const mid=pts[45];OV+=stickerV(mid[0],mid[1]-70,k.toLocaleString('es-ES').replace(/\s/g,'.')+' KM',e-.8,58,0);}
  // flota de EE. UU. que cruza el Pacifico (de San Diego hacia Asia), despacio
  if(e>1.6){const q=E(e,1.6,5.2);for(let i=0;i<3;i++){const x=lerp(sd[0]-30,sd[0]-300,q)-i*75,y=sd[1]+50+[0,-55,50][i];
   OV+=i==0?carrierTop(x,y,130,180,{flag:'us'}):destroyerTop(x,y,85,180,{flag:'us',wake:.6});}}
  OV+=topBand(1,470)+tagV(540,250,['A 12.600 KM'],e-.1,74,'#fff')+tagV(540,345,['DE WASHINGTON'],e-.3,58,'#c8d6ea');
  OV+=stampV(540,1560,'UNA PESADILLA',e-3.4,'#ff3b4a',0,76)+`</g>`;}
 // ===== 6. QUITARLE SUS PIEZAS, SIN DISPARAR (28.4-34) =====
 if(t>28.4){const o=E(t,28.5,29.0),e=t-28.4;
  M+=flagFill('China','cn',.7*o)+traceV(CN,'#ff3b4a',1,o,0);
  PZ.forEach(([n,,fl,,,,col],i)=>{M+=flagFillS(n,fl,.75*o)+traceV(CP(n),t>TC[i]?'#4d8dff':col,1,o,0);});
  const bj=S(BJ);OV+=`<g opacity="${o}">`+pulseV(bj[0],bj[1],t,'#ff3b4a',60);
  PZ.forEach((z,i)=>{const p=S(z[3]);const pts=bez(bj,[(bj[0]+p[0])/2,Math.min(bj[1],p[1])-120-i*25],p,70);const u=ease(E(e,.6+i*.15,1.8+i*.15));const cut=t-TC[i];
   if(cut<0)OV+=trailV(pts,u,'#ff3b4a',4,'',1);
   else if(cut<1.0){OV+=`<g opacity="${1-cut}">`+trailV(pts,1,'#8a8f98',3,'8 10',0)+`</g>`;const m=pts[35];OV+=burstV(m[0],m[1],clamp(cut/.8,0,1),'#9fc4ff',55)+`<g transform="translate(${m[0]},${m[1]})" opacity="${1-cut}"><path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`;}
   // petroleros pequenos por las lineas de Venezuela e Iran hacia China
   if((i==0||i==2)&&cut<0&&u>=1){const q=((t*.12+i*.3)%1);const [h,an]=headOf(pts.slice().reverse(),q);OV+=tankerTop(h[0],h[1],46,an,{wake:.3});}
   const q=z[5];OV+=pieceTag(p,[p[0]+q[0],p[1]+q[1]],z[2],0,'',e-.3,30,28);
   if(cut>0){const bx=clamp(p[0]+q[0],68,Wd-20);OV+=`<circle cx="${bx}" cy="${p[1]+q[1]}" r="${30+6*(1-E(cut,0,.4))}" fill="none" stroke="#4d8dff" stroke-width="6" opacity="${E(cut,0,.3)}"/>`;}});
  OV+=bigT(Math.min(bj[0]-30,960),bj[1]+95,['CHINA'],e-.3,[54],['#fff']);
  OV+=topBand(1,470)+tagV(540,250,['LA JUGADA:'],e-.3,60,'#c8d6ea')+tagV(540,345,['QUITARLE SUS PIEZAS'],e-.6,70,'#fff');
  OV+=stickerV(540,1620,'SIN DISPARAR',t-32.6,68,0)+`</g>`;}
 return ocean()+`<g transform="${camT(c)}">${M}</g>`+vignette()+OV;});
whenReady(['assets/world2_day.jpg','assets/carib_day.jpg','assets/easia_day.jpg']);
