// ---------- CRINK capítulo 1: por qué se juntaron (tomas del mapa 3D) ----------
const LL=(a,b,z)=>WM.xy(a,b,z);
const C1={
 conv:[45,80],
 ua:[[[53.6,28.4],[52,29.9],[50.5,30.5]],[[51.9,39.6],[50.9,37.6],[50.0,36.25]],[[48.7,42.2],[48.3,39.8],[48.0,37.7]],[[44.7,34.3],[45.8,33.5],[46.65,32.6]]],
 gas:[[[60.6,28.6],[58.6,21],[55.6,15.6],[54.1,13.6]],[[55.75,37.6],[53.9,27.6],[52.2,21],[52.4,13.4]],[[55.75,37.6],[50.4,30.5],[48.6,22.3],[48.2,16.4]]],
 west:[[50.85,4.35],[51.5,-.1],[52.5,13.4],[48.85,2.35],[41.9,12.5]],
 nk:[[42.6,130.7],[42.1,128.7],[41.9,127.5],[41.0,126.2],[40.1,124.3],[39.6,124.6],[38.9,125.2],[37.8,125.4],[37.7,126.1],[38.0,127.0],[38.3,128.0],[38.6,128.4],[39.5,127.6],[40.0,128.4],[40.9,129.7],[41.8,129.9]],
 pg:[41.28,129.08],kharg:[29.23,50.31],
 oilW:[[29.23,50.31],[26.6,56.3],[22,61],[12.6,52],[12.6,43.4],[20,38.5],[29.9,32.6],[33.5,25],[37,12],[43.5,5]],
 oilE:[[29.23,50.31],[26.6,56.3],[22,61],[13,72],[6,80],[5,95],[2.5,101.5],[5.5,108],[18,114],[28,127],[34.6,137]],
 oilC:[[29.23,50.31],[26.6,56.3],[22,61],[13,72],[6,80],[5,95],[2.5,101.5],[7,109],[20,116],[30,123],[36,120.6]],
 sh:[31.2,121.5],trade:[[51.9,4.3],[25.2,55.3],[19,72.8],[-6.2,106.8],[-1.3,36.8],[34,-118.2],[40.7,-74],[19.4,-99.1],[6.5,3.4],[35.7,139.7]],
 bases:[[36.96,127.03],[35.28,139.67],[40.7,141.37],[33.16,129.72],[26.35,127.77],[13.44,144.79],[18.3,121.6],[9.8,118.7],[-12.46,130.84],[1.35,103.8]],
};
const CV1={conv:CAPS.map(([,k],i)=>{const a=CI[k];const m=[(a[0]+C1.conv[0])/2+(i%2?4:-4),(a[1]+C1.conv[1])/2+(i<2?3:-3)];return WM.pathC([a,m,C1.conv],.4);}),
 ua:C1.ua.map(l=>WM.pathC(l,.3)),gas:C1.gas.map(l=>WM.pathC(l,.4)),sanc:C1.west.map(w=>WM.arc(w,CI.mos,10+Math.random()*4)),
 nk:[.2,.4,.6,.8].map(z=>WM.pathC(C1.nk,z,true)),oilW:WM.pathC(C1.oilW,.4),oilE:WM.pathC(C1.oilE,.4),oilC:WM.pathC(C1.oilC,.45),
 trade:C1.trade.map(d=>WM.arc(C1.sh,d,Math.min(90,WM.xy(...C1.sh).distanceTo(WM.xy(...d))*.25))),
 iso:[[48,10],[35.7,139.7],[38.9,-77],[30,31]].map(d=>WM.arc(CI.mos,d,25)),
 web:[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]].map(([a,b])=>WM.arc(CI[CAPS[a][1]],CI[CAPS[b][1]],14))};
