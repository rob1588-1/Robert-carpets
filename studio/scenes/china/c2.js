// CHINA c2: ojivas nucleares, de 200 a mas de 1.000 (9 s) - cifras del Pentagono (informes 2020-2024)
const D=9;
const K=[[0,113,35.5,.47],[9,115,35.5,.45]];
const BARS=[['2020',200,'≈ 200'],['2023',500,'+500'],['2024',600,'+600'],['2030',1000,'+1.000']];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${cnHL(1,1,.13)}</g>`;
 g+=countryNames(S,[['RUSIA',[100,54],30],['MONGOLIA',[103,46.5],24],['INDIA',[79,22],26]],1);
 // contador grande sobre China
 const q=S([99,35]);const n=Math.round(600*ease(clamp((t-.8)/2.2,0,1))/10)*10;const oc=clamp((t-.6)/.3,0,1);
 if(oc>0)g+=`<g opacity="${oc}">`+flagCirc(q[0],q[1]-150,40,'cn',t-.6)+sh(q[0],q[1]+20,'≈ '+n,130,1,'middle',900,'#ffd60a',4)+sh(q[0],q[1]+80,'OJIVAS NUCLEARES',34,1,'middle',900,'#fff',4)+`</g>`;
 // grafico de barras a la derecha
 const ob=clamp((t-2.6)/.4,0,1);
 if(ob>0){const X=1330,Y=300,W=540,H=560;g+=`<g opacity="${ob}"><rect x="${X+6}" y="${Y+8}" width="${W}" height="${H}" fill="#000" opacity=".45" filter="url(#bl6)"/><rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#0b0f16" fill-opacity=".86" stroke="#ffd60a" stroke-width="3"/><rect x="${X}" y="${Y}" width="${W}" height="64" fill="#ffd60a"/><text x="${X+24}" y="${Y+45}" ${FF} font-size="32" fill="#000">OJIVAS DE CHINA</text>`;
  BARS.forEach(([yr,v,lab],i)=>{const e=clamp((t-3.0-i*.55)/.6,0,1);if(e<=0)return;const bw=86,bx=X+40+i*124,bh=v/1000*340*ease(e),by=Y+H-70;const proj=i==3;
   g+=`<rect x="${bx}" y="${by-bh}" width="${bw}" height="${bh}" fill="${proj?'none':'#ff4d4d'}" stroke="#ff4d4d" stroke-width="${proj?4:0}" ${proj?'stroke-dasharray="10 7"':''}/><text x="${bx+bw/2}" y="${by-bh-14}" text-anchor="middle" ${FF} font-size="28" fill="#fff" opacity="${e}">${lab}</text><text x="${bx+bw/2}" y="${by+40}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="26" fill="#9fb3c8">${yr}</text>`;});
  g+=`<text x="${X+W/2}" y="${Y+H+40}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="20" letter-spacing="2" fill="#fff" opacity="${clamp((t-5)/.4,0,1)}">2030: PROYECCIÓN DEL PENTÁGONO</text></g>`;}
 g+=secTitle(['EL ARSENAL QUE MÁS CRECE','DEL MUNDO'],t-.3);
 g+=stickerV(960,990,'MÁS DE 1.000 OJIVAS PARA 2030',t-5.6,46,0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
