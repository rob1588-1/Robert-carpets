// SHORT s2: ojivas del mundo: EE. UU. -> Rusia -> China (el mapa cambia) (10 s)
const D=10;
const K=[[0,-92,40,.27],[2.4,-92,40,.27],[4.6,62,56,.2],[6.4,70,52,.2],[8.2,100,36,.24],[10,102,36,.25]];
const OT=[['CHINA','China',[104,34],44],['COREA DEL NORTE','North Korea',[127,44.5],24],['INDIA','India',[79,22],32],['PAKISTÁN','Pakistan',[68,30],26]];
const OP=OT.map(o=>pathOf(o[1],.06,.05));
setScene(t=>{const c=camX(K,t);const z=c.z;const S=ll=>scrXv(c,ll);
 let g=`<rect width="1080" height="1920" fill="#02060d"/><g transform="${camTXv(c)}">${worldX(z,[0])}`;
 g+=usHL(ease(clamp((t-.2)/1.2,0,1)),1,.3)+traceS(RUS,'#ff4d4d',ease(clamp((t-3.6)/1.4,0,1)),1,.3);
 OP.forEach((d,i)=>g+=traceS(d,'#ffd60a',ease(clamp((t-7.0-i*.15)/.8,0,1)),1,.35));g+=`</g>`;
 [['EE. UU.','≈ 5.200','us',[-98,40],.8],['RUSIA','≈ 5.500','ru',[90,61],4.6]].forEach(([n,v,f,ll,t0])=>{const e=t-t0;if(e<=0)return;const q=S(ll);const a=clamp(e/.3,0,1);
  g+=flagCirc(q[0],q[1]-96,40,f,e)+sh(q[0],q[1],n,44,a)+`<text x="${q[0]}" y="${q[1]+80}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="76" fill="#ffd60a" stroke="#000" stroke-width="11" paint-order="stroke" opacity="${a}">${v}</text>`;});
 OT.forEach(([n,,ll,fs],i)=>{const q=S(ll);g+=sh(q[0],q[1],n,fs,clamp((t-7.3-i*.15)/.4,0,1));});
 g+=topShade();
 const et=t-.1;if(et>0){const v=Math.round(12000*ease(clamp(et/1.6,0,1))/100)*100;g+=bigTxt(290,'+'+v.toLocaleString('es-ES').replace(/,/g,'.'),130,'#fff',clamp(et/.3,0,1))+bigTxt(360,'OJIVAS NUCLEARES EN EL MUNDO',40,'#ffd60a',clamp(et/.3,0,1));}
 const o1=1-clamp((t-6.8)/.3,0,1);if(o1>0)g+=`<g opacity="${o1}">${stickerV(540,1600,'9 DE CADA 10: RUSIA Y EE. UU.',t-5.2,46,0)}</g>`;
 g+=stickerV(540,1600,'EL MAPA ESTÁ CAMBIANDO',t-7.1,52,0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
