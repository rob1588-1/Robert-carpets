// PORTADA CHINA Y JAPON - texto en la zona central segura
const K=[[0,126,33,.62],[1,126,33,.62]];
setScene(t0=>{const t=5;const c=cam(K,1),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=baseAsia(z,.38);
 M+=flagFill('China','cn',.55)+flagFill('Japan','jp',.75);
 M+=`<path d="${CP('China')}" fill="none" stroke="#ff4d4d" stroke-width="${5/z}"/><path d="${CP('Japan')}" fill="none" stroke="#ffffff" stroke-width="${5/z}"/>`;
 g+=`<g transform="${camT(c)}">${M}</g>`;
  // barcos actuales frente a frente (debajo de la banda)
 g+=fujianTop(330,1430,330,0,{flag:'cn',wake:1})+izumoTop(770,1530,290,180,{flag:'jp',wake:1});
 // banda central
 g+=`<rect y="560" width="1080" height="760" fill="#000" opacity=".5" filter="url(#bl14)"/>`;
 g+=stickerV(540,650,'1.000 AÑOS DE HISTORIA',5,50,0,'#ffd60a','#000');
 g+=bigT(540,870,['¿POR QUÉ CHINA','ODIA A JAPÓN?'],5,[104,104],['#fff','#ffd60a']);
 g+=flagCirc(420,1180,74,'cn',5)+flagCirc(660,1180,74,'jp',5);
 return g+vignette();});
whenReady(['assets/easia_day.jpg']);
