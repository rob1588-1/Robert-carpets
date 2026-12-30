// TABLERO PARTE 4 - Cuba (150 km de Florida, bases de espionaje chinas, sin petroleo, ataque a La Habana), el plan, Taiwan y la pregunta final
const D=40;
// ataque a La Habana en 3D (scenes3d/hav_shots.js): 17-25.5; el resto del 2D se corre 0.1 s
clip3d('hav1.html',17,25.5,e=>e);
const tm=t=>t<17?t:t<25.5?17:t-.1;
const E=(t,a,b)=>clamp((t-a)/(b-a),0,1);
regMap('caribN','assets/carib_night.jpg',[-100,45],[-55,0]);
const CU=CP('Cuba'),CN=CP('China'),TWN=CP('Taiwan');
const HAV=[-82.36,23.13],KW=[-81.78,24.55],BJ=[116.4,39.9];
// bases de escucha senaladas por informes (CSIS 2024): Bejucal, Wajay, Calabazar, El Salao
const SPY=[[[-82.39,22.93],'BEJUCAL',[-180,150]],[[-82.42,23.06],'WAJAY',[-220,-110]],[[-82.33,23.03],'CALABAZAR',[190,-150]],[[-75.72,19.97],'EL SALAO',[-60,190]]];
const PZ=[['Venezuela','ve',[-66.2,7.2],'#ffcc00'],['Panama','pa',[-80.0,8.6],'#ff4d5e'],['Iran','ir',[54,32.4],'#39d353'],['Greenland','gl',[-41,72],'#ff4d5e'],['Cuba','cu',[-78.6,21.8],'#4d8dff']];
const IMP=[[[48,27],'#ffb020'],[[8,2],'#ffb020'],[[60,62],'#ffb020'],[[-66.2,9],'#ffcc00'],[[54,30],'#39d353']];
const K=[[0,-81.0,24.6,1.35,0],[4.6,-80.6,23.4,1.45,0],[5.8,-79.6,22.4,1.05,0],[11.4,-79.6,22.2,1.1,0],[12.6,-76,20,.9,0],[17.4,-78,21.5,.95,0],[18.8,-82.36,23.09,7.0,0],[24.2,-82.36,23.1,7.6,0],[25.8,10,32,.1,0],[31.4,12,30,.104,0],[31.6,118.6,26.0,1.05,0],[34.8,120.0,24.2,1.8,0],[40,120.2,24.0,1.95,0]];
function camX(t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];const u=ease(clamp((t-a[0])/((b[0]-a[0])||1),0,1));
 const pa=P([a[1],a[2]]),pb=P([b[1],b[2]]);return {f:[lerp(pa[0]+a[4],pb[0]+b[4],u),lerp(pa[1],pb[1],u)],z:Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),u))};}
const pieceHead=(n,name,col,e)=>topBand(1,470)+tagV(540,240,['PIEZA '+n],e,60,'#ffd60a')+bigT(540,350,[name],e-.3,[96],[col]);
const Xmark=(x,y,o,r=30)=>`<g transform="translate(${x},${y})" opacity="${o}"><circle r="${r}" fill="#000" opacity=".6"/><path d="M${-r*.55} ${-r*.55} L${r*.55} ${r*.55} M${r*.55} ${-r*.55} L${-r*.55} ${r*.55}" stroke="#ff3b4a" stroke-width="${r*.24}" stroke-linecap="round"/></g>`;
function fanV(x,y,R,a0,t,col,o){if(o<=0)return '';const a=a0+Math.sin(t*1.3)*.5,w=.45;const p=k=>[x+Math.cos(k)*R,y+Math.sin(k)*R];const A=p(a-w),B=p(a+w);const id=uid('fn');
 return `<defs><radialGradient id="${id}" cx="${x}" cy="${y}" r="${R}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${col}" stop-opacity=".55"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><path d="M${x} ${y} L${A[0]} ${A[1]} A${R} ${R} 0 0 1 ${B[0]} ${B[1]}Z" fill="url(#${id})" opacity="${o}"/>`;}
