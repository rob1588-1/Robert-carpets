// SHORT Sarmat sn: EE. UU., China y Corea del Norte tienen los suyos -> tarjeta del video completo (7.6 s)
const D=7.6;
const K=[[0,18,35,.085],[7.6,18,35,.088]];
const CN=pathOf('China',.06,.05),KP=pathOf('North Korea',.03,.01);
const por=new Image();por.src='assets/portada_misiles.jpg';
setScene(t=>{const c=camX(K,t);const z=c.z;const S=ll=>scrXv(c,ll);
 let g=`<rect width="1080" height="1920" fill="#02060d"/><g transform="${camTXv(c)}">${worldX(z,[0])}${traceS(RUS,'#ff4d4d',1,1,.3)}${usHL(ease(clamp((t-.1)/.6,0,1)),1,.35)}${traceS(CN,'#ffd60a',ease(clamp((t-1.0)/.6,0,1)),1,.4)}${traceS(KP,'#ffd60a',ease(clamp((t-1.6)/.5,0,1)),1,.6)}</g>`+mapEdges(c);
 [['us',[-98,40],.1],['cn',[104,34],1.0],['kp',[127,40],1.6]].forEach(([f,ll,t0])=>{const q=S(ll);g+=flagCirc(q[0],q[1]-30,42,f,t-t0);});
 {const q=S([60,60]);g+=flagCirc(q[0],q[1]-20,34,'ru',1);}
 g+=bigTxt(420,'CADA UNO',96,'#fff',clamp((t-.1)/.3,0,1))+bigTxt(510,'TIENE LOS SUYOS',70,'#ffd60a',clamp((t-.1)/.3,0,1));
 const e=t-3.5;if(e>0){const a=clamp(e/.35,0,1),k=back(clamp(e/.5,0,1));
  g+=`<rect width="1080" height="1920" fill="#000" opacity="${.78*a}"/>`;
  g+=bigTxt(640,'VIDEO COMPLETO',96,'#fff',a)+bigTxt(720,'RUSIA · EE. UU. · CHINA · COREA',40,'#ffd60a',a);
  g+=`<g opacity="${a}" transform="translate(540,1000) scale(${.6+.4*k})"><rect x="-486" y="-276" width="972" height="552" fill="#ffd60a"/><image href="assets/portada_misiles.jpg" x="-480" y="-270" width="960" height="540"/>
   <circle r="70" fill="#000" fill-opacity=".6"/><path d="M-22,-38 L40,0 L-22,38Z" fill="#fff"/></g>`;
  g+=stickerV(540,1400,'YA EN EL CANAL',e-.6,60,0);}
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg','assets/portada_misiles.jpg']);
