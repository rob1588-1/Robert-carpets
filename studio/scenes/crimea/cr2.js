// CRIMEA parte 2
regMap('bsea','assets/bsea_day.jpg',[18,62],[50,34]);regMap('bnor','assets/bnor_day.jpg',[18,70],[50,62]);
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
const sh=(x,y,txt,fs,o,an='middle',w=800)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#000" opacity="${.6*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#fff" opacity="${o}">${txt}</text>`;
const head=(pts,u,col,s=1)=>{if(u<=0)return '';const [p,a]=headOf(pts,u);return `<path transform="translate(${p[0]},${p[1]}) rotate(${a}) scale(${s})" d="M16 0 L-13 -15 L-6 0 L-13 15Z" fill="${col}" stroke="#111" stroke-width="2"/>`;};
// bandera tartara de Crimea (azul claro con tamga dorada)
FL.ct=(w,h)=>{const s=h/12;return `<rect width="${w}" height="${h}" fill="#00a3dd"/><g transform="translate(${w*.2},${h*.28}) scale(${s/1.6})" fill="none" stroke="#f5c400" stroke-width="1.6" stroke-linecap="round"><path d="M0 4V-3M-3.2 -.6H3.2M-3.2 -.6V-3.4M3.2 -.6V-3.4M-1.6 4H1.6"/></g>`;};
// galera griega vista desde arriba
function galleyTop(x,y,len,ang,t,seed=0){const s=len/100,ph=t*9+seed;let o='';for(let i=0;i<9;i++){const ox=-30+i*7.5,sw=Math.sin(ph+i*.25)*5;o+=`<path d="M${ox} -9 L${ox+sw} -21 M${ox} 9 L${ox+sw} 21" stroke="#3b2a18" stroke-width="1.6"/>`;}
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><ellipse cx="4" cy="6" rx="52" ry="14" fill="#000" opacity=".3" filter="url(#bl6)"/><path d="M-70 0 Q-60 -5 -50 0 Q-60 5 -70 0Z" fill="#fff" opacity=".35"/>${o}<path d="M50 0 L36 -9 L-40 -10 Q-48 -6 -50 0 Q-48 6 -40 10 L36 9Z" fill="#8a5a2b" stroke="#3b2a18" stroke-width="1.5"/><path d="M34 -5 L-38 -6 L-38 6 L34 5Z" fill="#a8743c"/><path d="M50 0 L60 0" stroke="#3b2a18" stroke-width="3"/><circle cx="44" cy="-3" r="1.6" fill="#fff"/><circle cx="44" cy="3" r="1.6" fill="#fff"/><rect x="-2" y="-19" width="7" height="38" fill="#f1e6cf" stroke="#7a6a4a" stroke-width="1"/><rect x="-2" y="-19" width="7" height="6" fill="#b3261e"/><rect x="-2" y="13" width="7" height="6" fill="#b3261e"/></g>`;}
// relleno con bandera dentro de Crimea (coordenadas de mundo)
const crFill=(cols,o,id,tat=0)=>{if(o<=0)return '';const x=CA[0],y=CA[1],w=CB[0]-CA[0],h=CB[1]-CA[1];let r='';if(tat){r=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#00a3dd"/>`;}else cols.forEach((c,i)=>{r+=`<rect x="${x}" y="${y+i*h/cols.length}" width="${w}" height="${h/cols.length+1}" fill="${c}"/>`;});
 return `<defs><clipPath id="${id}"><path d="${CRP}"/></clipPath></defs><g clip-path="url(#${id})" opacity="${o}">${r}</g>`;};
