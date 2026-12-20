// RUSIA m4: divisiones de Yars moviles (8 s)
const D=8;
const DIV=[['TEYKOVO',[40.55,56.85]],['YOSHKAR-OLA',[47.9,56.63]],['NIZHNI TAGIL',[60.0,57.9]],['NOVOSIBIRSK',[82.9,55.0]],['IRKUTSK',[104.3,52.3]]];
const SHOW=['TEYKOVO','NOVOSIBIRSK','IRKUTSK'];
const K=[[0,74,58,.30],[8,76,57.5,.33]];
// rutas de patrulla (bucles irregulares alrededor de cada base)
const ROUTES=DIV.map(([n,b],i)=>{const r=rng(17+i*31);const pts=[];const N=7;for(let k=0;k<=N;k++){const a=k/N*Math.PI*2+r()*.5;const rr=1.2+r()*1.4;pts.push([b[0]+Math.cos(a)*rr*1.6,b[1]+Math.sin(a)*rr*.7]);}pts[N]=pts[0];return pts;});
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let g=`<g transform="${camT(c)}">${baseMap(c.z)}${bordersW(c.z)}${russiaHL(1,1,.07)}</g>`;
 g+=countryNames(S,[['RUSIA',[72,63],70],['KAZAJISTÁN',[67,48.5],30],['MONGOLIA',[103,46.8],28],['CHINA',[95,42.5],30]],1);
 DIV.forEach(([n,b],i)=>{const t0=.5+i*.3;const pts=routeS(S,ROUTES[i],10);const u=clamp((t-t0-.6)/5,0,1);
  if(u>0){g+=trailV(pts,u,'#ffd60a',4,'10 8',0);const [p]=headOf(pts,u);g+=`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#ffd60a" stroke="#000" stroke-width="2"/>`;}
  const q=S(b);g+=icon('truck',q[0],q[1],t-t0,.8);if(SHOW.includes(n))g+=sh(q[0],q[1]+58,n,26,clamp((t-t0-.3)/.3,0,1),'middle',900,'#fff',2);});
 g+=secTitle(['RS-24 YARS','LANZADORES MÓVILES · MÁS DE 10.000 KM'],t-.8);
 g+=stickerV(1400,940,'SIEMPRE EN MOVIMIENTO',t-3.6,50,-3);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/rw_day.jpg']);
