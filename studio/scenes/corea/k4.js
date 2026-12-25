// COREA k4: Hwasong-19 (31-oct-2024): sube 7.687 km y vuela 86 minutos; cae en el mar de Japon (11 s)
const D=11;
const K=[[0,131,40,1.05],[11,131.5,40,1.1]];
const A=[125.6,39.0],B=[137.4,41.3];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${kpHL(1,1,.22)}${traceS(JPS,'#3de0ff',1,.8,.06)}</g>`;
 g+=countryNames(S,[['COREA DEL NORTE',[126.8,40.6],24],['COREA DEL SUR',[128,36.3],22],['JAPÓN',[135.6,35.2],30],['MAR DE JAPÓN',[134,38.8],22],['RUSIA',[133,46],26],['CHINA',[122.5,43.5],26]],1);
 const a=S(A),b=S(B);const pts=bez(a,[(a[0]+b[0])/2,a[1]-560],b,120);const u=clamp((t-1.2)/4.2,0,1);
 g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#fff" stroke-width="2" stroke-dasharray="8 8" opacity="${.6*clamp((t-1)/.4,0,1)}"/>`;
 if(u>0){g+=trailV(pts,u,'#ffd60a',5,'',1);if(u<1){const [p,ang]=headOf(pts,u);g+=missileTop(p[0],p[1],48,ang,t);}else g+=burstV(b[0],b[1],clamp((t-5.4)/.8,0,1),'#ffd60a',50);}
 g+=`<circle cx="${a[0]}" cy="${a[1]}" r="8" fill="#fff" stroke="#000" stroke-width="3"/>`;
 // la trayectoria real es casi vertical: el arco esta comprimido
 g+=sh((a[0]+b[0])/2,a[1]-312,'TRAYECTORIA CASI VERTICAL (ESCALA REDUCIDA)',18,clamp((t-4)/.4,0,1),'middle',800,'#fff',2);
 // ficha del misil
 g+=specCard(1340,250,'HWASONG-19',[['FECHA','31 OCT 2024'],['ALTURA MÁXIMA','7.687 KM'],['TIEMPO DE VUELO','86 MINUTOS'],['COMBUSTIBLE','SÓLIDO']],t-2.2);
 // comparacion de altura: Estacion Espacial (400 km)
 const oc=clamp((t-6.4)/.4,0,1);if(oc>0){const X=1340,Y=680,W=520;const isw=400/7687*W;g+=`<g opacity="${oc}"><rect x="${X}" y="${Y}" width="${W}" height="96" fill="#0b0f16" fill-opacity=".86" stroke="#ffd60a" stroke-width="3"/><rect x="${X+16}" y="${Y+20}" width="${(W-32)*ease(oc)}" height="18" fill="#ffd60a"/><rect x="${X+16}" y="${Y+56}" width="${isw}" height="18" fill="#3de0ff"/><text x="${X+W-20}" y="${Y+35}" text-anchor="end" ${FF} font-size="16" fill="#000">HWASONG-19</text><text x="${X+isw+28}" y="${Y+72}" font-family="Montserrat" font-weight="800" font-size="16" fill="#fff">ESTACIÓN ESPACIAL (400 KM)</text></g>`;}
 g+=secTitle(['EL MISIL QUE SUBIÓ MÁS ALTO','RÉCORD DE COREA DEL NORTE'],t-.4);
 g+=stickerV(960,995,'CASI 20 VECES MÁS ALTO QUE LA ESTACIÓN ESPACIAL',t-8.0,40,0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/kr_day.jpg']);
