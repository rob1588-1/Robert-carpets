// ISRAEL-IRAN PARTE 4 - Junio 2025: Israel golpea primero; +200 aviones; drones del Mossad ciegan defensas; caen generales y cientificos;
// Iran responde ~550 misiles y ~1.000 drones; EE.UU.: B-2 vuelan 18 horas, 14 bombas rompebunkeres sobre Fordo; 12 dias de fuego; primer asalto
regMap('me2','assets/me2_day.jpg',[15,50],[75,0]);
const D=29;
const IL=CP('Israel'),IR=CP('Iran');
const JC='#3d8bff',PC='#2fd46a',RED='#ff3b4a';
const K=[[0,43.5,31.8,.9],[2.0,43.5,31.8,.95],[2.6,43.0,32.6,.95],[5.8,43.0,32.6,1.0],[6.5,51.3,35.2,1.9],[9.4,51.3,35.3,2.05],[9.9,51.4,35.68,3.0],[11.6,51.4,35.68,3.2],[12.3,43.2,32.2,.9],[15.8,43.2,32.2,.95],[16.4,40.5,34.0,.8],[21.0,46,34.6,1.1],[24.6,46,34.6,1.2],[25.1,46.2,31.5,.82],[29,46.2,31.5,.88]];
const THR=[51.39,35.69],FOR=[50.996,34.885];
const LL2=[35.0,31.6];
// formacion de cazas israelies (2.4-6)
const R=rng(4);const JETS=[];for(let i=0;i<18;i++)JETS.push({t0:2.4+R()*1.2,dy:(R()-.5)*7,dx:(R()-.5)*3,dur:2.4+R()*.5,tg:[48+R()*4.5,32.5+R()*3.5]});
// radares iranies y base secreta (zoom Teheran)
const RAD=[[52.7,35.05],[50.1,35.95],[52.3,36.25],[50.5,34.45],[52.0,34.2]];const BASE=[51.15,35.1];
const TEH=[[51.42,35.72],[51.33,35.76],[51.48,35.66],[51.38,35.80],[51.27,35.70],[51.52,35.75]];
// respuesta irani
const R2=rng(8);const SRC=[[47.0,34.3],[48.5,33.4],[50.0,34.6],[46.4,33.0],[51.5,32.6],[49.2,35.4]],TGT=[[34.78,32.08],[35.0,32.8],[34.8,31.25],[35.2,31.8],[34.9,32.4]];
const MIS=[];for(let i=0;i<30;i++){MIS.push({s:SRC[i%6],g:TGT[Math.floor(R2()*5)],t0:12.4+i*.1+R2()*.12,dur:1.3+R2()*.4,iu:R2()<.85?.6+R2()*.33:1,bend:(R2()-.5)*80});}
// 12 dias: explosiones repartidas
const R3=rng(13);const BOOM=[];for(let i=0;i<26;i++){const isr=R3()<.25;BOOM.push({ll:isr?[34.7+R3()*.7,31.2+R3()*1.6]:[46.5+R3()*12,28+R3()*9],t0:25.0+R3()*3.6,R:isr?70:90+R3()*50,seed:i});}
const lab=(q,txt,col,fs=40,o=1)=>o<=0?'':`<text x="${q[0]}" y="${q[1]}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="${fs}" letter-spacing="4" fill="${col}" stroke="#000" stroke-width="8" paint-order="stroke" opacity="${o}">${txt}</text>`;
const band=(y,h,o)=>`<rect y="${y}" width="${Wd}" height="${h}" fill="#000" opacity="${.5*o}"/>`;
function radar(x,y,t,k=1,dead=0){const a=t*3;let g=`<g transform="translate(${x},${y}) scale(${k})"><circle r="46" fill="#3dff7a" fill-opacity="${.08*(1-dead)}" stroke="${dead?RED:'#3dff7a'}" stroke-width="3"/>`;
 if(!dead)g+=`<path d="M0 0 L${Math.cos(a)*46} ${Math.sin(a)*46} A46 46 0 0 0 ${Math.cos(a-.7)*46} ${Math.sin(a-.7)*46}Z" fill="#3dff7a" opacity=".35"/>`;
 g+=`<circle r="7" fill="${dead?RED:'#fff'}" stroke="#000" stroke-width="2"/>`+(dead?`<path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>`:'');return g+`</g>`;}
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',ZP='',OV='';
 M+=styledMap('me2',1);
 const fz=lerp(1,.3,clamp((z-1.1)/.6,0,1));
 M+=flagFill('Israel','il',.82)+traceV(IL,JC,1,1,0)+flagFill('Iran','ir',.66*fz)+traceV(IR,PC,1,1,0);
 if(t>.2&&t<1.6)ZP+=zapV(IL,'#9fd0ff',t,winE(t,.2,1.6,.15,.4),5,.05,.08,1,z);
 if(t>12.2&&t<13.6)ZP+=zapV(IR,'#ff8a8a',t,winE(t,12.2,13.6,.15,.4),8,.035,.06,2,z);
 if(t>27.0)ZP+=zapV(IR,'#ff6b6b',t,winE(t,27.0,29.5,.15,.3),8,.035,.06,3,z);
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity=".38"/><g transform="${camT(c)}">${ZP}</g>`;
 // ===== 1. JUNIO 2025: ISRAEL GOLPEA PRIMERO (0-2.5)
 const o1=winE(t,0,2.6,.01,.3);
 if(o1>0)OV+=`<g opacity="${o1}">`+flagCirc(...S([33.6,31.0]),60,'il',t-.2)+band(230,300,1)+stampV(540,330,'13 DE JUNIO DE 2025',t-.1,'#ffd60a',0,56)+bigT(540,470,['ISRAEL GOLPEA PRIMERO'],t-.4,[72],['#fff'])+`</g>`;
 // ===== 2. +200 AVIONES (2.4-6.2)
 const o2=winE(t,2.4,6.3,.2,.4);
 if(o2>0){const e=t-2.4;OV+=`<g opacity="${o2}">`;
  JETS.forEach(j=>{const u=(t-j.t0)/j.dur;if(u<0||u>1.05)return;const A=S([LL2[0]+j.dx*.2,LL2[1]+j.dy*.15]),B=S(j.tg);const pts=bez(A,[(A[0]+B[0])/2,(A[1]+B[1])/2-60+j.dy*8],B,40);
   const uu=ease(clamp(u,0,1));OV+=trailV(pts,uu,'#ffffff',2,'',0).replace('stroke-width="2"','stroke-width="2" opacity=".35"');if(u<1){const [h,a]=headOf(pts,Math.max(uu,.02));OV+=jetTop(h[0],h[1],84,a,t,{blur:4,mark:'il',shx:10,shy:14});}
   else OV+=fireballV(B[0],B[1],clamp((u-1)/.05,0,1),60,j.dy*10|0);});
  JETS.forEach(j=>{const u=(t-j.t0)/j.dur;if(u>1&&u<1.6){const B=S(j.tg);OV+=fireballV(B[0],B[1],clamp((u-1)/.6,0,1),70,(j.dy*10|0)+3);}});
  const n=Math.round(200*ease(clamp((e-.3)/2.4,0,1)));OV+=band(230,240,clamp(e/.3,0,1))+`<text x="540" y="420" text-anchor="middle" ${FF} font-size="120" fill="#fff" stroke="#000" stroke-width="14" paint-order="stroke">+${n}</text>`+stickerV(540,1600,'AVIONES DE COMBATE',e-.6,64,0)+`</g>`;}
 // ===== 3. DRONES DEL MOSSAD CIEGAN DEFENSAS (6.2-9.6)
 const o3=winE(t,6.2,9.8,.25,.35);
 if(o3>0){const e=t-6.2;const b=S(BASE);OV+=`<g opacity="${o3}">`;
  RAD.forEach((r,i)=>{const q=S(r);const th=1.4+i*.3;const dead=e>th+.55;OV+=radar(q[0],q[1],t+i,1,dead?1:0);
   if(e>.9+i*.3&&e<th+.55){const u=clamp((e-.9-i*.3)/(th+.55-.9-i*.3),0,1);const pts=bez(b,[(b[0]+q[0])/2,(b[1]+q[1])/2-90],q,30);OV+=trailV(pts,u,'#ffd60a',2,'6 6',0);const [h,a]=headOf(pts,Math.max(u,.03));OV+=fpvTop(h[0],h[1],46,a,t);}
   if(dead&&e<th+1.3)OV+=fireballV(q[0],q[1],clamp((e-th-.55)/.75,0,1),70,i);});
  OV+=`<g transform="translate(${b[0]},${b[1]})"><rect x="-26" y="-18" width="52" height="36" fill="#1b1f24" stroke="#ffd60a" stroke-width="3"/><path d="M-26 -18 L0 -34 L26 -18" fill="#2a3038" stroke="#ffd60a" stroke-width="3"/></g>`+tagV(b[0],b[1]+70,['BASE SECRETA'],e-.3,34,'#ffd60a')+tagV(b[0],b[1]+106,['DEL MOSSAD'],e-.4,30,'#fff');
  OV+=band(230,300,clamp(e/.3,0,1))+tagV(540,330,['DRONES ESCONDIDOS'],e-.1,50,'#fff')+bigT(540,450,['DENTRO DE IRÁN'],e-.3,[84],['#ffd60a'])+stampV(540,1600,'DEFENSAS CIEGAS',e-2.0,RED,0,64)+`</g>`;}
 // ===== 4. CAEN GENERALES Y CIENTIFICOS (9.6-12)
 const o4=winE(t,9.6,12.1,.2,.35);
 if(o4>0){const e=t-9.6;OV+=`<g opacity="${o4}">`;TEH.forEach((p,i)=>{const q=S(p),ei=e-.2-i*.22;if(ei>0)OV+=fireballV(q[0],q[1],clamp(ei/1.4,0,1),95,i+20);});
  const q=S(THR);OV+=pinV(q[0],q[1],'TEHERÁN',e,-240,-150,32)+band(230,300,clamp(e/.3,0,1))+tagV(540,330,['CAEN'],e-.1,54,'#fff')+bigT(540,450,['GENERALES Y CIENTÍFICOS'],e-.3,[62],['#ffd60a'])+`</g>`;}
 // ===== 5. IRAN RESPONDE: 550 MISILES, 1.000 DRONES (12-16.2)
 const o5=winE(t,12.0,16.3,.2,.4);
 if(o5>0){const e=t-12.0;OV+=`<g opacity="${o5}">`;
  MIS.forEach(d=>{const ee=t-d.t0;if(ee<0)return;const u=ee/d.dur;const A=S(d.s),B=S(d.g);const pts=bez(A,[(A[0]+B[0])/2+d.bend,(A[1]+B[1])/2-180],B,50);const ui=d.iu;
   if(u<ui){OV+=trailV(pts,u,'#ffd0a0',4,'',1);const [h,a]=headOf(pts,Math.max(u,.02));OV+=missileTop(h[0],h[1],64,a,t);
    if(u>ui-.16&&ui<1){const C0=S([35.3,31.7]);const v=clamp((u-ui+.16)/.16,0,1);const M2=headOf(pts,ui)[0];OV+=trailV(bez(C0,[(C0[0]+M2[0])/2,(C0[1]+M2[1])/2-50],M2,20),v,'#3de0ff',3,'',1);}}
   else{const M2=headOf(pts,Math.min(ui,1))[0];const k=clamp((u-ui)/.3,0,1);if(k<1)OV+=ui<1?burstV(M2[0],M2[1],k,'#ffb347',55):fireballV(M2[0],M2[1],k,70,5);}});
  const nm=Math.round(550*ease(clamp((e-.4)/3,0,1))),nd=Math.round(1000*ease(clamp((e-.8)/3,0,1)));
  OV+=flagCirc(...S([53.0,32.0]),60,'ir',e-.1)+band(230,240,clamp(e/.3,0,1))+bigT(540,390,['IRÁN RESPONDE'],e-.1,[90],['#fff']);
  OV+=`<rect y="1400" width="${Wd}" height="340" fill="#000" opacity="${.5*clamp((e-.3)/.3,0,1)}"/>`+(e>.4?`<text x="300" y="1560" text-anchor="middle" ${FF} font-size="100" fill="#fff" stroke="#000" stroke-width="12" paint-order="stroke">${nm}</text><text x="780" y="1560" text-anchor="middle" ${FF} font-size="100" fill="#fff" stroke="#000" stroke-width="12" paint-order="stroke">${nd.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')}</text>`:'')+tagV(300,1640,['MISILES'],e-.6,46,'#ffd60a')+tagV(780,1640,['DRONES'],e-.9,46,'#ffd60a')+`</g>`;}
 // ===== 6. B-2: 18 HORAS DE VUELO (16.2-21.2)
 const o6=winE(t,16.2,21.3,.25,.35);
 if(o6>0){const e=t-16.2;const route=routeS(S,[[22,35.2],[30,35.6],[38,35.4],[45,35.2],FOR],10);const u=ease(clamp((e-.2)/4.4,0,1));OV+=`<g opacity="${o6}">`;
  [[0,0],[-85,-120],[-85,120]].forEach(([ox,oy],i)=>{const uu=clamp(u-i*.015,0,1);OV+=trailV(route,uu,'#ffffff',3,'14 12',i==0?1:0);const [h,a]=headOf(route,Math.max(uu,.02));const r=a*Math.PI/180;
   {const bx=h[0]+ox*1.6*Math.cos(r)-oy*1.6*Math.sin(r),by=h[1]+ox*1.6*Math.sin(r)+oy*1.6*Math.cos(r);OV+=`<circle cx="${bx}" cy="${by}" r="95" fill="#fff" opacity=".12" filter="url(#bl14)"/>`+b2Top(bx,by,200,a,{shx:18,shy:26});}});
  const fq=S(FOR);OV+=pinV(fq[0],fq[1],'FORDO',e-.5,20,-20,32);
  const hr=Math.round(18*ease(clamp((e-.2)/4.2,0,1)));OV+=flagCirc(160,640,60,'us',e-.1)+band(230,300,clamp(e/.3,0,1))+tagV(540,330,['ENTRA ESTADOS UNIDOS'],e-.1,50,'#fff')+bigT(540,450,['BOMBARDEROS B-2'],e-.3,[80],[JC]);
  OV+=`<rect y="1420" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp((e-.5)/.3,0,1)}"/>`+(e>.5?`<text x="540" y="1580" text-anchor="middle" ${FF} font-size="120" fill="#fff" stroke="#000" stroke-width="14" paint-order="stroke">${hr} H</text>`:'')+tagV(540,1660,['DE VUELO SIN ATERRIZAR'],e-.8,46,'#ffd60a')+`</g>`;}
 // ===== 7. FORDO: 14 BOMBAS (21.2-25) imagen satelital real
 const o7=winE(t,21.0,25.1,.4,.4);
 if(o7>0){const e=t-21.0;const zz=1+.08*e;const tf=(x,y)=>[540+(x-540)*zz,960+(y-960)*zz];
  OV+=`<g opacity="${o7}"><rect width="${Wd}" height="${Hd}" fill="#000"/><g transform="translate(${tf(0,0)[0]},${tf(0,0)[1]}) scale(${zz})"><image href="assets/fordo_hls.jpg" width="1080" height="1920" style="filter:contrast(1.6) saturate(1.2) brightness(.95)"/></g><rect width="${Wd}" height="${Hd}" fill="#081a3a" opacity=".18"/>`;
  const H=[[525,955],[548,968]];let nb=0;for(let i=0;i<14;i++){const tb=1.0+i*.17;if(e<tb)continue;nb++;const p=tf(...H[i%2]);const k=clamp((e-tb)/1.3,0,1);
   if(e-tb<.12){const yy=lerp(p[1]-600,p[1],(e-tb)/.12);OV+=`<line x1="${p[0]}" y1="${yy-120}" x2="${p[0]}" y2="${yy}" stroke="#fff" stroke-width="5" opacity=".8"/>`;}
   if(k<1)OV+=fireballV(p[0]+(i%3-1)*8,p[1]+(i%4-1.5)*6,k,150+i*6,i+40);}
  if(e<1.0){const p=tf(536,960);OV+=`<circle cx="${p[0]}" cy="${p[1]}" r="${70+10*Math.sin(t*8)}" fill="none" stroke="#ffd60a" stroke-width="5"/>`;}
  OV+=vignette()+band(230,300,clamp(e/.3,0,1))+tagV(540,330,['FORDO'],e-.1,60,'#ffd60a')+tagV(540,410,['PLANTA NUCLEAR BAJO LA MONTAÑA'],e-.3,40,'#fff');
  OV+=`<rect y="1440" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp((e-.9)/.3,0,1)}"/>`+(nb?`<text x="540" y="1590" text-anchor="middle" ${FF} font-size="120" fill="#fff" stroke="#000" stroke-width="14" paint-order="stroke">${nb}</text>`:'')+tagV(540,1670,['BOMBAS ROMPEBÚNKERES'],e-1.0,46,'#ffd60a');
  OV+=`<text x="1050" y="1880" text-anchor="end" font-family="Montserrat" font-weight="800" font-size="20" fill="#fff" opacity=".75" stroke="#000" stroke-width="3" paint-order="stroke">IMAGEN: NASA HLS / COPERNICUS SENTINEL-2</text></g>`;}
 // ===== 8. DOCE DIAS DE FUEGO (25-27.2)
 const o8=winE(t,24.9,27.3,.25,.35);
 if(o8>0){const e=t-24.9;OV+=`<g opacity="${o8}">`;BOOM.forEach(b=>{const k=(t-b.t0)/1.3;if(k>0&&k<1){const q=S(b.ll);OV+=fireballV(q[0],q[1],k,b.R,b.seed);}});
  const d=clamp(1+Math.floor(e/2.1*11),1,12);OV+=band(230,300,clamp(e/.3,0,1))+bigT(540,390,['12 DÍAS DE FUEGO'],e-.1,[84],['#fff'])+`<rect y="1440" width="${Wd}" height="260" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/><text x="540" y="1620" text-anchor="middle" ${FF} font-size="120" fill="#ffd60a" stroke="#000" stroke-width="14" paint-order="stroke">DÍA ${d}</text></g>`;}
 // ===== 9. SOLO ERA EL PRIMER ASALTO (27.2-29)
 const o9=winE(t,27.2,30,.25,.3);
 if(o9>0){const e=t-27.2;OV+=`<g opacity="${o9}">`+flagCirc(...S([35.0,31.4]),58,'il',e)+flagCirc(...S([53.0,32.6]),62,'ir',e-.1)+band(230,320,clamp(e/.3,0,1))+tagV(540,340,['Y SOLO ERA'],e-.1,58,'#fff')+bigT(540,470,['EL PRIMER ASALTO'],e-.3,[86],[RED])+`</g>`;}
 return g+OV+vignette();});
whenReady(['assets/me2_day.jpg','assets/fordo_hls.jpg']);
