// RUSIA m5: submarinos Borei en el Artico (7 s)
const D=7;
const GZ=[33.3,69.25];
const K=[[0,33,67.5,.55],[7,37,69.5,.72]];
const RT=[[33.6,69.6],[35.5,71.2],[39,73.2],[43,74.3]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let g=`<g transform="${camT(c)}">${baseMap(c.z)}${bordersW(c.z)}${russiaHL(1,1,.07)}</g>`;
 // borde del hielo artico (arriba)
 g+=`<defs><linearGradient id="ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf6ff" stop-opacity=".85"/><stop offset="1" stop-color="#eaf6ff" stop-opacity="0"/></linearGradient></defs>`;
 {const q=S([40,79.5]);const y=230;g+=`<rect width="1920" height="${y}" fill="url(#ice)" opacity="${clamp((t-1)/.8,0,1)}"/>`;g+=sh(1380,80,'HIELO DEL ÁRTICO',36,clamp((t-1.4)/.5,0,1),'middle',900,'#0b3d6b',5);}
 g+=countryNames(S,[['RUSIA',[44,66.3],54],['FINLANDIA',[26.5,66.5],28],['NORUEGA',[24.5,69.4],26],['MAR DE BARENTS',[42,72.2],28]],1);
 const pts=routeS(S,RT,14);const u=ease(clamp((t-2.2)/4.2,0,1));
 if(u>0){g+=trailV(pts,u,'#3de0ff',5,'12 10',1);const [p]=headOf(pts,u);g+=icon('sub',p[0],p[1],1,.8);}
 {const q=S(GZ);g+=pinV(q[0],q[1],'GADZHIYEVO · BASE DE SUBMARINOS',t-.6,18,-18,26);}
 g+=secTitle(['SUBMARINOS CLASE BORÉI','16 MISILES BULAVA CADA UNO'],t-1.0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/rw_day.jpg']);
