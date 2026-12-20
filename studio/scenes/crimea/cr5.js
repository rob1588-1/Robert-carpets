// CRIMEA parte 5: por que vale tanto -> flota y Bosforo -> agua y camino -> canal 85% -> puente 19 km -> ataques -> drones marinos, flota se repliega -> defenderla cada noche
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
regMap('kerch','assets/kerch_hls.webp',[36.0,45.7],[37.2,44.9]);
// dron marino visto desde arriba
function seaDroneTop(x,y,s,ang,t){return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><path d="M-14 0 L-60 -14 M-14 0 L-60 14" stroke="#fff" stroke-width="3" opacity=".55"/><path d="M-12 0 Q-40 0 -70 0" stroke="#fff" stroke-width="6" opacity=".35"/><path d="M18 0 L8 -5 L-14 -5 L-14 5 L8 5Z" fill="#3a3f44" stroke="#111" stroke-width="1.2"/><rect x="-6" y="-2.5" width="8" height="5" fill="#1d2226"/></g>`;}
const CANAL=[[33.37,46.76],[33.52,46.45],[33.70,46.12],[33.80,45.95],[34.40,45.71],[35.2,45.55],[36.2,45.38]];
const BRIDGE=[[36.474,45.330],[36.495,45.311],[36.517,45.293],[36.560,45.265],[36.597,45.240],[36.630,45.225],[36.665,45.215]];
const MED=[[33.52,44.6],[32.0,43.5],[30.2,42.2],[29.08,41.22],[28.98,41.0],[28.2,40.72],[26.7,40.35],[26.15,40.05],[25.9,39.2],[25.6,38.2],[25.6,37.2]];
const K=[[0,34.3,45.2,3.2],[2.4,34.2,45.0,3.3],[3.4,34.0,43.6,1.9],[5.6,34.0,43.6,1.95],[6.8,31.4,40.6,1.62],[9.0,31.3,40.5,1.65],[10.0,34.4,45.9,3.0],[11.8,34.4,45.9,3.05],[12.4,34.6,45.9,3.3],[15.8,34.6,45.9,3.4],[17.0,36.56,45.28,40],[19.8,36.56,45.28,42],[23.0,36.56,45.28,44],[24.0,34.7,44.3,3.0],[27.4,35.4,44.4,3.0],[28.4,34.3,45.2,3.0],[30,34.3,45.2,3.1]];
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`;
 const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';M+=(z<1.7?mapImg('casia',1,sty):'')+mapImg('bsea',1,sty);
 const m0=MAPS.casia;if(!m0.land)m0.land=landPath(12,18,84,72);
 const mb=MAPS.bsea,tx=mb.x,ty=mb.y,tw=m0.x+m0.w-mb.x,th=m0.y+m0.h-mb.y;M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${tx} ${ty} h${tw} v${th} h${-tw}Z ${m0.land}"/></clipPath></defs><rect x="${tx}" y="${ty}" width="${tw}" height="${th}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 if(z>16)M+=mapImg('kerch',clamp((z-16)/12,0,1),'');
 const zf=1-.8*clamp((z-7)/4,0,1);
 M+=`<g opacity="${.38*zf}">${CFILL}</g>`;
 // Crimea con bandera rusa (situacion actual de control) y sequia al cortar el agua
 M+=`<defs><clipPath id="crR"><path d="${CRP}"/></clipPath></defs><g clip-path="url(#crR)" opacity="${.22*zf}">${['#fff','#0039a6','#d52b1e'].map((cl,i)=>`<rect x="${CA[0]}" y="${CA[1]+i*(CB[1]-CA[1])/3}" width="${CB[0]-CA[0]}" height="${(CB[1]-CA[1])/3+1}" fill="${cl}"/>`).join('')}</g>`;
 const oD=winE(t,13.0,16.6,.8,.6);if(oD>0)M+=`<path d="${CRP}" fill="#a0642a" opacity="${oD*.5}"/>`;
 M+=`<path d="${BD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity="${.35*zf}"/><path d="${BD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity="${.85*zf}"/>`;
 const pul=.75+.25*Math.sin(t*5);M+=`<path d="${CRP}" fill="none" stroke="#ffd60a" stroke-width="${3.5/z}" opacity="${.8*pul*zf}"/>`;
 // control del mar Negro (circulo)
 const oCt=winE(t,3.6,7.0,.6,.6);if(oCt>0){const p=P([33.52,44.6]);const r=(P([40,44.6])[0]-p[0])*ease(clamp((t-3.8)/1.4,0,1));M+=`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="#d52b1e" opacity="${oCt*.18}"/><circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="none" stroke="#ff5a5a" stroke-width="${4/z}" stroke-dasharray="${18/z} ${12/z}" opacity="${oCt}"/>`;}
 g+=`<g transform="${camT(c)}">${M}</g>`;
 const lab=(n,ll,fs,o,w)=>{const q=S(ll);if(q[1]<270)return '';return sh(q[0],q[1],n,fs,o,'middle',w||(fs<32?600:800));};
 const city=(n,ll,o,big=1,dx=16,an='start')=>{if(o<=0)return '';const q=S(ll);return `<circle cx="${q[0]}" cy="${q[1]}" r="${big?8:6}" fill="none" stroke="#fff" stroke-width="3" opacity="${o}"/><circle cx="${q[0]}" cy="${q[1]}" r="${big?10:8}" fill="none" stroke="#000" stroke-width="1.5" opacity="${.5*o}"/>`+sh(q[0]+dx,q[1]+10,n,big?32:26,o,an,big?800:600);};
 if(z<2.6){[['Ucrania',[31.5,47.6],40],['Rusia',[39.8,46.6],40],['Turquía',[33.5,39.4],40],['Rumania',[25.2,45.5],28],['Bulgaria',[25.2,42.7],26],['Grecia',[22.6,39.6],28],['Mar Negro',[34.4,43.0],32],['Mar Egeo',[25.0,38.6],24],['Mar Mediterráneo',[27.5,34.6],26]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});}
 else if(z<12){[['Mar Negro',[33.0,44.0],34],['Mar de Azov',[36.0,46.0],30],['Ucrania',[33.4,46.9],34],['Rusia',[38.3,45.6],34],['CRIMEA',[34.3,45.3],40]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});}
 else{[['Mar de Azov',[36.65,45.48],30],['Mar Negro',[36.45,45.05],30],['Crimea',[36.30,45.32],34],['Rusia',[36.85,45.28],34]].forEach(([n,ll,fs])=>{g+=lab(n,ll,fs,1);});}
 // ===== 1) por que vale tanto
 if(t<3.4){const o=winE(t,.2,3.4,.3,.4);g+=`<g opacity="${o}">`+stickerV(540,330,'¿POR QUÉ VALE TANTO?',t-.4,52,0)+`</g>`;}
 // ===== 2) la flota domina el mar Negro y sale al Mediterraneo
 if(t>3.2&&t<10.0){const o=winE(t,3.2,10.0,.3,.4);let A='';const pts=routeS(S,MED,10);
  [0,1,2].forEach(i=>{const u=ease(clamp((t-3.8-i*.35)/5.6,0,1));if(u>0&&u<1){const [p,a]=headOf(pts,u);A+=destroyerTop(p[0],p[1],z>1.7?110:90,a,{flag:'ru'});}});
  const u0=ease(clamp((t-3.8)/5.6,0,1));A+=trailV(pts,u0,'#ff5a5a',5,'12 10',1);
  A+=city('Sebastopol',[33.52,44.6],1,1,16);
  if(t>6.0){const b=S([29.05,41.15]);A+=`<g opacity="${clamp((t-6.0)/.3,0,1)}"><circle cx="${b[0]}" cy="${b[1]}" r="${22+5*Math.sin(t*6)}" fill="none" stroke="#ffd60a" stroke-width="4"/></g>`+tagV(b[0]+30,b[1]-30,['BÓSFORO'],clamp((t-6.2)/.3,0,1),30,'#ffd60a','start');}
  A+=stickerV(540,330,'DOMINA EL MAR NEGRO',t-3.6,48,0,'#e53935','#fff');
  if(t>6.6)A+=`<g opacity="${clamp((t-6.6)/.3,0,1)}">`+stickerV(540,430,'SALIDA AL MEDITERRÁNEO',t-6.6,40,0,'#fff','#000')+`</g>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 3) dos puntos debiles
 const drop=(x,y,s)=>`<path transform="translate(${x},${y}) scale(${s})" d="M0 -26 C12 -10 18 0 18 8 A18 18 0 0 1 -18 8 C-18 0 -12 -10 0 -26Z" fill="#3aa0ff" stroke="#fff" stroke-width="3"/>`;
 const road=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-10 24 L-4 -24 L4 -24 L10 24Z" fill="#555" stroke="#fff" stroke-width="3"/><path d="M0 -18V-8M0 0V10M0 16V22" stroke="#ffd60a" stroke-width="3"/></g>`;
 if(t>9.8&&t<12.6){const o=winE(t,9.8,12.6,.3,.4);let A='';const w=S([33.70,46.12]),r=S([36.5,45.3]);
  A+=`<circle cx="${w[0]}" cy="${w[1]}" r="${46+8*Math.sin(t*6)}" fill="#ff3b4a" opacity=".3"/>`+drop(w[0],w[1],back(clamp((t-10.2)/.4,0,1))*1.5);
  A+=`<circle cx="${r[0]}" cy="${r[1]}" r="${46+8*Math.sin(t*6+1)}" fill="#ff3b4a" opacity=".3"/>`+road(r[0],r[1],back(clamp((t-10.6)/.4,0,1))*1.5);
  A+=tagV(w[0],w[1]+80,['AGUA'],clamp((t-10.3)/.3,0,1),34,'#9fd3ff')+tagV(r[0],r[1]+80,['CAMINO'],clamp((t-10.7)/.3,0,1),34,'#ffe680');
  A+=stickerV(540,330,'DOS PUNTOS DÉBILES',t-10.0,52,0,'#ff3b4a','#fff');g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 4) el canal: 85% del agua, cerrado
 if(t>12.2&&t<16.8){const o=winE(t,12.2,16.8,.3,.4);let A='';const pts=routeS(S,CANAL,12);const u=ease(clamp((t-12.4)/1.2,0,1));
  A+=trailV(pts,u,'#3aa0ff',10,'',1);if(t<14.2){const off=(t*60)%40;A+=`<path d="M${pts.slice(0,Math.round(u*(pts.length-1))+1).map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 34" stroke-dashoffset="${-off}" opacity=".9"/>`;}
  A+=city('Nueva Kajovka',[33.37,46.76],1,0,16);sh(0,0,'',1,0);
  const x=S([33.62,46.25]);const kx=back(clamp((t-14.0)/.4,0,1));A+=`<g transform="translate(${x[0]},${x[1]}) scale(${kx})"><circle r="34" fill="#c62828" stroke="#fff" stroke-width="4"/><path d="M-14 -14L14 14M14 -14L-14 14" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`;
  A+=`<rect x="170" y="1500" width="740" height="210" rx="12" fill="#111" opacity=".88"/><text x="540" y="1600" text-anchor="middle" ${FF} font-size="86" fill="#3aa0ff">${Math.round(85*ease(clamp((t-12.8)/1.2,0,1)))}%</text><text x="540" y="1665" text-anchor="middle" ${FF} font-size="34" fill="#fff">DEL AGUA DE CRIMEA</text>`;
  A+=stickerV(540,330,'CANAL DE CRIMEA DEL NORTE',t-12.4,40,0,'#3aa0ff','#fff');
  if(t>14.0)A+=`<g opacity="${clamp((t-14.0)/.3,0,1)}">`+stickerV(540,430,'UCRANIA LO CIERRA · 2014',t-14.0,36,0,'#fff','#000')+`</g>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 5) el puente de 19 km y los ataques
 if(t>16.4&&t<23.6){const o=winE(t,16.4,23.6,.3,.4);let A='';const pts=routeS(S,BRIDGE,10);const u=ease(clamp((t-17.4)/1.6,0,1));
  A+=trailV(pts,u,'#ffd60a',9,'',1);
  for(let i=0;i<3;i++){const k=((t*.12+i/3)%1);if(u>=1){const [p,a]=headOf(pts,Math.max(.01,k));A+=`<rect x="${p[0]-9}" y="${p[1]-4}" width="18" height="8" rx="2" fill="#fff" transform="rotate(${a} ${p[0]} ${p[1]})"/>`;}}
  A+=city('Kerch',[36.47,45.355],1,1,-16,'end');
  A+=stickerV(540,330,'PUENTE DE CRIMEA',t-16.8,54,0)+`<g opacity="${clamp((t-17.6)/.3,0,1)*(1-clamp((t-19.6)/.3,0,1))}">`+stampV(540,1600,'19 KM · 2018',t-17.6,'#ffd60a',0,56)+`</g>`;
  if(t>19.4){const hits=[[19.8,.35],[20.4,.62],[21.0,.48],[21.6,.2],[22.2,.75]];
   hits.forEach(([th,ub],i)=>{const [p]=headOf(pts,ub);const kin=(t-(th-.7))/.7;if(kin>0&&kin<1){const sx=p[0]+(i%2?380:-380),sy=p[1]+420;A+=seaDroneTop(lerp(sx,p[0],kin),lerp(sy,p[1],kin),1.6,Math.atan2(p[1]-sy,p[0]-sx)*180/Math.PI,t);}
    const k=(t-th)/1.4;if(k>0&&k<1)A+=fireballV(p[0],p[1],k,110,i+300);if(k>.4){A+=`<circle cx="${p[0]}" cy="${p[1]-20-Math.min(1,(t-th))*60}" r="${40+Math.min(1,(t-th))*40}" fill="#333" opacity="${.35*clamp(1-(t-th-1)/2,0,1)}" filter="url(#bl14)"/>`;}});
   A+=`<g opacity="${clamp((t-19.6)/.3,0,1)}">`+stickerV(540,430,'HOY ES UN BLANCO',t-19.6,44,0,'#ff3b4a','#fff')+`</g>`;
   A+=`<rect x="140" y="1560" width="800" height="140" rx="12" fill="#111" opacity="${.88*clamp((t-20.2)/.3,0,1)}"/><text x="540" y="1615" text-anchor="middle" ${FF} font-size="32" fill="#fff" opacity="${clamp((t-20.3)/.3,0,1)}">ATACADO EN</text><text x="540" y="1672" text-anchor="middle" ${FF} font-size="40" fill="#ffd60a" opacity="${clamp((t-20.5)/.3,0,1)}">2022 · 2023 · 2025 · 2026</text>`;}
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 6) drones marinos hunden barcos; la flota se repliega
 if(t>23.6&&t<28.6){const o=winE(t,23.6,28.6,.3,.5);let A='';
  const SH=[[33.3,44.25,60],[34.5,44.05,80],[35.7,44.3,100]];
  SH.forEach(([lo,la,a],i)=>{const q=S([lo,la]);const th=24.8+i*.6;const kin=(t-(th-1.0))/1.0;
   if(kin>0&&kin<1){const sx=q[0]-200+i*200,sy=q[1]+520;A+=seaDroneTop(lerp(sx,q[0],kin),lerp(sy,q[1],kin),2.0,Math.atan2(q[1]-sy,q[0]-sx)*180/Math.PI,t)+seaDroneTop(lerp(sx+60,q[0]+10,kin),lerp(sy+40,q[1]+10,kin),2.0,Math.atan2(q[1]-sy,q[0]-sx)*180/Math.PI,t);}
   const k=(t-th);const sink=clamp(k/1.6,0,1);if(sink<1)A+=`<g opacity="${1-sink}" transform="rotate(${sink*14} ${q[0]} ${q[1]})">${destroyerTop(q[0],q[1],170,a,{flag:'ru'})}</g>`;
   if(k>0&&k<1.2)A+=fireballV(q[0],q[1],k/1.2,70,i+400);if(k>.6&&k<3){for(let j=0;j<5;j++){const bb=((t*1.2+j/5)%1);A+=`<circle cx="${q[0]-20+j*10}" cy="${q[1]-bb*30}" r="${3+bb*4}" fill="none" stroke="#fff" opacity="${.7*(1-bb)}"/>`;}}});
  const pts=routeS(S,[[33.52,44.55],[35.0,44.15],[36.6,44.35],[37.77,44.72]],12);const u=ease(clamp((t-26.4)/1.6,0,1));A+=trailV(pts,u,'#ffffff',6,'14 10',1)+head(pts,u,'#ffffff',1);
  A+=city('Sebastopol',[33.52,44.6],1,1,-16,'end')+city('Novorosíisk',[37.77,44.72],clamp((t-27.6)/.3,0,1),1,-16,'end');
  A+=stickerV(540,330,'DRONES MARINOS',t-23.9,54,0,'#1e5bb8','#fff')+flagCirc(540,470,40,'ua',t-24.2);
  if(t>26.6)A+=`<g opacity="${clamp((t-26.6)/.3,0,1)}">`+stickerV(540,1620,'LA FLOTA SE REPLIEGA',t-26.6,46,0,'#fff','#000')+`</g>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 7) 300 anos para conquistarla, hoy la defiende cada noche
 if(t>28.0){const o=clamp((t-28.0)/.5,0,1);let A=`<rect width="1080" height="1920" fill="#06102a" opacity="${.55*o}"/>`;const cq=S([34.2,45.1]);
  for(let i=0;i<7;i++){const R=rng(i+500);const st=[cq[0]-300+R()*600,1920];const en=[cq[0]-250+R()*500,cq[1]-200-R()*500];const k=((t*.8+R())%1);const p=[lerp(st[0],en[0],k),lerp(st[1],en[1],k)];A+=`<line x1="${p[0]}" y1="${p[1]}" x2="${p[0]-(en[0]-st[0])*.06}" y2="${p[1]-(en[1]-st[1])*.06}" stroke="#ffe9a8" stroke-width="3" opacity="${o*(1-k)}"/>`;if(k>.85)A+=burstV(en[0],en[1],(k-.85)/.15,'#ffd27a',50);}
  A+=`<g opacity="${o}">`+bigT(540,820,['300 AÑOS','PARA CONQUISTARLA'],t-28.2,[90,48],['#ffd60a','#fff'])+`<g opacity="${clamp((t-29.0)/.3,0,1)}">`+bigT(540,1420,['HOY LA DEFIENDE','CADA NOCHE'],t-29.0,[52,70],['#fff','#ff5a6a'])+`</g></g>`;
  g+=A;}
 const DT=[[0,'HOY'],[12.2,'2014'],[16.4,'2018 · HOY'],[23.6,'2022 · HOY'],[28.0,'HOY']];const dt=DT.filter(d=>t>=d[0]).pop()[1];
 g+=`<rect x="40" y="170" width="${dt.length*22+40}" height="70" rx="6" fill="#222" opacity=".88"/><text x="60" y="218" ${FF} font-size="36" fill="#fff">${dt}</text>`;
 g+=`<rect width="1080" height="1920" fill="#000" opacity="${Math.max(1-clamp(t/.4,0,1),clamp((t-29.7)/.3,0,1))}"/>`;
 return g;});
whenReady(['assets/bsea_day.jpg','assets/casia_day.jpg','assets/kerch_hls.webp']);
