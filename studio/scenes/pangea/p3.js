// PARTE 3: Australia se suelta, la Antártida se congela, el Atlántico sigue abriéndose y el futuro supercontinente (≈23,5 s)
const CUTS=[0,5.4,8.0,13.0,17.6,23.6];
const AMER=['NA','SA','GL'];
// futuro (modelo "Amasia", solo ilustrativo): América gira cerrando el Pacífico hacia Asia
const QF=qmul(qaxis(0,-100,20),qaxis(90,0,-80));
function fut(u){const q=slerp([1,0,0,0],QF,u);return (pid,g)=>AMER.includes(g)?q:null;}
const RIDGE=[[-18,66],[-29,57],[-31,49],[-29,43],[-37,36],[-43,30],[-45,22],[-46,15],[-42,10],[-33,6],[-25,1],[-17,-4],[-13,-12],[-14,-22],[-13,-32],[-16,-42],[-12,-52]];
const SH=[
 // 0: Australia se suelta y la Antártida se congela (55 → 0 Ma)
 lt=>{const tt=lr(55,26,ease(E(lt,.2,4.6)));return {t:tt,cam:camL([120,-48,130],[100,-52,150],ease(lt/5.4)),neon:[['AU'],.85],flags:[['au','au',.45]],ice:(g)=>g=='AQ'?E(lt,2.6,2.2):(g=='GL'?0:0),borders:.25}},
 // 1: esto no ha terminado (hoy, el mundo entero)
 lt=>({t:0,cam:camL([-20,15,170],[-30,15,150],ease(lt/2.6)),borders:.3}),
 // 2: el Atlántico se sigue abriendo
 lt=>({t:0,cam:camL([-30,15,150],[-32,18,92],ease(lt/2)),neon:[['NA','SA','AF','EA'],.55],borders:.3}),
 // 3: dentro de 250 millones de años: los continentes se juntan
 lt=>{const u=ease(E(lt,.4,4));return {t:0,ov:fut(u),cam:camL([-150,20,190],[160,26,165],ease(lt/4.6)),neon:[AMER.concat(['EA']),.7],borders:.25}},
 // 4: EE. UU. y China en el mismo continente
 lt=>({t:0,ov:fut(1),cam:camL([160,26,165],[150,30,120],ease(lt/3)),flags:[['us','us',.55*E(lt,.3,.5)],['cn','cn',.55*E(lt,.6,.5)]],neon:[['NA','EA'],.8],borders:.3})];