const S4=t=>{const c=camX(t);const S=(ll,dx=0)=>{const p=P(ll);return [Wd/2+(p[0]+dx-c.f[0])*c.z,Hd/2+(p[1]-c.f[1])*c.z];};
 let M='',OV='';
 M+=natMap('world',1,0);
 const cb=(1-E(t,24.6,25.6));if(cb>0)M+=natMap('carib',cb);
 if(t>5.4&&t<12.4)M+=hudMap('carib',E(t,5.6,6.4)*(1-E(t,11.6,12.4)));
 const nO=E(t,12.2,13.2)*(1-E(t,17.4,18.6));if(nO>0){M+=mapImg('caribN',nO)+`<rect x="${P([-120,0])[0]}" y="${P([-80,0])[1]-1}" width="4000" height="3000" fill="#05060d" opacity="${nO}"/>`;const ap=E(t,14.9,15.5)*nO;if(ap>0)M+=`<path d="${CU}" fill="#04060c" opacity="${.93*ap}"/>`;} // se apagan solo las luces de Cuba
 if(t>31.2)M+=natMap('asia',E(t,31.4,32.4));
 // ===== 0. PIEZA 5: CUBA A 150 KM DE FLORIDA (0-5.6) =====
 const cF=E(t,.5,1.4)*(1-E(t,5.0,5.8))+0;if(cF>0)M+=flagFill('Cuba','cu',.6*cF);
 if(t<25)M+=traceV(CU,'#4d8dff',ease(E(t,.3,1.5)),1,0);
 M+=bordAll(1);
 if(t<5.8){const e=t,o=1-E(t,5.2,5.8);const a=S(KW),b=S(HAV);const u=ease(E(e,1.6,2.8));
  OV+=`<g opacity="${o}">`+(u>0?`<path d="M${a[0]} ${a[1]} L${lerp(a[0],b[0],u)} ${lerp(a[1],b[1],u)}" stroke="#ffd60a" stroke-width="6" stroke-dasharray="14 10"/>`:'')+`<circle cx="${a[0]}" cy="${a[1]}" r="10" fill="#fff" stroke="#000" stroke-width="3"/>`;
  if(u>=1)OV+=stickerV((a[0]+b[0])/2+150,(a[1]+b[1])/2,'150 KM',e-2.8,48,0);
  [['FLORIDA',[-81.2,27.4]],['CAYO HUESO',[-80.4,24.95]],['BAHAMAS',[-77.2,24.6]],['MÉXICO',[-89,20.5]]].forEach(([l,ll],i)=>{const p=S(ll);OV+=nameV(p[0],p[1],l,e-1.0-i*.12,i==1?26:32,i==1?'#fff':'#e8eef6');});
  const p=S([-79,21.7]);OV+=pieceTag(p,[p[0]+40,p[1]+330],'cu',5,'CUBA',e-1.2,34,34)+pieceHead(5,'CUBA','#4d8dff',e-.3)+`</g>`;}
 // ===== 1. BASES DE ESPIONAJE CHINAS (5.6-12.2), estilo pantalla de inteligencia =====
 if(t>5.6&&t<12.4){const e=t-5.6,o=E(t,5.8,6.4)*(1-E(t,11.8,12.4));
  OV+=`<g opacity="${o}"><path d="M0 0H${Wd}V${Hd}H0Z M60 560V1560H1020V560Z" fill-rule="evenodd" fill="#120a24" opacity=".86"/></g>`+hudFrame(t,o,22.4+.01*Math.sin(t),-79.6,c.z,560,1000);
  OV+=`<g opacity="${o}">`;
  const fl=S([-80.6,26.4]);
  SPY.forEach(([ll,nm,off],i)=>{const p=S(ll);const ee=e-1.0-i*.7;if(ee<=0)return;const a0=Math.atan2(fl[1]-p[1],fl[0]-p[0]);
   OV+=fanV(p[0],p[1],420,a0,t+i,'#ff3a50',E(ee,.2,.8))+reticle(p[0],p[1],ee)+`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#ff3a50"/>`;
   const q=[clamp(p[0]+off[0],200,880),clamp(p[1]+off[1],640,1500)];OV+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]+16}" stroke="#ff3a50" stroke-width="2" opacity="${E(ee,.3,.6)}"/>`+tagV(q[0],q[1],[scramble(nm,ee-.4,.7)],ee-.3,28,'#ff8a96');});
  const f2=S([-80.6,27.3]);OV+=nameV(f2[0],f2[1],'FLORIDA',e-.6,34,'#e8eef6');
  OV+=topBand(1,520)+tagV(540,225,['CHINA TIENE'],e-.2,54,'#fff')+bigT(540,340,[scramble('BASES DE ESPIONAJE',e-.5,1.0)],e-.5,[70],['#ff3a50'])+tagV(540,440,['EN CUBA'],e-1.0,46,'#fff');
  OV+=stickerV(540,1660,'ESCUCHAN A EE. UU. DESDE LA ISLA',e-3.6,40,0)+`</g>`;}
 // ===== 2. LE CORTARON EL PETROLEO: SE APAGA LA ISLA (12.2-18.4) =====
 if(t>12.2&&t<18.6){const e=t-12.2,o=E(t,12.4,12.9)*(1-E(t,18.0,18.6));
  const R=routeS(ll=>S(ll),[[-66.9,11.2],[-70,14.5],[-74.5,17.6],[-77.8,19.4],[-80.5,21.0],[-81.6,22.2]],12);const u=ease(E(e,.6,2.0));
  OV+=`<g opacity="${o}">`+trailV(R,u,'#ffb020',5,'12 9');
  const cut=E(e,2.8,3.3);for(let i=0;i<3;i++){const q=Math.min(((e*.09+i/3)%1),cut>0?.45+i*.04:1);const [h,an]=headOf(R,q);if(u>=1)OV+=tankerTop(h[0],h[1],72,an,{wake:cut>0?0:.4,flag:'ve'});}
  if(cut>0){const m=R[Math.round(R.length*.55)];OV+=burstV(m[0],m[1],cut,'#ff3b4a',80)+Xmark(m[0],m[1],cut,34);}
  const v=S([-66.5,8.6]);OV+=flagCirc(v[0],v[1],42,'ve',e-.3)+nameV(v[0],v[1]+70,'VENEZUELA',e-.4,30);
  OV+=topBand(1,470)+tagV(540,235,['WASHINGTON'],e-.2,56,'#fff')+bigT(540,345,['LE CORTÓ EL PETRÓLEO'],e-.5,[70],['#ffb020']);
  OV+=stampV(540,1700,'CUBA SE APAGA',e-3.0,'#ff3b4a',0,56);
  OV+=`</g>`;}
 // ===== 4. JUNTA TODO: EL PLAN (25.2-31.4) =====
 if(t>25.4&&t<31.8){const e=t-25.4,o=E(t,25.6,26.1)*(1-E(t,31.2,31.8));const bj=S(BJ);
  M+=flagFillS('China','cn',.5*o*E(e,.2,1.0));
  OV+=`<g opacity="${o}">`;
  PZ.forEach(([n,fl,ll,col],i)=>{const p=S(ll);const ee=e-.4-i*.25;if(ee<=0)return;const cut=E(e,3.4+i*.2,3.8+i*.2);
   const mid=[(p[0]+bj[0])/2,Math.min(p[1],bj[1])-160];const L=bez(p,mid,bj,40);
   OV+=`<g opacity="${1-cut*.75}">`+trailV(L,ease(E(ee,0,1.0)),'#ffb020',4)+`</g>`;
   if(cut>0){const m=L[20];OV+=Xmark(m[0],m[1],cut,24);}
   OV+=flagCirc(p[0],p[1],30,fl,ee);});
  OV+=flagCirc(bj[0],bj[1],44,'cn',e-.2)+nameV(bj[0],bj[1]+70,'CHINA',e-.3,30);
  OV+=topBand(1,520)+tagV(540,225,['JUNTA TODO'],e-.1,56,'#fff')+bigT(540,335,['Y APARECE EL PLAN'],e-.4,[74],['#ffd60a']);
  OV+=`<rect x="120" y="1520" width="840" height="170" rx="24" fill="#000" opacity="${.72*E(e,1.4,1.8)}"/>`+tagV(540,1590,['CHINA VIVE DEL PETRÓLEO'],e-1.5,42,'#fff')+tagV(540,1650,['QUE COMPRA AFUERA'],e-1.8,42,'#ffb020');
  OV+=`</g>`;}
 // ===== 5. TAIWAN Y LA PREGUNTA FINAL (31.6-40) =====
 if(t>31.6){const e=t-31.6,o=E(t,31.8,32.4);
  M+=flagFillS('Taiwan','tw',.75*o)+traceV(TWN,'#4d8dff',ease(E(e,.4,1.6)),o,0)+flagFillS('China','cn',.20*o)+traceV(CN,'#ff3b4a',1,.7*o,0);
  OV+=`<g opacity="${o}">`;
  [['CHINA',[115.5,26.2],40],['TAIWÁN',[123.2,23.4],40],['ESTRECHO DE TAIWÁN',[119.3,22.7],26]].forEach(([l,ll,fs],i)=>{const p=S(ll);OV+=`<g opacity="${1-E(e,5.2,5.6)}">`+nameV(p[0],p[1],l,e-.8-i*.15,fs,i==2?'#bfe3ff':'#fff')+`</g>`;});
  // buques chinos que avanzan... y se detienen
  for(let i=0;i<3;i++){const st=[[118.6,24.9],[118.9,24.2],[118.3,23.7]][i];const q=ease(E(e,1.0+i*.2,3.6+i*.2));const p0=S([st[0]-.7,st[1]+.35]),p1=S(st);const p=[lerp(p0[0],p1[0],q),lerp(p0[1],p1[1],q)];
   OV+=destroyerTop(p[0],p[1],140,Math.atan2(p1[1]-p0[1],p1[0]-p0[0])*180/Math.PI,{flag:'cn',wake:.7*(1-q)});}
  {const f=S([122.9,24.6]);OV+=`<g opacity="${1-E(e,5.2,5.6)}">`+flagCirc(f[0],f[1],46,'tw',e-1.0)+`</g>`;}
  const tw=S([121,23.7]);if(e>3.6)OV+=`<g opacity="${E(e,3.6,4.0)*(1-E(e,5.2,5.5))}"><text x="${tw[0]-150}" y="${tw[1]-40}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="90" fill="#ffd60a" stroke="#000" stroke-width="8" paint-order="stroke">?</text></g>`;
  if(e<5.6){const k=1-E(e,5.2,5.6);OV+=`<g opacity="${k}">`+topBand(1,500)+tagV(540,230,['LO PIENSA DOS VECES'],e-.3,58,'#fff')+bigT(540,345,['ANTES DE TOCAR TAIWÁN'],e-.7,[68],['#4d8dff'])+`</g>`;}
  else{const ee=e-5.6;OV+=`<rect width="${Wd}" height="${Hd}" fill="#000" opacity="${.62*E(ee,0,.6)}"/><defs><radialGradient id="ga" cx=".5" cy=".34" r=".8"><stop offset="0" stop-color="#1f7bff" stop-opacity=".34"/><stop offset="1" stop-color="#1f7bff" stop-opacity="0"/></radialGradient><radialGradient id="gb" cx=".5" cy=".66" r=".8"><stop offset="0" stop-color="#ff2438" stop-opacity=".34"/><stop offset="1" stop-color="#ff2438" stop-opacity="0"/></radialGradient></defs><rect width="${Wd}" height="${Hd}" fill="url(#ga)" opacity="${E(ee,.3,1.0)}"/><rect width="${Wd}" height="${Hd}" fill="url(#gb)" opacity="${E(ee,.9,1.6)}"/>`+tagV(540,800,['¿ES UN PLAN'],ee-.1,76,'#fff')+tagV(540,900,['PARA EVITAR LA GUERRA...'],ee-.4,60,'#3da5ff')+tagV(540,1040,['...O PARA PROVOCARLA?'],ee-1.0,66,'#ff3b4a');}
  OV+=`</g>`;}
 return ocean()+`<g transform="${camT(c)}">${M}</g>`+vignette()+OV;};
setScene(t=>{if(t<17||t>=25.5)return S4(tm(t));const e=t-17;
 let o=vignette()+topBand(1,470)+bigT(540,250,['28 DE DICIEMBRE'],e-.05,[80],['#fff'])+tagV(540,350,['EE. UU. BOMBARDEA LA HABANA'],e-.3,48,'#ff5a5a');
 o+=stampV(540,1450,'PRIMERA VEZ DESDE 1961',e-2.75,'#ff3b4a',0,47);
 if(e>5.65){const k=back(E(e,5.65,6.0));o+=`<g transform="translate(540 1640) scale(${k})"><rect x="-400" y="-90" width="800" height="180" rx="24" fill="#000" opacity=".78" stroke="#ffd60a" stroke-width="3"/>`+tagV(0,-12,['«NO HEMOS TERMINADO»'],1,54,'#fff')+tagV(0,50,['— TRUMP'],1,32,'#ffd60a')+`</g>`;}
 return o;});
whenReady(['assets/world2_day.jpg','assets/carib_day.jpg','assets/carib_night.jpg','assets/easia_day.jpg']);
