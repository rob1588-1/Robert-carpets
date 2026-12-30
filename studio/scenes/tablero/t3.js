// TABLERO PARTE 3 - Iran (China compraba ~90 % de su petroleo; guerra y bloqueo: ventas por mar casi cero) y Groenlandia (acuerdo de sept.: 2 bases nuevas, nadie de fuera de la OTAN)
const D=38;
const E=(t,a,b)=>clamp((t-a)/(b-a),0,1);
const IR=CP('Iran'),GL=CP('Greenland');
const KHARG=[50.32,29.24];
const OILC=[[50.32,29.24],[52.5,27.4],[55.6,26.6],[56.6,26.25],[58.4,24.9],[62,22],[70,13],[79,5.2],[88,5.6],[95.5,6.2],[100.5,3.6],[104.3,1.6],[108,6],[112,13],[117,22],[121,29],[121,36]];
const PIT=[-68.70,76.53],NAR=[-45.43,61.16],MES=[-23.93,72.24];
const K=[[0,52,31,.55,0],[4.4,53.5,29.5,.85,0],[6.0,88,20,.24,0],[12.2,90,19,.26,0],[13.6,58.1,25.0,2.7,0],[19.8,58.4,24.9,2.9,0],[21.2,8,48,.13,0],[22.6,-40,71.5,.36,0],[27.2,-41,71.0,.40,0],[32.0,-36,72.5,.30,0],[38,-34,72.5,.275,0]];
function camX(t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];const u=ease(clamp((t-a[0])/((b[0]-a[0])||1),0,1));
 const pa=P([a[1],a[2]]),pb=P([b[1],b[2]]);return {f:[lerp(pa[0]+a[4],pb[0]+b[4],u),lerp(pa[1],pb[1],u)],z:Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),u))};}
