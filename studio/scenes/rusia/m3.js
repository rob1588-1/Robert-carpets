// RUSIA m3: alcance del Sarmat hasta EE. UU. por el Artico (8 s)
const D=8;
const PL=[40.58,62.93],WA=[-77.04,38.9],NY=[-74,40.7],LA=[-118.2,34.05];
const K=[[0,40.6,60.8,1.0],[2.4,-20,56,.255],[8,-20,56,.262]];
const ARC=geoArc(PL,WA),ARC2=geoArc(PL,LA);
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 const u=ease(clamp((t-2.0)/2.6,0,1)),u2=ease(clamp((t-2.5)/2.8,0,1));
 const toS=a=>a.map(p=>[Wd/2+(p[0]-c.f[0])*z,Hd/2+(p[1]-c.f[1])*z]);
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${russiaHL(1,1,.12)}${traceV(CP('United States of America'),'#3de0ff',ease(clamp((t-1.6)/1.4,0,1)),1,.12)}</g>`;
 g+=countryNames(S,[['RUSIA',[50,58.5],48],['EE. UU.',[-88,43.5],44],['CANADÁ',[-96,62],34],['GROENLANDIA',[-41,73],26],['EUROPA',[12,50],26]],clamp((t-2.2)/.6,0,1));
 const A=toS(ARC),B=toS(ARC2);
 g+=trailV(A,u,'#ff4d4d',7);
 [[A,u]].forEach(([pts,uu])=>{if(uu>0&&uu<1){const [p]=headOf(pts,uu);g+=`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#fff"/><circle cx="${p[0]}" cy="${p[1]}" r="22" fill="#ff4d4d" opacity=".5" filter="url(#bl6)"/>`;}});
 {const q=S(WA);g+=burstV(q[0],q[1],clamp((t-4.6)/.8,0,1),'#ff4d4d',90)+pinV(q[0],q[1],'WASHINGTON',t-4.7,18,-18,26);}
 {const q=S(PL);g+=icon('silo',q[0],q[1],t-1.8,.8);}
 g+=stickerV(960,930,'HASTA 18.000 KM',t-5.4,56,-3);
 g+=stampV(1250,470,'SATÁN II',t-6.4,'#ff3b4a',-8,70);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/rw_day.jpg']);
