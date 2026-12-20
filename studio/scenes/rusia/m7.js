// RUSIA m7: cierre (6.5 s)
const D=6.5;
const TRI=[['silo',[[40.58,62.93],[59.8,51.0],[89.8,55.3],[35.8,54.0]]],['truck',[[40.55,56.85],[47.9,56.63],[60.0,57.9],[82.9,55.0],[104.3,52.3]]],['sub',[[33.3,69.25],[158.4,52.93]]]];
const K=[[0,90,60.5,.255],[6.5,90,60.5,.245]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let g=`<g transform="${camT(c)}">${baseMap(c.z)}${bordersW(c.z)}${russiaHL(1,1,.2)}</g>`;
 {const q=S([96,64.5]);g+=sh(q[0],q[1],'RUSIA',96,1,'middle',900,'#fff',14);}
 TRI.forEach(([k,L],j)=>L.forEach((ll,i)=>{const q=S(ll);g+=icon(k,q[0],q[1],t-.3-j*.35-i*.06,.9);}));
 const words=['SILOS','CAMIONES','SUBMARINOS'];words.forEach((w,i)=>{g+=stickerV(560+i*400,920,w,t-1.6-i*.45,44,i%2?2:-3,i==1?'#fff':'#ffd60a');});
 g+=vignette();g+=`<rect width="1920" height="1080" fill="#000" opacity="${clamp((t-5.4)/1.1,0,1)}"/>`;return g;});
whenReady(['assets/world_day.jpg','assets/rw_day.jpg']);
