// RUSIA m2: Plesetsk (7 s)
const D=7;
const K=[[0,98,61,.245],[3.0,40.5,60.6,.95],[7,40.6,60.8,1.0]];
const PL=[40.58,62.93];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let g=`<g transform="${camT(c)}">${baseMap(c.z)}${bordersW(c.z)}${russiaHL(1,1,.06)}</g>`;
 const o=clamp((t-2.4)/.6,0,1);
 g+=countryNames(S,[['RUSIA',[46,59.2],54],['FINLANDIA',[27.5,63.3],30],['MAR BLANCO',[37.2,65.9],24],['ESTONIA',[25.8,58.7],20],['LETONIA',[25.5,56.9],20]],o);
 {const q=S([37.62,55.75]);g+=pinV(q[0],q[1],'MOSCÚ',t-3.0,18,-18,28);}
 {const q=S([40.54,64.54]);g+=pinV(q[0],q[1],'ARCÁNGEL',t-3.3,18,-18,26);}
 {const q=S(PL);const e=t-3.2;if(e>0){for(let i=0;i<3;i++){const ph=((t*.8+i/3)%1);g+=`<circle cx="${q[0]}" cy="${q[1]}" r="${20+ph*110}" fill="none" stroke="#ff4d4d" stroke-width="4" opacity="${(1-ph)*clamp(e/.4,0,1)}"/>`;}
  g+=icon('silo',q[0],q[1],e,1.1)+sh(q[0]+52,q[1]+12,'PLESETSK',40,clamp((e-.2)/.3,0,1),'start',900,'#ffd60a',3);}}
 g+=secTitle(['RS-28 SARMAT','EL MISIL MÁS PESADO DEL MUNDO'],t-3.8);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/rw_day.jpg']);