const SHOTS=[
 // 0 cada uno por su camino: cuatro rutas de luz que se juntan
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k,ci,col],i)=>{LO(k).opacity=.45;const p=eo(clamp((t-.2-i*.15)/2.2,0,1));WM.beam('cv'+i,CV1.conv[i],p,.5,col);WM.dot(CV1.conv[i].getPoint(Math.max(.001,p)),6,0xffffff);WM.pulse(X(ci),t+i*.3,i==3?4:7,col,.8);});
  if(t>2.4){WM.pulse(LL(...C1.conv),t-2.4,10,0xffffff);WM.dot(LL(...C1.conv,.4),9,0xffffff);}
  const u=ease(clamp(t/3,0,1));const c=LL(45,85);WM.look(V3(c.x+lerp(-25,15,u),c.y-lerp(170,150,u),lerp(170,150,u)),V3(c.x,c.y+10,0),42);return [[WM.s,WM.cam]];},
 // 1 Rusia invade Ucrania: la bandera rusa va ocupando el territorio (2014 -> marzo 2022 -> hoy), frente en rojo
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.3;LO('ua').opacity=eo(clamp(t/.4,0,1))*.6;const O=WM.O;
  const a14=eo(clamp((t-.35)/.4,0,1)),a22=eo(clamp((t-1.35)/.5,0,1)),a25=eo(clamp((t-2.85)/.5,0,1));O.occ14=a14*.95*(1-a22);O.occ22=a22*.95*(1-a25);O.occ25=a25*.95;
  if(t>1.35&&t<3.1)CV1.ua.forEach((a,i)=>{const p=eo(clamp((t-1.35-i*.1)/.8,0,1));WM.beam('ua'+i,a,p,.3,0xff2a1a,0,1-eo(clamp((t-2.7)/.4,0,1)));if(p>0&&t<2.8)WM.dot(a.getPoint(Math.max(.001,p)),2.6,0xffffff);});
  const u=ease(clamp(t/4.4,0,1));const c=LL(48.6,33.5);WM.look(V3(c.x+lerp(-6,4,u),c.y-lerp(30,25,u),lerp(25,20,u)),V3(c.x,c.y+1.5,0),42);return [[WM.s,WM.cam]];},
 // 2 miles de sanciones: Europa (Occidente) dispara sanciones sobre Moscú
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('west').opacity=eo(clamp(t/.5,0,1))*.7;LO('ru').opacity=.55;
  CV1.sanc.forEach((a,i)=>{const p=eo(clamp((t-.3-i*.15)/1.1,0,1));WM.beam('sa'+i,a,p,.35,0x4f8dff);WM.dot(a.getPoint(Math.max(.001,p)),4,0xffffff);});
  if(t>1.3){WM.pulse(X('mos'),t-1.3,8,0xff3b30);WM.dot(X('mos'),5,0xffd0a0);}
  const u=ease(clamp(t/3.8,0,1));const c=LL(54,lerp(25,40,u));WM.look(V3(c.x,c.y-lerp(70,62,u),lerp(60,52,u)),V3(c.x,c.y+5,0),44);return [[WM.s,WM.cam]];},
 // 3 reservas, bancos y gas: los gasoductos a Europa se apagan
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('west').opacity=.45;LO('ru').opacity=.5;const cut=clamp((t-1.8)/.4,0,1);
  CV1.gas.forEach((a,i)=>{const p=eo(clamp((t-.1-i*.12)/1.2,0,1));const col=cut>0?0xff3a2a:0x4fd8ff;WM.beam('g'+i,a,p,.3,col,eo(clamp((t-2.6)/1,0,1))*.9);for(let j=0;j<4&&cut<.2;j++){const ph=(t*.6+j/4)%1;if(ph<p)WM.dot(a.getPoint(ph),2.4,0xbff4ff);}if(cut>0){const m=a.getPoint(.5);WM.pulse(m,t-1.8,2.6,0xff3a2a);}});
  const u=ease(clamp(t/3.8,0,1));const c=LL(52,24);WM.look(V3(c.x+lerp(-8,6,u),c.y-lerp(56,50,u),lerp(48,42,u)),V3(c.x+6,c.y+4,0),44);return [[WM.s,WM.cam]];},
 // 4 sin clientes y sin proveedores: las rutas de Rusia se cortan
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.6-.25*clamp((t-1.6)/.8,0,1);LO('west').opacity=.35;const br=clamp((t-1.2)/1,0,1);
  CV1.iso.forEach((a,i)=>{const p=eo(clamp((t-.1)/1,0,1));WM.beam('is'+i,a,Math.min(p,lerp(1,.45,br)),.4,br>0?0xff3a2a:0xffc24a,0,1-.4*br);if(br>0)WM.dot(a.getPoint(lerp(1,.45,br)),3,0xff6a4a);});
  const u=ease(clamp(t/3.2,0,1));const c=LL(55,70);WM.look(V3(c.x,c.y-lerp(150,210,u),lerp(150,210,u)),V3(c.x,c.y+12,0),44);return [[WM.s,WM.cam]];},
 // 5 Corea del Norte: más de 70 años aislada (muro de luz)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('kp').opacity=eo(clamp(t/.5,0,1))*.65;LO('cn').opacity=.3;LO('west').opacity=.35;LO('ru').opacity=.3;
  CV1.nk.forEach((a,i)=>{const p=eo(clamp((t-.4-i*.18)/1.4,0,1));WM.beam('nk'+i,a,p,.06,0xffd21a,0,1-i*.22);});WM.pulse(X('pyo'),t,2.2,0xffd21a);WM.dot(X('pyo'),2.2,0xffffff);
  const u=ease(clamp(t/3.6,0,1));const c=LL(39.6,127);WM.look(V3(c.x+lerp(-6,5,u),c.y-lerp(20,16,u),lerp(15,12,u)),V3(c.x,c.y+1.3,0),42);return [[WM.s,WM.cam]];},
 // 6 sanciones de la ONU por sus bombas atómicas: prueba nuclear
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('kp').opacity=.55;LO('cn').opacity=.3;LO('west').opacity=.3;const P=LL(...C1.pg);
  CV1.nk.forEach((a,i)=>WM.beam('nk'+i,a,1,.06,0xffd21a,0,(1-i*.22)*.7));WM.fire(0,P.clone().setZ(.4),t-.3,1.1);WM.fire(1,P.clone().setZ(.4),t-.55,1.6);if(t>.3){WM.pulse(P,t-.3,5,0xff7a2a);WM.dot(P,4,0xffe0b0);}
  const u=ease(clamp(t/3.6,0,1));WM.look(V3(P.x+lerp(-12,-6,u),P.y-lerp(26,22,u),lerp(22,18,u)),V3(P.x-3,P.y-1,0),42);return [[WM.s,WM.cam]];},
 // 7 Irán castigado desde 1979
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=eo(clamp((t-.2)/.5,0,1))*.7;WM.pulse(X('teh'),t,4,0x2ecc71);WM.dot(X('teh'),3,0xffffff);
  const u=ease(clamp(t/3.6,0,1));const c=LL(32.5,54);WM.look(V3(c.x+lerp(8,-6,u),c.y-lerp(30,26,u),lerp(26,22,u)),V3(c.x,c.y+2,0),42);return [[WM.s,WM.cam]];},
 // 8 no puede vender su petróleo: rutas bloqueadas y una ruta oculta a China
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.6;LO('cn').opacity=.35;const bl=clamp((t-1.5)/.5,0,1);
  [CV1.oilW,CV1.oilE].forEach((a,i)=>{const p=eo(clamp((t-.1)/1.4,0,1));WM.beam('o'+i,a,p,.35,bl>0?0xff3a2a:0xffb347,0,1-.5*bl);if(bl>0){WM.pulse(a.getPoint(.55),t-1.5,6,0xff3a2a);}});
  if(t>2.2){const k=clamp((t-2.2)/1.2,0,1);for(let j=0;j<14;j++){const ph=j/14;if(ph<k)WM.dot(CV1.oilC.getPoint(ph+((t*.08)%(1/14))),2.6,0xffd27a,.9);}}
  WM.pulse(LL(...C1.kharg),t,3,0x2ecc71);const u=ease(clamp(t/3.6,0,1));const c=LL(24,72);WM.look(V3(c.x,c.y-lerp(165,150,u),lerp(150,135,u)),V3(c.x,c.y+12,0),42);return [[WM.s,WM.cam]];},
 // 9 China: la fábrica del mundo
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('cn').opacity=eo(clamp(t/.5,0,1))*.7;const S=LL(...C1.sh);WM.pulse(S,t,8,0xffd21a);WM.dot(S,5,0xffffff);
  CV1.trade.forEach((a,i)=>{const p=eo(clamp((t-.3-i*.12)/1.4,0,1));WM.beam('tr'+i,a,p,.45,0xffc24a);WM.dot(a.getPoint(Math.max(.001,p)),4.5,0xfff0c0);if(p>.98)WM.pulse(a.getPoint(1),t-1.7-i*.12,5,0xffc24a,.7);});
  const u=ease(clamp(t/3.6,0,1));const c=LL(28,lerp(115,135,u));WM.look(V3(c.x,c.y-lerp(120,140,u),lerp(250,280,u)),V3(c.x,c.y+10,0),46);return [[WM.s,WM.cam]];},
 // 10 rodeada de bases de EE. UU.
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('cn').opacity=.7;LO('west').opacity=eo(clamp((t-.3)/.6,0,1))*.55;
  C1.bases.forEach((b,i)=>{const a=t-.3-i*.15;if(a>0){const P=LL(...b);WM.pulse(P,a,lerp(10,4,eo(clamp(a/.6,0,1))),0x5fe8ff);WM.dot(P,3.4,0x9ff2ff);}});
  const u=ease(clamp(t/3,0,1));const c=LL(22,122);WM.look(V3(c.x-6,c.y-lerp(90,80,u),lerp(110,90,u)),V3(c.x,c.y+8,0),42);return [[WM.s,WM.cam]];},
 // 11 le cortan los chips más avanzados
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('cn').opacity=.75;C1.bases.forEach(b=>WM.dot(LL(...b),3,0x9ff2ff,.7));
  const u=ease(clamp(t/3,0,1));const c=LL(33,108);WM.look(V3(c.x+lerp(-10,10,u),c.y-lerp(70,62,u),lerp(66,58,u)),V3(c.x,c.y+6,0),42);return [[WM.s,WM.cam]];},
 // 12 tres castigados y un gigante; cada uno tiene algo que el otro necesita
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k,ci,col],i)=>{LO(k).opacity=k=='cn'?.75:.55;WM.dot(X(ci),4,0xffffff);});
  if(t>2.4)CV1.web.forEach((a,i)=>{const p=eo(clamp((t-2.4-i*.1)/1,0,1));WM.beam('w'+i,a,p,.45,0xffd21a);WM.dot(a.getPoint(Math.max(.001,p)),4,0xffffff);});
  const u=ease(clamp(t/4.4,0,1));const c=LL(44,88);WM.look(V3(c.x+lerp(-10,10,u),c.y-lerp(170,190,u),lerp(160,180,u)),V3(c.x,c.y+12,0),42);return [[WM.s,WM.cam]];},
];
function listV(items,e,x,y){let o='';items.forEach(([ic,a,b],i)=>{const q=e-i*.55;if(q<=0)return;const dx=-60*(1-eo(clamp(q/.35,0,1)));o+=`<g transform="translate(${x+dx},${y+i*120})" opacity="${clamp(q/.2,0,1)}"><rect x="0" y="-52" width="640" height="96" rx="10" fill="#000" fill-opacity=".62" stroke="#ff3b30" stroke-width="4"/><text x="46" y="14" text-anchor="middle" font-size="50">${ic}</text><text x="96" y="0" font-family="Oswald" font-weight="700" font-size="40" fill="#fff" letter-spacing="1">${a}</text><text x="96" y="34" font-family="Oswald" font-weight="600" font-size="26" fill="#ffd21a" letter-spacing="1">${b}</text></g>`;});return o;}
function chipX(x,y,e){if(e<=0)return '';const k=.6+.4*eo(clamp(e/.35,0,1));let pins='';for(let i=0;i<7;i++){const d=-120+i*40;pins+=`<rect x="${d-7}" y="-175" width="14" height="40" fill="#c9a85a"/><rect x="${d-7}" y="135" width="14" height="40" fill="#c9a85a"/><rect x="-175" y="${d-7}" width="40" height="14" fill="#c9a85a"/><rect x="135" y="${d-7}" width="40" height="14" fill="#c9a85a"/>`;}
 const xo=clamp((e-.8)/.25,0,1);return `<g transform="translate(${x},${y}) scale(${k})" opacity="${clamp(e/.2,0,1)}" filter="url(#sh)">${pins}<rect x="-140" y="-140" width="280" height="280" rx="16" fill="#1d2430" stroke="#8fa6c0" stroke-width="6"/><rect x="-90" y="-90" width="180" height="180" rx="8" fill="#2c3a4e" stroke="#5fe8ff" stroke-width="3"/><text y="22" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="62" fill="#9ff2ff">3 nm</text>`+(xo>0?`<g opacity="${xo}" transform="scale(${1+.6*(1-xo)})"><path d="M-170,-170L170,170M170,-170L-170,170" stroke="#ff2a1a" stroke-width="38" stroke-linecap="round"/></g>`:'')+'</g>';}
