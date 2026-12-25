// ISRAEL-IRAN PARTE 2 - 1979: cae el Sha, llega Jomeini; guerra santa; Jerusalen 3a ciudad sagrada; Dia de Jerusalen, Fuerza Quds;
// embajada a Arafat; Hezbola y milicias; Israel en las sombras: virus en centrifugas, cientificos asesinados; 40 anos sin declararla
regMap('me2','assets/me2_day.jpg',[15,50],[75,0]);regMap('me2n','assets/me2_night.jpg',[15,50],[75,0]);
const D=32,TN=21.6; // TN: paso al mapa nocturno (las sombras)
const IL=CP('Israel'),IR=CP('Iran');
const JC='#3d8bff',PC='#2fd46a',GOLD='#e0a800',RED='#ff3b4a';
const K=[[0,52.5,33.2,1.12],[3.0,52.5,33.2,1.22],[3.7,46.6,30,.76],[5.4,46.6,30,.78],[6.3,39.0,27.2,1.15],[10.3,39.0,27.2,1.2],[11.1,50.5,31.8,1.0],[14.2,50.5,31.8,1.05],[15.0,51.42,35.7,3.2],[17.4,51.42,35.7,3.4],[18.2,43,29.5,.82],[21.2,43,29.5,.86],[22.0,52.3,34.3,2.1],[27.6,52.3,34.3,2.3],[28.4,46.6,30,.76],[32,46.6,30,.8]];
const pIL=[35.0,31.4],pIR=[53.2,32.6];
const wA=P(pIL),wB=P(pIR),wM=[(wA[0]+wB[0])/2,(wA[1]+wB[1])/2-260];
const ALLY=`M${wA[0]} ${wA[1]} Q${wM[0]} ${wM[1]} ${wB[0]} ${wB[1]}`;
const scrW=(c,w)=>[Wd/2+(w[0]-c.f[0])*c.z,Hd/2+(w[1]-c.f[1])*c.z];
const allyPts=c=>bez(scr(c,pIL),scrW(c,wM),scr(c,pIR),60);
const JER=[35.22,31.78],MEC=[39.83,21.42],MED=[39.61,24.47],THR=[51.39,35.69],NAT=[51.73,33.72];
const GAZA=subPath('Palestine',b=>b[0][0]<34.65);
const PTER=[CP('Lebanon'),GAZA,CP('Syria'),CP('Iraq'),CP('Yemen')];
const PROX=[['HEZBOLÁ','LÍBANO · 1982',[35.8,33.9],[31.2,34.9]],['HAMÁS','GAZA',[34.4,31.45],[30.6,31.3]],['MILICIAS','SIRIA',[38.4,34.9],[38.6,35.6]],['MILICIAS','IRAK',[43.5,33.2],[43.6,33.6]],['HUTÍES','YEMEN',[44.2,15.4],[47.6,16.0]]];
// cientificos asesinados (aprox.): lugar, ano
const SCI=[[[51.40,35.80],'2010'],[[51.33,35.76],'2010'],[[51.45,35.70],'2011'],[[51.47,35.73],'2012'],[[52.15,35.62],'2020']];
function arrowV(pts,u,col,w=8){if(u<=0)return '';let o=trailV(pts,u,col,w,'',1);const [h,a]=headOf(pts,Math.max(u,.03));const r=a*Math.PI/180,L=w*3.4;
 o+=`<path d="M${h[0]+Math.cos(r)*L*.6} ${h[1]+Math.sin(r)*L*.6} L${h[0]+Math.cos(r+2.5)*L} ${h[1]+Math.sin(r+2.5)*L} L${h[0]+Math.cos(r-2.5)*L} ${h[1]+Math.sin(r-2.5)*L}Z" fill="${col}" stroke="#000" stroke-width="2"/>`;return o;}
