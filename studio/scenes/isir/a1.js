// ISRAEL-IRAN PARTE 1 - Aliados: un Estado judio y una republica chii; casi 30 anos aliados; Iran persa/chii entre arabes sunies;
// Israel rodeado; se unieron; vuelos Tel Aviv-Teheran; petroleo en barcos + oleoducto; pacto secreto 1977 petroleo por armas; el Sha
regMap('me2','assets/me2_day.jpg',[15,50],[75,0]);
const D=31;
const IL=CP('Israel'),IR=CP('Iran');
const ARAB=['Egypt','Saudi Arabia','Iraq','Syria','Jordan','Lebanon','Kuwait','Yemen','Oman','United Arab Emirates','Qatar','Bahrain'];
const JC='#3d8bff',PC='#2fd46a',GOLD='#e0a800',RED='#ff3b4a';
const K=[[0,46.6,30,.74],[4,46.6,30,.78],[7.6,46.6,28,.75],[11.4,46.6,28,.78],[12.4,36.4,31.6,1.9],[15,36.4,31.6,2.05],[15.9,46.6,31,.77],[17,43.6,33.5,.95],[20.2,43.6,33.5,1.0],[21.0,47.2,22,.72],[24.6,47.2,22,.74],[25.3,35.0,30.7,2.3],[26.6,35.0,30.7,2.4],[27.3,46.6,29,.75],[29.2,46.6,29,.79],[30.1,51.6,33.6,1.55],[31,51.6,33.6,1.65]];
// alianza: arco Israel -> Iran (coordenadas del mundo para zapV)
const pIL=[35.0,31.4],pIR=[53.2,32.6];
const wA=P(pIL),wB=P(pIR),wM=[(wA[0]+wB[0])/2,(wA[1]+wB[1])/2-260];
const ALLY=`M${wA[0]} ${wA[1]} Q${wM[0]} ${wM[1]} ${wB[0]} ${wB[1]}`;
const allyPts=c=>bez(scr(c,pIL),(()=>{const m=[Wd/2+(wM[0]-c.f[0])*c.z,Hd/2+(wM[1]-c.f[1])*c.z];return m;})(),scr(c,pIR),60);
// rutas
const FLY=[[34.78,32.01],[33.6,34.6],[36.2,37.6],[44,38.6],[51.4,35.7]];
const OIL=[[50.3,29.15],[51.6,27.5],[54.6,26.4],[56.35,26.55],[57.1,25.3],[59.2,22.6],[58.0,18.9],[54.0,16.0],[50.0,13.5],[45.6,12.4],[43.4,12.7],[42.3,15.0],[39.4,19.8],[36.6,24.4],[34.75,27.7],[34.62,28.6],[34.95,29.52]];
const PIPE=[[34.95,29.55],[34.85,30.4],[34.75,31.1],[34.57,31.67]];
const NB=[['eg',[31.2,29.6],'EGIPTO'],['jo',[37.3,30.9],'JORDANIA'],['sy',[37.6,34.9],'SIRIA'],['lb',[35.3,34.45],'LÍBANO'],['iq',[40.0,32.6],'IRAK']];
function arrowV(pts,u,col,w=8){if(u<=0)return '';let o=trailV(pts,u,col,w,'',1);const [h,a]=headOf(pts,Math.max(u,.03));const r=a*Math.PI/180,L=w*3.4;
 o+=`<path d="M${h[0]+Math.cos(r)*L*.6} ${h[1]+Math.sin(r)*L*.6} L${h[0]+Math.cos(r+2.5)*L} ${h[1]+Math.sin(r+2.5)*L} L${h[0]+Math.cos(r-2.5)*L} ${h[1]+Math.sin(r-2.5)*L}Z" fill="${col}" stroke="#000" stroke-width="2"/>`;return o;}
