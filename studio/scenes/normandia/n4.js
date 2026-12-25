// NORMANDIA parte 4: 25 jul Cobra (alfombra de bombas en Saint-Lo) -> tanques al sur y al este -> bolsa de Falaise (~100.000 atrapados) -> Paris libre 25 ago -> +200.000 bajas por bando -> Alemania se rinde (8 mayo 1945)
regMap('weu','assets/weu_day.jpg',[-12,60],[16,40]);
regMap('chan','assets/chan_day.jpg',[-6,53.6],[4.5,47.3]);
regMap('norm','assets/normw_day.jpg',[-3.6,51.0],[1.6,47.5]);
const D=30;const FRP=CP('France');const FR=byName['France'];
const ST4=[[[-1.98,49.78],[-1.10,49.78],[-1.10,49.48],[-0.15,49.36],[-0.05,49.30],[-0.12,49.15],[-0.35,49.12],[-0.62,49.08],[-0.85,49.08],[-1.09,49.10],[-1.30,49.15],[-1.55,49.20],[-1.62,49.28],[-1.98,49.30]]];
const ST5=[[[-1.98,49.78],[-1.10,49.78],[-1.10,49.48],[-0.15,49.36],[-0.05,49.30],[-0.15,49.0],[-0.20,48.90],[-0.55,48.93],[-0.85,48.87],[-0.95,48.70],[-0.55,48.70],[-0.02,48.72],[0.15,48.45],[0.30,48.0],[0.2,47.6],[-1.2,47.5],[-2.0,47.6],[-2.2,48.2],[-1.6,48.62],[-1.6,49.2],[-1.98,49.3]]];
const POCKET=[[-0.20,48.90],[-0.55,48.93],[-0.85,48.87],[-0.95,48.70],[-0.55,48.70],[-0.02,48.72],[0.12,48.80],[0.02,48.88]];
const ST6=[[[-1.98,49.78],[-1.10,49.78],[-1.10,49.48],[-0.15,49.36],[0.1,49.45],[0.6,49.45],[1.4,49.15],[2.3,48.98],[2.6,48.8],[2.5,48.4],[1.5,47.6],[0.2,47.2],[-1.2,47.2],[-2.2,47.3],[-2.6,48.0],[-1.6,48.62],[-1.6,49.2],[-1.98,49.3]]];
const inP=(p,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>p[1])!=(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;};
const nat=p=>p[0]<-0.75||p[1]<48.8?'us':((p[0]>-0.5&&p[0]<-0.1&&p[1]>48.9)?'ca':'gb');
function units(S0,seed,nA,nD,bb){const R=rng(seed),A=[],G=[];let k=0;const vs=S0.flat();
 while((A.length<nA||G.length<nD)&&k<60000){k++;const p=[bb[0]+R()*(bb[2]-bb[0]),bb[1]+R()*(bb[3]-bb[1])];if(!d3.geoContains(FR,p))continue;const inside=S0.some(q=>inP(p,q));
  if(inside&&A.length<nA)A.push([...p,R()*6,nat(p)]);
  else if(!inside&&G.length<nD){let dm=9;vs.forEach(v=>{dm=Math.min(dm,Math.hypot(v[0]-p[0],(v[1]-p[1])*1.5));});if(R()<Math.exp(-dm/bb[4]))G.push([...p,R()*6]);}}
 return {A,G};}
