// TABLERO PARTE 1 - bombardeo de Cuba (28-dic), 5 piezas, China, 35 M, economia, 12.600 km, quitarle las piezas
const D=28;
const E=(t,a,b)=>clamp((t-a)/(b-a),0,1);
const HAV=[-82.36,23.14],DC=[-77.04,38.9],BJ=[116.4,39.9],TW=[121,23.7],SD=[-117.2,32.7];
const PZ=[ // [pais, nombre, bandera, ancla, dx etiqueta, dy etiqueta]
 ['Venezuela','VENEZUELA','ve',[-65.5,7.0],120,40],
 ['Panama','PANAMÁ','pa',[-80.2,8.6],-120,70],
 ['Iran','IRÁN','ir',[54,32.4],0,70],
 ['Greenland','GROENLANDIA','gl',[-41,72],0,80],
 ['Cuba','CUBA','cu',[-78.6,21.8],-120,-50]];
const TP=[7.2,7.8,8.4,9.0,9.6];          // aparecen las piezas
const TC=[25.0,25.5,26.0,26.5,27.0];     // se cortan los lazos con China
// camara con desplazamiento dx (copia del mapa a la derecha para cruzar el Pacifico)
const K=[[0,-81.0,24.4,1.5,0],[4.5,-82.1,23.5,2.4,0],[6.0,-13,50,.14,0],[10.2,-13,50,.147,0],[11.6,104,33,.42,0],[15.8,106,32,.47,0],[17.6,-166,40,.122,TWW],[23.0,-166,40,.128,TWW],[24.4,19,36,.099,0],[28,19,36,.102,0]];
function camX(t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];const u=ease(clamp((t-a[0])/((b[0]-a[0])||1),0,1));
 const pa=P([a[1],a[2]]),pb=P([b[1],b[2]]);return {f:[lerp(pa[0]+a[4],pb[0]+b[4],u),lerp(pa[1],pb[1],u)],z:Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),u))};}
