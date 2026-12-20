// NORMANDIA parte 3: por que Alemania no los echo al mar (Rommel en casa, panzers esperan orden de Hitler que dormia) -> 12 jun un solo frente -> Cherbourg -> Caen aguanta mas de un mes -> setos (bocage)
regMap('weu','assets/weu_day.jpg',[-12,60],[16,40]);
regMap('chan','assets/chan_day.jpg',[-6,53.6],[4.5,47.3]);
regMap('norm','assets/normw_day.jpg',[-3.6,51.0],[1.6,47.5]);
const D=29;const FRP=CP('France'),UKP=CP('United Kingdom');const FR=byName['France'];
const BEACH=[['UTAH','us',[-1.17,49.415]],['OMAHA','us',[-0.86,49.372]],['GOLD','gb',[-0.58,49.345]],['JUNO','ca',[-0.42,49.338]],['SWORD','gb',[-0.29,49.30]]];
const ST1=[[[-1.30,49.50],[-1.12,49.45],[-1.12,49.37],[-1.22,49.33],[-1.36,49.38],[-1.36,49.46]],[[-0.97,49.40],[-0.75,49.39],[-0.76,49.345],[-0.86,49.34],[-0.97,49.36]],[[-0.66,49.36],[-0.33,49.35],[-0.40,49.23],[-0.48,49.21],[-0.62,49.27],[-0.68,49.33]],[[-0.33,49.31],[-0.18,49.30],[-0.16,49.22],[-0.25,49.20],[-0.33,49.26]]];
const ST2=[[[-1.36,49.52],[-1.10,49.48],[-0.15,49.36],[-0.13,49.22],[-0.33,49.20],[-0.55,49.20],[-0.75,49.17],[-0.93,49.21],[-1.12,49.25],[-1.27,49.28],[-1.40,49.38],[-1.45,49.48]]];
const ST3=[[[-1.98,49.78],[-1.10,49.78],[-1.10,49.48],[-0.15,49.36],[-0.13,49.22],[-0.36,49.23],[-0.55,49.15],[-0.80,49.10],[-1.00,49.17],[-1.20,49.22],[-1.45,49.26],[-1.62,49.28],[-1.98,49.30]]];
const inP=(p,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>p[1])!=(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;};
const inS=(p,S)=>S.some(q=>inP(p,q));
const nat=p=>(p[0]>-0.46&&p[0]<-0.33&&p[1]>49.2)?'ca':(p[0]<-0.75?'us':'gb');
function units(S,seed,nA,nD){const R=rng(seed),A=[],G=[];let k=0;const vs=S.flat();
 while((A.length<nA||G.length<nD)&&k<40000){k++;const p=[-2.0+R()*2.0,48.95+R()*0.85];if(!d3.geoContains(FR,p))continue;const inside=inS(p,S);
  if(inside&&A.length<nA)A.push([...p,R()*6,nat(p)]);
  else if(!inside&&G.length<nD){let dm=9;vs.forEach(v=>{dm=Math.min(dm,Math.hypot(v[0]-p[0],(v[1]-p[1])*1.5));});if(R()<Math.exp(-dm/.06))G.push([...p,R()*6]);}}
 return {A,G};}
