// PARTE 2: nace el Atlántico, la cremallera, el rompecabezas, la India y el Himalaya (≈23,5 s)
const CUTS=[0,4.6,9.6,14.4,19.0,23.6];
const fl=x=>.85+.15*Math.sin(x*9);
// pares de puntos que estaban juntos (Sudamérica / África), de sur a norte
const ZIP=[[[-57,-38.5,201],[19,-34.5,701]],[[-48,-26,201],[13,-13,701]],[[-39,-14,201],[9.5,-1,701]],[[-35,-6,201],[8,4.5,701]]];
function zipPts(){return ZIP.map(([a,b])=>{const p=PT(...a),q=PT(...b);return [(p[0]+q[0])/2,(p[1]+q[1])/2];});}
function along(pts,u){const n=pts.length-1,f=clamp(u,0,1)*n,i=Math.min(n-1,Math.floor(f)),r=f-i;return [lr(pts[i][0],pts[i+1][0],r),lr(pts[i][1],pts[i+1][1],r)];}
const HIM=[[71,36],[74,35],[77,33],[80,30.5],[83,29],[86,28],[89,27.8],[92,27.8],[95,28.6]];
const SH=[
 // 0: la primera grieta: nace el Atlántico (195 → 150 Ma)
 lt=>{const tt=lr(195,150,ease(E(lt,.2,4.2)));const r=GP(-60,30,101,tt),q=GP(-9,30,714,tt);return {t:tt,cam:[(r[0]+q[0])/2,(r[1]+q[1])/2-6,lr(80,96,ease(lt/4.6))],
   cracks:[[['NA'],[-82,-52,24,50],(1-E(lt,2.6,1.5))*fl(lt),5],[['AF'],[-18,-4,8,37],(1-E(lt,2.6,1.5))*fl(lt),5]],neon:[['NA','AF'],E(lt,.4,.6)*.8],borders:.25}},
 // 1: Sudamérica se despega como una cremallera (140 → 100 Ma)
 lt=>{const tt=lr(140,100,ease(E(lt,.4,4.2)));const a=GP(-40,-15,201,tt),b=GP(12,-15,701,tt);return {t:tt,cam:[(a[0]+b[0])/2,(a[1]+b[1])/2,lr(92,84,ease(lt/5))],
   cracks:[[['SA'],[-52,-33,-35,0],fl(lt)*(1-E(lt,4.2,.6)),4.5],[['AF'],[5,20,-35,5],fl(lt)*(1-E(lt,4.2,.6)),4.5]],neon:[['SA','AF'],.75],borders:.25}},
 // 2: el rompecabezas: hoy, y Sudamérica vuelve a encajar con África
 lt=>{const u=ease(E(lt,1.0,2.4));return {t:0,frame:'af',tg:(g)=>g=='SA'?130*u:0,cam:[-18,-12,lr(105,92,ease(lt/4.8))],neon:[['SA','AF'],.9],borders:.25}},
 // 3: la India sale disparada hacia el norte (100 → 45 Ma)
 lt=>{const tt=lr(100,38,ease(E(lt,.3,3.9)));return {t:tt,cam:[78,lr(-5,12,ease(lt/4.6)),lr(115,100,ease(lt/4.6))],flags:[['in','in',.5]],neon:[['IN'],.9],borders:.3}},
 // 4: el Himalaya
 lt=>({t:lr(4,0,E(lt,0,1.5)),cam:camL([82,22,100],[86,28,46],ease(lt/3.2)),flags:[['in','in',lr(.5,.25,E(lt,0,2))],['cn','cn',.3*E(lt,.8,.8)]],neon:[['IN'],lr(.9,.3,E(lt,0,2))],borders:.45})];
