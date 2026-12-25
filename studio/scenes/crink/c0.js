// CRINK c0: los cuatro paises se encienden, letras C-R-I-N-K y datos (14 s)
const D=14;
const K=[[0,72,45,.2],[1,72,45,.2],[6.5,92,44,.245],[9,92,44,.245],[14,92,46,.215]];
function letters(t){const L=['C','R','I','N','K'],cols=['#ff3b30','#4da3ff','#2ecc71','#ffd60a','#ffd60a'],tt=[1.2,2.4,3.6,4.8,4.8];let g='';const w=130,x0=960-w*2;
 const o=1-clamp((t-5.9)/.3,0,1);if(o<=0)return '';
 L.forEach((l,i)=>{const e=t-tt[i];const on=e>0;const k=on?back(clamp(e/.35,0,1)):1;const x=x0+i*w,y=990;
  g+=`<g transform="translate(${x},${y}) scale(${k})" opacity="${o}"><text y="40" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="128" fill="${on?cols[i]:'#ffffff'}" fill-opacity="${on?1:.18}" stroke="#000" stroke-width="10" paint-order="stroke">${l}</text></g>`;});
 return g;}
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let g=`<g transform="${camT(c)}">${baseMap(c.z)}<rect x="-99999" y="-99999" width="299999" height="299999" fill="#000" opacity="${.18*clamp((t-.8)/1,0,1)}"/>${bordersA(c.z)}`;
 CRK.forEach((_,i)=>{g+=crkHL(i,t-(1.2+i*1.2));});g+='</g>';
 CRK.forEach(([n,code,col,lab,,ll],i)=>{const e=t-(1.5+i*1.2);if(e<=0)return;const q=S(ll);const o=clamp(e/.4,0,1)*(1-.0*clamp((t-9)/.5,0,1));
  g+=sh(q[0],q[1]+(i==3?70:46),lab,i==3?30:40,o,'middle',900,'#fff',3)+flagCirc(q[0],q[1]-30,i==3?30:38,code,e);});
 g+=letters(t);
 // un enemigo en comun: flechas hacia EE. UU. (fuera de pantalla, a la derecha)
 {const e=t-6.2;if(e>0){const o=1-clamp((t-9)/.4,0,1);const tx=1830,ty=420;
  CRK.forEach(([,,col,,,ll],i)=>{const a=S(ll);const pts=[a,[(a[0]+tx)/2,Math.min(a[1],ty)-180],[tx-60,ty]];const u=ease(clamp((e-i*.15)/1.1,0,1));
   g+=`<path d="M${pts[0]} Q${pts[1]} ${pts[2]}" fill="none" stroke="${col}" stroke-width="5" stroke-dasharray="14 12" pathLength="1000" stroke-dashoffset="0" opacity="${o*.95}" style="clip-path:inset(0 ${100-u*100}% 0 0)"/>`;});
  g+=`<g opacity="${o}">`+flagCirc(tx,ty,58,'us',e-.9)+sh(tx,ty+108,'EE. UU.',38,clamp((e-1)/.3,0,1),'middle',900,'#fff',3)+`</g>`;
  g+=`<g opacity="${o}">`+stickerV(960,1000,'CUATRO PAÍSES · UN ENEMIGO EN COMÚN',e-.4,50,-2)+`</g>`;}}
 // datos
 g+=`<rect width="1920" height="1080" fill="#000" opacity="${.5*clamp((t-9)/.4,0,1)}"/>`;
  [['+6.000 OJIVAS NUCLEARES',9.2],['+5 MILLONES DE SOLDADOS',10.6],['≈ 1/5 DE LA TIERRA FIRME',12]].forEach(([s,t0],i)=>{const e=t-t0;if(e<=0)return;const k=back(clamp(e/.35,0,1));const y=300+i*170;
  g+=`<g transform="translate(960,${y}) scale(${k})"><rect x="-560" y="-70" width="1120" height="130" rx="14" fill="#000" fill-opacity=".72"/><rect x="-560" y="-70" width="14" height="130" fill="${['#ff3b30','#ffd60a','#2ecc71'][i]}"/><text y="22" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="72" fill="#fff">${s}</text></g>`;});
 if(t>9){g+=`<g opacity="${clamp((t-9)/.3,0,1)}"><text x="960" y="150" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="64" fill="#ffd60a" stroke="#000" stroke-width="8" paint-order="stroke">JUNTOS TIENEN…</text></g>`;}
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/rw_day.jpg']);
