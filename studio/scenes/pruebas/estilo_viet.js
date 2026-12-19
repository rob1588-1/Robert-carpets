// estilo del video de Vietnam aplicado a las Kuriles: duotono azul claro, relieve, relleno neon, rayado, titulo de contorno
regMap('asia','assets/asia_day.jpg',[95,68],[180,8]);regMap('day','assets/kuril_day.jpg',[128,62],[168,36]);
const D=3;const RUM=subPath('Russia',b=>!(b[0][0]>=141.3&&b[1][0]<=157.2&&b[0][1]>=43.2&&b[1][1]<=54.6));const JP=CP('Japan');
const inB=(b,w,s,e,n)=>b[0][0]>=w&&b[1][0]<=e&&b[0][1]>=s&&b[1][1]<=n;const KUR=subPath('Russia',b=>inB(b,145.0,43.2,157.2,51.0));const SAK=subPath('Russia',b=>inB(b,141.3,45.7,145.0,54.6));
setScene(t=>{const st=Math.round(t);const c=cam([[0,147.5,47.2,0.85],[3,147.5,47.2,0.85]],0);const S=ll=>scr(c,ll);
 const hatch=(id,col)=>`<pattern id="${id}" patternUnits="userSpaceOnUse" width="${26/c.z}" height="${26/c.z}" patternTransform="rotate(45)"><rect width="${11/c.z}" height="${26/c.z}" fill="${col}" opacity=".85"/></pattern>`;
 const vf=`<filter id="vSea" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .55 .15 0 0 .3 .55 .15 0 0 .3 .55 .15 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues="0.10 0.22 0.42 0.70"/><feFuncG type="table" tableValues="0.26 0.42 0.62 0.85"/><feFuncB type="table" tableValues="0.45 0.62 0.80 0.95"/></feComponentTransfer></filter><filter id="vLand" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .55 .15 0 0 .3 .55 .15 0 0 .3 .55 .15 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues="0.05 0.14 0.32 0.62"/><feFuncG type="table" tableValues="0.12 0.28 0.50 0.80"/><feFuncB type="table" tableValues="0.25 0.45 0.70 0.95"/></feComponentTransfer></filter>`;
 const vmap=k=>{const m=MAPS[k];if(!m.land)m.land=landPath(...m.ll);return `<defs><clipPath id="vl_${k}"><path d="${m.land}"/></clipPath></defs>${mapImg(k,1,'filter="url(#vSea)"')}<g clip-path="url(#vl_${k})">${mapImg(k,1,'filter="url(#vLand)"')}</g>`;};
 let M=`<defs>${hatch('hj','#6f8cff')}${vf}</defs>`+vmap('asia')+vmap('day');
 if(st==1){M+=`<path d="${KUR}" fill="#ff2d55" fill-opacity=".55"/>`+traceV(KUR,'#ff3b5c',1,1,0)+`<path d="${JP}" fill="url(#hj)"/>`+traceV(JP,'#7fe8ff',1,1,0)+traceV(RUM,'#ff3b5c',1,.7,0);}
 if(st==2){M+=`<path d="${JP}" fill="url(#hj)"/><path d="${KUR}" fill="url(#hj)"/><path d="${SAK}" fill="url(#hj)" clip-path="url(#s50)"/>`+traceV(JP,'#7fe8ff',1,1,0)+traceV(KUR,'#7fe8ff',1,1,0)+traceV(RUM,'#ff3b5c',1,.7,0)+`<defs><clipPath id="s50"><rect x="0" y="${P([143,50])[1]}" width="20000" height="20000"/></clipPath></defs>`;}
 let g=`<g transform="${camT(c)}">${M}</g>`+vignette();
 if(st==1){const r=S([134.5,56.5]),j=S([138.6,38.6]),k=S([155.5,46]);
  g+=flagCirc(230,600,62,'ru',2)+`<text x="230" y="710" ${FF} font-size="46" text-anchor="middle" fill="#ff3b5c" stroke="#000" stroke-width="7" paint-order="stroke">RUSIA</text>`;
  g+=flagCirc(250,1250,62,'jp',2)+`<text x="250" y="1360" ${FF} font-size="46" text-anchor="middle" fill="#7fe8ff" stroke="#000" stroke-width="7" paint-order="stroke">JAPÓN</text>`;
  const a=S([151.5,47.6]);g+=`<circle cx="${a[0]}" cy="${a[1]}" r="14" fill="#fff" stroke="#000" stroke-width="3"/><circle cx="${a[0]}" cy="${a[1]}" r="30" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`;
  g+=stickerV(540,1500,'ISLAS KURILES',2,64,0);
  g+=`<text x="540" y="1700" ${FF} font-size="150" font-style="italic" text-anchor="middle" fill="none" stroke="#7fe8ff" stroke-width="4" letter-spacing="6" opacity=".9">KURILES</text>`;}
 if(st==2){g+=stickerV(540,330,'1905 · JAPÓN DOMINA',2,64,0);const q=S([150.5,47.2]);g+=`<text x="${q[0]}" y="${q[1]+120}" ${FF} font-size="40" text-anchor="middle" fill="#fff" stroke="#000" stroke-width="7" paint-order="stroke">TERRITORIO JAPONÉS</text>`;
  g+=`<text x="540" y="1700" ${FF} font-size="150" font-style="italic" text-anchor="middle" fill="none" stroke="#7fe8ff" stroke-width="4" letter-spacing="6" opacity=".9">KURILES</text>`;}
 return g;});
whenReady(['assets/kuril_day.jpg','assets/asia_day.jpg']);
