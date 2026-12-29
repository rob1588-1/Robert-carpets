// PARTE 2: nace el Atlántico, la cremallera, el rompecabezas, la India y el Himalaya (≈23,5 s)
const CUTS=[0,4.6,9.6,14.4,19.0,23.6];
const fl=x=>.85+.15*Math.sin(x*9);
// pares de puntos que estaban juntos (Sudamérica / África), de sur a norte
const ZIP=[[[-57,-38.5,201],[19,-34.5,701]],[[-48,-26,201],[13,-13,701]],[[-39,-14,201],[9.5,-1,701]],[[-35,-6,201],[8,4.5,701]]];
function zipPts(){return ZIP.map(([a,b])=>{const p=PT(...a),q=PT(...b);return [(p[0]+q[0])/2,(p[1]+q[1])/2];});}
function along(pts,u){const n=pts.length-1,f=clamp(u,0,1)*n,i=Math.min(n-1,Math.floor(f)),r=f-i;return [lr(pts[i][0],pts[i+1][0],r),lr(pts[i][1],pts[i+1][1],r)];}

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
 lt=>{const tt=lr(100,50,ease(E(lt,.3,3.9)));return {t:tt,cam:[78,lr(-5,12,ease(lt/4.6)),lr(115,100,ease(lt/4.6))],flags:[['in','in',.5]],neon:[['IN'],.9],borders:.3}},
 // 4: el Himalaya
 lt=>({t:lr(4,0,E(lt,0,1.5)),cam:camL([82,22,100],[86,28,46],ease(lt/3.2)),flags:[['in','in',lr(.5,.25,E(lt,0,2))],['cn','cn',.3*E(lt,.8,.8)]],neon:[['IN'],lr(.9,.3,E(lt,0,2))],borders:.45})];
function labels(i,lt,o){let s='';const L=(n,e,sz,col,dx,dy)=>{const p=LL(n);s+=lab(p[0]+(dx||0),p[1]+(dy||0),n,e,sz,col);};
 if(i==0){s+=topL('NACE EL ATLÁNTICO','',lt-.2,'#7fd0ff');s+=maChip(o.t,1);L('NORTEAMÉRICA',lt-.4,54,'#fff',-40,-40);L('ÁFRICA',lt-.4,60,'#fff',60,40);
  const a=PT(-65,32,101),b=PT(-11,29,714);const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(lt>2.2){s+=lab(m[0],m[1]+20,'OCÉANO',lt-2.2,40,'#bfe9ff')+lab(m[0],m[1]+66,'ATLÁNTICO',lt-2.3,46,'#bfe9ff');s+=arrow([m[0]-70,m[1]+120],[m[0]-230,m[1]+120],E(lt,2.6,.8),'#fff',8)+arrow([m[0]+70,m[1]+120],[m[0]+230,m[1]+120],E(lt,2.6,.8),'#fff',8);}}
 if(i==1){s+=topL('COMO UNA CREMALLERA','DE SUR A NORTE',lt-.1,'#ffd21a');s+=maChip(o.t,1);
  const zp=zipPts(),u=E(lt,.5,3.8),z=along(zp,u);let d='';for(let k=0;k<=40;k++){const q=along(zp,k/40);if(k/40>u)break;d+=(d?'L':'M')+q[0].toFixed(1)+','+q[1].toFixed(1);}
  s+=`<path d="${d}" stroke="#7fd0ff" stroke-width="5" stroke-dasharray="2 10" fill="none" opacity=".8"/>`;
  // dientes de la cremallera por cerrar
  for(let k=0;k<=24;k++){const v=k/24;if(v<u)continue;const q=along(zp,v),q2=along(zp,Math.min(1,v+.01));const g=Math.atan2(q2[1]-q[1],q2[0]-q[0]);s+=`<rect x="-12" y="-4" width="24" height="8" rx="2" fill="#ffd21a" opacity=".9" transform="translate(${q[0]},${q[1]}) rotate(${g*180/Math.PI+90})"/>`;}
  s+=`<g transform="translate(${z[0]},${z[1]})"><rect x="-20" y="-28" width="40" height="44" rx="8" fill="#ffd21a" stroke="#000" stroke-width="3"/><rect x="-9" y="10" width="18" height="34" rx="6" fill="#ffd21a" stroke="#000" stroke-width="3"/></g>`;
  s+=arrow([980,1480],[980,1180],E(lt,.8,.8),'#ffd21a',10);L('SUDAMÉRICA',lt-.3,54,'#fff',-30,0);L('ÁFRICA',lt-.3,60,'#fff',30,-60);}
 if(i==2){s+=topL('ENCAJAN','COMO UN ROMPECABEZAS',lt-.1,'#7dff8f');s+=maChip(130*ease(E(lt,1,2.4)),1);if(lt>3.6)s+=chip(1520,'LAS COSTAS CASI PERFECTAS',lt-3.6,'#7dff8f');
  L('ÁFRICA',lt-.2,60,'#fff',40,-40);L('SUDAMÉRICA',lt-.2,54,'#fff',-20,0);
  // pieza de rompecabezas
  if(lt>3.4){const z=LL('ANGOLA');const k=eo(E(lt,3.4,.4));s+=`<g transform="translate(${z[0]-150},${z[1]+60}) scale(${1.6*k})" opacity="${k}"><path d="M-20,-20 h12 a8,8 0 1 1 16,0 h12 v12 a8,8 0 1 0 0,16 v12 h-40z" fill="#7dff8f" stroke="#fff" stroke-width="2.5"/></g>`;}}
 if(i==3){s+=topL('LA INDIA','SALIÓ DISPARADA AL NORTE',lt-.1,'#ff9933');s+=maChip(o.t,1);
  let d='';for(let m=100;m>=o.t;m-=3){const g=GP(78,21,501,m);const q=toS(g[0],g[1]);d+=(d?'L':'M')+q[0].toFixed(1)+','+q[1].toFixed(1);}const h=LL('INDIA');d+='L'+h[0]+','+h[1];
  s+=`<path d="${d}" stroke="#fff" stroke-width="7" stroke-dasharray="3 16" stroke-linecap="round" fill="none" opacity=".85"/>`;s+=flagC(h[0]+150,h[1],46,'in',lt-.3);
  L('ASIA',lt-.4,60,'#fff',0,190);L('ÁFRICA',lt-.4,52);L('AUSTRALIA',lt-.4,46);L('INDIA',lt-.2,62,'#ff9933',0,80);
  if(lt>3.4){const c=PT(80,32,501);s+=pulse(c[0],c[1],lt,'#ff5a1a',240)+chip(1500,'¡CHOQUE CON ASIA!',lt-3.4,'#ff5a1a');}}
 return s;}
