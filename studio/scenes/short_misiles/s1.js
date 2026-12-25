// SHORT s1: el misil sale de Rusia y la camara lo sigue hasta Washington; reloj de 30 minutos (8 s)
const D=8;
const K=[[0,32,54,.3],[1.4,30,53,.3],[6.0,-66,44,.3],[8,-70,43,.31]];
const A=[40.6,62.9],B=[-77,38.9];const ARC=arcX(A,B);
setScene(t=>{const c=camX(K,t);const z=c.z;const S=ll=>scrXv(c,ll);
 let g=`<rect width="1080" height="1920" fill="#02060d"/><g transform="${camTXv(c)}">${worldX(z,[0])}${traceS(RUS,'#ff4d4d',ease(clamp((t-.3)/1.2,0,1)),1,.14)}${usHL(ease(clamp((t-3.5)/1.2,0,1)),1,.12)}</g>`;
 g+=countryNames(S,[['RUSIA',[48,60],46],['EUROPA',[15,50],30],['GROENLANDIA',[-42,72],28],['OCÉANO ATLÁNTICO',[-38,38],30],['CANADÁ',[-95,58],34],['ESTADOS UNIDOS',[-98,40],34]],1);
 const q0=S(A);g+=flagCirc(q0[0],q0[1]-80,38,'ru',t-.5);
 const u=ease(clamp((t-1.2)/4.8,0,1));const pts=ARC.map(S);
 if(u>0){g+=trailV(pts,u,'#ffd60a',7,'',1);if(u<1)g+=headDot(headOf(pts,u)[0]);}
 const q=S(B);if(u>=1)g+=burstV(q[0],q[1],clamp((t-6.0)/.8,0,1),'#ff4d4d',110)+`<circle cx="${q[0]}" cy="${q[1]}" r="11" fill="#ff4d4d" stroke="#fff" stroke-width="3"/>`+sh(q[0],q[1]+56,'WASHINGTON',32,1);
 g+=topShade();
 g+=bigTxt(300,'30 MINUTOS',130,'#ffd60a',clamp((t-.1)/.3,0,1))+bigTxt(375,'PARA CRUZAR EL PLANETA',46,'#fff',clamp((t-.3)/.3,0,1));
 g+=`<g transform="translate(540,1560) scale(1.5) translate(-540,-1560)">${clockV(540,1560,1800*(1-u),t-.8,'TIEMPO HASTA EL BLANCO')}</g>`;
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
