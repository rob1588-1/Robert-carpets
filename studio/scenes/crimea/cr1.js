// CRIMEA parte 1: 300 anos de miedo -> hoy no quiere perderla -> de quien fue: griegos, romanos/godos/hunos/bizantinos, 988 bautizo de Vladimiro, mongoles y tartaros
regMap('bsea','assets/bsea_day.jpg',[18,62],[50,34]);
const D=30;
// Crimea: en este mapa base es un poligono aparte (sin anexion implicita: solo se usa el contorno)
const CRP=subPath('Russia',b=>b[0][0]>32&&b[1][0]<37&&b[0][1]>44&&b[1][1]<46.6);
const CA=P([32.4,46.3]),CB=P([36.7,44.3]);
const BDN=['Russia','Ukraine','Belarus','Moldova','Romania','Bulgaria','Turkey','Greece','Georgia','Poland','Lithuania','Latvia','Estonia','Finland','Serbia','Macedonia','North Macedonia','Albania','Armenia','Azerbaijan','Kazakhstan','Hungary','Slovakia','Cyprus','Syria','Iraq','Iran','Bosnia and Herz.','Montenegro','Kosovo','Croatia','Austria','Czechia','Slovenia','Italy'].filter(n=>byName[n]);
const BD=BDN.map(n=>CP(n)).join(' ');
// colores claros por pais (dejan ver el relieve); Crimea va aparte, sin color
const CCOL={Russia:'#ff8a80',Ukraine:'#fff176',Belarus:'#a5d6a7',Moldova:'#f48fb1',Romania:'#ce93d8',Bulgaria:'#80cbc4',Turkey:'#ffb74d',Greece:'#81d4fa',Georgia:'#bcaaa4',Poland:'#b39ddb',Lithuania:'#c5e1a5',Latvia:'#ffcc80',Estonia:'#90caf9',Finland:'#b2dfdb',Kazakhstan:'#e6ee9c',Armenia:'#ffab91',Azerbaijan:'#9fa8da',Hungary:'#dce775',Slovakia:'#80deea',Serbia:'#ef9a9a',Syria:'#d7ccc8',Iraq:'#ffe0b2',Iran:'#c8e6c9',Cyprus:'#ffe082'};
const RUnoCR=subPath('Russia',b=>!(b[0][0]>32&&b[1][0]<37&&b[0][1]>44&&b[1][1]<46.6));
const CFILL=Object.keys(CCOL).filter(n=>byName[n]).map(n=>`<path d="${n==='Russia'?RUnoCR:CP(n)}" fill="${CCOL[n]}"/>`).join('')+`<path d="${CRP}" fill="#fff3cf"/>`;
const K=[[0,37.0,49.6,1.05],[5.6,37.0,49.6,1.12],[7.0,34.3,45.25,4.2],[8.6,34.3,45.25,4.3],[10.0,30.6,44.3,1.7],[12.0,31.2,44.4,1.85],[12.8,33.2,45.0,2.3],[15.6,33.2,45.0,2.3],[16.8,32.6,47.6,1.9],[21.4,32.8,47.6,1.95],[22.6,39.2,48.6,1.2],[25.4,39.0,48.4,1.22],[26.8,34.3,45.3,3.6],[30,34.3,45.3,3.8]];
const sh=(x,y,txt,fs,o,an='middle',w=800)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#000" opacity="${.6*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#fff" opacity="${o}">${txt}</text>`;
const head=(pts,u,col,s=1)=>{if(u<=0)return '';const [p,a]=headOf(pts,u);return `<path transform="translate(${p[0]},${p[1]}) rotate(${a}) scale(${s})" d="M16 0 L-13 -15 L-6 0 L-13 15Z" fill="${col}" stroke="#111" stroke-width="2"/>`;};
// bandera tartara de Crimea (azul claro con tamga dorada)
FL.ct=(w,h)=>{const s=h/12;return `<rect width="${w}" height="${h}" fill="#00a3dd"/><g transform="translate(${w*.2},${h*.28}) scale(${s/1.6})" fill="none" stroke="#f5c400" stroke-width="1.6" stroke-linecap="round"><path d="M0 4V-3M-3.2 -.6H3.2M-3.2 -.6V-3.4M3.2 -.6V-3.4M-1.6 4H1.6"/></g>`;};
// galera griega vista desde arriba
function galleyTop(x,y,len,ang,t,seed=0){const s=len/100,ph=t*9+seed;let o='';for(let i=0;i<9;i++){const ox=-30+i*7.5,sw=Math.sin(ph+i*.25)*5;o+=`<path d="M${ox} -9 L${ox+sw} -21 M${ox} 9 L${ox+sw} 21" stroke="#3b2a18" stroke-width="1.6"/>`;}
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><ellipse cx="4" cy="6" rx="52" ry="14" fill="#000" opacity=".3" filter="url(#bl6)"/><path d="M-70 0 Q-60 -5 -50 0 Q-60 5 -70 0Z" fill="#fff" opacity=".35"/>${o}<path d="M50 0 L36 -9 L-40 -10 Q-48 -6 -50 0 Q-48 6 -40 10 L36 9Z" fill="#8a5a2b" stroke="#3b2a18" stroke-width="1.5"/><path d="M34 -5 L-38 -6 L-38 6 L34 5Z" fill="#a8743c"/><path d="M50 0 L60 0" stroke="#3b2a18" stroke-width="3"/><circle cx="44" cy="-3" r="1.6" fill="#fff"/><circle cx="44" cy="3" r="1.6" fill="#fff"/><rect x="-2" y="-19" width="7" height="38" fill="#f1e6cf" stroke="#7a6a4a" stroke-width="1"/><rect x="-2" y="-19" width="7" height="6" fill="#b3261e"/><rect x="-2" y="13" width="7" height="6" fill="#b3261e"/></g>`;}
// cruz ortodoxa dorada
const oCross=(x,y,s,o)=>o<=0?'':`<g transform="translate(${x},${y}) scale(${s})" opacity="${o}"><circle r="46" fill="#ffd27a" opacity=".45" filter="url(#bl14)"/><g stroke="#000" stroke-width="12" stroke-linecap="round" opacity=".5"><path d="M0 -38V40M-12 -26H12M-22 -8H22M-12 22L12 12"/></g><g stroke="#ffd54a" stroke-width="7" stroke-linecap="round"><path d="M0 -38V40M-12 -26H12M-22 -8H22M-12 22L12 12"/></g></g>`;
// relleno con bandera dentro de Crimea (coordenadas de mundo)
const crFill=(cols,o,id,tat=0)=>{if(o<=0)return '';const x=CA[0],y=CA[1],w=CB[0]-CA[0],h=CB[1]-CA[1];let r='';if(tat){r=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#00a3dd"/>`;}else cols.forEach((c,i)=>{r+=`<rect x="${x}" y="${y+i*h/cols.length}" width="${w}" height="${h/cols.length+1}" fill="${c}"/>`;});
 return `<defs><clipPath id="${id}"><path d="${CRP}"/></clipPath></defs><g clip-path="url(#${id})" opacity="${o}">${r}</g>`;};
