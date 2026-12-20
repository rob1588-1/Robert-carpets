// PRUEBA mapa de frente: Normandia, 6-30 junio 1944. Lineas aproximadas (demostracion de estilo).
regMap('norm','assets/normw_day.jpg',[-3.6,51.0],[1.6,47.5]);
const D=17,TA=3.0;/* TA: ataque aereo */const FR=byName['France'];const FRP=CP('France');
const BEACH=[['UTAH','us',[-1.17,49.415]],['OMAHA','us',[-0.86,49.372]],['GOLD','gb',[-0.56,49.345]],['JUNO','ca',[-0.41,49.338]],['SWORD','gb',[-0.29,49.30]]];
const ST1=[[[-1.30,49.50],[-1.12,49.45],[-1.12,49.37],[-1.22,49.33],[-1.36,49.38],[-1.36,49.46]],[[-0.97,49.42],[-0.75,49.40],[-0.76,49.345],[-0.86,49.34],[-0.97,49.37]],[[-0.66,49.40],[-0.33,49.38],[-0.36,49.28],[-0.48,49.25],[-0.62,49.29],[-0.68,49.33]],[[-0.33,49.36],[-0.18,49.34],[-0.16,49.22],[-0.25,49.20],[-0.33,49.26]]];
const ST2=[[[-1.36,49.52],[-1.10,49.48],[-0.15,49.36],[-0.13,49.22],[-0.33,49.20],[-0.55,49.20],[-0.75,49.17],[-0.93,49.21],[-1.12,49.25],[-1.27,49.28],[-1.40,49.38],[-1.45,49.48]]];
const ST3=[[[-1.98,49.78],[-1.10,49.78],[-1.10,49.48],[-0.15,49.36],[-0.13,49.22],[-0.36,49.23],[-0.55,49.15],[-0.80,49.10],[-1.00,49.17],[-1.20,49.22],[-1.45,49.26],[-1.62,49.28],[-1.98,49.30]]];
const CITY=[['Cherbourg',[-1.62,49.64],1],['Caen',[-0.37,49.18],1],['Bayeux',[-0.70,49.277],1],['Carentan',[-1.245,49.304],0],['Sainte-Mère-Église',[-1.316,49.408],0],['Saint-Lô',[-1.09,49.116],1],['Villers-Bocage',[-0.66,49.08],0],['Valognes',[-1.47,49.51],0],['Isigny',[-1.10,49.32],0]];
// unidades: puntos dentro/fuera de cada etapa
const inP=(p,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>p[1])!=(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;};
const inS=(p,S)=>S.some(q=>inP(p,q));
const nat=p=>(p[0]>-0.46&&p[0]<-0.33&&p[1]>49.2)?'ca':(p[0]<-0.75?'us':'gb');
function units(S,seed,nA,nD){const R=rng(seed),A=[],G=[];let k=0;const vs=S.flat();
 while((A.length<nA||G.length<nD)&&k<40000){k++;const p=[-2.0+R()*2.0,48.95+R()*0.85];if(!d3.geoContains(FR,p))continue;const inside=inS(p,S);
  if(inside&&A.length<nA)A.push([...p,R()*6,nat(p)]);
  else if(!inside&&G.length<nD){let dm=9;vs.forEach(v=>{dm=Math.min(dm,Math.hypot(v[0]-p[0],(v[1]-p[1])*1.5));});if(R()<Math.exp(-dm/.06))G.push([...p,R()*6]);}}
 return {A,G};}