const STP=[[58,45],[62,75],[56,100],[66,125],[60,140],[52,55],[64,60],[57,85]];
function labels(i,lt){let o='';
 if(i==0){o+=topL('CADA UNO','LLEGÓ POR SU PROPIO CAMINO',lt-.4);[['RUSIA',[61,95],50],['CHINA',[33,103],46],['IRÁN',[32.5,54],36],['COREA DEL NORTE',[41,127],26]].forEach(([n,ll,s],j)=>o+=tag(LL(...ll),n,lt-.2,s));}
 if(i==1){if(lt<1.35)o+=topL('2014','RUSIA TOMA CRIMEA',lt-.35);else if(lt<2.85)o+=topL('24 · FEB · 2022','RUSIA INVADE UCRANIA',lt-1.35);else o+=topL('HOY','≈ 1/5 DE UCRANIA OCUPADA',lt-2.85);
  o+=tag(LL(49.6,30.6),'UCRANIA',lt-.2,58);o+=tag(LL(51.6,40.5),'RUSIA',lt-.2,52,'#cfe3ff');o+=tag(LL(50.45,30.5),'KIEV',lt-1.4,32,'#ffd21a',-30);o+=tag(LL(45.3,34.2),'CRIMEA',lt-.5,30,'#fff',40);}
 if(i==2){o+=topL('MILES DE SANCIONES','OCCIDENTE CONTRA RUSIA',lt-.3);o+=tag(LL(50,9),'EUROPA',lt-.3,48,'#cfe3ff');o+=tag(X('mos'),'MOSCÚ',lt-1.3,44,'#fff',-40);
  STP.forEach((p,j)=>{const [x,y,ok]=proj(LL(...p),WM.cam);if(ok)o+=stamp('SANCIÓN',x,y,lt-1.4-j*.22,'#ff3b30',(j%3-1)*9,34);});}
 if(i==3){o+=listV([['❄','RESERVAS CONGELADAS','≈ 300.000 MILLONES DE DÓLARES'],['✖','BANCOS FUERA DE SWIFT','SIN PAGOS CON EL MUNDO'],['⛽','EUROPA DEJA SU GAS','SE APAGAN LOS GASODUCTOS']],lt-.3,1230,620);o+=tag(LL(57,40),'RUSIA',lt,52,'#cfe3ff');o+=tag(LL(51,10),'EUROPA',lt,44,'#cfe3ff');}
 if(i==4){o+=topL('SIN CLIENTES…','…Y SIN PROVEEDORES',lt-.5);o+=tag(LL(60,95),'RUSIA',lt,66);}
 if(i==5){o+=topL('+70 AÑOS','AISLADA DEL MUNDO',lt-.5);o+=tag(LL(40.3,127),'COREA DEL NORTE',lt-.3,48);o+=tag(LL(36.3,128),'COREA DEL SUR',lt-.5,34,'#cfe3ff');o+=tag(LL(41.8,123),'CHINA',lt-.5,40,'#ffd0c0');o+=tag(LL(37.9,126.9),'DESDE 1953',lt-1.6,30,'#ffd21a',44);}
 if(i==6){o+=topL('6 PRUEBAS NUCLEARES','2006 – 2017',lt-.5);o+=stamp('SANCIONES DE LA ONU',960,820,lt-1.5,'#4fb3ff',-6,64);o+=tag(LL(...C1.pg),'PUNGGYE-RI',lt-.8,32,'#ffd21a',-40);}
 if(i==7){o+=topL('CASTIGADO','DESDE 1979',lt-.5);o+=tag(LL(32.5,54.5),'IRÁN',lt-.2,70);o+=tag(X('teh'),'TEHERÁN',lt-.6,34,'#fff',-30);o+=stamp('REVOLUCIÓN ISLÁMICA',960,860,lt-1.3,'#2ecc71',-5,52);}
 if(i==8){o+=topL('SU PETRÓLEO','FUERA DEL MERCADO NORMAL',lt-.4);o+=tag(LL(32.5,54),'IRÁN',lt,44);o+=tag(LL(46,4),'EUROPA',lt-.4,36,'#cfe3ff');o+=tag(LL(36.5,138.5),'JAPÓN',lt-.4,36,'#cfe3ff');if(lt>1.5){[CV1.oilW,CV1.oilE].forEach(a=>{const [x,y,ok]=proj(a.getPoint(.55),WM.cam);if(ok)o+=`<text x="${x}" y="${y+28}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="90" fill="#ff2a1a" opacity="${clamp((lt-1.5)/.2,0,1)}" filter="url(#sh)">✖</text>`;});}
  o+=tag(LL(36,120.6),'CHINA',lt-2.3,40,'#ffd0a0',-36);}
 if(i==9){o+=topL('LA FÁBRICA','DEL MUNDO',lt-.4);o+=tag(LL(33,103),'CHINA',lt-.2,56);o+=tag(LL(...C1.sh),'SHANGHÁI',lt-.6,30,'#ffd21a',44);}
 if(i==10){o+=topL('RODEADA','DE BASES DE EE. UU.',lt-.4);o+=flagC('us',1500,170,52,lt-.5);o+=tag(LL(33,103),'CHINA',lt-.2,60);o+=tag(LL(37.5,139),'JAPÓN',lt-.5,34);o+=tag(LL(36,128),'COREA DEL SUR',lt-.5,26);o+=tag(LL(13.44,144.79),'GUAM',lt-1.2,30,'#9ff2ff',-30);o+=tag(LL(12.5,122),'FILIPINAS',lt-1.1,30);}
 if(i==11){o+=topL('SIN LOS CHIPS','MÁS AVANZADOS',lt-.4);o+=chipX(1400,560,lt-.3);o+=tag(LL(33,103),'CHINA',lt-.2,64);o+=tag(LL(23.7,121),'TAIWÁN',lt-.4,32,'#cfe3ff');}
 if(i==12){const S=(ll,txt,col,d)=>{const [x,y,ok]=proj(LL(...ll),WM.cam);return ok?stamp(txt,x,y,lt-d,col,-8,40):'';};
  if(lt<2.4){o+=S([60,85],'CASTIGADO','#ff3b30',.2);o+=S([40.5,127],'CASTIGADO','#ff3b30',.5);o+=S([32.5,54],'CASTIGADO','#ff3b30',.8);o+=S([33,103],'EL GIGANTE','#ffd21a',1.3);}
  else o+=topL('CADA UNO TIENE','ALGO QUE EL OTRO NECESITA',lt-2.5);}
 return o;}
