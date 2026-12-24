// ---------- CRINK capítulo 3: el poder junto (ojivas, soldados, marinas) ----------
const LL=(a,b,z)=>WM.xy(a,b,z);
const C3={rusilo:[[54.0,35.8],[51.7,45.6],[51.0,59.9],[55.3,89.8],[52.5,104.3],[55.3,83.6],[56.9,40.5],[62.7,40.3]],
 cnsilo:[[40.15,96.6],[42.2,92.6],[40.0,107.6]],nav:[[36.07,120.38],[29.9,121.9],[18.2,109.6]],
 subs:[[[69.3,33.4],[71.5,38],[73,45],[73.6,55]],[[69.3,33.4],[70.8,30],[72.5,22],[73.8,14]],[[73,60],[73.8,68],[74,76],[73.5,84]]]};
const CV3={subs:C3.subs.map(l=>WM.pathC(l,.25)),
 sea:Array.from({length:26},(_,i)=>{const r=rng(40+i);const a=[lerp(16,38,r()),lerp(110,128,r())];const b=[a[0]+lerp(-3,3,r()),a[1]+lerp(1,5,r())];return WM.pathC([a,b],.3);})};
function flow(c,t,n,sp,sz,col,o,pmax){for(let j=0;j<n;j++){const ph=((t*sp)+j/n)%1;if(ph<(pmax==null?1:pmax))WM.dot(c.getPoint(ph),sz,col,o);}}
const SHOTS=[
 // 0 pongamos todo sobre el mapa
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k,ci,col],i)=>{LO(k).opacity=eo(clamp((t-.2-i*.3)/.4,0,1))*.65;if(t>.2+i*.3){WM.pulse(X(ci),t-.2-i*.3,i==3?4:8,col);WM.dot(X(ci),4,0xffffff);}});
  const u=ease(clamp(t/3,0,1));const c=LL(44,lerp(70,95,u));WM.look(V3(c.x,c.y-lerp(230,165,u),lerp(240,160,u)),V3(c.x,c.y+12,0),42);return [[WM.s,WM.cam]];},
 // 1 Rusia: el mayor arsenal nuclear, +5.000 ojivas
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.6;WM.warheads(t,eo(clamp(t/.3,0,1)),[0]);C3.rusilo.forEach((p,i)=>{const a=t-.3-i*.15;if(a>0){WM.pulse(LL(...p),a,3,0xffb347);WM.dot(LL(...p),2.4,0xfff0c0);}});
  const u=ease(clamp(t/3.6,0,1));const c=LL(60,lerp(55,85,u));WM.look(V3(c.x,c.y-lerp(105,95,u),lerp(80,72,u)),V3(c.x,c.y+8,6),44);return [[WM.s,WM.cam]];},
 // 2 China: unas 600, y es la que más rápido crece (campos de silos)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('cn').opacity=.65;WM.warheads(t,eo(clamp(t/.3,0,1)),[1],2.2,.6);C3.cnsilo.forEach((p,i)=>{const a=t-.4-i*.3;if(a>0){WM.pulse(LL(...p),a,5,0xff5a3a);WM.dot(LL(...p),3,0xffd0a0);}});
  const u=ease(clamp(t/3.4,0,1));const c=LL(36,lerp(98,108,u));WM.look(V3(c.x+lerp(-15,10,u),c.y-lerp(80,70,u),lerp(70,62,u)),V3(c.x,c.y+6,4),44);return [[WM.s,WM.cam]];},
 // 3 Corea del Norte: unas 50
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('kp').opacity=.7;LO('cn').opacity=.3;WM.warheads(t,eo(clamp(t/.3,0,1)),[3],1.2,.3);WM.pulse(X('pyo'),t,3,0xffd21a);
  const u=ease(clamp(t/2.4,0,1));const c=LL(40,127);WM.look(V3(c.x+lerp(-5,3,u),c.y-lerp(24,20,u),lerp(20,17,u)),V3(c.x,c.y+2,3),42);return [[WM.s,WM.cam]];},
 // 4 Irán: ninguna
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.6;WM.pulse(X('teh'),t,4,0x2ecc71,.6);
  const u=ease(clamp(t/2.4,0,1));const c=LL(32.5,54);WM.look(V3(c.x+lerp(5,-3,u),c.y-lerp(30,27,u),lerp(26,23,u)),V3(c.x,c.y+2,0),42);return [[WM.s,WM.cam]];},
 // 5 en total, más de 6.000: más que Estados Unidos
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k])=>LO(k).opacity=.45);LO('us').opacity=.55;WM.warheads(t+1.5,.9);
  const u=ease(clamp(t/3.6,0,1));const c=LL(38,lerp(140,165,u));WM.look(V3(c.x,c.y-lerp(300,320,u),lerp(320,340,u)),V3(c.x,c.y+25,0),46);return [[WM.s,WM.cam]];},
 // 6 China: el ejército más grande del planeta, dos millones
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('cn').opacity=.7;const u=ease(clamp(t/3.6,0,1));const c=LL(35,lerp(100,106,u));WM.look(V3(c.x,c.y-lerp(85,75,u),lerp(80,70,u)),V3(c.x,c.y+5,0),42);return [[WM.s,WM.cam]];},
 // 7 Corea del Norte: más de un millón, en un país de 26 millones
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('kp').opacity=.75;LO('cn').opacity=.3;const u=ease(clamp(t/3.6,0,1));const c=LL(40,127);WM.look(V3(c.x+lerp(-6,4,u),c.y-lerp(22,19,u),lerp(18,15,u)),V3(c.x,c.y+2,0),42);return [[WM.s,WM.cam]];},
 // 8 Rusia otro millón, Irán más de medio millón
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.6;LO('ir').opacity=eo(clamp((t-1.4)/.4,0,1))*.65;WM.pulse(X('mos'),t,6,0x4da3ff);if(t>1.4)WM.pulse(X('teh'),t-1.4,5,0x2ecc71);
  const u=ease(clamp(t/3.4,0,1));const c=LL(lerp(52,42,u),lerp(55,52,u));WM.look(V3(c.x,c.y-lerp(90,80,u),lerp(85,75,u)),V3(c.x,c.y+8,0),42);return [[WM.s,WM.cam]];},
 // 9 juntos, más de cinco millones; EE. UU. un millón trescientos mil
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k,ci,col])=>{LO(k).opacity=.6;WM.pulse(X(ci),t,5,col,.6);});LO('us').opacity=.5;
  const u=ease(clamp(t/3.6,0,1));const c=LL(38,lerp(150,160,u));WM.look(V3(c.x,c.y-lerp(320,330,u),lerp(330,345,u)),V3(c.x,c.y+25,0),46);return [[WM.s,WM.cam]];},
 // 10 en el mar: la marina con más barcos del mundo
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('cn').opacity=.65;CV3.sea.forEach((a,i)=>{const e=eo(clamp((t-.2-i*.04)/.4,0,1));if(e>0){const p=(t*.12+i*.37)%1;WM.dot(a.getPoint(p),2.4*e,0xffd0a0);WM.dot(a.getPoint(Math.max(0,p-.06)),1.4*e,0xff6a4a,.5);}});
  C3.nav.forEach((p,i)=>WM.pulse(LL(...p),t+i*.3,4,0xff3b30));const u=ease(clamp(t/3.6,0,1));const c=LL(22,lerp(114,120,u));WM.look(V3(c.x+lerp(-12,6,u),c.y-lerp(62,54,u),lerp(54,46,u)),V3(c.x,c.y+2,0),44);return [[WM.s,WM.cam]];},
 // 11 Rusia: submarinos nucleares escondidos bajo el hielo del Ártico
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=.2;LO('ru').opacity=.35;CV3.subs.forEach((a,i)=>{const p=eo(clamp((t-.2-i*.25)/2.6,0,1));WM.beam('sb'+i,a,p,.12,0x5fe8ff,0,.6);const h=a.getPoint(Math.max(.001,p));WM.dot(h,3,0xdffaff);WM.pulse(h,t+i*.4,4,0x5fe8ff,.7);});
  WM.pulse(LL(69.3,33.4),t,3,0x4da3ff);const u=ease(clamp(t/3.4,0,1));const c=LL(71.5,lerp(38,52,u));WM.look(V3(c.x,c.y-lerp(34,30,u),lerp(26,22,u)),V3(c.x,c.y+2,0),44);return [[WM.s,WM.cam]];},
 // 12 sobre el papel: el bloque más poderoso desde la Unión Soviética
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k,ci,col],i)=>{LO(k).opacity=.75;WM.dot(X(ci),4,0xffffff);WM.pulse(X(ci),t+i*.25,i==3?4:8,col,.8);});
  const u=ease(clamp(t/4,0,1));const c=LL(43,88);WM.look(V3(c.x,c.y-lerp(150,215,u),lerp(150,215,u)),V3(c.x,c.y+15,0),42);return [[WM.s,WM.cam]];},
];
function bars(items,e,x,y){let o='';const mx=Math.max(...items.map(q=>q[2]));items.forEach(([code,name,v,txt,col],i)=>{const q=e-i*.35;if(q<=0)return;const w=640*v/mx*eo(clamp(q/.8,0,1));const yy=y+i*104;
  const fl=code=='crk'?['cn','ru','ir','kp'].map((c2,k)=>flagC(c2,x-18+(k%2)*36,yy-18+Math.floor(k/2)*36,17,q)).join(''):flagC(code,x,yy,36,q);o+=`<g opacity="${clamp(q/.2,0,1)}">${fl}<rect x="${x+56}" y="${yy-30}" width="${w}" height="60" rx="8" fill="${col}" fill-opacity=".9"/><text x="${x+70}" y="${yy+12}" font-family="Oswald" font-weight="700" font-size="34" fill="#000">${name}</text><text x="${x+70+Math.max(w,260)}" y="${yy+14}" font-family="Oswald" font-weight="700" font-size="40" fill="#fff" filter="url(#sh)">${txt}</text></g>`;});return o;}
