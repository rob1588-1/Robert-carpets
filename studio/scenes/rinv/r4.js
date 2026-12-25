// RUSIA INVENCIBLE cierre: ¿algun pais se atreveria a invadirla hoy?
const D=4.8;
const K=[[0,98,59,.175],[4.8,98,58,.16]];
FL.nato=(w,h)=>`<rect width="${w}" height="${h}" fill="#004990"/><g transform="translate(${w/2},${h/2})"><circle r="${h*.2}" fill="none" stroke="#fff" stroke-width="${h*.03}"/><path d="M0 ${-h*.36} L${h*.06} ${-h*.06} L${h*.36} 0 L${h*.06} ${h*.06} L0 ${h*.36} L${-h*.06} ${h*.06} L${-h*.36} 0 L${-h*.06} ${-h*.06}Z" fill="#fff"/></g>`;
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M=baseEu(z,.38,1);
 M+=`<path d="${CP('Russia')}" fill="#ff3b3b" opacity=".32"/>`;
 let g=`<g transform="${camT(c)}">${M}${traceV(CP('Russia'),'#ff4d4d',1,1,0)}${t>.2&&t<1.4?zapV(CP('Russia'),'#ff8080',t,winE(t,.2,1.4,.15,.4),10,.035,.05,4,z):''}</g>`;
 g+=namesE(S,[['RUSIA',[100,63],64]],1);
 const R=S([75,60]);
 [['us',[150,1250],'EE. UU.',[60,60]],['nato',[120,640],'OTAN',[58,59]],['cn',[560,1290],'CHINA',[95,50]],['jp',[930,1170],'JAPÓN',[130,52]]].forEach(([f,p,n,ll],i)=>{const e=t-.5-i*.25;if(e<=0)return;const q=S(ll);
  const u=ease(clamp(e/.9,0,1));const mx=p[0]+(q[0]-p[0])*.55*u,my=p[1]+(q[1]-p[1])*.55*u;
  g+=`<line x1="${p[0]}" y1="${p[1]}" x2="${mx}" y2="${my}" stroke="#fff" stroke-width="6" stroke-dasharray="16 10" opacity=".9"/>`;
  if(u>.95)g+=`<g transform="translate(${mx},${my})"><circle r="30" fill="#ffd60a" stroke="#000" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="42">?</text></g>`;
  g+=flagCirc(p[0],p[1],48,f,e)+sh(p[0],p[1]+92,n,30,clamp(e/.3,0,1),'middle',900,'#fff',2);});
 g+=bigT(540,330,['¿ALGÚN PAÍS SE','ATREVERÍA HOY?'],t-.1,[76,76],['#fff','#ffd60a']);
 g+=stickerV(540,1500,'TE LEO EN LOS COMENTARIOS',t-2.8,40,0);
 g+=vignette();return g;});
whenReady(['assets/eurasia_day.jpg','assets/ruse_day.jpg']);
