// INTRO i1: titulo + un misil de Rusia a Washington, reloj de 30 minutos (8 s)
const D=8;
const K=[[0,-22,57,.2],[8,-24,57,.215]];
const A=[40.6,62.9],B=[-77,38.9];const ARC=arcX(A,B);
setScene(t=>{const c=camX(K,t);const z=c.z;const S=ll=>scrX(c,ll);
 let g=`<rect width="1920" height="1080" fill="#02060d"/><g transform="${camTX(c)}">${worldX(z,[0])}${traceS(RUS,'#ff4d4d',ease(clamp((t-.6)/1.2,0,1)),1,.12)}${usHL(ease(clamp((t-.9)/1.2,0,1)),1,.1)}</g>`;
 g+=countryNames(S,[['RUSIA',[60,60],34],['ESTADOS UNIDOS',[-100,40],28],['CANADÁ',[-105,58],24],['GROENLANDIA',[-42,72],20],['OCÉANO ATLÁNTICO',[-40,35],22],['EUROPA',[15,50],22]],clamp((t-.6)/.5,0,1));
 const u=ease(clamp((t-1.6)/4.6,0,1));const pts=ARC.map(S);
 if(u>0){g+=trailV(pts,u,'#ffd60a',5,'',1);if(u<1)g+=headDot(headOf(pts,u)[0]);}
 const q=S(B);if(u>=1)g+=burstV(q[0],q[1],clamp((t-6.2)/.8,0,1),'#ff4d4d',70)+`<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="#ff4d4d" stroke="#fff" stroke-width="2"/>`+sh(q[0]+16,q[1]+34,'WASHINGTON',22,1,'start');
 const q0=S(A);g+=flagCirc(q0[0],q0[1]-60,26,'ru',t-.8);
 g+=clockV(960,930,1800*(1-u),t-1.4,'TIEMPO HASTA EL BLANCO');
 // titulo del video
 const et=t-.15;if(et>0){const a=clamp(et/.4,0,1);g+=`<g opacity="${a}" transform="translate(960,${110+(1-ease(a))*-30})"><text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="66" letter-spacing="3" fill="#fff" stroke="#000" stroke-width="10" paint-order="stroke">LOS MISILES MÁS PODEROSOS</text><text y="58" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="40" letter-spacing="8" fill="#ffd60a" stroke="#000" stroke-width="8" paint-order="stroke">DEL MUNDO</text></g>`;}
 g+=vignette();g+=`<rect width="1920" height="1080" fill="#000" opacity="${1-clamp(t/.4,0,1)}"/>`;return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
