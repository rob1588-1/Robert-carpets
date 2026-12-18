regMap('day','assets/eeu_day.jpg',[20,62],[60,40]);
const K=[[0,36,51.5,1.38],[1,36,51.5,1.38]];
setScene(t=>{const c=cam(K,0);let M=styledMap('day',1)+traceV(CP('Ukraine'),'#ffd60a',1,1,.08)+traceV(CP('Russia'),'#ff3b4a',1,.7,.04);
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity=".3"/>`+vignette();
 g+=tagV(540,250,['LOS DRONES DEL VIDEO'],1,56,'#fff');
 g+=fpvTop(540,640,470,-90,t)+tagV(540,1000,['DRON FPV CON OJIVA'],1,48,'#ffd60a')+tagV(540,1060,['(OPERACIÓN TELARAÑA Y FRENTE)'],1,30,'#fff');
 g+=shahedTop(540,1400,400,-90,t,{})+tagV(540,1770,['SHAHED-136 / GERAN-2'],1,48,'#ffd60a');
 return g;});
whenReady(['assets/eeu_day.jpg']);
