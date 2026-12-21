// EE. UU. u4: B-2 de Missouri a Iran, junio 2025 (8.5 s)
const D=8.5;
const WH=[-93.55,38.73],FO=[50.99,34.88];
const K=[[0,-93.5,38.7,.7],[2.4,-20,38,.24],[8.5,-20,38,.248]];
const RT=[WH,[-75,38],[-50,38.5],[-20,37.5],[-6,36],[5,37.6],[18,35.5],[30,33.8],[38,33],[45,34],FO];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${usHL(1,1,.06)}${traceV(CP('Iran'),'#ff4d4d',ease(clamp((t-5.2)/1,0,1)),1,.15)}</g>`;
 g+=countryNames(S,[['EE. UU.',[-98,34],32],['EUROPA',[12,50],26],['ÁFRICA',[15,18],28],['IRÁN',[54,31],30],['OCÉANO ATLÁNTICO',[-42,28],24]],clamp((t-2.0)/.5,0,1));
 const pts=routeS(S,RT,10);const u=ease(clamp((t-2.4)/3.6,0,1));
 if(u>0){g+=trailV(pts,u,'#ffd60a',5,'14 10',1);if(u<1){const [p]=headOf(pts,u);g+=icon('b2',p[0],p[1],1,.8);}}
 {const q=S(WH);g+=card(q[0],q[1],'WHITEMAN','BASE DE LOS B-2 · MISSOURI',t-.5,40,-70);}
 {const q=S(FO);g+=burstV(q[0],q[1],clamp((t-6.0)/.9,0,1),'#ff4d4d',90)+pinV(q[0],q[1],'FORDO',t-6.1,18,-18,26);}
 g+=secTitle(['B-2 SPIRIT','SOLO EXISTEN 19'],t-2.6);
 g+=stickerV(980,960,'MÁS DE 30 HORAS DE VUELO',t-6.4,48,-3);
 g+=stampV(1560,170,'JUNIO 2025',t-7.0,'#ff3b4a',-8,56);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/na_day.jpg']);