const U1=units(ST1,3,70,60),U2=units(ST2,5,100,80),U3=units(ST3,7,120,100);
// buques y lanchas
const R0=rng(9);const SHIPS=[];for(let i=0;i<12;i++)SHIPS.push({ll:[-1.25+i*.09+R0()*.03,49.47+(i%3)*.035+R0()*.02],f:i<6?'us':'gb',a:80+R0()*20});
const CRAFT=[];BEACH.forEach(([n,f,ll],b)=>{for(let i=0;i<4;i++)CRAFT.push({f,s:[ll[0]+(i-1.5)*.025,49.50+R0()*.03],g:[ll[0]+(i-1.5)*.02,ll[1]+.006],t0:.6+R0()*.8+b*.1});});
const HIT=[];for(let i=0;i<14;i++){const b=BEACH[i%5][2];HIT.push({ll:[b[0]+(R0()-.5)*.08,b[1]-.01-R0()*.04],t0:.8+R0()*3.4,R:38+R0()*30});}
const K=[[0,-0.72,49.31,21],[3.6,-0.78,49.27,15.5],[9.4,-1.0,49.30,11.2],[14,-1.02,49.30,10.9]];
const lf=`<filter id="lite" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .55 .15 0 0 .3 .55 .15 0 0 .3 .55 .15 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="linear" slope="2.2" intercept="-.02"/><feFuncG type="linear" slope="2.2" intercept="-.02"/><feFuncB type="linear" slope="2.2" intercept="-.02"/></feComponentTransfer><feComponentTransfer><feFuncR type="table" tableValues="0.60 0.86 0.97 1"/><feFuncG type="table" tableValues="0.68 0.85 0.95 .99"/><feFuncB type="table" tableValues="0.80 0.80 0.90 .96"/></feComponentTransfer></filter>`;
const sh=(x,y,txt,fs,o,an='middle',w=800)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#000" opacity="${.6*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#fff" opacity="${o}">${txt}</text>`;
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
setScene(t0=>{const t=Math.max(0,t0-TA);const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);
 const pl=pts=>'M'+pts.map(p=>P(p).map(v=>v.toFixed(1)).join(',')).join('L')+'Z';
 const w1=winE(t,3.6,7.0,.6,.5),w2=winE(t,6.6,10.2,.5,.5),w3=clamp((t-9.8)/.6,0,1);
 let M=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/><defs>${lf}<clipPath id="frc"><path d="${FRP}"/></clipPath></defs>`+mapImg('norm',1,'style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"');
 // mar ligeramente azul
 const m=MAPS.norm;M+=`<defs><clipPath id="seaN"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${m.w} v${m.h} h${-m.w}Z ${FRP} ${CP('United Kingdom')}"/></clipPath></defs><rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaN)"/>`+`<path d="${FRP} ${CP('United Kingdom')}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${FRP} ${CP('United Kingdom')}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;
 const zone=(S0,o)=>o<=0?'':`<g clip-path="url(#frc)" opacity="${o}">${S0.map(p=>`<path d="${pl(p)}" fill="#2f6fd6" fill-opacity=".38"/>`).join('')}${S0.map(p=>`<path d="${pl(p)}" fill="none" stroke="#fff" stroke-width="9" vector-effect="non-scaling-stroke"/><path d="${pl(p)}" fill="none" stroke="#d91e2b" stroke-width="5" vector-effect="non-scaling-stroke"/>`).join('')}</g>`;
 M+=zone(ST1,w1)+zone(ST2,w2)+zone(ST3,w3);
 let g=`<g transform="${camT(c)}">${M}</g>`;
 // ciudades
 CITY.forEach(([n,ll,big])=>{const q=S(ll);if(q[1]<150||q[1]>1800)return;g+=`<circle cx="${q[0]}" cy="${q[1]}" r="${big?8:6}" fill="none" stroke="#fff" stroke-width="3"/><circle cx="${q[0]}" cy="${q[1]}" r="${big?10:8}" fill="none" stroke="#000" stroke-width="1.5" opacity=".5"/>`+sh(q[0]+16,q[1]+10,n,big?32:24,1,'start',big?800:600);});
 {const q=S([-0.85,49.62]);g+=sh(q[0],q[1],'Canal de la Mancha',30,1,'middle',600);const f=S([-0.55,49.0]);g+=sh(f[0],f[1],'Francia',46,1);}
 // unidades (banderitas)
 const fl=(x,y,code)=>`<g transform="translate(${x-9},${y-6})"><rect x="-1.5" y="-1.5" width="21" height="15" fill="#222"/>${FL[code](18,12)}</g>`;
 [[U1,w1],[U2,w2],[U3,w3]].forEach(([U,o])=>{if(o<=0)return;g+=`<g opacity="${o}">`;U.A.forEach(([x,y,ph,f])=>{const q=S([x,y]);g+=fl(q[0]+Math.sin(t*.7+ph)*2,q[1]+Math.cos(t*.6+ph)*2,f);});U.G.forEach(([x,y,ph])=>{const q=S([x,y]);g+=fl(q[0]+Math.sin(t*.7+ph)*2,q[1]+Math.cos(t*.6+ph)*2,'de');});g+=`</g>`;});
 // flota y lanchas (amanecer del 6 de junio)
 const fO=1-clamp((t-6.0)/.6,0,1);
 if(fO>0){g+=`<g opacity="${fO}">`;SHIPS.forEach((s,i)=>{const us=ease(clamp((t0-.1-(i%4)*.18)/(TA+.4),0,1));const ll=[s.ll[0],s.ll[1]+(1-us)*0.75];const q=S(ll);g+=warship45Top(q[0],q[1],105,s.a,t0,{flag:s.f,moving:us<1?1:0,seed:i});if(us>=1&&t>.4&&t<4.4&&Math.floor(t*6+i)%5==0)g+=`<circle cx="${q[0]}" cy="${q[1]-20}" r="22" fill="#ffd27a" opacity=".85" filter="url(#bl6)"/>`;});
  CRAFT.forEach((k,i)=>{const u=clamp((t-k.t0)/2.6,0,1);if(u>=1)return;const uc=ease(clamp((t0-.3-(i%5)*.12)/(TA+.6),0,1));const A=S([k.s[0],k.s[1]+(1-uc)*0.75]),B=S(k.g);const x=lerp(A[0],B[0],ease(u)),y=lerp(A[1],B[1],ease(u));const ang=Math.atan2(-(B[1]-A[1]),B[0]-A[0])*180/Math.PI;g+=landingTop(x,y,70,ang,t,{flag:k.f,seed:i});});g+=`</g>`;}
 HIT.forEach((h,i)=>{const k=(t-h.t0)/1.5;if(k>0&&k<1){const q=S(h.ll);g+=fireballV(q[0],q[1],k,h.R,i+5);}});
 // playas
 BEACH.forEach(([n,f,ll],i)=>{const q=S(ll),o=clamp((t-.3-i*.1)/.3,0,1);if(o<=0)return;const yy=q[1]-70-(i%2)*46;g+=`<g opacity="${o}"><line x1="${q[0]}" y1="${q[1]}" x2="${q[0]}" y2="${yy}" stroke="#111" stroke-width="3"/>${fl(q[0]-26,yy-2,f)}<rect x="${q[0]-14}" y="${yy-22}" width="${n.length*21+20}" height="40" rx="5" fill="#ffd60a" stroke="#111" stroke-width="3"/><text x="${q[0]-4}" y="${yy+8}" ${FF} font-size="28" fill="#111">${n}</text></g>`;});
 // etiquetas de eventos
 const ev=(ll,txt,t0,t1,col='#111',bg='#fff')=>{const o=winE(t,t0,t1,.3,.3);if(o<=0)return '';const q=S(ll);const w=txt.length*17+24;return `<g opacity="${o}"><rect x="${q[0]-w/2}" y="${q[1]+18}" width="${w}" height="38" rx="5" fill="${bg}" stroke="#111" stroke-width="2.5"/><text x="${q[0]}" y="${q[1]+45}" text-anchor="middle" ${FF} font-size="24" fill="${col}">${txt}</text></g>`;};
 g+=ev([-0.70,49.277],'LIBERADA · 7 JUN',6.8,9.6,'#1b5e20')+ev([-1.245,49.304],'TOMADA · 12 JUN',7.4,9.8,'#1b5e20')+ev([-1.62,49.64],'TOMADA · 29 JUN',11.0,14,'#1b5e20')+ev([-0.37,49.18],'AÚN ALEMANA',10.2,14,'#b71c1c');
 // contraataque aleman (Villers-Bocage, 13 jun): flecha gris hacia el norte
 if(t>9.8&&t<12.4){const u=ease(clamp((t-10.0)/1.0,0,1)),o=winE(t,9.8,12.4,.2,.4);const A=S([-0.64,48.98]),B=S([-0.68,49.13]);g+=`<g opacity="${o}">`+trailV(bez(A,[(A[0]+B[0])/2+40,(A[1]+B[1])/2],B,20),u,'#4a4d52',12,'',0)+(u>.95?burstV(B[0],B[1],clamp((t-11.0)/.6,0,1),'#ff5a3a',70):'')+`</g>`+ev([-0.64,48.98],'CONTRAATAQUE · 13 JUN',10.0,12.4,'#fff','#4a4d52');}

 // ===== ATAQUE AEREO (antes del desembarco): bombarderos con alfombra de bombas + cazas con cohetes
 if(t0<TA+1.2){const oA=1-clamp((t0-TA-.6)/.6,0,1);let A='';const coast=BEACH.map(b=>S(b[2]));
  [[0,230],[.35,560],[.7,880]].forEach(([d0,bx],fi)=>{[[0,0],[-55,-70],[55,-70],[-110,-140],[110,-140]].forEach(([ox,oy],k)=>{const u=(t0-d0)/2.6;if(u<0||u>1.2)return;const x=bx+ox,y=lerp(-250,2150,u)+oy;
    // bombas: explosiones en linea detras del avion despues de cruzar la costa
    const cy=coast[Math.min(4,Math.round(fi*2))][1];for(let j=0;j<6;j++){const by=cy-40+j*55,tb=d0+((by-oy+250)/2400)*2.6+.15;const kb=(t0-tb)/1.1;if(kb>0&&kb<1)A+=fireballV(x+(j%2?14:-14),by,kb,34,fi*20+k*7+j);}
    if(u<=1)A+=propPlaneTop(x,y,92,90,t0,{type:'bomber',mark:fi==1?'gb':'us',shx:70,shy:110});});});
  [[.9,-0.95,49.37],[1.2,-0.58,49.33],[1.5,-0.30,49.29],[1.8,-1.15,49.40]].forEach(([d0,lo,la],i)=>{const T=S([lo,la]);const u=(t0-d0)/1.4;if(u<0||u>1.3)return;const sx=T[0]-520,sy=T[1]-760;const x=lerp(sx,T[0]+260,u),y=lerp(sy,T[1]+380,u);const ang=Math.atan2(T[1]-sy,T[0]-sx)*180/Math.PI;
    [0,1].forEach(r=>{const ur=(u-.32-r*.06)/.3;A+=rocketV([lerp(sx,T[0]+260,.32+r*.06)+(r?18:-18),lerp(sy,T[1]+380,.32+r*.06)],T,ur);});
    const kh=(u-.62)/.6;if(kh>0&&kh<1)A+=fireballV(T[0],T[1],kh,75,90+i);
    if(u<1)A+=propPlaneTop(x,y,70,ang,t0,{type:'fighter',mark:i%2?'us':'gb',stripes:1,shx:45,shy:70});});
  g+=`<g opacity="${oA}">${A}</g>`;
  if(t0<TA+.8){const o=winE(t0,0,TA+.8,.2,.4);g+=`<g opacity="${o}"><rect y="300" width="${Wd}" height="200" fill="#000" opacity=".55"/><text x="540" y="390" text-anchor="middle" ${FF} font-size="64" fill="#fff">PRIMERO, EL CIELO</text><text x="540" y="455" text-anchor="middle" ${FF} font-size="38" fill="#ffd60a">BOMBARDEROS Y CAZAS ABREN FUEGO</text></g>`;}}
 // fecha
 const DATES=[[0,'6 JUN 1944 · 05:30'],[3.6,'6 JUN 1944 · NOCHE'],[6.6,'12 JUN 1944'],[9.8,'30 JUN 1944']];const dt=DATES.filter(d=>t>=d[0]).pop()[1];
 g+=`<rect x="40" y="200" width="${dt.length*22+40}" height="70" rx="6" fill="#222" opacity=".88"/><text x="60" y="248" ${FF} font-size="36" fill="#fff">${dt}</text>`;
 // contador de tropas desembarcadas (6 jun)
 const u=ease(clamp((t-1.0)/5.0,0,1));

 {const BD=[['UTAH','us',23250,197],['OMAHA','us',34250,2400],['GOLD','gb',24970,1000],['JUNO','ca',21400,961],['SWORD','gb',28845,683]];
  const oP=clamp((t-.6)/.5,0,1);if(oP>0){let B=`<defs><linearGradient id="fadeB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".35" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></linearGradient></defs><rect y="1380" width="1080" height="540" fill="url(#fadeB)"/>`;
   const base=1790,bw=128,gap=60,x0=(1080-(5*bw+4*gap))/2;
   BD.forEach(([n,f,v,ks],i)=>{const ui=ease(clamp((t-1.0-i*.25)/3.2,0,1)),h=230*v/34250*ui,x=x0+i*(bw+gap);
    B+=`<rect x="${x+6}" y="${base-h+6}" width="${bw}" height="${h}" fill="#000" opacity=".35"/><svg x="${x}" y="${base-h}" width="${bw}" height="${Math.max(h,0.1)}" viewBox="0 0 66 44" preserveAspectRatio="xMidYMid slice" opacity=".9">${FL[f](66,44)}</svg><rect x="${x}" y="${base-h}" width="${bw}" height="${h}" fill="none" stroke="#fff" stroke-width="3"/>`;
    B+=`<text x="${x+bw/2}" y="${base-h-14}" text-anchor="middle" ${FF} font-size="34" fill="#fff" stroke="#000" stroke-width="5" paint-order="stroke">${fmt(v*ui)}</text>`;
    const ok=clamp((t-4.6-i*.15)/.4,0,1);if(ok>0)B+=`<text x="${x+bw/2}" y="${base-h-56}" text-anchor="middle" ${FF} font-size="26" fill="#ff4d4d" stroke="#000" stroke-width="5" paint-order="stroke" opacity="${ok}">−${fmt(ks)}</text>`;
    B+=`<text x="${x+bw/2}" y="${base+38}" text-anchor="middle" ${FF} font-size="30" fill="#ffd60a">${n}</text>`;});
   const oT=clamp((t-4.6)/.4,0,1);B+=`<text x="540" y="1878" text-anchor="middle" ${FF} font-size="24" fill="#fff" opacity=".85">SOLDADOS DESEMBARCADOS · <tspan fill="#ff4d4d" opacity="${oT}">BAJAS APROX.</tspan></text>`;
   g+=`<g opacity="${oP}">${B}</g>`;}}
 g+=`<g transform="translate(700,52) scale(.75)"><rect width="480" height="130" rx="8" fill="#1d1d1d" opacity=".9"/>${fl(40,46,'de')}<text x="64" y="54" ${FF} font-size="26" fill="#fff">ALEMANES</text><rect x="22" y="80" width="26" height="20" fill="#2f6fd6" opacity=".7" stroke="#d91e2b" stroke-width="3"/><text x="64" y="100" ${FF} font-size="26" fill="#fff">ZONA ALIADA</text></g>`;
 return g;});
whenReady(['assets/normw_day.jpg']);