const lab=(q,txt,col,fs=40,o=1)=>o<=0?'':`<text x="${q[0]}" y="${q[1]}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="${fs}" letter-spacing="4" fill="${col}" stroke="#000" stroke-width="8" paint-order="stroke" opacity="${o}">${txt}</text>`;
const band=(y,h,o)=>`<rect y="${y}" width="${Wd}" height="${h}" fill="#000" opacity="${.5*o}"/>`;
const ilq=S=>{const q=S([34.0,33.6]);return [Math.max(q[0],130),q[1]];};
// panel de centrifugas atacadas por el virus
function centrif(x,y,e,t){if(e<=0)return '';const k=back(clamp(e/.35,0,1));let g=`<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-150" width="660" height="300" rx="16" fill="#000" fill-opacity=".72" stroke="#3dff7a" stroke-width="3"/>`;
 for(let i=0;i<10;i++){const cx=-270+i*60,bad=e-1.0-i*.12;const r=bad>0;const col=r?(Math.floor(t*12+i)%2?'#ff3b4a':'#8a0f1a'):'#9aa7b4';const sh=r?Math.sin(t*60+i)*4:0;
  g+=`<g transform="translate(${cx+sh},0)"><rect x="-18" y="-95" width="36" height="170" rx="16" fill="${col}" stroke="#222" stroke-width="2"/><rect x="-18" y="-60" width="36" height="6" fill="#000" opacity=".3"/><rect x="-18" y="20" width="36" height="6" fill="#000" opacity=".3"/><rect x="-10" y="75" width="20" height="18" fill="#444"/></g>`;}
 // codigo binario cayendo
 const R=rng(9);for(let i=0;i<18;i++){const xx=-310+R()*620,yy=-140+((t*160+R()*300)%280);g+=`<text x="${xx}" y="${yy}" font-family="monospace" font-size="22" fill="#3dff7a" opacity=".55">${R()<.5?'1':'0'}</text>`;}
 return g+`</g>`;}
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);let M='',ZP='',OV='';const N=clamp((t-TN)/.6,0,1)*(1-clamp((t-31.6)/.4,0,0));
 M+=styledMap('me2',1-N)+(N>0?mapImg('me2n',N,'filter="url(#duo)"'):'');
 // banderas: Israel siempre; Iran: Sha -> republica islamica (1979)
 const sw=clamp((t-1.6)/.5,0,1);M+=flagFill('Israel','il',.82)+traceV(IL,JC,1,1,0);
 const fz=lerp(1,.35,clamp((c.z-1.3)/.8,0,1))*(1-.45*N);M+=flagFill('Iran','irs',.7*(1-sw)*fz)+flagFill('Iran','ir',.7*sw*fz)+traceV(IR,PC,1,1,0);
 // aliados de Iran: textura rayada + borde + relampago corto
 if(t>17.9&&t<21.8){const o=winE(t,17.9,21.8,.2,.4),z=c.z;M+=`<defs><pattern id="htch" patternUnits="userSpaceOnUse" width="${14/z}" height="${14/z}" patternTransform="rotate(45)"><rect width="${14/z}" height="${14/z}" fill="#ffd60a" fill-opacity=".18"/><rect width="${5/z}" height="${14/z}" fill="#ffd60a" fill-opacity=".75"/></pattern></defs>`;
  PTER.forEach((d,i)=>{const ei=t-17.9-.5-i*.38-.6;if(ei<=0)return;const u=ease(clamp(ei/.6,0,1));M+=`<path d="${d}" fill="url(#htch)" opacity="${o*u}"/>`+traceV(d,'#ffd60a',u,o,0);
   if(ei<1.3)ZP+=zapV(d,'#fff3a0',t,o*winE(ei,0,1.3,.1,.4),4,.06,.12,10+i,z);});}
 // Jerusalen (zona sagrada)
 if(t>6.3&&t<10.6)M+=traceV(CP('Palestine'),'#ffd60a',ease(clamp((t-6.5)/.8,0,1)),winE(t,6.3,10.6,.2,.4),.25);
 // relampagos (solo un momento)
 if(t>1.4&&t<2.8)ZP+=zapV(IR,'#ff6b6b',t,winE(t,1.4,2.8,.15,.4),8,.035,.06,4,c.z);
 if(t>3.8&&t<5.4)ZP+=zapV(ALLY,'#ff5a5a',t,winE(t,3.8,5.4,.15,.4),3,.12,.25,3,c.z);
 if(t>28.6&&t<30.4){const o=winE(t,28.6,30.4,.15,.4);ZP+=zapV(IR,'#ff6b6b',t,o,8,.035,.06,6,c.z)+zapV(IL,'#9fd0ff',t,o,5,.05,.08,7,c.z);}
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity="${.35+.25*N}"/><g transform="${camT(c)}">${ZP}</g>`;
 // ===== 1. 1979: CAE EL SHA, LLEGA JOMEINI (0-3.4)
 const o1=winE(t,0,3.5,.01,.35);
 if(o1>0){const q=S(THR);const pts=bez([-120,q[1]-260],[q[0]-380,q[1]-420],q,50);const u=ease(clamp((t-.5)/1.6,0,1));OV+=`<g opacity="${o1}">`+trailV(pts,u,'#fff',4,'14 10',1);
  if(u<1){const [h,a]=headOf(pts,Math.max(u,.03));OV+=planeTop(h[0],h[1],110,a,14);}
  OV+=pinV(q[0],q[1],'TEHERÁN',t-.3,20,-20,32)+tagV(q[0],q[1]+90,['REGRESA JOMEINI'],t-2.0,40,'#fff')+band(230,300,1)+stampV(540,330,'1979',t-.1,RED,0,96)+tagV(540,470,['CAE EL SHA'],t-.6,54,'#ffd60a')+stickerV(540,1600,'REVOLUCIÓN',t-1.3,76,0,RED,'#fff')+`</g>`;}
 // ===== 2. GUERRA SANTA (3.4-5.9)
 const o2=winE(t,3.4,6.0,.2,.35);
 if(o2>0){const e=t-3.4;const pts=allyPts(c);const br=ease(clamp((e-.4)/.5,0,1));const n=pts.length,h=Math.floor(n/2);
  const L=pts.slice(0,h).map(p=>[p[0]-br*30,p[1]+br*40]),R2=pts.slice(h).map(p=>[p[0]+br*30,p[1]+br*40]);
  OV+=`<g opacity="${o2}">`+trailV(L,1,br>0?RED:'#ffd60a',8,'',1)+trailV(R2,1,br>0?RED:'#ffd60a',8,'',1)+(br>0&&br<1?burstV(pts[h][0],pts[h][1],br,RED,90):'');
  OV+=flagCirc(...S(pIL),54,'il',1)+flagCirc(...S(pIR),58,'ir',1)+band(230,240,clamp(e/.3,0,1))+bigT(540,390,['GUERRA SANTA'],e-.3,[100],['#fff'])+`</g>`;}
 // ===== 3. JERUSALEN, TERCERA CIUDAD SAGRADA (5.9-10.6)
 const o3=winE(t,5.9,10.7,.25,.4);
 if(o3>0){const e=t-5.9;const j=S(JER),m=S(MEC),md=S(MED);OV+=`<g opacity="${o3}">`;
  [[m,'1','LA MECA'],[md,'2','MEDINA'],[j,'3','JERUSALÉN']].forEach(([q,nn,nm],i)=>{const ei=e-.6-i*.55;if(ei<=0)return;const k=back(clamp(ei/.35,0,1));const hot=i==2;
   OV+=`<g transform="translate(${q[0]},${q[1]}) scale(${k})"><circle r="${hot?40:32}" fill="${hot?'#ffd60a':'#fff'}" stroke="#000" stroke-width="5"/><text y="${hot?15:12}" text-anchor="middle" ${FF} font-size="${hot?42:34}" fill="#000">${nn}</text></g>`+tagV(q[0]+(hot?-10:0),q[1]+(hot?-62:70),[nm],ei-.1,hot?40:32,hot?'#ffd60a':'#fff');});
  const ir=S([47.5,30.2]);const pts=bez(ir,[(ir[0]+j[0])/2,(ir[1]+j[1])/2-170],[j[0]+50,j[1]-14],40);OV+=arrowV(pts,ease(clamp((e-2.6)/.8,0,1)),RED,10);
  OV+=band(230,300,clamp(e/.3,0,1))+tagV(540,330,['JERUSALÉN'],e-.1,56,'#ffd60a')+tagV(540,410,['3.ª CIUDAD SAGRADA DEL ISLAM'],e-.4,42,'#fff')+stampV(540,1600,'ENEMIGO DEL ISLAM',e-3.0,RED,0,64)+`</g>`;}
 // ===== 4. DIA DE JERUSALEN / FUERZA QUDS (10.6-14.6)
 const o4=winE(t,10.6,14.7,.25,.4);
 if(o4>0){const e=t-10.6;const q=S([53.6,32.6]);OV+=`<g opacity="${o4}">`+flagCirc(q[0],q[1],70,'ir',e-.2)+band(230,300,clamp(e/.3,0,1))+bigT(540,370,['DÍA DE JERUSALÉN'],e-.1,[80],['#fff'])+tagV(540,465,['CADA AÑO, EN RAMADÁN'],e-.5,40,'#ffd60a');
  OV+=stickerV(540,1520,'FUERZA QUDS',e-1.8,76,0,RED,'#fff')+tagV(540,1650,['QUDS = JERUSALÉN'],e-2.3,48,'#ffd60a')+`</g>`;}
 // ===== 5. EMBAJADA A ARAFAT (14.6-17.9)
 const o5=winE(t,14.6,18.0,.25,.4);
 if(o5>0){const e=t-14.6;const q=S([51.415,35.715]);const swp=clamp((e-1.4)/.4,0,1);OV+=`<g opacity="${o5}">`;
  OV+=`<g opacity="${1-swp}">`+flagCirc(q[0],q[1]-120,66,'il',e-.2)+tagV(q[0],q[1]+110,['EMBAJADA DE ISRAEL'],e-.4,40,'#fff')+`</g>`;
  if(swp>0)OV+=burstV(q[0],q[1]-120,clamp((e-1.4)/.5,0,1),'#fff',120)+`<g opacity="${swp}">`+flagCirc(q[0],q[1]-120,66,'ps',e-1.5)+tagV(q[0],q[1]+110,['EMBAJADA DE PALESTINA'],e-1.6,40,'#ffd60a')+`</g>`;
  OV+=`<circle cx="${q[0]}" cy="${q[1]}" r="12" fill="#fff" stroke="#000" stroke-width="4"/>`+band(230,300,clamp(e/.3,0,1))+tagV(540,330,['LAS LLAVES, PARA'],e-.1,46,'#fff')+bigT(540,450,['YASIR ARAFAT'],e-.4,[86],['#ffd60a'])+stampV(540,1600,'FEBRERO 1979',e-1.9,'#ffd60a',0,64)+`</g>`;}
 // ===== 6. HEZBOLA Y MILICIAS (17.9-21.6)
 const o6=winE(t,17.9,21.7,.25,.4);
 if(o6>0){const e=t-17.9;const ir=S([51.0,32.5]);OV+=`<g opacity="${o6}">`;
  PROX.forEach(([n,sub,ll,lp],i)=>{const ei=e-.5-i*.38;if(ei<=0)return;const B=S(ll),Lp=S(lp);const pts=bez(ir,[(ir[0]+B[0])/2,(ir[1]+B[1])/2-(i==4?-120:140)],B,40);
   OV+=arrowV(pts,ease(clamp(ei/.7,0,1)),'#ffd60a',7);
   const x=clamp(Lp[0],130,950);OV+=tagV(x,Lp[1],[n],ei-.6,40,'#ffd60a')+tagV(x,Lp[1]+38,[sub],ei-.7,28,'#fff');});
  OV+=flagCirc(ir[0],ir[1],60,'ir',e-.1)+band(230,240,clamp(e/.3,0,1))+bigT(540,390,['ARMA A SUS ALIADOS'],e-.1,[80],['#fff'])+`</g>`;}
 // ===== 7. SOMBRAS: VIRUS + CIENTIFICOS (21.6-28.2)
 const o7=winE(t,21.6,28.3,.3,.4);
 if(o7>0){const e=t-21.6;const nq=S(NAT);OV+=`<g opacity="${o7}">`+band(230,240,clamp(e/.3,0,1))+bigT(540,390,['EN LAS SOMBRAS'],e-.1,[90],['#fff']);
  const vO=winE(t,21.8,25.2,.2,.35);if(vO>0){OV+=`<g opacity="${vO}">`+pinV(nq[0],nq[1],'NATANZ',e-.3,20,-20,32)+centrif(540,1480,e-.6,t)+stickerV(540,1700,'VIRUS STUXNET',e-1.0,62,0,'#3dff7a','#000')+`</g>`;}
  const sO=winE(t,24.9,28.3,.2,.4);if(sO>0){const es=t-24.9;OV+=`<g opacity="${sO}">`;
   SCI.forEach(([ll,y],i)=>{const q=S(ll),ei=es-.3-i*.35;if(ei<=0)return;const k=back(clamp(ei/.3,0,1));OV+=burstV(q[0],q[1],clamp(ei/.5,0,1),RED,70)+`<g transform="translate(${q[0]},${q[1]}) scale(${k})"><path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="${RED}" stroke-width="9" stroke-linecap="round"/><path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`; });
   const tq=S(THR);OV+=pinV(tq[0],tq[1],'TEHERÁN',es,-220,-60,30)+stickerV(540,1560,'CIENTÍFICOS ASESINADOS',es-1.0,58,0,RED,'#fff')+tagV(540,1690,['2010 · 2011 · 2012 · 2020'],es-1.4,44,'#fff')+`</g>`;}
  OV+=`</g>`;}
 // ===== 8. 40 ANOS SIN DECLARARLA (28.2-32)
 const o8=winE(t,28.2,33,.3,.3);
 if(o8>0){const e=t-28.2;const pts=allyPts(c);const yr=Math.round(lerp(1979,2019,ease(clamp((e-.4)/2.2,0,1))));OV+=`<g opacity="${o8}">`+trailV(pts,ease(clamp(e/.8,0,1)),RED,5,'4 14',1)+flagCirc(...S(pIL),54,'il',e)+flagCirc(...S(pIR),58,'ir',e-.1);
  OV+=band(230,320,clamp(e/.3,0,1))+bigT(540,370,['40 AÑOS'],e-.1,[110],['#fff'])+tagV(540,470,['DE GUERRA SIN DECLARAR'],e-.4,50,'#ffd60a')+`<text x="540" y="1620" text-anchor="middle" ${FF} font-size="110" fill="#fff" stroke="#000" stroke-width="14" paint-order="stroke" opacity="${clamp(e/.3,0,1)}">${yr}</text></g>`;}
 return g+OV+vignette();});
whenReady(['assets/me2_day.jpg','assets/me2_night.jpg']);