const GREEK=[['Quersoneso',[33.49,44.61]],['Teodosia',[35.38,45.03]],['Panticapeo',[36.47,45.36]]];
const GR=[[[27.3,37.6],[26.1,39.6],[26.5,40.25],[28.2,40.75],[29.05,41.2],[30.8,42.9],[33.3,44.45]],[[27.3,37.6],[26.1,39.6],[26.5,40.25],[28.2,40.75],[29.05,41.2],[31.6,42.6],[34.6,44.4],[35.4,44.95]],[[27.3,37.6],[26.1,39.6],[26.5,40.25],[28.2,40.75],[29.05,41.2],[32.4,42.4],[35.8,44.2],[36.5,45.25]]];
// pueblos que pasaron por Crimea
const PEO=[['ROMANOS','SIGLO I',[[28.9,41.1],[30.8,42.8],[33.3,44.5]],'#d32f2f',[29.9,42.4]],['GODOS','SIGLO III',[[27.5,48.4],[30.6,47.2],[33.4,45.6]],'#a0662e',[30.0,47.7]],['HUNOS','SIGLO IV',[[41.5,47.6],[38.2,46.6],[35.0,45.4]],'#7e57c2',[37.4,47.0]],['BIZANTINOS','SIGLO VI',[[29.0,41.0],[31.6,43.1],[33.6,44.6]],'#f9a825',[33.0,43.3]]];
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`;
 const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';M+=mapImg('bsea',1,sty);
 const m=MAPS.bsea;if(!m.land)m.land=landPath(...m.ll);
 M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${m.w} v${m.h} h${-m.w}Z ${m.land}"/></clipPath></defs><rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 M+=`<g opacity=".38">${CFILL}</g>`;
 M+=`<path d="${BD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${BD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;
 // bandera rusa dentro de Crimea (hoy) y tartara (siglo XIII)
 M+=crFill(['#fff','#0039a6','#d52b1e'],winE(t,3.2,6.8,.6,.6)*.5,'crR');
 M+=crFill(null,clamp((t-26.4)/1.0,0,1)*.5,'crT',1);
 // contorno de Crimea
 const oC=Math.max(winE(t,.4,8.8,.5,.5),winE(t,24.6,30.5,.4,.1));const pul=.75+.25*Math.sin(t*5);
 if(oC>0)M+=`<path d="${CRP}" fill="none" stroke="#ffd60a" stroke-width="${16/z}" opacity="${.4*oC}" filter="url(#bl6)"/><path d="${CRP}" fill="none" stroke="#ffd60a" stroke-width="${5/z}" opacity="${oC*pul}"/>`;
 g+=`<g transform="${camT(c)}">${M}</g>`;
 if(t>6.8&&t<8.8)g+=`<g transform="${camT(c)}">${zapV(CRP,'#fff3a0',t,winE(t,6.8,8.8,.15,.4),8,.035,.05,3,z)}</g>`;
 if(t>25.0&&t<26.6)g+=`<g transform="${camT(c)}">${zapV(CRP,'#bfe9ff',t,winE(t,25.0,26.6,.15,.4),8,.035,.05,5,z)}</g>`;
 // nombres
 const lab=(n,ll,fs,o,w)=>{const q=S(ll);if(q[1]<270)return '';return sh(q[0],q[1],n,fs,o,'middle',w||(fs<32?600:800));};
 const city=(n,ll,o,big=1,dx=16,an='start')=>{if(o<=0)return '';const q=S(ll);return `<circle cx="${q[0]}" cy="${q[1]}" r="${big?8:6}" fill="none" stroke="#fff" stroke-width="3" opacity="${o}"/><circle cx="${q[0]}" cy="${q[1]}" r="${big?10:8}" fill="none" stroke="#000" stroke-width="1.5" opacity="${.5*o}"/>`+sh(q[0]+dx,q[1]+10,n,big?32:26,o,an,big?800:600);};
 const wide=z<2.6;const oL=clamp((t-.2)/.5,0,1);
 if(wide){[['Rusia',[42.5,53.5],46],['Ucrania',[31.5,49.2],42],['Bielorrusia',[28.0,53.4],30],['Turquía',[33.5,39.3],42],['Rumania',[24.8,45.6],30],['Bulgaria',[25.2,42.7],28],['Grecia',[22.0,39.6],30],['Moldavia',[28.6,47.3],22],['Georgia',[43.6,42.2],24],['Mar Negro',[34.0,43.0],34],['Mar de Azov',[36.8,46.3],22],['Mar Egeo',[25.0,38.4],24],['Mar Caspio',[49.5,42.5],24]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,oL*(n.startsWith('Mar')?.95:1));});
  g+=city('Moscú',[37.62,55.75],oL);g+=city('Kiev',[30.52,50.45],oL);g+=city('Estambul',[28.98,41.01],oL*clamp((t-9.4)/.4,0,1)*(1-clamp((t-21)/.5,0,1)),0);}
 else{[['Mar Negro',[33.0,44.0],34],['Mar de Azov',[36.2,46.0],30],['Ucrania',[33.6,46.75],34],['Rusia',[38.6,45.6],34]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});}
 // CRIMEA nombre
 {const oN=Math.max(winE(t,.5,9.0,.4,.4),winE(t,24.8,30.5,.4,.1));if(oN>0){const q=S([34.2,45.35]);g+=sh(q[0],q[1]+(z>2.6?0:-6),'CRIMEA',z>2.6?64:40,oN,'middle',900);}}
 // ===== 1) 300 anos de miedo: flecha Crimea -> Moscu
 if(t<5.8){const o=winE(t,.3,5.8,.3,.5);const u=ease(clamp((t-.9)/1.6,0,1));const pts=routeS(S,[[34.3,45.6],[35.4,49.0],[36.2,52.5],[37.5,55.5]]);
  g+=`<g opacity="${o}">`+trailV(pts,u,'#ff3b4a',8,'18 12',1)+head(pts,u,'#ff3b4a',1)+`</g>`;
  g+=stickerV(540,330,'300 AÑOS DE MIEDO',t-.5,56,0,'#ff3b4a','#fff');}
 // ===== 2) hoy no quiere perderla
 if(t>3.0&&t<6.8){const o=winE(t,3.0,6.8,.3,.4);const q=S([34.2,45.1]);g+=`<g opacity="${o}">`+flagCirc(q[0]+150,q[1]+110,46,'ru',t-3.2)+stickerV(540,440,'HOY NO QUIERE PERDERLA',t-3.4,46,0)+`</g>`;}
 // ===== 3) de quien fue
 if(t>6.6&&t<9.0){g+=`<g opacity="${winE(t,6.6,9.0,.2,.4)}">`+stickerV(540,330,'¿DE QUIÉN FUE?',t-6.9,60,0)+`</g>`;}
 // ===== 4) griegos: galeras desde el Egeo por el Bosforo
 if(t>9.2&&t<15.8){const o=winE(t,9.2,15.8,.3,.5);let A='';
  GR.forEach((r,i)=>{const pts=routeS(S,r,14);const u=ease(clamp((t-9.6-i*.35)/2.6,0,1));A+=trailV(pts,u,'#ffffff',5,'10 10',1);if(u>0&&u<1){const [p,a]=headOf(pts,u);A+=galleyTop(p[0],p[1],95,a,t,i);}});
  A+=city('Mileto',[27.3,37.6],clamp((t-9.4)/.4,0,1),0);
  GREEK.forEach(([n,ll],i)=>{const k=clamp((t-12.0-i*.3)/.4,0,1);A+=city(n,ll,k,0,i==0?-16:16,i==0?'end':'start');});
  A+=`<g opacity="${1-clamp((t-12.5)/.3,0,1)}">`+stickerV(540,330,'GRIEGOS',t-9.5,60,0,'#1e5bb8','#fff')+`</g>`;
  if(t<12.8)A+=`<g opacity="${1-clamp((t-12.4)/.4,0,1)}">${stampV(760,1250,'600 a. C.',t-10.0,'#ffd60a',0,52)}</g>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 5) romanos, godos, hunos, bizantinos
 if(t>12.6&&t<16.4){const o=winE(t,12.6,16.4,.2,.5);let A='';
  PEO.forEach(([n,s,r,col,tl],i)=>{const t0=12.8+i*.62;const u=ease(clamp((t-t0)/.9,0,1));const pts=routeS(S,r,14);A+=trailV(pts,u,col,9,'',1)+head(pts,u,col,1.1);
   if(u>.3){const q=S(tl);const k=clamp((t-t0-.3)/.3,0,1);A+=`<g opacity="${k}"><rect x="${q[0]-n.length*13-14}" y="${q[1]-36}" width="${n.length*26+28}" height="72" rx="6" fill="${col}" stroke="#000" stroke-width="3"/><text x="${q[0]}" y="${q[1]-2}" text-anchor="middle" ${FF} font-size="30" fill="#fff">${n}</text><text x="${q[0]}" y="${q[1]+26}" text-anchor="middle" ${FF} font-size="20" fill="#fff" opacity=".9">${s}</text></g>`;}});
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 6) 988: Vladimiro de Kiev se bautiza en Quersoneso
 if(t>15.8&&t<22.0){const o=winE(t,15.8,22.0,.3,.5);let A='';const u=ease(clamp((t-16.6)/1.6,0,1));const pts=routeS(S,[[30.52,50.45],[31.4,48.2],[32.6,46.4],[33.49,44.7]],14);
  A+=trailV(pts,u,'#ffd54a',8,'',1)+head(pts,u,'#ffd54a',1);
  const kq=S([30.52,50.45]);A+=`<ellipse cx="${kq[0]}" cy="${kq[1]}" rx="150" ry="110" fill="#ffd54a" opacity="${.18*clamp((t-16)/.5,0,1)}"/>`+sh(kq[0],kq[1]+60,'RUS DE KIEV',26,clamp((t-16.2)/.4,0,1),'middle',800);
  const q=S([33.49,44.61]);A+=oCross(q[0],q[1]-70,1.15,clamp((t-18.0)/.4,0,1))+city('Quersoneso',[33.49,44.61],clamp((t-17.6)/.4,0,1),1,-16,'end');
  A+=stampV(q[0]+150,q[1]-90,'988',t-18.2,'#ffd54a',0,56);
  A+=stickerV(540,330,'VLADIMIRO DE KIEV',t-16.4,48,0)+`<g opacity="${clamp((t-16.9)/.3,0,1)}">`+stickerV(540,430,'SE BAUTIZA CRISTIANO',t-16.9,38,0,'#fff','#000')+`</g>`;
  if(t>19.4){A+=`<rect x="240" y="1520" width="600" height="190" rx="12" fill="#111" opacity="${.88*clamp((t-19.4)/.4,0,1)}"/>`+flagCirc(330,1615,52,'ru',t-19.5)+`<text x="610" y="1600" text-anchor="middle" ${FF} font-size="44" fill="#fff" opacity="${clamp((t-19.6)/.4,0,1)}">AHÍ NACIÓ</text><text x="610" y="1660" text-anchor="middle" ${FF} font-size="44" fill="#ffd54a" opacity="${clamp((t-19.8)/.4,0,1)}">SU FE</text>`;}
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 7) siglo XIII: mongoles desde el este
 if(t>22.0&&t<27.2){const o=winE(t,22.0,27.2,.3,.6);let A='';
  [[[49.6,52.5],[42,52],[35,51.2],[30.7,50.5]],[[49.6,47.5],[43,47.6],[38,46.4],[34.6,45.5]],[[49.6,50.0],[44,49.6],[38.6,48.0],[35.2,46.0]]].forEach((r,i)=>{const pts=routeS(S,r,14);const u=ease(clamp((t-22.6-i*.3)/1.7,0,1));A+=trailV(pts,u,'#ff7a1a',11,'',1)+head(pts,u,'#ff7a1a',1.25);});
  {const q=S([30.52,50.45]);A+=`<g opacity="${clamp((t-24.4)/.3,0,1)}">${stampV(q[0]+190,q[1]-70,'KIEV · 1240',t-24.4,'#ff3b4a',0,34)}</g>`;}
  A+=stickerV(540,330,'MONGOLES',t-22.4,60,0,'#ff7a1a','#000')+`<g opacity="${clamp((t-22.8)/.3,0,1)}">`+stickerV(540,430,'SIGLO XIII',t-22.8,40,0,'#fff','#000')+`</g>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 8) los tartaros de Crimea
 if(t>26.4){const o=clamp((t-26.4)/.4,0,1);const q=S([34.2,45.1]);g+=`<g opacity="${o}">`+flagCirc(q[0]+170,q[1]+130,50,'ct',t-26.8)+stickerV(540,330,'TÁRTAROS DE CRIMEA',t-26.6,52,0,'#00a3dd','#fff')+`</g>`;}
 // fecha
 const DT=[[0,'HOY'],[9.2,'600 a. C.'],[12.6,'SIGLOS I–VI'],[15.8,'AÑO 988'],[22.0,'SIGLO XIII']];const dt=DT.filter(d=>t>=d[0]).pop()[1];
 g+=`<rect x="40" y="170" width="${dt.length*22+40}" height="70" rx="6" fill="#222" opacity=".88"/><text x="60" y="218" ${FF} font-size="36" fill="#fff">${dt}</text>`;
 g+=`<rect width="1080" height="1920" fill="#000" opacity="${1-clamp(t/.4,0,1)}"/>`;
 return g;});
whenReady(['assets/bsea_day.jpg']);
