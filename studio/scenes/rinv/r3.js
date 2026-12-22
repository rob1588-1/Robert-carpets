// RUSIA INVENCIBLE parte 3: por que -> tamano (retroceder sin perder) -> 11 husos, distancias -> vias de tren mas anchas -> barro dos veces al ano, invierno -> mongoles 1237 sobre rios congelados -> arsenal nuclear
const D=33;
const K=[[0,34,55,.7],[1.2,34,55,.7],[3.4,100,60,.15],[9.4,100,60,.15],[10.8,24.3,52.6,3.1],[15.6,24.3,52.6,3.2],[16.8,36,54,.75],[19.4,36,54,.75],[20.6,42,55.2,1.25],[27.4,42,55.4,1.3],[28.8,98,59,.17],[33,98,59,.175]];
const VOLGA=[[48.0,46.35],[44.5,48.7],[46.0,51.5],[50.1,53.2],[49.1,55.8],[47.2,56.1],[44.0,56.3],[41.0,57.5],[39.9,57.6],[38.3,57.4],[35.9,56.86]];
const OKA=[[44.0,56.3],[42.05,55.57],[41.1,54.9],[39.7,54.63],[38.77,55.1],[37.4,54.9],[36.25,54.5]];
const MONG=[[[49.4,55.2],[46.5,54.6],[43.4,54.5],[41.1,54.9],[39.9,54.62]],[[39.7,54.63],[38.77,55.1],[37.7,55.6]],[[39.9,54.7],[40.4,55.6],[40.4,56.13]]];
const RAIL=[[19.5,52.25],[21.0,52.23],[22.6,52.12],[23.69,52.08],[25.2,52.6],[26.4,53.3],[27.56,53.9]];
const NUKE=[[[45.6,52.1],'Saratov'],[[59.6,51.0],'Dombarovski'],[[89.6,56.3],'Uzhur'],[[84.9,56.6],'Tomsk'],[[57.9,56.9],'Nizhni Taguil'],[[43.3,68.9],'Gadzhievo'],[[158.6,52.9],'Vilyuchinsk'],[[38.4,57.7],'Teykovo'],[[66.0,57.2],'Yasny']];
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=baseEu(z,.38,1);
 const oR=clamp((t-1.6)/1,0,1)*(1-winE(t,9.8,16.8,.6,.6))+(t>27.6?clamp((t-27.6)/.8,0,1)*.0:0);
 M+=`<path d="${CP('Russia')}" fill="#ff3b3b" opacity="${.32*clamp((t-1.6)/1,0,1)}"/>`;
 // husos horarios
 const oH=winE(t,5.8,10.0,.4,.6);if(oH>0){let B='';for(let i=0;i<11;i++){const x0=P([19.6+i*15.1,0])[0],x1=P([Math.min(179.9,19.6+(i+1)*15.1),0])[0];const k=clamp((t-6.0-i*.13)/.25,0,1);if(i%2==0)B+=`<rect x="${x0}" y="${P([0,82])[1]}" width="${x1-x0}" height="${P([0,40])[1]-P([0,82])[1]}" fill="#fff" opacity="${.32*k}"/>`;}
  M+=`<defs><clipPath id="ruC"><path d="${CP('Russia')}"/></clipPath></defs><g clip-path="url(#ruC)" opacity="${oH}">${B}</g>`;}
 // barro y nieve
 const mud=winE(t,16.8,18.6,.5,.4);M+=landTint('#5a3a17',.42*mud,'multiply')+landTint('#7a5228',.18*mud);
 const sn=winE(t,18.4,28.0,.6,.8);M+=landTint('#eef6ff',.55*sn)+landTint('#9cc6ff',.16*sn,'multiply');
 // rios congelados
 const oV=winE(t,20.0,28.0,.5,.6);if(oV>0){const d1='M'+VOLGA.map(p=>P(p).join(' ')).join('L'),d2='M'+OKA.map(p=>P(p).join(' ')).join('L');M+=`<g opacity="${oV}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d1} ${d2}" stroke="#0b3c7a" stroke-width="${11/z}"/><path d="${d1} ${d2}" stroke="#d9f3ff" stroke-width="${6/z}"/></g>`;}
 g+=`<g transform="${camT(c)}">${M}</g>`;
 if(t>1.6&&t<5.6)g+=`<g transform="${camT(c)}">${traceV(CP('Russia'),'#ff4d4d',ease(clamp((t-1.8)/2.4,0,1)),winE(t,1.6,5.6,.2,.4),0)}</g>`;
 // nombres
 const far=z<.3;
 if(far&&t<10)g+=namesE(S,[['RUSIA',[100,62.5],64],['CHINA',[103,36],30],['MONGOLIA',[103,46.5],26],['KAZAJISTÁN',[67,48],24]],clamp((t-2.4)/.6,0,1));
 if(far&&t>28.6)g+=namesE(S,[['RUSIA',[100,63.5],64],['CHINA',[103,36],30],['MONGOLIA',[103,46.5],26]],clamp((t-28.8)/.6,0,1));
 g+=cityV(S,[37.62,55.75],'MOSCÚ',far?24:30,(t<10||t>16)?1:0,far?-12:14,-12,far?'end':'start');
 // 1) la pregunta
 g+=`<g opacity="${1-clamp((t-3.0)/.3,0,1)}">${bigT(540,820,['¿POR QUÉ NADIE','PUEDE CON RUSIA?'],t-.15,[84,84],['#fff','#ffd60a'])}</g>`;
 // 2) retroceder sin perder
 if(t>3.4&&t<6.2){const o=winE(t,3.4,6.2,.2,.3);g+=`<g opacity="${o}">${stickerV(540,330,'PUEDE RETROCEDER SIN PERDER',t-3.5,42,0)}</g>`;
  [[[38,55.4],[62,57.2],[88,56.4]],[[40,51.5],[63,54.6],[85,53.4]]].forEach((r,i)=>{const pts=routeS(S,r,12);const u=ease(clamp((t-3.7-i*.2)/1.6,0,1));g+=`<g opacity="${o}">${trailV(pts,u,'#ffffff',6,'',1)}${head(pts,u,'#ffffff',1)}</g>`;});}
 // 3) husos y distancias
 if(oH>0){for(let i=0;i<11;i++){const q=S([Math.min(176,19.6+(i+.5)*15.1),73.5]);const k=clamp((t-6.0-i*.13)/.25,0,1);if(k>0)g+=`<g opacity="${oH*k}"><circle cx="${q[0]}" cy="${q[1]}" r="22" fill="#ffd60a" stroke="#000" stroke-width="3"/><text x="${q[0]}" y="${q[1]+9}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="26">${i+1}</text></g>`;}
  g+=`<g opacity="${oH}">${stickerV(540,330,'11 HUSOS HORARIOS',t-6.0,58,0)}</g>`;}
 if(t>7.6&&t<10.2){const o=winE(t,7.6,10.2,.2,.4);const pts=routeS(S,[[37.62,55.75],[49.1,55.8],[60.6,56.8],[73.4,55.0],[82.9,55.0],[104.3,52.3],[113.5,52.0],[127.5,50.3],[135.1,48.5],[131.9,43.1]],10);const u=ease(clamp((t-7.8)/1.6,0,1));
  g+=`<g opacity="${o}">${trailV(pts,u,'#ff4d4d',6,'14 8',1)}${cityV(S,[131.9,43.1],'VLADIVOSTOK',22,clamp((t-9.2)/.3,0,1),-12,26,'end')}${bigNum(1330,'9.289 KM','DE MOSCÚ AL PACÍFICO EN TREN',t-8.2,'#fff',120)}</g>`;}
 // 4) vias de tren
 if(t>10.6&&t<16.2){const o=winE(t,10.6,16.2,.3,.4);const pts=routeS(S,RAIL,16);const bx=S([23.69,52.08])[0];let R='',L1='',L2='';
  for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1;const nx=-dy/n,ny=dx/n;const w=pts[i][0]<bx?9:13;L1+=(i?'L':'M')+(pts[i][0]+nx*w).toFixed(1)+' '+(pts[i][1]+ny*w).toFixed(1);L2+=(i?'L':'M')+(pts[i][0]-nx*w).toFixed(1)+' '+(pts[i][1]-ny*w).toFixed(1);if(i%2==0)R+=`<line x1="${pts[i][0]+nx*(w+6)}" y1="${pts[i][1]+ny*(w+6)}" x2="${pts[i][0]-nx*(w+6)}" y2="${pts[i][1]-ny*(w+6)}" stroke="#5a3d22" stroke-width="5"/>`;}
  const u=ease(clamp((t-10.9)/1.4,0,1));const cw=1080*u;
  g+=`<defs><clipPath id="rlC"><rect x="0" y="0" width="${cw}" height="1920"/></clipPath></defs><g opacity="${o}" clip-path="url(#rlC)">${R}<path d="${L1} ${L2}" fill="none" stroke="#000" stroke-width="7" opacity=".5"/><path d="${L1} ${L2}" fill="none" stroke="#d8dde3" stroke-width="4"/></g>`;
  const bq=S([23.69,52.08]);g+=`<g opacity="${o*clamp((t-11.6)/.3,0,1)}"><line x1="${bq[0]}" y1="${bq[1]-160}" x2="${bq[0]}" y2="${bq[1]+160}" stroke="#ffd60a" stroke-width="5" stroke-dasharray="14 9"/></g>`;
  g+=namesE(S,[['POLONIA',[20.6,51.2],40],['BIELORRUSIA',[26.6,52.3],40]],o);g+=cityV(S,[21.0,52.23],'VARSOVIA',26,o,0,-28,'middle')+cityV(S,[27.56,53.9],'MINSK',26,o,0,-28,'middle')+cityV(S,[23.69,52.08],'BREST',26,o*clamp((t-11.6)/.3,0,1),14,52);
  g+=`<g opacity="${o}">${stickerV(540,330,'VÍAS MÁS ANCHAS',t-10.8,58,0)}${t>11.9?stickerV(300,1250,'EUROPA 1.435 MM',t-12.0,34,0,'#fff','#000')+stickerV(790,1250,'RUSIA 1.520 MM',t-12.4,34,0,'#d52b1e','#fff'):''}${t>13.6?stickerV(540,1420,'LOS ALEMANES TUVIERON QUE CAMBIARLAS',t-13.7,30,0,'#6b6f74','#fff'):''}</g>`;}
 // 5) barro dos veces al ano, invierno
 g+=rainV(t,winE(t,16.6,18.6,.4,.4));
 if(t>16.8&&t<18.8)g+=`<g opacity="${winE(t,16.8,18.8,.2,.3)}">${stickerV(540,330,'BARRO DOS VECES AL AÑO',t-16.9,46,0,'#7a5228','#fff')}${stickerV(540,1400,'PRIMAVERA Y OTOÑO',t-17.4,42,0)}</g>`;
 g+=snowV(t,winE(t,18.4,28.0,.6,.8));
 if(t>18.6&&t<20.6)g+=`<g opacity="${winE(t,18.6,20.6,.2,.3)}">${stickerV(540,330,'Y EL INVIERNO HACE EL RESTO',t-18.7,44,0,'#e8f6ff','#0b1d4a')}</g>`;
 // 6) mongoles 1237
 if(t>20.6&&t<28.2){const o=winE(t,20.6,28.2,.3,.5);
  g+=`<g opacity="${o}">${stampV(540,1400,'1237',t-20.8,'#ffd60a',0,96)}${stickerV(540,330,'LOS MONGOLES',t-21.0,60,0,'#8a5a1a','#fff')}${t>23.6?stickerV(540,430,'SOBRE LOS RÍOS CONGELADOS',t-23.7,40,0,'#e8f6ff','#0b1d4a'):''}</g>`;
  [['VOLGA',[46.9,51.3]],['OKA',[41.2,55.2]]].forEach(([n,ll])=>{const q=S(ll);g+=sh(q[0]+18,q[1],n,26,oV,'start',900,'#d9f3ff',2);});
  g+=cityV(S,[39.7,54.63],'RIAZÁN',26,o,14,30)+cityV(S,[40.4,56.13],'VLADÍMIR',26,o,14,-14);
  MONG.forEach((r,i)=>{const t0=[21.4,24.4,25.2][i];const pts=routeS(S,r,14);const u=ease(clamp((t-t0)/2.4,0,1));g+=`<g opacity="${o}">${armyBand(pts,u,22,16,'#c98a2e')}</g>`;if(u>0){const [p,a]=headOf(pts,Math.max(.03,u));const dir=Math.cos(a*Math.PI/180)<0?-1:1;for(let k=0;k<3;k++)g+=riderV(p[0]-dir*(30+k*34),p[1]+(k%2?24:-30),.9,dir,t+k,o);}});
  if(t>24.2){const q=S([39.7,54.63]);g+=fireV(q[0],q[1],t,clamp((t-24.2)/.4,0,1)*o,.6);}
  if(t>26.2){const q=S([37.62,55.75]);g+=fireV(q[0],q[1],t,clamp((t-26.2)/.4,0,1)*o,.5);}}
 // 7) arsenal nuclear
 if(t>28.6){const o=clamp((t-28.6)/.4,0,1);NUKE.forEach(([ll],i)=>{const q=S(ll);const k=back(clamp((t-29.4-i*.12)/.35,0,1));if(k>0)g+=`<g transform="translate(${q[0]},${q[1]}) scale(${k})"><circle r="20" fill="#ffd60a" stroke="#000" stroke-width="3"/><circle r="4" fill="#000"/>${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M7 -4 L16 -10 A18 18 0 0 1 16 10 L7 4Z" fill="#000"/>`).join('')}</g>`;});
  g+=stickerV(540,330,'EL MAYOR ARSENAL NUCLEAR',t-28.8,46,0,'#c8102e','#fff')+bigNum(1330,'≈5.500','OJIVAS NUCLEARES',t-30.0,'#ffd60a',140);}
 g+=vignette();g+=flashV(t,20.8,.45,.25)+flashV(t,28.8,.5,.3);
 return shakeW(g,t,[[20.8,10],[28.8,14]]);});
whenReady(['assets/eurasia_day.jpg','assets/ruse_day.jpg']);
