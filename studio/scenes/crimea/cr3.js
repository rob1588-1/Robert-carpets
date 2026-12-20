// CRIMEA parte 3: pagada con sangre -> guerra de Crimea (sitio de Sebastopol) -> 2a GM (250 dias) -> 1944 deportacion de los tartaros a Asia Central -> Yalta 1945
regMap('casia','assets/casia_day.jpg',[24,68],[80,22]);
regMap('bsea','assets/bsea_day.jpg',[18,62],[50,34]);
const D=30;
const CRP=subPath('Russia',b=>b[0][0]>32&&b[1][0]<37&&b[0][1]>44&&b[1][1]<46.6);
const CA=P([32.4,46.3]),CB=P([36.7,44.3]);
const CCOL={Russia:'#ff8a80',Ukraine:'#fff176',Belarus:'#a5d6a7',Moldova:'#f48fb1',Romania:'#ce93d8',Bulgaria:'#80cbc4',Turkey:'#ffb74d',Greece:'#81d4fa',Georgia:'#bcaaa4',Poland:'#b39ddb',Lithuania:'#c5e1a5',Latvia:'#ffcc80',Estonia:'#90caf9',Finland:'#b2dfdb',Kazakhstan:'#e6ee9c',Armenia:'#ffab91',Azerbaijan:'#9fa8da',Hungary:'#dce775',Slovakia:'#80deea',Serbia:'#ef9a9a',Syria:'#d7ccc8',Iraq:'#ffe0b2',Iran:'#c8e6c9',Cyprus:'#ffe082',Uzbekistan:'#f8bbd0',Turkmenistan:'#b2ebf2',Tajikistan:'#d1c4e9',Kyrgyzstan:'#c5cae9',Afghanistan:'#ffe0b2',Pakistan:'#dcedc8','Saudi Arabia':'#fff9c4',Egypt:'#ffe0b2',Jordan:'#b3e5fc',Israel:'#e1bee7',Lebanon:'#c8e6c9',Kuwait:'#ffccbc',Mongolia:'#b2dfdb',China:'#ffcdd2'};
const BDN=Object.keys(CCOL).concat(['Macedonia','North Macedonia','Albania','Bosnia and Herz.','Montenegro','Kosovo','Croatia','Austria','Czechia','Slovenia','Italy','Sweden','Norway','Libya','Sudan','India','Qatar','United Arab Emirates','Oman','Yemen','Palestine','Bahrain']).filter(n=>byName[n]);
const BD=BDN.map(n=>CP(n)).join(' ');
const RUnoCR=subPath('Russia',b=>!(b[0][0]>32&&b[1][0]<37&&b[0][1]>44&&b[1][1]<46.6));
const CFILL=Object.keys(CCOL).filter(n=>byName[n]).map(n=>`<path d="${n==='Russia'?RUnoCR:CP(n)}" fill="${CCOL[n]}"/>`).join('')+`<path d="${CRP}" fill="#fff3cf"/>`;
const sh=(x,y,txt,fs,o,an='middle',w=800)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#000" opacity="${.6*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#fff" opacity="${o}">${txt}</text>`;
const head=(pts,u,col,s=1)=>{if(u<=0)return '';const [p,a]=headOf(pts,u);return `<path transform="translate(${p[0]},${p[1]}) rotate(${a}) scale(${s})" d="M16 0 L-13 -15 L-6 0 L-13 15Z" fill="${col}" stroke="#111" stroke-width="2"/>`;};
FL.ct=(w,h)=>{const s=h/12;return `<rect width="${w}" height="${h}" fill="#00a3dd"/><g transform="translate(${w*.2},${h*.28}) scale(${s/1.6})" fill="none" stroke="#f5c400" stroke-width="1.6" stroke-linecap="round"><path d="M0 4V-3M-3.2 -.6H3.2M-3.2 -.6V-3.4M3.2 -.6V-3.4M-1.6 4H1.6"/></g>`;};
FL.ot=(w,h)=>`<rect width="${w}" height="${h}" fill="#c8102e"/><circle cx="${w*.42}" cy="${h/2}" r="${h*.25}" fill="#fff"/><circle cx="${w*.47}" cy="${h/2}" r="${h*.2}" fill="#c8102e"/><path transform="translate(${w*.62},${h/2}) scale(${h*.1})" d="M0 -1L.29 -.4L.95 -.31L.48 .15L.59 .81L0 .5L-.59 .81L-.48 .15L-.95 -.31L-.29 -.4Z" fill="#fff"/>`;
FL.ra=(w,h)=>`<rect width="${w}" height="${h}" fill="#fff"/><path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="#1d4fb0" stroke-width="${h*.16}"/>`;
const crFill=(col,o,id)=>{if(o<=0)return '';return `<defs><clipPath id="${id}"><path d="${CRP}"/></clipPath></defs><g clip-path="url(#${id})" opacity="${o}"><rect x="${CA[0]}" y="${CA[1]}" width="${CB[0]-CA[0]}" height="${CB[1]-CA[1]}" fill="${col}"/></g>`;};
// velero de guerra (mediados del XIX) con bandera
function sailTop(x,y,len,ang,t,flag,seed=0){const s=len/100,sw=Math.sin(t*2+seed)*1.5;let sails='';[-14,6,24].forEach((mx,i)=>{const w=i==1?40:34;sails+=`<path d="M${mx-3} ${-w/2} Q${mx+5+sw} 0 ${mx-3} ${w/2} L${mx-7} ${w/2} Q${mx+1+sw} 0 ${mx-7} ${-w/2}Z" fill="#f4efe2" stroke="#8a7f68" stroke-width=".8"/><circle cx="${mx-5}" cy="0" r="1.6" fill="#4a3220"/>`;});
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><path d="M-75 0 Q-62 -6 -48 0 Q-62 6 -75 0Z" fill="#fff" opacity=".4"/><ellipse cx="5" cy="7" rx="50" ry="13" fill="#000" opacity=".3" filter="url(#bl6)"/><path d="M46 0 L34 -9 L-40 -10 L-46 -6 L-46 6 L-40 10 L34 9Z" fill="#2b2b2b" stroke="#111" stroke-width="1.5"/><path d="M32 -6 L-40 -7 L-40 7 L32 6Z" fill="#b08a5a"/><path d="M46 0 L62 0" stroke="#3b2a18" stroke-width="2.2"/>${sails}<g transform="translate(-60,-8)"><rect x="-1" y="-1" width="20" height="15" fill="#000" opacity=".3"/>${FL[flag](18,13)}</g></g>`;}
// tren visto desde arriba: locomotora + vagones de carga
function trainTop(pts,u,t,n=7,gap=.012){if(u<=0||u>=1)return '';let g='';for(let i=n-1;i>=0;i--){const ui=u-i*gap;if(ui<=0)continue;const [p,a]=headOf(pts,ui);const loco=i==0;
  g+=`<g transform="translate(${p[0]},${p[1]}) rotate(${a}) scale(1.5)"><rect x="-15" y="-7" width="30" height="14" rx="2" fill="#000" opacity=".35" transform="translate(3,3)"/><rect x="-14" y="-6.5" width="28" height="13" rx="2" fill="${loco?'#1e1e1e':'#6b3b22'}" stroke="#111" stroke-width="1.2"/>${loco?'<circle cx="8" cy="0" r="3.5" fill="#444"/>':'<path d="M-12 0H12" stroke="#4a2814" stroke-width="1.5"/>'}</g>`;
  if(loco){for(let k=0;k<5;k++){const q=((t*1.6+k/5)%1);const [ps]=headOf(pts,Math.max(.001,ui-q*.03));g+=`<circle cx="${ps[0]}" cy="${ps[1]-6-q*14}" r="${5+q*12}" fill="#ddd" opacity="${.5*(1-q)}" filter="url(#bl6)"/>`;}}}return g;}
const DEP=[[34.1,44.95],[35.4,46.8],[37.6,47.1],[39.7,47.2],[44.5,48.7],[46.0,51.5],[50.1,53.2],[55.1,51.8],[57.2,50.3],[61.7,46.8],[65.5,44.85],[69.24,41.3]];
const K=[[0,34.2,45.0,3.2],[2.8,34.0,44.95,3.3],[4.0,31.8,43.4,1.75],[6.2,32.2,43.7,1.85],[7.4,33.65,44.72,4.6],[10.4,33.65,44.72,4.8],[11.6,34.1,45.6,2.9],[13.4,34.0,45.3,3.1],[14.4,33.65,44.72,4.6],[16.4,33.65,44.72,4.8],[17.8,51.8,49.2,0.62],[24.6,52.2,49.2,0.64],[26.0,34.16,44.6,4.4],[30,34.16,44.6,4.6]];
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`;
 const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';M+=(z<1.6?mapImg('casia',1,sty):'')+mapImg('bsea',1,sty);
 const m0=MAPS.casia;if(!m0.land)m0.land=landPath(20,18,84,72);
 M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${m0.x} ${m0.y} h${m0.w} v${m0.h} h${-m0.w}Z ${m0.land}"/></clipPath></defs><rect x="${m0.x}" y="${m0.y}" width="${m0.w}" height="${m0.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 M+=`<g opacity=".38">${CFILL}</g>`;
 M+=`<path d="${BD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${BD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;
 // Crimea roja (sangre) al inicio; tartaros (celeste) que desaparecen en 1944
 M+=crFill('#c8102e',winE(t,.2,3.6,.6,.6)*.5,'crS');
 const oT=winE(t,17.6,30,.4,.1)*(1-clamp((t-20.6)/2.2,0,1));M+=crFill('#00a3dd',oT*.55,'crT');
 const pul=.75+.25*Math.sin(t*5);M+=`<path d="${CRP}" fill="none" stroke="${t<3.6?'#ff3b4a':'#ffd60a'}" stroke-width="${3.5/z}" opacity="${.8*pul}"/>`;
 g+=`<g transform="${camT(c)}">${M}</g>`;
 const lab=(n,ll,fs,o,w)=>{const q=S(ll);if(q[1]<270)return '';return sh(q[0],q[1],n,fs,o,'middle',w||(fs<32?600:800));};
 const city=(n,ll,o,big=1,dx=16,an='start')=>{if(o<=0)return '';const q=S(ll);return `<circle cx="${q[0]}" cy="${q[1]}" r="${big?8:6}" fill="none" stroke="#fff" stroke-width="3" opacity="${o}"/><circle cx="${q[0]}" cy="${q[1]}" r="${big?10:8}" fill="none" stroke="#000" stroke-width="1.5" opacity="${.5*o}"/>`+sh(q[0]+dx,q[1]+10,n,big?32:26,o,an,big?800:600);};
 if(z<1.0){[['Rusia',[50,56],44],['Ucrania',[31.5,49.2],28],['Kazajistán',[67,48.5],40],['Uzbekistán',[63.5,41.2],30],['Turkmenistán',[59,39.2],26],['Turquía',[34,39.2],30],['Irán',[54,32.5],34],['Mar Negro',[34.5,43.2],24],['Mar Caspio',[50.8,42.0],24],['Mar de Aral',[60.2,45.2],20]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});}
 else if(z<2.6){[['Ucrania',[31.5,47.5],40],['Rusia',[39.5,47.0],40],['Turquía',[33.5,39.6],40],['Rumania',[25.4,45.4],28],['Bulgaria',[25.2,42.7],28],['Mar Negro',[33.8,43.2],34]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});}
 else if(z<4){[['Mar Negro',[33.0,44.0],34],['Mar de Azov',[36.0,46.0],30],['Ucrania',[33.6,46.6],34],['Rusia',[38.3,45.6],34]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});}
 else{[['Mar Negro',[33.3,44.35],34]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});}
 // ===== 1) pagada con sangre
 if(t<4.0){const o=winE(t,.2,4.0,.3,.4);g+=`<g opacity="${o}">`+stickerV(540,330,'PAGADA CON SANGRE',t-.5,56,0,'#c8102e','#fff')+`</g>`;}
 // ===== 2) guerra de Crimea: flotas aliadas llegan y sitian Sebastopol
 const sv=S([33.52,44.6]);
 if(t>3.6&&t<11.0){const o=winE(t,3.6,11.0,.3,.5);let A='';
  [['fr',0],['gb',1],['ot',2],['fr',3],['gb',4],['ot',5]].forEach(([f,i])=>{const pts=routeS(S,[[29.2,41.3],[30.4,42.3+i*.08],[32.0,43.4+(i%3)*.1],[33.1,44.45+(i%3)*.1],[33.4+(i%2)*.04,44.62+(i%3)*.06]],14);const u=ease(clamp((t-4.0-i*.25)/3.4,0,1));if(u>0){const [p,a]=headOf(pts,Math.max(u,.02));A+=sailTop(p[0],p[1],z>3?110:70,a,t,f,i);}});
  A+=city('Estambul',[28.98,41.01],clamp((t-3.8)/.4,0,1)*(z<3?1:0));
  if(t>7.6){const k=clamp((t-7.8)/1.0,0,1);const R0=90*z/4.6;A+=`<circle cx="${sv[0]}" cy="${sv[1]}" r="${R0*2.2}" fill="none" stroke="#ff3b4a" stroke-width="7" stroke-dasharray="22 14" opacity="${k}" transform="rotate(${t*8} ${sv[0]} ${sv[1]})"/>`;
   for(let i=0;i<8;i++){const R=rng(i+3);const a=R()*6.28,d=R2=>R0*(1.2+R()*.9);const kk=((t*.8+R())%1);A+=burstV(sv[0]+Math.cos(a)*R0*1.4,sv[1]+Math.sin(a)*R0*1.4,kk,'#ffb347',34);}}
  A+=city('Sebastopol',[33.52,44.6],1,1,22);
  [['fr',-150],['gb',-50],['ot',50]].forEach(([f,dx],i)=>{A+=flagCirc(540+dx*1.2-30,1560,46,f,t-4.4-i*.15);});A+=`<text x="${540+60*1.2+40}" y="1575" ${FF} font-size="40" fill="#fff" stroke="#000" stroke-width="6" paint-order="stroke" opacity="${clamp((t-5)/.3,0,1)}">VS</text>`+flagCirc(540+150*1.2+20,1560,46,'ra',t-5.2);
  A+=stickerV(540,330,'GUERRA DE CRIMEA',t-4.0,54,0)+stampV(540,450,'1854 – 1855',t-4.6,'#ffd60a',0,44);
  if(t>8.0)A+=`<g opacity="${clamp((t-8.0)/.3,0,1)}">`+stickerV(540,1700,'SITIO: CASI UN AÑO',t-8.0,46,0,'#ff3b4a','#fff')+`</g>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 3) 2a GM: los alemanes entran por el norte y sitian Sebastopol 250 dias
 if(t>11.0&&t<17.8){const o=winE(t,11.0,17.8,.3,.5);let A='';
  [[[33.6,46.6],[33.8,45.9],[33.9,45.2],[33.6,44.75]],[[34.0,46.5],[34.4,45.6],[34.6,45.1],[34.2,44.7]],[[35.0,46.2],[35.3,45.4],[36.4,45.3]]].forEach((r,i)=>{const pts=routeS(S,r,14);const u=ease(clamp((t-11.6-i*.3)/1.8,0,1));A+=trailV(pts,u,'#5a5a5a',12,'',1)+head(pts,u,'#5a5a5a',1.3);if(u>0){const [p]=headOf(pts,u);A+=flagCirc(p[0]+28,p[1]-36,24,'dn',u*2);}});
  if(t>14.2){const k=clamp((t-14.4)/.8,0,1);const R0=90*z/4.6;A+=`<circle cx="${sv[0]}" cy="${sv[1]}" r="${R0*2.2}" fill="none" stroke="#9e9e9e" stroke-width="9" stroke-dasharray="22 14" opacity="${k}" transform="rotate(${-t*8} ${sv[0]} ${sv[1]})"/>`;for(let i=0;i<10;i++){const R=rng(i+30);const a=R()*6.28;const kk=((t*.9+R())%1);A+=fireballV(sv[0]+Math.cos(a)*R0*(.6+R()*.9),sv[1]+Math.sin(a)*R0*(.6+R()*.9),kk,30,i+60);}
   const n=Math.round(250*ease(clamp((t-14.6)/2.2,0,1)));A+=`<rect x="290" y="1520" width="500" height="190" rx="12" fill="#111" opacity=".88"/><text x="540" y="1625" text-anchor="middle" ${FF} font-size="96" fill="#ff5a6a">${n}</text><text x="540" y="1685" text-anchor="middle" ${FF} font-size="36" fill="#fff">DÍAS DE ASEDIO</text>`;}
  A+=city('Sebastopol',[33.52,44.6],clamp((t-14.0)/.3,0,1),1,22);
  A+=stickerV(540,330,'SEGUNDA GUERRA MUNDIAL',t-11.4,48,0)+stampV(540,450,'1941 – 1942',t-12.0,'#ffd60a',0,44);
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 4) 1944: deportacion de los tartaros
 if(t>17.6&&t<26.4){const o=winE(t,17.6,26.4,.3,.5);let A='';const pts=routeS(S,DEP,10);const u=ease(clamp((t-19.0)/5.0,0,1));
  A+=trailV(pts,u,'#00a3dd',7,'14 10',1);A+=trainTop(pts,u,t,7,.02);
  for(let i=1;i<10;i++){const ui=i/10;if(u>ui+.03){const [p]=headOf(pts,ui);A+=`<g opacity="${clamp((u-ui-.03)/.05,0,1)}"><circle cx="${p[0]}" cy="${p[1]+16}" r="6" fill="#111" stroke="#fff" stroke-width="1.5"/></g>`;}}
  A+=city('Crimea',[34.1,44.95],1,1,16,'start')+city('Taskent',[69.24,41.3],clamp((t-23.6)/.4,0,1),1,-18,'end')+city('Samarcanda',[66.96,39.65],clamp((t-23.8)/.4,0,1),0,-16,'end');
  A+=stickerV(540,330,'STALIN DEPORTA A LOS TÁRTAROS',t-18.0,38,0,'#00a3dd','#fff')+stampV(540,440,'18 DE MAYO DE 1944',t-18.6,'#ffd60a',0,36);
  const n=ease(clamp((t-19.4)/2.6,0,1));A+=`<rect x="120" y="1470" width="840" height="270" rx="12" fill="#111" opacity="${.88*clamp((t-19.2)/.3,0,1)}"/><text x="540" y="1580" text-anchor="middle" ${FF} font-size="90" fill="#5ad0ff" opacity="${clamp((t-19.3)/.3,0,1)}">≈${(Math.round(n*191000/1000)*1000).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')}</text><text x="540" y="1640" text-anchor="middle" ${FF} font-size="36" fill="#fff" opacity="${clamp((t-19.4)/.3,0,1)}">DEPORTADOS EN SOLO 3 DÍAS</text><text x="540" y="1700" text-anchor="middle" ${FF} font-size="34" fill="#ff5a6a" opacity="${clamp((t-23.0)/.4,0,1)}">MILES MURIERON EN EL CAMINO</text>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 5) Yalta 1945
 if(t>25.8){const o=clamp((t-25.8)/.4,0,1);let A='';const y=S([34.16,44.5]);
  A+=`<circle cx="${y[0]}" cy="${y[1]}" r="${30+8*Math.sin(t*5)}" fill="#ffd60a" opacity=".35"/>`+city('Yalta',[34.16,44.5],1,1,22);
  [['us',-260],['gb',0],['su',260]].forEach(([f,dx],i)=>{A+=flagCirc(540+dx,1480,60,f,t-26.6-i*.25);});
  A+=`<rect x="120" y="1580" width="840" height="150" rx="12" fill="#111" opacity="${.88*clamp((t-27.2)/.3,0,1)}"/><text x="540" y="1648" text-anchor="middle" ${FF} font-size="40" fill="#fff" opacity="${clamp((t-27.3)/.3,0,1)}">LOS ALIADOS DECIDEN</text><text x="540" y="1700" text-anchor="middle" ${FF} font-size="40" fill="#ffd60a" opacity="${clamp((t-27.6)/.3,0,1)}">EL FUTURO DE EUROPA</text>`;
  A+=stickerV(540,330,'CONFERENCIA DE YALTA',t-26.2,50,0)+stampV(540,450,'FEBRERO 1945',t-26.8,'#ffd60a',0,44);
  g+=`<g opacity="${o}">${A}</g>`;}
 const DT=[[0,'1854–1944'],[3.6,'1854'],[11.0,'1941'],[17.6,'1944'],[25.8,'1945']];const dt=DT.filter(d=>t>=d[0]).pop()[1];
 g+=`<rect x="40" y="170" width="${dt.length*22+40}" height="70" rx="6" fill="#222" opacity=".88"/><text x="60" y="218" ${FF} font-size="36" fill="#fff">${dt}</text>`;
 g+=`<rect width="1080" height="1920" fill="#000" opacity="${1-clamp(t/.4,0,1)}"/>`;
 return g;});
whenReady(['assets/bsea_day.jpg','assets/casia_day.jpg']);
