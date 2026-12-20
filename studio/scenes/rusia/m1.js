// RUSIA m1: la triada nuclear (10 s)
const D=10;
const TRI=[['silo','SILOS',[[40.58,62.93],[59.8,51.0],[89.8,55.3],[35.8,54.0]]],['truck','CAMIONES',[[40.55,56.85],[47.9,56.63],[60.0,57.9],[82.9,55.0],[104.3,52.3]]],['sub','SUBMARINOS',[[33.3,69.25],[158.4,52.93]]]];
const K=[[0,76,46,.21],[2.6,92,60.5,.25],[10,92,60.5,.255]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let g=`<g transform="${camT(c)}">${baseMap(c.z)}${bordersW(c.z)}${russiaHL(ease(clamp((t-.6)/1.8,0,1)),1,.13)}</g>`;
 g+=countryNames(S,[['CHINA',[104,41],28],['MONGOLIA',[103,46.6],24],['KAZAJISTÁN',[67,48.2],26],['FINLANDIA',[26,63.5],20],['UCRANIA',[31.5,49],20]],clamp((t-1.6)/.6,0,1));
 {const q=S([96,64.5]);g+=sh(q[0],q[1],'RUSIA',96,clamp((t-1.9)/.5,0,1),'middle',900,'#fff',14)+flagCirc(q[0],q[1]-130,44,'ru',t-2.1);}
 g+=stickerV(1480,170,'≈ 5.500 OJIVAS NUCLEARES',t-3.2,46,-3)+`<g opacity="${1-clamp((t-4.6)/.3,0,1)}"></g>`;
 g+=secTitle(['LA TRÍADA NUCLEAR','TIERRA · MOVIMIENTO · MAR'],t-4.8);
 TRI.forEach(([k,lab,L],j)=>{const t0=5.3+j*1.15;L.forEach((ll,i)=>{const q=S(ll);g+=icon(k,q[0],q[1],t-t0-i*.12,.9);}); });
 g+=legend([['silo','SILOS',5.3],['truck','CAMIONES',6.45],['sub','SUBMARINOS',7.6]],t);g+=vignette();g+=`<rect width="1920" height="1080" fill="#000" opacity="${1-clamp(t/.4,0,1)}"/>`;return g;});
whenReady(['assets/world_day.jpg','assets/rw_day.jpg']);
