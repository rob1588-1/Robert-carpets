// EE. UU. u6: las armas nuevas (11 s)
const D=11;
const K=[[0,-98,39.5,.40],[11,-98,39.5,.43]];
const NEW=[['SENTINEL','NUEVO MISIL INTERCONTINENTAL',[-104.86,41.15],'silo',-60,-130],['COLUMBIA','NUEVOS SUBMARINOS',[-72.08,41.35],'sub',-80,130],['B-21 RAIDER','NUEVO BOMBARDERO',[-118.08,34.63],'b2',40,110],['DARK EAGLE','MISIL HIPERSÓNICO',[-122.58,47.1],'silo',60,-90]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${stateLines(z)}${usHL(1,1,.08)}</g>`;
 g+=countryNames(S,[['ESTADOS UNIDOS',[-98,37.5],46],['CANADÁ',[-100,53],30],['MÉXICO',[-103,25],28]],1);
 NEW.forEach(([a,b,ll,k,dx,dy],i)=>{const t0=.6+i*1.2;const q=S(ll);g+=icon(k,q[0],q[1],t-t0,.85)+card(q[0],q[1],a,b,t-t0-.2,dx,dy);});
 g+=secTitle(['TODO SE RENUEVA','LA NUEVA GENERACIÓN'],t-.3);
 g+=stickerV(960,960,'CIENTOS DE MILES DE MILLONES DE DÓLARES',t-6.2,44,-2);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/na_day.jpg']);
