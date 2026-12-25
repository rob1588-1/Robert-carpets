// ---------- CRINK capítulo 3: el poder junto (ojivas, soldados, marinas) ----------
const LL=(a,b,z)=>WM.xy(a,b,z);
const C3={rusilo:[[54.0,35.8],[51.7,45.6],[51.0,59.9],[55.3,89.8],[52.5,104.3],[55.3,83.6],[56.9,40.5],[62.7,40.3]],
 cnsilo:[[40.15,96.6],[42.2,92.6],[40.0,107.6]],nav:[[36.07,120.38],[29.9,121.9],[18.2,109.6]],
 subs:[[[69.3,33.4],[71.5,38],[73,45],[73.6,55]],[[69.3,33.4],[70.8,30],[72.5,22],[73.8,14]],[[73,60],[73.8,68],[74,76],[73.5,84]]]};
const CV3={subs:C3.subs.map(l=>WM.pathC(l,.25)),
 sea:Array.from({length:26},(_,i)=>{const r=rng(40+i);const a=[lerp(16,38,r()),lerp(110,128,r())];const b=[a[0]+lerp(-3,3,r()),a[1]+lerp(1,5,r())];return WM.pathC([a,b],.3);})};
function flow(c,t,n,sp,sz,col,o,pmax){for(let j=0;j<n;j++){const ph=((t*sp)+j/n)%1;if(ph<(pmax==null?1:pmax))WM.dot(c.getPoint(ph),sz,col,o);}}

// --- ejército 3D que sale del mapa (figura humana por partes, instanciada) ---
const ARMY=(()=>{const AS=new THREE.Scene();const G=new THREE.Group();AS.add(G);G.visible=false;
 const hl=new THREE.HemisphereLight(0xdfe8ff,0x332a20,1.25);const dl=new THREE.DirectionalLight(0xfff0d8,2.2);dl.position.set(-40,-80,120);G.add(hl);G.add(dl);
 const M=(c,r,e)=>{const m=new THREE.MeshStandardMaterial({color:c,roughness:r||.8,emissive:e||0x000000});return m;};
 const uni=M(0x5d6b3e,.8,0x0d1008),uniD=M(0x4a5632,.85,0x0a0c06),boot=M(0x161616,.4),skin=M(0xc8946a,.7,0x150a05),belt=M(0x3a2e1c,.6),red=M(0xc01a1a,.6,0x200000),gun=M(0x1c1c1c,.5);
 const P=[[new THREE.CylinderGeometry(.095,.08,.84,8),uniD,-.11,.48,0,0,0],[new THREE.CylinderGeometry(.095,.08,.84,8),uniD,.11,.48,0,0,0],
  [new THREE.BoxGeometry(.13,.1,.27),boot,-.1,.05,.04,0,0],[new THREE.BoxGeometry(.13,.1,.27),boot,.1,.05,.04,0,0],
  [new THREE.CylinderGeometry(.25,.2,.64,12),uni,0,1.18,0,0,0],[new THREE.CylinderGeometry(.205,.205,.07,12),belt,0,.92,0,0,0],[new THREE.CylinderGeometry(.21,.23,.2,12),uni,0,.82,0,0,0],
  [new THREE.SphereGeometry(.25,12,6,0,Math.PI*2,0,Math.PI/2),uni,0,1.48,0,0,0],
  [new THREE.CylinderGeometry(.07,.06,.62,8),uni,-.3,1.17,0,0,.06],[new THREE.CylinderGeometry(.07,.06,.62,8),uni,.3,1.17,0,0,-.06],
  [new THREE.SphereGeometry(.055,6,5),skin,-.32,.85,0,0,0],[new THREE.SphereGeometry(.055,6,5),skin,.32,.85,0,0,0],
  [new THREE.CylinderGeometry(.05,.06,.1,8),skin,0,1.52,0,0,0],[new THREE.SphereGeometry(.1,10,8),skin,0,1.63,.01,0,0],
  [new THREE.CylinderGeometry(.17,.115,.1,14),uni,0,1.76,0,0,0],[new THREE.CylinderGeometry(.112,.112,.035,12),red,0,1.715,0,0,0],
  [new THREE.BoxGeometry(.16,.015,.08),boot,0,1.7,.12,.3,0],[new THREE.BoxGeometry(.045,.95,.07),gun,.36,1.25,-.05,0,-.12]];
 const MAX=420;const IM=P.map(q=>{const im=new THREE.InstancedMesh(q[0],q[1],MAX);im.renderOrder=70;im.frustumCulled=false;im.count=0;G.add(im);
  im.userData.L=new THREE.Matrix4().compose(new THREE.Vector3(q[2],q[3],q[4]),new THREE.Quaternion().setFromEuler(new THREE.Euler(q[5],0,q[6])),new THREE.Vector3(1,1,1));return im;});
 const SETS={
  cn:{h:2.1,sp:.8,c:5,r:4,t0:.3,dt:.075,pts:[[40,88],[37,95],[35.5,101],[38,108],[40.5,114],[44,125],[46.5,128],[33,91],[31,97],[32.5,104],[34,110],[33.5,116],[30,112],[29,106],[27.5,100],[26,104.5],[25,110],[27,116.5],[23.5,113],[42.5,119]]},
  kp:{h:.75,sp:.3,c:3,r:3,t0:.3,dt:.11,pts:[[40.0,124.9],[39.2,125.7],[38.6,126.4],[39.8,126.4],[40.6,126.0],[41.0,127.0],[40.1,127.5],[41.6,128.7],[40.8,128.9],[39.2,127.2]]}};
 const Q=new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2,0,0)),O=new THREE.Matrix4(),S=new THREE.Vector3(),T=new THREE.Vector3(),R=rng(3);
 const jit=[...Array(MAX)].map(()=>[R()-.5,R()-.5,R()]);
 return {AS,hide(){G.visible=false;},show(key,t,fade){const A=SETS[key];G.visible=true;let n=0;
  A.pts.forEach((pt,b)=>{const e=clamp((t-A.t0-b*A.dt)/.45,0,1);if(e<=0)return;const ee=eo(e);const c=WM.xy(pt[0],pt[1]);
   for(let i=0;i<A.r;i++)for(let j=0;j<A.c;j++){const k=n;if(k>=MAX)return;const jj=jit[k];const de=clamp(ee*1.25-jj[2]*.25,0,1);if(de<=0){continue;}
    T.set(c.x+(j-(A.c-1)/2)*A.sp+jj[0]*A.sp*.15,c.y+(i-(A.r-1)/2)*A.sp*1.1+jj[1]*A.sp*.15,0);S.set(A.h,A.h*eo(de),A.h);
    O.compose(T,Q,S);IM.forEach(im=>im.setMatrixAt(k,O.clone().multiply(im.userData.L)));n++;}
   if(e<1)WM.dot(c,A.h*2.6*(1-e),0xffd21a,.8*(1-e));});
  IM.forEach(im=>{im.count=n;im.instanceMatrix.needsUpdate=true;});}};})();
