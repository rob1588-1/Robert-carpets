// IRAN PARTE 3 - Iran ya no usa drones baratos, Hadid-110 3D, muy rapido para interceptores de helice,
// lanzador doble (noviembre), misiles hibridos contra Patriot/THAAD, Ucrania ya derribo drones a reaccion, cierre
regMap('me','assets/mideast_day.jpg',[28,44],[68,8]);regMap('men','assets/mideast_night.jpg',[28,44],[68,8]);
const D=30;
clip3d('hadid3d.html',4.4,11.0,e=>Math.min(e*1.4,9.6));
const IR=CP('Iran'),QA=CP('Qatar');
const K=[[0,53.5,30.8,1.55],[4.4,53.0,30.4,1.7],[11.0,52.4,26.8,2.0],[14.0,52.6,27.2,2.05],[14.6,52.6,29.6,1.55],[19.0,52.4,29.2,1.6],[19.6,51.6,26.0,2.2],[23.0,51.6,26.0,2.3],[23.4,51.8,26.6,2.0],[26.0,51.8,26.6,2.1],[26.4,51.0,27.4,1.35],[30,51.0,27.4,1.42]];
const LCH=[52.4,32.2],UDE=[51.32,25.12];
const R3=rng(9);const LAB=[];for(let i=0;i<14;i++){const fromIran=i%2==0;LAB.push({s:fromIran?[50+R3()*7,28.5+R3()*3]:[46+R3()*9,23+R3()*4],g:fromIran?[47+R3()*9,23.5+R3()*3]:[50+R3()*6,28+R3()*3],t0:26.4+i*.18,col:fromIran?'#ff5a5a':(i%4==1?'#3de0ff':'#9fc4ff')});}
setScene(t=>{const fl=winE(t,4.15,4.65,.25,.25)+winE(t,10.75,11.25,.25,.25);
 if(t>=4.4&&t<11.0)return fl>0?`<rect width="${Wd}" height="${Hd}" fill="#fff" opacity="${clamp(fl,0,1)*.9}"/>`:'';
 const c=cam(K,t);const S=ll=>scr(c,ll);const night=clamp((t-26.0)/.6,0,1);let M=(night<1?styledMap('me',1):'')+(night>0?mapImg('men',night):''),OV='';
 const sg=[0,11.0,14.4,19.4,23.2,26.2].filter(x=>x<=t).pop();M+=gulfBorders(t,sg+.2,1);OV+=gulfLabels(S,t,sg+.2,1,sg===14.4?['Iran']:[]);
 if(t<4.6||(t>14.4&&t<19.2))M+=traceV(IR,'#ff3b4a',ease(clamp((t-(t<5?.4:14.8))/1.0,0,1)),1,.1);
 if(t>19.4&&t<23.2)M+=traceV(QA,'#3de0ff',ease(clamp((t-19.7)/.7,0,1)),winE(t,19.4,23.2,.01,.3),.15);
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity="${.65*(1-night)+.2*night}"/>`+vignette();
 // ===== 1. IRAN YA NO APUESTA POR DRONES BARATOS =====
 if(t<4.6){const e=t,o=1-clamp((t-4.3)/.3,0,1);OV+=`<g opacity="${o}">`;
  [[51.5,31.6],[54.6,30.4],[56.2,28.6],[52.6,29.2]].forEach((p,i)=>{const q=S(p),a=clamp((e-.8-i*.2)/.3,0,1);if(a<=0)return;OV+=`<g opacity="${a}">`+shahedTop(q[0],q[1],90,200,t,{color:'#e8e8e8'});
   const x=clamp((e-2.2-i*.15)/.25,0,1);if(x>0)OV+=`<g stroke="#ff3b4a" stroke-width="10" stroke-linecap="round"><line x1="${q[0]-40}" y1="${q[1]-40}" x2="${q[0]-40+80*x}" y2="${q[1]-40+80*x}"/><line x1="${q[0]+40}" y1="${q[1]-40}" x2="${q[0]+40-80*x}" y2="${q[1]-40+80*x}"/></g>`;OV+=`</g>`;});
  OV+=flagCirc(540,560,64,'ir',e-.3)+bigT(540,330,['IRÁN TOMÓ NOTA'],e-.1,[86],['#fff']);
  OV+=`<rect y="1360" width="${Wd}" height="380" fill="#000" opacity="${.5*clamp((e-1.0)/.3,0,1)}"/>`+flagCirc(160,1440,44,'us',e-1.1)+tagV(560,1455,['JEFE DEL COMANDO CENTRAL'],e-1.2,36,'#9fc4ff')+bigT(540,1580,['«YA NO USA','DRONES BARATOS»'],e-1.5,[64,64],['#fff','#ffd60a'])+`</g>`;}
 // ===== 2. DEMASIADO RAPIDO PARA INTERCEPTORES DE HELICE =====
 if(t>=11.0&&t<14.5){const e=t-11.0,o=winE(t,11.0,14.5,.01,.35);OV+=`<g opacity="${o}">`;
  const A=S([55.0,27.9]),B=S([50.2,25.9]);const hp=bez(A,[(A[0]+B[0])/2,(A[1]+B[1])/2-90],B,60);const uh=clamp(e/2.4,0,1);
  const C0=S([51.6,24.9]);const meet=headOf(hp,.45)[0];const cp=bez(C0,[C0[0]+150,C0[1]-30],[meet[0]-40,meet[1]+60],60);const uc=ease(clamp((e-.2)/3.0,0,1))*.9;
  OV+=trailV(hp,uh,'#ffb347',5,'',1);if(uh<1){const [h,a]=headOf(hp,Math.max(uh,.02));OV+=hadidTop(h[0],h[1],130,a,t)+tagV(h[0],h[1]-90,['500 KM/H'],e-.2,38,'#ffb347');}
  else{const q=hp[hp.length-1];OV+=burstV(q[0],q[1],clamp((e-2.4)/.8,0,1),'#ffb347',120);}
  const [ch,ca]=headOf(cp,Math.max(uc,.03));OV+=trailV(cp,uc,'#3de0ff',4,'',1)+stingTop(ch[0],ch[1],80,ca,t)+tagV(ch[0],ch[1]+80,['300 KM/H'],e-.5,34,'#3de0ff');
  OV+=bigT(540,330,['DEMASIADO RÁPIDO'],e-.2,[84],['#ffd60a'])+tagV(540,420,['PARA LOS DRONES DE HÉLICE'],e-.5,42,'#fff')+`</g>`;}
 // ===== 3. NOVIEMBRE: LANZADOR DOBLE =====
 if(t>=14.4&&t<19.4){const e=t-14.4,o=winE(t,14.4,19.4,.3,.35);const L=S(LCH);OV+=`<g opacity="${o}">`;
  const tg=[S([50.6,26.2]),S([54.4,24.5])];
  tg.forEach((T,i)=>{const L2=[L[0]+(i?14:-14),L[1]];const pts=bez(L2,[(L2[0]+T[0])/2+(i?120:-120),Math.min(L2[1],T[1])-420],T,80);const u=ease(clamp((e-1.6)/2.4,0,1));
   OV+=trailV(pts,u,'#fff',4,'',1);if(u>0&&u<1){const [h,a]=headOf(pts,Math.max(u,.02));OV+=missileTop(h[0],h[1],150,a,t);}if(u>=1)OV+=burstV(T[0],T[1],clamp((e-4.0)/.8,0,1),'#ffb347',90);});
  // lanzador (camion visto desde arriba) con dos misiles
  OV+=`<g transform="translate(${L[0]},${L[1]}) rotate(-20)" filter="url(#shd)"><rect x="-70" y="-22" width="140" height="44" rx="5" fill="#5a5d45" stroke="#1d1e16" stroke-width="2"/><rect x="40" y="-20" width="34" height="40" rx="4" fill="#4a4d38"/>${e<1.6?`<rect x="-64" y="-17" width="100" height="13" rx="6" fill="#d9dde2"/><rect x="-64" y="4" width="100" height="13" rx="6" fill="#d9dde2"/>`:''}</g>`;
  if(e>1.5&&e<2.6)OV+=`<circle cx="${L[0]}" cy="${L[1]}" r="${60+(e-1.5)*120}" fill="#ffd27a" opacity="${.5*(1-(e-1.5)/1.1)}" filter="url(#bl14)"/>`;
  OV+=pinV(L[0],L[1],'IRÁN',e-.4,40,60,32)+bigT(540,330,['NOVIEMBRE'],e-.2,[96],['#fff'])+stickerV(540,1600,'DOS MISILES A LA VEZ',e-.9,56,-3)+`</g>`;}
 // ===== 4. MISILES HIBRIDOS CONTRA PATRIOT Y THAAD =====
 if(t>=19.4&&t<23.4){const e=t-19.4,o=winE(t,19.4,23.4,.3,.35);const B=S(UDE);OV+=`<g opacity="${o}">`;
  const dm=ease(clamp((e-.3)/.6,0,1));OV+=`<circle cx="${B[0]}" cy="${B[1]}" r="${230*dm}" fill="#3de0ff" fill-opacity=".1" stroke="#3de0ff" stroke-width="4"/><circle cx="${B[0]}" cy="${B[1]}" r="${150*dm}" fill="none" stroke="#3de0ff" stroke-width="3" stroke-dasharray="12 8"/>`;
  OV+=tagV(B[0]+250,B[1]+40,['PATRIOT'],e-.6,34,'#3de0ff','end')+tagV(B[0]-250,B[1]-170,['THAAD'],e-.8,34,'#3de0ff','start');
  const A=S([53.4,29.4]);const N=90,pts=[];for(let i=0;i<=N;i++){const q=i/N;const x=lerp(A[0],B[0],q),y=lerp(A[1],B[1],q);const zz=Math.sin(q*Math.PI*5)*90*Math.sin(q*Math.PI);pts.push([x+zz,y]);}
  const u=clamp((e-.9)/2.4,0,1);OV+=trailV(pts,u,'#ff5a5a',4,'',1);if(u>0&&u<1){const [h,a]=headOf(pts,Math.max(u,.02));OV+=missileTop(h[0],h[1],100,a,t,{color:'#c9ccd0'});}if(u>=1)OV+=burstV(B[0],B[1],clamp((e-3.3)/.6,0,1),'#ff5a5a',120);
  OV+=bigT(540,330,['MISILES HÍBRIDOS'],e-.2,[84],['#ff5a5a'])+tagV(540,420,['ANUNCIADOS POR IRÁN'],e-.5,40,'#fff')+stickerV(540,1640,'HECHOS PARA BURLAR DEFENSAS',e-1.4,46,-3)+`</g>`;}
 // ===== 5. UCRANIA YA DERRIBO DRONES A REACCION =====
 if(t>=23.2&&t<26.4){const e=t-23.2,o=winE(t,23.2,26.4,.3,.35);OV+=`<g opacity="${o}">`;
  const A=S([54.6,27.6]),B=S([50.0,25.6]);const hp=bez(A,[(A[0]+B[0])/2,(A[1]+B[1])/2-70],B,60);const hit=.55;const uh=clamp(e/3.2,0,1);const P=headOf(hp,hit)[0];
  const C0=S([51.0,24.6]);const cp=bez(C0,[C0[0]+60,C0[1]-200],P,60);const uc=ease(clamp((e-.2)/(hit*3.2-.2),0,1));
  OV+=trailV(hp,Math.min(uh,hit),'#ffb347',5,'',1);
  if(uh<hit){const [h,a]=headOf(hp,Math.max(uh,.02));OV+=hadidTop(h[0],h[1],130,a,t);const [ch,ca]=headOf(cp,Math.max(uc,.03));OV+=trailV(cp,uc,'#3de0ff',4,'',1)+stingTop(ch[0],ch[1],80,ca,t);}
  else{OV+=trailV(cp,1,'#3de0ff',4,'',1)+burstV(P[0],P[1],clamp((e-hit*3.2)/.8,0,1),'#ffb347',150)+stampV(540,1600,'DERRIBADO',e-hit*3.2-.1,'#ffd60a',-6,80);}
  OV+=flagCirc(540,560,64,'ua',e-.3)+bigT(540,330,['PERO UCRANIA'],e-.1,[86],['#fff'])+tagV(540,420,['YA DERRIBÓ DRONES A REACCIÓN'],e-.4,40,'#3de0ff')+`</g>`;}
 // ===== 6. CIERRE: el cielo del Golfo, laboratorio de guerra =====
 if(t>=26.2){const e=t-26.2,o=clamp(e/.4,0,1)*(1-clamp((t-29.2)/.7,0,1));OV+=`<g opacity="${o}">`;
  LAB.forEach(d=>{const ee=t-d.t0;if(ee<0)return;const A=S(d.s),B=S(d.g);const pts=bez(A,[(A[0]+B[0])/2+(d.s[0]-d.g[0])*6,(A[1]+B[1])/2-120],B,50);const u=clamp(ee/1.8,0,1);OV+=trailV(pts,u,d.col,3,'',1);if(u<1){const [h]=headOf(pts,Math.max(u,.02));OV+=`<circle cx="${h[0]}" cy="${h[1]}" r="7" fill="#fff"/>`;}else OV+=burstV(B[0],B[1],clamp((ee-1.8)/.7,0,1),d.col,60);});
  OV+=flagCirc(250,1380,54,'ua',e-.6)+flagCirc(540,1380,54,'ir',e-.8)+flagCirc(830,1380,54,'us',e-1.0);
  OV+=`<rect y="1480" width="${Wd}" height="260" fill="#000" opacity="${.45*clamp((e-1.0)/.3,0,1)}"/>`+bigT(540,1580,['EL LABORATORIO DE GUERRA'],e-1.2,[56],['#fff'])+bigT(540,1680,['DEL PLANETA'],e-1.6,[80],['#ffd60a']);
  OV+=tagV(540,330,['CADA ARMA NUEVA'],e-.2,56,'#fff')+tagV(540,400,['ENCUENTRA SU CAZADOR'],e-.5,56,'#3de0ff')+`</g>`;}
 const fb=clamp((t-29.2)/.7,0,1);
 return g+OV+(fl>0?`<rect width="${Wd}" height="${Hd}" fill="#fff" opacity="${clamp(fl,0,1)*.9}"/>`:'')+(fb>0?`<rect width="${Wd}" height="${Hd}" fill="#000" opacity="${fb}"/>`:'');});
whenReady(['assets/mideast_day.jpg','assets/mideast_night.jpg']);
