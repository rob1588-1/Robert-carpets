// ---------- CRINK capítulo 5: la gran prueba, Irán 2026 ----------
const LL=(a,b,z)=>WM.xy(a,b,z);
const C5={isf:[32.65,51.67],nat:[33.72,51.73],for:[34.88,50.99],bnd:[27.18,56.27],tab:[38.08,46.29],ker:[34.31,47.06],
 car:[24.2,60.2],bases:[[25.12,51.31],[24.25,54.55],[26.2,50.6],[29.35,47.52],[33.8,42.44]],
 ports:[[27.18,56.27],[25.29,60.62],[28.97,50.84],[29.24,50.31]],
 block:[[25.6,57.4],[25.0,58.4],[24.3,59.5],[23.7,60.6],[23.2,61.7]]};
const CV5={
 il:[CI.teh,C5.isf,C5.nat,C5.for,C5.tab].map((b,i)=>WM.arc(CI.isr,b,9+i)),
 us:[C5.bnd,C5.isf,CI.teh].map((b,i)=>WM.arc(C5.car,b,4+i*1.5)),
 ir:[[CI.isr,14],[C5.bases[0],6],[C5.bases[1],6],[C5.bases[2],6],[C5.bases[3],6],[C5.bases[4],7]].map(([b,h],i)=>WM.arc([[33,48],[32.5,51],[34,49],[30,52],[33.5,47],[34,46]][i],b,h)),
 oil:Array.from({length:10},(_,i)=>WM.pathC([[26.9,56.4],[25,59],[17,66],[8,77],[5.8,80.5],[3,95],[2,103.8],[6,108],[15,113],[22,117.5]].map(p=>[p[0]+(i%3-1)*.4,p[1]]),.3)),
 sec:WM.pathC([[46.3,48.0],[44,49.7],[41.5,50.6],[39,51],[37.5,49.6],[35.8,51.3]],.4),
 sat:WM.pathC([[44,38],[38,46],[32,54],[26,62]],5)};