const pieceHead=(n,name,col,e)=>topBand(1,470)+tagV(540,240,['PIEZA '+n],e,60,'#ffd60a')+bigT(540,350,[name],e-.3,[96],[col]);
const Xmark=(x,y,o,r=30)=>`<g transform="translate(${x},${y})" opacity="${o}"><circle r="${r}" fill="#000" opacity=".6"/><path d="M${-r*.55} ${-r*.55} L${r*.55} ${r*.55} M${r*.55} ${-r*.55} L${-r*.55} ${r*.55}" stroke="#ff3b4a" stroke-width="${r*.24}" stroke-linecap="round"/></g>`;
// abanico de radar que barre
function fanV(x,y,R,t,col,o,ph=0){if(o<=0)return '';const a=(t*1.1+ph)%(Math.PI*2),w=.7;const p=(k)=>[x+Math.cos(k)*R,y+Math.sin(k)*R];const A=p(a-w),B=p(a);const id=uid('fan');
 return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity=".0"/><stop offset="1" stop-color="${col}" stop-opacity=".55"/></radialGradient></defs><g opacity="${o}"><circle cx="${x}" cy="${y}" r="${R}" fill="${col}" fill-opacity=".06" stroke="${col}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="6 8"/><path d="M${x} ${y} L${A[0]} ${A[1]} A${R} ${R} 0 0 1 ${B[0]} ${B[1]}Z" fill="url(#${id})"/></g>`;}
setScene(t=>{const c=camX(t);const S=(ll,dx=0)=>{const p=P(ll);return [Wd/2+(p[0]+dx-c.f[0])*c.z,Hd/2+(p[1]-c.f[1])*c.z];};
 let M='',OV='';
 M+=natMap('world',1,0);
 const meO=(1-E(t,5.0,6.0))+E(t,12.4,13.4)*(1-E(t,20.0,20.8));if(meO>0)M+=natMap('me',clamp(meO,0,1));
 const nO=E(t,14.2,15.4)*(1-E(t,19.8,20.6));if(nO>0)M+=mapImg('meN',nO);
 if(t>20.6)M+=natMap('gl',E(t,20.8,21.8));
 // ===== 0. PIEZA 3: IRAN (0-5.2) =====
 const irF=E(t,.5,1.4)*(1-E(t,4.8,5.6));if(irF>0)M+=flagFillS('Iran','ir',.72*irF);
 if(t<20.6)M+=traceV(IR,'#3ddc84',ease(E(t,.3,1.5)),t<5.6?1:t<13?.6:.9,0);
 M+=bordAll(1);
 if(t<5.4){const e=t,o=1-E(t,4.9,5.4);OV+=`<g opacity="${o}">`;
  [['IRAK',[44.0,33.0]],['TURQUÍA',[35.5,39.0]],['ARABIA SAUDITA',[45.0,24.0]],['AFGANISTÁN',[66.0,34.0]],['PAKISTÁN',[68.0,27.5]],['GOLFO PÉRSICO',[51.0,26.9]]].forEach(([l,ll],i)=>{const p=S(ll);OV+=nameV(p[0],p[1],l,e-1.2-i*.12,i==5?28:32,i==5?'#bfe3ff':'#e8eef6');});
  const p=S([54,32.5]);OV+=pieceTag(p,[p[0]+60,p[1]+380],'ir',3,'IRÁN',e-1.0,34,34)+pieceHead(3,'IRÁN','#3ddc84',e-.3)+`</g>`;}
 // ===== 1. 90 % DEL PETROLEO DE IRAN A CHINA, CON DESCUENTO (5.2-12.8) =====
 if(t>5.2&&t<13.0){const e=t-5.2,o=E(t,5.3,5.8)*(1-E(t,12.4,13.0));
  M+=flagFillS('China','cn',.42*o*E(e,.4,1.2));
  const R=routeS(ll=>S(ll),OILC,10);const u=ease(E(e,.9,3.4));
  OV+=`<g opacity="${o}">`+`<path d="M${R.slice(0,Math.max(2,Math.round(u*(R.length-1)))).map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L')}" fill="none" stroke="#ffb020" stroke-width="12" opacity=".3" filter="url(#bl6)"/>`+trailV(R,u,'#ffb020',5);
  if(u>=1)for(let i=0;i<5;i++){const q=((e*.06+i/5)%1);const [h,an]=headOf(R,q);OV+=tankerTop(h[0],h[1],64,an,{wake:.4,flag:'ir'});}
  const ir=S([53,32.5]),cn=S([104,34]);OV+=flagCirc(ir[0],ir[1]-10,46,'ir',e-.3)+nameV(ir[0],ir[1]+70,'IRÁN',e-.4,30)+flagCirc(cn[0],cn[1]-10,46,'cn',e-.5)+nameV(Math.min(cn[0],980),cn[1]+70,'CHINA',e-.6,30);
  const ml=S([101,3]);OV+=nameV(ml[0]+40,ml[1]+60,'ESTRECHO DE MALACA',e-3.0,24,'#bfe3ff');
  OV+=topBand(1,560)+tagV(540,215,['CHINA COMPRABA'],e-.2,56,'#fff')+bigT(540,350,['90 %'],e-.6,[150],['#ffb020'])+tagV(540,445,['DEL PETRÓLEO QUE IRÁN VENDÍA'],e-1.0,40,'#fff');
  OV+=stickerV(540,1560,'¡Y CON DESCUENTO!',e-3.8,56,0)+`</g>`;}
 // ===== 2. GUERRA Y BLOQUEO NAVAL: VENTAS POR MAR CASI EN CERO (13.0-20.4) =====
 if(t>13.0&&t<20.6){const e=t-13.0,o=E(t,13.2,13.8)*(1-E(t,20.0,20.6));
  OV+=`<g opacity="${o}">`;
  [['IRÁN',[57.6,27.4],38,'#e8eef6'],['OMÁN',[57.0,22.6],34,'#e8eef6'],['EMIRATOS',[54.9,24.0],30,'#e8eef6'],['ESTRECHO DE ORMUZ',[56.1,26.75],24,'#bfe3ff'],['GOLFO DE OMÁN',[57.75,24.55],24,'#bfe3ff']].forEach(([l,ll,fs,col],i)=>{const p=S(ll);OV+=nameV(p[0],p[1],l,e-.8-i*.12,fs,col);});
  // linea de bloqueo
  const LB=[[58.72,23.72],[59.4,24.5],[60.06,25.22]].map(ll=>S(ll));const ub=ease(E(e,3.4,4.6));
  if(ub>0){OV+=`<path d="M${LB[0][0]} ${LB[0][1]} L${LB[2][0]} ${LB[2][1]}" fill="none" stroke="#3da5ff" stroke-width="16" opacity=".25" filter="url(#bl6)" pathLength="1" stroke-dasharray="${ub} 1"/><path d="M${LB[0][0]} ${LB[0][1]} L${LB[2][0]} ${LB[2][1]}" fill="none" stroke="#3da5ff" stroke-width="5" pathLength="1" stroke-dasharray="${ub} 1"/>`;}
  // buques de EE. UU. que llegan desde el mar Arabigo
  [[[58.86,23.88],'dd'],[[59.4,24.5],'dd'],[[59.94,25.09],'dd'],[[60.75,23.95],'cv']].forEach(([ll,k],i)=>{const q=ease(E(e,.6+i*.3,3.6+i*.3));const p0=S([ll[0]+1.6,ll[1]-1.3]),p1=S(ll);const p=[lerp(p0[0],p1[0],q),lerp(p0[1],p1[1],q)];const an=Math.atan2(p1[1]-p0[1],p1[0]-p0[0])*180/Math.PI;
   const a2=an;OV+=k=='cv'?carrierTop(p[0],p[1],180,a2,{flag:'us',wake:.25*(1-q)}):destroyerTop(p[0],p[1],96,a2,{flag:'us',wake:.6*(1-q)+.1});});
  // petroleros irani: salen de Ormuz y se frenan ante el bloqueo
  const TR=routeS(ll=>S(ll),[[55.9,26.55],[56.6,26.2],[57.3,25.6],[58.0,25.15],[58.6,24.95]],12);
  for(let i=0;i<3;i++){const q0=0;const q=Math.min(q0+E(e,1.0,6.4)*.8,[.74,.5,.26][i]);const [h,an]=headOf(TR,q);OV+=tankerTop(h[0],h[1],100,an,{wake:q<[.74,.5,.26][i]?.5:0,flag:'ir'});
   if(e>6.2)OV+=Xmark(h[0],h[1]-62,E(e,6.2+i*.2,6.5+i*.2),24);}
  // titulos
  if(e<3.4){const k=1-E(e,3.0,3.4);OV+=`<g opacity="${k}">`+topBand(1,470)+bigT(540,250,['FEBRERO DE 2026'],e-.1,[80],['#fff'])+tagV(540,350,['EMPIEZA LA GUERRA'],e-.5,54,'#ff5a5a')+`</g>`;}
  else OV+=topBand(1,470)+tagV(540,230,['LA MARINA DE EE. UU.'],e-3.4,52,'#fff')+bigT(540,350,['BLOQUEA SUS PUERTOS'],e-3.7,[66],['#3da5ff']);
  // barra: ventas por mar
  if(e>4.6){const k=ease(E(e,5.0,6.6));const bw=600*(1-k*.97);OV+=`<g opacity="${E(e,4.6,5.0)}"><rect x="150" y="1520" width="780" height="210" rx="24" fill="#000" opacity=".72"/>`+tagV(540,1572,['VENTAS DE PETRÓLEO POR MAR'],1,32,'#c8d6ea')+`<rect x="240" y="1610" width="600" height="46" rx="10" fill="#1e2a3a"/><rect x="240" y="1610" width="${bw}" height="46" rx="10" fill="${k<.9?'#ffb020':'#ff3b4a'}"/>`+(k>.9?tagV(540,1705,['CASI CERO'],E(e,6.4,6.7),46,'#ff3b4a'):'')+`</g>`;}
  OV+=`</g>`;}
 // ===== 3. PIEZA 4: GROENLANDIA (21.0-26.6) =====
 const glF=E(t,22.4,23.4)*(1-E(t,26.4,27.4));if(glF>0)M+=flagFillS('Greenland','gl',.7*glF);
 if(t>21.6)M+=traceV(GL,'#ff4d6a',ease(E(t,22.0,23.4)),1,0);
 if(t>21.6&&t<27.0){const e=t-21.6,o=E(t,21.8,22.3)*(1-E(t,26.4,27.0));OV+=`<g opacity="${o}">`;
  [['CANADÁ',[-80,64]],['ISLANDIA',[-18.5,64.9]],['OCÉANO ÁRTICO',[-30,83]],['ATLÁNTICO NORTE',[-25,58.5]],['BAHÍA DE BAFFIN',[-66,72.5]]].forEach(([l,ll],i)=>{const p=S(ll);OV+=nameV(p[0],p[1],l,e-1.4-i*.12,i>1?28:34,i>1?'#bfe3ff':'#e8eef6');});
  const p=S([-41,66]);OV+=pieceTag(p,[p[0]+170,p[1]+330],'gl',4,'GROENLANDIA',e-1.2,34,34)+pieceHead(4,'GROENLANDIA','#ff4d6a',e-.5)+`</g>`;}
 // ===== 4. SEPTIEMBRE: ACUERDO Y 2 BASES NUEVAS (26.8-32.4) =====
 if(t>26.8){const e=t-26.8,o=E(t,26.9,27.4)*(t<32.2?1:1-E(t,37.4,38))*1;
  const B=[[PIT,'PITUFFIK','YA EXISTÍA','#9fc4ff',2.2,[40,150]],[MES,'MESTERSVIG','NUEVA','#ffd60a',3.0,[-210,-120]],[NAR,'NARSARSUAQ','NUEVA','#ffd60a',3.6,[230,40]]];
  OV+=`<g opacity="${o}">`;
  B.forEach(([ll,nm,st,col,d0,off],i)=>{const p=S(ll);const ee=e-d0;if(ee<=0)return;OV+=fanV(p[0],p[1],150,t,col,E(ee,0,.5),i*2)+pulseV(p[0],p[1],t,col,60);
   const q=[clamp(p[0]+off[0],190,890),p[1]+off[1]];OV+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#fff" stroke-width="3" opacity="${E(ee,0,.4)}"/><circle cx="${p[0]}" cy="${p[1]}" r="11" fill="${col}" stroke="#000" stroke-width="3"/>`+pillV(q[0],q[1]+10,nm,st,ee-.2,col,32)+flagCirc(clamp(q[0],190,890),q[1]-58,32,'us',ee-.1);});
  if(t<32.6){const k=1-E(t,32.0,32.6);OV+=`<g opacity="${k}">`+topBand(1,660)+bigT(540,230,['SEPTIEMBRE DE 2026'],e-.1,[72],['#fff'])+tagV(540,325,['ACUERDO'],e-.4,54,'#ffd60a')+
   [[230,'us','EE. UU.',.8],[540,'dk','DINAMARCA',1.3],[850,'gl','GROENLANDIA',1.7]].map(([x,f,n,d])=>flagCirc(x,470,64,f,e-d)+tagV(x,580,[n],e-d-.1,34,'#fff')).join('')+`</g>`;
   OV+=stickerV(540,1700,'2 BASES NUEVAS DE EE. UU.',e-4.0,48,0);}
  OV+=`</g>`;}
 // ===== 5. NINGUN EJERCITO DE FUERA DE LA OTAN (32.4-38) =====
 if(t>32.4){const e=t-32.4,o=E(t,32.5,33.0);
  // escudo alrededor de la isla
  const c0=S([-41,72.5]);const rr=520*c.z/.33*.92;const us=ease(E(e,.4,1.8));
  OV+=`<g opacity="${o}"><ellipse cx="${c0[0]}" cy="${c0[1]}" rx="${rr*.95}" ry="${rr}" fill="#3da5ff" fill-opacity="${.05*us}" stroke="#3da5ff" stroke-width="6" stroke-dasharray="${us*4000} 4000" opacity=".9"/>`;
  // buque chino que llega desde el norte y se frena en el escudo
  const a=S([8,77.5]),b=[c0[0]+rr*.95*Math.cos(-.35)+40,c0[1]+rr*Math.sin(-.35)];const q=ease(E(e,1.0,3.4));const pp=[lerp(a[0],b[0],q)+30*(1-q),lerp(a[1],b[1],q)];const an=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
  OV+=`<path d="M${a[0]} ${a[1]} L${pp[0]} ${pp[1]}" stroke="#ff3b4a" stroke-width="4" stroke-dasharray="12 9" opacity=".8"/>`+destroyerTop(pp[0],pp[1],120,an,{flag:'cn',wake:q<1?.6:0})+(e>1.2?pillV(pp[0],pp[1]+100,'BUQUE CHINO','',e-1.2,'#ff3b4a',26):'');
  if(e>3.4)OV+=burstV(b[0],b[1],E(e,3.4,4.0),'#3da5ff',90)+Xmark(pp[0],pp[1]-60,E(e,3.5,3.8),28);
  OV+=flagCirc(c0[0],c0[1]+40,54,'nato',e-1.6)+tagV(c0[0],c0[1]+130,['OTAN'],e-1.8,40,'#fff');
  OV+=topBand(1,500)+tagV(540,225,['NINGÚN EJÉRCITO'],e-.1,62,'#fff')+bigT(540,340,['DE FUERA DE LA OTAN'],e-.4,[66],['#3da5ff']);
  OV+=stampV(540,1720,'PUERTA CERRADA A CHINA',e-4.0,'#ff3b4a',0,52)+`</g>`;}
 return ocean()+`<g transform="${camT(c)}">${M}</g>`+vignette()+OV;});
whenReady(['assets/world2_day.jpg','assets/me2_day.jpg','assets/me2_night.jpg','assets/gl_day.jpg']);
