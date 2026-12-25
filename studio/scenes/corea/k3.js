// COREA k3: 2017, dos Hwasong-12 pasan por encima de Japon (Hokkaido) (12 s)
const D=12;
const K=[[0,131,39.5,1.2],[2.2,146,40.5,.72],[12,148,40.5,.7]];
const SUNAN=[125.67,39.2];
// trayectorias aprox. sobre el suelo: 29-ago-2017 (~2.700 km) y 15-sep-2017 (~3.700 km)
const R1=[SUNAN,[133,40.6],[140.4,41.75],[143.6,41.9],[150,41.8],[157.4,41.6]];
const R2=[SUNAN,[133,40.7],[140.5,41.85],[144,42.0],[156,41.6],[170.2,40.8]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 const uJ=ease(clamp((t-1.6)/1.0,0,1));
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${kpHL(1,1,.22)}${traceS(JPS,'#3de0ff',uJ,1,.10)}</g>`;
 g+=zapV(JPS,'#3de0ff',t,clamp((t-2.4)/.2,0,1)*(1-clamp((t-3.4)/.3,0,1)),6,.03,.05,2,1);
 const oN=clamp((t-1.8)/.5,0,1);
 g+=countryNames(S,[['COREA DEL NORTE',[126.6,40.4],22],['JAPÓN',[138.6,36.2],40],['HOKKAIDO',[142.6,43.6],24],['RUSIA',[135,47.5],28],['OCÉANO PACÍFICO',[160,36],28]],oN);
 g+=flagCirc(...S([138.6,36.2]).map((v,i)=>i?v-70:v),28,'jp',t-2.0);
 const p0=S(SUNAN);g+=`<circle cx="${p0[0]}" cy="${p0[1]}" r="8" fill="#fff" stroke="#000" stroke-width="3" opacity="${oN}"/>`;
 [[R1,3.2,'29 DE AGOSTO DE 2017','HWASONG-12 · ≈ 2.700 KM',-80,110],[R2,6.6,'15 DE SEPTIEMBRE DE 2017','HWASONG-12 · ≈ 3.700 KM',-330,-110]].forEach(([R,t0,a,b,dx,dy],i)=>{
  const pts=routeS(S,R,16);const u=clamp((t-t0)/2.4,0,1);if(u<=0)return;
  g+=trailV(pts,u,'#ffd60a',4,'',1);
  if(u<1){const [p,ang]=headOf(pts,u);g+=missileTop(p[0],p[1],46,ang,t);}
  else{const q=pts[pts.length-1];g+=burstV(q[0],q[1],clamp((t-t0-2.4)/.8,0,1),'#ffd60a',46)+`<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="#ff4d4d" stroke="#fff" stroke-width="2"/>`+card(q[0],q[1],a,b,t-t0-2.5,dx,dy);}
  // alarma en Hokkaido mientras pasa por encima
  const ha=t-t0-1.0;if(ha>0&&ha<2.2){const h=S([142.8,42.6]);for(let k=0;k<3;k++){const e=((ha*1.4+k/3)%1);g+=`<circle cx="${h[0]}" cy="${h[1]}" r="${20+90*e}" fill="none" stroke="#ff3b4a" stroke-width="4" opacity="${(1-e)*clamp(ha/.2,0,1)*clamp((2.2-ha)/.3,0,1)}"/>`;}}
 });
 g+=secTitle(['MISILES SOBRE JAPÓN','DOS VECES EN TRES SEMANAS'],t-2.6);
 g+=stickerV(960,995,'SONARON LAS SIRENAS EN HOKKAIDO',t-9.4,46,0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/kr_day.jpg']);