function labels(i,lt,o){let s='';const L=(n,e,sz,col,dx,dy)=>{const p=LL(n);s+=lab(p[0]+(dx||0),p[1]+(dy||0),n,e,sz,col);};
 if(i==0){s+=topL(lt<2.6?'AUSTRALIA SE SUELTA':'EL POLO SUR SE CONGELA','',lt<2.6?lt-.1:lt-2.6,lt<2.6?'#ffb03a':'#e8f6ff');s+=maChip(o.t,1);
  const a=LL('AUSTRALIA');s+=flagC(a[0]+190,a[1]-50,46,'au',lt-.3)+lab(a[0],a[1]+14,'AUSTRALIA',lt-.3,60);s+=arrow([a[0],a[1]+70],[a[0],a[1]-60],E(lt,.6,.8),'#ffb03a',9);
  const q=LL('ANTÁRTIDA');s+=lab(540,Math.min(1445,toS(0,-74)[1]),'ANTÁRTIDA',lt-.4,62,'#fff');
  if(lt>2.8){const y=toS(0,-60)[1];const sh=(lt*120)%160;let d='';for(let x=-160+sh;x<W+160;x+=160)d+=`<path d="M${x},${y} l90,0 m0,0 l-22,-14 m22,14 l-22,14" stroke="#bfe9ff" stroke-width="6" fill="none" stroke-linecap="round" opacity="${clamp((lt-2.8)/.4,0,1)*.9}"/>`;s+=d+lab(540,y-30,'CORRIENTE HELADA ALREDEDOR DEL POLO',lt-3,30,'#bfe9ff');}
  if(lt>3.4)s+=chip(1535,'SE CUBRIÓ DE HIELO',lt-3.4,'#e8f6ff');}
 if(i==1){s+=topL('PERO ESTO','NO HA TERMINADO',lt-.1,'#fff');const r=toS(-30,30);s+=pulse(r[0],r[1],lt,'#ff5a1a',200);s+=maChip(0,1);}
 if(i==2){s+=topL('2 A 3 CM','CADA AÑO',lt-.2,'#ffd21a');let d='';const e=E(lt,.3,1.4);RIDGE.forEach(([lo,la],k)=>{if(k/(RIDGE.length-1)>e)return;const q=toS(lo,la);d+=(d?'L':'M')+q[0].toFixed(1)+','+q[1].toFixed(1);});
  s+=`<path d="${d}" stroke="#ff5a1a" stroke-width="16" stroke-linejoin="round" fill="none" opacity=".35"/><path d="${d}" stroke="#ffb03a" stroke-width="5" stroke-linejoin="round" fill="none"/>`;
  if(lt>1.4)[[-43,30],[-38,8],[-14,-25]].forEach(([lo,la])=>{const q=toS(lo,la);const b=(lt*.8)%1;s+=arrow([q[0]-30,q[1]],[q[0]-120-40*b,q[1]],1,`rgba(255,255,255,${1-b*.6})`,7)+arrow([q[0]+30,q[1]],[q[0]+120+40*b,q[1]],1,`rgba(255,255,255,${1-b*.6})`,7);});
  if(lt>1.8)s+=chip(1500,'EL ATLÁNTICO SE SIGUE ABRIENDO',lt-1.8,'#ffb03a');if(lt>2.6)s+=nail(560,1090,lt-2.6);L('NORTEAMÉRICA',lt-.3,40);L('ÁFRICA',lt-.3,44);L('EUROPA',lt-.3,38);L('SUDAMÉRICA',lt-.3,38);}
 if(i==3){const u=ease(E(lt,.4,4));s+=maChip(250*u,1,true);s+=topL('VOLVERÁN','A JUNTARSE',lt-.2,'#ffd21a');L('NORTEAMÉRICA',lt-.3,42);L('SUDAMÉRICA',lt-.3,38);L('ASIA',lt-.3,48);L('AUSTRALIA',lt-.3,34);
  if(lt>.6){const a=LL('EE. UU.'),b=LL('CHINA');s+=arrow([a[0]-40,a[1]+60],[a[0]-190,a[1]+60],E(lt,.6,.8),'#fff',9);}}
 if(i==4){s+=topL('UN NUEVO PANGEA','SEGÚN UNO DE LOS MODELOS',lt-.1,'#ffd21a');s+=maChip(250,1,true);const a=LL('EE. UU.'),b=LL('CHINA');
  s+=flagC(a[0],a[1]-20,52,'us',lt-.3)+flagC(b[0],b[1]-20,52,'cn',lt-.6);const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(lt>1)s+=pulse(m[0],m[1],lt,'#ffd21a',200);
  if(lt>2.6){s+=`<g opacity="${clamp((lt-2.6)/.3,0,1)}"><rect x="90" y="1360" width="900" height="210" rx="18" fill="rgba(6,16,32,.85)" stroke="#ffd21a" stroke-width="4"/><text x="540" y="1440" text-anchor="middle" ${OSW} font-size="58" fill="#fff">¿EE. UU. Y CHINA</text><text x="540" y="1520" text-anchor="middle" ${OSW} font-size="58" fill="#ffd21a">EN EL MISMO CONTINENTE?</text></g>`;}}
 return s;}
function render(t){const [i,lt]=shotAt(t);const o=SH[i](lt);prep(o);o.svg=labels(i,lt,o);draw(o);}

// comparación: tan rápido como crecen tus uñas (dedo con uña que crece)
function nail(x,y,e){if(e<=0)return '';const a=clamp(e/.3,0,1),g=E(e,.2,1.6);return `<g opacity="${a}"><rect x="${x-330}" y="${y-110}" width="660" height="150" rx="20" fill="rgba(6,16,32,.85)" stroke="#ffd21a" stroke-width="4"/>
 <g transform="translate(${x-250},${y-35})"><rect x="-40" y="-26" width="120" height="58" rx="28" fill="#e8b48f" stroke="#8a5a3c" stroke-width="3"/><rect x="${44-14*g}" y="-20" width="${34+14*g}" height="46" rx="16" fill="#fbe9e7" stroke="#c9a49a" stroke-width="3"/></g>
 <text x="${x+60}" y="${y-48}" text-anchor="middle" ${OSW} font-size="44" fill="#fff">TAN RÁPIDO COMO</text><text x="${x+60}" y="${y+10}" text-anchor="middle" ${OSW} font-size="52" fill="#ffd21a">CRECEN TUS UÑAS</text></g>`;}
