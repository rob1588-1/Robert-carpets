// SHORT Sarmat sm: 18.000 km, por el Polo Norte o por el Polo Sur, "Satan II" (9.6 s)
const D=9.6;
const K=[[0,-24,30,.135],[9.6,-26,30,.14]];
const PL=[40.6,62.9];
const RN=crv([PL,[22,76],[-10,80.5],[-60,79.5],[-90,60],[-77,38.9]]);
const RSU=crv([PL,[52,35],[58,0],[40,-40],[-10,-56],[-62,-48],[-88,-20],[-100,10],[-98,39]]);
setScene(t=>{const c=camX(K,t);const z=c.z;const S=ll=>scrXv(c,ll);
 let g=`<rect width="1080" height="1920" fill="#02060d"/><g transform="${camTXv(c)}">${worldX(z,[0])}${traceS(RUS,'#ff4d4d',ease(clamp((t-.2)/1.2,0,1)),1,.3)}${usHL(ease(clamp((t-2.9)/1,0,1)),1,.22)}</g>`+mapEdges(c);
 g+=countryNames(S,[['RUSIA',[50,58],40],['EE. UU.',[-96,43],38],['EUROPA',[12,49],26],['ÁFRICA',[20,8],30],['OCÉANO ATLÁNTICO',[-35,22],24]],clamp((t-.4)/.5,0,1));
 const q0=S(PL);if(t>.8)g+=`<circle cx="${q0[0]}" cy="${q0[1]}" r="10" fill="#ffd60a" stroke="#000" stroke-width="3"/>`+sh(q0[0]-18,q0[1]+44,'PLESETSK',28,clamp((t-.8)/.3,0,1),'end',900,'#ffd60a',2);
 [[RN,3.5,1.6,'#ffd60a','POLO NORTE',[-35,82.3],4.1],[RSU,5.3,2.2,'#ff8c42','POLO SUR',[-14,-42],6.2]].forEach(([R,t0,dd,col,lab,ll,tl])=>{
  const u=ease(clamp((t-t0)/dd,0,1));if(u<=0)return;const pts=R.map(S);g+=trailV(pts,u,col,8,'',1);
  if(u<1)g+=headDot(headOf(pts,u)[0]);else{const q=pts[pts.length-1];g+=burstV(q[0],q[1],clamp((t-t0-dd)/.8,0,1),'#fff',80)+`<circle cx="${q[0]}" cy="${q[1]}" r="10" fill="#fff"/>`;}
  const ql=S(ll);g+=sh(ql[0],ql[1],lab,40,clamp((t-tl)/.4,0,1),'middle',900,col,3);});
 const v=Math.round(18000*ease(clamp((t-.3)/1.4,0,1))/100)*100;const a=clamp((t-.3)/.3,0,1);
 g+=bigTxt(1730,v.toLocaleString('es-ES').replace(/,/g,'.')+' KM',120,'#fff',a)+bigTxt(1795,'DE ALCANCE',44,'#ffd60a',a);
 g+=stickerV(540,1870,'EN OCCIDENTE: «SATÁN II»',t-7.9,50,0);
 {const qf=S(PL);g+=flagCirc(qf[0]-70,qf[1]-110,40,'ru',t-.4);}
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
