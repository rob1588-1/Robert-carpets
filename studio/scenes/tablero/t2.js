// TABLERO PARTE 2 - Venezuela (Maduro capturado, China pierde el petroleo barato) y Panama (puertos de Hong Kong anulados)
const D=34;
const E=(t,a,b)=>clamp((t-a)/(b-a),0,1);
regMap('pan','assets/pan_hls.jpg',[-80.10,9.45],[-79.45,8.80]);regMap('caribN','assets/carib_night.jpg',[-100,45],[-55,0]);
const CCS=[-66.9,10.6],JOSE=[-64.75,10.1],BAL=[-79.567,8.955],CRI=[-79.915,9.35];
const VE=CP('Venezuela'),PA=CP('Panama');
const OIL=[[-64.75,10.4],[-55,13],[-35,8],[-15,-8],[2,-28],[18,-37.5],[40,-33],[62,-15],[80,0],[96,5.6],[104,2],[110,12],[118,25],[121.5,36]];
const CANAL=[[-79.92,9.40],[-79.915,9.34],[-79.92,9.27],[-79.88,9.23],[-79.82,9.18],[-79.775,9.125],[-79.70,9.115],[-79.65,9.06],[-79.615,9.02],[-79.593,8.997],[-79.567,8.955],[-79.535,8.90]];
const K=[[0,-73,15,1.0,0],[4.2,-66.5,8.6,1.55,0],[5.4,-66.6,11.4,2.6,0],[11.0,-66.7,11.2,2.75,0],[12.6,28,2,.10,0],[17.6,28,2,.104,0],[19.2,-79.9,9.0,2.2,0],[22.0,-79.85,9.0,2.4,0],[23.8,-79.775,9.19,34,0],[34,-79.775,9.19,36,0]];
function camX(t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];const u=ease(clamp((t-a[0])/((b[0]-a[0])||1),0,1));
 const pa=P([a[1],a[2]]),pb=P([b[1],b[2]]);return {f:[lerp(pa[0]+a[4],pb[0]+b[4],u),lerp(pa[1],pb[1],u)],z:Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),u))};}
