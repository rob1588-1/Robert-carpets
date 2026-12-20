// NORMANDIA parte 2: cinco playas. Utah (corriente, <200 bajas), Omaha (nubes, bombas tierra adentro, bunkers intactos, 2.400 bajas), Gold/Juno/Sword (Canada llega mas lejos), noche: +4.000 muertos
regMap('chan','assets/chan_day.jpg',[-6,53.6],[4.5,47.3]);
regMap('norm','assets/normw_day.jpg',[-3.6,51.0],[1.6,47.5]);
const D=29;const FRP=CP('France'),UKP=CP('United Kingdom');const FR=byName['France'];
const BEACH=[['UTAH','us',[-1.17,49.415]],['OMAHA','us',[-0.86,49.372]],['GOLD','gb',[-0.58,49.345]],['JUNO','ca',[-0.42,49.338]],['SWORD','gb',[-0.29,49.30]]];
const ST1=[[[-1.30,49.50],[-1.12,49.45],[-1.12,49.37],[-1.22,49.33],[-1.36,49.38],[-1.36,49.46]],[[-0.97,49.40],[-0.75,49.39],[-0.76,49.345],[-0.86,49.34],[-0.97,49.36]],[[-0.66,49.36],[-0.33,49.35],[-0.40,49.23],[-0.48,49.21],[-0.62,49.27],[-0.68,49.33]],[[-0.33,49.31],[-0.18,49.30],[-0.16,49.22],[-0.25,49.20],[-0.33,49.26]]];
const K=[[0,-0.75,49.30,9.0],[3.2,-0.95,49.33,10.5],[5.6,-1.13,49.37,22],[10.6,-1.10,49.36,21],[11.8,-0.865,49.32,24],[17.6,-0.865,49.32,23],[19.0,-0.45,49.27,15],[23.4,-0.47,49.27,14.5],[25.0,-0.75,49.30,9.2],[29,-0.75,49.30,9.0]];
const sh=(x,y,txt,fs,o,an='middle',w=800)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#000" opacity="${.6*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#fff" opacity="${o}">${txt}</text>`;
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const fl=(x,y,code,s=1)=>`<g transform="translate(${x},${y}) scale(${s}) translate(-9,-6)"><rect x="-1.5" y="-1.5" width="21" height="15" fill="#222"/>${FL[code](18,12)}</g>`;
const head=(pts,u,col,s=1)=>{if(u<=0)return '';const [p,a]=headOf(pts,u);return `<path transform="translate(${p[0]},${p[1]}) rotate(${a}) scale(${s})" d="M14 0 L-12 -13 L-6 0 L-12 13Z" fill="${col}" stroke="#111" stroke-width="2"/>`;};
const CITY=[['Cherbourg',[-1.62,49.64],1],['Caen',[-0.37,49.18],1],['Bayeux',[-0.70,49.277],1],['Carentan',[-1.245,49.304],0],['Sainte-Mère-Église',[-1.316,49.408],0],['Isigny',[-1.10,49.32],0]];
// bunkers de Omaha (sobre los acantilados)
const BUNK=[[-0.93,49.362],[-0.89,49.359],[-0.85,49.356],[-0.81,49.351]];
const RG=rng(41),GN=[];let kk=0;while(GN.length<40&&kk<30000){kk++;const p=[-1.5+RG()*1.4,49.08+RG()*0.32];if(FR&&d3.geoContains(FR,p)&&!ST1.some(q=>{let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[i],b=q[j];if((a[1]>p[1])!=(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}))GN.push([...p,RG()*6]);}
const R0=rng(7);
function craftWave(S,t,beach,t0,dur,flag,drift,n=6,seed=1){let g='';const [lo,la]=beach;const R=rng(seed);for(let i=0;i<n;i++){const st=[lo+(i-(n-1)/2)*.02+(drift?.03:0),la+.09+R()*.02],en=[lo+(i-(n-1)/2)*.016,la+.004];const u=ease(clamp((t-t0-i*.08)/dur,0,1));if(u<=0)continue;const A=S(st),B=S(en);const x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u);const ang=Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI;if(u<1)g+=landingTop(x,y,72,ang,t,{flag,seed:seed+i});else g+=`<circle cx="${x}" cy="${y}" r="5" fill="#fff" opacity=".7"/>`;}return g;}
function bunker(x,y,s,fire,t,i){const f=fire&&((t*4+i*.37)%1)<.35;return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-9" width="30" height="22" fill="#000" opacity=".35" filter="url(#bl2)"/><rect x="-15" y="-11" width="30" height="22" rx="3" fill="#9a9a92" stroke="#55554f" stroke-width="2"/><rect x="-9" y="-6" width="18" height="12" fill="#b9b9b0"/><rect x="-8" y="9" width="16" height="3" fill="#222"/>${f?`<circle cx="0" cy="14" r="8" fill="#ffd27a" filter="url(#bl2)"/>`:''}</g>`;}
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`;
 const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';M+=mapImg('chan',1,sty)+mapImg('norm',1,sty);
 const m=MAPS.chan;if(!m.land)m.land=landPath(...m.ll);
 M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${m.w} v${m.h} h${-m.w}Z ${m.land}"/></clipPath><clipPath id="frc"><path d="${FRP}"/></clipPath></defs><rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 M+=`<path d="${FRP} ${UKP}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${FRP} ${UKP}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;
 // zonas aliadas al final del dia
 const wZ=clamp((t-23.6)/1.2,0,1);if(wZ>0){const pl=pts=>'M'+pts.map(p=>P(p).map(v=>v.toFixed(1)).join(',')).join('L')+'Z';M+=`<g clip-path="url(#frc)" opacity="${wZ}">${ST1.map(p=>`<path d="${pl(p)}" fill="#2f6fd6" fill-opacity=".4"/><path d="${pl(p)}" fill="none" stroke="#fff" stroke-width="8" vector-effect="non-scaling-stroke"/><path d="${pl(p)}" fill="none" stroke="#d91e2b" stroke-width="4.5" vector-effect="non-scaling-stroke"/>`).join('')}</g>`;}
 g+=`<g transform="${camT(c)}">${M}</g>`;
 // ciudades y nombres
 CITY.forEach(([n,ll,big])=>{const q=S(ll);if(q[1]<300||q[1]>1500||q[0]<-50||q[0]>1100)return;g+=`<circle cx="${q[0]}" cy="${q[1]}" r="${big?8:6}" fill="none" stroke="#fff" stroke-width="3"/>`+sh(q[0]+14,q[1]+10,n,big?30:24,1,'start',big?800:600);});
 {const q=S([-0.75,49.62]);g+=sh(q[0],q[1],'Canal de la Mancha',30,1,'middle',600);const f=S([-0.65,49.02]);g+=sh(f[0],f[1],'Francia',46,1);}
 // alemanes tierra adentro
 GN.forEach(([lo,la,ph])=>{const q=S([lo,la]);if(q[1]>1500)return;g+=fl(q[0]+Math.sin(t+ph)*2,q[1],'dn',1.0);});
 // playas (etiquetas)
 BEACH.forEach(([n,f,ll],i)=>{const q=S(ll),o=clamp((t-.4-i*.25)/.3,0,1);if(o<=0)return;const hi=(i<2&&t>3.2&&t<18.6)||(i>=2&&t>18.6&&t<23.6);const sc=hi?1.15:1;const yy=q[1]-60-(i%2)*44;g+=`<g opacity="${o}"><line x1="${q[0]}" y1="${q[1]}" x2="${q[0]}" y2="${yy}" stroke="#111" stroke-width="3"/><g transform="translate(${q[0]},${yy}) scale(${sc})">${fl(-24,-2,f,1.3)}<rect x="-8" y="-20" width="${n.length*19+18}" height="38" rx="5" fill="#ffd60a" stroke="#111" stroke-width="3"/><text x="1" y="8" ${FF} font-size="26" fill="#111">${n}</text></g></g>`;});
 // 1) CINCO PLAYAS
 g+=`<g opacity="${winE(t,.3,3.4,.3,.4)}">`+stickerV(540,330,'CINCO PLAYAS',t-.3,62,0)+`</g>`;
 // 2) OESTE: Estados Unidos
 if(t>3.2&&t<6.0){const o=winE(t,3.2,6.0,.3,.4);g+=`<g opacity="${o}">`+flagCirc(260,380,46,'us',t-3.3)+stickerV(600,380,'ESTADOS UNIDOS',t-3.5,46,0)+`</g>`;}
 // 3) UTAH: la corriente los desvia a una zona poco defendida
 if(t>5.2&&t<11.4){const o=winE(t,5.2,11.4,.3,.5);let A='';
  const plan=[-1.19,49.44],real=[-1.165,49.405];
  // corriente
  if(t>5.6){const u=ease(clamp((t-5.6)/1.4,0,1));const a=S([-1.12,49.50]),b=S([-1.10,49.42]);const pts=bez(a,[a[0]+60,(a[1]+b[1])/2],b,24);A+=trailV(pts,u,'#7fdcff',8,'18 12',1)+head(pts,u,'#7fdcff',.9);if(t>6.4){const q=S([-1.07,49.47]);A+=stickerV(q[0]+230,q[1]-40,'LA CORRIENTE',t-6.4,34,0,'#fff','#111');}}
  // objetivo planeado (fuertemente defendido) vs lugar real
  if(t>6.2){const q=S(plan);const oo=clamp((t-6.2)/.4,0,1);A+=`<circle cx="${q[0]}" cy="${q[1]}" r="50" fill="none" stroke="#ff3b4a" stroke-width="6" stroke-dasharray="12 8" opacity="${oo}"/>`+sh(q[0]-70,q[1]-10,'PLAN',30,oo,'end');}
  A+=craftWave(S,t,real,6.6,2.4,'us',1,7,11);
  if(t>8.6){const q=S(real);A+=`<circle cx="${q[0]}" cy="${q[1]}" r="${30+8*Math.sin(t*4)}" fill="none" stroke="#7CFC8A" stroke-width="5"/>`+stickerV(540,1480,'ZONA POCO DEFENDIDA',t-8.6,40,0,'#7CFC8A','#111');}
  if(t>9.4){A+=`<g opacity="${clamp((t-9.4)/.4,0,1)}"><rect x="290" y="1560" width="500" height="150" rx="10" fill="#111" opacity=".85"/><text x="540" y="1640" text-anchor="middle" ${FF} font-size="64" fill="#ff4d4d">−197</text><text x="540" y="1690" text-anchor="middle" ${FF} font-size="30" fill="#fff">BAJAS EN UTAH</text></g>`;}
  g+=`<g opacity="${o}">${A}</g>`;}
 // 4) OMAHA: nubes, bombas tierra adentro, bunkers intactos, 2.400 bajas
 if(t>11.0&&t<19.0){const o=winE(t,11.0,19.0,.4,.6);let A='';
  A+=stampV(540,330,'UN INFIERNO',t-11.4,'#ff3b4a',0,62);
  // nubes
  const oc=winE(t,11.4,15.4,.6,.8);for(let k=0;k<7;k++){const q=S([-0.98+k*.035,49.335-(k%2)*.012]);const x=q[0]+(t-11.4)*14;A+=`<ellipse cx="${x}" cy="${q[1]}" rx="${110+k%3*30}" ry="${50+k%2*16}" fill="#fff" opacity="${.62*oc}" filter="url(#bl14)"/>`;}
  if(t>12.0){const q=S([-0.88,49.335]);A+=sh(q[0],q[1]+12,'NUBES',38,oc);}
  // bombas cayendo tierra adentro (lejos de la playa)
  {const coastY=S([-0.86,49.36])[1];[[90,11.4],[270,11.9],[450,11.5],[630,12.1],[810,11.7],[990,12.3]].forEach(([bx,d0],k)=>{const T=3.4,u=(t-d0)/T;const y=lerp(-220,2200,u);
    for(let j=0;j<5;j++){const by=coastY+120+j*70,tb=d0+((by+220)/2420)*T;const e=t-tb;if(e>0&&e<.35){const yy=by-(1-e/.35)*60;A+=`<ellipse cx="${bx}" cy="${yy}" rx="3.5" ry="7" fill="#222"/>`;}const kb=(e-.35)/1.1;if(kb>0&&kb<1)A+=fireballV(bx+(j%2?10:-10),by,kb,40,k*9+j);}
    if(u>0&&u<1)A+=propPlaneTop(bx,y,96,90,t,{type:'bomber',mark:'us',shx:70,shy:110});});}
  if(t>13.0){const q=S([-0.86,49.29]);A+=`<g opacity="${winE(t,13.0,14.4,.3,.3)}">`+stickerV(q[0],q[1]+80,'LAS BOMBAS CAYERON TIERRA ADENTRO',t-13.0,30,0)+`</g>`;}
  // bunkers intactos disparando a la playa
  const ob=clamp((t-14.2)/.4,0,1);if(ob>0){BUNK.forEach((ll,i)=>{const q=S(ll);A+=`<g opacity="${ob}">`+bunker(q[0],q[1]+16,1.25,t>14.8,t,i)+`</g>`;if(t>14.8){for(let r=0;r<2;r++){const ph=((t*2.2+i*.3+r*.5)%1);const B=S([ll[0]+(r?.008:-.006),49.378]);const x1=lerp(q[0],B[0],ph),y1=lerp(q[1]+28,B[1],ph),x2=lerp(q[0],B[0],Math.min(1,ph+.12)),y2=lerp(q[1]+28,B[1],Math.min(1,ph+.12));A+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ffb347" stroke-width="5" stroke-linecap="round"/>`;}}});
   A+=`<g opacity="${ob}">`+stickerV(540,1280,'BÚNKERES INTACTOS',t-14.4,40,0,'#ff3b4a','#fff')+`</g>`;}
  A+=craftWave(S,t,[-0.86,49.372],14.4,2.4,'us',0,8,23);
  for(let j=0;j<6;j++){const k=(t-15.6-j*.35)/1.2;if(k>0&&k<1){const q=S([-0.90+j*.017,49.377]);A+=fireballV(q[0],q[1],k,30,50+j);}}
  if(t>16.4){A+=`<g opacity="${clamp((t-16.4)/.4,0,1)}"><rect x="240" y="1560" width="600" height="160" rx="10" fill="#111" opacity=".85"/><text x="540" y="1648" text-anchor="middle" ${FF} font-size="72" fill="#ff4d4d">−${fmt(2400*ease(clamp((t-16.4)/1.2,0,1)))}</text><text x="540" y="1700" text-anchor="middle" ${FF} font-size="30" fill="#fff">BAJAS EN UNA SOLA PLAYA</text></g>`;}
  g+=`<g opacity="${o}">${A}</g>`;}
 // 5) ESTE: Gold y Sword britanicos, Juno Canada, llega mas lejos
 if(t>18.4&&t<24.2){const o=winE(t,18.4,24.2,.3,.5);let A='';
  A+=flagCirc(230,380,42,'gb',t-18.6)+flagCirc(340,380,42,'ca',t-18.8)+stickerV(690,380,'BRITÁNICOS Y CANADÁ',t-18.9,40,0);
  A+=craftWave(S,t,[-0.58,49.345],18.8,2.0,'gb',0,5,31)+craftWave(S,t,[-0.42,49.338],19.0,2.0,'ca',0,5,37)+craftWave(S,t,[-0.29,49.30],19.2,2.0,'gb',0,5,43);
  [[[-0.58,49.34],[-0.62,49.27],'#ffd60a',0],[[-0.42,49.333],[-0.47,49.205],'#ff3b4a',1],[[-0.29,49.30],[-0.33,49.235],'#ffd60a',0]].forEach(([a,b,col,big],i)=>{const u=ease(clamp((t-20.6-i*.2)/(big?2.0:1.4),0,1));const A1=S(a),B1=S(b);const pts=bez(A1,[(A1[0]+B1[0])/2+12,(A1[1]+B1[1])/2],B1,24);A+=trailV(pts,u,col,big?13:9,'',1)+head(pts,u,col,big?1.3:1);});
  if(t>22.2){const q=S([-0.47,49.205]);A+=stickerV(q[0],q[1]+80,'CANADÁ LLEGÓ MÁS LEJOS',t-22.2,36,0,'#ff3b4a','#fff');}
  g+=`<g opacity="${o}">${A}</g>`;}
 // 6) NOCHE: el precio
 const oN=clamp((t-24.0)/1.0,0,1);if(oN>0){g+=`<rect width="1080" height="1920" fill="#06142e" opacity="${.45*oN}"/>`;
  g+=`<g opacity="${clamp((t-25.0)/.4,0,1)}"><rect x="140" y="1500" width="800" height="230" rx="10" fill="#111" opacity=".88"/><text x="540" y="1580" text-anchor="middle" ${FF} font-size="36" fill="#fff">AL CAER LA NOCHE</text><text x="540" y="1670" text-anchor="middle" ${FF} font-size="86" fill="#ff4d4d">+${fmt(4000*ease(clamp((t-25.2)/1.6,0,1)))}</text><text x="540" y="1712" text-anchor="middle" ${FF} font-size="30" fill="#fff">ALIADOS MUERTOS</text></g>`;}
 // fecha
 const DT=[[0,'6 JUN 1944'],[24.2,'6 JUN 1944 · NOCHE']];const dt=DT.filter(d=>t>=d[0]).pop()[1];
 g+=`<rect x="40" y="170" width="${dt.length*22+40}" height="70" rx="6" fill="#222" opacity=".88"/><text x="60" y="218" ${FF} font-size="36" fill="#fff">${dt}</text>`;
 return g;});
whenReady(['assets/chan_day.jpg','assets/normw_day.jpg']);
