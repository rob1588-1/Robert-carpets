// IRAN PARTE 1 - Ucrania caza Shaheds desde hace 4 anos, 57.000 drones, ahora en el Golfo, EE.UU. pidio ayuda,
// Zelenski confirma derribos, 200 especialistas en 5 paises, les pagan con diesel y petroleo
regMap('eeu','assets/eeu_day.jpg',[20,62],[60,40]);regMap('me','assets/mideast_day.jpg',[28,44],[68,8]);
const D=27,TX=8.2; // TX: cambio de mapa Ucrania -> Golfo
const UA=CP('Ukraine'),RU=CP('Russia'),IR=CP('Iran');
const GC=[['Saudi Arabia','sa',[44.5,23.6]],['Qatar','qa',[51.2,25.3]],['United Arab Emirates','ae',[52.9,23.5]],['Kuwait','kw',[47.6,29.3]],['Jordan','jo',[36.6,31.0]]].map(([n,f,c])=>({n,f,c,d:CP(n)}));
const KA=[[0,33.6,50.4,1.55],[TX,32.8,50.2,1.72]];
const KB=[[TX,49.5,27.6,1.30],[10.6,50.2,27.0,1.42],[13.0,50.2,27.0,1.45],[18.0,51.0,27.2,1.55],[18.9,43.0,26.8,1.12],[23.0,43.0,26.8,1.15],[23.9,54.6,25.6,2.3],[27,55.2,25.4,2.45]];
// drones rusos (diseno irani) sobre Ucrania
const R1=rng(11);const SRC=[[39.6,52.2],[41.2,49.6],[38.8,47.4],[37.4,54.2],[42.0,51.0],[34.2,45.4]],TGT=[[30.52,50.45],[36.23,49.99],[30.73,46.48],[35.04,48.46],[24.03,49.84],[35.14,47.84],[32.0,49.4],[28.6,50.2]];
const DR=[];for(let i=0;i<26;i++)DR.push({s:SRC[i%SRC.length],g:TGT[Math.floor(R1()*TGT.length)],t0:.3+i*.29+R1()*.2,dur:2.6+R1()*.8,hit:R1()<.8,bend:(R1()-.5)*160});
// drones iranies sobre el Golfo
const R2=rng(5);const ISRC=[[50.8,30.4],[52.6,29.2],[54.6,27.9],[56.4,27.2],[49.2,31.6]],ITGT=[[47.98,29.37],[51.53,25.29],[54.37,24.45],[55.27,25.2],[50.1,26.3],[49.6,25.4]];
const IDR=[];for(let i=0;i<12;i++)IDR.push({s:ISRC[i%ISRC.length],g:ITGT[Math.floor(R2()*ITGT.length)],t0:13.4+i*.33+R2()*.2,dur:2.2+R2()*.5,hit:R2()<.85,bend:(R2()-.5)*140});
function swarm(S,list,t,col){let o='';list.forEach(d=>{const e=t-d.t0;if(e<0)return;const u=e/d.dur;const A=S(d.s),B=S(d.g);const pts=bez(A,[(A[0]+B[0])/2+d.bend,(A[1]+B[1])/2-40],B,50);
  const ui=d.hit?.74:1;const uu=Math.min(u,ui);const fade=u>ui+.3?0:1;if(fade<=0)return;
  o+=`<g opacity="${fade}">`+trailV(pts,uu,col,3,'10 8',1);
  if(u<ui){const [h,a]=headOf(pts,Math.max(uu,.02));o+=shahedTop(h[0],h[1],72,a,t,{color:'#e8e8e8',shadow:10});}
  if(d.hit){const M=headOf(pts,ui)[0];const ui0=ui-.32;// cazador
   if(u>ui0){const v=ease(clamp((u-ui0)/.32,0,1));const C0=[B[0]+(d.bend>0?-90:90),B[1]+60];const cp=bez(C0,[(C0[0]+M[0])/2,(C0[1]+M[1])/2+40],M,30);
    if(u<ui){o+=trailV(cp,v,'#3de0ff',3,'',1);const [hh]=headOf(cp,Math.max(v,.04));o+=`<circle cx="${hh[0]}" cy="${hh[1]}" r="13" fill="#3de0ff" opacity=".45" filter="url(#bl6)"/><circle cx="${hh[0]}" cy="${hh[1]}" r="6" fill="#fff"/>`;}}
   if(u>=ui)o+=burstV(M[0],M[1],clamp((u-ui)/.3,0,1),'#ffb347',48);}
  o+=`</g>`;});return o;}
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
setScene(t=>{const A=t<TX;const c=cam(A?KA:KB,t);const S=ll=>scr(c,ll);let M='',OV='';
 M+=styledMap(A?'eeu':'me',1);
 if(A){M+=traceV(RU,'#ff3b4a',1,.55,.05)+traceV(UA,'#ffd60a',ease(clamp((t-.5)/1.2,0,1)),1,.1);}
 else{
  const sg=[TX,10.8,13.2,18.8,23.6].filter(x=>x<=t).pop();if(sg!==18.8){M+=gulfBorders(t,sg+.2,1);OV+=gulfLabels(S,t,sg+.2,1);}
  if(t>13.0&&t<18.8)M+=traceV(IR,'#ff3b4a',ease(clamp((t-13.3)/1.0,0,1)),winE(t,13.0,18.8,.01,.4),.1);
  GC.forEach((g,i)=>{const t0=19.0+i*.75;if(t>t0&&t<23.6)M+=traceV(g.d,'#3de0ff',ease(clamp((t-t0)/.8,0,1)),winE(t,t0,23.6,.01,.4),.14);});}
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity="${A?.3:.5}"/>`;
 // ===== 1. CUATRO ANOS CAZANDO SHAHEDS (Ucrania) =====
 if(A){[[[31.2,48.6],'UCRANIA','#ffd60a'],[[38.6,52.9],'RUSIA','#ff5a5a']].forEach(([p,l,cl],i)=>{const q=S(p);OV+=`<text x="${q[0]}" y="${q[1]}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="40" letter-spacing="4" fill="${cl}" stroke="#000" stroke-width="8" paint-order="stroke" opacity="${clamp((t-.8-i*.2)/.3,0,1)*(1-clamp((t-TX+.35)/.35,0,1))}">${l}</text>`;});OV+=swarm(S,DR,t,'#ff5a5a');
  const o=1-clamp((t-TX+.35)/.35,0,1);OV+=`<g opacity="${o}">`;
  OV+=flagCirc(170,560,62,'ua',t-.6)+bigT(540,300,['4 AÑOS','CAZANDO SHAHEDS'],t-.2,[100,70],['#fff','#ffd60a']);
  // dron de diseno irani destacado
  if(t<4.6){const e=t-1.6,a=winE(t,1.6,4.6,.3,.3);if(e>0){OV+=`<g opacity="${a}"><rect x="610" y="1380" width="400" height="300" rx="18" fill="#000" fill-opacity=".55" stroke="#ffd60a" stroke-width="4"/>`+shahedTop(810,1500,210,-90+8*Math.sin(t*2),t,{color:'#e8e8e8'})+flagCirc(660,1420,34,'ir',e-.3)+tagV(810,1650,['DISEÑO IRANÍ'],e-.4,36,'#ffd60a')+`</g>`;}}
  // contador
  if(t>4.4){const e=t-4.4,n=57549*ease(clamp(e/2.4,0,1));OV+=`<rect y="1360" width="${Wd}" height="380" fill="#000" opacity="${.45*clamp(e/.3,0,1)}"/>`+bigT(540,1500,['+'+fmt(Math.floor(n/1000)*1000)],e,[150],['#fff'])+stickerV(540,1640,'DRONES EN 10 MESES',e-.6,54,-3);}
  OV+=`</g>`;}
 // transicion: destello
 const fl=winE(t,TX-.25,TX+.3,.25,.3);
 if(!A){
  // ===== 2. AHORA, EN EL GOLFO PERSICO =====
  if(t<11.1){const e=t-TX,o=winE(t,TX,11.1,.2,.35);const G=S([51.2,26.9]);const top=[180,-40];const pts=bez(top,[G[0]-300,(G[1]+top[1])/2],G,60);const u=ease(clamp((e-.3)/1.2,0,1));
   OV+=`<g opacity="${o}">`+trailV(pts,u,'#ffd60a',6)+(u>0&&u<1?flagCirc(...headOf(pts,u)[0],40,'ua',1):'')+(u>=1?flagCirc(G[0],G[1],52,'ua',e-1.5):'');
   OV+=pinV(S([51.6,26.0])[0],S([51.6,26.0])[1],'GOLFO PÉRSICO',e-1.4,-150,120,34)+bigT(540,320,['HOY'],e-.2,[110],['#ffd60a'])+tagV(540,410,['LOS CAZADORES ESTÁN AQUÍ'],e-.5,44,'#fff')+`</g>`;}
  // ===== 3. EE.UU. PIDIO AYUDA =====
  if(t>10.8&&t<13.6){const e=t-10.8,o=winE(t,10.8,13.6,.3,.35);const p0=S([49.0,28.6]),p1=S([52.6,26.4]);const u=clamp((e)/2.8,0,1);
   OV+=`<g opacity="${o}">`+destroyerTop(lerp(p0[0],p1[0],u),lerp(p0[1],p1[1],u),210,Math.atan2(p1[1]-p0[1],p1[0]-p0[0])*180/Math.PI,{wake:.7,flag:'us'});
   OV+=flagCirc(330,560,70,'us',e-.3)+flagCirc(750,560,70,'ua',e-.6)+`<line x1="430" y1="560" x2="${lerp(430,650,ease(clamp((e-.8)/.5,0,1)))}" y2="560" stroke="#fff" stroke-width="6" stroke-dasharray="14 10"/>`;
   OV+=stampV(540,1560,'EE. UU. PIDIÓ AYUDA',e-1.1,'#ffd60a',-6,50)+`</g>`;}
  // ===== 4. ZELENSKI LO CONFIRMO: derribos en el Golfo =====
  if(t>13.2&&t<19.0){const e=t-13.2,o=winE(t,13.2,19.0,.3,.4);OV+=`<g opacity="${o}">`+swarm(S,IDR,t,'#ff5a5a');
   const ir=S([53.5,31.0]);OV+=flagCirc(ir[0],ir[1],56,'ir',e-.6);
   OV+=`<rect y="230" width="${Wd}" height="250" fill="#000" opacity="${.45*clamp(e/.3,0,1)}"/>`+bigT(540,340,['ABRIL DE 2026'],e-.2,[84],['#fff'])+tagV(540,430,['ZELENSKI LO CONFIRMÓ'],e-.5,48,'#ffd60a');
   OV+=stickerV(540,1620,'SHAHEDS DERRIBADOS',e-2.4,56,-4)+`</g>`;}
  // ===== 5. +200 ESPECIALISTAS EN 5 PAISES =====
  if(t>18.8&&t<23.8){const e=t-18.8,o=winE(t,18.8,23.8,.3,.4);OV+=`<g opacity="${o}">`;
   GC.forEach((gc,i)=>{const p=S(gc.c);const dx=gc.n==='Qatar'?40:gc.n==='Kuwait'?-10:0,dy=gc.n==='Qatar'?-40:gc.n==='Kuwait'?-40:0;OV+=flagCirc(p[0]+dx,p[1]+dy,52,gc.f,e-.4-i*.75);});
   OV+=`<rect y="1430" width="${Wd}" height="330" fill="#000" opacity="${.45*clamp((e-.2)/.3,0,1)}"/>`+flagCirc(540,1520,48,'ua',e-.3)+bigT(540,1660,['+200 ESPECIALISTAS'],e-.5,[78],['#fff']);
   OV+=tagV(540,330,['ARABIA SAUDITA · CATAR · EMIRATOS'],e-.6,40,'#3de0ff')+tagV(540,390,['KUWAIT · JORDANIA'],e-2.8,40,'#3de0ff')+`</g>`;}
  // ===== 6. LES PAGAN CON DIESEL Y PETROLEO =====
  if(t>23.6){const e=t-23.6,o=clamp(e/.3,0,1);const a=S([53.6,26.3]),b=S([57.6,24.6]);const u=clamp(e/3.4,0,1);
   OV+=`<g opacity="${o}">`+pinV(S([56.3,26.55])[0],S([56.3,26.55])[1],'ORMUZ',e-.4,20,-20,32)+tankerTop(lerp(a[0],b[0],u),lerp(a[1],b[1],u),300,Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI,{wake:.8});
   OV+=`<rect y="230" width="${Wd}" height="250" fill="#000" opacity="${.45*clamp(e/.3,0,1)}"/>`+bigT(540,375,['¿CÓMO LES PAGAN?'],e-.2,[82],['#fff']);
   OV+=stampV(540,1580,'DIÉSEL Y PETRÓLEO',e-1.4,'#ffd60a',-6,72)+`</g>`;}
 }
 return g+vignette()+OV+(fl>0?`<rect width="${Wd}" height="${Hd}" fill="#fff" opacity="${fl*.9}"/>`:'');});
whenReady(['assets/eeu_day.jpg','assets/mideast_day.jpg']);
