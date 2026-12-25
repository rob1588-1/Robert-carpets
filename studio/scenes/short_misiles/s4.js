// SHORT s4: arcos cruzados sobre el Atlantico: nadie se atreve a disparar primero + video completo (12 s)
const D=12;
const K=[[0,-28,47,.158],[12,-30,47,.152]];
const AR=[[[40.6,62.9],[-77,38.9],'#ff4d4d'],[[38,56],[-74,40.7],'#ff4d4d'],[[45,55],[-87.6,41.9],'#ff4d4d'],[[-111,47.5],[37.6,55.7],'#3de0ff'],[[-104,41],[30.5,50.4],'#3de0ff'],[[-100,45],[44,56],'#3de0ff']];
const ARC=AR.map(([a,b])=>arcX(a,b));
setScene(t=>{const c=camX(K,t);const z=c.z;const S=ll=>scrXv(c,ll);
 let g=`<rect width="1080" height="1920" fill="#02060d"/><g transform="${camTXv(c)}">${worldX(z,[0])}${traceS(RUS,'#ff4d4d',1,1,.22)}${usHL(1,1,.2)}</g>`;
 g+=countryNames(S,[['RUSIA',[36,62],44],['EE. UU.',[-90,37],44],['EUROPA',[12,48],30]],clamp(t/.5,0,1));
 ARC.forEach((a,i)=>{const pts=a.map(S);const t0=.4+i*.4;const u=ease(clamp((t-t0)/2.0,0,1));if(u<=0)return;
  g+=trailV(pts,u,AR[i][2],6,'',1);if(u<1)g+=headDot(headOf(pts,u)[0]);else{const q=pts[pts.length-1];g+=burstV(q[0],q[1],clamp((t-t0-2)/.8,0,1),'#fff',70)+`<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#fff"/>`;}});
 g+=topShade();
 const eo=t-3.2;if(eo>0){const a=clamp(eo/.5,0,1);const k=back(clamp(eo/.45,0,1));g+=`<g opacity="${a}" transform="translate(540,150) scale(${k})"><text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="88" fill="#fff" stroke="#000" stroke-width="13" paint-order="stroke">NADIE SE ATREVE</text><text y="104" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="88" fill="#ffd60a" stroke="#000" stroke-width="13" paint-order="stroke">A DISPARAR</text><text y="208" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="88" fill="#ffd60a" stroke="#000" stroke-width="13" paint-order="stroke">PRIMERO</text></g>`;}
 g+=stickerV(540,1560,'VIDEO COMPLETO EN EL CANAL',t-5.6,50,0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
