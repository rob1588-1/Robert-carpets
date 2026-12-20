// CRIMEA parte 4: 1954 regalo de Jruschov -> URSS -> 1991 -> mayoria rusa -> puerto alquilado -> 2014: Kiev, soldados sin insignias, referendum, anexion
regMap('casia','assets/casia_day.jpg',[24,68],[80,22]);
regMap('bsea','assets/bsea_day.jpg',[18,62],[50,34]);regMap('sev','assets/sev_hls.webp',[33.2,45.15],[34.4,44.35]);
const D=30;
const CRP=subPath('Russia',b=>b[0][0]>32&&b[1][0]<37&&b[0][1]>44&&b[1][1]<46.6);
const CA=P([32.4,46.3]),CB=P([36.7,44.3]);
const CCOL={Russia:'#ff8a80',Ukraine:'#fff176',Belarus:'#a5d6a7',Moldova:'#f48fb1',Romania:'#ce93d8',Bulgaria:'#80cbc4',Turkey:'#ffb74d',Greece:'#81d4fa',Georgia:'#bcaaa4',Poland:'#b39ddb',Lithuania:'#c5e1a5',Latvia:'#ffcc80',Estonia:'#90caf9',Finland:'#b2dfdb',Kazakhstan:'#e6ee9c',Armenia:'#ffab91',Azerbaijan:'#9fa8da',Hungary:'#dce775',Slovakia:'#80deea',Serbia:'#ef9a9a',Syria:'#d7ccc8',Iraq:'#ffe0b2',Iran:'#c8e6c9',Cyprus:'#ffe082',Uzbekistan:'#f8bbd0',Turkmenistan:'#b2ebf2',Tajikistan:'#d1c4e9',Kyrgyzstan:'#c5cae9',Afghanistan:'#ffe0b2',Pakistan:'#dcedc8','Saudi Arabia':'#fff9c4',Egypt:'#ffe0b2',Jordan:'#b3e5fc',Israel:'#e1bee7',Lebanon:'#c8e6c9',Kuwait:'#ffccbc',Mongolia:'#b2dfdb',China:'#ffcdd2'};
const BDN=Object.keys(CCOL).concat(['Macedonia','North Macedonia','Albania','Bosnia and Herz.','Montenegro','Kosovo','Croatia','Austria','Czechia','Slovenia','Italy','Sweden','Norway','Libya','Sudan','India','Qatar','United Arab Emirates','Oman','Yemen','Palestine','Bahrain']).filter(n=>byName[n]);
const BD=BDN.map(n=>CP(n)).join(' ');
const RUnoCR=subPath('Russia',b=>!(b[0][0]>32&&b[1][0]<37&&b[0][1]>44&&b[1][1]<46.6));
const CFILL=Object.keys(CCOL).filter(n=>byName[n]).map(n=>`<path d="${n==='Russia'?RUnoCR:CP(n)}" fill="${CCOL[n]}"/>`).join('');
const sh=(x,y,txt,fs,o,an='middle',w=800)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#000" opacity="${.6*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#fff" opacity="${o}">${txt}</text>`;
const head=(pts,u,col,s=1)=>{if(u<=0)return '';const [p,a]=headOf(pts,u);return `<path transform="translate(${p[0]},${p[1]}) rotate(${a}) scale(${s})" d="M16 0 L-13 -15 L-6 0 L-13 15Z" fill="${col}" stroke="#111" stroke-width="2"/>`;};
FL.ct=(w,h)=>{const s=h/12;return `<rect width="${w}" height="${h}" fill="#00a3dd"/><g transform="translate(${w*.2},${h*.28}) scale(${s/1.6})" fill="none" stroke="#f5c400" stroke-width="1.6" stroke-linecap="round"><path d="M0 4V-3M-3.2 -.6H3.2M-3.2 -.6V-3.4M3.2 -.6V-3.4M-1.6 4H1.6"/></g>`;};
FL.ot=(w,h)=>`<rect width="${w}" height="${h}" fill="#c8102e"/><circle cx="${w*.42}" cy="${h/2}" r="${h*.25}" fill="#fff"/><circle cx="${w*.47}" cy="${h/2}" r="${h*.2}" fill="#c8102e"/><path transform="translate(${w*.62},${h/2}) scale(${h*.1})" d="M0 -1L.29 -.4L.95 -.31L.48 .15L.59 .81L0 .5L-.59 .81L-.48 .15L-.95 -.31L-.29 -.4Z" fill="#fff"/>`;
FL.ra=(w,h)=>`<rect width="${w}" height="${h}" fill="#fff"/><path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="#1d4fb0" stroke-width="${h*.16}"/>`;
const crFill=(col,o,id)=>{if(o<=0)return '';return `<defs><clipPath id="${id}"><path d="${CRP}"/></clipPath></defs><g clip-path="url(#${id})" opacity="${o}"><rect x="${CA[0]}" y="${CA[1]}" width="${CB[0]-CA[0]}" height="${CB[1]-CA[1]}" fill="${col}"/></g>`;};
// soldado sin insignias visto desde arriba
function soldierTop(x,y,s,ang,t,seed=0){const b=Math.sin(t*10+seed)*1.5;return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><ellipse cx="2" cy="3" rx="9" ry="12" fill="#000" opacity=".3" filter="url(#bl2)"/><ellipse cx="0" cy="0" rx="7" ry="11" fill="#4b5a2e"/><path d="M${3+b} -9 L14 -11" stroke="#222" stroke-width="2.2"/><circle cx="0" cy="0" r="6" fill="#5d6b38" stroke="#2f3a1a" stroke-width="1.2"/><circle cx="-1" cy="-1" r="2" fill="#7c8a52"/></g>`;}
function truckTop(x,y,s,ang){return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><rect x="-22" y="-10" width="44" height="20" rx="3" fill="#000" opacity=".3" transform="translate(3,3)"/><rect x="-22" y="-10" width="30" height="20" rx="2" fill="#4b5a2e" stroke="#26300f" stroke-width="1.2"/><rect x="9" y="-9" width="13" height="18" rx="3" fill="#5d6b38" stroke="#26300f" stroke-width="1.2"/><rect x="16" y="-7" width="4" height="14" fill="#9fb3c8"/></g>`;}
const USSR=['Russia','Ukraine','Belarus','Moldova','Lithuania','Latvia','Estonia','Georgia','Armenia','Azerbaijan','Kazakhstan','Uzbekistan','Turkmenistan','Kyrgyzstan','Tajikistan'].filter(n=>byName[n]);
const USP=USSR.map(n=>CP(n)).join(' ');
const K=[[0,35.0,49.4,1.5],[4.0,35.0,49.4,1.55],[5.2,46.5,49.6,0.6],[10.6,46.5,49.6,0.62],[11.8,34.2,45.3,3.4],[13.8,34.2,45.3,3.5],[14.8,33.42,44.63,38],[16.6,33.42,44.63,40],[17.6,31.8,48.4,1.9],[19.8,31.8,48.4,1.95],[21.0,34.05,44.80,44],[23.4,34.05,44.80,46],[24.6,34.1,45.1,4.4],[26.4,34.1,45.1,4.2],[27.6,34.4,46.4,2.0],[30,34.4,46.4,2.05]];
const mix=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16));const A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('');};
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`;
 const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';M+=(z<1.6?mapImg('casia',1,sty):'')+mapImg('bsea',1,sty);
 const m0=MAPS.casia;if(!m0.land)m0.land=landPath(20,18,84,72);
 M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${m0.x} ${m0.y} h${m0.w} v${m0.h} h${-m0.w}Z ${m0.land}"/></clipPath></defs><rect x="${m0.x}" y="${m0.y}" width="${m0.w}" height="${m0.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 if(z>16)M+=mapImg('sev',clamp((z-16)/12,0,1),'');
 M+=`<g opacity="${.38*(1-.7*clamp((z-7)/4,0,1))}">${CFILL}</g>`;
 // Crimea: rusa (RSFS) -> ucraniana (1954) -> bandera rusa (2014)
 const kU=clamp((t-2.2)/1.0,0,1);M+=`<path d="${CRP}" fill="${mix('#ff8a80','#fff176',kU)}" opacity="${(.38+.22*kU)*(1-.85*clamp((z-7)/4,0,1))}"/>`;
 M+=crFill('#00000000',0,'x');
 const kR=clamp((t-27.4)/1.0,0,1);if(kR>0){M+=`<defs><clipPath id="crR"><path d="${CRP}"/></clipPath></defs><g clip-path="url(#crR)" opacity="${kR*.55}">${['#fff','#0039a6','#d52b1e'].map((cl,i)=>`<rect x="${CA[0]}" y="${CA[1]+i*(CB[1]-CA[1])/3}" width="${CB[0]-CA[0]}" height="${(CB[1]-CA[1])/3+1}" fill="${cl}"/>`).join('')}</g>`;}
 // Union Sovietica (rojo) que se rompe en 1991
 const oS=winE(t,4.8,10.4,.8,1.2);if(oS>0)M+=`<path d="${USP}" fill="#cc0000" opacity="${oS*.5}"/>`;
 const bO=1-.75*winE(t,5.6,9.6,.6,.8);
 M+=`<path d="${BD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity="${.35*bO}"/><path d="${BD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity="${.85*bO}"/>`;
 const pul=.75+.25*Math.sin(t*5);M+=`<path d="${CRP}" fill="none" stroke="#ffd60a" stroke-width="${3.5/z}" opacity="${.8*pul}"/>`;
 g+=`<g transform="${camT(c)}">${M}</g>`;
 if(t>9.4&&t<11.4)g+=`<g transform="${camT(c)}">${zapV(CP('Ukraine')+' '+RUnoCR,'#fff3a0',t,winE(t,9.4,11.4,.15,.4),8,.035,.05,3,z)}</g>`;
 if(t>27.4&&t<29.2)g+=`<g transform="${camT(c)}">${zapV(CRP,'#ffffff',t,winE(t,27.4,29.2,.15,.4),8,.035,.05,5,z)}</g>`;
 const lab=(n,ll,fs,o,w)=>{const q=S(ll);if(q[1]<270)return '';return sh(q[0],q[1],n,fs,o,'middle',w||(fs<32?600:800));};
 const city=(n,ll,o,big=1,dx=16,an='start')=>{if(o<=0)return '';const q=S(ll);return `<circle cx="${q[0]}" cy="${q[1]}" r="${big?8:6}" fill="none" stroke="#fff" stroke-width="3" opacity="${o}"/><circle cx="${q[0]}" cy="${q[1]}" r="${big?10:8}" fill="none" stroke="#000" stroke-width="1.5" opacity="${.5*o}"/>`+sh(q[0]+dx,q[1]+10,n,big?32:26,o,an,big?800:600);};
 if(z<1.0){[['Rusia',[52,57],44],['Ucrania',[31.5,49.0],26],['Kazajistán',[67,48.5],36],['Uzbekistán',[63.5,41.2],26],['Turquía',[34,39.2],28],['Irán',[54,32.5],30],['Mar Negro',[34.5,43.2],22],['Mar Caspio',[50.8,42.0],22]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});}
 else if(z<2.6){[['Ucrania',[30.8,49.2],44],['Rusia',[40.5,50.5],46],['Bielorrusia',[28.0,53.3],30],['Moldavia',[28.6,47.3],22],['Rumania',[25.0,45.6],28],['Mar Negro',[34.0,43.6],34],['Mar de Azov',[36.8,46.3],22]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});g+=city('Kiev',[30.52,50.45],1)+city('Moscú',[37.62,55.75],1);}
 else{[['Mar Negro',[33.0,44.0],34],['Mar de Azov',[36.0,46.0],30],['Ucrania',[33.6,46.6],34],['Rusia',[38.3,45.6],34]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});}
 // ===== 1) 1954: Jruschov regala Crimea a Ucrania
 if(t<5.2){const o=winE(t,.2,5.2,.3,.5);let A='';const mo=S([37.62,55.75]),cr=S([34.2,45.3]);const pts=bez(mo,[mo[0]+260,(mo[1]+cr[1])/2],cr,60);const u=ease(clamp((t-.8)/1.4,0,1));A+=trailV(pts,u,'#ffd60a',8,'16 10',1)+head(pts,u,'#ffd60a',1.1);
  if(t>2.0){const k=back(clamp((t-2.0)/.4,0,1));A+=`<g transform="translate(${cr[0]+120},${cr[1]-40}) scale(${k})"><rect x="-34" y="-26" width="68" height="52" rx="4" fill="#e53935" stroke="#000" stroke-width="3"/><rect x="-6" y="-26" width="12" height="52" fill="#ffd60a"/><rect x="-34" y="-5" width="68" height="10" fill="#ffd60a"/><path d="M0 -26 C-22 -52 -30 -30 0 -26 C30 -30 22 -52 0 -26" fill="none" stroke="#ffd60a" stroke-width="5"/></g>`;}
  A+=flagCirc(160,1600,50,'su',t-.6)+stickerV(540,330,'JRUSCHOV',t-.5,56,0)+`<g opacity="${clamp((t-1.0)/.3,0,1)}">`+stickerV(540,430,'SE LA REGALA A UCRANIA',t-1.0,40,0,'#fff','#000')+`</g>`+stampV(640,1600,'1954',t-1.4,'#ffd60a',0,60);
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 2) dentro de la URSS la frontera no importaba
 if(t>5.0&&t<10.8){const o=winE(t,5.0,10.8,.3,.5);let A='';A+=flagCirc(540,1560,60,'su',t-5.4)+stickerV(540,330,'UNIÓN SOVIÉTICA',t-5.3,56,0,'#cc0000','#fff');
  if(t<9.0)A+=`<g opacity="${clamp((t-6.2)/.3,0,1)*(1-clamp((t-8.7)/.3,0,1))}">`+stickerV(540,1700,'LA FRONTERA NO IMPORTABA',t-6.2,40,0,'#fff','#000')+`</g>`;
  if(t>8.8)A+=stampV(540,1700,'1991: SE ROMPE',t-8.9,'#ffd60a',0,48);
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 3) mayoria rusa, quedo en otro pais
 if(t>11.6&&t<15.0){const o=winE(t,11.6,15.0,.3,.4);let A='';const q=S([34.2,45.3]);A+=flagCirc(q[0]+190,q[1]-120,46,'ua',t-11.9);
  A+=`<rect x="110" y="1380" width="860" height="330" rx="14" fill="#111" opacity=".88"/><text x="540" y="1440" text-anchor="middle" ${FF} font-size="34" fill="#fff">POBLACIÓN DE CRIMEA (2001)</text>`;
  [['RUSOS',58,'#e53935'],['UCRANIANOS',24,'#fbc02d'],['TÁRTAROS',12,'#00a3dd']].forEach(([n,v,cl],i)=>{const k=ease(clamp((t-12.2-i*.25)/.9,0,1));const y=1490+i*72;A+=`<text x="150" y="${y+36}" ${FF} font-size="30" fill="#fff">${n}</text><rect x="420" y="${y}" width="${440*v/58*k}" height="48" rx="6" fill="${cl}"/><text x="${430+440*v/58*k}" y="${y+36}" ${FF} font-size="32" fill="#fff">${Math.round(v*k)}%</text>`;});
  A+=stickerV(540,330,'MAYORÍA RUSA',t-11.9,56,0,'#e53935','#fff')+`<g opacity="${clamp((t-12.6)/.3,0,1)}">`+stickerV(540,430,'PERO QUEDÓ EN UCRANIA',t-12.6,40,0,'#fff','#000')+`</g>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 4) Rusia alquila su propio puerto
 if(t>14.6&&t<17.8){const o=winE(t,14.6,17.8,.3,.4);let A='';
  [[33.44,44.655,80],[33.36,44.62,95],[33.43,44.585,100],[33.33,44.68,85]].forEach(([lo,la,a],i)=>{const q=S([lo,la]);A+=destroyerTop(q[0],q[1],170,a,{flag:'ru'});});
  A+=city('Sebastopol',[33.52,44.6],1,1,20,'start');
  A+=`<rect x="190" y="1540" width="700" height="170" rx="12" fill="#111" opacity=".88"/><text x="540" y="1612" text-anchor="middle" ${FF} font-size="40" fill="#fff">FLOTA RUSA DEL MAR NEGRO</text><text x="540" y="1672" text-anchor="middle" ${FF} font-size="36" fill="#ffd60a">EN PUERTO ALQUILADO</text>`;
  A+=stickerV(540,330,'ALQUILA SU PROPIO PUERTO',t-14.9,44,0);
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 5) febrero 2014: cae el presidente prorruso en Kiev
 if(t>17.4&&t<21.2){const o=winE(t,17.4,21.2,.3,.4);let A='';const kv=S([30.52,50.45]);
  for(let i=0;i<40;i++){const R=rng(i+90);const a=R()*6.28,d=R()*80;A+=`<circle cx="${kv[0]+Math.cos(a)*d}" cy="${kv[1]+Math.sin(a)*d*.7}" r="${3+R()*3}" fill="${R()<.5?'#ffd60a':'#2a7bd4'}" opacity="${.5+.5*Math.sin(t*6+i)}"/>`;}
  for(let i=0;i<4;i++){const k=((t*.7+i/4)%1);A+=fireballV(kv[0]-40+i*26,kv[1]+10,k,26,i+120);}
  const pts=routeS(S,[[30.52,50.45],[33.5,50.4],[36.2,50.0],[38.5,49.6]],14);const u=ease(clamp((t-18.6)/1.4,0,1));A+=trailV(pts,u,'#ff3b4a',7,'14 10',1)+head(pts,u,'#ff3b4a',1);
  if(u>.9){const q=S([37.3,49.1]);A+=`<g opacity="${clamp((t-19.8)/.3,0,1)}">`+tagV(q[0],q[1]+50,['HUYE A RUSIA'],1,28,'#ffb3b8')+`</g>`;}
  A+=stickerV(540,330,'FEBRERO 2014',t-17.7,56,0)+`<g opacity="${clamp((t-18.2)/.3,0,1)}">`+stickerV(540,430,'CAE EL PRESIDENTE PRORRUSO',t-18.2,36,0,'#fff','#000')+`</g>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 6) soldados sin insignias toman el parlamento
 const pq=S([34.10,44.95]);
 if(t>20.8&&t<27.6){const o=winE(t,20.8,27.6,.3,.4);let A='';
  A+=`<g transform="translate(${pq[0]},${pq[1]}) scale(1.5)"><rect x="-40" y="-26" width="80" height="52" fill="#000" opacity=".3" transform="translate(4,4)"/><rect x="-40" y="-26" width="80" height="52" fill="#e8e2d0" stroke="#333" stroke-width="2"/><rect x="-28" y="-14" width="56" height="28" fill="#cfc6ae"/><line x1="0" y1="-26" x2="0" y2="-56" stroke="#333" stroke-width="2"/><g transform="translate(0,-56)">${t<23.0?FL.ua(26,17):FL.ru(26,17)}</g></g>`;
  for(let i=0;i<18;i++){const R=rng(i+200);const a=R()*6.28;const d0=260+R()*160;const u=ease(clamp((t-21.3-R()*.6)/1.6,0,1));const d=lerp(d0,48+R()*20,u);A+=soldierTop(pq[0]+Math.cos(a)*d,pq[1]+Math.sin(a)*d,2.0,a*180/Math.PI+180,t,i);}
  [0,1].forEach(i=>{const u=ease(clamp((t-21.2-i*.3)/1.6,0,1));const sx=pq[0]-330+i*40,sy=pq[1]-260+i*520;A+=truckTop(lerp(sx,pq[0]-110+i*220,u),lerp(sy,pq[1]-70+i*140,u),2.0,Math.atan2(pq[1]-sy,pq[0]-sx)*180/Math.PI);});
  A+=sh(pq[0],pq[1]+110,'PARLAMENTO DE CRIMEA',28,clamp((t-21.0)/.3,0,1));
  A+=stickerV(540,330,'SOLDADOS SIN INSIGNIAS',t-21.1,48,0,'#4b5a2e','#fff')+`<g opacity="${1-clamp((t-23.4)/.3,0,1)}">`+stampV(540,1500,'27 FEB 2014',t-21.6,'#ffd60a',0,48)+`</g>`;
  // referendum
  if(t>23.6){const k=clamp((t-23.6)/.3,0,1);const bx=540,by=1460;const pu=clamp((t-24.0)/.8,0,1);
   A+=`<g opacity="${k}"><rect x="150" y="1330" width="780" height="420" rx="14" fill="#111" opacity=".88"/><text x="540" y="1395" text-anchor="middle" ${FF} font-size="40" fill="#fff">REFERÉNDUM · 16 MAR 2014</text><g transform="translate(${bx},${by+90})"><rect x="-70" y="-50" width="140" height="100" rx="6" fill="#dfe6ee" stroke="#333" stroke-width="3"/><rect x="-35" y="-54" width="70" height="8" rx="3" fill="#333"/><rect x="-18" y="${-120+70*pu}" width="36" height="46" fill="#fff" stroke="#555" stroke-width="2" opacity="${1-clamp((pu-.85)/.15,0,1)}"/></g><text x="540" y="1720" text-anchor="middle" ${FF} font-size="32" fill="#ffd60a" opacity="${clamp((t-25.6)/.3,0,1)}">ONU: 100 PAÍSES LO RECHAZAN</text></g>`;
   A+=stampV(540,1550,'NO RECONOCIDO',t-25.0,'#ff3b4a',-8,58);}
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 7) Rusia se la anexa
 if(t>27.2){const o=clamp((t-27.2)/.3,0,1);let A='';const q=S([34.2,45.3]);A+=flagCirc(q[0]+170,q[1]-110,50,'ru',t-27.6);
  A+=stickerV(540,330,'RUSIA SE LA ANEXA',t-27.5,54,0,'#e53935','#fff')+stampV(540,450,'18 MAR 2014',t-28.0,'#ffd60a',0,44);
  A+=`<rect x="170" y="1560" width="740" height="150" rx="12" fill="#111" opacity="${.88*clamp((t-28.2)/.3,0,1)}"/><text x="540" y="1630" text-anchor="middle" ${FF} font-size="40" fill="#fff" opacity="${clamp((t-28.3)/.3,0,1)}">EN MENOS DE</text><text x="540" y="1685" text-anchor="middle" ${FF} font-size="46" fill="#ffd60a" opacity="${clamp((t-28.5)/.3,0,1)}">TRES SEMANAS</text>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 const DT=[[0,'1954'],[5.0,'1954–1991'],[8.8,'1991'],[17.4,'FEB 2014'],[23.6,'MAR 2014']];const dt=DT.filter(d=>t>=d[0]).pop()[1];
 g+=`<rect x="40" y="170" width="${dt.length*22+40}" height="70" rx="6" fill="#222" opacity=".88"/><text x="60" y="218" ${FF} font-size="36" fill="#fff">${dt}</text>`;
 g+=`<rect width="1080" height="1920" fill="#000" opacity="${1-clamp(t/.4,0,1)}"/>`;
 return g;});
whenReady(['assets/bsea_day.jpg','assets/casia_day.jpg','assets/sev_hls.webp']);
