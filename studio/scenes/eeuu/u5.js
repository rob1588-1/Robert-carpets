// EE. UU. u5: escudo antimisiles, Alaska y California (12 s)
const D=12;
const FG=[-145.73,63.95],VB=[-120.57,34.74];
const K=[[0,-123,52.3,.37],[12,-123,52.3,.375]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${stateLines(z)}${usHL(1,1,.06)}</g>`;
 g+=countryNames(S,[['ALASKA',[-153,62.3],30],['CANADÁ',[-115,57],32],['ESTADOS UNIDOS',[-108,42],30],['OCÉANO PACÍFICO',[-150,44],28]],1);
 {const q=S(FG);g+=icon('shield',q[0],q[1],t-.6,.9)+card(q[0],q[1],'FORT GREELY','40 INTERCEPTORES · ALASKA',t-.8,60,60);}
 {const q=S(VB);g+=icon('shield',q[0],q[1],t-1.1,.9)+card(q[0],q[1],'VANDENBERG','4 INTERCEPTORES · CALIFORNIA',t-1.3,70,-30);}
 // 1) ataque pequeno: 2 ojivas, 2 intercepciones
 const hit=[[[-40,330],[-152,57],[-122.3,47.6]],[[-40,560],[-150,48],[-118.2,34.05]]];
 const oA=1-clamp((t-7.0)/.5,0,1);
 hit.forEach(([A,mid,tgt],i)=>{const B=S(tgt);const pts=bez(A,[(A[0]+B[0])/2,Math.min(A[1],B[1])-260],B,80);const t0=2.4+i*.5;const u=clamp((t-t0)/3.2,0,.62);
  if(u>0)g+=`<g opacity="${oA}">${trailV(pts,u,'#ff4d4d',5)}</g>`;
  const P0=S(i?VB:FG);const [hp]=headOf(pts,.62);const ip=bez(P0,[(P0[0]+hp[0])/2,Math.min(P0[1],hp[1])-200],hp,50);const u2=clamp((t-t0-.9)/1.08,0,1);
  if(u2>0)g+=`<g opacity="${oA}">${trailV(ip,u2,'#3de0ff',5)}</g>`;
  g+=burstV(hp[0],hp[1],clamp((t-t0-2.0)/.8,0,1),'#fff',80);});
 g+=`<g opacity="${1-clamp((t-7.0)/.4,0,1)}">${stickerV(960,560,'44 INTERCEPTORES',t-2.0,50,0)}</g>`;
 // 2) ataque masivo: decenas de ojivas
 if(t>7.2){const r=rng(5);for(let i=0;i<34;i++){const A=[-60,120+r()*800],B=S([-125+r()*45,33+r()*15]);const pts=bez(A,[(A[0]+B[0])/2,Math.min(A[1],B[1])-150-r()*200],B,60);const u=clamp((t-7.3-r()*1.4)/2.4,0,1);g+=trailV(pts,u,'#ff4d4d',3,'',0);}}
 g+=secTitle(['ESCUDO ANTIMISILES','CHOCAR CONTRA UNA OJIVA EN EL ESPACIO'],t-.4);
 g+=stickerV(960,1020,'NO ALCANZA CONTRA UN ATAQUE MASIVO',t-8.8,42,0,'#ff4d4d','#fff');
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/na_day.jpg']);