const U1=units(ST1,3,50,45),U2=units(ST2,5,80,70),U3=units(ST3,7,100,85);
const K=[[0,-0.75,49.30,9.0],[3.2,-0.6,49.2,8.0],[5.2,6.1,50.6,1.4],[11.0,6.2,50.6,1.38],[12.6,-0.75,49.28,9.0],[17.6,-1.0,49.33,8.0],[21.4,-1.2,49.40,7.6],[22.6,-0.55,49.2,11],[25.6,-0.5,49.18,11.5],[26.6,-0.8,49.15,16],[29,-0.8,49.15,17]];
const sh=(x,y,txt,fs,o,an='middle',w=800)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#000" opacity="${.6*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#fff" opacity="${o}">${txt}</text>`;
const fl=(x,y,code,s=1)=>`<g transform="translate(${x},${y}) scale(${s}) translate(-9,-6)"><rect x="-1.5" y="-1.5" width="21" height="15" fill="#222"/>${FL[code](18,12)}</g>`;
const head=(pts,u,col,s=1)=>{if(u<=0)return '';const [p,a]=headOf(pts,u);return `<path transform="translate(${p[0]},${p[1]}) rotate(${a}) scale(${s})" d="M14 0 L-12 -13 L-6 0 L-12 13Z" fill="${col}" stroke="#111" stroke-width="2"/>`;};
// tanque visto desde arriba (gris aleman)
function panzer(x,y,s,ang){return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><ellipse cx="3" cy="5" rx="32" ry="20" fill="#000" opacity=".35" filter="url(#bl6)"/><rect x="-30" y="-19" width="60" height="38" rx="5" fill="#2e3133"/><rect x="-28" y="-19" width="56" height="8" rx="2" fill="#1a1c1d"/><rect x="-28" y="11" width="56" height="8" rx="2" fill="#1a1c1d"/><rect x="-24" y="-10" width="48" height="20" rx="4" fill="#5d6366"/><rect x="0" y="-2.5" width="44" height="5" rx="2" fill="#4a4f52"/><rect x="-14" y="-11" width="24" height="22" rx="5" fill="#6e7579" stroke="#2e3133" stroke-width="2"/><rect x="-10" y="-7" width="8" height="5" fill="#fff" opacity=".25"/></g>`;}
const PZ=[[0.35,49.05,0],[0.75,48.85,1],[1.1,49.2,2],[-0.05,48.75,3],[0.55,48.55,4]];
// setos (bocage): lineas irregulares
const RB=rng(77),HEDGE=[];for(let i=0;i<70;i++){const x=-1.05+RB()*.55,y=49.02+RB()*.25,a=RB()*Math.PI,l=.02+RB()*.03;HEDGE.push([[x,y],[x+Math.cos(a)*l,y+Math.sin(a)*l*.65]]);}
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`;
 const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';M+=mapImg('weu',1,sty)+(z>2.6?mapImg('chan',1,sty)+mapImg('norm',1,sty):'');
 const m=MAPS.weu;if(!m.land)m.land=landPath(...m.ll);
 M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${m.w} v${m.h} h${-m.w}Z ${m.land}"/></clipPath><clipPath id="frc"><path d="${FRP}"/></clipPath></defs><rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 const BD=['France','United Kingdom','Belgium','Netherlands','Germany','Switzerland','Luxembourg','Italy','Austria','Spain','Denmark','Czechia','Poland'].filter(n=>byName[n]).map(n=>CP(n)).join(' ');
 M+=`<path d="${BD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${BD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;
 // frente: etapas
 const pl=pts=>'M'+pts.map(p=>P(p).map(v=>v.toFixed(1)).join(',')).join('L')+'Z';
 const zone=(S0,o)=>o<=0?'':`<g clip-path="url(#frc)" opacity="${o}">${S0.map(p=>`<path d="${pl(p)}" fill="#2f6fd6" fill-opacity=".4"/>`).join('')}${S0.map(p=>`<path d="${pl(p)}" fill="none" stroke="#fff" stroke-width="8" vector-effect="non-scaling-stroke"/><path d="${pl(p)}" fill="none" stroke="#d91e2b" stroke-width="4.5" vector-effect="non-scaling-stroke"/>`).join('')}</g>`;
 const w1=1-clamp((t-14.6)/.8,0,1),w2=winE(t,14.4,22.0,.8,.8),w3=clamp((t-21.2)/.8,0,1);
 M+=zone(ST1,w1)+zone(ST2,w2)+zone(ST3,w3);
 // setos
 const oH=clamp((t-25.8)/.8,0,1);if(oH>0)M+=`<g opacity="${oH}">`+HEDGE.map(([a,b])=>{const A=P(a),B=P(b);return `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#173d14" stroke-width="${9/z}" stroke-linecap="round"/><line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#2f6b25" stroke-width="${5/z}" stroke-linecap="round"/>`;}).join('')+`</g>`;
 g+=`<g transform="${camT(c)}">${M}</g>`;
 const city=(n,ll,o,big=1,fs)=>{if(o<=0)return '';const q=S(ll);return `<circle cx="${q[0]}" cy="${q[1]}" r="${big?8:6}" fill="none" stroke="#fff" stroke-width="3" opacity="${o}"/>`+sh(q[0]+14,q[1]+10,n,fs||(big?30:24),o,'start',big?800:600);};
 const near=z>5;
 // unidades
 if(near){const fu=(U,o)=>{if(o<=0)return;g+=`<g opacity="${o}">`;U.A.forEach(([x,y,ph,f])=>{const q=S([x,y]);g+=fl(q[0]+Math.sin(t*.7+ph)*2,q[1]+Math.cos(t*.6+ph)*2,f);});U.G.forEach(([x,y,ph])=>{const q=S([x,y]);g+=fl(q[0]+Math.sin(t*.7+ph)*2,q[1]+Math.cos(t*.6+ph)*2,'dn');});g+=`</g>`;};fu(U1,w1*clamp((z-5)/2,0,1));fu(U2,w2);fu(U3,w3);
  [['Cherbourg',[-1.62,49.64],1],['Caen',[-0.37,49.18],1],['Bayeux',[-0.70,49.277],1],['Carentan',[-1.245,49.304],0],['Saint-Lô',[-1.09,49.116],1]].forEach(([n,ll,b])=>{g+=city(n,ll,clamp((z-5)/2,0,1),b);});
  const q=S([-0.75,49.62]);g+=sh(q[0],q[1],'Canal de la Mancha',30,clamp((z-5)/2,0,1),'middle',600);
  if(t<12||t>17.4)BEACH.forEach(([n,f,ll],i)=>{const q=S(ll);if(t>25)return;g+=`<g opacity="${clamp((z-6)/2,0,1)*.9}">${fl(q[0],q[1]-26,f,1.2)}</g>`;});}
 else{[['Francia',[2.6,46.4],50],['Alemania',[10.2,51.2],50],['Inglaterra',[-1.6,52.3],40],['Bélgica',[4.6,50.6],28],['Suiza',[8.2,46.8],28],['Italia',[11.5,44.8],36]].forEach(([n,ll,fs])=>{const q=S(ll);g+=sh(q[0],q[1],n,fs,clamp((2.6-z)/.5,0,1));});
  g+=city('París',[2.35,48.86],clamp((2.6-z)/.5,0,1),1,28)+city('Normandía',[-0.6,49.18],clamp((2.6-z)/.5,0,1),1,28);}
 // 1) PREGUNTA
 g+=`<g opacity="${winE(t,.3,4.4,.3,.5)}"><rect x="90" y="290" width="900" height="170" rx="12" fill="#111" opacity=".85"/><text x="540" y="365" text-anchor="middle" ${FF} font-size="48" fill="#fff">¿POR QUÉ ALEMANIA</text><text x="540" y="430" text-anchor="middle" ${FF} font-size="48" fill="#ffd60a">NO LOS ECHÓ AL MAR?</text></g>`;
 // 2) ROMMEL EN SU CASA
 if(t>5.0&&t<8.6){const o=winE(t,5.0,8.6,.3,.4);let A='';const H=S([1.63,49.08]),R=S([9.95,48.43]);
  A+=city('Herrlingen',[9.95,48.43],1,0,26);
  const u=ease(clamp((t-5.4)/1.4,0,1));const pts=bez(H,[(H[0]+R[0])/2,(H[1]+R[1])/2-90],R,30);A+=trailV(pts,u,'#ff3b4a',7,'16 12',1)+head(pts,u,'#ff3b4a',.9);
  A+=`<g transform="translate(${R[0]},${R[1]})" opacity="${clamp((t-6.6)/.3,0,1)}"><path d="M-26 0 L0 -26 L26 0 V24 H-26Z" fill="#fff" stroke="#111" stroke-width="4"/><rect x="-7" y="6" width="14" height="18" fill="#8b5a2b"/></g>`;
  A+=flagCirc(R[0],R[1]-110,34,'dn',t-6.4)+stickerV(540,1330,'ROMMEL, EN SU CASA',t-6.6,46,0,'#fff','#111')+stickerV(540,1430,'CUMPLEAÑOS DE SU ESPOSA',t-7.0,38,0);
  g+=`<g opacity="${o}">${A}</g>`;}
 // 3) PANZERS ESPERAN ORDEN DE HITLER (que dormia)
 if(t>8.4&&t<12.4){const o=winE(t,8.4,12.4,.3,.4);let A='';const B=S([13.0,47.63]);
  PZ.forEach(([lo,la,i])=>{const q=S([lo,la]);A+=`<g opacity="${clamp((t-8.5-i*.12)/.3,0,1)}">`+panzer(q[0],q[1],.75,200)+`</g>`;});
  const q0=S([0.6,48.9]);A+=stickerV(q0[0]+120,q0[1]+110,'TANQUES DE RESERVA',t-8.8,32,0);
  const u=ease(clamp((t-9.2)/1.2,0,1));const pts=bez(q0,[(q0[0]+B[0])/2,q0[1]-160],B,30);A+=trailV(pts,u,'#bbb',5,'10 10',0);
  A+=`<circle cx="${B[0]}" cy="${B[1]}" r="6" fill="none" stroke="#fff" stroke-width="3"/>`+sh(B[0]-14,B[1]+34,'Berchtesgaden',24,clamp((t-9.6)/.3,0,1),'end',600)+flagCirc(B[0],B[1]-90,34,'dn',t-9.8);
  if(t>10.2){A+=stickerV(540,1330,'ESPERAN ORDEN DE HITLER',t-10.2,40,0,'#ff3b4a','#fff')+stickerV(540,1430,'Y HITLER DORMÍA',t-10.7,40,0,'#fff','#111');const zz=((t*1.2)%1);A+=sh(B[0]+40+zz*20,B[1]-150-zz*40,'Z',40,1-zz)+sh(B[0]+60+zz*30,B[1]-180-zz*50,'z',30,1-zz);}
  g+=`<g opacity="${o}">${A}</g>`;}
 // 4) YA ERA TARDE: los panzers llegan cuando el frente ya esta
 if(t>12.4&&t<15.0){const o=winE(t,12.4,15.0,.3,.4);let A='';PZ.slice(0,3).forEach(([lo,la,i])=>{const u=ease(clamp((t-12.6)/2.0,0,1));const p=[lerp(0.2,-0.45,u)+i*.08,lerp(49.0,49.12,u)-i*.04];const q=S(p);A+=panzer(q[0],q[1],.55,200);});
  A+=stampV(540,1380,'DEMASIADO TARDE',t-13.0,'#ff3b4a',0,60);g+=`<g opacity="${o}">${A}</g>`;}
 // 5) SEIS DIAS DESPUES: un solo frente
 if(t>14.8&&t<18.4){const o=winE(t,14.8,18.4,.3,.4);g+=`<g opacity="${o}">`+stickerV(540,340,'SEIS DÍAS DESPUÉS',t-15.0,52,0)+stickerV(540,1380,'UN SOLO FRENTE',t-15.8,48,0,'#2f6fd6','#fff')+`</g>`;}
 // 6) CHERBOURG
 if(t>18.0&&t<22.6){const o=winE(t,18.0,22.6,.3,.4);let A='';const a=S([-1.25,49.33]),b=S([-1.60,49.60]);const u=ease(clamp((t-18.3)/1.8,0,1));const pts=bez(a,[a[0]-90,(a[1]+b[1])/2],b,30);A+=trailV(pts,u,'#2f6fd6',14,'',1)+head(pts,u,'#2f6fd6',1.3);
  if(t>20.0){const q=S([-1.62,49.64]);A+=flagCirc(q[0],q[1]-80,38,'us',t-20.0)+stickerV(q[0]+150,q[1]+70,'TOMADA · 26 JUN',t-20.3,34,0,'#fff','#1b5e20');}
  A+=stickerV(540,340,'SU GRAN PUERTO',t-19.0,50,0);g+=`<g opacity="${o}">${A}</g>`;}
 // 7) CAEN aguanta mas de un mes
 if(t>22.4&&t<26.4){const o=winE(t,22.4,26.4,.3,.4);let A='';const q=S([-0.37,49.18]);const p=1+.12*Math.sin(t*5);A+=`<circle cx="${q[0]}" cy="${q[1]}" r="${60*p}" fill="#ff3b4a" opacity=".25"/><circle cx="${q[0]}" cy="${q[1]}" r="${60*p}" fill="none" stroke="#ff3b4a" stroke-width="6"/>`+fl(q[0],q[1]-90,'dn',2.2);
  A+=stickerV(540,340,'DEBÍA CAER EL PRIMER DÍA',t-22.8,42,0);
  const d=Math.round(1+33*ease(clamp((t-23.6)/2.0,0,1)));if(t>23.4)A+=`<g opacity="${clamp((t-23.4)/.3,0,1)}"><rect x="290" y="1500" width="500" height="170" rx="10" fill="#111" opacity=".88"/><text x="540" y="1600" text-anchor="middle" ${FF} font-size="80" fill="#ff4d4d">DÍA ${d}</text><text x="540" y="1648" text-anchor="middle" ${FF} font-size="30" fill="#fff">Y CAEN SEGUÍA ALEMANA</text></g>`;
  g+=`<g opacity="${o}">${A}</g>`;}
 // 8) SETOS: metro a metro
 if(t>25.8){let A='';const o=clamp((t-25.8)/.5,0,1);A+=stickerV(540,340,'SETOS ALTÍSIMOS',t-26.0,52,0);
  for(let i=0;i<6;i++){const k=((t-26.2+i*.37)%1.2)/1.2;if(t>26.2){const q=S([-0.95+i*.08,49.07+(i%3)*.05]);A+=fireballV(q[0],q[1],k,30,i+60);}}
  A+=`<g opacity="${clamp((t-26.8)/.4,0,1)}"><rect x="240" y="1500" width="600" height="120" rx="10" fill="#111" opacity=".88"/><text x="540" y="1578" text-anchor="middle" ${FF} font-size="56" fill="#ffd60a">METRO A METRO</text></g>`;g+=`<g opacity="${o}">${A}</g>`;}
 // fecha
 const DT=[[0,'6 JUN 1944'],[14.8,'12 JUN 1944'],[18.0,'26 JUN 1944'],[22.4,'JULIO 1944']];const dt=DT.filter(d=>t>=d[0]).pop()[1];
 g+=`<rect x="40" y="170" width="${dt.length*22+40}" height="70" rx="6" fill="#222" opacity=".88"/><text x="60" y="218" ${FF} font-size="36" fill="#fff">${dt}</text>`;
 return g;});
whenReady(['assets/weu_day.jpg','assets/chan_day.jpg','assets/normw_day.jpg']);
