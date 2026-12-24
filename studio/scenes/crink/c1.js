// CRINK c1: por que se juntaron (Rusia sancionada, Corea aislada, Iran castigado, China rodeada) ~39 s
const D=39;
const K=[[0,36,53,.6],[3.5,33,52.5,.74],[9.6,33,52.5,.78],[10.6,80,48,.3],[11.8,127,39.5,1.55],[16.6,127,39.5,1.7],[17.4,90,36,.36],[18.6,54,32,1.05],[23.6,54,32,1.12],[24.4,90,32,.34],[25.6,114,31,.42],[32.6,114,30,.45],[34.4,76,44,.22],[39,76,44,.23]];
const PIPE=[[[28.7,60.7],[20,57.5],[13.6,54.1]],[[50,53],[31,52.5],[23.5,52.1],[14.5,52.3]],[[38,50.5],[30,49.5],[22,48.6],[16.5,48.2]]];
const INV=[[[27.8,52.4],[30.2,51.2],[30.5,50.6]],[[36.7,50.8],[36.4,50.3],[36.2,50.05]],[[34.2,45.4],[33.2,46.1],[32.7,46.6]],[[39.8,48.2],[38.6,48],[37.8,47.9]]];
const BASES=[[139.7,35.3],[127.7,26.3],[127,37],[144.8,13.5],[120.6,15.2],[129.7,33.2]];
function boxL(x,y,txt,e,col='#ffd60a'){if(e<=0)return '';const a=clamp(e/.3,0,1);const w=txt.length*26+70;return `<g opacity="${a}" transform="translate(${(1-ease(a))*-80},0)"><rect x="${x}" y="${y-38}" width="${w}" height="76" rx="10" fill="#000" fill-opacity=".72"/><rect x="${x}" y="${y-38}" width="12" height="76" fill="${col}"/><text x="${x+36}" y="${y+14}" font-family="Montserrat" font-weight="900" font-size="38" fill="#fff">${txt}</text></g>`;}
function arrowH(pts,u,col,w=10){if(u<=0)return '';const [h,a]=headOf(pts,u);return trailV(pts,u,col,w,'',1)+`<g transform="translate(${h[0]},${h[1]}) rotate(${a})"><path d="M10 0 L-18 -16 L-12 0 L-18 16Z" fill="${col}" stroke="#000" stroke-width="2"/></g>`;}
function chip(x,y,e,s=1){if(e<=0)return '';const k=back(clamp(e/.35,0,1))*s;let p='';for(let i=0;i<4;i++){const o=-27+i*18;p+=`<rect x="${o}" y="-44" width="8" height="12" fill="#c9a227"/><rect x="${o}" y="32" width="8" height="12" fill="#c9a227"/><rect x="-44" y="${o}" width="12" height="8" fill="#c9a227"/><rect x="32" y="${o}" width="12" height="8" fill="#c9a227"/>`;}
 const xo=clamp((e-.5)/.3,0,1);return `<g transform="translate(${x},${y}) scale(${k})">${p}<rect x="-34" y="-34" width="68" height="68" rx="6" fill="#222" stroke="#c9a227" stroke-width="4"/><rect x="-18" y="-18" width="36" height="36" fill="#444"/><g opacity="${xo}" stroke="#ff2d2d" stroke-width="12" stroke-linecap="round"><path d="M-48 -48 L48 48 M48 -48 L-48 48"/></g></g>`;}
