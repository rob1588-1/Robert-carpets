// COREA k2: cuantas ojivas tiene (FAS 2024-2025: ~50 armadas, material para ~90) (8 s)
const D=8;
const K=[[0,128.5,39.8,1.5],[8,128.0,39.8,1.38]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${kpHL(1,1,.25)}</g>`;
 g+=countryNames(S,[['COREA DEL SUR',[128.1,36.3],26],['CHINA',[122.5,42.4],26],['RUSIA',[132.3,44.2],24]],1);
 const q=S([127.0,40.0]);const n=Math.round(50*ease(clamp((t-.5)/1.8,0,1)));
 g+=flagCirc(q[0],q[1]-170,36,'kp',t-.3)+sh(q[0],q[1]+10,'≈ '+n,150,clamp((t-.4)/.3,0,1),'middle',900,'#ffd60a',4)+sh(q[0],q[1]+72,'OJIVAS NUCLEARES',36,clamp((t-.6)/.3,0,1),'middle',900,'#fff',4);
 // ojivas en fila (iconos) que se van sumando hasta 90 posibles
 const e2=t-3.2;if(e2>0){const a=clamp(e2/.4,0,1);g+=`<g opacity="${a}"><rect x="1300" y="330" width="560" height="330" rx="10" fill="#0b0f16" fill-opacity=".86" stroke="#ffd60a" stroke-width="3"/><text x="1330" y="385" ${FF} font-size="30" fill="#fff">MATERIAL PARA</text><text x="1330" y="450" ${FF} font-size="64" fill="#ff4d4d">≈ 90</text><text x="1500" y="450" ${FF} font-size="30" fill="#fff">OJIVAS</text>`;
  for(let i=0;i<90;i++){const e=clamp((e2-.3-i*.018)/.2,0,1);if(e<=0)break;const x=1330+(i%15)*34,y=490+Math.floor(i/15)*26;g+=`<path d="M${x} ${y+18} L${x} ${y+6} Q${x+8} ${y-4} ${x+16} ${y+6} L${x+16} ${y+18}Z" fill="${i<50?'#ffd60a':'#6b7a8c'}" opacity="${e}"/>`;}
  g+=`</g>`;}
 g+=secTitle(['EL ARSENAL DE KIM','ESTIMACIÓN DE LA FAS'],t-.3);
 g+=stickerV(960,995,'Y CADA AÑO FABRICA MÁS',t-5.6,46,0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/kr_day.jpg']);
