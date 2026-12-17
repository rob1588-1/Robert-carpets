// CUBA PARTE 2 - la promesa (misiles 1962 + Kennedy), pueblo armado, ola de refugiados
regMap('day','assets/carib_day.jpg',[-100,45],[-55,0]);
const D=27;
const CU=CP('Cuba'),USA=CP('United States of America');
const SC=[-83.05,22.72],SG=[-80.08,22.81],WDC=[-77.04,38.9],MIA=[-80.19,25.76],KW=[-81.78,24.55],HAV=[-82.38,23.13],MAR=[-82.75,23.03];
const K=[[0,-79.6,22.2,2.3],[3.2,-79.6,22.2,2.4],[5.6,-81.6,22.6,2.6],[6.4,-81.6,22.6,2.6],[7.4,-81,27.6,1.0],[9.8,-81,27.6,1.03],[10.8,-79.6,22.0,2.2],[20.0,-79.6,22.0,2.35],[21.0,-81.4,24.6,2.9],[27,-81.4,24.6,3.05]];
// puntos de milicianos dentro de Cuba
const MIL=(()=>{const R=rng(42),f=byName['Cuba'],b=d3.geoBounds(f),r=[];let n=0;while(r.length<420&&n<20000){n++;const ll=[lerp(b[0][0],b[1][0],R()),lerp(b[0][1],b[1][1],R())];if(d3.geoContains(f,ll))r.push([ll,R()]);}return r;})();
function boatTop(x,y,len,ang){return `<g transform="translate(${x},${y}) rotate(${ang})"><path d="M${-len*2.2} -1.5 L${-len*.5} ${-len*.25} L${-len*.5} ${len*.25} L${-len*2.2} 1.5Z" fill="#fff" opacity=".28"/><path d="M${-len/2} ${-len*.2} L${len*.25} ${-len*.2} L${len/2} 0 L${len*.25} ${len*.2} L${-len/2} ${len*.2}Z" fill="#f2efe6" stroke="#222" stroke-width="1"/><rect x="${-len*.25}" y="${-len*.1}" width="${len*.3}" height="${len*.2}" fill="#c9502e"/></g>`;}
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let M='',OV='';
 M+=styledMap('day',1);
 const pxkm=c.z*TWW/(2*Math.PI)/6371;// px por km (en el ecuador; se corrige con 1/cos)
 // borde de Cuba
 if(t<10.8)M+=traceV(CU,'#ff3b4a',ease(clamp((t-.3)/.9,0,1)),1-clamp((t-10.4)/.4,0,1),.12);
 if(t>10.4&&t<20.6)M+=traceV(CU,'#5ff1ff',ease(clamp((t-11.6)/.9,0,1)),winE(t,10.4,20.6,.01,.4),.08);
 if(t>20.2)M+=traceV(CU,'#ff3b4a',ease(clamp((t-20.6)/.8,0,1)),1,.1);
 if(t>7.0&&t<10.8)M+=traceV(USA,'#4d8dff',ease(clamp((t-7.2)/1.0,0,1)),winE(t,7.0,10.8,.01,.4),.08);
 // circulo de alcance R-12 (2.000 km) en coordenadas geo
 if(t>6.6&&t<12.4){const u=ease(clamp((t-7.0)/1.4,0,1))*(t>11.0?1-ease(clamp((t-11.0)/1.2,0,1)):1);if(u>0){const g=d3.geoCircle().center(SC).radius(2000/111.2*u)();M+=`<path d="${path(g)}" fill="#ff3b4a" fill-opacity=".14" stroke="#ff3b4a" stroke-width="4" vector-effect="non-scaling-stroke"/><path d="${path(g)}" fill="none" stroke="#ff3b4a" stroke-width="14" opacity=".35" filter="url(#neon)" vector-effect="non-scaling-stroke"/>`;}}
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity=".3"/>`+vignette();
 // ===== 1-2. PRIMERO: UNA PROMESA / misiles 1962 =====
 if(t<10.8){const o=1-clamp((t-10.5)/.3,0,1);OV+=`<g opacity="${o}">`;
  if(t<3.4)OV+=`<g opacity="${1-clamp((t-3.1)/.3,0,1)}">`+bigT(540,330,['PRIMERO','UNA PROMESA'],t-.1,[70,104],['#9fc4ff','#fff'])+`</g>`;
  if(t>3.0){const e=t-3.0;OV+=bigT(540,300,['1962'],e,[120],['#ffd60a'])+tagV(540,400,['MISILES NUCLEARES SOVIÉTICOS'],e-.3,44,'#fff');
   const a=S(SC),b=S(SG);OV+=pinV(a[0],a[1],'SAN CRISTÓBAL',e-.6,-120,90,28)+pinV(b[0],b[1],'SAGUA LA GRANDE',e-.9,-60,-12,28);
   OV+=flagCirc(Math.min(960,b[0]+120),b[1]-260,54,'su',e-.4);
   if(e<4.0)OV+=`<g opacity="${1-clamp((e-3.7)/.3,0,1)}">`+photoCard(540,1350,620,527,'assets/photos/u2_sancristobal_1962.jpg',e-1.0,2,'FOTO ESPÍA DEL AVIÓN U-2','GOBIERNO DE EE. UU.')+`</g>`;
   if(e>4.0){const w=S(WDC),s=S(SC);const pts=bez(s,[(s[0]+w[0])/2-40,(s[1]+w[1])/2-90],w,60);OV+=trailV(pts,ease(clamp((e-4.6)/.9,0,1)),'#ff5a5a',4,'12 9');OV+=pinV(w[0],w[1],'WASHINGTON',e-5.0,18,-12,30)+stickerV(540,1500,'ALCANCE: 2.000 KM',e-4.9,54,-4)+tagV(540,1640,['WASHINGTON AL ALCANCE'],e-5.4,46,'#fff');}}
  OV+=`</g>`;}
 // ===== 3. KENNEDY PROMETE NO INVADIR =====
 if(t>10.4&&t<14.9){const e=t-10.4,o=winE(t,10.4,14.9,.3,.4);const cu=S([-79.5,21.8]);OV+=`<g opacity="${o}">`+tagV(540,300,['OCTUBRE DE 1962'],e-.2,54,'#ffd60a');
  OV+=flagCirc(250,1300,60,'us',e-.5)+flagCirc(830,1300,60,'su',e-.7)+`<line x1="320" y1="1300" x2="760" y2="1300" stroke="#fff" stroke-width="5" stroke-dasharray="14 10" opacity="${clamp((e-.9)/.3,0,1)}"/>`;
  OV+=tagV(540,1240,['ACUERDO'],e-.9,40,'#fff')+tagV(540,1420,['LA URSS RETIRA LOS MISILES'],e-1.3,40,'#ffb3b8')+tagV(540,1490,['KENNEDY PROMETE'],e-2.0,48,'#9fc4ff')+stampV(540,1620,'NO INVADIR CUBA',e-2.3,'#5ff1ff',-6,64)+`</g>`;}
 // ===== 4. SEGUNDO: UN PUEBLO ARMADO =====
 if(t>14.5&&t<20.8){const e=t-14.5,o=winE(t,14.5,20.8,.3,.4);OV+=`<g opacity="${o}">`+bigT(540,310,['SEGUNDO','UN PUEBLO ARMADO'],e-.1,[70,92],['#9fc4ff','#fff']);
  const n=Math.floor(MIL.length*ease(clamp((e-1.0)/3.2,0,1)));for(let i=0;i<n;i++){const [ll,r]=MIL[i];const p=S(ll);const pu=.6+.4*Math.sin(e*4+r*20);OV+=`<circle cx="${p[0]}" cy="${p[1]}" r="${5+2*r}" fill="#ff5a5a" opacity="${.85*pu}"/><circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#fff"/>`;}
  OV+=stickerV(540,1520,'CIENTOS DE MILES DE MILICIANOS',e-2.2,40,-3)+tagV(540,1680,['ENTRENADOS PARA PELEAR','CASA POR CASA'],e-3.4,48,'#fff')+`</g>`;}
 // ===== 5. TERCERO: UN ARMA QUE NADIE VE (refugiados) =====
 if(t>20.4){const e=t-20.4,o=clamp(e/.3,0,1);OV+=`<g opacity="${o}">`+bigT(540,310,['TERCERO','UN ARMA QUE NADIE VE'],e-.1,[70,80],['#9fc4ff','#fff']);
  const R=rng(9);const dst=[[-80.19,25.76],[-80.1,26.1],[-81.0,24.7],[-80.6,25.2],[-81.78,24.55]];
  for(let i=0;i<70;i++){const a=[lerp(-84.2,-77.5,R()),lerp(22.9,23.3,R())];const b=dst[Math.floor(R()*dst.length)];const st=1.2+R()*3.2;const u=clamp((e-st)/(2.6+R()),0,1);if(u<=0)continue;const A=S(a),B=S([b[0]+(R()-.5)*.3,b[1]+(R()-.5)*.2]);const x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u);
   OV+=`<line x1="${A[0]}" y1="${A[1]}" x2="${x}" y2="${y}" stroke="#ffffff" stroke-width="1.5" opacity=".18"/>`+(u<1?boatTop(x,y,14,Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI):'');}
  const fl=S(MIA);OV+=pinV(fl[0],fl[1],'FLORIDA',e-1.0,18,-12,30);
  OV+=photoCard(330,650,500,322,'assets/photos/mariel_1980.jpg',e-3.0,-3,'ÉXODO DEL MARIEL, 1980','FLORIDA KEYS PUBLIC LIBRARIES · CC BY 2.0');
  OV+=stickerV(540,1500,'OLA DE REFUGIADOS',e-2.4,58,-4)+tagV(540,1640,['1980: 125.000 CUBANOS','LLEGARON EN EL ÉXODO DEL MARIEL'],e-3.6,40,'#fff')+`</g>`;}
 return g+OV;});
whenReady(['assets/carib_day.jpg','assets/photos/u2_sancristobal_1962.jpg','assets/photos/mariel_1980.jpg']);
