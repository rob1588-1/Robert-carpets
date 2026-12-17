// CUBA PARTE 3 - nueva estrategia: oscuridad, bloqueo petrolero, seis apagones, exilio, cierre
regMap('day','assets/carib_day.jpg',[-100,45],[-55,0]);regMap('night','assets/carib_night.jpg',[-100,45],[-55,0]);
const D=27;
const CU=CP('Cuba'),USA=CP('United States of America');
const HAV=[-82.38,23.13],BOP=[-81.15,22.1],CEN=[-79.5,21.8];
const K=[[0,-82,27.3,1.0],[4.4,-82,27.3,1.05],[5.2,-79,21.8,1.0],[10.8,-79,21.8,1.06],[11.6,-79.6,22.0,2.3],[16.4,-79.6,22.0,2.45],[17.2,-80,24,1.5],[21.6,-80,24,1.6],[22.4,-79.8,22.2,2.2],[27,-79.8,22.2,2.35]];
const bolt=(x,y,s,col)=>`<path transform="translate(${x-6*s},${y-13*s}) scale(${s})" d="M7 0 L0 15 L5.5 15 L2.5 27 L13 10 L7.5 10 L11 0Z" fill="${col}" stroke="#000" stroke-width="1.2"/>`;
// petrolero que llega al anillo de bloqueo y da media vuelta
function tankerRun(A,B,e,len,flag){if(e<=0)return '';const a0=Math.atan2(B[1]-A[1],B[0]-A[0]),d=[Math.cos(a0),Math.sin(a0)],n=[-d[1],d[0]],r=38;let p,ang;
 if(e<2.2){const u=ease(e/2.2);p=[lerp(A[0],B[0],u),lerp(A[1],B[1],u)];ang=a0;}
 else if(e<3.4){const u=ease((e-2.2)/1.2),th=Math.PI*u;p=[B[0]+n[0]*r*(1-Math.cos(th))+d[0]*r*Math.sin(th),B[1]+n[1]*r*(1-Math.cos(th))+d[1]*r*Math.sin(th)];ang=a0+th;}
 else{const u=ease(clamp((e-3.4)/2.4,0,1));const B2=[B[0]+2*n[0]*r,B[1]+2*n[1]*r],A2=[A[0]+2*n[0]*r,A[1]+2*n[1]*r];p=[lerp(B2[0],A2[0],u),lerp(B2[1],A2[1],u)];ang=a0+Math.PI;}
 let g=tankerTop(p[0],p[1],len,ang*180/Math.PI,{wake:.5,flag});
 if(e>2.0&&e<3.6){const k=clamp((e-2.0)/.2,0,1)*(1-clamp((e-3.2)/.4,0,1));g+=`<g opacity="${k}" transform="translate(${B[0]+d[0]*40},${B[1]+d[1]*40})"><circle r="30" fill="#ff3b4a" opacity=".35" filter="url(#bl6)"/><path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="#ff3b4a" stroke-width="9" stroke-linecap="round"/></g>`;}
 return g;}
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let M='',OV='';
 const night=t<11.2?0:t<11.8?(t-11.2)/.6:t<16.4?1:t<17.0?1-(t-16.4)/.6:t<25.0?0:Math.min(1,(t-25.0)/.6);
 M+=(night<1?styledMap('day',1):'')+(night>0?mapImg('night',night):'');
 // Cuba oscura: escena 1 (dia), apagones (noche), cierre
 let dark=0;
 if(t>2.9&&t<5.4)dark=.82*ease(clamp((t-2.9)/.8,0,1))*(1-clamp((t-5.0)/.4,0,1));
 if(t>=11.2&&t<16.8){const e=t-11.2;let dk=0;for(let i=0;i<6;i++){const s=1.0+i*.62;if(e>=s&&e<s+.4)dk=1;}if(e>=1.0+5*.62)dk=1;dark=dk*night;}
 if(t>=24.8)dark=ease(clamp((t-25.0)/1.0,0,1));
 if(dark>0)M+=`<path d="${CU}" fill="#03050c" opacity="${dark}"/>`;
 // bordes neon
 if(t<5.0)M+=traceV(USA,'#4d8dff',ease(clamp((t-.3)/1.0,0,1)),1-clamp((t-4.6)/.4,0,1),.1)+traceV(CU,'#ff3b4a',ease(clamp((t-.6)/.8,0,1)),1-clamp((t-4.6)/.4,0,1),.1);
 if(t>4.8&&t<11.4)M+=traceV(CU,'#ff3b4a',ease(clamp((t-5.2)/.8,0,1)),winE(t,4.8,11.4,.01,.4),.1);
 if(t>16.8&&t<22.2)M+=traceV(CU,'#ff3b4a',ease(clamp((t-17.2)/.8,0,1)),winE(t,16.8,22.2,.01,.4),.1);
 if(t>22.0)M+=traceV(CU,'#ff3b4a',ease(clamp((t-22.4)/.9,0,1)),1,.12*(1-dark));
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity="${.3*(1-night)}"/>`+vignette();
 // ===== 1. NUEVA ESTRATEGIA: no soldados, oscuridad =====
 if(t<5.0){const o=1-clamp((t-4.6)/.4,0,1);OV+=`<g opacity="${o}">`+bigT(540,300,['NUEVA','ESTRATEGIA'],t-.1,[70,96],['#9fc4ff','#fff']);
  const A=S([-86.5,33.5]),B=S([-81.6,24.6]);const u=ease(clamp((t-1.0)/.8,0,1));
  if(u>0){const x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u),an=Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI;
   OV+=`<line x1="${A[0]}" y1="${A[1]}" x2="${x}" y2="${y}" stroke="#ff3b4a" stroke-width="22" opacity=".3" filter="url(#bl6)"/><line x1="${A[0]}" y1="${A[1]}" x2="${x}" y2="${y}" stroke="#ff3b4a" stroke-width="12" stroke-linecap="round"/><path transform="translate(${x},${y}) rotate(${an})" d="M10 0 L-26 -24 L-26 24Z" fill="#ff3b4a"/>`;
   OV+=tagV(A[0]-10,A[1]-40,['SOLDADOS'],t-1.2,40,'#fff');}
  if(t>2.0){const m=[(A[0]+B[0])/2,(A[1]+B[1])/2];const k=back(clamp((t-2.0)/.3,0,1));OV+=`<g transform="translate(${m[0]},${m[1]}) scale(${k})"><circle r="70" fill="#000" opacity=".35" filter="url(#bl6)"/><path d="M-50 -50 L50 50 M50 -50 L-50 50" stroke="#fff" stroke-width="26" stroke-linecap="round"/><path d="M-50 -50 L50 50 M50 -50 L-50 50" stroke="#ff3b4a" stroke-width="16" stroke-linecap="round"/></g>`;}
  OV+=tagV(540,1480,['NO MANDA SOLDADOS'],t-2.2,52,'#fff')+bigT(540,1600,['MANDA OSCURIDAD'],t-3.1,[92],['#ffd60a'])+`</g>`;}
 // ===== 2. BLOQUEO AL PETROLEO =====
 if(t>4.6&&t<11.4){const e=t-4.6,o=winE(t,4.6,11.4,.3,.4);OV+=`<g opacity="${o}">`+bigT(540,300,['BLOQUEO','AL PETRÓLEO'],e-.2,[96,70],['#fff','#ffd60a']);
  const cc=S([-79.0,21.8]),rx=330,ry=185;const rb=ease(clamp((e-.6)/.9,0,1));
  if(rb>0)OV+=`<ellipse cx="${cc[0]}" cy="${cc[1]}" rx="${rx}" ry="${ry}" fill="none" stroke="#4d8dff" stroke-width="16" opacity="${.25*rb}" filter="url(#bl6)"/><ellipse cx="${cc[0]}" cy="${cc[1]}" rx="${rx}" ry="${ry}" fill="none" stroke="#4d8dff" stroke-width="5" pathLength="100" stroke-dasharray="${(rb*100).toFixed(2)} 100" opacity="${clamp(rb*3,0,1)}"/>`;
  const on=th=>[cc[0]+rx*Math.cos(th),cc[1]+ry*Math.sin(th)];
  const tg=th=>Math.atan2(ry*Math.cos(th),-rx*Math.sin(th))*180/Math.PI,out=(th,k)=>{const p=on(th);const nx=Math.cos(th)/rx,ny=Math.sin(th)/ry,l=Math.hypot(nx,ny);return [p[0]+nx/l*k,p[1]+ny/l*k];};
  [[Math.PI*1.0,'72'],[Math.PI*.26,'61'],[Math.PI*1.58,'85']].forEach(([th,nm],i)=>{const p=on(th);const k=clamp((e-1.2-i*.25)/.4,0,1);if(k>0)OV+=`<g opacity="${k}">`+destroyerTop(p[0],p[1],135,tg(th)+(1-k)*20,{wake:.25,flag:'us',num:nm})+`</g>`;});
  const mA=S([-91.6,24.0]),mB=out(Math.PI*1.0,95),vA=S([-67.6,12.6]),vB=out(Math.PI*.26,110);
  const dl=(A,B,k)=>k>0?`<line x1="${A[0]}" y1="${A[1]}" x2="${lerp(A[0],B[0],k)}" y2="${lerp(A[1],B[1],k)}" stroke="#ffd60a" stroke-width="4" stroke-dasharray="12 9" opacity=".8"/>`:'';
  OV+=dl(mA,mB,ease(clamp((e-.8)/.8,0,1)))+dl(vA,vB,ease(clamp((e-1.0)/.8,0,1)));
  OV+=flagCirc(Math.max(80,mA[0]+70),mA[1]-90,46,'mx',e-.8)+flagCirc(Math.min(1000,vA[0]-40),vA[1]+80,46,'ve',e-1.0);
  OV+=tankerRun(mA,mB,e-1.4,150)+tankerRun(vA,vB,e-1.7,150);
  OV+=stickerV(540,1560,'PETRÓLEO BLOQUEADO',e-4.0,58,-4)+tagV(540,1700,['MÉXICO SUSPENDIÓ SUS ENVÍOS'],e-4.6,40,'#fff')+`</g>`;}
 // ===== 3. SEIS APAGONES TOTALES =====
 if(t>11.2&&t<16.9){const e=t-11.2,o=winE(t,11.2,16.9,.3,.4);OV+=`<g opacity="${o}">`+tagV(540,250,['CUBA · 2026'],e-.2,54,'#9fc4ff');
  let cnt=0;for(let i=0;i<6;i++)if(e>=1.0+i*.62)cnt=i+1;
  for(let i=0;i<6;i++){const x=540+(i-2.5)*130,on=i<cnt;OV+=`<circle cx="${x}" cy="1440" r="52" fill="${on?'#2a1015':'#0b1630'}" stroke="${on?'#ff3b4a':'#3c5a8a'}" stroke-width="5" opacity="${clamp(e/.4,0,1)}"/>`+bolt(x,1440,2.6,on?'#ffd60a':'#3c5a8a');}
  if(cnt>0)OV+=bigT(540,480,[`${cnt}`],1,[150],['#ffd60a']);
  OV+=tagV(540,620,['APAGONES TOTALES'],e-1.0,56,'#fff');
  OV+=stickerV(540,1620,'TODA LA ISLA SIN LUZ',e-4.3,54,-4)+`</g>`;}
 // ===== 4. EXILIO =====
 if(t>16.6&&t<22.2){const e=t-16.6,o=winE(t,16.6,22.2,.3,.4);OV+=`<g opacity="${o}">`+tagV(540,280,['SEGÚN LA PRENSA DE EE. UU.'],e-.2,40,'#9fc4ff');
  const h=S(HAV);OV+=pinV(h[0],h[1],'LA HABANA',e-.6,-80,80,30)+flagCirc(h[0]+30,h[1]-150,48,'cu',e-.8)+flagCirc(170,560,52,'us',e-.5);
  const Z=S([-69.5,29.5]);const pts=bez(h,[lerp(h[0],Z[0],.45),h[1]-330],Z,80);const u=clamp((e-1.6)/3.4,0,1);
  if(u>0){OV+=trailV(pts,ease(u),'#fff',4,'14 10',1);const [p,an]=headOf(pts,ease(u));OV+=planeTop(p[0],p[1],120+60*ease(u),an,14+20*ease(u));}
  OV+=tagV(540,1430,['WASHINGTON PIDE A LOS','LÍDERES CUBANOS:'],e-1.0,44,'#fff')+bigT(540,1590,['«VÁYANSE','AL EXILIO»'],e-1.8,[90,90],['#ffd60a','#ffd60a'])+`</g>`;}
 // ===== 5. CIERRE =====
 if(t>21.8){const e=t-21.8,o=clamp(e/.3,0,1);OV+=`<g opacity="${o}">`;
  const items=[['1961','UNA INVASIÓN'],['1962','UNA CRISIS NUCLEAR'],['+60 AÑOS','DE EMBARGO']];const lo=1-clamp((e-3.2)/.4,0,1);
  if(lo>0){OV+=`<g opacity="${lo}">`+tagV(540,300,['CUBA AGUANTÓ'],e-.2,60,'#fff');
   items.forEach(([a,b],i)=>{const y=1340+i*120,k=e-.7-i*.6;if(k<=0)return;const s=back(clamp(k/.3,0,1));OV+=`<g transform="translate(540,${y}) scale(${s})"><rect x="-400" y="-46" width="800" height="92" rx="12" fill="#0b1630" opacity=".85" stroke="#4d8dff" stroke-width="3"/><text x="-370" y="16" ${FF} font-size="44" fill="#ffd60a">${a}</text><text x="370" y="16" ${FF} font-size="44" fill="#fff" text-anchor="end">${b}</text></g>`;});
   const b=S(BOP);OV+=pinV(b[0],b[1],'BAHÍA DE COCHINOS',e-.8,-140,90,28)+burstV(b[0],b[1],clamp((e-.8)/.8,0,1),'#ff5a5a',70)+`</g>`;}
  const cu=S([-79.4,21.6]);OV+=flagCirc(cu[0],cu[1]-250,56,'cu',e-3.4);
  OV+=bigT(540,1420,['AHORA EL GOLPE LLEGA'],e-3.7,[64],['#fff'])+bigT(540,1580,['SIN UN SOLO','DISPARO'],e-4.3,[104,104],['#ffd60a','#ffd60a'])+`</g>`;}
 return g+OV;});
whenReady(['assets/carib_day.jpg','assets/carib_night.jpg']);
