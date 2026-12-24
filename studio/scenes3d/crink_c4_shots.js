// ---------- CRINK capítulo 4: cuatro frentes a la vez ----------
const LL=(a,b,z)=>WM.xy(a,b,z);
const C4={horm:[26.56,56.3],seo:[37.57,126.98],tpe:[25.03,121.56],pt:[25.5,119.79],hs:[24.85,120.92],
 nato:[[69.6,31],[66.5,29.8],[62.5,31.2],[60.5,28],[59.3,28.1],[57.6,27.6],[56,28.3],[54.4,22.8],[53.9,23.6],[51.6,23.6],[50.4,24.1],[48.3,22.6],[47.9,26.7],[45.4,28.2]],
 bases:[[36.96,127.03],[37.09,127.03],[35.9,126.62],[26.35,127.77],[26.27,127.76],[35.28,139.67],[40.7,141.37],[33.16,129.72],[34.14,132.24],[35.75,139.35]],
 fr:{eu:[54,26],ho:[26.56,56.3],ko:[38,126.8],tw:[24.5,120.2]}};
const CV4={nato:WM.pathC(C4.nato,.4),
 tank:Array.from({length:12},(_,i)=>WM.pathC(i%2?[[25.5,51],[26.2,54.5],[26.56,56.3],[25.6,57.6],[24,60],[22,64]]:[[29,49.5],[27.4,51.8],[26.4,55],[26.56,56.3],[25.4,58],[23.5,61.5]],.3)),
 split:Object.values({eu:[54,26],ho:[26.56,56.3],ko:[38,126.8],tw:[24.5,120.2]}).map(p=>WM.arc(CI.was,p,60)),
 one:WM.arc(CI.was,[38,126.8],60),
 tw:[[25.8,119.3],[25.2,118.9],[24.6,118.4],[24.1,117.9]].map((a,i)=>WM.arc(a,[[25.0,121.0],[24.5,120.6],[24.0,120.5],[23.4,120.2]][i],1.6)),
 eu:[[55.7,31],[54.2,30.6],[53,31.6],[51.5,32.5]].map((a,i)=>WM.arc(a,[[56.5,25.5],[54.6,24.2],[52.7,24.5],[51,24.6]][i],1)),
 ko:[WM.arc([39.0,125.7],C4.seo,1.4),WM.arc([38.9,127.3],C4.seo,1.2)]};
