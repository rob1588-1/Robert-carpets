// EE. UU. u3: submarinos clase Ohio (7 s)
const D=7;
const KB=[-81.52,30.8],BG=[-122.71,47.72];
const K=[[0,-100,40,.40],[7,-100,40,.43]];
const RA=[[-81.2,30.8],[-77,31.5],[-70,33.5],[-62,36],[-53,38]],RP=[[-124.9,47.9],[-129,46.5],[-135,44],[-142,41.5]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${stateLines(z)}${usHL(1,1,.06)}</g>`;
 g+=countryNames(S,[['ESTADOS UNIDOS',[-99,39.5],50],['CANADÁ',[-100,53],30],['MÉXICO',[-103,25],28],['OCÉANO ATLÁNTICO',[-64,31],24],['OCÉANO PACÍFICO',[-132,37],24]],1);
 [[RA,KB,'KINGS BAY','GEORGIA',60,100],[RP,BG,'BANGOR','ESTADO DE WASHINGTON',50,120]].forEach(([R,B,a,b,dx,dy],i)=>{const pts=routeS(S,R,14);const u=ease(clamp((t-2.0-i*.3)/4.2,0,1));
  if(u>0){g+=trailV(pts,u,'#3de0ff',5,'12 10',1);const [p]=headOf(pts,u);g+=icon('sub',p[0],p[1],1,.75);}
  const q=S(B);g+=`<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#fff" stroke="#000" stroke-width="3"/>`+card(q[0],q[1],a,b,t-.6-i*.35,dx,dy);});
 g+=secTitle(['14 SUBMARINOS CLASE OHIO','HASTA 20 MISILES TRIDENT CADA UNO'],t-1.0);
 g+=stickerV(1420,960,'NADIE SABE DÓNDE ESTÁN',t-4.4,48,-3);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/na_day.jpg']);
