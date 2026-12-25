// ---------- CRINK capítulo 2: qué se dan entre ellos (tomas del mapa 3D) ----------
const LL=(a,b,z)=>WM.xy(a,b,z);
const C2={alab:[55.8,52.1],kursk:[51.73,36.19],kazan:[55.8,49.1],
 supply:[[35.7,51.4],[36.85,53.4],[41,51.5],[46.35,48.04],[51,49.5],[55.8,52.1]],
 launch:[[51.7,36.2],[46.05,38.17],[45.1,33.6],[53.2,34.4],[52.97,36.07],[47.2,39.7]],
 targ:[[50.45,30.52],[49.99,36.23],[46.48,30.72],[48.46,35.04],[49.84,24.03],[47.84,35.14],[50.9,34.8],[46.96,31.99]],
 rail:[[42.4,130.6],[43.5,131.9],[48.5,135.1],[50.3,127.5],[52,113.5],[52.3,104.3],[55,82.9],[55,73.4],[56.8,60.6],[55.8,49.1],[55.75,37.6],[52.5,36.3]],
 ship:[[42.25,130.3],[42.5,131.3],[42.88,132.75]],
 espo:[[56,98],[56.4,105.5],[56.8,114],[54,123.9],[50.3,127.5],[46.6,125]],
 tank:[[42.73,133.05],[39,131.5],[35,127.5],[36,120.4]],
 iroil:[[29.23,50.31],[26.6,56.3],[22,61],[13,72],[6,80],[5,95],[2.5,101.5],[7,109],[20,116],[30,123],[36,120.6]],
 chipsrc:[[22.5,114],[31.2,121.5],[45.75,126.6],[39.9,116.4]],
};
const CV2={
 conv:[['ir','teh',0x2ecc71],['kp','pyo',0xffd21a],['cn','pek',0xff3b30]].map(([,k])=>WM.arc(CI[k],CI.mos,k=='teh'?16:30)),
 supply:WM.pathC(C2.supply,.4),
 dr:C2.targ.map((tg,i)=>WM.arc(C2.launch[i%C2.launch.length],tg,3+i%3)),
 rail:WM.pathC(C2.rail,.4),ship:WM.pathC(C2.ship,.35),
 troops:WM.arc(CI.pyo,C2.kursk,34),
 chips:C2.chipsrc.map(c=>WM.arc(c,CI.mos,26)),
 mis:[[50.6,36.6],[50.45,30.52]],
 espo:WM.pathC(C2.espo,.4),tank:WM.pathC(C2.tank,.4),iroil:WM.pathC(C2.iroil,.45),ruoil:WM.arc(CI.mos,CI.pek,22),
 tonk:[WM.arc([43.1,131.9],CI.pyo,3),WM.arc([48.5,135.1],CI.pyo,5)],
 web:{dr:WM.arc(CI.teh,CI.mos,16),pr:WM.arc(CI.pyo,CI.mos,34),ch:WM.arc(CI.pek,CI.mos,24),oi:WM.arc(CI.mos,[36,118],18),io:WM.arc(CI.teh,[35,114],18),nk:WM.arc([48,62],CI.pyo,20)},
};
function flow(c,t,n,sp,sz,col,o,pmax){for(let j=0;j<n;j++){const ph=((t*sp)+j/n)%1;if(ph<(pmax==null?1:pmax))WM.dot(c.getPoint(ph),sz,col,o);}}
const SHOTS=[
 // 0 la guerra de Ucrania los juntó: Irán, Corea del Norte y China mandan su ayuda a Moscú
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;['ru','ir','kp','cn'].forEach(k=>LO(k).opacity=.5);WM.O.occ25=.9;LO('ua').opacity=.55;
  CV2.conv.forEach((a,i)=>{const p=eo(clamp((t-.3-i*.25)/1.5,0,1));WM.beam('cv'+i,a,p,.5,[0x2ecc71,0xffd21a,0xff3b30][i]);WM.dot(a.getPoint(Math.max(.001,p)),5,0xffffff);});
  if(t>1.8){WM.pulse(X('mos'),t-1.8,9,0x4da3ff);WM.dot(X('mos'),6,0xffffff);}
  const u=ease(clamp(t/3.2,0,1));const c=LL(46,lerp(70,80,u));WM.look(V3(c.x,c.y-lerp(150,165,u),lerp(150,165,u)),V3(c.x,c.y+12,0),42);return [[WM.s,WM.cam]];},
 // 1 drones Shahed: de Irán a Rusia y lanzados por cientos contra Ucrania
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.55;LO('ru').opacity=.3;LO('ua').opacity=.6;WM.O.occ25=.9;
  const p=eo(clamp(t/1.1,0,1));WM.beam('sup',CV2.supply,p,.35,0x2ecc71);flow(CV2.supply,t,6,.5,3,0xbfffd0,1,p);
  if(t>1)CV2.dr.forEach((a,i)=>{flow(a,t-1+i*.13,5,.55,2.6,0xffb347,eo(clamp((t-1)/.4,0,1)));if(t>1.6)WM.pulse(a.getPoint(1),t-1.6+i*.2,2.2,0xff5a2a,.8);});
  const u=ease(clamp(t/3.6,0,1));const c=LL(lerp(42,48,u),lerp(46,36,u));WM.look(V3(c.x+lerp(10,-4,u),c.y-lerp(70,40,u),lerp(66,36,u)),V3(c.x,c.y+5,0),44);return [[WM.s,WM.cam]];},
 // 2 hoy Rusia los fabrica en Tartaristán (Geran)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.45;const A=LL(...C2.alab);WM.pulse(A,t,6,0xffb347);WM.dot(A,4.5,0xffffff);WM.fan(0,A,eo(clamp((t-.3)/.5,0,1))*.8,14,Math.PI+.25+Math.sin(t*1.1)*.25);
  CV2.dr.slice(0,4).forEach((a,i)=>flow(a,t+i*.2,4,.5,2.4,0xffb347,eo(clamp((t-.8)/.4,0,1))));
  const u=ease(clamp(t/3.2,0,1));WM.look(V3(A.x+lerp(-6,-14,u),A.y-lerp(30,40,u),lerp(24,34,u)),V3(A.x-lerp(2,8,u),A.y,0),44);return [[WM.s,WM.cam]];},
 // 3 Corea del Norte: más de 12 millones de proyectiles, por tren y por barco
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('kp').opacity=.65;LO('ru').opacity=.4;const p=eo(clamp((t-.2)/2,0,1));
  WM.beam('rl',CV2.rail,p,.4,0xffd21a);flow(CV2.rail,t,22,.12,2.8,0xfff0a0,1,p);WM.beam('sh',CV2.ship,eo(clamp(t/.8,0,1)),.25,0x9ff2ff);flow(CV2.ship,t,3,.6,2.4,0xdff8ff);
  WM.pulse(X('pyo'),t,4,0xffd21a);if(p>.98)WM.pulse(LL(52.5,36.3),t-2.2,6,0xff5a2a);
  const u=ease(clamp(t/3.6,0,1));const c=LL(50,lerp(118,70,u));WM.look(V3(c.x,c.y-lerp(120,150,u),lerp(100,140,u)),V3(c.x,c.y+12,0),44);return [[WM.s,WM.cam]];},
 // 4 2024: unos 11.000 soldados norcoreanos a Kursk
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('kp').opacity=.7;LO('ru').opacity=.4;LO('ua').opacity=.5;const p=eo(clamp((t-.2)/2.2,0,1));
  WM.beam('tp',CV2.troops,p,.6,0xffd21a);const h=CV2.troops.getPoint(Math.max(.001,p));WM.dot(h,9,0xffffff);WM.dot(h,16,0xffd21a,.7);if(p>.98){const K=LL(...C2.kursk);WM.pulse(K,t-2.4,10,0xffd21a);WM.dot(K,6,0xffffff);}
  const u=ease(clamp(t/3.6,0,1));const c=h.clone();const cc=LL(48,lerp(110,50,u));WM.look(V3(cc.x,cc.y-lerp(170,140,u),lerp(170,130,u)),V3(cc.x,cc.y+14,0),44);return [[WM.s,WM.cam]];},
 // 5 Kursk: la primera vez que Corea del Norte manda tropas a una guerra en Europa
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.3;LO('ua').opacity=.6;WM.O.occ25=.9;const K=LL(...C2.kursk);
  const r=rng(7);for(let j=0;j<40;j++){const a=r()*6.28,d=Math.sqrt(r())*2.2;const e=eo(clamp((t-.2-j*.02)/.4,0,1));if(e>0)WM.dot(K.clone().add(V3(Math.cos(a)*d*1.4,Math.sin(a)*d,0)),.55*e,0xffd21a);}
  WM.pulse(K,t,5,0xffd21a);const u=ease(clamp(t/3,0,1));WM.look(V3(K.x+lerp(-8,-3,u),K.y-lerp(26,20,u),lerp(20,15,u)),V3(K.x-1,K.y+1,0),42);return [[WM.s,WM.cam]];},
 // 6 China: las piezas (≈90 % de los microchips que importa Rusia)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('cn').opacity=.7;LO('ru').opacity=.45;
  CV2.chips.forEach((a,i)=>{const p=eo(clamp((t-.2-i*.15)/1.4,0,1));WM.beam('ch'+i,a,p,.35,0x5fe8ff);flow(a,t+i*.1,8,.35,3,0xdffaff,1,p);});
  const u=ease(clamp(t/3.6,0,1));const c=LL(46,lerp(100,82,u));WM.look(V3(c.x,c.y-lerp(150,165,u),lerp(140,155,u)),V3(c.x,c.y+12,0),42);return [[WM.s,WM.cam]];},
 // 7 sin esas piezas, muchos misiles no vuelan
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.35;LO('ua').opacity=.6;WM.O.occ25=.9;
  [[0,0],[1,.6],[2,-.6]].forEach(([i,dl])=>{const a=WM.arc([50.6+dl,36.6],[50.45+dl*.6,30.52],1.6);const p=eo(clamp((t-.2-i*.3)/1.3,0,1));const fail=i>0;const pm=fail?Math.min(p,.45):p;
   WM.beam('m'+i,a,pm,.1,fail?0xff3a2a:0xffb347);if(pm>0)WM.dot(a.getPoint(pm),2,0xffffff);if(fail&&p>.45){const P=a.getPoint(.45);WM.fire(i,P,t-.2-i*.3-.6,.9);}});
  const u=ease(clamp(t/3.2,0,1));const c=LL(50.4,33.6);WM.look(V3(c.x+lerp(-4,4,u),c.y-lerp(30,27,u),lerp(24,21,u)),V3(c.x,c.y+2,0),42);return [[WM.s,WM.cam]];},
 // 8 a cambio, China se queda con el petróleo barato de Rusia y de Irán
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('cn').opacity=.7;LO('ru').opacity=.45;LO('ir').opacity=.6;
  [CV2.espo,CV2.tank,CV2.iroil].forEach((a,i)=>{const p=eo(clamp((t-.2-i*.25)/1.4,0,1));WM.beam('o'+i,a,p,.4,0xffb347);flow(a,t+i*.2,i==2?14:7,.25,3,0xfff0c0,1,p);});
  WM.pulse(LL(35,112),t,12,0xffc24a,.7);const u=ease(clamp(t/3.6,0,1));const c=LL(32,lerp(85,105,u));WM.look(V3(c.x,c.y-lerp(165,150,u),lerp(160,150,u)),V3(c.x,c.y+12,0),42);return [[WM.s,WM.cam]];},
 // 9 ¿y Corea del Norte? petróleo, comida, dinero y ayuda para misiles y satélites
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('kp').opacity=.75;LO('ru').opacity=.4;LO('cn').opacity=.3;
  CV2.tonk.forEach((a,i)=>{const p=eo(clamp((t-.2-i*.3)/1.3,0,1));WM.beam('tk'+i,a,p,.3,0x4da3ff);flow(a,t+i*.2,6,.4,2.6,0xcfe3ff,1,p);});WM.pulse(X('pyo'),t,4,0xffd21a);WM.dot(X('pyo'),3,0xffffff);
  const u=ease(clamp(t/3.6,0,1));const c=LL(43,lerp(124,130,u));WM.look(V3(c.x+lerp(-14,-8,u),c.y-lerp(46,38,u),lerp(40,32,u)),V3(c.x,c.y+4,0),42);return [[WM.s,WM.cam]];},
 // 10 todo junto: quién le da qué a quién
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;['ru','ir','kp','cn'].forEach(k=>LO(k).opacity=.55);
  Object.entries(CV2.web).forEach(([k,a],i)=>{const p=eo(clamp((t-.2-i*.25)/1,0,1));const col={dr:0x2ecc71,pr:0xffd21a,ch:0x5fe8ff,oi:0xffb347,io:0xffb347,nk:0x4da3ff}[k];WM.beam('w'+k,a,p,.4,col);flow(a,t+i*.1,5,.35,3,0xffffff,.9,p);});
  const u=ease(clamp(t/4,0,1));const c=LL(45,88);WM.look(V3(c.x+lerp(-10,10,u),c.y-lerp(175,190,u),lerp(165,180,u)),V3(c.x,c.y+12,0),42);return [[WM.s,WM.cam]];},
];
function pill(p,txt,e,col){if(e<=0)return '';const [x,y,ok]=proj(p,WM.cam);if(!ok)return '';const w=txt.length*17+40;return `<g transform="translate(${x},${y})" opacity="${clamp(e/.25,0,1)}"><rect x="${-w/2}" y="-26" width="${w}" height="44" rx="22" fill="#000" fill-opacity=".7" stroke="${col}" stroke-width="4"/><text y="8" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="28" fill="#fff" letter-spacing="2">${txt}</text></g>`;}
function labels(i,lt){let o='';
 if(i==0){o+=topL('LA GUERRA','QUE LOS JUNTÓ DE VERDAD',lt-.4);o+=tag(LL(61,95),'RUSIA',lt-.2,50);o+=tag(LL(49,31),'UCRANIA',lt-.2,32,'#fff');o+=tag(X('mos'),'MOSCÚ',lt-1.8,34,'#fff',-36);}
 if(i==1){o+=topL('DRONES SHAHED','BARATOS · DE UN SOLO USO',lt-.3);o+=flagC('ir',1500,170,48,lt-.2);o+=tag(LL(34,53),'IRÁN',lt-.2,44);o+=tag(LL(49.4,31.2),'UCRANIA',lt-1.2,48);o+=tag(LL(41.5,51),'MAR CASPIO',lt-.4,26,'#9fe8ff');}
 if(i==2){o+=topL('HECHOS EN RUSIA','TARTARISTÁN · «GERAN»',lt-.3);o+=tag(LL(...C2.alab),'ALABUGA',lt-.4,36,'#ffd21a',-40);o+=tag(LL(55.8,49.1),'KAZÁN',lt-.6,28,'#fff',34);}
 if(i==3){o+=topL('+'+counter(12000000,lt-.3,2),'PROYECTILES DE ARTILLERÍA',lt-.3);o+=flagC('kp',1500,170,48,lt-.2);o+=tag(LL(41,127),'COREA DEL NORTE',lt-.2,30);o+=pill(CV2.rail.getPoint(.45),'🚂 TREN',lt-1,'#ffd21a');o+=pill(LL(42.6,133.5),'🚢 BARCO',lt-.6,'#9ff2ff');}
 if(i==4){o+=topL('≈ '+counter(11000,lt-.3),'SOLDADOS NORCOREANOS A KURSK · 2024',lt-.3);o+=flagC('kp',1500,170,48,lt-.2);o+=tag(LL(...C2.kursk),'KURSK',lt-2.4,42,'#ffd21a',-40);}
 if(i==5){o+=topL('PRIMERA VEZ','TROPAS NORCOREANAS EN UNA GUERRA EN EUROPA',lt-.4);o+=tag(LL(...C2.kursk),'KURSK',lt-.2,46,'#ffd21a',-50);o+=tag(LL(50,31.5),'UCRANIA',lt-.3,50);o+=tag(LL(53.5,38.5),'RUSIA',lt-.3,46,'#cfe3ff');o+=flagC('kp',...(()=>{const [x,y]=proj(LL(...C2.kursk),WM.cam);return [x+110,y+70];})(),40,lt-.6);}
 if(i==6){o+=topL('≈ 90 %','DE LOS MICROCHIPS QUE RUSIA IMPORTA SALE DE CHINA',lt-.4);o+=chipX(1560,620,lt-.6).replace('3 nm','CHIP').replace(/<g opacity="[^"]*" transform="scale[^>]*><path[^>]*\/><\/g>/,'');o+=tag(LL(33,103),'CHINA',lt-.2,54);o+=tag(LL(60,90),'RUSIA',lt-.2,56);}
 if(i==7){o+=topL('SIN PIEZAS CHINAS…','…MUCHOS MISILES NO VUELAN',lt-.4);o+=tag(LL(49.6,31),'UCRANIA',lt-.2,52);o+=tag(LL(51.6,38.6),'RUSIA',lt-.2,46,'#cfe3ff');}
 if(i==8){o+=topL('+80 %','DEL PETRÓLEO QUE IRÁN VENDE VA A CHINA',lt-1);o+=tag(LL(33,103),'CHINA',lt-.2,56);o+=tag(LL(58,100),'RUSIA',lt-.2,48);o+=tag(LL(32.5,54),'IRÁN',lt-.2,40);o+=pill(CV2.espo.getPoint(.5),'⛽ OLEODUCTO',lt-.6,'#ffb347');o+=pill(CV2.iroil.getPoint(.35),'🛢 PETROLEROS',lt-.8,'#ffb347');}
 if(i==9){o+=topL('¿Y COREA DEL NORTE?','',lt-.2);o+=listV([['⛽','PETRÓLEO','DE RUSIA'],['🌾','COMIDA','Y DINERO'],['🛰','MISILES Y SATÉLITES','AYUDA RUSA, SEGÚN SEÚL']],lt-.6,1240,560);o+=tag(LL(40.3,127),'COREA DEL NORTE',lt-.2,36);o+=tag(LL(49,131),'RUSIA',lt-.2,40,'#cfe3ff');o+=tag(LL(44,124),'CHINA',lt-.3,36,'#ffd0c0');}
 if(i==10){o+=topL('CADA UNO','DA LO QUE TIENE',lt-.3);[['#2ecc71','IRÁN → RUSIA','DRONES',.4],['#ffd21a','COREA DEL NORTE → RUSIA','PROYECTILES Y SOLDADOS',.65],['#5fe8ff','CHINA → RUSIA','CHIPS Y MÁQUINAS',.9],['#ffb347','RUSIA E IRÁN → CHINA','PETRÓLEO BARATO',1.15],['#4da3ff','RUSIA → COREA DEL NORTE','PETRÓLEO Y TECNOLOGÍA',1.4]].forEach(([c,a2,b2,d],j)=>{const q=lt-d;if(q<=0)return;const dx=-50*(1-eo(clamp(q/.35,0,1)));
  o+=`<g transform="translate(${1290+dx},${640+j*82})" opacity="${clamp(q/.2,0,1)}"><rect x="0" y="-36" width="600" height="70" rx="8" fill="#000" fill-opacity=".68"/><rect x="0" y="-36" width="12" height="70" fill="${c}"/><text x="30" y="-6" font-family="Oswald" font-weight="700" font-size="26" fill="${c}" letter-spacing="1">${a2}</text><text x="30" y="24" font-family="Oswald" font-weight="700" font-size="30" fill="#fff" letter-spacing="1">${b2}</text></g>`;});}
 return o;}