function wide(t,d0,d1,T){const u=ease(clamp(t/T,0,1));const c=LL(40,lerp(150,160,u));WM.look(V3(c.x,c.y-lerp(d0,d1,u),lerp(d0,d1,u)*1.05),V3(c.x,c.y+25,0),46);}
function hot(k,t,o){WM.pulse(LL(...C4.fr[k]),t,k=='eu'?16:13,0xff2a1a,o);WM.dot(LL(...C4.fr[k]),7,0xffe0c0,o);}
const SHOTS=[
 // 0 lo que le quita el sueño al Pentágono
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('us').opacity=.6;WM.pulse(X('was'),t,3,0x4da3ff);WM.dot(X('was'),2.4,0xffffff);
  const u=ease(clamp(t/3.4,0,1));const c=X('was');WM.look(V3(c.x+lerp(-3,3,u),c.y-lerp(14,30,u),lerp(10,26,u)),V3(c.x,c.y+2,0),42);return [[WM.s,WM.cam]];},
 // 1 cuatro puntos distintos del mapa
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('us').opacity=.45;CAPS.forEach(([k],i)=>LO(k).opacity=eo(clamp((t-.3-i*.35)/.4,0,1))*.55);['eu','ho','ko','tw'].forEach((k,i)=>{if(t>.4+i*.35)hot(k,t-.4-i*.35);});wide(t,280,255,3.4);return [[WM.s,WM.cam]];},
 // 2 Rusia en Europa frente a la OTAN
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.55;LO('west').opacity=.5;WM.O.occ25=.8;const p=eo(clamp((t-.3)/1.8,0,1));WM.beam('na',CV4.nato,p,.25,0xff2a1a);
  const u=ease(clamp(t/3.4,0,1));const c=LL(55,lerp(22,30,u));WM.look(V3(c.x,c.y-lerp(48,42,u),lerp(44,38,u)),V3(c.x,c.y+3,0),44);return [[WM.s,WM.cam]];},
 // 3 Irán, en el Golfo Pérsico, junto a Ormuz
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=.15;LO('ir').opacity=.55;WM.pulse(LL(...C4.horm),t,3.4,0xff2a1a);
  const u=ease(clamp(t/3.2,0,1));const c=LL(lerp(30,27,u),lerp(52,55.5,u));WM.look(V3(c.x,c.y-lerp(30,16,u),lerp(26,13,u)),V3(c.x,c.y+1,0),44);return [[WM.s,WM.cam]];},
 // 4 una quinta parte del petróleo del mundo
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=.15;LO('ir').opacity=.45;CV4.tank.forEach((a,i)=>{const ph=((t*.16)+i/12)%1;WM.dot(a.getPoint(ph),1.5,0xffb347);WM.dot(a.getPoint(Math.max(0,ph-.02)),.9,0xff7a2a,.6);});WM.pulse(LL(...C4.horm),t,2.6,0xffb347,.7);
  const u=ease(clamp(t/3.4,0,1));const c=LL(26.3,lerp(55.4,56.6,u));WM.look(V3(c.x+lerp(-3,2,u),c.y-lerp(12,10,u),lerp(9,7.5,u)),V3(c.x,c.y+.5,0),44);return [[WM.s,WM.cam]];},
 // 5 Corea del Norte, frente a Corea del Sur y Japón
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('kp').opacity=.65;LO('west').opacity=eo(clamp((t-.8)/.5,0,1))*.5;WM.pulse(X('pyo'),t,3,0xffd21a);
  const u=ease(clamp(t/3.2,0,1));const c=LL(37,lerp(128,132,u));WM.look(V3(c.x,c.y-lerp(30,40,u),lerp(26,34,u)),V3(c.x,c.y+2,0),44);return [[WM.s,WM.cam]];},
 // 6 más de 70.000 soldados estadounidenses
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('kp').opacity=.4;LO('west').opacity=.35;C4.bases.forEach((p,i)=>{const a=t-.3-i*.15;if(a>0){WM.pulse(LL(...p),a,2.2,0x4da3ff);WM.dot(LL(...p),1.6,0xdfefff);}});
  const u=ease(clamp(t/3.6,0,1));const c=LL(34,lerp(131,133,u));WM.look(V3(c.x+lerp(-6,6,u),c.y-lerp(36,32,u),lerp(30,27,u)),V3(c.x,c.y+2,0),44);return [[WM.s,WM.cam]];},
 // 7 China, frente a Taiwán, a 130 km
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=.1;LO('cn').opacity=.55;LO('west').opacity=.5;const p=eo(clamp((t-.8)/1,0,1));const m=WM.pathC([C4.pt,C4.hs],.5);WM.beam('ms',m,p,.06,0xffd21a);if(t>.8){WM.dot(LL(...C4.pt,.5),1.2,0xffd21a);}if(p>=1)WM.dot(LL(...C4.hs,.5),1.2,0xffd21a);
  const u=ease(clamp(t/3.8,0,1));const c=LL(24.6,lerp(119.6,120.4,u));WM.look(V3(c.x+lerp(-2,2,u),c.y-lerp(13,10,u),lerp(11,8.5,u)),V3(c.x,c.y+.6,0),44);return [[WM.s,WM.cam]];},
 // 8 EE. UU. puede pelear una guerra grande
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('us').opacity=.6;const p=eo(clamp((t-.3)/1.8,0,1));WM.beam('one',CV4.one,p,1.1,0x4da3ff);WM.pulse(X('was'),t,6,0x4da3ff);if(p>.95)hot('ko',t-2.1);wide(t,260,280,2.8);return [[WM.s,WM.cam]];},
 // 9 ¿pero dos? ¿o cuatro?
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('us').opacity=.6;CV4.split.forEach((a,i)=>{const st=i<2?.2:1.5;const p=eo(clamp((t-st-i%2*.15)/1.2,0,1));WM.beam('sp'+i,a,p,.9,0x4da3ff);if(p>.95)hot(['eu','ho','ko','tw'][i],t-st-1.2);});WM.pulse(X('was'),t,6,0x4da3ff);wide(t,270,290,3.2);return [[WM.s,WM.cam]];},
 // 10 el escenario que más se estudia en Washington
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('us').opacity=.55;WM.pulse(X('was'),t,3,0x4da3ff);WM.dot(X('was'),2.4,0xffffff);
  const u=ease(clamp(t/3,0,1));const c=X('was');WM.look(V3(c.x+lerp(4,-2,u),c.y-lerp(26,16,u),lerp(22,12,u)),V3(c.x,c.y+2,0),42);return [[WM.s,WM.cam]];},
 // 11 mientras China se lanza sobre Taiwán
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=.1;LO('cn').opacity=.6;LO('west').opacity=.45;CV4.tw.forEach((a,i)=>{const p=eo(clamp((t-.2-i*.12)/1.2,0,1));WM.beam('tw'+i,a,p,.12,0xff2a1a);});if(t>1.3)WM.pulse(LL(...C4.tpe),t-1.3,2.4,0xff2a1a);
  const u=ease(clamp(t/2.6,0,1));const c=LL(24.6,lerp(119.4,120.2,u));WM.look(V3(c.x,c.y-lerp(16,13,u),lerp(14,11,u)),V3(c.x,c.y+.6,0),44);return [[WM.s,WM.cam]];},
 // 12 Rusia presione en Europa
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.55;LO('west').opacity=.5;WM.O.occ25=.8;WM.beam('na',CV4.nato,1,.22,0xff2a1a);CV4.eu.forEach((a,i)=>{const p=eo(clamp((t-.2-i*.12)/1.1,0,1));WM.beam('eu'+i,a,p,.2,0xff2a1a);});
  const u=ease(clamp(t/2.4,0,1));const c=LL(54,lerp(26,28,u));WM.look(V3(c.x,c.y-lerp(30,26,u),lerp(26,22,u)),V3(c.x,c.y+2,0),44);return [[WM.s,WM.cam]];},
 // 13 Irán cierre Ormuz
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=.15;LO('ir').opacity=.55;CV4.tank.forEach((a,i)=>{const ph=Math.min(.36,((t*.16)+i/12)%1);WM.dot(a.getPoint(ph),1.5,0xffb347);});const g=WM.pathC([[27.15,56.1],[26.05,56.6]],.4);WM.beam('cl',g,eo(clamp((t-.5)/.5,0,1)),.5,0xff2a1a);WM.pulse(LL(...C4.horm),t,3,0xff2a1a);
  const u=ease(clamp(t/2.4,0,1));const c=LL(26.4,56.1);WM.look(V3(c.x+lerp(-2,1,u),c.y-lerp(12,9.5,u),lerp(9.5,7.5,u)),V3(c.x,c.y+.5,0),44);return [[WM.s,WM.cam]];},
 // 14 y Corea del Norte amenace a Seúl → los cuatro frentes encendidos
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('kp').opacity=.65;LO('west').opacity=.45;CV4.ko.forEach((a,i)=>{const p=eo(clamp((t-.2-i*.15)/.9,0,1));WM.beam('ko'+i,a,p,.15,0xff2a1a);});if(t>1)WM.pulse(LL(...C4.seo),t-1,2.2,0xff2a1a);
  const v=ease(clamp((t-1.5)/1.7,0,1));if(v>0){CAPS.forEach(([k])=>LO(k).opacity=Math.max(LO(k).opacity,.55*v));['eu','ho','tw'].forEach(k=>hot(k,t,v));hot('ko',t,v);}
  const c0=LL(38,126.8),c1=LL(40,95);const c=c0.clone().lerp(c1,v);const d=lerp(16,190,v);WM.look(V3(c.x,c.y-d,d*.95),V3(c.x,c.y+lerp(1.5,18,v),0),44);return [[WM.s,WM.cam]];},
];
function labels(i,lt){let o='';
 if(i==0){o+=topL('LO QUE LE QUITA EL SUEÑO','AL PENTÁGONO',lt-.4);o+=tag(X('was'),'WASHINGTON',lt-.2,40,'#fff',-40);}
 if(i==1){o+=topL('CUATRO FRENTES','A LA VEZ',lt-.3);[['EUROPA','eu'],['ORMUZ','ho'],['COREA','ko'],['TAIWÁN','tw']].forEach(([n,k],j)=>o+=tag(LL(...C4.fr[k]),n,lt-.5-j*.35,34,'#ff8a7a',-34));o+=tag(LL(42,-100),'EE. UU.',lt-.2,40);}
 if(i==2){o+=topL('RUSIA','FRENTE A LA OTAN',lt-.3);o+=flagC('ru',250,150,48,lt-.2);o+=tag(LL(57,38),'RUSIA',lt-.2,56);o+=tag(LL(52.5,19),'OTAN',lt-.8,56,'#9fc8ff');o+=tag(LL(50,31),'UCRANIA',lt-.4,32);}
 if(i==3){o+=topL('IRÁN','JUNTO AL ESTRECHO DE ORMUZ',lt-.3);o+=flagC('ir',250,150,48,lt-.2);o+=tag(LL(27.6,50.6),'GOLFO PÉRSICO',lt-.6,30,'#9fe8ff');o+=tag(LL(26.56,56.3),'ORMUZ',lt-1.2,36,'#ff8a7a',-30);}
 if(i==4){o+=topL('1/5','DEL PETRÓLEO DEL MUNDO PASA POR AQUÍ',lt-.3);o+=tag(LL(27.3,56.5),'IRÁN',lt-.2,40);o+=tag(LL(25.3,55.6),'EMIRATOS',lt-.3,30);o+=tag(LL(26.2,57.2),'OMÁN',lt-.3,28);}
 if(i==5){o+=topL('COREA DEL NORTE','FRENTE A COREA DEL SUR Y JAPÓN',lt-.3);o+=flagC('kp',250,150,48,lt-.2);o+=tag(LL(40.3,127),'COREA DEL NORTE',lt-.2,34);o+=tag(LL(36.2,128),'COREA DEL SUR',lt-.9,32,'#9fc8ff');o+=tag(LL(36.5,138.5),'JAPÓN',lt-1.1,44,'#9fc8ff');}
 if(i==6){o+=topL('+'+counter(70000,lt-.3,1.6),'SOLDADOS DE EE. UU. EN COREA DEL SUR Y JAPÓN',lt-.3);o+=flagC('us',250,150,48,lt-.2);o+=tag(LL(36.2,128),'COREA DEL SUR',lt-.3,30);o+=tag(LL(37,139),'JAPÓN',lt-.3,42);o+=tag(LL(26.35,127.77),'OKINAWA',lt-1.4,28,'#9fc8ff',40);}
 if(i==7){o+=topL('130 KM','DE CHINA A TAIWÁN',lt-1.6);o+=flagC('cn',250,150,48,lt-.2);o+=tag(LL(25.6,117.6),'CHINA',lt-.2,52);o+=tag(LL(23.6,121.1),'TAIWÁN',lt-.4,48);const [x,y,ok]=proj(LL(25.17,120.36,.5),WM.cam);if(ok&&lt>1.8)o+=`<text x="${x}" y="${y-30}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#ffd21a" opacity="${clamp((lt-1.8)/.3,0,1)}" filter="url(#sh)">130 KM</text>`;}
 if(i==8){o+=topL('UNA GUERRA GRANDE','EE. UU. PUEDE PELEARLA',lt-.3);o+=flagC('us',250,150,48,lt-.2);}
 if(i==9){o+=topL(lt<1.4?'¿DOS?':'¿CUATRO?','AL MISMO TIEMPO',lt<1.4?lt-.2:lt-1.5);}
 if(i==10){o+=topL('EL ESCENARIO','QUE MÁS SE ESTUDIA EN WASHINGTON',lt-.3);o+=tag(X('was'),'WASHINGTON',lt-.2,44,'#fff',-40);}
 if(i==11){o+=topL('CHINA','SE LANZA SOBRE TAIWÁN',lt-.2);o+=flagC('cn',250,150,48,lt-.2);o+=tag(LL(23.6,121.1),'TAIWÁN',lt-.3,48);}
 if(i==12){o+=topL('RUSIA','PRESIONA EN EUROPA',lt-.2);o+=flagC('ru',250,150,48,lt-.2);o+=tag(LL(55.5,34),'RUSIA',lt-.2,48);o+=tag(LL(52.5,21),'OTAN',lt-.3,48,'#9fc8ff');}
 if(i==13){o+=topL('IRÁN','CIERRA ORMUZ',lt-.2);o+=flagC('ir',250,150,48,lt-.2);o+=stamp('CERRADO',1460,760,lt-1,'#ff3a2a',-8,64);}
 if(i==14){if(lt<1.7){o+=topL('COREA DEL NORTE','AMENAZA A SEÚL',lt-.2);o+=flagC('kp',250,150,48,lt-.2);o+=tag(LL(37.57,126.98),'SEÚL',lt-.6,40,'#fff',40);}else{o+=topL('CUATRO GUERRAS','AL MISMO TIEMPO',lt-2);[['EUROPA','eu'],['ORMUZ','ho'],['COREA','ko'],['TAIWÁN','tw']].forEach(([n,k],j)=>o+=tag(LL(...C4.fr[k]),n,lt-2.1-j*.15,34,'#ff8a7a',-34));}}
 return o;}
