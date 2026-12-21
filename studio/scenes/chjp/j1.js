// CHINA Y JAPON parte 1: mil anos aprendiendo de China (escritura, gobierno, templos) -> siglo XIX se da vuelta -> Japon se moderniza -> 1894-95 aplasta a China -> Taiwan y la indemnizacion -> el alumno vencio al maestro
const D=26;
const K=[[0,123,38.5,.5],[9.0,123,38.5,.52],[11.8,132,35.5,.72],[16.4,130,35.5,.74],[17.8,123.6,38.1,1.9],[21.4,123.6,38.1,2.0],[22.8,121.2,25.6,1.0],[26,121.2,25.9,.95]];
const AR=[[[116.4,39.9],[121.5,40.6],[125.8,39.0],[127.0,37.5],[129.0,35.1],[131.5,34.2],[135.8,34.7]],[[118.8,32.1],[122.5,31.6],[126.5,32.2],[130.0,33.3],[133.0,34.1],[135.8,34.7]]];
const REV=[[[135.5,34.6],[132.5,33.9],[129.5,35.0],[126.6,37.2],[123.5,39.0],[120.2,39.8],[116.6,39.9]],[[135.5,34.6],[131.5,33.0],[127.0,31.6],[123.5,31.1],[121.0,31.2]]];
const GL=[['字','ESCRITURA',[124.0,41.6],4.0],['官','GOBIERNO',[127.4,29.6],5.2],['寺','TEMPLOS',[136.6,31.2],6.4]];
// flota japonesa: sale del mar interior hacia el mar Amarillo; flota china (Qing) en el golfo
const JF=[38.0,38.6,39.2].map((L,i)=>[[133.0+i*.5,33.6-i*.3],[130.2,33.7],[127.6,34.0],[126.0,35.4],[125.4,36.9],[124.9,L-.3],[124.4,L]]);
const QF=[[122.3,38.1,0],[122.25,38.65,0],[122.4,39.2,0]];
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=baseAsia(z,.38);
 // Japon brilla cuando se moderniza / China roja tenue cuando pierde
 const oJ=winE(t,11.8,17.6,.5,.6);if(oJ>0)M+=`<path d="${CP('Japan')}" fill="#fff" opacity="${.35*oJ}"/><path d="${CP('Japan')}" fill="none" stroke="#ffffff" stroke-width="${10/z}" opacity="${.5*oJ}" filter="url(#bl6)"/>`;
 // Taiwan pasa a Japon
 M+=flagFill('Taiwan','jp',clamp((t-22.6)/.8,0,1)*.85);
 const oT=winE(t,22.6,26.5,.4,.1);if(oT>0)M+=`<path d="${CP('Taiwan')}" fill="none" stroke="#ffd60a" stroke-width="${5/z}" opacity="${oT*(.75+.25*Math.sin(t*5))}"/>`;
 g+=`<g transform="${camT(c)}">${M}</g>`;
 if(t>22.6&&t<23.8)g+=`<g transform="${camT(c)}">${zapV(CP('Taiwan'),'#fff3a0',t,winE(t,22.6,23.8,.15,.4),8,.035,.05,3,z)}</g>`;
 // nombres
 const oL=clamp((t-.2)/.5,0,1);
 [['CHINA',[110,34],54],['JAPÓN',[138.6,36.6],46],['COREA',[127.6,39.6],32],['MONGOLIA',[104,46],30],['RUSIA',[130,50],32],['TAIWÁN',[121,23.6],30],['MAR AMARILLO',[123.2,35.3],24],...(z>1.5?[['CHINA',[119.5,40.6],44],['MANCHURIA',[124,41.6],28]]:[]),['OCÉANO PACÍFICO',[141,29],26],['MAR DE CHINA',[124.5,28.2],22]].forEach(([n,ll,fs])=>{const q=S(ll);if(q[0]<(n.length>6?220:140)||q[0]>(n.length>6?860:940)||q[1]<0||q[1]>1920)return;g+=sh(q[0],q[1],n,fs,oL*(n.startsWith('MAR')||n.startsWith('OCÉ')?.9:1),'middle',n.length>8?800:900);});
 // banderas
 {const q=S([110,34]);if(q[0]>150)g+=flagCirc(q[0],q[1]-92,44,t<17?'cn':'qing',t-.4);const p=S([138.6,36.6]);g+=flagCirc(p[0]+10,p[1]-86,40,'jp',t-.6);}
 // ===== 1) mil anos: flechas doradas China -> Japon
 if(t<10.4){const o=winE(t,.2,10.4,.3,.5);let A='';AR.forEach((r,i)=>{const pts=routeS(S,r,14);const u=ease(clamp((t-1.2-i*.4)/2.2,0,1));A+=trailV(pts,u,'#ffd54a',9,'',1)+head(pts,u,'#ffd54a',1.1);});
  GL.forEach(([ch,lab,ll,t0])=>{const q=S(ll);A+=glyph(q[0],q[1],ch,lab,t-t0,.95);});
  g+=`<g opacity="${o}">${A}</g>`;
  g+=`<g opacity="${1-clamp((t-7.6)/.3,0,1)}">${stickerV(540,330,'MÁS DE 1.000 AÑOS',t-1.9,58,0)}</g>`;
  if(t>7.8)g+=`<g opacity="${winE(t,7.8,10.4,.2,.3)}">${stickerV(540,330,'CHINA: EL MAESTRO',t-7.9,58,0,'#de2910','#fff')}</g>`;}
 // ===== 2) siglo XIX: todo se da vuelta (flechas rojas Japon -> China)
 if(t>9.4&&t<12.6){const o=winE(t,9.4,12.6,.2,.4);let A='';REV.forEach((r,i)=>{const pts=routeS(S,r,14);const u=ease(clamp((t-9.8-i*.3)/1.6,0,1));A+=trailV(pts,u,'#ff3b4a',10,'',1)+head(pts,u,'#ff3b4a',1.2);});
  g+=`<g opacity="${o}">${A}</g>`+stampV(540,1400,'SIGLO XIX',t-9.7,'#ff3b4a',-6,74);}
 // ===== 3) Japon se moderniza: barcos de acero + ejercito europeo
 if(t>12.0&&t<17.4){const o=winE(t,12.0,17.2,.3,.3);
  g+=`<g opacity="${o}">${stickerV(540,330,'JAPÓN SE MODERNIZA',t-12.2,58,0,'#bc002d','#fff')}${stickerV(540,1340,'BARCOS DE ACERO',t-13.4,46,0)}${stickerV(540,1430,'EJÉRCITO AL ESTILO EUROPEO',t-14.6,40,0)}</g>`;}
 // flota japonesa (aparece en el mar interior y navega al mar Amarillo)
 if(t>12.8&&t<21.6){const o=winE(t,12.8,21.6,.4,.4);JF.forEach((r,i)=>{const pts=routeS(S,r,16);const u=clamp((t-13.2-i*.25)/6.0,0,1)*.98+.01;const [p,a]=headOf(pts,u);
  g+=`<g opacity="${o}">${ironTop(p[0],p[1],115*Math.pow(z/.74,.05),a,{flag:'jp',t:t+i})}</g>`;
  for(let f=0;f<4;f++){const e=t-(17.5+i*.17+f*.55);if(e>0&&e<.22){const r=Math.PI*a/180;const fx=p[0]+Math.cos(r)*20-Math.sin(r)*14,fy=p[1]+Math.sin(r)*20+Math.cos(r)*14;g+=`<circle cx="${fx}" cy="${fy}" r="${30*(1-e/.22)+8}" fill="#fff3b0" opacity="${1-e/.22}"/><circle cx="${fx}" cy="${fy}" r="${55}" fill="#ff9a1a" opacity="${.5*(1-e/.22)}" filter="url(#bl6)"/>`;}}});}
 // flota china en el golfo y batalla
 if(t>16.8&&t<22.6){const o=winE(t,16.8,21.8,.4,.4);QF.forEach(([lo,la,an],i)=>{const q=S([lo,la]);const th=18.3+i*.3;const hit=t>th;const sk=ease(clamp((t-th-.3)/1.2,0,1));
  g+=splashV(q[0],q[1],t,17.6+i*.15,6,80);
  if(sk>0)for(let b=0;b<5;b++){const e=((t*.9+rnd(b+i*7))%1);g+=`<circle cx="${q[0]+(rnd(b+2*i)-.5)*70}" cy="${q[1]+(rnd(b+11)-.5)*30}" r="${4+e*14}" fill="none" stroke="#fff" stroke-width="2.5" opacity="${o*sk*(1-e)}"/>`;}
  g+=`<g opacity="${o*(1-.85*sk)}" transform="translate(${q[0]},${q[1]}) rotate(${sk*18*(i%2?1:-1)}) scale(${1-.35*sk}) translate(${-q[0]},${-q[1]})">${ironTop(q[0],q[1],105*Math.pow(z/.74,.05),an,{flag:'qing',t:t+i,hull:'#5c5f62',smoke:1})}</g>`;
  if(hit)g+=burstV(q[0],q[1],clamp((t-th)/.9,0,1),'#ffb020',130)+fireV(q[0],q[1],t,(1-sk)*clamp((t-th)/.3,0,1)*o*.8,.35);});
  g+=stampV(540,1400,'1895',t-17.4,'#ffd60a',-5,96);
  g+=printV('assets/wb_ogata1895.jpg',1280,629,t,19.15,22.55,900,1000,660,'GRABADO JAPONÉS DE LA ÉPOCA',[1,0]);
  if(t>19.0)g+=`<g opacity="${winE(t,19.0,22.5,.2,.3)}">${stickerV(540,330,'CHINA APLASTADA EN MENOS DE UN AÑO',t-19.1,38,0,'#bc002d','#fff')}</g>`;}
 // ===== 4) Taiwan para Japon + la fortuna
 if(t>22.4){const q=S([121,23.6]);g+=sh(q[0]+150,q[1]+70,'→ JAPÓN',34,clamp((t-23.0)/.4,0,1),'middle',900,'#ffd60a',2);
  g+=`<g opacity="${1-clamp((t-24.4)/.3,0,1)}">${stickerV(540,330,'200 MILLONES DE TAELES DE PLATA',t-23.3,40,0)}</g>`;
  const e=t-24.5;if(e>0){const a=clamp(e/.3,0,1),k=back(clamp(e/.45,0,1));g+=`<g opacity="${a}" transform="translate(540,300) scale(${k})">${bigT?'':''}<text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="72" fill="#fff" stroke="#000" stroke-width="12" paint-order="stroke">EL ALUMNO</text><text y="88" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="72" fill="#ffd60a" stroke="#000" stroke-width="12" paint-order="stroke">VENCIÓ AL MAESTRO</text></g>`;}}
 g+=vignette();g+=hookV(t,'¿POR QUÉ CHINA','ODIA A JAPÓN?','cn','jp');g+=flashV(t,17.4,.45,.25)+flashV(t,19.15,.6,.3);
 return shakeW(g,t,[[.45,22],[17.4,12],[18.3,16],[18.6,12],[18.9,12]]);});
whenReady(['assets/easia_day.jpg','assets/wb_ogata1895.jpg']);
