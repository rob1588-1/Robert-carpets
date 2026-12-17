// PORTADA CUBA - texto en la zona central segura
regMap('night','assets/carib_night.jpg',[-100,45],[-55,0]);
const CU=CP('Cuba'),USA=CP('United States of America');
const K=[[0,-80.6,24.6,1.9],[1,-80.6,24.6,1.9]];
setScene(t=>{const c=cam(K,1);const S=ll=>scr(c,ll);let M='';
 M+=mapImg('night',1)+`<path d="${CU}" fill="#03050c"/>`+traceV(USA,'#4d8dff',1,.8,0)+traceV(CU,'#ff3b4a',1,1,.12);
 let g=`<g transform="${camT(c)}">${M}</g>`+vignette()+`<rect y="560" width="${Wd}" height="760" fill="#000" opacity=".45" filter="url(#bl14)"/>`;
 g+=stickerV(540,640,'MADURO CAYÓ EN HORAS',5,56,-3,'#ff3b4a','#fff');
 g+=bigT(540,830,['¿POR QUÉ CUBA','SIGUE EN PIE?'],5,[112,112],['#fff','#ffd60a']);
 g+=flagCirc(250,1180,80,'us',5)+flagCirc(830,1180,80,'cu',5)+`<line x1="345" y1="1180" x2="735" y2="1180" stroke="#fff" stroke-width="6" stroke-dasharray="16 12"/>`+tagV(540,1150,['150 KM'],5,52,'#fff');
 return g;});
whenReady(['assets/carib_night.jpg']);