// CRIMEA parte 2: Kanato de Crimea (otomano) -> jinetes cazan personas -> +2 millones de esclavos (Caffa) -> 1571 Moscu en llamas -> 1783 Catalina, Sebastopol -> puerto que no se congela
const K=[[0,34.2,46.3,2.2],[3.4,34.2,46.3,2.25],[4.6,31.4,44.6,1.6],[6.8,31.5,44.7,1.65],[8.0,31.8,51.0,1.05],[11.4,32.0,51.0,1.07],[12.6,33.0,43.8,1.85],[15.6,33.1,43.9,1.9],[16.8,37.4,54.4,2.0],[19.6,37.5,54.5,2.1],[20.8,34.3,45.0,3.2],[25.0,34.2,44.95,3.4],[26.4,31.5,53.2,1.0],[30,31.5,53.2,1.02]];
FL.ra=(w,h)=>`<rect width="${w}" height="${h}" fill="#fff"/><path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="#1d4fb0" stroke-width="${h*.16}"/>`;
FL.ot=(w,h)=>`<rect width="${w}" height="${h}" fill="#c8102e"/><circle cx="${w*.42}" cy="${h/2}" r="${h*.25}" fill="#fff"/><circle cx="${w*.47}" cy="${h/2}" r="${h*.2}" fill="#c8102e"/><path transform="translate(${w*.62},${h/2}) scale(${h*.1})" d="M0 -1L.29 -.4L.95 -.31L.48 .15L.59 .81L0 .5L-.59 .81L-.48 .15L-.95 -.31L-.29 -.4Z" fill="#fff"/>`;
// territorio del kanato (aprox.: Crimea y la estepa al norte del mar Negro)
const KHAN=[[29.6,46.6],[30.6,47.5],[32.6,47.9],[35.2,47.7],[37.8,47.4],[39.6,47.0],[39.2,46.3],[37.6,45.9],[36.6,45.3],[35.4,44.9],[33.6,44.35],[32.4,45.3],[31.1,46.3]];
const OTTO=['Turkey','Bulgaria','Greece','Romania','Moldova','Serbia','Macedonia','North Macedonia','Albania','Bosnia and Herz.','Montenegro','Kosovo'].filter(n=>byName[n]);
// jinete visto desde arriba
function riderTop(x,y,s,ang,t,seed=0){const ph=t*14+seed,b=Math.sin(ph)*1.2;return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><ellipse cx="-26" cy="${b}" rx="16" ry="9" fill="#d8c3a0" opacity=".45" filter="url(#bl6)"/><ellipse cx="3" cy="5" rx="17" ry="7" fill="#000" opacity=".3" filter="url(#bl2)"/><path d="M-16 0 Q-22 ${2+b*2} -26 ${b*3}" stroke="#2a1a0e" stroke-width="2.5" fill="none"/><ellipse cx="0" cy="0" rx="15" ry="6.5" fill="#6b4226"/><path d="M12 -2.5 L22 -1.8 Q26 0 22 1.8 L12 2.5Z" fill="#5a361e"/><circle cx="-1" cy="0" r="5.2" fill="#2f5d8a" stroke="#1a2a3a" stroke-width="1"/><circle cx="0" cy="0" r="3" fill="#8b1e1e"/><path d="M2 -5 L12 -12" stroke="#ddd" stroke-width="1.2"/></g>`;}
// velero de guerra del siglo XVIII visto desde arriba
function sailTop(x,y,len,ang,t,flag='ra',seed=0){const s=len/100,sw=Math.sin(t*2+seed)*1.5;let sails='';[-14,6,24].forEach((mx,i)=>{const w=i==1?40:34;sails+=`<path d="M${mx-3} ${-w/2} Q${mx+5+sw} 0 ${mx-3} ${w/2} L${mx-7} ${w/2} Q${mx+1+sw} 0 ${mx-7} ${-w/2}Z" fill="#f4efe2" stroke="#8a7f68" stroke-width=".8"/><circle cx="${mx-5}" cy="0" r="1.6" fill="#4a3220"/>`;});
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><path d="M-75 0 Q-62 -6 -48 0 Q-62 6 -75 0Z" fill="#fff" opacity=".4"/><ellipse cx="5" cy="7" rx="50" ry="13" fill="#000" opacity=".3" filter="url(#bl6)"/><path d="M46 0 L34 -9 L-40 -10 L-46 -6 L-46 6 L-40 10 L34 9Z" fill="#5b3a22" stroke="#2a1a0e" stroke-width="1.5"/><path d="M32 -6 L-40 -7 L-40 7 L32 6Z" fill="#b08a5a"/><path d="M46 0 L62 0" stroke="#3b2a18" stroke-width="2.2"/>${sails}<g transform="translate(-58,-6)"><path d="M12 6 L0 6" stroke="#333" stroke-width="1"/><rect x="-14" y="0" width="14" height="10" fill="#000" opacity=".3"/><g>${FL[flag](14,10)}</g></g></g>`;}
const snow=(x,y,s,o)=>o<=0?'':`<g transform="translate(${x},${y}) scale(${s})" opacity="${o}" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M0 -14V14M-12 -7L12 7M-12 7L12 -7"/></g>`;
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`;
 const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';M+=mapImg('bsea',1,sty)+(z<1.5?mapImg('bnor',1,sty):'');
 const m0=MAPS.bsea,mn=MAPS.bnor;if(!m0.land)m0.land=landPath(16,32,52,72);const m={x:mn.x,y:mn.y,w:mn.w,h:m0.y+m0.h-mn.y,land:m0.land};
 M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${m.w} v${m.h} h${-m.w}Z ${m.land}"/></clipPath>
 <pattern id="hK" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45) scale(${1/z})"><rect width="14" height="14" fill="#00a3dd" opacity=".35"/><rect width="5" height="14" fill="#00a3dd" opacity=".85"/></pattern>
 <pattern id="hO" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-45) scale(${1/z})"><rect width="14" height="14" fill="#c8102e" opacity=".25"/><rect width="5" height="14" fill="#c8102e" opacity=".75"/></pattern></defs><rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 M+=`<g opacity=".38">${CFILL}</g>`;
 // imperio otomano (rayado rojo) y kanato (rayado azul)
 const oO=winE(t,4.6,16.4,.6,.6);if(oO>0)M+=`<g opacity="${oO*.8}">${OTTO.map(n=>`<path d="${CP(n)}" fill="url(#hO)"/>`).join('')}</g>`;
 const oK=winE(t,.4,21.6,.6,.8);const KP='M'+KHAN.map(ll=>P(ll).map(v=>v.toFixed(1)).join(' ')).join('L')+'Z';
 if(oK>0)M+=`<path d="${KP}" fill="url(#hK)" opacity="${oK*.85}"/><path d="${KP}" fill="none" stroke="#00a3dd" stroke-width="${4/z}" opacity="${oK}"/>`;
 M+=`<path d="${BD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${BD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;
 // Crimea: tartara -> rusa en 1783
 M+=crFill(null,(1-clamp((t-21.4)/.8,0,1))*.45,'crT',1);
 M+=crFill(['#fff','#0039a6','#d52b1e'],clamp((t-21.6)/1.0,0,1)*.5,'crR');
 // hielo en el Baltico
 const oI=clamp((t-27.0)/1.2,0,1);if(oI>0){const ice=[[[20.5,60.9],[30.6,60.9],[30.6,59.55],[27,59.35],[24,59.2],[22,59.3],[20.5,59.8]],[[17.5,62.5],[25.5,62.5],[22.8,61.0],[21,60.3],[18.5,60.2]]].map(r=>'M'+r.map(ll=>P(ll).map(v=>v.toFixed(1)).join(' ')).join('L')+'Z').join(' ');M+=`<g clip-path="url(#seaC)" opacity="${oI}"><path d="${ice}" fill="#eef7ff" opacity=".85" filter="url(#bl2)"/></g>`;}
 const pul=.75+.25*Math.sin(t*5);M+=`<path d="${CRP}" fill="none" stroke="#ffd60a" stroke-width="${3.5/z}" opacity="${.8*pul}"/>`;
 g+=`<g transform="${camT(c)}">${M}</g>`;
 if(t>21.4&&t<23.2)g+=`<g transform="${camT(c)}">${zapV(CRP,'#fff3a0',t,winE(t,21.4,23.2,.15,.4),8,.035,.05,3,z)}</g>`;
 const lab=(n,ll,fs,o,w)=>{const q=S(ll);if(q[1]<270)return '';return sh(q[0],q[1],n,fs,o,'middle',w||(fs<32?600:800));};
 const city=(n,ll,o,big=1,dx=16,an='start')=>{if(o<=0)return '';const q=S(ll);return `<circle cx="${q[0]}" cy="${q[1]}" r="${big?8:6}" fill="none" stroke="#fff" stroke-width="3" opacity="${o}"/><circle cx="${q[0]}" cy="${q[1]}" r="${big?10:8}" fill="none" stroke="#000" stroke-width="1.5" opacity="${.5*o}"/>`+sh(q[0]+dx,q[1]+10,n,big?32:26,o,an,big?800:600);};
 const oL=clamp((t-.2)/.5,0,1);
 if(z<2.6){[['Rusia',[42.5,53.0],46],['Ucrania',[30.6,49.2],42],['Bielorrusia',[28.0,53.4],30],['Polonia',[21.0,52.0],34],['Turquía',[33.5,39.3],42],['Rumania',[24.8,45.6],30],['Bulgaria',[25.2,42.7],28],['Grecia',[22.0,39.6],30],['Moldavia',[28.6,47.3],22],['Georgia',[43.6,42.2],24],['Mar Negro',[34.0,43.0],34],['Mar de Azov',[36.8,46.3],22],['Mar Báltico',[19.6,57.0],28],['Finlandia',[26.5,61.5],30]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,oL*(n.startsWith('Mar')?.95:1));});}
 else{[['Mar Negro',[33.0,43.9],34],['Mar de Azov',[36.2,46.0],30],['Ucrania',[33.6,46.75],34],['Rusia',[38.6,45.6],34]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});}
 // ===== 1) Kanato de Crimea
 if(t<4.8){const o=winE(t,.3,4.8,.3,.4);const q=S([33.88,44.75]);g+=`<g opacity="${o}">`+city('Bajchisarái',[33.88,44.75],clamp((t-.8)/.4,0,1),1,-16,'end')+flagCirc(S([35.0,47.0])[0],S([35.0,47.0])[1],48,'ct',t-.8)+stickerV(540,330,'KANATO DE CRIMEA',t-.4,54,0,'#00a3dd','#fff')+stampV(540,470,'1441',t-1.2,'#ffd60a',0,52)+`</g>`;}
 // ===== 2) protegido por el imperio otomano
 if(t>4.6&&t<8.2){const o=winE(t,4.6,8.2,.3,.4);let A='';const pts=routeS(S,[[28.98,41.01],[30.6,42.6],[33.4,44.4]],14);const u=ease(clamp((t-5.2)/1.2,0,1));A+=trailV(pts,u,'#c8102e',9,'16 10',1)+head(pts,u,'#c8102e',1.1);
  A+=city('Estambul',[28.98,41.01],1);const q=S([35.8,40.7]);A+=flagCirc(q[0],q[1],52,'ot',t-5.0);
  A+=`<rect x="140" y="1500" width="800" height="200" rx="12" fill="#111" opacity="${.88*clamp((t-5.6)/.4,0,1)}"/><text x="540" y="1585" text-anchor="middle" ${FF} font-size="40" fill="#fff" opacity="${clamp((t-5.7)/.4,0,1)}">PROTEGIDO POR EL</text><text x="540" y="1650" text-anchor="middle" ${FF} font-size="50" fill="#ff5a6a" opacity="${clamp((t-5.9)/.4,0,1)}">IMPERIO OTOMANO</text>`;
  A+=stampV(540,330,'1475',t-5.0,'#ffd60a',0,52);g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 3) jinetes hacia el norte
 const TG=[['Lviv',[24.03,49.84]],['Lublin',[22.57,51.25]],['Kiev',[30.52,50.45]],['Poltava',[34.55,49.59]],['Kursk',[36.19,51.73]],['Tula',[37.62,54.19]],['Riazán',[39.74,54.63]],['Moscú',[37.62,55.75]]];
 if(t>7.8&&t<12.6){const o=winE(t,7.8,12.6,.3,.5);let A='';
  TG.forEach(([n,ll],i)=>{const t0=8.3+i*.28;const st=[33.8,46.1];const mid=[(st[0]+ll[0])/2+(i%2?1.2:-1.2),(st[1]+ll[1])/2];const pts=routeS(S,[st,mid,ll],14);const u=ease(clamp((t-t0)/1.9,0,1));
   A+=trailV(pts,u,'#00a3dd',7,'',1)+head(pts,u,'#00a3dd',.9);if(u>0&&u<1){const [p,a]=headOf(pts,u);[[0,0],[-26,-14],[-26,14]].forEach(([dx,dy],k)=>{const rr=a*Math.PI/180;A+=riderTop(p[0]+1.5*(dx*Math.cos(rr)-dy*Math.sin(rr)),p[1]+1.5*(dx*Math.sin(rr)+dy*Math.cos(rr)),1.6,a,t,i*3+k);});}
   A+=city(n,ll,clamp((t-t0-1.4)/.4,0,1),0);
   if(u>=1){const k=(t-t0-1.9);if(k>0&&k<.8)A+=burstV(S(ll)[0],S(ll)[1],k/.8,'#ff3b4a',50);}});
  A+=stickerV(540,330,'CAZABAN PERSONAS',t-8.4,54,0,'#ff3b4a','#fff')+`<g opacity="${clamp((t-8.9)/.3,0,1)}">`+stickerV(540,430,'SIGLOS XV – XVIII',t-8.9,36,0,'#fff','#000')+`</g>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 4) mercados de esclavos: Caffa -> Estambul
 if(t>12.4&&t<16.8){const o=winE(t,12.4,16.8,.3,.5);let A='';const cf=S([35.38,45.03]);
  A+=`<circle cx="${cf[0]}" cy="${cf[1]}" r="${26+6*Math.sin(t*6)}" fill="#ff3b4a" opacity=".35"/>`+city('Caffa',[35.38,45.03],1);
  [0,1,2].forEach(i=>{const pts=routeS(S,[[35.3,44.95],[33.8+i*.6,43.2-i*.3],[31.0,42.0],[29.1,41.15]],14);const u=ease(clamp((t-13.0-i*.5)/2.6,0,1));A+=trailV(pts,u,'#ffd60a',5,'10 10',1);if(u>0&&u<1){const [p,a]=headOf(pts,u);A+=galleyTop(p[0],p[1],80,a,t,i);}});
  A+=city('Estambul',[28.98,41.01],1);
  const n=ease(clamp((t-13.2)/2.4,0,1));A+=`<rect x="140" y="1480" width="800" height="230" rx="12" fill="#111" opacity="${.88*clamp((t-12.8)/.4,0,1)}"/><text x="540" y="1600" text-anchor="middle" ${FF} font-size="96" fill="#ff5a6a" opacity="${clamp((t-12.9)/.3,0,1)}">+${(Math.round(n*2000000)).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')}</text><text x="540" y="1670" text-anchor="middle" ${FF} font-size="38" fill="#fff" opacity="${clamp((t-13.0)/.3,0,1)}">ESLAVOS VENDIDOS COMO ESCLAVOS</text>`;
  A+=stickerV(540,330,'MERCADOS DE ESCLAVOS',t-12.8,48,0);g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 5) 1571: Moscu en llamas
 if(t>16.4&&t<21.0){const o=winE(t,16.4,21.0,.3,.5);let A='';const mq=S([37.62,55.75]);const pts=routeS(S,[[36.2,50.8],[36.6,53.0],[37.5,55.5]],14);const u=ease(clamp((t-16.8)/1.0,0,1));
  A+=trailV(pts,u,'#00a3dd',9,'',1)+head(pts,u,'#00a3dd',1.1);
  const kf=clamp((t-17.6)/.6,0,1);if(kf>0){A+=`<circle cx="${mq[0]}" cy="${mq[1]}" r="${150*kf}" fill="#ff5a1a" opacity="${.35*kf}" filter="url(#bl14)"/>`;for(let i=0;i<14;i++){const R=rng(i+7);const a=R()*6.28,d=R()*110*kf;const k=((t*.9+R())%1);A+=fireballV(mq[0]+Math.cos(a)*d,mq[1]+Math.sin(a)*d*.7,k,40+R()*30,i+3);}
   for(let i=0;i<6;i++){const k=((t*.35+i/6)%1);A+=`<circle cx="${mq[0]-30+i*14+k*60}" cy="${mq[1]-40-k*220}" r="${30+k*60}" fill="#2a2a2a" opacity="${.45*(1-k)*kf}" filter="url(#bl14)"/>`;}}
  A+=city('Moscú',[37.62,55.75],1,1,22);A+=stickerV(540,330,'MOSCÚ EN LLAMAS',t-17.8,56,0,'#ff3b4a','#fff')+stampV(540,1600,'1571',t-17.4,'#ffd60a',0,64);
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 6) 1783: Catalina la Grande, la flota llega a Sebastopol
 if(t>20.6&&t<26.8){const o=winE(t,20.6,26.8,.3,.5);let A='';
  [0,1,2,3].forEach(i=>{const pts=routeS(S,[[38.6,45.9-i*.08],[37.0,45.3],[36.55,45.0],[36.0,44.55-i*.05],[34.8,44.2+i*.03],[33.9,44.45+i*.04],[33.45+i*.05,44.62]],14);const u=ease(clamp((t-21.2-i*.4)/3.2,0,1));if(u>0){const [p,a]=headOf(pts,Math.max(u,.02));A+=sailTop(p[0],p[1],125,a,t,'ra',i);}});
  const sv=S([33.52,44.6]);A+=city('Sebastopol',[33.52,44.6],clamp((t-23.6)/.4,0,1),1,-20,'end')+burstV(sv[0],sv[1],clamp((t-23.6)/.8,0,1),'#ffd60a',80);
  A+=stickerV(540,330,'CATALINA LA GRANDE',t-21.0,52,0)+stampV(800,470,'1783',t-21.6,'#ffd60a',0,56);
  A+=`<g opacity="${clamp((t-23.8)/.3,0,1)}">`+stickerV(540,1620,'FUNDA SEBASTOPOL',t-23.8,46,0,'#fff','#000')+`</g>`;
  const q=S([35.2,45.6]);A+=flagCirc(q[0]+60,q[1]-40,46,'ru',t-22.0);
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 7) un puerto que no se congela
 if(t>26.4){const o=clamp((t-26.4)/.4,0,1);let A='';const sp=S([30.31,59.94]),sv=S([33.52,44.6]);
  A+=city('San Petersburgo',[30.31,59.94],1,1,-18,'end')+city('Sebastopol',[33.52,44.6],1,1,22);
  for(let i=0;i<7;i++){const R=rng(i+50);A+=snow(sp[0]-200+R()*260,sp[1]-30+R()*120+((t*20+i*13)%40),.9,clamp((t-27.2)/.4,0,1)*.9);}
  const kI=clamp((t-27.6)/.3,0,1);A+=`<g opacity="${kI}"><rect x="${sp[0]-170}" y="${sp[1]+50}" width="380" height="60" rx="8" fill="#5ab0ff" stroke="#000" stroke-width="3"/><text x="${sp[0]+20}" y="${sp[1]+92}" text-anchor="middle" ${FF} font-size="30" fill="#fff">SE CONGELA</text></g>`;
  const kS=clamp((t-28.2)/.3,0,1);A+=`<g opacity="${kS}"><circle cx="${sv[0]+60}" cy="${sv[1]-80}" r="${26+3*Math.sin(t*4)}" fill="#ffd60a"/><circle cx="${sv[0]+60}" cy="${sv[1]-80}" r="44" fill="#ffd60a" opacity=".3" filter="url(#bl6)"/><rect x="${sv[0]-150}" y="${sv[1]+40}" width="420" height="60" rx="8" fill="#2e9e4f" stroke="#000" stroke-width="3"/><text x="${sv[0]+60}" y="${sv[1]+82}" text-anchor="middle" ${FF} font-size="30" fill="#fff">NO SE CONGELA</text></g>`;
  A+=stickerV(540,1720,'UN PUERTO CALIENTE',t-26.7,54,0);
  g+=`<g opacity="${o}">${A}</g>`;}
 const DT=[[0,'1441'],[4.6,'1475'],[7.8,'SIGLOS XV–XVIII'],[16.4,'1571'],[20.6,'1783'],[26.4,'INVIERNO']];const dt=DT.filter(d=>t>=d[0]).pop()[1];
 g+=`<rect x="40" y="170" width="${dt.length*22+40}" height="70" rx="6" fill="#222" opacity=".88"/><text x="60" y="218" ${FF} font-size="36" fill="#fff">${dt}</text>`;
 g+=`<rect width="1080" height="1920" fill="#000" opacity="${1-clamp(t/.4,0,1)}"/>`;
 return g;});
whenReady(['assets/bsea_day.jpg','assets/bnor_day.jpg']);