function dark(lt,o){return `<rect width="1920" height="1080" fill="#04060b" opacity="${(o==null?.86:o)*clamp(lt/.25,0,1)}"/>`;}
const SHOTS=[
 // 0 en 2026 esta alianza tuvo su gran prueba
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.45+.2*Math.max(0,Math.sin(t*3));const u=ease(clamp(t/2.8,0,1));const c=LL(32.5,54);WM.look(V3(c.x,c.y-lerp(60,40,u),lerp(55,36,u)),V3(c.x,c.y+3,0),42);return [[WM.s,WM.cam]];},
 // 1 28 de febrero: EE. UU. e Israel bombardean Irán
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.5;let f=0;CV5.il.forEach((a,i)=>{const p=eo(clamp((t-.2-i*.15)/1.1,0,1));WM.beam('il'+i,a,p,.12,0x5fa8ff);if(p>=1&&f<4)WM.fire(f++,a.getPoint(1),t-1.3-i*.15,1.6);});CV5.us.forEach((a,i)=>{const p=eo(clamp((t-.9-i*.2)/1.1,0,1));WM.beam('us'+i,a,p,.12,0xffffff);if(p>=1&&f<6)WM.fire(f++,a.getPoint(1),t-2-i*.2,1.6);});
  const u=ease(clamp(t/3.6,0,1));const c=LL(30,lerp(46,52,u));WM.look(V3(c.x,c.y-lerp(46,40,u),lerp(40,34,u)),V3(c.x,c.y+3,0),44);return [[WM.s,WM.cam]];},
 // 2 Irán responde con misiles contra Israel y las bases del Golfo
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.55;let f=0;C5.bases.forEach((p,i)=>{WM.dot(LL(...p),1.4,0x9fc8ff);});CV5.ir.forEach((a,i)=>{const p=eo(clamp((t-.2-i*.18)/1.2,0,1));WM.beam('ir'+i,a,p,.12,0xff5a2a);if(p>=1&&f<6)WM.fire(f++,a.getPoint(1),t-1.4-i*.18,1.4);});
  const u=ease(clamp(t/3.6,0,1));const c=LL(29,lerp(44,48,u));WM.look(V3(c.x,c.y-lerp(44,48,u),lerp(38,42,u)),V3(c.x,c.y+3,0),44);return [[WM.s,WM.cam]];},
 // 3 y cerró el estrecho de Ormuz
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=.15;LO('ir').opacity=.55;const g=WM.pathC([[27.15,56.1],[26.05,56.6]],.4);WM.beam('cl',g,eo(clamp((t-.3)/.5,0,1)),.5,0xff2a1a);WM.pulse(LL(26.56,56.3),t,3,0xff2a1a);
  const u=ease(clamp(t/2.4,0,1));const c=LL(26.4,56.2);WM.look(V3(c.x+lerp(2,-1,u),c.y-lerp(11,9,u),lerp(9,7,u)),V3(c.x,c.y+.5,0),44);return [[WM.s,WM.cam]];},
 // 4 el petróleo se disparó (gráfico)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;const c=LL(26.4,56.2);WM.look(V3(c.x,c.y-12,9),V3(c.x,c.y,0),44);return [[WM.s,WM.cam]];},
 // 5 el mundo miró a Moscú y a Pekín
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.5;LO('ru').opacity=eo(clamp((t-.5)/.4,0,1))*.55;LO('cn').opacity=eo(clamp((t-1)/.4,0,1))*.55;if(t>.5)WM.pulse(X('mos'),t-.5,7,0x4da3ff);if(t>1)WM.pulse(X('pek'),t-1,7,0xff3b30);
  const u=ease(clamp(t/3,0,1));const c=LL(lerp(33,45,u),lerp(54,80,u));WM.look(V3(c.x,c.y-lerp(50,140,u),lerp(45,130,u)),V3(c.x,c.y+lerp(3,12,u),0),44);return [[WM.s,WM.cam]];},
 // 6 Rusia: imágenes de satélite, ni un avión ni un soldado
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.5;LO('ru').opacity=.4;const p=clamp(t/4.2,0,1);const P=CV5.sat.getPoint(.15+.7*p);WM.dot(P,3.2,0xffffff);WM.dot(P,6,0x5fe8ff,.4);const g=P.clone();g.z=.3;WM.fan(0,g,.8,9,t*1.5);WM.pulse(g,t,4,0x5fe8ff,.6);
  const u=ease(clamp(t/4.2,0,1));const c=LL(34,lerp(46,56,u));WM.look(V3(c.x,c.y-lerp(52,46,u),lerp(46,40,u)),V3(c.x,c.y+3,0),44);return [[WM.s,WM.cam]];},
 // 7 China pidió paz y compró menos petróleo iraní
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.5;LO('cn').opacity=.55;const n=t<1.2?10:Math.max(2,Math.round(10-(t-1.2)*4));CV5.oil.forEach((a,i)=>{if(i>=n)return;const ph=((t*.14)+i/10)%1;WM.dot(a.getPoint(ph),3.2,0xffb347);WM.dot(a.getPoint(Math.max(0,ph-.015)),2,0xff7a2a,.6);});
  const u=ease(clamp(t/3.6,0,1));const c=LL(18,lerp(76,92,u));WM.look(V3(c.x,c.y-lerp(120,108,u),lerp(105,95,u)),V3(c.x,c.y+8,0),44);return [[WM.s,WM.cam]];},
 // 8 la marina de EE. UU. bloquea los puertos; Moscú y Pekín: «ilegal»
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=.1;LO('ir').opacity=.5;C5.ports.forEach((p,i)=>WM.pulse(LL(...p),t+i*.2,2.4,0xff2a1a,.7));C5.block.forEach((p,i)=>{const e=eo(clamp((t-.2-i*.15)/.4,0,1));if(e>0){WM.dot(LL(...p,.4),2.6*e,0xffffff);WM.dot(LL(...p,.4),5*e,0x4da3ff,.5);}});const b=WM.pathC(C5.block,.35);WM.beam('bk',b,eo(clamp((t-.4)/1.2,0,1)),.12,0x4da3ff,0,.8);
  const u=ease(clamp(t/4.2,0,1));const c=LL(26,lerp(56,58.5,u));WM.look(V3(c.x+lerp(-4,3,u),c.y-lerp(26,22,u),lerp(22,19,u)),V3(c.x,c.y+1.5,0),44);return [[WM.s,WM.cam]];},
 // 9 ¿lo dejaron solo?
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.7;LO('ru').opacity=.12;LO('cn').opacity=.12;WM.pulse(X('teh'),t,5,0x2ecc71,.8);
  const u=ease(clamp(t/2.4,0,1));const c=LL(32.5,54);WM.look(V3(c.x,c.y-lerp(30,60,u),lerp(26,55,u)),V3(c.x,c.y+2,0),44);return [[WM.s,WM.cam]];},
 // 10 enero 2026: pacto estratégico (documento)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.5;LO('ru').opacity=.5;LO('cn').opacity=.5;const c=LL(43,80);WM.look(V3(c.x,c.y-150,140),V3(c.x,c.y+12,0),44);return [[WM.s,WM.cam]];},
 // 11 no los obliga a pelear juntos… coordinación militar (triángulo)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.55;LO('ru').opacity=.5;LO('cn').opacity=.5;[['teh','mos'],['mos','pek'],['pek','teh']].forEach(([a,b],i)=>{const p=eo(clamp((t-.2-i*.4)/1,0,1));WM.beam('tr'+i,WM.arc(CI[a],CI[b],10),p,.25,0xffd21a);});['teh','mos','pek'].forEach((k,i)=>WM.pulse(X(k),t+i*.3,6,[0x2ecc71,0x4da3ff,0xff3b30][i]));
  const u=ease(clamp(t/3.2,0,1));const c=LL(43,lerp(72,82,u));WM.look(V3(c.x,c.y-lerp(150,135,u),lerp(140,125,u)),V3(c.x,c.y+12,0),44);return [[WM.s,WM.cam]];},
 // 12 Rusia, en secreto: miles de misiles antiaéreos portátiles
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.5;LO('ru').opacity=.45;const p=eo(clamp((t-.3)/2.2,0,1));WM.beam('sc',CV5.sec,p,.1,0xc8d0dc,0,.55);for(let j=0;j<8;j++){const ph=((t*.25)+j/8)%1;if(ph<p)WM.dot(CV5.sec.getPoint(ph),1.3,0xffffff,.8);}
  const u=ease(clamp(t/3.6,0,1));const c=LL(lerp(44,38,u),lerp(48,51,u));WM.look(V3(c.x+lerp(-6,4,u),c.y-lerp(30,26,u),lerp(26,22,u)),V3(c.x,c.y+2,0),44);return [[WM.s,WM.cam]];},
 // 13 una ayuda que no se ve… pero que llega
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.6;LO('ru').opacity=.35;WM.beam('sc',CV5.sec,1,.08,0xc8d0dc,0,.35);if(t>1.2){WM.pulse(X('teh'),t-1.2,4,0x2ecc71);WM.dot(X('teh'),3,0xffffff);}
  const u=ease(clamp(t/3,0,1));const c=LL(36,51.3);WM.look(V3(c.x,c.y-lerp(14,24,u),lerp(12,21,u)),V3(c.x,c.y+1,0),44);return [[WM.s,WM.cam]];},
];
function oilChart(lt){if(lt<=0)return '';let o=dark(lt,.9);const x0=300,y0=860,w=1320,h=520;o+=`<g opacity="${clamp(lt/.3,0,1)}"><line x1="${x0}" y1="${y0}" x2="${x0+w}" y2="${y0}" stroke="#556" stroke-width="3"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0-h}" stroke="#556" stroke-width="3"/>`;
 const P=[];for(let i=0;i<=60;i++){const u=i/60;let v=.22+.03*Math.sin(u*20);if(u>.55)v+=Math.pow((u-.55)/.45,1.6)*.72+.02*Math.sin(u*40);P.push([x0+u*w,y0-v*h]);}
 const n=Math.max(2,Math.floor(61*clamp((lt-.2)/2,0,1)));const pts=P.slice(0,n);const d='M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L');
 o+=`<path d="${d} L${pts[n-1][0]},${y0} L${x0},${y0} Z" fill="#ff3a2a" fill-opacity=".18"/><path d="${d}" fill="none" stroke="#ff3a2a" stroke-width="10" stroke-linejoin="round" filter="url(#sh)"/>`;const L=pts[n-1];o+=`<circle cx="${L[0]}" cy="${L[1]}" r="16" fill="#fff"/><circle cx="${L[0]}" cy="${L[1]}" r="${20+10*Math.sin(lt*10)}" fill="none" stroke="#ff3a2a" stroke-width="4"/>`;
 o+=`<text x="${x0+.55*w}" y="${y0+50}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="#ff8a7a">28 · FEB · 2026</text><line x1="${x0+.55*w}" y1="${y0}" x2="${x0+.55*w}" y2="${y0-h}" stroke="#ff8a7a" stroke-width="2" stroke-dasharray="10 8"/></g>`;
 o+=topL('EL PETRÓLEO','SE DISPARÓ EN TODO EL MUNDO',lt-.3);if(lt>1.6)o+=`<text x="${L[0]-30}" y="${L[1]+20}" text-anchor="end" font-family="Oswald" font-weight="700" font-size="120" fill="#ff3a2a" filter="url(#sh)" opacity="${clamp((lt-1.6)/.2,0,1)}">▲</text>`;return o;}
