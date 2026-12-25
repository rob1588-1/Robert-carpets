// CHINA c5: cierre - China, Rusia y Corea del Norte juntos; ranking de ojivas (FAS 2025, aprox.) (10 s)
const D=10;
const K=[[0,108,40,.5],[3.2,94,49,.28],[10,94,49,.27]];
const RK=[['ru','RUSIA','≈ 5.500'],['us','EE. UU.','≈ 5.200'],['cn','CHINA','≈ 600']];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 const uR=ease(clamp((t-1.6)/1.4,0,1)),uK=ease(clamp((t-2.4)/.8,0,1));
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${traceS(RUS,'#ff4d4d',uR,1,.10)}${traceS(KPS,'#ff4d4d',uK,1,.25)}${cnHL(1,1,.12)}</g>`;
 const oN=clamp((t-2.6)/.5,0,1);
 [['CHINA',[102,33],'cn',40],['RUSIA',[52,56],'ru',40],['COREA DEL NORTE',[127,40.2],'kp',22]].forEach(([n,ll,f,fs],i)=>{const q=S(ll);const big=i<2;
  g+=sh(q[0]+(big?0:20),q[1]+(big?0:8),n,fs,oN,big?'middle':'start',900,'#fff',big?6:2);g+=flagCirc(q[0]+(big?0:-20),q[1]-(big?64:0),big?30:22,f,t-2.8-i*.15);});
 // ranking arriba al centro
 RK.forEach(([f,n,v],i)=>{const e=t-4.2-i*.35;if(e<=0)return;const a=clamp(e/.3,0,1);const x=960+(i-1)*400,y=190;const hl=i==2;
  g+=`<g opacity="${a}" transform="translate(${x},${y+(1-ease(a))*-40})"><rect x="-180" y="-62" width="360" height="124" rx="10" fill="#000" opacity=".4" filter="url(#bl6)" transform="translate(4,6)"/><rect x="-180" y="-62" width="360" height="124" rx="10" fill="${hl?'#ffd60a':'#0b0f16'}" fill-opacity="${hl?1:.86}" stroke="${hl?'#000':'#ffd60a'}" stroke-width="3"/><text x="-120" y="-12" ${FF} font-size="30" fill="${hl?'#000':'#9fb3c8'}">${i+1}.º</text><text x="-60" y="-12" ${FF} font-size="34" fill="${hl?'#000':'#fff'}">${n}</text><text x="-60" y="38" ${FF} font-size="38" fill="${hl?'#d52b1e':'#ffd60a'}">${v}</text></g>`+flagCirc(x-130,y+28,22,f,e);});
 g+=`<text x="960" y="292" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="20" letter-spacing="3" fill="#fff" opacity="${clamp((t-5.4)/.4,0,1)}" stroke="#000" stroke-width="4" paint-order="stroke">OJIVAS NUCLEARES (APROX.)</text>`;
 g+=stickerV(960,990,'QUIERE ALCANZAR A LOS DOS PRIMEROS',t-6.6,46,0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
