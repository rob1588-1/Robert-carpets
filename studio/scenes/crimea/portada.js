// PORTADA CRIMEA - texto en la zona central segura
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
const K=[[0,35.0,51.6,1.25],[1,35.0,51.6,1.25]];
setScene(t0=>{const t=5;const c=cam(K,1),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`;
 const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';M+=mapImg('casia',1,sty)+mapImg('bsea',1,sty);
 const m0=MAPS.casia;if(!m0.land)m0.land=landPath(12,18,84,72);
 const mb=MAPS.bsea,tx=mb.x,ty=mb.y,tw=m0.x+m0.w-mb.x,th=m0.y+m0.h-mb.y;M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${tx} ${ty} h${tw} v${th} h${-tw}Z ${m0.land}"/></clipPath></defs><rect x="${tx}" y="${ty}" width="${tw}" height="${th}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 M+=`<g opacity=".38">${CFILL}</g>`;
 M+=`<defs><clipPath id="crR"><path d="${CRP}"/></clipPath></defs><g clip-path="url(#crR)" opacity=".75">${['#fff','#0039a6','#d52b1e'].map((cl,i)=>`<rect x="${CA[0]}" y="${CA[1]+i*(CB[1]-CA[1])/3}" width="${CB[0]-CA[0]}" height="${(CB[1]-CA[1])/3+1}" fill="${cl}"/>`).join('')}</g>`;
 M+=`<path d="${BD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${BD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;
 M+=`<path d="${CRP}" fill="none" stroke="#ffd60a" stroke-width="${5/z}" opacity=".95"/>`;
 g+=`<g transform="${camT(c)}">${M}</g>`;
 // flecha Crimea -> Moscu
 const A=S([34.2,45.4]),B=S([37.62,55.75]);const pts=bez(A,[A[0]+160,(A[1]+B[1])/2],B,40);g+=trailV(pts,1,'#ff3b4a',8,'22 14',1)+head(pts,1,'#ff3b4a',1.2);
 const city=(n,ll,fs)=>{const q=S(ll);return `<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="none" stroke="#fff" stroke-width="3"/>`+sh(q[0]+18,q[1]+11,n,fs,1,'start');};
 g+=city('Moscú',[37.62,55.75],40);
 [['Rusia',[42.5,57.2],56],['Ucrania',[30.6,47.4],44],['Mar Negro',[31.6,42.9],38]].forEach(([n,ll,fs])=>{const q=S(ll);g+=sh(q[0],q[1],n,fs,1);});
 // flota rusa frente a Sebastopol
 [[32.3,43.9,200],[31.2,43.5,205],[33.3,43.3,190]].forEach(([lo,la,a],i)=>{const q=S([lo,la]);g+=destroyerTop(q[0],q[1],120,a,{flag:'ru'});});
 {const q=S([34.9,45.0]);g+=sh(q[0]+150,q[1]+20,'CRIMEA',50,1);}
 // banda central
 g+=`<rect y="560" width="1080" height="760" fill="#000" opacity=".45" filter="url(#bl14)"/>`;
 g+=stickerV(540,640,'300 AÑOS DE HISTORIA',5,50,0,'#ffd60a','#000');
 g+=bigT(540,860,['¿POR QUÉ RUSIA','NO SUELTA CRIMEA?'],5,[104,86],['#fff','#ffd60a']);
 g+=flagCirc(400,1170,66,'ru',5)+flagCirc(680,1170,66,'ua',5);
 return g;});
whenReady(['assets/casia_day.jpg','assets/bsea_day.jpg']);
