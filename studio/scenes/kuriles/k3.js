// KURILES PARTE 3 - 1951 paz sin Moscu; 1956 el trato de las 2 islas; Japon quiere 4; nadie cedio; murieron sin volver; siguen rusas; sin tratado de paz
regMap('asia','assets/asia_day.jpg',[95,68],[180,8]);regMap('day','assets/kuril_day.jpg',[128,62],[168,36]);regMap('asian','assets/asia_night.jpg',[95,68],[180,8]);regMap('night','assets/kuril_night.jpg',[128,62],[168,36]);
const D=30;const JPC='#3d8bff',RUC='#ff3b4a';
const inB=(b,w,s,e,n)=>b[0][0]>=w&&b[1][0]<=e&&b[0][1]>=s&&b[1][1]<=n;
const RUM=subPath('Russia',b=>!(b[0][0]>=141.3&&b[1][0]<=157.2&&b[0][1]>=43.2&&b[1][1]<=54.6));const CNP=CP('China');const JP=CP('Japan');
const tint=(d,col,a)=>`<path d="${d}" fill="${col}" fill-opacity="${a}" stroke="none"/>`;
const fill=(d,col,a,w=3)=>a>0?`<path d="${d}" fill="${col}" fill-opacity="${.6*a}" stroke="${col}" stroke-width="${w}" stroke-opacity="${a}" vector-effect="non-scaling-stroke"/>`:'';
const SAK=subPath('Russia',b=>inB(b,141.3,45.7,145.0,54.6));const KUR=subPath('Russia',b=>inB(b,145.0,43.2,157.2,51.0));
const ITU=subPath('Russia',b=>inB(b,146.8,44.3,149.0,45.7)),KUN=subPath('Russia',b=>inB(b,145.3,43.6,146.6,44.6)),SHI=subPath('Russia',b=>inB(b,146.55,43.68,147.0,43.9)),HAB=subPath('Russia',b=>inB(b,145.8,43.35,146.45,43.68));
const NM=[['ITURUP',[147.9,45.0],ITU],['KUNASHIR',[145.95,44.1],KUN],['SHIKOTAN',[146.75,43.79],SHI],['HABOMAI',[146.1,43.52],HAB]];
const K=[[0,141.0,43.5,0.5],[7.0,141.0,43.5,0.54],[7.9,146.6,44.2,2.1],[16.4,146.6,44.2,2.2],[17.2,147.2,45.2,1.15],[21.6,147.2,45.2,1.2],[22.3,148.0,46.6,0.85],[25.8,148.0,46.6,0.88],[26.6,142.0,45.0,0.5],[30,142.0,45.0,0.46]];
const RS=rng(9);const SNOW=[];for(let i=0;i<70;i++)SNOW.push([RS()*1080,RS()*1920,1.5+RS()*3.5,20+RS()*40,RS()*6]);
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const nt=winE(t,16.6,22.4,.8,.8);
 let M=styledMap('asia',1)+styledMap('day',1)+(nt>0?`<g opacity="${nt}">${styledMap('asian',1)}${styledMap('night',1)}</g>`:''),OV='';
 M+=tint(RUM,'#c8102e',.55)+tint(JP,'#1e5bff',.55)+tint(CNP,'#d9a400',.5)+fill(SAK,RUC,1)+fill(KUR,RUC,1);
 M+=traceV(JP,JPC,ease(clamp((t-.2)/1,0,1)),.8,.1)+traceV(CP('Russia'),RUC,ease(clamp((t-.4)/1.4,0,1)),.8,.04);
 // 1956: Shikotan y Habomai brillan (oferta); 13.0: las cuatro
 if(t>8.6&&t<16.6){const a=winE(t,8.6,16.6,.4,.4),p=.6+.4*Math.sin(t*6);M+=`<g opacity="${a*p}">`+fill(SHI,'#ffd60a',1,5)+fill(HAB,'#ffd60a',1,5)+(t>12.8?fill(ITU,'#ffd60a',clamp((t-12.8)/.4,0,1),5)+fill(KUN,'#ffd60a',clamp((t-13.0)/.4,0,1),5):'')+`</g>`;}
 let ZP='';{const z=clamp((t-1.4)/.6,0,1)*(t>28.6?1-clamp((t-28.6)/.8,0,1):1);if(z>0)ZP=zapV(RUM,'#ff3b4a',t,z,26,.006,.012,1,c.z)+zapV(JP,'#5aa0ff',t,z,8,.02,.04,2,c.z)+(t<7.6||t>26.4?zapV(CNP,'#ffd60a',t,z,10,.015,.03,3,c.z):'');}
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity=".55"/><g transform="${camT(c)}">${ZP}</g>`+vignette();
 const lab=(ll,n,col,fs=44)=>{const q=S(ll);return `<text x="${clamp(q[0],140,940)}" y="${clamp(q[1],560,1760)}" ${FF} font-size="${fs}" fill="${col}" text-anchor="middle" stroke="#000" stroke-width="6" paint-order="stroke" letter-spacing="5">${n}</text>`;};
 // nombres de paises
 {const a=clamp((t-.4)/.5,0,1);const rn=t<23.2?'URSS':'RUSIA';OV+=`<g opacity="${a}">`+lab([134,57.5],rn,RUC)+lab([142.9,43.2],'JAPÓN',JPC)+((t<7.6||t>26.4)?lab([125.5,45.0],'CHINA','#ffd60a',40):'')+`</g>`;}
 // nieve en la escena nocturna
 if(nt>0){SNOW.forEach(([x,y,r,v,ph])=>{const yy=(y+t*v*3)%1920,xx=x+Math.sin(t*.8+ph)*20;g+=`<circle cx="${xx}" cy="${yy}" r="${r}" fill="#fff" opacity="${.5*nt}"/>`;});}
 // ===== 1. 1951: LA PAZ CON CASI TODO EL MUNDO =====
 if(t<7.8){const e=t,o=1-clamp((t-7.4)/.4,0,1);OV+=`<g opacity="${o}"><rect y="210" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/>`+tagV(540,290,['SAN FRANCISCO · 1951'],e-.1,40,'#ffd60a')+bigT(540,400,['JAPÓN FIRMA LA PAZ'],e-.2,[76],['#fff']);
  const jq=S([138.5,36.5]);OV+=flagCirc(540,1290,74,'jp',e-.5);
  const FS=['us','gb','mx','cu','ve','sa'];FS.forEach((f,i)=>{const a=(-90+i*60)*Math.PI/180;OV+=flagCirc(540+Math.cos(a)*190,1290+Math.sin(a)*190,44,f,e-.9-i*.12);});
  OV+=tagV(540,1560,['48 PAÍSES FIRMAN'],e-1.8,44,'#3dff8b');
  OV+=flagCirc(860,760,60,'su',e-3.0);if(e>3.4)OV+=`<g opacity="${clamp((e-3.4)/.2,0,1)}"><line x1="815" y1="715" x2="905" y2="805" stroke="#ff3b4a" stroke-width="12"/><line x1="905" y1="715" x2="815" y2="805" stroke="#ff3b4a" stroke-width="12"/></g>`;
  OV+=stampV(540,1720,'MOSCÚ SE NEGÓ',e-3.6,'#ff3b4a',-6,60)+`</g>`;}
 // ===== 2. 1956: EL TRATO =====
 if(t>7.6&&t<13.0){const e=t-7.6,o=winE(t,7.6,13.0,.3,.3);OV+=`<g opacity="${o}">`;
  NM.forEach(([n,ll],i)=>{const q=S(ll);OV+=tagV(q[0]+(i==1?-40:i==3?-30:0),q[1]+(i==2?60:i==3?70:-30),[n],e-.6-i*.12,30,i>=2?'#ffd60a':'#fff',i==1||i==3?'end':'middle');});
  const a=S([146.4,43.6]),b=S([145.3,43.3]);const u=ease(clamp((e-1.8)/.8,0,1));const pts=bez(a,[(a[0]+b[0])/2,a[1]+120],b,30);OV+=trailV(pts,u,'#ffd60a',7,'14 10');
  OV+=`<rect y="210" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/>`+tagV(540,290,['1956 · EL TRATO'],e-.1,40,'#ffd60a')+bigT(540,400,['2 ISLAS DE VUELTA'],e-.2,[80],['#fff']);
  OV+=stickerV(540,1640,'SOLO CON UN TRATADO DE PAZ',e-2.6,46,-3)+`</g>`;}
 // ===== 3. JAPON QUERIA LAS 4 / NADIE CEDIO =====
 if(t>12.8&&t<16.8){const e=t-12.8,o=winE(t,12.8,16.8,.3,.35);OV+=`<g opacity="${o}">`;
  NM.forEach(([n,ll],i)=>{const q=S(ll);OV+=`<g opacity="${clamp((e-.2-i*.15)/.2,0,1)}"><circle cx="${q[0]}" cy="${q[1]}" r="30" fill="#ffd60a" stroke="#000" stroke-width="4"/><text x="${q[0]}" y="${q[1]+12}" ${FF} font-size="34" text-anchor="middle" fill="#000">${i+1}</text></g>`;});
  OV+=`<rect y="210" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/>`+bigT(540,370,['JAPÓN QUERÍA LAS 4'],e-.1,[74],['#3d8bff']);
  const k=ease(clamp((e-1.5)/.5,0,1));OV+=flagCirc(lerp(-80,250,k),1560,70,'jp',e-1.5)+flagCirc(lerp(1160,830,k),1560,70,'su',e-1.5);
  OV+=stampV(540,1400,'NADIE CEDIÓ',e-2.1,'#ffd60a',-4,54)+`</g>`;}
 // ===== 4. MURIERON SIN VOLVER: LOS AÑOS PASAN =====
 if(t>16.6&&t<22.6){const e=t-16.6,o=winE(t,16.6,22.6,.4,.4);OV+=`<g opacity="${o}">`;
  const yr=Math.round(lerp(1956,2026,ease(clamp((e-.8)/4.2,0,1))));
  OV+=`<text x="540" y="1050" ${FF} font-size="150" text-anchor="middle" fill="#fff" opacity=".9" stroke="#000" stroke-width="8" paint-order="stroke">${yr}</text>`;
  const h=S([145.2,43.45]),q=S([146.0,44.0]);const u=clamp((e-.6)/2.0,0,1);const pts=bez(h,[(h[0]+q[0])/2-60,(h[1]+q[1])/2],q,30);OV+=trailV(pts,u*.75,'#9ec8ff',5,'8 10',0);
  OV+=`<rect y="210" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/>`+bigT(540,370,['NUNCA VOLVIERON'],e-.1,[80],['#fff'])+tagV(540,460,['A VIVIR EN SU TIERRA'],e-.5,42,'#ffd60a')+`</g>`;}
 // ===== 5. SIGUEN EN MANOS RUSAS =====
 if(t>22.2&&t<26.8){const e=t-22.2,o=winE(t,22.2,26.8,.3,.35);OV+=`<g opacity="${o}">`;
  [[147.9,45.0],[145.95,44.1],[146.75,43.79],[150.0,45.85],[152.0,46.97],[154.8,49.45]].forEach((ll,i)=>{const q=S(ll);OV+=flagCirc(q[0],q[1],30,'ru',e-.5-i*.12);});
  OV+=`<rect y="210" width="${Wd}" height="300" fill="#000" opacity="${.5*clamp(e/.3,0,1)}"/>`+tagV(540,290,['HOY'],e-.1,44,'#ffd60a')+bigT(540,400,['SIGUEN SIENDO RUSAS'],e-.2,[72],['#ff3b4a'])+stickerV(540,1640,'MÁS DE 80 AÑOS',e-1.4,54,-3)+`</g>`;}
 // ===== 6. LA GUERRA NO TERMINA EN EL PAPEL =====
 if(t>26.4){const e=t-26.4,o=clamp(e/.3,0,1);OV+=`<g opacity="${o}"><rect width="${Wd}" height="${Hd}" fill="#000" opacity="${.35*o}"/>`;
  const k=back(clamp((e-.3)/.5,0,1));OV+=`<g transform="translate(540,1080) scale(${k}) rotate(-3)"><rect x="-230" y="-290" width="460" height="580" fill="#000" opacity=".5" transform="translate(12,16)" filter="url(#bl14)"/><rect x="-230" y="-290" width="460" height="580" fill="#efe6cf" stroke="#b9a77d" stroke-width="4"/>
   <text y="-200" ${FF} font-size="40" text-anchor="middle" fill="#2a2418">TRATADO DE PAZ</text><text y="-150" ${FF} font-size="28" text-anchor="middle" fill="#5a4e36">JAPÓN · RUSIA</text>`+[0,1,2,3,4,5].map(i=>`<rect x="-180" y="${-100+i*38}" width="${360-(i%2)*60}" height="10" fill="#c9bb98"/>`).join('')+
   `<line x1="-190" y1="190" x2="-30" y2="190" stroke="#5a4e36" stroke-width="3"/><line x1="30" y1="190" x2="190" y2="190" stroke="#5a4e36" stroke-width="3"/><g transform="translate(-110,150)">${FL.jp(40,26)}</g><g transform="translate(90,150)">${FL.ru(40,26)}</g></g>`;
  OV+=stampV(540,1240,'SIN FIRMAR',e-1.2,'#ff3b4a',-12,72);
  OV+=`<rect y="230" width="${Wd}" height="320" fill="#000" opacity="${.55*clamp(e/.3,0,1)}"/>`+bigT(540,360,['LA GUERRA MÁS GRANDE'],e-.2,[64],['#fff'])+tagV(540,460,['AÚN NO TERMINA EN EL PAPEL'],e-.7,44,'#ffd60a');
  const f=clamp((e-3.0)/.6,0,1);OV+=`<rect width="${Wd}" height="${Hd}" fill="#000" opacity="${f}"/></g>`;}
 return g+OV;});
whenReady(['assets/kuril_day.jpg','assets/asia_day.jpg','assets/kuril_night.jpg','assets/asia_night.jpg']);