function listV(items,e,x,y){let o='';items.forEach(([ic,a,b],i)=>{const q=e-i*.55;if(q<=0)return;const dx=-60*(1-eo(clamp(q/.35,0,1)));o+=`<g transform="translate(${x+dx},${y+i*120})" opacity="${clamp(q/.2,0,1)}"><rect x="0" y="-52" width="640" height="96" rx="10" fill="#000" fill-opacity=".62" stroke="#4da3ff" stroke-width="4"/><text x="46" y="14" text-anchor="middle" font-size="50">${ic}</text><text x="96" y="0" font-family="Oswald" font-weight="700" font-size="40" fill="#fff" letter-spacing="1">${a}</text><text x="96" y="34" font-family="Oswald" font-weight="600" font-size="26" fill="#ffd21a" letter-spacing="1">${b}</text></g>`;});return o;}
function chipX(x,y,e){if(e<=0)return '';const k=.6+.4*eo(clamp(e/.35,0,1));let pins='';for(let i=0;i<7;i++){const d=-120+i*40;pins+=`<rect x="${d-7}" y="-175" width="14" height="40" fill="#c9a85a"/><rect x="${d-7}" y="135" width="14" height="40" fill="#c9a85a"/><rect x="-175" y="${d-7}" width="40" height="14" fill="#c9a85a"/><rect x="135" y="${d-7}" width="40" height="14" fill="#c9a85a"/>`;}
 return `<g transform="translate(${x},${y}) scale(${k*.8})" opacity="${clamp(e/.2,0,1)}" filter="url(#sh)">${pins}<rect x="-140" y="-140" width="280" height="280" rx="16" fill="#1d2430" stroke="#8fa6c0" stroke-width="6"/><rect x="-90" y="-90" width="180" height="180" rx="8" fill="#2c3a4e" stroke="#5fe8ff" stroke-width="3"/><text y="22" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="62" fill="#9ff2ff">CHIP</text></g>`;}
