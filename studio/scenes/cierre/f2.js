// CIERRE f2: el mundo con todos los arcos cruzados: nadie se atreve a disparar primero (10 s)
const D=10;
const K=[[0,80,40,.102],[10,82,40,.098]];
const AR=[[[40.6,62.9],[-77,38.9],'#ff4d4d'],[[38,56],[-74,40.7],'#ff4d4d'],[[-111,47.5],[37.6,55.7],'#3de0ff'],[[-104+360,41],[116.4,39.9],'#3de0ff'],
 [[97,40.3],[-118.2+360,34],'#ffd60a'],[[125.7,39],[-122.3+360,47.6],'#ffd60a'],[[110,40],[-95.4+360,29.8],'#ffd60a'],[[-100,45],[30.5,50.4],'#3de0ff']];
const ARC=AR.map(([a,b])=>arcX(a,b));
setScene(t=>{const c=camX(K,t);const z=c.z;const S=ll=>scrX(c,ll);
 let g=`<rect width="1920" height="1080" fill="#02060d"/><g transform="${camTX(c)}">${worldX(z,[-1,0,1])}${traceS(RUS,'#ff4d4d',1,1,.22)}${usHL(1,1,.18)}<g transform="translate(${TWW},0)">${usHL(1,1,.18)}</g><g transform="translate(${-TWW},0)">${traceS(RUS,'#ff4d4d',1,1,.22)}</g>${traceS(CNS,'#ffd60a',1,1,.22)}${traceS(KPS,'#ffd60a',1,1,.3)}</g>`;
 g+=countryNames(S,[['RUSIA',[95,62],34],['CHINA',[103,33],28],['ESTADOS UNIDOS',[-98,40],22],['ESTADOS UNIDOS',[-98+360,40],22]],clamp(t/.6,0,1));
 ARC.forEach((a,i)=>{const pts=a.map(S);const t0=.6+i*.45;const u=ease(clamp((t-t0)/2.0,0,1));if(u<=0)return;
  g+=trailV(pts,u,AR[i][2],4,'',1);if(u<1)g+=headDot(headOf(pts,u)[0]);else{const q=pts[pts.length-1];g+=burstV(q[0],q[1],clamp((t-t0-2)/.8,0,1),'#fff',46)+`<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#fff"/>`;}});
 const eo=t-5.2;
 if(eo>0){const a=clamp(eo/.5,0,1);const k=back(clamp(eo/.45,0,1));g+=`<g opacity="${a}" transform="translate(960,935) scale(${k})"><text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="64" fill="#fff" stroke="#000" stroke-width="12" paint-order="stroke">NADIE SE ATREVE</text><text y="78" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="64" fill="#ffd60a" stroke="#000" stroke-width="12" paint-order="stroke">A DISPARAR PRIMERO</text></g>`;}
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
