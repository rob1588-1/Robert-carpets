// KURILES PARTE 2 - Yalta; la URSS entra tarde; 15 de agosto rendicion; 18 de agosto desembarco; isla por isla; 17.000 japoneses; botes
regMap('asia','assets/asia_day.jpg',[95,68],[180,8]);regMap('day','assets/kuril_day.jpg',[128,62],[168,36]);
const D=29;const JPC='#3d8bff',RUC='#ff3b4a';
const inB=(b,w,s,e,n)=>b[0][0]>=w&&b[1][0]<=e&&b[0][1]>=s&&b[1][1]<=n;
const RUM=subPath('Russia',b=>!(b[0][0]>=141.3&&b[1][0]<=157.2&&b[0][1]>=43.2&&b[1][1]<=54.6));const CNP=CP('China');const JP=CP('Japan'),RU=CP('Russia');
const tint=(d,col,a)=>`<path d="${d}" fill="${col}" fill-opacity="${a}" stroke="none"/>`;
const fill=(d,col,a)=>a>0?`<path d="${d}" fill="${col}" fill-opacity="${.6*a}" stroke="${col}" stroke-width="3" stroke-opacity="${a}" vector-effect="non-scaling-stroke"/>`:'';
const SAK=subPath('Russia',b=>inB(b,141.3,45.7,145.0,54.6));const Y50=P([143,50])[1];
// islas una por una (orden de conquista: de noreste a suroeste)
const ISL=(()=>{const g=byName['Russia'].geometry;return g.coordinates.map(p=>({p,b:d3.geoBounds({type:'Polygon',coordinates:p})})).filter(o=>inB(o.b,145.0,43.2,157.2,51.0)).map(o=>({d:path({type:'Polygon',coordinates:o.p}),lon:(o.b[0][0]+o.b[1][0])/2}));})();
const T0=19.6,T1=23.2;const tIsl=lon=>T0+(157-lon)/12*(T1-T0);
const SUF=[[156.35,50.75],[155.6,50.3],[154.8,49.45],[152.0,46.97],[150.0,45.85],[147.9,45.0],[145.9,44.1],[146.75,43.8]];
const K=[[0,146.0,47.4,0.6],[5.2,146.0,47.4,0.66],[6.0,136.0,46.0,0.52],[9.6,136.0,46.0,0.55],[10.3,139.5,40.5,0.6],[13.8,139.5,40.5,0.63],[14.6,157.6,51.3,1.9],[19.0,157.0,50.95,2.2],[19.8,151.0,47.6,0.9],[23.2,149.0,46.4,1.0],[24.0,145.75,43.66,5.0],[29,145.65,43.62,5.4]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let M=styledMap('asia',1)+styledMap('day',1),OV='';
 M+=tint(RUM,'#c8102e',.55)+tint(JP,'#1e5bff',.55)+tint(CNP,'#d9a400',.5);
 M+=traceV(JP,JPC,ease(clamp((t-.3)/1,0,1)),.8,.1)+traceV(RU,RUC,ease(clamp((t-.5)/1.4,0,1)),.8,.04);
 // Sajalin: norte sovietico, sur japones hasta el 11 de agosto
 M+=fill(SAK,RUC,1);{const h=1-clamp((t-8.0)/1.2,0,1);M+=`<defs><clipPath id="s50"><rect x="0" y="${Y50}" width="20000" height="20000"/></clipPath></defs><g clip-path="url(#s50)">${fill(SAK,JPC,h)}${fill(SAK,RUC,1-h)}</g>`;}
 // Kuriles: japonesas, se vuelven rojas isla por isla
 ISL.forEach(o=>{const u=clamp((t-tIsl(o.lon))/.4,0,1);M+=fill(o.d,JPC,1-u)+fill(o.d,RUC,u);});
 // promesa de Yalta: las islas laten
 if(t>1.6&&t<5.6){const a=winE(t,1.6,5.6,.3,.4)*(.5+.5*Math.sin(t*7));M+=`<g opacity="${a}">`+ISL.map(o=>`<path d="${o.d}" fill="none" stroke="#ffd60a" stroke-width="6" vector-effect="non-scaling-stroke"/>`).join('')+`</g>`;}
 // 1945: Manchuria (Manchukuo) y Corea ocupadas por Japon
 if(t>5.4&&t<10.4){const a=winE(t,5.4,10.4,.4,.4),p0=P([118,53.6]),p1=P([135.5,40.3]);M+=`<defs><clipPath id="mk"><rect x="${p0[0]}" y="${p0[1]}" width="${p1[0]-p0[0]}" height="${p1[1]-p0[1]}"/></clipPath></defs><g opacity="${a}"><g clip-path="url(#mk)">${fill(CNP,JPC,.9)}</g>${fill(CP('North Korea'),JPC,.9)}${fill(CP('South Korea'),JPC,.9)}</g>`;}
 let ZP='';{const z=clamp((t-1.6)/.6,0,1)*(t>27.6?1-clamp((t-27.6)/.8,0,1):1);if(z>0)ZP=zapV(RUM,'#ff3b4a',t,z,26,.006,.012,1,c.z)+zapV(JP,'#5aa0ff',t,z,8,.02,.04,2,c.z)+(t>5.8&&t<10?zapV(CNP,'#ffd60a',t,z,10,.015,.03,3,c.z):'');}
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity=".55"/><g transform="${camT(c)}">${ZP}</g>`+vignette();
 const lab=(ll,n,col,fs=44)=>{const q=S(ll);return `<text x="${clamp(q[0],140,940)}" y="${clamp(q[1],560,1760)}" ${FF} font-size="${fs}" fill="${col}" text-anchor="middle" stroke="#000" stroke-width="6" paint-order="stroke" letter-spacing="5">${n}</text>`;};
 // nombres de paises (siempre)
 {const a=clamp((t-.5)/.5,0,1)*(t<14.4||t>19.6?1:0);if(a>0)OV+=`<g opacity="${a}">`+lab([134,57.5],'URSS',RUC)+(t<23.8?lab([142.9,43.2],'JAPÓN',JPC):'')+(t>5.8&&t<10?lab([112.5,37.5],'CHINA','#ffd60a',40):'')+`</g>`;}
 // ===== 1. YALTA =====
 if(t<5.6){const e=t,o=1-clamp((t-5.2)/.4,0,1);OV+=`<g opacity="${o}"><rect y="210" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/>`+tagV(540,290,['FEBRERO DE 1945'],e-.1,40,'#ffd60a')+bigT(540,400,['YALTA'],e-.2,[110],['#fff']);
  OV+=flagCirc(330,660,60,'us',e-.6)+flagCirc(540,640,60,'gb',e-.75)+flagCirc(750,660,60,'su',e-.9)+tagV(540,760,['LOS ALIADOS'],e-1.1,34,'#fff');
  const q=S([151.5,47.6]);OV+=trailV(bez([750,720],[900,900],[q[0],q[1]-30],40),ease(clamp((e-1.8)/.8,0,1)),'#ffd60a',6,'16 12');
  OV+=stickerV(540,1640,'LAS ISLAS, PARA STALIN',e-2.4,54,0)+`</g>`;}
 // ===== 2. LA URSS ENTRA A LA GUERRA =====
 if(t>5.6&&t<10.2){const e=t-5.6,o=winE(t,5.6,10.2,.3,.35);OV+=`<g opacity="${o}">`;
  const AR=[[[117.0,49.5],[124.5,45.8]],[[127.5,50.5],[126.5,46.2]],[[133.0,46.5],[129.2,44.8]],[[131.5,43.8],[129.5,43.0]],[[142.6,51.0],[142.7,47.4]]];
  AR.forEach(([A,B],i)=>{const a=S(A),b=S(B);const u=ease(clamp((e-.5-i*.18)/1.1,0,1));if(u<=0)return;const pts=bez(a,[(a[0]+b[0])/2+20,(a[1]+b[1])/2-20],b,30);OV+=trailV(pts,u,'#ff3b4a',9,'',1);const [hp,ha]=headOf(pts,u);OV+=`<g transform="translate(${hp[0]},${hp[1]}) rotate(${ha})"><path d="M14 0 L-12 -13 L-6 0 L-12 13Z" fill="#ff3b4a" stroke="#000" stroke-width="2"/></g>`;});
  OV+=lab([124.5,48.6],'MANCHURIA','#fff',32)+`<g opacity="${clamp((e-.3)/.3,0,1)}">`+lab([124.5,47.4],'OCUPADA POR JAPÓN','#9ec8ff',24)+`</g>`+lab([127.6,39.6],'COREA','#fff',26);
  AR.forEach(([A,B],i)=>{const q=S(B);const hit=e-.5-i*.18-1.1;OV+=`<g opacity="${1-clamp(hit/.4,0,1)}">`+flagCirc(q[0],q[1],24,'jp',e-.2)+`</g>`+(hit>0&&hit<1?burstV(q[0],q[1],hit,'#ffb347',55):'');});
  OV+=`<rect y="210" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/>`+tagV(540,290,['8 DE AGOSTO DE 1945'],e-.1,40,'#ffd60a')+bigT(540,400,['LA URSS ATACA'],e-.2,[84],['#ff3b4a']);
  OV+=flagCirc(230,640,56,'su',e-.4)+stickerV(540,1620,'ENTRÓ TARDE, PERO ENTRÓ',e-2.2,50,0)+`</g>`;}
 // ===== 3. 15 DE AGOSTO: RENDICION =====
 if(t>10.0&&t<14.6){const e=t-10.0,o=winE(t,10.0,14.6,.3,.4);OV+=`<g opacity="${o}">`;
  const q=S([138.5,36.5]);OV+=flagCirc(q[0],q[1],80,'jp',e-.3);
  OV+=`<rect y="210" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/>`+tagV(540,290,['15 DE AGOSTO DE 1945'],e-.1,40,'#ffd60a')+bigT(540,400,['JAPÓN SE RINDE'],e-.2,[84],['#fff']);
  OV+=stampV(540,1560,'FIN DE LA GUERRA',e-1.0,'#3dff8b',0,56)+tagV(540,1700,['EL MUNDO CELEBRA'],e-1.6,40,'#fff');
  const w=clamp((e-3.6)/.6,0,1);OV+=`<rect width="${Wd}" height="${Hd}" fill="#000" opacity="${.5*w}"/>`+bigT(540,980,['PERO…'],e-3.7,[110],['#ffd60a'])+`</g>`;}
 // ===== 4. 18 DE AGOSTO: DESEMBARCO EN SHUMSHU =====
 if(t>14.4&&t<19.8){const e=t-14.4,o=winE(t,14.4,19.8,.3,.4);OV+=`<g opacity="${o}">`;
  const R0=[159.6,51.9],RM=[158.0,50.55],RB=[156.55,50.78];
  for(let i=0;i<5;i++){const off=[[0,0],[.45,-.25],[-.4,.25],[.85,-.45],[-.8,.5]][i];const u=ease(clamp((e-.2-i*.12)/2.8,0,1));
   const pts=bez(S([R0[0]+off[0],R0[1]+off[1]]),S([RM[0]+off[0],RM[1]+off[1]]),S([RB[0]+off[0]*.35,RB[1]+off[1]*.35]),40);const k=Math.min(pts.length-1,Math.round(u*(pts.length-1)));const a=pts[Math.max(0,k-1)],b=pts[Math.max(1,k)];const ang=Math.atan2(-(b[1]-a[1]),b[0]-a[0])*180/Math.PI;
   OV+=i<2?warship45Top(pts[k][0],pts[k][1],i==0?240:200,ang,t,{flag:'su',moving:u<1?1:0,seed:i+3}):landingTop(pts[k][0],pts[k][1],95,ang,t,{flag:'su',seed:i+7});}
  const sh=S([156.35,50.72]);for(let i=0;i<6;i++){const k=(e-2.6-i*.3);if(k>0&&k<1)OV+=burstV(sh[0]+[-40,30,-10,50,-60,10][i],sh[1]+[-20,10,30,-30,20,-5][i],k,'#ffb347',70);}
  OV+=tagV(sh[0]-30,sh[1]+150,['SHUMSHU'],e-2.4,36,'#fff');
  OV+=`<rect y="210" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/>`+tagV(540,290,['18 DE AGOSTO DE 1945'],e-.1,40,'#ffd60a')+bigT(540,400,['3 DÍAS DESPUÉS'],e-.2,[84],['#fff']);
  OV+=stickerV(540,1680,'DESEMBARCO SOVIÉTICO',e-1.4,52,0)+`</g>`;}
 // ===== 5. ISLA POR ISLA =====
 if(t>19.6&&t<24.2){const e=t-19.6,o=winE(t,19.6,24.2,.3,.35);OV+=`<g opacity="${o}">`;
  SUF.forEach((ll,i)=>{const q=S(ll);const ti=tIsl(ll[0])-19.6;OV+=flagCirc(q[0],q[1],26,'su',e-ti);});
  OV+=`<rect y="210" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/>`+bigT(540,370,['ISLA POR ISLA'],e-.1,[92],['#ff3b4a']);
  const h=S([142.9,43.4]);OV+=lab([142.9,43.4],'JAPÓN',JPC)+stickerV(540,1640,'A UN PASO DE JAPÓN',e-2.8,54,0)+`</g>`;}
 // ===== 6. 17.000 JAPONESES Y LOS BOTES =====
 if(t>23.8){const e=t-23.8,o=clamp(e/.3,0,1);OV+=`<g opacity="${o}">`;
  const BT=[[[146.15,43.88],[145.3,43.58]],[[146.7,43.72],[145.65,43.33]],[[145.95,44.2],[145.2,43.85]],[[146.35,43.5],[145.8,43.26]]];
  BT.forEach(([A,B],i)=>{const u=clamp((e-.4-i*.5)/4.6,0,1);if(u<=0)return;const a=S(A),b=S(B);const p=[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];const ang=Math.atan2(-(b[1]-a[1]),b[0]-a[0])*180/Math.PI;OV+=boatTop(p[0],p[1],105,ang,t,{seed:i+1});});
  OV+=lab([145.0,43.45],'HOKKAIDO',JPC,40);
  OV+=`<rect y="210" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/>`+bigT(540,370,['17.000 JAPONESES'],e-.1,[80],['#fff'])+tagV(540,460,['LO PERDIERON TODO'],e-.6,46,'#ffd60a');
  OV+=stickerV(540,1640,'HUYERON EN BOTES',e-1.8,54,0);
  const dk=clamp((e-3.6)/1.0,0,1);OV+=`<rect width="${Wd}" height="${Hd}" fill="#000" opacity="${.6*dk}"/>`+bigT(540,1000,['PARA SIEMPRE'],e-3.9,[100],['#fff'])+`</g>`;}
 return g+OV;});
whenReady(['assets/kuril_day.jpg','assets/asia_day.jpg']);
