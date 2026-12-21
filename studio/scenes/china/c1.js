// CHINA c1: China en el mapa y los 3 campos de silos nuevos (12 s)
const D=12;
const K=[[0,95,38,.22],[2.6,104,35,.56],[5.4,100.5,40.5,1.15],[12,100.5,40.6,1.2]];
// campo, provincia, centro, silos (aprox., FAS 2021)
const FIELDS=[['YUMEN','GANSU · 120 SILOS',[96.48,40.27],120,70,150],['HAMI','XINJIANG · 110 SILOS',[92.6,42.3],110,-250,-110],['ORDOS','MONGOLIA INTERIOR · 90 SILOS',[107.6,40.0],90,40,130]];
// rejilla triangular de puntos (exagerada para que se vea)
const GRID=FIELDS.map(f=>{const L=[];const n=Math.ceil(Math.sqrt(f[3]*1.3));const s=.15;let k=0;for(let j=0;j<n&&k<f[3];j++)for(let i=0;i<n&&k<f[3];i++){const x=(i-n/2+(j%2)*.5)*s,y=(j-n/2)*s*.82;if(Math.hypot(x/1.15,y)>n*s*.55)continue;L.push([f[2][0]+x,f[2][1]-y]);k++;}return L;});
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${cnHL(ease(clamp((t-.8)/1.8,0,1)),1,.10)}</g>`;
 const oA=clamp((t-2.0)/.5,0,1)*(1-clamp((t-4.9)/.5,0,1));
 if(oA>0){const q=S([103,33.5]);g+=`<g opacity="${oA}">`+sh(q[0],q[1],'CHINA',90,1,'middle',900,'#fff',12)+flagCirc(q[0],q[1]-120,44,'cn',t-2.3)+`</g>`;
  g+=countryNames(S,[['RUSIA',[100,56],34],['MONGOLIA',[103,46.5],28],['INDIA',[79,22],30],['KAZAJISTÁN',[68,48],26],['JAPÓN',[138,37],24]],oA);}
 const oB=clamp((t-5.0)/.6,0,1);
 if(oB>0){g+=countryNames(S,[['MONGOLIA',[101,45.6],30],['GANSU',[102.2,36.4],24],['XINJIANG',[88.5,40.5],24],['MONGOLIA INTERIOR',[110.5,42.6],22],['DESIERTO DE GOBI',[103.5,42.4],20]],oB);
  GRID.forEach((L,i)=>{const t0=5.9+i*.55;L.forEach((ll,k)=>{const e=t-t0-k*.006;if(e<=0)return;const q=S(ll);g+=`<circle cx="${q[0]}" cy="${q[1]}" r="${3*back(clamp(e/.3,0,1))}" fill="#ff4d4d" stroke="#fff" stroke-width=".7"/>`;});
   const f=FIELDS[i];const q=S(f[2]);g+=card(q[0],q[1],f[0],f[1],t-t0-.5,f[4],f[5]);});}
 g+=secTitle(['SILOS NUCLEARES','EN EL DESIERTO DEL NOROESTE'],t-5.6);
 g+=`<g opacity="${clamp((t-5.2)/.2,0,1)*(1-clamp((t-9.0)/.4,0,1))}">${stampV(960,250,'2021',t-5.2,'#ff3b4a',0,70)}</g>`;
 g+=stickerV(960,980,'≈ 320 SILOS NUEVOS',t-9.3,50,0);
 g+=vignette();g+=`<rect width="1920" height="1080" fill="#000" opacity="${1-clamp(t/.4,0,1)}"/>`;return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