function pactDoc(lt){let o=dark(lt,.8);const e=eo(clamp(lt/.6,0,1));o+=`<g transform="translate(960,${600+80*(1-e)}) rotate(${-3*e})" opacity="${e}"><rect x="-430" y="-360" width="860" height="720" rx="10" fill="#f3ecd9" filter="url(#sh)"/><rect x="-400" y="-330" width="800" height="660" fill="none" stroke="#b69a5a" stroke-width="3"/>
 <text y="-250" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="60" fill="#222">PACTO ESTRATÉGICO</text><text y="-190" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="36" fill="#7a6a4a" letter-spacing="4">IRÁN · CHINA · RUSIA</text>`;
 for(let i=0;i<5;i++)o+=`<rect x="-330" y="${-130+i*44}" width="${660-(i%2)*120}" height="12" rx="6" fill="#c9bfa6"/>`;o+='</g>';
 o+=`<g transform="translate(960,${600+80*(1-e)}) rotate(${-3*e})">`;['ir','cn','ru'].forEach((c,i)=>{const x=-260+i*260;o+=flagC(c,x,150,46,lt-.6-i*.3);const q=clamp((lt-.9-i*.3)/.5,0,1);if(q>0)o+=`<path d="M${x-80},250 c20,-40 40,30 60,-10 s40,-30 50,10 s30,20 50,-20" fill="none" stroke="#1a3a8a" stroke-width="5" stroke-dasharray="300" stroke-dashoffset="${300*(1-q)}"/><line x1="${x-90}" y1="262" x2="${x+90}" y2="262" stroke="#555" stroke-width="2"/>`;});o+='</g>';
 o+=topL('ENERO · 2026','UN MES ANTES DE LA GUERRA',lt-.2,130);o+=stamp('FIRMADO',1420,830,lt-2.4,'#c0392b',-12,64);return o;}
