// ISRAEL-IRAN PARTE 5 - 28 feb 2026: EE.UU. e Israel atacan juntos; bombas sobre el complejo del lider supremo; muere Jamenei;
// Iran responde contra Israel y bases de EE.UU. en el Golfo; cierra Ormuz (1/5 del petroleo); tregua en abril, rota en julio; hoy arden petroleros
regMap('me2','assets/me2_day.jpg',[15,50],[75,0]);
const D=30;
const IL=CP('Israel'),IR=CP('Iran');
const JC='#3d8bff',PC='#2fd46a',RED='#ff3b4a';
const K=[[0,46.6,30,.76],[3.0,46.6,30,.8],[3.6,46.5,32.5,.95],[5.6,46.5,32.5,1.0],[6.4,51.40,35.70,3.4],[9.6,51.40,35.70,3.8],[10.3,46.0,29.5,.82],[14.0,46.0,29.5,.86],[14.8,56.2,26.0,4.0],[25.9,56.2,26.0,4.4],[26.7,46.6,30,.78],[30,46.6,30,.82]];
const THR=[51.40,35.69],LEAD=[51.405,35.692];
const pIL=[35.0,31.4],pIR=[53.2,32.6];
const wA=P(pIL),wB=P(pIR),wM=[(wA[0]+wB[0])/2,(wA[1]+wB[1])/2-260];
const scrW=(c,w)=>[Wd/2+(w[0]-c.f[0])*c.z,Hd/2+(w[1]-c.f[1])*c.z];
const allyPts=c=>bez(scr(c,pIL),scrW(c,wM),scr(c,pIR),60);
// aviones: israelies desde el oeste, estadounidenses desde el Golfo / portaaviones
const R=rng(31);const JETS=[];for(let i=0;i<16;i++){const us=i%2==1;JETS.push({us,s:us?[58.5+R()*2,22.5+R()*1.5]:[35.2+R()*.6,31.8+R()*.8],g:[50.4+R()*2.6,34.2+R()*2.2],t0:3.5+R()*1.0,dur:1.9+R()*.4});}
// respuesta irani: Israel + bases del Golfo
const BASES=[[51.31,25.12],[54.55,24.25],[50.6,26.2],[48.1,28.9],[36.78,31.83],[42.44,33.79]];
const R2=rng(17);const SRC=[[47.0,34.3],[48.5,33.4],[50.0,34.6],[51.5,32.6],[52.6,29.6],[54.6,27.6],[56.3,27.2]];
const MIS=[];for(let i=0;i<34;i++){const toIL=i%2==0;const g=toIL?[34.8+R2()*.5,31.4+R2()*1.2]:BASES[Math.floor(R2()*BASES.length)];const s=toIL?SRC[Math.floor(R2()*4)]:SRC[3+Math.floor(R2()*4)];MIS.push({s,g,t0:10.6+i*.09+R2()*.1,dur:toIL?1.4+R2()*.3:.9+R2()*.3,iu:R2()<.7?.62+R2()*.3:1,bend:(R2()-.5)*80});}
// petroleros en Ormuz (detenidos) - posiciones lon/lat y angulo
const TK=[[[54.8,26.0],10],[[55.3,26.3],15],[[55.8,26.5],5],[[56.6,26.35],-30],[[56.85,25.85],-60],[[57.25,25.45],-35],[[57.65,25.15],-20],[[55.45,25.85],25],[[57.05,26.15],-45]];
const BURN=[1,3,5,7];
const lab=(q,txt,col,fs=40,o=1)=>o<=0?'':`<text x="${q[0]}" y="${q[1]}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="${fs}" letter-spacing="4" fill="${col}" stroke="#000" stroke-width="8" paint-order="stroke" opacity="${o}">${txt}</text>`;
const band=(y,h,o)=>`<rect y="${y}" width="${Wd}" height="${h}" fill="#000" opacity="${.5*o}"/>`;
// humo que sube (petroleros ardiendo)
function smokeV(x,y,t,seed,R0=60){let g='';const r=rng(seed);for(let i=0;i<7;i++){const ph=((t*.35+r())%1);const yy=y-ph*R0*4,xx=x+ph*R0*1.6+Math.sin(t*2+i)*8;g+=`<circle cx="${xx}" cy="${yy}" r="${R0*(.35+ph*.9)}" fill="#1a1a1a" opacity="${.55*(1-ph)}" filter="url(#bl14)"/>`;}
 const f=.8+.2*Math.sin(t*23+seed);return g+`<circle cx="${x}" cy="${y}" r="${R0*.55*f}" fill="#ff7a1a" opacity=".85" filter="url(#bl6)"/><circle cx="${x}" cy="${y}" r="${R0*.25*f}" fill="#ffe08a"/>`;}
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',ZP='',OV='';
 M+=styledMap('me2',1);
 const fz=lerp(1,.3,clamp((z-1.1)/.6,0,1));
 M+=flagFill('Israel','il',.82)+traceV(IL,JC,1,1,0)+flagFill('Iran','ir',.66*fz)+traceV(IR,PC,1,1,0);
 // Golfo: bordes y nombres durante la respuesta y en Ormuz
 const gO=winE(t,10.2,26.0,.3,.5);if(gO>0)M+=gulfBorders(t,10.3,gO);
 // relampagos cortos
 if(t>.3&&t<1.7){const o=winE(t,.3,1.7,.15,.4);ZP+=zapV(IR,'#ff8a8a',t,o,8,.035,.06,1,z)+zapV(IL,'#9fd0ff',t,o,5,.05,.08,2,z);}
 // barrera de Ormuz (mundo) + relampago al cerrarse
 const hA=P([56.05,26.95]),hB=P([56.45,25.95]);const HB=`M${hA[0]} ${hA[1]} L${hB[0]} ${hB[1]}`;
 if(t>15.0&&t<22.6){const u=ease(clamp((t-15.2)/.8,0,1));M+=`<path d="${HB}" fill="none" stroke="${RED}" stroke-width="${10/z}" stroke-linecap="round" pathLength="1" stroke-dasharray="${u} 1" opacity="${winE(t,15.0,22.6,.1,.4)}"/>`;if(t>15.9&&t<17.4)ZP+=zapV(HB,'#ffb0b0',t,winE(t,15.9,17.4,.1,.4),2,.2,.3,5,z);}
 if(t>26.8&&t<28.8){const o=winE(t,26.8,28.8,.15,.4);ZP+=zapV(IR,'#ff6b6b',t,o,8,.035,.06,6,z)+zapV(IL,'#ff6b6b',t,o,5,.05,.08,7,z);}
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity=".36"/><g transform="${camT(c)}">${ZP}</g>`;
 if(gO>0)OV+=gulfLabels(S,t,10.3,gO,['Iran','Jordan']);
 // ===== 1. OCHO MESES DESPUES: 28 FEB 2026 (0-3.4)
 const o1=winE(t,0,3.5,.01,.3);
 if(o1>0)OV+=`<g opacity="${o1}">`+lab([Math.max(S([34,33.6])[0],130),S([34,33.6])[1]],'ISRAEL',JC,44,1)+lab(S([55,31.2]),'IRÁN',PC,48,1)+band(230,300,1)+tagV(540,330,['OCHO MESES DESPUÉS'],t-.1,48,'#fff')+stampV(540,450,'28 DE FEBRERO DE 2026',t-.4,'#ffd60a',0,56)+`</g>`;
 // ===== 2. EE.UU. E ISRAEL ATACAN JUNTOS (3.4-6.4)
 const o2=winE(t,3.4,6.5,.2,.3);
 if(o2>0){const e=t-3.4;OV+=`<g opacity="${o2}">`;
  JETS.forEach(j=>{const u=(t-j.t0)/j.dur;if(u<0)return;const A=S(j.s),B=S(j.g);const pts=bez(A,[(A[0]+B[0])/2,(A[1]+B[1])/2-(j.us?-40:80)],B,40);
   if(u<1){const uu=ease(u);const [h,a]=headOf(pts,Math.max(uu,.02));OV+=jetTop(h[0],h[1],80,a,t,{blur:4,mark:j.us?'none':'il',c1:j.us?'#7d8791':undefined,shx:10,shy:14});}
   else if(u<1.6)OV+=fireballV(B[0],B[1],clamp((u-1)/.6,0,1),70,(j.t0*100)|0);});
  OV+=flagCirc(...S([37.0,28.6]),60,'il',e-.1)+flagCirc(...S([58.6,21.4]),60,'us',e-.3)+band(230,240,clamp(e/.3,0,1))+bigT(540,390,['ATACAN JUNTOS'],e-.1,[96],['#fff'])+`</g>`;}
 // ===== 3. COMPLEJO DEL LIDER SUPREMO / MUERE JAMENEI (6.4-10.2)
 const o3=winE(t,6.4,10.3,.25,.35);
 if(o3>0){const e=t-6.4;const q=S(LEAD);OV+=`<g opacity="${o3}">`;
  if(e<1.6)OV+=`<circle cx="${q[0]}" cy="${q[1]}" r="${80+12*Math.sin(t*8)}" fill="none" stroke="#ffd60a" stroke-width="5"/>`+tagV(q[0],q[1]-120,['COMPLEJO DEL'],e-.2,36,'#fff')+tagV(q[0],q[1]-80,['LÍDER SUPREMO'],e-.3,40,'#ffd60a');
  [0,1,2,3,4,5].forEach(i=>{const tb=1.2+i*.18;if(e>tb)OV+=`${e-tb<.1?`<line x1="${q[0]}" y1="${q[1]-500*(1-(e-tb)/.1)-100}" x2="${q[0]}" y2="${q[1]-500*(1-(e-tb)/.1)}" stroke="#fff" stroke-width="5"/>`:''}`+fireballV(q[0]+(i%3-1)*40,q[1]+(i%2?30:-20),clamp((e-tb-.1)/1.6,0,1),170+i*10,60+i);});
  OV+=band(230,300,clamp(e/.3,0,1))+tagV(540,330,['LAS BOMBAS CAEN SOBRE'],e-.1,46,'#fff')+bigT(540,450,['TEHERÁN'],e-.3,[96],['#ffd60a'])+stampV(540,1600,'MUERE JAMENEI',e-2.0,RED,0,80)+`</g>`;}
 // ===== 4. IRAN RESPONDE CON TODO (10.2-14.6)
 const o4=winE(t,10.2,14.7,.2,.4);
 if(o4>0){const e=t-10.2;OV+=`<g opacity="${o4}">`;
  BASES.forEach((b,i)=>{const q=S(b);OV+=`<g transform="translate(${q[0]},${q[1]})"><circle r="16" fill="#0a2a6b" stroke="#fff" stroke-width="3"/>${starP(0,0,10,'#fff')}</g>`;});
  MIS.forEach(d=>{const ee=t-d.t0;if(ee<0)return;const u=ee/d.dur;const A=S(d.s),B=S(d.g);const pts=bez(A,[(A[0]+B[0])/2+d.bend,(A[1]+B[1])/2-150],B,50);const ui=d.iu;
   if(u<ui){OV+=trailV(pts,u,'#ffd0a0',4,'',1);const [h,a]=headOf(pts,Math.max(u,.02));OV+=missileTop(h[0],h[1],60,a,t);}
   else{const M2=headOf(pts,Math.min(ui,1))[0];const k=clamp((u-ui)/.35,0,1);if(k<1)OV+=ui<1?burstV(M2[0],M2[1],k,'#ffb347',50):fireballV(M2[0],M2[1],k,70,7);}});
  OV+=flagCirc(...S([53.6,32.6]),60,'ir',e-.1)+band(230,300,clamp(e/.3,0,1))+bigT(540,370,['IRÁN RESPONDE'],e-.1,[90],['#fff'])+tagV(540,465,['CONTRA ISRAEL Y LAS BASES DE EE. UU.'],e-.4,38,'#ffd60a')+`</g>`;}
 // ===== 5-7. ORMUZ: CIERRE, TREGUA/ROTA, PETROLEROS ARDIENDO (14.6-26.4)
 const o5=winE(t,14.6,26.5,.3,.4);
 if(o5>0){const e=t-14.6;OV+=`<g opacity="${o5}">`;
  TK.forEach(([ll,a],i)=>{const q=S(ll);OV+=tankerTop(q[0],q[1],130,-a,{wake:0});});
  const burnOn=t>22.0;if(burnOn)BURN.forEach((i,k)=>{const q=S(TK[i][0]);const eb=t-22.2-k*.35;if(eb>0){if(eb<1.2)OV+=fireballV(q[0],q[1],clamp(eb/1.2,0,1),110,80+k);OV+=smokeV(q[0],q[1],t,90+k,clamp(eb/.8,0,1)*55);}});
  const mid=S([56.25,26.45]);OV+=lab([mid[0]-260,mid[1]-170],'IRÁN',PC,46,1);
  // titulos por fase
  const p1=winE(t,14.6,19.2,.25,.3),p2=winE(t,19.1,22.3,.25,.3),p3=winE(t,22.2,26.5,.25,.4);
  if(p1>0){const ee=t-14.6;OV+=`<g opacity="${p1}">`+band(230,300,1)+tagV(540,330,['ESTRECHO DE ORMUZ'],ee-.1,52,'#fff')+stampV(540,455,'CERRADO',ee-1.3,RED,0,84)+`<rect y="1420" width="${Wd}" height="300" fill="#000" opacity=".5"/><text x="540" y="1590" text-anchor="middle" ${FF} font-size="130" fill="#ffd60a" stroke="#000" stroke-width="14" paint-order="stroke" opacity="${clamp((ee-2.0)/.3,0,1)}">1 / 5</text>`+tagV(540,1670,['DEL PETRÓLEO DEL MUNDO'],ee-2.3,46,'#fff')+`</g>`;}
  if(p2>0){const ee=t-19.1;const ch=(x,y,mo,txt,col,e2)=>{if(e2<=0)return '';const k=back(clamp(e2/.35,0,1));return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-200" y="-130" width="400" height="260" rx="18" fill="#000" fill-opacity=".7" stroke="${col}" stroke-width="6"/><text y="-40" text-anchor="middle" ${FF} font-size="64" fill="#fff">${mo}</text><text y="70" text-anchor="middle" ${FF} font-size="76" fill="${col}">${txt}</text></g>`;};
   OV+=`<g opacity="${p2}">`+band(230,240,1)+bigT(540,390,['2026'],ee-.1,[100],['#fff'])+ch(300,1520,'ABRIL','TREGUA','#3dff7a',ee-.3)+ch(780,1520,'JULIO','ROTA',RED,ee-1.4)+(ee>1.4?`<path d="M780 1390 L760 1470 L800 1520 L770 1600 L790 1650" fill="none" stroke="${RED}" stroke-width="8" opacity="${clamp((ee-1.5)/.2,0,1)}"/>`:'')+`</g>`;}
  if(p3>0){const ee=t-22.2;OV+=`<g opacity="${p3}">`+band(230,300,1)+tagV(540,330,['HOY'],ee-.1,56,'#fff')+bigT(540,450,['PETROLEROS EN LLAMAS'],ee-.3,[74],[RED])+stampV(540,1600,'DICIEMBRE 2026',ee-.9,'#ffd60a',0,64)+`</g>`;}
  OV+=`</g>`;}
 // ===== 8. SIN CAMINO DE VUELTA (26.4-30)
 const o8=winE(t,26.4,31,.3,.3);
 if(o8>0){const e=t-26.4;const pts=allyPts(c);const br=clamp((e-1.0)/.6,0,1);const n=pts.length,h=Math.floor(n/2);
  const L=pts.slice(0,h).map(p=>[p[0]-br*40,p[1]+br*80]),R2=pts.slice(h).map(p=>[p[0]+br*40,p[1]+br*80]);
  OV+=`<g opacity="${o8}">`+trailV(L,ease(clamp(e/.6,0,1)),br>0?RED:'#ffd60a',8,'',1)+trailV(R2,ease(clamp(e/.6,0,1)),br>0?RED:'#ffd60a',8,'',1)+(br>0&&br<1?burstV(pts[h][0],pts[h][1],br,RED,110):'');
  OV+=flagCirc(...S(pIL),58,'il',e)+flagCirc(...S(pIR),62,'ir',e-.1)+band(230,320,clamp(e/.3,0,1))+tagV(540,340,['VIEJOS ALIADOS'],e-.1,58,'#fff')+bigT(540,470,['SIN CAMINO DE VUELTA'],e-.5,[72],[RED])+`</g>`;
  OV+=`<rect width="${Wd}" height="${Hd}" fill="#000" opacity="${clamp((t-29.2)/.8,0,1)}"/>`;}
 return g+OV+vignette();});
whenReady(['assets/me2_day.jpg']);