const lab=(q,txt,col,fs=40,o=1)=>o<=0?'':`<text x="${q[0]}" y="${q[1]}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="${fs}" letter-spacing="4" fill="${col}" stroke="#000" stroke-width="8" paint-order="stroke" opacity="${o}">${txt}</text>`;
const ilq=S=>{const q=S([34.0,33.6]);return [Math.max(q[0],130),q[1]];};
const band=(y,h,o)=>`<rect y="${y}" width="${Wd}" height="${h}" fill="#000" opacity="${.5*o}"/>`;
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let M='',ZP='',OV='';
 M+=styledMap('me2',1);
 // --- paises arabes (dorado, luego rojo cuando "rodeado")
 const aO=winE(t,7.7,16.0,.3,.6);
 if(aO>0)ARAB.forEach((n,i)=>{const u=ease(clamp((t-7.8-i*.1)/.8,0,1));const red=clamp((t-11.6)/.5,0,1);M+=traceV(CP(n),red>.5&&['Egypt','Jordan','Syria','Lebanon','Iraq'].includes(n)?RED:GOLD,u,aO*.9,.32);});
 // --- banderas sobre Israel e Iran
 const oIL=clamp((t-.4)/.5,0,1);M+=flagFill('Israel','il',.82*oIL)+traceV(IL,JC,ease(clamp((t-.4)/1.0,0,1)),1,0);
 const sw=clamp((t-4.4)/.6,0,1),oIR=clamp((t-1.8)/.5,0,1);
 M+=flagFill('Iran','ir',.7*oIR*(1-sw))+flagFill('Iran','irs',.7*oIR*sw)+traceV(IR,PC,ease(clamp((t-1.8)/1.0,0,1)),1,0);
 // --- relampagos: solo por un momento
 if(t>.4&&t<1.8)ZP+=zapV(IL,'#9fd0ff',t,winE(t,.4,1.8,.15,.4),5,.05,.08,1,c.z);
 if(t>1.8&&t<3.2)ZP+=zapV(IR,'#a8ffc8',t,winE(t,1.8,3.2,.15,.4),8,.035,.05,2,c.z);
 if(t>15.0&&t<16.7)ZP+=zapV(ALLY,'#ffe27a',t,winE(t,15.0,16.7,.15,.4),3,.12,.25,3,c.z);
 if(t>29.6)ZP+=zapV(IR,'#ff6b6b',t,winE(t,29.6,31.5,.15,.3),8,.035,.06,4,c.z);
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity=".35"/><g transform="${camT(c)}">${ZP}</g>`;
 // ===== 1. ESTADO JUDIO / REPUBLICA CHII (0-4)
 const o1=winE(t,0,4.2,.01,.4);
 if(o1>0){OV+=lab(ilq(S),'ISRAEL',JC,44,o1*clamp((t-.6)/.3,0,1))+`<g opacity="${o1}">`+tagV(Math.max(ilq(S)[0]+10,200),ilq(S)[1]-60,['ESTADO JUDÍO'],t-.9,36,'#fff')+`</g>`;
  OV+=lab(S([55.0,31.2]),'IRÁN',PC,48,o1*clamp((t-2.0)/.3,0,1))+`<g opacity="${o1}">`+tagV(S([55.0,30.0])[0],S([55.0,30.0])[1],['REPÚBLICA ISLÁMICA','CHIÍ'],t-2.3,34,'#fff')+`</g>`;}
 // ===== 2. CASI 30 ANOS ALIADOS (4-7.6)
 const o2=winE(t,4.0,7.7,.2,.4);
 if(o2>0){const e=t-4.0;const pts=allyPts(c);OV+=`<g opacity="${o2}">`+band(230,300,clamp(e/.3,0,1))+bigT(540,360,['CASI 30 AÑOS','ALIADOS'],e-.1,[96,80],['#fff','#ffd60a'])+trailV(pts,ease(clamp((e-.6)/1.0,0,1)),'#3de0ff',6,'14 10',1);
  const q=S(pIR);OV+=tagV(q[0],q[1]+120,['BANDERA DEL SHA'],e-.8,30,'#ffd60a')+lab(ilq(S),'ISRAEL',JC,44,1)+lab(S([55.0,31.2]),'IRÁN',PC,48,1)+stickerV(540,1600,'1950 – 1979',e-1.2,64,0)+`</g>`;}
 // ===== 3. PERSA, NO ARABE (7.6-11.5)
 const o3=winE(t,7.6,11.6,.2,.4);
 if(o3>0){const e=t-7.6;OV+=`<g opacity="${o3}">`+band(230,300,clamp(e/.3,0,1))+bigT(540,360,['NO ES ÁRABE','ES PERSA'],e-.1,[90,90],['#fff',PC]);
  const a=S([44.5,24.5]);OV+=tagV(a[0],a[1],['MUNDO ÁRABE'],e-.6,44,'#ffd60a')+tagV(a[0],a[1]+52,['MAYORÍA SUNÍ'],e-.9,36,'#fff');
  const q=S([54.5,30.8]);OV+=lab(q,'IRÁN',PC,48,1)+stickerV(q[0],q[1]+80,'CHIÍ',e-1.6,48,0,PC,'#000')+lab(ilq(S),'ISRAEL',JC,44,1)+`</g>`;}
 // ===== 4. ISRAEL RODEADO (11.5-15.2)
 const o4=winE(t,11.5,15.3,.2,.4);
 if(o4>0){const e=t-11.5;const T=S([34.95,31.3]);OV+=`<g opacity="${o4}">`;
  NB.forEach(([f,ll,n],i)=>{const q=S(ll),ei=e-.7-i*.28;if(ei<=0)return;const dx=T[0]-q[0],dy=T[1]-q[1],dl=Math.hypot(dx,dy);const B=[T[0]-dx/dl*70,T[1]-dy/dl*70],A=[q[0]+dx/dl*62,q[1]+dy/dl*62];
   OV+=arrowV(bez(A,[(A[0]+B[0])/2,(A[1]+B[1])/2],B,20),ease(clamp(ei/.6,0,1)),RED,9)+flagCirc(q[0],q[1],50,f,ei)+tagV(q[0],q[1]+88,[n],ei-.2,28,'#fff');});
  OV+=lab([T[0]-40,T[1]-12],'ISRAEL',JC,40,clamp(e/.3,0,1))+band(230,220,clamp(e/.3,0,1))+bigT(540,370,['SOLO'],e-.1,[110],['#fff'])+stampV(540,1600,'RODEADO',e-2.0,RED,0,84)+`</g>`;}
 // ===== 5. SE UNIERON (15.2-16.9)
 const o5=winE(t,15.2,17.0,.2,.35);
 if(o5>0){const e=t-15.2;const pts=allyPts(c);OV+=`<g opacity="${o5}">`+trailV(pts,ease(clamp(e/.7,0,1)),'#ffd60a',9,'',1)+flagCirc(...S(pIL),54,'il',e-.1)+flagCirc(...S(pIR),58,'irs',e-.3)+stickerV(540,1600,'SE UNIERON',e-.4,76,0)+`</g>`;}
 // ===== 6. VUELOS DIRECTOS (16.9-20.6)
 const o6=winE(t,16.9,20.7,.25,.4);
 if(o6>0){const e=t-16.9;const pts=routeS(S,FLY,14);const u=ease(clamp((e-.5)/2.8,0,1));OV+=`<g opacity="${o6}">`+trailV(pts,u,'#fff',5,'16 12',1);
  if(u>0&&u<1){const [h,a]=headOf(pts,Math.max(u,.02));OV+=planeTop(h[0],h[1],96,a,14);}
  const a=S(FLY[0]),b=S(FLY[4]);OV+=pinV(a[0],a[1],'TEL AVIV',e-.2,-190,70,32)+pinV(b[0],b[1],'TEHERÁN',e-.4,-80,-10,32)+band(230,220,clamp(e/.3,0,1))+bigT(540,375,['VUELOS DIRECTOS'],e-.1,[84],['#fff'])+`</g>`;}
 // ===== 7. PETROLEO EN BARCOS (20.6-25)
 const o7=winE(t,20.6,25.1,.25,.35);
 if(o7>0){const e=t-20.6;const pts=routeS(S,OIL,8);const u=clamp((e-.3)/3.6,0,1);OV+=`<g opacity="${o7}">`+trailV(pts,u,'#ffb347',5,'12 10',1);
  if(u<1){const [h,a]=headOf(pts,Math.max(u,.02));OV+=tankerTop(h[0],h[1],90,a,{flag:'irs'});}
  const k=S(OIL[0]),el=S(OIL[OIL.length-1]);OV+=pinV(k[0],k[1],'ISLA DE JARG',e-.3,20,-20,28)+pinV(el[0],el[1],'EILAT',e-3.4,-150,-20,30);
  OV+=band(230,300,clamp(e/.3,0,1))+bigT(540,360,['PETRÓLEO IRANÍ'],e-.1,[80],['#ffd60a'])+tagV(540,455,['RUMBO A ISRAEL'],e-.4,48,'#fff')+`</g>`;}
 // ===== 8. OLEODUCTO EILAT-ASCALON (25-26.9)
 const o8=winE(t,25.0,27.0,.25,.35);
 if(o8>0){const e=t-25.0;const pts=routeS(S,PIPE,12);OV+=`<g opacity="${o8}">`+trailV(pts,ease(clamp((e-.2)/1.0,0,1)),'#ff8a00',11,'',1);
  const a=S(PIPE[0]),b=S(PIPE[3]);OV+=pinV(a[0],a[1],'EILAT',e,24,40,32)+pinV(b[0],b[1],'ASCALÓN',e-1.0,-250,10,32)+stickerV(540,1600,'OLEODUCTO',e-.5,70,0,'#ff8a00','#000')+`</g>`;}
 // ===== 9. PACTO SECRETO 1977 (26.9-29.6)
 const o9=winE(t,26.9,29.7,.25,.35);
 if(o9>0){const e=t-26.9;const A=S(pIR),B=S(pIL);const p1=bez(A,[(A[0]+B[0])/2,(A[1]+B[1])/2-260],B,50),p2=bez(B,[(A[0]+B[0])/2,(A[1]+B[1])/2+200],A,50);
  const u1=ease(clamp((e-.4)/1.6,0,1)),u2=ease(clamp((e-.7)/1.6,0,1));OV+=`<g opacity="${o9}">`+trailV(p1,u1,'#ffb347',6,'12 10',1)+trailV(p2,u2,'#3de0ff',6,'12 10',1);
  if(u1<1&&u1>0){const [h,a]=headOf(p1,Math.max(u1,.03));OV+=tankerTop(h[0],h[1],80,a,{flag:'irs'});}
  if(u2<1&&u2>0){const [h,a]=headOf(p2,Math.max(u2,.03));OV+=missileTop(h[0],h[1],110,a,t);}
  const m1=p1[25],m2=p2[25];OV+=tagV(m1[0],m1[1]-40,['PETRÓLEO'],e-.8,40,'#ffb347')+tagV(m2[0],m2[1]+70,['ARMAS'],e-1.1,40,'#3de0ff');
  OV+=flagCirc(...B,50,'il',e)+flagCirc(...A,54,'irs',e-.1)+band(230,300,clamp(e/.3,0,1))+stampV(540,330,'PACTO SECRETO',e-.1,'#ffd60a',0,74)+bigT(540,470,['1977'],e-.4,[70],['#fff'])+`</g>`;}
 // ===== 10. EL SHA (29.6-31)
 const o10=winE(t,29.6,32,.25,.3);
 if(o10>0){const e=t-29.6;const q=S([51.39,35.69]);OV+=`<g opacity="${o10}">`+pinV(q[0],q[1],'TEHERÁN',e,20,-20,30)+band(230,320,clamp(e/.3,0,1))+tagV(540,330,['TODO DEPENDÍA DE'],e-.1,46,'#fff')+bigT(540,450,['UN SOLO HOMBRE'],e-.3,[88],['#ffd60a'])+stickerV(540,1600,'EL SHA',e-.6,86,0)+`</g>`;}
 return g+OV+vignette();});
whenReady(['assets/me2_day.jpg']);