const pieceHead=(n,name,col,e)=>topBand(1,470)+tagV(540,240,['PIEZA '+n],e,60,'#ffd60a')+bigT(540,350,[name],e-.3,[96],[col]);
setScene(t=>{const c=camX(t);const S=(ll,dx=0)=>{const p=P(ll);return [Wd/2+(p[0]+dx-c.f[0])*c.z,Hd/2+(p[1]-c.f[1])*c.z];};
 let M='',OV='';
 M+=natMap('world',1,0);
 const caribO=(1-E(t,11.4,12.4))+E(t,17.8,18.8);if(caribO>0)M+=natMap('carib',clamp(caribO,0,1));
 const nO=E(t,4.8,6.0)*(1-E(t,10.8,11.8));if(nO>0)M+=mapImg('caribN',nO);
 if(t>21.8)M+=hudMap('pan',E(t,21.8,22.8));
 M+=bordAll(t>22.6?1-E(t,22.6,23.2):1);
 // ===== 0. PIEZA 1: VENEZUELA (0-4.6) =====
 if(t<11.4){const o=1-E(t,11.0,11.4);
  M+=flagFillS('Venezuela','ve',.72*o*E(t,.5,1.4)*(1-E(t,4.6,5.6)))+traceV(VE,'#ffcc00',ease(E(t,.3,1.5)),o,0);
  if(t<5.0){const oo=1-E(t,4.6,5.0);OV+=`<g opacity="${oo}">`;
   [['COLOMBIA',[-73.5,4.5]],['BRASIL',[-61,1.5]],['GUYANA',[-58.8,5.2]],['MAR CARIBE',[-71,14.5]]].forEach(([l,ll],i)=>{const p=S(ll);OV+=nameV(p[0],p[1],l,t-1.2-i*.12,i==3?32:34,i==3?'#bfe3ff':'#e8eef6');});
   const p=S([-66.2,7.0]);OV+=pieceTag(p,[p[0]+200,p[1]+260],'ve',1,'VENEZUELA',t-1.0,34,34)+pieceHead(1,'VENEZUELA','#ffcc00',t-.3)+`</g>`;}
 }
 // ===== 1. 3 DE ENERO DE 2026: MADURO CAPTURADO (4.6-11.4) =====
 if(t>4.6&&t<11.6){const e=t-4.6,o=E(t,4.6,5.0)*(1-E(t,11.1,11.6));const cc=S(CCS);
  // buques de EE. UU. que llegan desde mar abierto
  const SH=[[-66.85,12.25,'iw'],[-67.5,12.0,'dd'],[-66.2,12.0,'dd']];
  SH.forEach(([lo,la,k],i)=>{const q=ease(E(e,.2+i*.2,3.4+i*.2));const p=S([lo,la+1.6*(1-q)]);OV+=`<g opacity="${o}">`+(k=='iw'?carrierTop(p[0],p[1],250,90,{flag:'us'}):destroyerTop(p[0],p[1],160,90,{flag:'us',wake:.4+.6*(1-q)}))+`</g>`;});
  // ruta del operativo: del barco a Caracas y vuelta
  const iw=S([-66.85,12.25]);const go=bez(iw,[(iw[0]+cc[0])/2-90,(iw[1]+cc[1])/2],cc,50),back=bez(cc,[(iw[0]+cc[0])/2+90,(iw[1]+cc[1])/2],iw,50);
  const u1=ease(E(e,2.0,3.2)),u2=ease(E(e,3.6,4.8));
  OV+=`<g opacity="${o}">`+trailV(go,u1,'#ffd60a',4,'12 9')+(u2>0?trailV(back,u2,'#ffd60a',4,'12 9'):'');
  if(u1>0&&u1<1){const [h]=headOf(go,u1);OV+=`<circle cx="${h[0]}" cy="${h[1]}" r="10" fill="#ffd60a" stroke="#000" stroke-width="3"/>`;}
  if(u2>0&&u2<1){const [h]=headOf(back,u2);OV+=`<circle cx="${h[0]}" cy="${h[1]}" r="10" fill="#ffd60a" stroke="#000" stroke-width="3"/>`;}
  if(e>3.2&&e<4.6)OV+=pulseV(cc[0],cc[1],t,'#ff3b4a',70);
  OV+=pinV(cc[0],cc[1],'CARACAS',e-.6,-120,70,34)+flagCirc(900,1250,58,'ve',e-.8);
  OV+=topBand(1,470)+bigT(540,250,['3 DE ENERO DE 2026'],e-.1,[80],['#fff'])+tagV(540,345,['DE NOCHE'],e-.6,50,'#9fc4ff');
  OV+=photoCard(540,1180,430,526,'assets/photos/maduro_iwojima.jpg',e-4.6,0,'A BORDO DEL USS IWO JIMA','');
  OV+=stampV(540,1600,'MADURO CAPTURADO',e-5.0,'#ff3b4a',0,58)+`</g>`;}
 // ===== 2. CHINA PIERDE EL PETROLEO BARATO (11.4-18) =====
 if(t>11.4&&t<18.4){const e=t-11.4,o=E(t,11.6,12.1)*(1-E(t,17.9,18.4));
  M+=flagFillS('Venezuela','ve',.72*o)+traceV(VE,'#ffcc00',1,o,0)+flagFill('China','cn',.65*o)+traceV(CP('China'),'#ff3b4a',1,o,0);
  const R=routeS(ll=>S(ll),OIL,10);const u=ease(E(e,1.0,3.2));const cut=E(e,4.6,5.4);
  OV+=`<g opacity="${o}">`;
  if(cut<1)OV+=`<g opacity="${1-cut}">`+trailV(R,u,'#ff8a3d',5,'14 9')+`</g>`;else OV+=trailV(R,1,'#7b8190',3,'6 10',0);
  // petroleros
  if(u>=1)for(let i=0;i<4;i++){const q=((e*.07+i/4)%1);const [h,an]=headOf(R,q);OV+=`<g opacity="${1-cut}">`+tankerTop(h[0],h[1],70,an,{wake:.4})+`</g>`;}
  if(cut>0&&cut<1){const m=R[12];OV+=burstV(m[0],m[1],cut,'#ff3b4a',70);}
  if(cut>0){const m=R[12];OV+=`<g transform="translate(${m[0]},${m[1]})" opacity="${cut}"><circle r="34" fill="#000" opacity=".6"/><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#ff3b4a" stroke-width="8" stroke-linecap="round"/></g>`;}
  const v=S([-66,6]),cn=S([104,34]);OV+=flagCirc(v[0]+20,v[1]+110,46,'ve',e-.4)+flagCirc(cn[0],cn[1]+100,46,'cn',e-.6)+nameV(v[0]+40,v[1]+190,'VENEZUELA',e-.5,30)+nameV(Math.min(cn[0],980),cn[1]+180,'CHINA',e-.7,30);
  OV+=topBand(1,520)+tagV(540,235,['PETRÓLEO BARATO'],e-.2,72,'#ff8a3d')+tagV(540,330,['PARA PAGAR SU DEUDA'],e-.6,52,'#fff');
  OV+=stickerV(540,1520,'DEUDA CON CHINA: +10.000 MILLONES $',e-2.4,40,0);
  if(e>4.6){const k=Math.round(688000*(1-ease(E(e,4.8,6.0))));OV+=`<g opacity="${E(e,4.6,4.9)}"><rect x="190" y="1600" width="700" height="130" rx="24" fill="#000" opacity=".7"/>`+tagV(540,1652,['BARRILES DIARIOS A CHINA'],1,32,'#c8d6ea')+tagV(540,1712,[k.toLocaleString('es-ES').replace(/\s/g,'.')],1,58,k>0?'#ff8a3d':'#ff3b4a')+`</g>`;}
  OV+=`</g>`;}
 // ===== 3. PIEZA 2: PANAMA (18-22.4) =====
 if(t>18.0&&t<22.4){const e=t-18.0,o=E(t,18.2,18.6)*(1-E(t,21.6,22.2));
  M+=flagFillS('Panama','pa',.72*o*E(e,.6,1.4))+traceV(PA,'#ff4d5e',ease(E(e,.4,1.6)),o,0);
  OV+=`<g opacity="${o}">`;
  [['COSTA RICA',[-84.0,10.0]],['COLOMBIA',[-74.5,6.5]],['MAR CARIBE',[-78.8,11.8]],['OCÉANO PACÍFICO',[-80.5,6.3]]].forEach(([l,ll],i)=>{const p=S(ll);OV+=nameV(p[0],p[1],l,e-1.2-i*.12,i>1?30:34,i>1?'#bfe3ff':'#e8eef6');});
  const p=S([-80.3,8.4]);OV+=pieceTag(p,[p[0]-40,p[1]+300],'pa',2,'PANAMÁ',e-1.0,34,34)+pieceHead(2,'PANAMÁ','#ff4d5e',e-.3)+`</g>`;}
 // ===== 4. PUERTOS DE HONG KONG A LOS DOS LADOS DEL CANAL (22.4-28.4) =====
 if(t>22.4){const e=t-22.4,o=E(t,22.6,23.2);
  const R=routeS(ll=>S(ll),CANAL,10);const u=ease(E(e,1.0,2.8));
  OV+=`<path d="M0 0H${Wd}V${Hd}H0Z M60 600V1550H1020V600Z" fill-rule="evenodd" fill="#120a24" opacity="${.88*o}"/>`+hudFrame(t,o,9.13-.002*Math.sin(t*.3),-79.73,c.z/3,600,950);
  OV+=`<g opacity="${o}">`+`<path d="M${R.slice(0,Math.max(2,Math.round(u*(R.length-1)))).map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L')}" fill="none" stroke="#3de0ff" stroke-width="14" opacity=".35" filter="url(#bl6)"/>`+trailV(R,u,'#3de0ff',5,'',0);
  // buques que cruzan el canal
  for(let i=0;i<3;i++){const q=E(e,1.4+i*1.1,11+i*1.1);if(q<=0)continue;const [h,an]=headOf(i==1?R.slice().reverse():R,q);OV+=containerTop(h[0],h[1],150,an,{seed:4+i});}
  const b=S(BAL),cr=S(CRI);const an=E(t,29.6,30.4);
  [[cr,'CRISTÓBAL','LADO ATLÁNTICO',-330,-40,1.6],[b,'BALBOA','LADO PACÍFICO',-200,150,2.0]].forEach(([p,nm,sd,dx,dy,d0])=>{const ee=e-d0;if(ee<=0)return;
   OV+=reticle(p[0],p[1],ee-.1)+pulseV(p[0],p[1],t,an>0?'#7b8190':'#ff3b4a',70)+pieceTag(p,[p[0]+dx+160,p[1]+dy],an>0?'pa':'hk',0,scramble(nm,ee-.6,.8),ee,34,36)+tagV(clamp(p[0]+dx+160,200,880),p[1]+dy+62,[sd],ee-.6,26,'#bfe3ff');
   if(an>0)OV+=`<g transform="translate(${p[0]},${p[1]})" opacity="${an}"><circle r="30" fill="#000" opacity=".55"/><path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="#ff3b4a" stroke-width="7" stroke-linecap="round"/></g>`;});
  const mid=S([-79.8,9.17]);OV+=nameV(mid[0]-170,mid[1]+20,'LAGO GATÚN',e-1.8,30,'#bfe3ff');
  if(t<28.6){const oo=1-E(t,28.2,28.6);OV+=`<g opacity="${oo}">`+topBand(1,470)+tagV(540,230,['UNA EMPRESA DE'],e-.3,54,'#fff')+bigT(540,340,[scramble('HONG KONG',e-.6,.9)],e-.6,[92],['#ff3b4a'])+flagCirc(540,470,44,'hk',e-1.0)+`</g>`;
   OV+=stickerV(540,1700,'PUERTOS A LOS DOS LADOS DEL CANAL',e-3.2,40,0);}
  // ===== 5. 29 DE ENERO: LA CORTE SUPREMA ANULA LA CONCESION (28.4-34) =====
  else{const ee=t-28.4;OV+=topBand(1,470)+bigT(540,250,['29 DE ENERO DE 2026'],ee,[76],['#fff'])+tagV(540,350,['CORTE SUPREMA DE PANAMÁ'],ee-.4,50,'#ffd60a')+flagCirc(540,470,40,'pa',ee-.7);
   OV+=stampV(540,1720,'CONCESIÓN ANULADA',ee-1.4,'#ff3b4a',0,66);}
  OV+=`</g>`;}
 return ocean()+`<g transform="${camT(c)}">${M}</g>`+vignette()+OV;});
whenReady(['assets/world2_day.jpg','assets/carib_day.jpg','assets/pan_hls.jpg','assets/photos/maduro_iwojima.jpg']);