const SOLP='M0,-34 a9,9 0 1,1 0.1,0 M-10,-22 h20 l4,26 h-6 l-2,30 h-6 l-1,-22 l-1,22 h-6 l-2,-30 h-6 Z M10,-20 l10,-18 l3,2 l-9,20 Z';
function soldiers(n,e,x,y,cols,col){let o='';for(let i=0;i<n;i++){const q=e-i*.04;if(q<=0)break;const cx=x+(i%cols)*46,cy=y+Math.floor(i/cols)*84;o+=`<path d="${SOLP}" transform="translate(${cx},${cy}) scale(${.6+.4*eo(clamp(q/.25,0,1))})" fill="${col}" opacity="${clamp(q/.15,0,1)}" filter="url(#sh)"/>`;}return o;}
function labels(i,lt){let o='';
 if(i==0){o+=topL('EL PODER','DE LOS CUATRO, JUNTO',lt-.5);[['RUSIA',[61,95],56],['CHINA',[33,103],50],['IRÁN',[32.5,54],40],['COREA DEL NORTE',[41,127],28]].forEach(([n,ll,s],j)=>o+=tag(LL(...ll),n,lt-.3-j*.3,s));}
 if(i==1){o+=topL('+'+counter(5000,lt-.3,1.6),'OJIVAS NUCLEARES · EL MAYOR ARSENAL DEL MUNDO',lt-.3);o+=flagC('ru',250,150,48,lt-.2);o+=tag(LL(64,70),'RUSIA',lt-.2,60);}
 if(i==2){o+=topL('≈ '+counter(600,lt-.3,1.4),'Y ES LA QUE MÁS RÁPIDO CRECE',lt-.3);o+=flagC('cn',250,150,48,lt-.2);o+=tag(LL(32,103),'CHINA',lt-.2,56);o+=tag(LL(40.15,96.6),'SILOS',lt-.8,28,'#ffd21a',-30);
  if(lt>1.2)o+=`<g opacity="${clamp((lt-1.2)/.3,0,1)}" transform="translate(1560,560)"><path d="M-60,40 L0,-50 L60,40 Z" fill="#2ecc71" filter="url(#sh)"/><rect x="-24" y="38" width="48" height="60" fill="#2ecc71"/></g>`;}
 if(i==3){o+=topL('≈ 50','OJIVAS',lt-.3);o+=flagC('kp',250,150,48,lt-.2);o+=tag(LL(40.3,127),'COREA DEL NORTE',lt-.2,42);}
 if(i==4){o+=topL('IRÁN','',lt-.2);o+=flagC('ir',250,150,48,lt-.2);o+=tag(LL(32.5,54.5),'IRÁN',lt-.2,62);o+=stamp('0 OJIVAS',960,600,lt-.8,'#2ecc71',-6,90);}
 if(i==5){o+=topL('+'+counter(6000,lt-.2,1.2),'OJIVAS NUCLEARES… MÁS QUE EE. UU.',lt-.2);o+=bars([['crk','CRINK',6100,'+6.000','#ff5a3a'],['us','EE. UU.',5177,'≈ 5.200','#4f8dff']],lt-1,520,820);}
 if(i==6){o+=topL(counter(2000000,lt-.3,1.6),'SOLDADOS · EL EJÉRCITO MÁS GRANDE DEL PLANETA',lt-.3);o+=flagC('cn',250,150,48,lt-.2);o+=tag(LL(33,103),'CHINA',lt-.2,58);o+=soldiers(20,lt-.6,1320,560,10,'#ffd0a0');o+=`<text x="1530" y="770" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#fff" opacity="${clamp((lt-1)/.3,0,1)}" filter="url(#sh)">CADA FIGURA = 100.000</text>`;}
 if(i==7){o+=topL('+'+counter(1000000,lt-.3,1.4),'SOLDADOS',lt-.3);o+=flagC('kp',250,150,48,lt-.2);o+=tag(LL(40.3,127),'COREA DEL NORTE',lt-.2,42);o+=stamp('EN UN PAÍS DE 26 MILLONES',960,880,lt-1.4,'#ffd21a',-4,54);o+=soldiers(10,lt-.6,1380,560,5,'#ffe08a');}
 if(i==8){o+=topL(lt<1.4?counter(1000000,lt-.3,1):'+ '+counter(500000,lt-1.5,1),lt<1.4?'SOLDADOS EN RUSIA':'SOLDADOS EN IRÁN',lt-.3);o+=tag(LL(52,44),'RUSIA',lt-.2,56);o+=tag(LL(32.5,54),'IRÁN',lt-1.4,46);o+=flagC(lt<1.4?'ru':'ir',250,150,48,lt<1.4?lt-.2:lt-1.4);}
 if(i==9){o+=topL('+5 MILLONES','DE SOLDADOS EN ACTIVO',lt-.2);o+=bars([['crk','CRINK',5000000,'+5.000.000','#ff5a3a'],['us','EE. UU.',1300000,'1.300.000','#4f8dff']],lt-.8,520,820);}
 if(i==10){o+=topL('LA MARINA','CON MÁS BARCOS DEL MUNDO',lt-.4);o+=flagC('cn',250,150,48,lt-.2);o+=tag(LL(31,112),'CHINA',lt-.2,56);o+=tag(LL(15,116),'MAR DE CHINA MERIDIONAL',lt-.6,28,'#9fe8ff');o+=tag(LL(23.7,121),'TAIWÁN',lt-.6,30);}
 if(i==11){o+=topL('SUBMARINOS NUCLEARES','BAJO EL HIELO DEL ÁRTICO',lt-.4);o+=flagC('ru',250,150,48,lt-.2);o+=tag(LL(65,45),'RUSIA',lt-.2,56);o+=tag(LL(73,40),'MAR DE BARENTS',lt-.6,28,'#9fe8ff');o+=tag(LL(69.3,33.4),'MÚRMANSK',lt-.4,26,'#ffd21a',36);}
 if(i==12){o+=topL('EL BLOQUE MÁS PODEROSO','QUE HA ENFRENTADO OCCIDENTE DESDE LA UNIÓN SOVIÉTICA',lt-.4);[['RUSIA',[61,95],60],['CHINA',[33,103],52],['IRÁN',[32.5,54],40],['COREA DEL NORTE',[41,127],28]].forEach(([n,ll,s])=>o+=tag(LL(...ll),n,lt,s));}
 return o;}
