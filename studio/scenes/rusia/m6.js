// RUSIA m6: Kaliningrado e Iskander (9 s)
const D=9;
const KG=subPath('Russia',b=>b[0][0]>19&&b[1][0]<23.5&&b[0][1]>54&&b[1][1]<56);
const KC=[21.0,54.75];
const K=[[0,30,56,.55],[2.6,22.8,54.4,1.15],[9,22.8,54.4,1.2]];
const CAPS=[['VARSOVIA',[21.01,52.23]],['VILNA',[25.28,54.69]],['RIGA',[24.1,56.95]],['MINSK',[27.56,53.9]]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;const ur=ease(clamp((t-3.4)/1.6,0,1));
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${russiaHL(1,1,.07)}${traceV(KG,'#ff4d4d',ease(clamp((t-1.6)/1,0,1)),1,.35)}`;
 if(ur>0)g+=`<path d="${rangeC(KC,500)}" fill="#ff4d4d" fill-opacity="${.16*ur}" stroke="#ff4d4d" stroke-width="${4/z}" pathLength="1" stroke-dasharray="${ur} 1"/>`;
 if(t>2.2&&t<3.4)g+=zapV(KG,'#ff4d4d',t,winE(t,2.2,3.4,.2,.3),6,.035,.05,0,z);
 g+=`</g>`;
 g+=countryNames(S,[['POLONIA',[18.0,52.7],40],['LITUANIA',[23.9,55.5],30],['LETONIA',[25.6,56.7],28],['BIELORRUSIA',[28.0,53.0],32],['RUSIA',[31.5,56.3],40],['MAR BÁLTICO',[17.6,56.6],26],['SUECIA',[15.2,58.4],24],['ALEMANIA',[13.0,52.3],26]],clamp((t-1.8)/.6,0,1));
 {const q=S([21.0,54.95]);g+=sh(q[0],q[1]-6,'KALININGRADO',30,clamp((t-2.0)/.4,0,1),'middle',900,'#ffd60a',2)+sh(q[0],q[1]+26,'(RUSIA)',22,clamp((t-2.0)/.4,0,1),'middle',800,'#fff',2);}
 {const q=S([20.5,54.65]);g+=icon('truck',q[0],q[1]+30,t-3.0,.75);}
 CAPS.forEach(([n,ll],i)=>{const q=S(ll);g+=pinV(q[0],q[1],n,t-5.0-i*.25,18,-18,24);});
 g+=secTitle(['ISKANDER-M','ALCANCE: UNOS 500 KM'],t-3.2);
 g+=stickerV(1500,960,'EN POCOS MINUTOS',t-6.6,46,-3);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/rw_day.jpg']);
