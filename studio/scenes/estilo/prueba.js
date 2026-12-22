// PRUEBA DE ESTILO: tomas cortas (~3 s), cada frase = una imagen nueva, camara siempre en movimiento
const D=13;
const CUTS=[0,3.2,6.6,9.8];
const RAD=[[[-149.2,64.3],'ALASKA'],[[-68.7,76.0],'GROENLANDIA'],[[-70.5,41.75],'CAPE COD'],[[-121.4,39.1],'CALIFORNIA'],[[-95.0,60.0],''],[[-115,58],'']];
setScene(t=>{let g='';const sh_=CUTS.filter(c=>t>=c).length-1,lt=t-CUTS[sh_];
 if(sh_<=1){const K=sh_==0?[[0,-100,52,.36],[3.2,-100,51,.40]]:[[0,-92,40,.30],[3.4,-90,37,.33]];const c=cam(K,lt),z=c.z,S=ll=>scr(c,ll);
  g+=`<g transform="${camT(c)}">${darkMap('nam',z)}</g>`;
  RAD.forEach(([ll],i)=>{const q=S(ll);g+=radarV(q[0],q[1],sh_==0?95:80,t+i*.3,sh_==0?lt-.3-i*.2:1);});
  if(sh_==0){g+=namesE(S,[['CANADÁ',[-105,58],40],['ESTADOS UNIDOS',[-99,40],36]],clamp(lt/.4,0,1));g+=stickerV(540,330,'RADARES QUE MIRAN AL NORTE',lt-.6,42,0);}
  else{const pts=routeS(S,[[-84,-5],[-83,8],[-81.5,18],[-80.2,25.8]],14);const u=ease(clamp((lt-.3)/2.4,0,1));
   const a=S([-90,22]);g+=`<path d="M${a[0]} ${a[1]} L${a[0]-260} 1950 L${a[0]+330} 1950Z" fill="#ff2a2a" opacity="${.18*clamp((lt-1)/.5,0,1)}"/>`;
   g+=trailV(pts,u,'#ff4d4d',7,'',1);if(u>0){const [p,an]=headOf(pts,Math.max(.03,u));g+=missileTop(p[0],p[1],110,an,t);}
   g+=cityV(S,[-80.2,25.8],'MIAMI',30,1,16,-14);g+=stickerV(540,330,'LLEGA POR EL SUR',lt-.2,52,0,'#c8102e','#fff');
   g+=stampV(540,1420,'PUNTO CIEGO',lt-1.4,'#ff3b4a',0,72);}}
 else if(sh_==2){const c=cam([[0,-134,52,.4],[3.2,-134,51,.45]],lt),z=c.z,S=ll=>scr(c,ll);g+=`<g transform="${camT(c)}">${darkMap('nam',z)}</g>`;
  const A=S([-145.7,63.95]),B=S([-120.57,34.73]);
  g+=pinLead(A[0],A[1],A[0]+60,A[1]+170,'FORT GREELY, ALASKA',lt-.2)+pinLead(B[0],B[1],B[0]-40,B[1]-190,'VANDENBERG, CALIFORNIA',lt-.9);
  [[A,1.5],[B,1.8]].forEach(([p,t0])=>{const pts=bez([p[0],p[1]-70],[p[0]+30,p[1]-420],[p[0]-180,p[1]-640],40);const u=ease(clamp((lt-t0)/1.2,0,1));g+=trailV(pts,u,'#ffffff',4,'',1);});
  g+=stickerV(540,330,'INTERCEPTORES DE EE. UU.',lt-.3,46,0,'#1e5bff','#fff');}
 else{g+=`<defs><linearGradient id="gnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070b"/><stop offset=".62" stop-color="#120d08"/><stop offset="1" stop-color="#2a1a0c"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#gnd)"/>`;
  const pz=1+lt*.03;g+=`<g transform="translate(540,960) scale(${pz}) translate(-540,-960)">`;
  g+=blastV(230,1300,60,lt-.1,'21 KT','FAT MAN, 1945')+blastV(690,1300,200,lt-1.0,'750 KT','UNA OJIVA DEL SARMAT')+'</g>';
  g+=bigNum(560,'≈36×','MÁS POTENTE',lt-1.9,'#ffd60a',150);}
 CUTS.slice(1).forEach(c=>g+=cutFx(t,c));
 return g+vignette();});
whenReady(['assets/nam_day.jpg']);
