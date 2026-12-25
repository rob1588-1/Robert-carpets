// RUSIA INVENCIBLE parte 2: 129 anos despues Hitler -> 1941, +3 millones -> avanza rapido -> lluvias de otoño, barro, tanques se hunden -> ~30 km de Moscu -> -30 °C -> motores congelados, sin ropa de invierno -> contraataque sovietico
const D=31;
const K=[[0,27,54,.66],[8.6,28,54.5,.7],[10.0,33.5,55.2,1.35],[13.4,34,55.3,1.4],[14.8,37.3,55.8,3.2],[18.2,37.3,55.8,3.3],[19.4,36.2,55.8,2.3],[24.6,36.2,55.8,2.4],[25.8,31,54.8,.78],[31,31,54.8,.8]];
const SU=['Russia','Ukraine','Belarus','Moldova','Lithuania','Latvia','Estonia','Kazakhstan','Georgia','Armenia','Azerbaijan'].filter(n=>byName[n]);
const ARM=[[[21.5,55.0],[24.5,56.6],[27.4,57.6],[29.4,58.9],[30.3,59.6]],[[23.7,52.1],[27.56,53.9],[30.2,55.2],[32.05,54.78],[34.6,55.3],[36.6,55.8],[37.15,55.92]],[[24.0,50.3],[27.2,50.4],[30.5,50.45],[34.5,49.6],[37.8,47.4]]];
const CTR=[[[38.8,57.0],[35.6,56.8],[32.4,56.4]],[[38.2,55.6],[35.0,55.0],[31.8,54.6]],[[38.8,54.2],[35.6,53.6],[32.4,53.2]]];
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=baseEu(z,.38);
 M+=SU.map(n=>`<path d="${CP(n)}" fill="#d52b1e" opacity="${.30*clamp((t-.6)/.8,0,1)*(z>2?.35:1)*(1-.8*clamp((t-17.6)/1.8,0,1))}"/>`).join('');
 const mud=winE(t,9.6,17.4,1.2,1.4);M+=landTint('#5a3a17',.42*mud,'multiply')+landTint('#7a5228',.18*mud);
 const sn=clamp((t-17.6)/1.8,0,1);M+=landTint('#eef6ff',.62*sn)+landTint('#9cc6ff',.18*sn,'multiply');
 // anillo de 30 km alrededor de Moscu
 const oR=winE(t,14.6,19.0,.4,.5);if(oR>0){const a=P([37.62,55.75]),b=P([37.62,56.02]);const r=Math.abs(a[1]-b[1]);M+=`<circle cx="${a[0]}" cy="${a[1]}" r="${r}" fill="#ffd60a" fill-opacity=".10" stroke="#ffd60a" stroke-width="${4/z}" stroke-dasharray="${10/z} ${7/z}" opacity="${oR}"/>`;}
 g+=`<g transform="${camT(c)}">${M}</g>`;
 if(t>.6&&t<1.8)g+=`<g transform="${camT(c)}">${SU.slice(0,3).map((n,i)=>zapV(CP(n),'#ff8080',t,winE(t,.6,1.8,.15,.4),8,.035,.05,i+2,z)).join('')}</g>`;
 const oN=clamp((t-.2)/.5,0,1)*(z<1.5?1:0);
 g+=namesE(S,[['ALEMANIA',[11,51.5],30],['POLONIA',[19.3,52.1],28],['UNIÓN SOVIÉTICA',[38,58.2],40],['UCRANIA',[31,49],30],['MAR BÁLTICO',[19.2,57.6],22,'#cfe3ff'],['MAR NEGRO',[34,43.4],24,'#cfe3ff']],oN);
 g+=cityV(S,[37.62,55.75],'MOSCÚ',z>2.5?48:30,clamp((t-.6)/.4,0,1),16,-16);
 if(z<1.5)g+=cityV(S,[30.3,59.94],'LENINGRADO',22,clamp((t-4)/.4,0,1),14,-12)+cityV(S,[30.52,50.45],'KIEV',22,clamp((t-4.4)/.4,0,1),14,-12);
 {const q=S([38,58.2]);if(z<1.5)g+=flagCirc(q[0],q[1]-80,42,'su',t-.8);}
 // 1) 1941
 g+=`<g opacity="${1-clamp((t-3.4)/.3,0,1)}">${stampV(540,1390,'1941',t-.3,'#ffd60a',0,96)}${stickerV(540,330,'129 AÑOS DESPUÉS',t-.5,56,0)}</g>`;
 // 2) la invasion: tres flechas alemanas
 const prog=t<9.6?.80*ease(clamp((t-3.6)/5.8,0,1)):.80+.20*ease(clamp((t-13.6)/1.6,0,1));
 const ret=clamp((t-26.4)/3,0,1);
 if(t>3.4){const o=clamp((t-3.4)/.4,0,1)*(1-.5*ret);ARM.forEach((r,i)=>{const pts=routeS(S,r,12);const u=Math.max(.02,(i==1?prog:Math.min(prog,.92))*(1-.35*ret));g+=`<g opacity="${o}">${armyBand(pts,u,30,18,'#6b6f74')}</g>`;
   const [p,a]=headOf(pts,u);const sink=winE(t,11.2,15.0,.8,.6),fr=clamp((t-20.6)/1.2,0,1);const ts=z>2.5?.9:z>1.7?1.25:z>1.2?.75:.5;
   if(z<2.6)for(let k=0;k<2;k++)g+=`<g opacity="${o}">${tankTop(p[0]-(28+k*52)*Math.cos(a*Math.PI/180)+(k?18:-18),p[1]-(28+k*52)*Math.sin(a*Math.PI/180)+(k?20:-20),ts,a+Math.sin(t*20+k)*sink*6,{mark:crossMark,sink,frost:fr})}</g>`;
   if(z<1.5)g+=unitV(p[0]+(i==2?40:-10),p[1]+(i==0?-46:44),'dn',t-3.8-i*.2,.8,fr);});}
 if(t>3.6&&t<9.8){const o=winE(t,3.6,9.8,.2,.4);g+=`<g opacity="${o}">${stickerV(540,330,'CONTRA LA UNIÓN SOVIÉTICA',t-3.8,46,0,'#d52b1e','#fff')}${bigNum(1330,'+3.000.000','SOLDADOS',t-4.4,'#fff',130)}</g>`;}
 // 3) barro
 g+=rainV(t,winE(t,9.6,14.6,.6,.8));
 if(t>9.8&&t<14.6)g+=`<g opacity="${winE(t,9.8,14.6,.2,.3)}">${stickerV(540,330,'UN MAR DE BARRO',t-10.0,58,0,'#7a5228','#fff')}${t>11.8?stickerV(540,1400,'LOS TANQUES SE HUNDÍAN',t-11.9,46,0):''}</g>`;
 // 4) a 30 km de Moscu
 if(t>14.8&&t<18.8){const o=winE(t,14.8,18.8,.3,.4);const a=S([37.62,55.75]),b=S([37.62,56.02]);const r=Math.abs(a[1]-b[1]);
  g+=`<g opacity="${o}"><line x1="${a[0]}" y1="${a[1]}" x2="${a[0]+r*.71}" y2="${a[1]+r*.71}" stroke="#ffd60a" stroke-width="5"/>${sh(a[0]+r*.71+14,a[1]+r*.71+40,'30 KM',52,1,'start',900,'#ffd60a',3)}${stickerV(540,330,'A 30 KM DE MOSCÚ',t-15.0,58,0,'#c8102e','#fff')}</g>`;
  const pts=routeS(S,ARM[1],12);const [p,an]=headOf(pts,prog);g+=`<g opacity="${o}">${tankTop(p[0]-40,p[1]-26,1.1,an,{mark:crossMark})}${tankTop(p[0]-90,p[1]+30,1.1,an,{mark:crossMark})}</g>`;}
 // 5) frio
 g+=snowV(t,clamp((t-17.6)/1.2,0,1));
 if(t>18.4&&t<24.8){const o=winE(t,18.4,24.8,.3,.4);g+=`<g opacity="${o}">${thermoV(260,1240,'-30 °C',t-18.6)}</g>`;
  if(t>18.6&&t<21.2)g+=`<g opacity="${winE(t,18.6,21.2,.2,.3)}">${stickerV(540,330,'MÁS DE 30 BAJO CERO',t-18.7,52,0,'#e8f6ff','#0b1d4a')}</g>`;
  if(t>21.2)g+=`<g opacity="${winE(t,21.2,24.8,.2,.3)}">${stickerV(540,330,'MOTORES CONGELADOS',t-21.3,54,0,'#e8f6ff','#0b1d4a')}${t>22.8?stickerV(540,430,'SIN ROPA DE INVIERNO',t-22.9,44,0,'#fff','#000'):''}</g>`;}
 // 6) contraataque sovietico
 if(t>25.6){const o=clamp((t-25.6)/.4,0,1);CTR.forEach((r,i)=>{const pts=routeS(S,r,12);const u=ease(clamp((t-26.2-i*.25)/2.2,0,1));g+=`<g opacity="${o}">${armyBand(pts,u,34,22,'#e8231a')}</g>`;const [p]=headOf(pts,Math.max(.05,u));g+=unitV(p[0]+20,p[1]-44,'su',t-26.4-i*.2,.9);});
  g+=stampV(540,1390,'DICIEMBRE 1941',t-26.0,'#ffd60a',0,74)+stickerV(540,330,'CONTRAATAQUE SOVIÉTICO',t-26.2,48,0,'#d52b1e','#fff');}
 g+=vignette();g+=flashV(t,.3,.4,.25)+flashV(t,17.7,.45,.3)+flashV(t,26.0,.45,.25);
 return shakeW(g,t,[[.3,10],[26.0,14]]);});
whenReady(['assets/eurasia_day.jpg']);
