// CUBA CIERRE - los que mas sufren: el pueblo cubano (noche, Cuba apagada, Florida iluminada)
regMap('night','assets/carib_night.jpg',[-100,45],[-55,0]);
const D=8;
const CU=CP('Cuba');
const K=[[0,-79.8,22.2,2.35],[8,-80.6,23.4,1.75]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let M='',OV='';
 M+=mapImg('night',1)+`<path d="${CU}" fill="#03050c" opacity="1"/>`+traceV(CU,'#ff3b4a',1,.55,0);
 let g=`<g transform="${camT(c)}">${M}</g>`+vignette();
 const cu=S([-79.4,21.6]);
 OV+=bigT(540,330,['LOS QUE MÁS SUFREN'],t-.3,[74],['#fff'])+tagV(540,440,['NO SON SUS LÍDERES'],t-1.3,46,'#9fc4ff');
 OV+=flagCirc(cu[0],cu[1]-200,58,'cu',t-2.7)+bigT(540,1480,['EL PUEBLO','CUBANO'],t-2.9,[100,100],['#ffd60a','#ffd60a']);
 OV+=stickerV(540,1720,'DÍAS ENTEROS A OSCURAS',t-4.9,50,-3);
 const fo=clamp((t-7.3)/.7,0,1);
 return g+OV+(fo>0?`<rect width="${Wd}" height="${Hd}" fill="#000" opacity="${fo}"/>`:'');});
whenReady(['assets/carib_night.jpg']);
