// PORTADA RUSIA INVENCIBLE - texto en la zona central segura
const K=[[0,33,55,.72],[1,33,55,.72]];
setScene(t0=>{const t=5;const c=cam(K,1),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=baseEu(z,.38);
 M+=landTint('#eef6ff',.45)+landTint('#9cc6ff',.14,'multiply');
 M+=flagFill('Russia','ru',.5);
 M+=`<path d="${CP('Russia')}" fill="none" stroke="#ff4d4d" stroke-width="${6/z}"/>`;
 g+=`<g transform="${camT(c)}">${M}</g>`;
 // invasiones fallidas: flechas que se quiebran antes de Moscu
 const mo=S([37.62,55.75]);
 [[[2.35,48.86],[20,53.6],[31,55]],[[13.4,52.5],[24,53.5],[33,55.4]]].forEach((r,i)=>{const pts=routeS(S,r,12);g+=armyBand(pts,1,i?30:38,14,i?'#6b6f74':'#2f6bff',.95);});
 g+=fireV(mo[0],mo[1],3,1,.9)+snowV(3.3,.9,180);
 // banda central
 g+=`<rect y="560" width="1080" height="780" fill="#000" opacity=".5" filter="url(#bl14)"/>`;
 g+=stickerV(540,650,'NAPOLEÓN Y HITLER FRACASARON',5,44,0,'#ffd60a','#000');
 g+=bigT(540,870,['¿POR QUÉ NADIE','PUEDE CONQUISTAR','A RUSIA?'],5,[84,84,100],['#fff','#fff','#ffd60a']);
 g+=flagCirc(380,1240,64,'fr',5)+flagCirc(540,1240,64,'ru',5)+flagCirc(700,1240,64,'su',5);
 return g+vignette();});
whenReady(['assets/eurasia_day.jpg']);
