// EE. UU. u1: el pais y los 3 campos de silos Minuteman (10 s)
const D=10;
const K=[[0,30,48,.22],[2.6,-98,40,.42],[5.8,-105,45.6,.92],[10,-105.5,45.6,.97]];
const FIELDS=[['MALMSTROM','MONTANA',[-110.6,47.3],[2.6,1.1]],['MINOT','DAKOTA DEL NORTE',[-101.6,48.2],[1.4,.6]],['F. E. WARREN','WYOMING',[-104.2,41.4],[1.2,.6]]];
const DOTS=FIELDS.map((f,i)=>{const r=rng(91+i*7);const L=[];for(let k=0;k<150;k++){const a=r()*Math.PI*2,q=Math.sqrt(r());L.push([f[2][0]+Math.cos(a)*q*f[3][0],f[2][1]+Math.sin(a)*q*f[3][1]]);}return L;});
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${stateLines(z,clamp((t-2.4)/.8,0,1))}${usHL(ease(clamp((t-1.0)/1.6,0,1)),1,.08)}</g>`;
 const oA=clamp((t-2.0)/.5,0,1)*(1-clamp((t-4.8)/.6,0,1));
 if(oA>0){const q=S([-99,39.5]);g+=`<g opacity="${oA}">`+sh(q[0],q[1],'ESTADOS UNIDOS',72,1,'middle',900,'#fff',8)+flagCirc(q[0],q[1]-110,42,'us',t-2.3)+`</g>`;
  g+=countryNames(S,[['CANADÁ',[-100,55],34],['MÉXICO',[-103,25],30]],oA);}
 g+=`<g opacity="${1-clamp((t-5.6)/.4,0,1)}">${stickerV(1480,170,'≈ 5.200 OJIVAS NUCLEARES',t-3.0,44,-3)}</g>`;
 const oB=clamp((t-5.4)/.5,0,1);
 if(oB>0){g+=countryNames(S,[['MONTANA',[-109.5,46.1],26],['DAKOTA DEL NORTE',[-100.4,47.1],22],['DAKOTA DEL SUR',[-100.3,44.4],22],['WYOMING',[-107.6,43.0],26],['NEBRASKA',[-99.8,41.6],22],['IDAHO',[-114.6,44.2],22],['COLORADO',[-105.6,39.2],22],['CANADÁ',[-106,50.3],30]],oB);
  DOTS.forEach((L,i)=>{const t0=5.9+i*.45;L.forEach((ll,k)=>{const e=t-t0-k*.004;if(e<=0)return;const q=S(ll);g+=`<circle cx="${q[0]}" cy="${q[1]}" r="${4.5*back(clamp(e/.3,0,1))}" fill="#ff4d4d" stroke="#fff" stroke-width="1.3"/>`;});
   const f=FIELDS[i];const q=S(f[2]);g+=card(q[0],q[1],f[0],f[1],t-t0-.4,i==1?60:-40,i==1?-90:(i==0?-110:110));});}
 g+=secTitle(['MINUTEMAN III','EN ALERTA DÍA Y NOCHE'],t-6.0);
 g+=stickerV(1450,960,'400 MISILES EN SILOS',t-7.6,50,-3);
 g+=vignette();g+=`<rect width="1920" height="1080" fill="#000" opacity="${1-clamp(t/.4,0,1)}"/>`;return g;});
whenReady(['assets/world_day.jpg','assets/na_day.jpg']);
