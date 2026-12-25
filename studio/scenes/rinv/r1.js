// RUSIA INVENCIBLE parte 1: el problema (llanura abierta, sin montanas ni mares) -> casi 800 anos nadie la conquista -> 1812 Napoleon 600.000 -> tierra quemada -> Moscu vacia y en llamas -> invierno, -400.000
const D=30;
const K=[[0,25.5,54,.62],[5.6,25.5,54,.62],[9.4,27,54.5,.7],[10.6,28,54.8,.82],[15.2,31,55,.9],[16.4,37.4,55.7,2.3],[19.4,37.4,55.7,2.4],[20.6,31,54.8,.9],[30,31,54.8,.92]];
const PLAIN=[[-1.5,48.8],[3,51],[8,53.4],[13,54.3],[19,54.8],[25,56.4],[31,57.6],[39,57.8],[44,55.6],[41,52.6],[33,51.6],[25,50.8],[18,50.6],[13,51],[8,50.6],[3,49.2],[-1.5,48]];
const INV=[[[-3,50.6],[8,52.6],[22,53.2],[34,55.4]],[[4,55.5],[14,55.2],[24,55.8],[34,56.6]],[[6,49.8],[15,51.6],[26,52.6],[35,54.6]]];
const ADV=[[2.35,48.86],[8,50.5],[14,52],[20,53.6],[23.9,54.9],[25.3,54.7],[28.2,55.0],[30.2,55.2],[32.05,54.78],[34.3,55.2],[35.8,55.52],[37.62,55.75]];
const RET=[[37.62,55.75],[36.6,55.05],[34.5,54.9],[32.05,54.78],[30.2,54.5],[28.5,54.3],[25.3,54.7],[23.9,54.9]];
const FIRES=[[[25.3,54.7],12.9],[[30.2,55.2],13.6],[[32.05,54.78],14.2],[[35.8,55.52],14.9]];
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=baseEu(z,.38);
 // llanura abierta
 const oP=winE(t,1.8,9.6,.6,.6);if(oP>0){const d='M'+PLAIN.map(p=>P(p).join(' ')).join('L')+'Z';M+=`<path d="${d}" fill="#ffd60a" opacity="${.28*oP}"/><path d="${d}" fill="none" stroke="#ffd60a" stroke-width="${4/z}" stroke-dasharray="${14/z} ${9/z}" opacity="${oP}"/>`;}
 // Rusia y Francia
 M+=`<path d="${CP('Russia')}" fill="#ff3b3b" opacity="${.32*winE(t,5.8,9.8,.5,.6)}"/>`;
 M+=flagFill('France','fr',winE(t,9.6,16,.5,.5)*.55);
 // nieve y frio sobre la tierra
 const sn=clamp((t-19.8)/2.2,0,1);M+=landTint('#eef6ff',.62*sn)+landTint('#9cc6ff',.18*sn,'multiply');
 g+=`<g transform="${camT(c)}">${M}</g>`;
 if(t>0.4&&t<5.4)g+=`<g transform="${camT(c)}">${traceV(CP('Russia'),'#ff4d4d',ease(clamp((t-.4)/2.0,0,1)),winE(t,.4,5.4,.2,.4),.0)}</g>`;
 if(t>5.8&&t<6.9)g+=`<g transform="${camT(c)}">${zapV(CP('Russia'),'#ff8080',t,winE(t,5.8,6.9,.15,.4),10,.035,.05,4,z)}</g>`;
 // nombres
 const oN=clamp((t-.2)/.5,0,1)*(z<1.5?1:0);
 g+=namesE(S,[['FRANCIA',[2.5,47],34],['ALEMANIA',[10.4,51.2],30],['POLONIA',[19.3,52.1],28],['BIELORRUSIA',[28,53.4],24],['UCRANIA',[31,49],30],['RUSIA',[37,58.8],56],['MAR BÁLTICO',[19.2,57.6],22,'#cfe3ff'],['MAR NEGRO',[34,43.4],24,'#cfe3ff']],oN);
 g+=cityV(S,[37.62,55.75],'MOSCÚ',z>1.5?44:30,clamp((t-.6)/.4,0,1),z>1.5?16:-14,-14,z>1.5?'start':'end');
 g+=cityV(S,[2.35,48.86],'PARÍS',26,winE(t,9.6,13,.3,.4),-14,-14,'end');
 // montanas lejos de la llanura
 const oM=winE(t,2.6,9.4,.4,.4);if(oM>0)[['ALPES',[10,46.4]],['CÁRPATOS',[24.5,47.6]]].forEach(([n,ll])=>{const q=S(ll);g+=`<g opacity="${oM}"><path d="M${q[0]-34} ${q[1]+12} L${q[0]-14} ${q[1]-22} L${q[0]+4} ${q[1]+12}Z M${q[0]-6} ${q[1]+12} L${q[0]+16} ${q[1]-30} L${q[0]+38} ${q[1]+12}Z" fill="#8d7b63" stroke="#fff" stroke-width="3"/><path d="M${q[0]+10} ${q[1]-18} L${q[0]+16} ${q[1]-30} L${q[0]+22} ${q[1]-18}Z" fill="#fff"/></g>`+sh(q[0]+2,q[1]+48,n,24,oM,'middle',900,'#fff',2);});
 // 1) el problema
 g+=`<g opacity="${1-clamp((t-5.4)/.3,0,1)}">${stickerV(540,330,'SIN MONTAÑAS NI MARES',t-.5,52,0)}</g>`;
 if(t>2.4&&t<5.6){const q=S([22,55.9]);g+=sh(q[0],q[1],'LLANURA ABIERTA',40,winE(t,2.4,5.6,.3,.3),'middle',900,'#ffd60a',3);}
 if(t>3.2&&t<5.8){const o=winE(t,3.2,5.8,.2,.4);let A='';INV.forEach((r,i)=>{const pts=routeS(S,r,14);const u=ease(clamp((t-3.3-i*.25)/1.4,0,1));A+=trailV(pts,u,'#ffffff',7,'',1)+head(pts,u,'#ffffff',1.1);});g+=`<g opacity="${o}">${A}</g>`;
  g+=`<g opacity="${o}">${stickerV(540,1400,'PERFECTA PARA INVADIR',t-3.6,46,0,'#c8102e','#fff')}</g>`;}
 // 2) casi 800 anos nadie la conquista
 if(t>5.6&&t<9.8){const o=winE(t,5.6,9.8,.2,.4);g+=`<g opacity="${o}">${stickerV(540,330,'NADIE HA PODIDO CONQUISTARLA',t-6.6,44,0,'#c8102e','#fff')}${bigNum(1330,'800 AÑOS','CASI OCHO SIGLOS SIN SER CONQUISTADA',t-5.8,'#ffd60a',140)}</g>`;}
 // 3) 1812 Napoleon
 if(t>9.6){const o=t<19.8?clamp((t-9.6)/.3,0,1):1-.45*clamp((t-19.8)/.8,0,1);
  // marcha desde Paris y avance (franja que adelgaza)
  const pts=routeS(S,ADV,12);const u=t<12.4?.36*ease(clamp((t-9.9)/2.2,0,1)):.36+.64*ease(clamp((t-12.4)/4.4,0,1));
  g+=`<g opacity="${o}">${armyBand(pts,u,46,20,'#2f6bff')}</g>`;
  // rusos que retroceden delante
  if(t>11.8&&t<16.6){const [p]=headOf(pts,Math.min(1,u+.1));const [p2]=headOf(pts,Math.min(1,u+.17));const a2=winE(t,11.8,16.6,.3,.4)*o;g+=unitV(p[0]+10,p[1]-50,'rui',t-11.9,1.2)+unitV(p2[0]+16,p2[1]+46,'rui',t-12.1,1.2);}
  {const [p]=headOf(pts,Math.max(.02,u));if(t<16.2)g+=unitV(p[0]-30,p[1]-50,'fr',t-10.4,1.1);}
  FIRES.forEach(([ll,t0])=>{if(t>t0){const q=S(ll);g+=fireV(q[0],q[1],t,clamp((t-t0)/.4,0,1)*o*(1-clamp((t-19.6)/.8,0,1)),.45);}});
  g+=`<g opacity="${1-clamp((t-12.3)/.3,0,1)}">${stampV(540,1400,'1812',t-9.8,'#ffd60a',0,96)}${stickerV(540,330,'NAPOLEÓN: +600.000 SOLDADOS',t-10.5,42,0,'#2f6bff','#fff')}</g>`;
  if(t>12.5&&t<15.6)g+=`<g opacity="${winE(t,12.5,15.6,.2,.3)}">${stickerV(540,330,'QUEMABAN TODO A SU PASO',t-12.6,46,0,'#ff6a00','#fff')}</g>`;
  // Moscu vacia y en llamas
  if(t>15.6){const q=S([37.62,55.75]);const of=winE(t,15.8,20.6,.5,.6);g+=fireV(q[0],q[1]+10,t,of,1.3);
   g+=`<g opacity="${winE(t,16.0,20.2,.3,.3)}">${stickerV(540,330,'VACÍA Y EN LLAMAS',t-16.2,56,0,'#ff6a00','#fff')}${t>17.8?stickerV(540,1400,'NADIE VINO A RENDIRSE',t-17.9,46,0):''}</g>`;}}
 // 4) invierno: retirada que se adelgaza
 if(t>19.8){const o=clamp((t-19.8)/.4,0,1);const pts=routeS(S,RET,12);const u=ease(clamp((t-20.8)/4.2,0,1));
  g+=`<g opacity="${o}">${armyBand(pts,u,20,5,'#0b1d4a')}</g>`;
  g+=stickerV(540,330,'LLEGA EL INVIERNO',t-20.0,58,0,'#e8f6ff','#0b1d4a');
  const n=Math.round(400000*ease(clamp((t-22.4)/2.0,0,1))/1000)*1000;g+=bigNum(1330,'-'+n.toLocaleString('es-ES').replace(/,/g,'.'),'HOMBRES PERDIDOS',t-22.2,'#ff4d4d',130);}
 g+=snowV(t,clamp((t-19.8)/1.2,0,1));
 g+=vignette();g+=flashV(t,9.8,.4,.25)+flashV(t,19.9,.5,.3);
 return shakeW(g,t,[[9.8,10],[16.0,12]]);});
whenReady(['assets/eurasia_day.jpg']);