const _rsA=WM.reset;WM.reset=function(){_rsA();ARMY.hide();};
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
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('cn').opacity=.7;ARMY.show('cn',t);const u=ease(clamp(t/3.6,0,1));const c=LL(35,lerp(100,106,u));WM.look(V3(c.x,c.y-lerp(85,75,u),lerp(80,70,u)),V3(c.x,c.y+5,0),42);return [[WM.s,WM.cam],[ARMY.AS,WM.cam]];},
 // 7 Corea del Norte: más de un millón, en un país de 26 millones
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('kp').opacity=.75;LO('cn').opacity=.3;ARMY.show('kp',t);const u=ease(clamp(t/3.6,0,1));const c=LL(40,127);WM.look(V3(c.x+lerp(-6,4,u),c.y-lerp(22,19,u),lerp(18,15,u)),V3(c.x,c.y+2,0),42);return [[WM.s,WM.cam],[ARMY.AS,WM.cam]];},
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
 if(i==6){o+=topL(counter(2000000,lt-.3,1.6),'SOLDADOS · EL EJÉRCITO MÁS GRANDE DEL PLANETA',lt-.3);o+=flagC('cn',250,150,48,lt-.2);o+=tag(LL(33,103),'CHINA',lt-.2,58);o+=`<text x="1640" y="1010" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#fff" opacity="${clamp((lt-1)/.3,0,1)}" filter="url(#sh)">CADA GRUPO = 100.000 SOLDADOS</text>`;}
 if(i==7){o+=topL('+'+counter(1000000,lt-.3,1.4),'SOLDADOS',lt-.3);o+=flagC('kp',250,150,48,lt-.2);o+=tag(LL(40.3,127),'COREA DEL NORTE',lt-.2,42);o+=stamp('EN UN PAÍS DE 26 MILLONES',960,880,lt-1.4,'#ffd21a',-4,54);}
 if(i==8){o+=topL(lt<1.4?counter(1000000,lt-.3,1):'+ '+counter(500000,lt-1.5,1),lt<1.4?'SOLDADOS EN RUSIA':'SOLDADOS EN IRÁN',lt-.3);o+=tag(LL(52,44),'RUSIA',lt-.2,56);o+=tag(LL(32.5,54),'IRÁN',lt-1.4,46);o+=flagC(lt<1.4?'ru':'ir',250,150,48,lt<1.4?lt-.2:lt-1.4);}
 if(i==9){o+=topL('+5 MILLONES','DE SOLDADOS EN ACTIVO',lt-.2);o+=bars([['crk','CRINK',5000000,'+5.000.000','#ff5a3a'],['us','EE. UU.',1300000,'1.300.000','#4f8dff']],lt-.8,520,820);}
 if(i==10){o+=topL('LA MARINA','CON MÁS BARCOS DEL MUNDO',lt-.4);o+=flagC('cn',250,150,48,lt-.2);o+=tag(LL(31,112),'CHINA',lt-.2,56);o+=tag(LL(15,116),'MAR DE CHINA MERIDIONAL',lt-.6,28,'#9fe8ff');o+=tag(LL(23.7,121),'TAIWÁN',lt-.6,30);}
 if(i==11){o+=topL('SUBMARINOS NUCLEARES','BAJO EL HIELO DEL ÁRTICO',lt-.4);o+=flagC('ru',250,150,48,lt-.2);o+=tag(LL(65,45),'RUSIA',lt-.2,56);o+=tag(LL(73,40),'MAR DE BARENTS',lt-.6,28,'#9fe8ff');o+=tag(LL(69.3,33.4),'MÚRMANSK',lt-.4,26,'#ffd21a',36);}
 if(i==12){o+=topL('EL BLOQUE MÁS PODEROSO','QUE HA ENFRENTADO OCCIDENTE DESDE LA UNIÓN SOVIÉTICA',lt-.4);[['RUSIA',[61,95],60],['CHINA',[33,103],52],['IRÁN',[32.5,54],40],['COREA DEL NORTE',[41,127],28]].forEach(([n,ll,s])=>o+=tag(LL(...ll),n,lt,s));}
 return o;}