function checks(lt){let o='';[['✗','NO LOS OBLIGA A PELEAR JUNTOS','#ff3a2a',.4],['✓','PERO HABLA DE COORDINACIÓN MILITAR','#2ecc71',1.5]].forEach(([s2,t2,c,d],j)=>{const q=lt-d;if(q<=0)return;const dx=-80*(1-eo(clamp(q/.35,0,1)));o+=`<g transform="translate(${360+dx},${820+j*110})" opacity="${clamp(q/.2,0,1)}"><rect x="0" y="-62" width="1200" height="96" rx="12" fill="#000" fill-opacity=".72"/><text x="30" y="10" font-family="Oswald" font-weight="700" font-size="64" fill="${c}">${s2}</text><text x="110" y="8" font-family="Oswald" font-weight="700" font-size="48" fill="#fff" letter-spacing="1">${t2}</text></g>`;});return o;}
function labels(i,lt){let o='';
 if(i==0){o+=`<g opacity="${clamp(lt/.3,0,1)}"><text x="960" y="560" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${260+40*eo(clamp(lt/2.8,0,1))}" fill="#ffd21a" stroke="#000" stroke-width="3" filter="url(#sh)" letter-spacing="10">2026</text></g>`;o+=`<text x="960" y="700" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="64" fill="#fff" filter="url(#sh)" letter-spacing="8" opacity="${clamp((lt-.6)/.3,0,1)}">LA GRAN PRUEBA</text>`;}
 if(i==1){o+=topL('28 · FEB · 2026','EE. UU. E ISRAEL BOMBARDEAN IRÁN',lt-.2);o+=flagC('us',250,150,44,lt-.9);o+=flagC('il',350,150,44,lt-.2);o+=tag(LL(31.6,34.9),'ISRAEL',lt-.2,36,'#9fc8ff',40);o+=tag(LL(32.6,55),'IRÁN',lt-.3,56);}
 if(i==2){o+=topL('IRÁN RESPONDE','MISILES CONTRA ISRAEL Y LAS BASES DE EE. UU.',lt-.2);o+=flagC('ir',250,150,48,lt-.2);o+=tag(LL(31.6,34.9),'ISRAEL',lt-.2,34,'#9fc8ff',40);o+=tag(LL(25.12,51.31),'QATAR',lt-.6,26,'#9fc8ff',34);o+=tag(LL(29.35,47.52),'KUWAIT',lt-.7,26,'#9fc8ff',34);o+=tag(LL(33.8,42.44),'IRAK',lt-.8,26,'#9fc8ff',34);}
 if(i==3){o+=topL('ORMUZ','CERRADO',lt-.2);o+=stamp('CERRADO',1460,760,lt-.6,'#ff3a2a',-8,64);}
 if(i==4)o+=oilChart(lt);
 if(i==5){o+=topL('EL MUNDO MIRÓ…','¿QUÉ HARÍAN MOSCÚ Y PEKÍN?',lt-.2);o+=tag(X('mos'),'MOSCÚ',lt-.7,44,'#cfe3ff',-40);o+=tag(X('pek'),'PEKÍN',lt-1.2,44,'#ffb0a8',-40);o+=tag(X('teh'),'IRÁN',lt-.2,40,'#fff',50);}
 if(i==6){o+=topL('RUSIA','IMÁGENES DE SATÉLITE, SEGÚN VARIOS INFORMES',lt-.2);o+=flagC('ru',250,150,48,lt-.2);[['0','AVIONES',1.6],['0','SOLDADOS',2.2]].forEach(([n,t2,d],j)=>{const q=lt-d;if(q>0)o+=`<g transform="translate(${1350+j*300},940)" opacity="${clamp(q/.2,0,1)}"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="150" fill="#ff3a2a" filter="url(#sh)">${n}</text><text y="60" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#fff" filter="url(#sh)">${t2}</text></g>`;});}
 if(i==7){o+=topL('CHINA','PIDIÓ PAZ… Y COMPRÓ MENOS PETRÓLEO IRANÍ',lt-.2);o+=flagC('cn',250,150,48,lt-.2);o+=tag(LL(32,54),'IRÁN',lt-.2,40);o+=tag(LL(33,104),'CHINA',lt-.2,52);if(lt>1.4)o+=`<text x="1500" y="760" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="140" fill="#ff3a2a" filter="url(#sh)" opacity="${clamp((lt-1.4)/.2,0,1)}">▼</text>`;}
 if(i==8){o+=topL('BLOQUEO','LA MARINA DE EE. UU. CIERRA LOS PUERTOS DE IRÁN',lt-.2);o+=flagC('us',250,150,48,lt-.2);o+=tag(LL(27.4,56.5),'BANDAR ABBAS',lt-.4,26,'#fff',-26);o+=tag(LL(25.29,60.62),'CHABAHAR',lt-.5,26,'#fff',-26);
  [['ru','MOSCÚ',2],['cn','PEKÍN',2.6]].forEach(([c,n,d],j)=>{const q=lt-d;if(q<=0)return;o+=`<g transform="translate(${1250+j*0},${500+j*170})" opacity="${clamp(q/.2,0,1)}"><rect x="-20" y="-56" width="560" height="120" rx="12" fill="#000" fill-opacity=".72"/>${flagC(c,40,4,40,q)}<text x="100" y="-6" font-family="Oswald" font-weight="700" font-size="34" fill="#fff">${n}:</text><text x="100" y="44" font-family="Oswald" font-weight="700" font-size="46" fill="#ffd21a">«ES ILEGAL»</text></g>`;});
  o+=stamp('PERO NINGÚN BARCO',700,880,lt-3.4,'#ff3a2a',-6,56);}
 if(i==9){o+=`<text x="960" y="600" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${180-20*eo(clamp(lt/2.4,0,1))}" fill="#fff" stroke="#000" stroke-width="3" filter="url(#sh)" opacity="${clamp(lt/.3,0,1)}">¿SOLO?</text>`;o+=flagC('ir',960,820,60,lt-.4);}
 if(i==10)o+=pactDoc(lt);
 if(i==11){o+=topL('EL PACTO','ENTRE LOS TRES',lt-.2);o+=tag(X('teh'),'IRÁN',lt-.2,40,'#fff',50);o+=tag(X('mos'),'RUSIA',lt-.6,40,'#fff',-40);o+=tag(X('pek'),'CHINA',lt-1,40,'#fff',-40);o+=checks(lt);}
 if(i==12){o+=topL('EN SECRETO','MILES DE MISILES ANTIAÉREOS PORTÁTILES',lt-.2);o+=flagC('ru',250,150,48,lt-.2);o+=tag(LL(44,48),'RUSIA',lt-.2,40);o+=tag(LL(34.2,52),'IRÁN',lt-.2,44);o+=tag(LL(42,50.5),'MAR CASPIO',lt-.4,26,'#9fe8ff');o+=stamp('SECRETO',1450,820,lt-1.4,'#ff3a2a',-10,70);o+=`<text x="960" y="1040" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="28" fill="#ccc" opacity="${clamp((lt-.8)/.3,0,1)}">SEGÚN LA PRENSA OCCIDENTAL</text>`;}
 if(i==13){o+=topL('UNA AYUDA QUE NO SE VE…','…PERO QUE LLEGA',lt-.3);o+=tag(X('teh'),'TEHERÁN',lt-1.2,40,'#fff',50);}
 return o;}