// toma del Himalaya en 3D: el mapa plano se convierte en relieve real y las montañas se levantan
function himCam(lt){const u=ease(E(lt,.6,2.4));const v=ease(E(lt,2.2,2.4));return [lr(lr(85,86.4,u),86.9,v),lr(lr(28.5,29.4,u),28.9,v),lr(15,9,u)-2.2*v,lr(89.9,24,u)-8*v,lr(0,-12,ease(E(lt,1,3.6)))];}
function himSvg(lt){let s='';const pr=HIM.pr,ok=p=>p[2]<1&&p[0]>-50&&p[0]<W+50&&p[1]>250&&p[1]<1780;
 s+=topL('EL HIMALAYA',lt<2.4?'NACIÓ DEL CHOQUE':'SIGUE CRECIENDO',lt-.2,'#fff');
 // la India empuja hacia el norte
 if(lt>1.0)[[76,21,77.5,26],[81,20.5,82,25.4],[86,21,86.6,25.4]].forEach(([a,b,c,d],k)=>{const p=pr(a,b),q=pr(c,d);if(ok(p)&&ok(q)){const f=(lt*.7+k*.25)%1;const pp=[lr(p[0],q[0],f*.5),lr(p[1],q[1],f*.5)],qq=[lr(p[0],q[0],.5+f*.5),lr(p[1],q[1],.5+f*.5)];s+=arrow(pp,qq,1,'rgba(255,153,51,.95)',12);}});
 const lb=(lon,lat,t,e,sz,col,dy)=>{const p=pr(lon,lat);if(ok(p))s+=lab(p[0],p[1]+(dy||0),t,e,sz,col);};
 lb(79,23.5,'INDIA',lt-.8,56,'#fff');lb(94,31.5,'CHINA',lt-1.2,50,'#fff');lb(83,32.6,'MESETA DEL TÍBET',lt-2.0,32,'#fff');lb(84.1,28.2,'NEPAL',lt-1.8,32,'#fff',30);
 const ev=pr(86.925,27.988);if(ok(ev)&&lt>2.0){const e=E(lt,2.0,.4),top=ev[1]-150;s+=`<g opacity="${e}"><line x1="${ev[0]}" y1="${ev[1]}" x2="${ev[0]}" y2="${top+30}" stroke="#fff" stroke-width="4"/><circle cx="${ev[0]}" cy="${ev[1]}" r="9" fill="#ffd21a" stroke="#000" stroke-width="3"/></g>`+pulse(ev[0],ev[1],lt,'#fff',70)+lab(ev[0],top-20,'EVEREST',lt-2.0,46,'#ffd21a')+lab(ev[0],top+24,'8.849 M',lt-2.2,36,'#fff');}
 if(lt>2.7)s+=chip(1520,'≈1 CM CADA AÑO',lt-2.7,'#ffd21a');s+=maChip(0,1);return s;}
function render(t){const [i,lt]=shotAt(t);const o=SH[i](lt);prep(o);
 if(i==4){const a=E(lt,.45,.5);if(a<1){o.svg='';draw(o);}else{CAMS=o.cam.slice();}HIM.draw(himCam(lt),lr(.04,1,ease(E(lt,.9,1.6))),a);document.getElementById('ov').innerHTML=himSvg(lt);return;}
 o.svg=labels(i,lt,o);draw(o);}