function labels(i,lt,o){let s='';const L=(n,e,sz,col,dx,dy)=>{const p=LL(n);s+=lab(p[0]+(dx||0),p[1]+(dy||0),n,e,sz,col);};
 if(i==0){s+=topL('NACE EL ATLÁNTICO','',lt-.2,'#7fd0ff');s+=maChip(o.t,1);L('NORTEAMÉRICA',lt-.4,42,'#fff',-40,-40);L('ÁFRICA',lt-.4,46,'#fff',60,40);
  const a=PT(-65,32,101),b=PT(-11,29,714);const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(lt>2.2){s+=lab(m[0],m[1]+20,'OCÉANO',lt-2.2,40,'#bfe9ff')+lab(m[0],m[1]+66,'ATLÁNTICO',lt-2.3,46,'#bfe9ff');s+=arrow([m[0]-70,m[1]+120],[m[0]-230,m[1]+120],E(lt,2.6,.8),'#fff',8)+arrow([m[0]+70,m[1]+120],[m[0]+230,m[1]+120],E(lt,2.6,.8),'#fff',8);}}
 if(i==1){s+=topL('COMO UNA CREMALLERA','DE SUR A NORTE',lt-.1,'#ffd21a');s+=maChip(o.t,1);
  const zp=zipPts(),u=E(lt,.5,3.8),z=along(zp,u);let d='';for(let k=0;k<=40;k++){const q=along(zp,k/40);if(k/40>u)break;d+=(d?'L':'M')+q[0].toFixed(1)+','+q[1].toFixed(1);}
  s+=`<path d="${d}" stroke="#7fd0ff" stroke-width="5" stroke-dasharray="2 10" fill="none" opacity=".8"/>`;
  // dientes de la cremallera por cerrar
  for(let k=0;k<=24;k++){const v=k/24;if(v<u)continue;const q=along(zp,v),q2=along(zp,Math.min(1,v+.01));const g=Math.atan2(q2[1]-q[1],q2[0]-q[0]);s+=`<rect x="-12" y="-4" width="24" height="8" rx="2" fill="#ffd21a" opacity=".9" transform="translate(${q[0]},${q[1]}) rotate(${g*180/Math.PI+90})"/>`;}
  s+=`<g transform="translate(${z[0]},${z[1]})"><rect x="-20" y="-28" width="40" height="44" rx="8" fill="#ffd21a" stroke="#000" stroke-width="3"/><rect x="-9" y="10" width="18" height="34" rx="6" fill="#ffd21a" stroke="#000" stroke-width="3"/></g>`;
  s+=arrow([980,1480],[980,1180],E(lt,.8,.8),'#ffd21a',10);L('SUDAMÉRICA',lt-.3,42,'#fff',-30,0);L('ÁFRICA',lt-.3,46,'#fff',30,-60);}
 if(i==2){s+=topL('ENCAJAN','COMO UN ROMPECABEZAS',lt-.1,'#7dff8f');s+=maChip(130*ease(E(lt,1,2.4)),1);if(lt>3.6)s+=chip(1520,'LAS COSTAS CASI PERFECTAS',lt-3.6,'#7dff8f');
  L('ÁFRICA',lt-.2,48,'#fff',40,-40);L('SUDAMÉRICA',lt-.2,42,'#fff',-20,0);
  // pieza de rompecabezas
  if(lt>3.4){const z=LL('ANGOLA');const k=eo(E(lt,3.4,.4));s+=`<g transform="translate(${z[0]-150},${z[1]+60}) scale(${1.6*k})" opacity="${k}"><path d="M-20,-20 h12 a8,8 0 1 1 16,0 h12 v12 a8,8 0 1 0 0,16 v12 h-40z" fill="#7dff8f" stroke="#fff" stroke-width="2.5"/></g>`;}}
 if(i==3){s+=topL('LA INDIA','SALIÓ DISPARADA AL NORTE',lt-.1,'#ff9933');s+=maChip(o.t,1);
  let d='';for(let m=100;m>=o.t;m-=3){const g=GP(78,21,501,m);const q=toS(g[0],g[1]);d+=(d?'L':'M')+q[0].toFixed(1)+','+q[1].toFixed(1);}const h=LL('INDIA');d+='L'+h[0]+','+h[1];
  s+=`<path d="${d}" stroke="#fff" stroke-width="7" stroke-dasharray="3 16" stroke-linecap="round" fill="none" opacity=".85"/>`;s+=flagC(h[0]+150,h[1],46,'in',lt-.3);
  L('ASIA',lt-.4,52,'#fff',0,-80);L('ÁFRICA',lt-.4,44);L('AUSTRALIA',lt-.4,36);
  if(lt>3.4){const c=PT(80,32,501);s+=pulse(c[0],c[1],lt,'#ff5a1a',240)+chip(1500,'¡CHOQUE CON ASIA!',lt-3.4,'#ff5a1a');}}
 if(i==4){s+=topL('EL HIMALAYA','SIGUE CRECIENDO',lt-.1,'#fff');
  let d='';const e=E(lt,1.2,1.2);HIM.forEach(([lo,la],k)=>{if(k/(HIM.length-1)>e)return;const q=PT(lo,la,501);d+=(d?'L':'M')+q[0].toFixed(1)+','+q[1].toFixed(1);});
  s+=`<path d="${d}" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".35"/><path d="${d}" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  if(lt>2.0)HIM.forEach(([lo,la],k)=>{if(k%2)return;const q=PT(lo,la,501);const b=((lt*1.2+k*.17)%1);s+=arrow([q[0],q[1]-20-b*30],[q[0],q[1]-90-b*30],1,`rgba(255,210,26,${1-b})`,7);});
  const ev=PT(86.9,27.99,501);if(lt>1.6)s+=pulse(ev[0],ev[1],lt,'#fff',90)+lab(ev[0],ev[1]+80,'EVEREST',lt-1.6,40);
  if(lt>2.4)s+=chip(1500,'+1 CM CADA AÑO',lt-2.4,'#ffd21a');L('INDIA',lt-.2,46,'#fff',0,40);L('CHINA',lt-.8,46,'#fff',0,-60);s+=maChip(0,1);}
 return s;}
function render(t){const [i,lt]=shotAt(t);const o=SH[i](lt);prep(o);o.svg=labels(i,lt,o);draw(o);}