const U4=units(ST4,3,60,60,[-2,48.8,0.2,49.8,.06]),U5=units(ST5,5,90,50,[-2.6,47.3,1.2,49.8,.12]),U6=units(ST6,9,110,50,[-2.6,47.0,3.4,49.8,.18]);
const FRM=subPath('France',b=>b[0][0]>-6&&b[0][1]>40);const FA=P([-5.2,51.2]),FB=P([9.7,41.3]);
const RP=rng(13),PK=[];let kk=0;while(PK.length<34&&kk<20000){kk++;const p=[-0.95+RP()*1.05,48.70+RP()*.23];if(inP(p,POCKET))PK.push([...p,RP()*6]);}
const K=[[0,-1.1,49.12,11],[5.0,-1.05,49.05,9.5],[6.8,-0.6,48.45,3.4],[10.2,-0.5,48.5,3.4],[11.4,-0.45,48.82,7.8],[16.0,-0.42,48.82,7.4],[17.4,0.7,48.6,3.6],[21.2,0.8,48.6,3.5],[24.6,0.8,48.7,3.4],[27.4,6.6,50.4,1.45],[30,6.8,50.4,1.4]];
const sh=(x,y,txt,fs,o,an='middle',w=800)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#000" opacity="${.6*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#fff" opacity="${o}">${txt}</text>`;
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const fl=(x,y,code,s=1)=>`<g transform="translate(${x},${y}) scale(${s}) translate(-9,-6)"><rect x="-1.5" y="-1.5" width="21" height="15" fill="#222"/>${FL[code](18,12)}</g>`;
const head=(pts,u,col,s=1)=>{if(u<=0)return '';const [p,a]=headOf(pts,u);return `<path transform="translate(${p[0]},${p[1]}) rotate(${a}) scale(${s})" d="M14 0 L-12 -13 L-6 0 L-12 13Z" fill="${col}" stroke="#111" stroke-width="2"/>`;};
function wreck(x,y,s,ang,t,i){const sm=((t*.6+i*.29)%1);return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><rect x="-26" y="-16" width="52" height="32" rx="4" fill="#1d1d1b"/><rect x="-20" y="-9" width="40" height="18" rx="3" fill="#3a3530"/><circle cx="-4" cy="0" r="9" fill="#2a2622"/><rect x="2" y="-2" width="34" height="4" fill="#2a2622" transform="rotate(${18+i*23})"/></g><circle cx="${x+sm*14}" cy="${y-20-sm*60}" r="${10+sm*22}" fill="#3b3b3b" opacity="${.55*(1-sm)}" filter="url(#bl6)"/>`;}
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`;
 const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';M+=mapImg('weu',1,sty)+(z>2.4?mapImg('chan',1,sty):'')+(z>5?mapImg('norm',1,sty):'');
 const m=MAPS.weu;if(!m.land)m.land=landPath(...m.ll);
 M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${m.w} v${m.h} h${-m.w}Z ${m.land}"/></clipPath><clipPath id="frc"><path d="${FRP}"/></clipPath><pattern id="hatR" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#d91e2b" opacity=".25"/><line x1="0" y1="0" x2="0" y2="14" stroke="#d91e2b" stroke-width="6" opacity=".7"/></pattern></defs><rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 const BD=['France','United Kingdom','Belgium','Netherlands','Germany','Switzerland','Luxembourg','Italy','Austria','Spain','Denmark','Czechia','Poland'].filter(n=>byName[n]).map(n=>CP(n)).join(' ');
 M+=`<path d="${BD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${BD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;
 const pl=pts=>'M'+pts.map(p=>P(p).map(v=>v.toFixed(1)).join(',')).join('L')+'Z';
 const zone=(S0,o)=>o<=0?'':`<g clip-path="url(#frc)" opacity="${o}">${S0.map(p=>`<path d="${pl(p)}" fill="#2f6fd6" fill-opacity=".4"/>`).join('')}${S0.map(p=>`<path d="${pl(p)}" fill="none" stroke="#fff" stroke-width="8" vector-effect="non-scaling-stroke"/><path d="${pl(p)}" fill="none" stroke="#d91e2b" stroke-width="4.5" vector-effect="non-scaling-stroke"/>`).join('')}</g>`;
 const w4=1-clamp((t-7.4)/1.0,0,1),w5=winE(t,7.0,17.6,1.0,1.0),w6=winE(t,16.8,26.4,1.0,1.0);
 M+=zone(ST4,w4)+zone(ST5,w5)+zone(ST6,w6);
 const wp=winE(t,7.6,16.6,.8,.8);if(wp>0)M+=`<g opacity="${wp}"><path d="${pl(POCKET)}" fill="url(#hatR)"/></g>`;
 // bandera de Francia sobre el pais liberado (semitransparente, se ve la textura del mapa)
 const oF=clamp((t-18.8)/1.0,0,1)*.42;if(oF>0){const w=(FB[0]-FA[0])/3;M+=`<defs><clipPath id="frm"><path d="${FRM}"/></clipPath></defs><g clip-path="url(#frm)" opacity="${oF}"><rect x="${FA[0]}" y="${FA[1]}" width="${w}" height="${FB[1]-FA[1]}" fill="#0055A4"/><rect x="${FA[0]+w}" y="${FA[1]}" width="${w}" height="${FB[1]-FA[1]}" fill="#ffffff"/><rect x="${FA[0]+2*w}" y="${FA[1]}" width="${w}" height="${FB[1]-FA[1]}" fill="#EF4135"/></g>`;}
 g+=`<g transform="${camT(c)}">${M}</g>`;
 if(t>18.8&&t<20.4)g+=`<g transform="${camT(c)}">${zapV(FRM,'#cfe6ff',t,winE(t,18.8,20.4,.15,.4),8,.035,.05,3,z)}</g>`;
 const city=(n,ll,o,big=1,fs)=>{if(o<=0)return '';const q=S(ll);return `<circle cx="${q[0]}" cy="${q[1]}" r="${big?8:6}" fill="none" stroke="#fff" stroke-width="3" opacity="${o}"/>`+sh(q[0]+14,q[1]+10,n,fs||(big?30:24),o,'start',big?800:600);};
 // unidades
 const fu=(U,o,s)=>{if(o<=0)return;g+=`<g opacity="${o}">`;U.A.forEach(([x,y,ph,f])=>{const q=S([x,y]);g+=fl(q[0]+Math.sin(t*.7+ph)*2,q[1]+Math.cos(t*.6+ph)*2,f,s);});U.G.forEach(([x,y,ph])=>{const q=S([x,y]);g+=fl(q[0]+Math.sin(t*.7+ph)*2,q[1]+Math.cos(t*.6+ph)*2,'dn',s);});g+=`</g>`;};
 const us=clamp(z/7,.75,1.1);fu(U4,w4,us);fu(U5,w5*(t<11||t>15.6?1:.35),us);fu(U6,w6,us);
 if(wp>0)PK.forEach(([x,y,ph])=>{const q=S([x,y]);g+=`<g opacity="${wp}">`+fl(q[0]+Math.sin(t+ph)*2,q[1],'dn',clamp(z/6,.8,1.3))+`</g>`;});
 // nombres
 const oz=clamp((z-2.4)/.6,0,1),ow=clamp((2.2-z)/.5,0,1);
 if(oz>0){[['Cherbourg',[-1.62,49.64],1],['Caen',[-0.37,49.18],1],['Saint-Lô',[-1.09,49.116],1],['Avranches',[-1.36,48.68],0],['Falaise',[-0.2,48.89],1],['Argentan',[-0.01,48.74],0],['Rennes',[-1.68,48.11],1],['Le Mans',[0.2,48.0],1],['París',[2.35,48.86],1]].forEach(([n,ll,b])=>{const q=S(ll);if(q[0]<-40||q[0]>1120||q[1]<280||q[1]>1500)return;g+=city(n,ll,oz,b);});
  {const q=S([-0.6,49.75]);g+=sh(q[0],q[1],'Canal de la Mancha',30,oz*clamp((6-z),0,1),'middle',600);const f=S([1.2,47.6]);g+=sh(f[0],f[1],'Francia',46,oz*clamp((5-z),0,1));}}
 if(ow>0){[['Francia',[2.6,46.4],50],['Alemania',[10.2,51.2],50],['Inglaterra',[-1.6,52.3],40],['Bélgica',[4.6,50.6],28],['Países Bajos',[5.6,52.4],26],['Suiza',[8.2,46.8],28],['Italia',[11.5,44.8],36]].forEach(([n,ll,fs])=>{const q=S(ll);g+=sh(q[0],q[1],n,fs,ow);});g+=city('París',[2.35,48.86],ow,1,28)+city('Berlín',[13.4,52.52],ow,1,30);}
 // 1) COBRA: alfombra de bombas en Saint-Lo
 if(t<6.4){const o=winE(t,0,6.4,.2,.5);let A='';A+=stickerV(540,340,'25 DE JULIO',t-.2,56,0)+`<g opacity="${clamp((t-.6)/.4,0,1)}">`+sh(540,430,'OPERACIÓN COBRA',36,1)+`</g>`;
  const tg=S([-1.17,49.10]);[[-250,.4],[-150,.9],[-50,.5],[50,1.1],[150,.7],[250,1.3]].forEach(([dx,d0],k)=>{const bx=tg[0]+dx;const T=3.2,u=(t-d0)/T;const y=lerp(-220,2200,u);
   for(let j=0;j<5;j++){const by=tg[1]-110+j*55,tb=d0+((by+220)/2420)*T;const e=t-tb;if(e>0&&e<.35){A+=`<ellipse cx="${bx}" cy="${by-(1-e/.35)*60}" rx="3.5" ry="7" fill="#222"/>`;}const kb=(e-.35)/1.1;if(kb>0&&kb<1)A+=fireballV(bx+(j%2?10:-10),by,kb,40,k*9+j);}
   if(u>0&&u<1)A+=propPlaneTop(bx,y,96,90,t,{type:'bomber',mark:'us',shx:70,shy:110});});
  if(t>2.6)A+=stickerV(540,1430,'ALFOMBRA DE BOMBAS',t-2.6,44,0);
  if(t>4.4){const u=ease(clamp((t-4.4)/1.2,0,1));const a=S([-1.12,49.13]),b=S([-1.20,48.98]);const pts=bez(a,[a[0]-10,(a[1]+b[1])/2],b,20);A+=trailV(pts,u,'#2f6fd6',16,'',1)+head(pts,u,'#2f6fd6',1.4)+stampV(540,1540,'FRENTE ROTO',t-5.0,'#2f6fd6',0,52);}
  g+=`<g opacity="${o}">${A}</g>`;}
 // 2) LOS TANQUES CORREN AL SUR Y LUEGO AL ESTE
 if(t>6.2&&t<11.4){const o=winE(t,6.2,11.4,.3,.5);let A='';
  const AR=[[[-1.15,49.0],[-1.36,48.68],[-1.68,48.15]],[[-1.36,48.68],[-0.6,48.2],[0.2,48.0]],[[0.2,48.0],[0.1,48.45],[-0.02,48.70]]];
  AR.forEach((r,i)=>{const u=ease(clamp((t-6.8-i*1.0)/1.4,0,1));const a=S(r[0]),mm=S(r[1]),b=S(r[2]);const pts=bez(a,mm,b,30);A+=trailV(pts,u,'#2f6fd6',14,'',1)+head(pts,u,'#2f6fd6',1.3);});
  A+=stickerV(540,340,'AL SUR...',t-6.8,52,0)+`<g opacity="${clamp((t-8.2)/.3,0,1)}">`+stickerV(540,440,'...Y LUEGO AL ESTE',t-8.2,46,0,'#2f6fd6','#fff')+`</g>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // 3) FALAISE: la bolsa se cierra
 if(t>11.0&&t<16.8){const o=winE(t,11.0,16.8,.3,.5);let A='';
  const ch=S([0.10,48.80]);const u1=ease(clamp((t-11.6)/1.8,0,1)),u2=ease(clamp((t-11.8)/1.8,0,1));
  const a1=S([-0.25,49.02]),pts1=bez(a1,[a1[0]+60,(a1[1]+ch[1])/2],ch,24);A+=trailV(pts1,u1,'#d4a017',13,'',1)+head(pts1,u1,'#d4a017',1.2);
  const a2=S([0.0,48.55]),pts2=bez(a2,[a2[0]+50,(a2[1]+ch[1])/2],ch,24);A+=trailV(pts2,u2,'#2f6fd6',13,'',1)+head(pts2,u2,'#2f6fd6',1.2);
  A+=flagCirc(a1[0]-70,a1[1]-30,30,'ca',t-11.8)+flagCirc(a2[0]-70,a2[1]+20,30,'us',t-12.0);
  if(t>13.4){const e=clamp((t-13.4)/.8,0,1);A+=burstV(ch[0],ch[1],e,'#ffd60a',110)+stampV(540,340,'BOLSA DE FALAISE',t-13.4,'#ff3b4a',0,52);}
  if(t>13.8){A+=`<g opacity="${clamp((t-13.8)/.3,0,1)}"><rect x="160" y="1440" width="760" height="170" rx="10" fill="#111" opacity=".88"/><text x="540" y="1530" text-anchor="middle" ${FF} font-size="72" fill="#ff4d4d">≈${fmt(100000*ease(clamp((t-13.8)/1.2,0,1)))}</text><text x="540" y="1584" text-anchor="middle" ${FF} font-size="30" fill="#fff">ALEMANES ATRAPADOS</text></g>`;}
  if(t>15.0){[[0.25,48.86],[0.38,48.92],[0.30,48.78],[0.48,48.84]].forEach((ll,i)=>{const q=S(ll);A+=wreck(q[0],q[1],.8,30+i*40,t,i);});A+=stickerV(540,1700,'TANQUES, CAÑONES Y CABALLOS',t-15.0,34,0,'#fff','#111');}
  g+=`<g opacity="${o}">${A}</g>`;}
 // 4) PARIS LIBRE
 if(t>16.8&&t<21.8){const o=winE(t,16.8,21.8,.3,.5);let A='';const P0=S([0.3,48.85]),PA=S([2.35,48.86]);const u=ease(clamp((t-17.4)/1.6,0,1));const pts=bez(P0,[(P0[0]+PA[0])/2,P0[1]-70],PA,30);A+=trailV(pts,u,'#2f6fd6',14,'',1)+head(pts,u,'#2f6fd6',1.3);
  if(t>18.8){A+=flagCirc(PA[0],PA[1]-100,52,'fr',t-18.8)+stickerV(540,340,'PARÍS LIBRE',t-19.0,64,0)+`<g opacity="${clamp((t-19.4)/.3,0,1)}">`+sh(540,440,'25 DE AGOSTO DE 1944',40,1)+`</g>`;const p=1+.15*Math.sin(t*5);A+=`<circle cx="${PA[0]}" cy="${PA[1]}" r="${40*p}" fill="none" stroke="#ffd60a" stroke-width="5"/>`;}
  g+=`<g opacity="${o}">${A}</g>`;}
 // 5) EL PRECIO: +200.000 bajas por bando
 if(t>21.4&&t<26.0){const o=winE(t,21.4,26.0,.3,.5);const n=ease(clamp((t-22.0)/1.6,0,1));let A=`<rect x="70" y="1250" width="940" height="460" rx="14" fill="#111" opacity=".88"/><text x="540" y="1325" text-anchor="middle" ${FF} font-size="40" fill="#fff">EL PRECIO DE NORMANDÍA</text>`;
  A+=`<g transform="translate(120,1370)">${FL.us(54,36)}</g><g transform="translate(184,1370)">${FL.gb(54,36)}</g><g transform="translate(248,1370)">${FL.ca(54,36)}</g><text x="300" y="1480" text-anchor="middle" ${FF} font-size="34" fill="#9cc3ff">ALIADOS</text><text x="300" y="1570" text-anchor="middle" ${FF} font-size="64" fill="#ff4d4d">+${fmt(200000*n)}</text>`;
  A+=`<g transform="translate(753,1370)">${FL.dn(54,36)}</g><text x="780" y="1480" text-anchor="middle" ${FF} font-size="34" fill="#ccc">ALEMANES</text><text x="780" y="1570" text-anchor="middle" ${FF} font-size="64" fill="#ff4d4d">+${fmt(200000*n)}</text><line x1="540" y1="1360" x2="540" y2="1640" stroke="#444" stroke-width="3"/><text x="540" y="1675" text-anchor="middle" ${FF} font-size="30" fill="#fff">BAJAS</text>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // 6) EL FINAL: Alemania se rinde
 if(t>25.6){let A='';const o=clamp((t-25.6)/.5,0,1);const a=S([-0.6,49.25]),b=S([13.4,52.52]);const u=ease(clamp((t-26.0)/2.0,0,1));const pts=bez(a,[(a[0]+b[0])/2,(a[1]+b[1])/2-120],b,40);A+=trailV(pts,u,'#2f6fd6',12,'22 12',1)+head(pts,u,'#2f6fd6',1.2);
  if(t>27.6){A+=flagCirc(b[0],b[1]-80,40,'dn',t-27.6)+stampV(540,1420,'ALEMANIA SE RINDE',t-27.8,'#ff3b4a',0,58)+`<g opacity="${clamp((t-28.2)/.3,0,1)}">`+sh(540,1540,'8 DE MAYO DE 1945',44,1)+`</g>`;}
  g+=`<g opacity="${o}">${A}</g>`;}
 // fecha
 const DT=[[0,'25 JUL 1944'],[6.6,'AGOSTO 1944'],[16.8,'25 AGO 1944'],[21.4,'JUN–AGO 1944'],[25.6,'1945']];const dt=DT.filter(d=>t>=d[0]).pop()[1];
 g+=`<rect x="40" y="170" width="${dt.length*22+40}" height="70" rx="6" fill="#222" opacity=".88"/><text x="60" y="218" ${FF} font-size="36" fill="#fff">${dt}</text>`;
 g+=`<rect width="1080" height="1920" fill="#000" opacity="${clamp((t-29.2)/.8,0,1)}"/>`;
 return g;});
whenReady(['assets/weu_day.jpg','assets/chan_day.jpg','assets/normw_day.jpg']);
