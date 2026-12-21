// INTRO i2: +12.000 ojivas en el mundo; 9 de cada 10 son de Rusia y EE. UU.; el mapa cambia (FAS 2025, aprox.) (10 s)
const D=10;
const K=[[0,25,52.5,.152],[10,27,52.5,.156]];
const OT=[['CHINA','China',[104,34],30],['COREA DEL NORTE','North Korea',[127,44],18],['INDIA','India',[79,22],22],['PAKISTÁN','Pakistan',[69,30],18],['FRANCIA','France',[2,46.5],18],['REINO UNIDO','United Kingdom',[-3,55],18],['ISRAEL','Israel',[35,31],16]];
const OP=OT.map(o=>o[1]=='France'?subPath('France',b=>b[0][0]>-10):pathOf(o[1],.06,.05));
setScene(t=>{const c=camX(K,t);const z=c.z;const S=ll=>scrX(c,ll);
 let g=`<rect width="1920" height="1080" fill="#02060d"/><g transform="${camTX(c)}">${worldX(z,[0])}`;
 g+=traceS(RUS,'#ff4d4d',ease(clamp((t-.3)/1.2,0,1)),1,.3)+usHL(ease(clamp((t-.5)/1.2,0,1)),1,.3);
 OP.forEach((d,i)=>g+=traceS(d,'#ffd60a',ease(clamp((t-6.2-i*.18)/.8,0,1)),1,.35));
 g+=`</g>`;
 // cifras de Rusia y EE. UU.
 [['RUSIA','≈ 5.500','ru',[95,62]],['EE. UU.','≈ 5.200','us',[-86,38.5]]].forEach(([n,v,f,ll],i)=>{const e=t-1.2-i*.3;if(e<=0)return;const q=S(ll);const a=clamp(e/.3,0,1);
  g+=flagCirc(q[0],q[1]-70,28,f,e)+sh(q[0],q[1]+6,n,30,a)+`<text x="${q[0]}" y="${q[1]+62}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="50" fill="#ffd60a" stroke="#000" stroke-width="8" paint-order="stroke" opacity="${a}">${v}</text>`;});
 OT.forEach(([n,,ll,fs],i)=>{const q=S(ll);g+=sh(q[0],q[1],n,fs,clamp((t-6.6-i*.18)/.4,0,1));});
 // total arriba
 const et=t-.2;if(et>0){const a=clamp(et/.3,0,1);const v=Math.round(12000*ease(clamp(et/1.6,0,1))/100)*100;
  g+=`<g opacity="${a}" transform="translate(960,120)"><text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="84" fill="#fff" stroke="#000" stroke-width="12" paint-order="stroke">+${v.toLocaleString('es-ES').replace(/,/g,'.')}</text><text y="46" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="26" letter-spacing="5" fill="#ffd60a" stroke="#000" stroke-width="6" paint-order="stroke">OJIVAS NUCLEARES EN EL MUNDO</text></g>`;}
 const o1=1-clamp((t-5.9)/.3,0,1);if(o1>0)g+=`<g opacity="${o1}">${stickerV(960,990,'9 DE CADA 10: RUSIA Y EE. UU.',t-3.0,48,0)}</g>`;
 g+=stickerV(960,990,'PERO EL MAPA ESTÁ CAMBIANDO',t-6.4,48,0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