const CU=CP('Cuba'),CN=CP('China');
const jetPath=(S,i)=>{const A=S([-80.4+i*.9,27.2+i*.35]),B=S([-82.36+(i-1)*.07,23.2]);return bez(A,[(A[0]+B[0])/2+60-i*40,(A[1]+B[1])/2],B,60);};
setScene(t=>{const c=camX(t);const S=(ll,dx=0)=>{const p=P(ll);return [Wd/2+(p[0]+dx-c.f[0])*c.z,Hd/2+(p[1]-c.f[1])*c.z];};
 let M='',OV='';
 // ---------- MAPA ----------
 M+=natMap('world',1,0);
 if(t>15.4&&t<24.6)M+=natMap('world',1,TWW);
 if(t<5.8)M+=natMap('carib',1-E(t,4.7,5.6));
 if(t>10.6&&t<17.2)M+=natMap('asia',E(t,10.6,11.4)*(1-E(t,16.2,17.0)));
 M+=bordAll(t<5.8?.8:1);if(t>15.4&&t<24.6)M+=`<g transform="translate(${TWW},0)">${bordAll(1)}</g>`;
 // ===== 0. 28 DE DICIEMBRE: EE. UU. BOMBARDEA CUBA (0-4.8) =====
 if(t<5.2){const o=1-E(t,4.7,5.2);
  M+=traceV(CU,'#ff3b4a',ease(E(t,.3,1.4)),o,.12);
  const h=S(HAV);
  // destructor de EE. UU. en el estrecho de Florida
  {const p=S([-81.6+t*.05,24.15]);OV+=`<g opacity="${o}">`+destroyerTop(p[0],p[1],150,190,{flag:'us',wake:.6})+`</g>`;}
  // tres cazas que bajan desde Florida
  for(let i=0;i<3;i++){const pts=jetPath(S,i);const u=E(t,.5+i*.15,2.6+i*.15);if(u>0&&u<1){const [p,an]=headOf(pts,ease(u));OV+=`<g opacity="${o}">`+trailV(pts.slice(0,Math.max(2,Math.round(ease(u)*60))),1,'#fff',3,'',0).replace(/opacity="[^"]*"/,'opacity=".35"')+jetTop(p[0],p[1],140,an,t)+`</g>`;}}
  // misiles hacia el puerto
  for(let i=0;i<3;i++){const t0=1.7+i*.3;const A=S([-82.0+(i-1)*.25,24.0]),B=[h[0]+[-40,15,60][i],h[1]+[18,-6,22][i]];const u=E(t,t0,t0+.7);
   if(u>0&&u<1){const x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u),an=Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI;OV+=missileTop(x,y,46,an,t);}
   const k=E(t,t0+.7,t0+2.6);if(k>0&&k<1)OV+=fireballV(B[0],B[1],k,95,3+i);}
  OV+=`<g opacity="${o}">`+topBand(1,470)+pinV(h[0],h[1],'LA HABANA',t-1.0,-300,-70,34)+nameV(S([-79.2,21.7])[0]+60,S([-79.2,21.7])[1]+40,'CUBA',t-.9,64)+nameV(S([-81.2,27.6])[0]+40,S([-81.2,27.6])[1],'FLORIDA',t-.6,44)
   +flagCirc(880,1330,62,'cu',t-1.2)+flagCirc(180,640,58,'us',t-.4)
   +bigT(540,250,['28 DE DICIEMBRE'],t-.15,[92],['#fff'])+tagV(540,360,['EE. UU. BOMBARDEA CUBA'],t-.6,60,'#ff5a5a')
   +stickerV(540,1640,'ASTILLERO MILITAR DESTRUIDO',t-3.0,46,0)+`</g>`;}
 // ===== 1. NO ES UN ATAQUE SUELTO: 5 PIEZAS (4.8-10.4) =====
 const pz=(i,S)=>S(PZ[i][3]);
 if(t>4.8&&t<10.8){const o=E(t,4.9,5.4)*(1-E(t,10.3,10.8));
  PZ.forEach(([n,lab,fl],i)=>{const e=t-TP[i];if(e<=0)return;M+=flagFill(n,fl,.42*o*E(e,0,.5))+traceV(CP(n),'#ffd60a',ease(E(e,0,.7)),o,.06);});
  // lineas del tablero entre piezas
  let g='';for(let i=1;i<5;i++){const e=t-TP[i];if(e<=0)continue;const A=pz(i-1,S),B=pz(i,S);const u=ease(E(e,0,.45));g+=`<line x1="${A[0]}" y1="${A[1]}" x2="${lerp(A[0],B[0],u)}" y2="${lerp(A[1],B[1],u)}" stroke="#ffd60a" stroke-width="4" stroke-dasharray="14 10" opacity=".85"/>`;}
  OV+=`<g opacity="${o}">`+g;
  PZ.forEach(([n,lab],i)=>{const e=t-TP[i];const p=pz(i,S);if(e>0)OV+=pulseV(p[0],p[1],t,'#ffd60a',70,.8);OV+=pawnV(p[0],p[1],1.05,e,i+1)+nameV(p[0]+PZ[i][4],p[1]+PZ[i][5],lab,e-.15,38);});
  OV+=topBand(1,520)+tagV(540,230,['NO ES UN','ATAQUE SUELTO'],t-5.0,74,'#fff');
  if(t>6.9)OV+=`<g opacity="${E(t,6.9,7.2)}">`+bigT(540,420,['5 PIEZAS · 1 TABLERO'],t-7.0,[66],['#ffd60a'])+`</g>`;
  OV+=`</g>`;}
 // ===== 2. EL RIVAL DE FONDO: CHINA (10.4-13) / 3. 35 MILLONES (13-16.2) =====
 if(t>10.4&&t<17.0){const o=E(t,10.6,11.0)*(1-E(t,16.4,17.0));
  M+=flagFill('China','cn',.38*o*E(t,11.3,11.9))+traceV(CN,'#ff3b4a',ease(E(t,11.0,12.0)),o,.05);
  const cc=S([103,35]);OV+=`<g opacity="${o}">`+pulseV(S(BJ)[0],S(BJ)[1],t,'#ff3b4a',80,.9)+pinV(S(BJ)[0],S(BJ)[1],'PEKÍN',t-11.8,18,-18,30);
  [['RUSIA',[100,56]],['INDIA',[79,22]],['JAPÓN',[138.5,37]],['TAIWÁN',[121,23.7]],['MONGOLIA',[103,46.5]]].forEach(([l,ll],i)=>{const p=S(ll);OV+=nameV(p[0],p[1],l,t-11.6-i*.08,30,'#e8eef6');});
  OV+=bigT(cc[0],cc[1]+30,['CHINA'],t-11.4,[96],['#fff'])+flagCirc(cc[0],cc[1]+150,58,'cn',t-11.7);
  OV+=topBand(1,470);
  if(t<13.2)OV+=`<g opacity="${1-E(t,12.9,13.2)}">`+tagV(540,250,['EL RIVAL'],t-10.7,70,'#fff')+tagV(540,345,['DE FONDO'],t-10.9,70,'#ff5a5a')+`</g>`;
  else{const e=t-13.2;const n=34.9*ease(E(e,0,1.1));OV+=bigT(540,250,[n.toFixed(1).replace('.',',')+' MILLONES'],e,[90],['#ffd60a'])+tagV(540,350,['MÁS HOMBRES QUE MUJERES'],e-.4,50,'#fff');
   // barras hombres / mujeres (censo 2020)
   const ee=e-.8;if(ee>0){const u=ease(E(ee,0,.8));const W0=620;OV+=`<g opacity="${E(ee,0,.25)}"><rect x="90" y="1380" width="900" height="300" rx="26" fill="#000" opacity=".55"/>`
    +`<text x="130" y="1460" ${FF} font-size="40" fill="#8fc0ff">HOMBRES</text><rect x="130" y="1478" width="${W0*u}" height="46" rx="10" fill="#4d8dff"/><text x="${150+W0*u}" y="1515" ${FF} font-size="38" fill="#fff">723 M</text>`
    +`<text x="130" y="1590" ${FF} font-size="40" fill="#ffa6c9">MUJERES</text><rect x="130" y="1608" width="${W0*.952*u}" height="46" rx="10" fill="#ff6fa8"/><text x="${150+W0*.952*u}" y="1645" ${FF} font-size="38" fill="#fff">688 M</text></g>`;}}
  OV+=`</g>`;}
 // ===== 4. ECONOMIA QUE COMPITE (16.2-18.9) =====
 if(t>16.2&&t<19.2){const e=t-16.2,o=E(t,16.2,16.5)*(1-E(t,18.8,19.2));const u=ease(E(e,.4,1.3));const H0=470;
  OV+=`<g opacity="${o}"><rect x="140" y="560" width="800" height="900" rx="30" fill="#000" opacity=".6"/>`
   +tagV(540,660,['ECONOMÍA'],e,62,'#fff')+tagV(540,725,['BILLONES DE DÓLARES · 2025'],e-.1,32,'#c8d6ea');
  [[340,30.5,'us','EE. UU.','#4d8dff'],[740,19.2,'cn','CHINA','#ff3b4a']].forEach(([x,v,f,l,col],i)=>{const h=H0*v/30.5*u;
   OV+=`<rect x="${x-90}" y="${1380-h}" width="180" height="${h}" rx="12" fill="${col}"/><rect x="${x-90}" y="${1380-h}" width="180" height="${Math.min(h,40)}" rx="12" fill="#fff" opacity=".18"/>`
    +`<text x="${x}" y="${1360-h}" text-anchor="middle" ${FF} font-size="54" fill="#fff" stroke="#000" stroke-width="8" paint-order="stroke" opacity="${u}">${(v*u).toFixed(1).replace('.',',')}</text>`
    +flagCirc(x,1380-h-120,46,f,e-.3-i*.1)+tagV(x,1430,[l],e-.2,40,'#fff');});
  OV+=`</g>`;}
 // ===== 5. A 12.600 KM DE WASHINGTON: UNA PESADILLA (18.8-23.4) =====
 if(t>18.6&&t<24.0){const o=E(t,18.7,19.1)*(1-E(t,23.4,24.0));const e=t-18.8;
  M+=traceV(CN,'#ff3b4a',1,o*.9,.12);
  const a=S(DC,TWW),b=S(TW),sd=S(SD,TWW);const pts=bez(a,[(a[0]+b[0])/2,Math.min(a[1],b[1])-260],b,90);const u=ease(E(e,.6,2.0));
  OV+=`<g opacity="${o}">`+trailV(pts,u,'#ffd60a',6,'16 10');
  if(u>0&&u<1){const [h]=headOf(pts,u);OV+=`<circle cx="${h[0]}" cy="${h[1]}" r="10" fill="#fff"/><circle cx="${h[0]}" cy="${h[1]}" r="24" fill="#ffd60a" opacity=".4" filter="url(#bl6)"/>`;}
  OV+=pulseV(a[0],a[1],t,'#4d8dff',60)+pinV(a[0],a[1],'WASHINGTON',e-.2,-330,40,32)+pulseV(b[0],b[1],t,'#ff3b4a',60)+pinV(b[0],b[1],'TAIWÁN',e-.4,-60,70,32);
  OV+=flagCirc(a[0]-20,a[1]-130,50,'us',e-.3)+flagCirc(S([104,35])[0],S([104,35])[1],50,'cn',e-.5);
  {const k=Math.round(12600*ease(E(e,.6,2.0)));const mid=pts[45];OV+=stickerV(mid[0],mid[1]-70,k.toLocaleString('es-ES').replace(/\s/g,'.')+' KM',e-.8,58,0);}
  // flota de EE. UU. que cruza el Pacifico (de San Diego hacia Asia)
  if(e>1.6){const q=E(e,1.6,4.6);for(let i=0;i<3;i++){const x=lerp(sd[0]-30,sd[0]-330,q)-i*70,y=sd[1]+40+[0,-50,45][i];
   OV+=i==0?carrierTop(x,y,120,180,{flag:'us'}):destroyerTop(x,y,80,180,{flag:'us',wake:.5});}}
  OV+=topBand(1,470)+tagV(540,250,['A 12.600 KM'],e-.1,74,'#fff')+tagV(540,345,['DE WASHINGTON'],e-.3,58,'#c8d6ea');
  OV+=stampV(540,1560,'UNA PESADILLA',e-2.9,'#ff3b4a',0,76)+`</g>`;}
 // ===== 6. QUITARLE SUS PIEZAS, SIN DISPARAR (23.4-28) =====
 if(t>23.4){const o=E(t,23.5,24.0),e=t-23.4;
  M+=flagFill('China','cn',.38*o)+traceV(CN,'#ff3b4a',1,o,.06);
  PZ.forEach(([n,,fl],i)=>{const cut=E(t,TC[i],TC[i]+.4);M+=traceV(CP(n),cut>0?'#4d8dff':'#ffd60a',1,o,.08);});
  const bj=S(BJ);OV+=`<g opacity="${o}">`+pulseV(bj[0],bj[1],t,'#ff3b4a',60);
  PZ.forEach((z,i)=>{const p=pz(i,S);const pts=bez(bj,[(bj[0]+p[0])/2,Math.min(bj[1],p[1])-120-i*25],p,70);const u=ease(E(e,.6+i*.12,1.6+i*.12));const cut=t-TC[i];
   if(cut<0)OV+=trailV(pts,u,'#ff3b4a',4,'',1);
   else if(cut<.8){OV+=`<g opacity="${1-cut/.8}">`+trailV(pts,1,'#8a8f98',3,'8 10',0)+`</g>`;const m=pts[35];OV+=burstV(m[0],m[1],clamp(cut/.6,0,1),'#9fc4ff',55)+`<g transform="translate(${m[0]},${m[1]})" opacity="${1-cut/.8}"><path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`;}
   // petroleros pequenos por las lineas de Venezuela e Iran hacia China
   if((i==0||i==2)&&cut<0&&u>=1){const q=((t*.18+i*.3)%1);const [h,an]=headOf(pts.slice().reverse(),q);OV+=tankerTop(h[0],h[1],46,an,{wake:.3});}
   OV+=pawnV(p[0],p[1],.8,e-.2,0,'#ffd60a',cut>0?1:0);if(i!=1&&i!=4)OV+=nameV(p[0]+[60,0,0,0][i],p[1]+[60,0,50,60][i],z[1],e-.4,28);});
  OV+=bigT(Math.min(bj[0]-30,960),bj[1]+95,['CHINA'],e-.3,[54],['#fff']);
  OV+=topBand(1,470)+tagV(540,250,['LA JUGADA:'],e-.3,60,'#c8d6ea')+tagV(540,345,['QUITARLE SUS PIEZAS'],e-.6,70,'#fff');
  OV+=stickerV(540,1620,'SIN DISPARAR',t-27.0,68,0)+`</g>`;}
 return ocean()+`<g transform="${camT(c)}">${M}</g>`+vignette()+OV;});
whenReady(['assets/world2_day.jpg','assets/carib_day.jpg','assets/easia_day.jpg']);