function wallRing(S,ll,r,t,e){if(e<=0)return '';const q=S(ll);const o=clamp(e/.4,0,1);let g='';for(let i=0;i<3;i++){const ph=((t*.7+i/3)%1);g+=`<circle cx="${q[0]}" cy="${q[1]}" r="${r*(1+ph*.6)}" fill="none" stroke="#ff3b30" stroke-width="5" opacity="${o*(1-ph)*.8}"/>`;}
 return g+`<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="none" stroke="#ff3b30" stroke-width="9" stroke-dasharray="26 14" opacity="${o}" transform="rotate(${t*20} ${q[0]} ${q[1]})"/>`;}
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const W=(a,b)=>winE(t,a,b,.3,.35);
 let g=`<g transform="${camT(c)}">${baseMap(c.z)}${bordersA(c.z)}`;
 // --- A: Rusia
 const oA=W(0,10.2);if(oA>0){g+=`<g opacity="${oA}">${russiaHL(ease(clamp((t-.3)/1.4,0,1)),1,.2)}${flagFill('Ukraine','ua',.5*clamp((t-.5)/.6,0,1))}</g>`;}
 const oB=W(10.6,17.2);if(oB>0)g+=`<g opacity="${oB}">${crkHL(3,t-11.6,.6)}</g>`;
 const oC=W(17.8,24.2);if(oC>0)g+=`<g opacity="${oC}">${crkHL(2,t-18.4,.6)}</g>`;
 const oD=W(24.6,33.6);if(oD>0)g+=`<g opacity="${oD}">${crkHL(0,t-25.4,.5)}</g>`;
 const oE=W(33.2,40);if(oE>0)g+=`<g opacity="${oE}">${[0,1,2,3].map(i=>crkHL(i,t-33.4-i*.15,.5)).join('')}</g>`;
 g+='</g>';
 if(oA>0){let a='';
  a+=countryNames(S,[['UCRANIA',[31.5,48.7],34],['BIELORRUSIA',[28,53.6],22],['POLONIA',[19.5,52],24],['ALEMANIA',[10.5,51.2],22]],clamp((t-.8)/.5,0,1)*oA*(1-clamp((t-5.1)/.3,0,1)));
  {const q=S([45,58.5]);a+=sh(q[0],q[1],'RUSIA',70,clamp((t-.6)/.5,0,1),'middle',900,'#fff',8)+flagCirc(q[0],q[1]-95,40,'ru',t-.8);}
  INV.forEach((L,i)=>{a+=arrowH(routeS(S,L,10),ease(clamp((t-1.2-i*.2)/1.1,0,1)),'#ff3b30',9);});
  a+=`<g opacity="${1-clamp((t-4)/.3,0,1)}">${stampV(1180,960,'24-FEB-2022 · INVASIÓN',t-1.6,'#ff3b30',-3,58)}</g>`;
  const R=rng(7);for(let i=0;i<9;i++){const ll=[37+R()*14,51.5+R()*6.5];const q=S(ll);a+=`<g opacity="${1-clamp((t-7)/.4,0,1)}">${stampV(q[0],q[1],'SANCIONES',t-4.1-i*.17,'#ff2d2d',-14+R()*24,30)}</g>`;}
  a+=`<g opacity="${1-clamp((t-6.9)/.3,0,1)}">${stickerV(1180,960,'MILES DE SANCIONES',t-4.2,60,-3)}</g>`;
  a+=boxL(60,420,'RESERVAS CONGELADAS',t-5.4,'#4da3ff')+boxL(60,520,'BANCOS FUERA DE SWIFT',t-6.1,'#4da3ff')+boxL(60,620,'EUROPA DEJA SU GAS',t-6.8,'#ff3b30');
  PIPE.forEach((L,i)=>{const pts=routeS(S,L,14);const u=ease(clamp((t-6.9-i*.12)/.8,0,1));const red=clamp((t-8)/.3,0,1);a+=trailV(pts,u,red>0?'#ff3b30':'#38d6ff',7,red>0?'14 10':'',1);
   if(red>0){const m=pts[Math.floor(pts.length/2)];a+=`<g transform="translate(${m[0]},${m[1]}) scale(${back(red)})" stroke="#ff2d2d" stroke-width="10" stroke-linecap="round"><circle r="26" fill="#000" fill-opacity=".6" stroke="#fff" stroke-width="3"/><path d="M-13 -13 L13 13 M13 -13 L-13 13"/></g>`;}});
  a+=stickerV(1180,950,'SIN CLIENTES… Y SIN PROVEEDORES',t-8.6,48,-2);
  g+=`<g opacity="${oA}">${a}</g>`;}
 if(oB>0){let a='';const q=S([127,40]);
  a+=wallRing(S,[127.2,40.1],150,t,t-12.2);a+=sh(q[0],q[1]+40,'COREA DEL NORTE',44,clamp((t-12)/.4,0,1),'middle',900,'#fff',3)+flagCirc(q[0],q[1]-50,42,'kp',t-12);
  a+=countryNames(S,[['CHINA',[121,42.5],36],['COREA DEL SUR',[128,36.2],28],['JAPÓN',[138.5,36.5],34],['RUSIA',[133,45.3],30]],clamp((t-12.3)/.4,0,1));
  a+=stickerV(960,150,'AISLADA DESDE 1953',t-12.8,62,-3)+stampV(1480,880,'SANCIONES ONU',t-14.2,'#ff2d2d',-8,46)+boxL(60,880,'POR SUS BOMBAS ATÓMICAS',t-14.8,'#ffd60a');
  g+=`<g opacity="${oB}">${a}</g>`;}
 if(oC>0){let a='';const q=S([54,32.5]);
  a+=sh(q[0],q[1]+40,'IRÁN',60,clamp((t-19)/.4,0,1),'middle',900,'#fff',6)+flagCirc(q[0],q[1]-60,42,'ir',t-19);
  a+=countryNames(S,[['IRAK',[43.5,33],30],['ARABIA SAUDÍ',[45,24],30],['AFGANISTÁN',[66,34],26],['PAKISTÁN',[69,28.5],26],['TURQUÍA',[35,39],28]],clamp((t-19.2)/.4,0,1));
  a+=stickerV(960,150,'CASTIGADO DESDE 1979',t-19.5,62,-3);
  const pts=routeS(S,[[56.3,27.1],[56.5,26.4],[58,25.4],[62,23.8]],12);a+=trailV(pts,ease(clamp((t-20.8)/1,0,1)),'#111',8,'',0)+trailV(pts,ease(clamp((t-20.8)/1,0,1)),'#ffb000',5,'12 8',1);
  {const e=t-21.9;if(e>0){const m=S([58.6,25.1]);a+=`<g transform="translate(${m[0]},${m[1]}) scale(${back(clamp(e/.3,0,1))})" stroke="#ff2d2d" stroke-width="12" stroke-linecap="round"><circle r="34" fill="#000" fill-opacity=".6" stroke="#fff" stroke-width="3"/><path d="M-16 -16 L16 16 M16 -16 L-16 16"/></g>`;}}
  a+=boxL(60,880,'NO PUEDE VENDER SU PETRÓLEO',t-22.2,'#ffb000');
  g+=`<g opacity="${oC}">${a}</g>`;}
 if(oD>0){let a='';const q=S([103,34]);
  a+=sh(q[0],q[1]+40,'CHINA',70,clamp((t-26)/.4,0,1),'middle',900,'#fff',8)+flagCirc(q[0],q[1]-70,44,'cn',t-26);
  a+=`<g opacity="${1-clamp((t-28)/.3,0,1)}">${stickerV(960,150,'LA FÁBRICA DEL MUNDO',t-26.3,62,-3)}</g>`;
  BASES.forEach((ll,i)=>{const e=t-27.8-i*.2;if(e<=0)return;const p=S(ll);const ph=(t*.8+i*.3)%1;a+=`<circle cx="${p[0]}" cy="${p[1]}" r="${20+ph*50}" fill="none" stroke="#4da3ff" stroke-width="4" opacity="${(1-ph)*.8}"/>`+flagCirc(p[0],p[1],20,'us',e);});
  a+=boxL(60,820,'RODEADA DE BASES DE EE. UU.',t-28.2,'#4da3ff');
  a+=chip(1500,300,t-29.6,1.3)+boxL(60,920,'LE CORTAN LOS CHIPS',t-30,'#ff3b30');
  a+=stickerV(960,150,'SU GRAN RIVAL DEL SIGLO',t-31.2,58,-3);
  g+=`<g opacity="${oD}">${a}</g>`;}
 if(oE>0){let a='';
  CRK.forEach(([n,code,col,lab,,ll],i)=>{const q=S(ll);const e=t-33.8-i*.15;a+=sh(q[0],q[1]+(i==3?62:40),lab,i==3?24:34,clamp(e/.3,0,1),'middle',900,'#fff',3);});
  [[1,'CASTIGADO'],[2,'CASTIGADO'],[3,'CASTIGADO']].forEach(([i,s],j)=>{const q=S(CRK[i][5]);a+=stampV(q[0]+(i==3?110:0),q[1]-(i==3?50:60),s,t-34.6-j*.3,'#ff2d2d',-10,i==3?24:34);});
  {const q=S(CRK[0][5]);a+=stampV(q[0],q[1]+110,'EL GIGANTE',t-35.6,'#ffd60a',-6,38);}
  const pr=[[0,1],[0,2],[1,3],[1,2],[0,3]];pr.forEach(([i,j],k)=>{const A=S(CRK[i][5]),B=S(CRK[j][5]);const M=[(A[0]+B[0])/2,Math.min(A[1],B[1])-120];a+=trailV(bez(A,M,B,50),ease(clamp((t-36.4-k*.15)/.8,0,1)),'#ffd60a',5,'12 9',1);});
  a+=stickerV(960,990,'CADA UNO TIENE ALGO QUE EL OTRO NECESITA',t-37,44,-2);
  g+=`<g opacity="${oE}">${a}</g>`;}
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/rw_day.jpg']);
