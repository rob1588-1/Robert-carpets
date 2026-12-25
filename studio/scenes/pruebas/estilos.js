// muestra de estilos de mapa: t=1..6 elige el estilo
regMap('asia','assets/asia_day.jpg',[95,68],[180,8]);regMap('day','assets/kuril_day.jpg',[128,62],[168,36]);regMap('asian','assets/asia_night.jpg',[95,68],[180,8]);regMap('night','assets/kuril_night.jpg',[128,62],[168,36]);
const D=7;const RUM=subPath('Russia',b=>!(b[0][0]>=141.3&&b[1][0]<=157.2&&b[0][1]>=43.2&&b[1][1]<=54.6));const CNP=CP('China'),JP=CP('Japan'),RU=CP('Russia'),KN=CP('North Korea'),KS=CP('South Korea');
const tint=(d,col,a)=>`<path d="${d}" fill="${col}" fill-opacity="${a}"/>`;
const NAMES=['','1 · ACTUAL (AZUL + PAÍSES)','2 · SATÉLITE NATURAL','3 · NOCTURNO (LUCES)','4 · AZUL CLÁSICO','5 · SATÉLITE + PAÍSES','6 · ANTIGUO (HISTORIA)'];
setScene(t=>{const st=Math.round(t);const c=cam([[0,142.5,45.5,0.62],[7,142.5,45.5,0.62]],0);const S=ll=>scr(c,ll);
 const raw=(k,f='')=>mapImg(k,1,f);let M='',post='',bc={jp:'#3d8bff',ru:'#ff3b4a',cn:'#ffd60a'},lc=bc;
 const bord=(o=1)=>traceV(JP,bc.jp,1,o,0)+traceV(RU,bc.ru,1,o,0)+traceV(CNP,bc.cn,1,o,0)+traceV(KN,'#c8d6ea',1,o,0)+traceV(KS,'#c8d6ea',1,o,0);
 if(st==1){M=styledMap('asia')+styledMap('day')+tint(RUM,'#c8102e',.55)+tint(JP,'#1e5bff',.55)+tint(CNP,'#d9a400',.5)+bord();post=`<rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity=".55"/>`;}
 if(st==2){M=raw('asia')+raw('day')+bord();post=`<rect width="${Wd}" height="${Hd}" fill="#000" opacity=".15"/>`;}
 if(st==3){M=raw('asian')+raw('night')+bord(.9);}
 if(st==4){M=styledMap('asia')+styledMap('day')+bord();}
 if(st==5){M=raw('asia')+raw('day')+tint(RUM,'#c8102e',.35)+tint(JP,'#1e5bff',.4)+tint(CNP,'#e0b000',.32)+bord();post=`<rect width="${Wd}" height="${Hd}" fill="#000" opacity=".12"/>`;}
 if(st==6){bc={jp:'#7a1f12',ru:'#2b2b2b',cn:'#6b4a12'};lc={jp:'#7a1f12',ru:'#2b2b2b',cn:'#6b4a12'};
  M=`<defs><filter id="sep" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .55 .15 0 0 .3 .55 .15 0 0 .3 .55 .15 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues="0.30 0.62 0.86 0.96"/><feFuncG type="table" tableValues="0.22 0.50 0.76 0.90"/><feFuncB type="table" tableValues="0.14 0.34 0.58 0.78"/></feComponentTransfer></filter></defs>`+raw('asia','filter="url(#sep)"')+raw('day','filter="url(#sep)"')+tint(RUM,'#8a2a1a',.18)+tint(JP,'#b03a22',.22)+tint(CNP,'#a07a20',.18)+
   [JP,RU,CNP,KN,KS].map((d,i)=>`<path d="${d}" fill="none" stroke="${['#7a1f12','#3a2a1a','#6b4a12','#4a3a2a','#4a3a2a'][i]}" stroke-width="3" vector-effect="non-scaling-stroke"/><path d="${d}" fill="none" stroke="${['#7a1f12','#3a2a1a','#6b4a12','#4a3a2a','#4a3a2a'][i]}" stroke-width="9" opacity=".25" vector-effect="non-scaling-stroke"/>`).join('');
  post=`<rect width="${Wd}" height="${Hd}" fill="#5a3a1a" opacity=".12"/>`;}
 let g=`<g transform="${camT(c)}">${M}</g>${post}`+vignette();
 const L=(ll,n,col)=>{const q=S(ll);return `<text x="${q[0]}" y="${q[1]}" ${FF} font-size="44" fill="${col}" text-anchor="middle" stroke="${st==6?'#f3e6c8':'#000'}" stroke-width="6" paint-order="stroke" letter-spacing="5">${n}</text>`;};
 g+=L([134,56],'RUSIA',st==6?'#2b2b2b':'#ff3b4a')+L([140.2,38.5],'JAPÓN',st==6?'#7a1f12':'#5aa0ff')+L([127.5,45.5],'CHINA',st==6?'#6b4a12':'#ffd60a');
 g+=`<rect y="1700" width="${Wd}" height="140" fill="#000" opacity=".6"/><text x="540" y="1790" ${FF} font-size="54" text-anchor="middle" fill="#fff">${NAMES[st]}</text>`;
 return g;});
whenReady(['assets/kuril_day.jpg','assets/asia_day.jpg','assets/kuril_night.jpg','assets/asia_night.jpg']);
