// NORMANDIA parte 1: 156.000 en un dia -> la mentira (ejercito falso en Dover) -> Hitler espera en Calais -> paracaidistas de noche -> amanecer: aviones y barcos abren fuego
regMap('weu','assets/weu_day.jpg',[-12,60],[16,40]);
regMap('chan','assets/chan_day.jpg',[-6,53.6],[4.5,47.3]);
regMap('norm','assets/normw_day.jpg',[-3.6,51.0],[1.6,47.5]);
const D=31;const FRP=CP('France'),UKP=CP('United Kingdom');const BEP=byName['Belgium']?CP('Belgium'):'',NLP=byName['Netherlands']?CP('Netherlands'):'';
const FR=byName['France'];
const K=[[0,2.0,50.2,1.5],[3.6,-0.6,50.3,3.0],[5.4,-0.6,50.3,3.0],[7.2,0.9,50.9,4.4],[14.6,1.3,50.8,4.2],[18.6,1.2,50.6,4.0],[20.4,-0.75,49.55,5.2],[23.6,-0.72,49.4,8.0],[25,-0.72,49.33,10],[31,-0.74,49.32,9.5]];
const sh=(x,y,txt,fs,o,an='middle',w=800)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#000" opacity="${.6*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#fff" opacity="${o}">${txt}</text>`;
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const fl=(x,y,code,s=1)=>`<g transform="translate(${x},${y}) scale(${s}) translate(-9,-6)"><rect x="-1.5" y="-1.5" width="21" height="15" fill="#222"/>${FL[code](18,12)}</g>`;
const head=(pts,u,col,s=1)=>{if(u<=0)return '';const [p,a]=headOf(pts,u);return `<path transform="translate(${p[0]},${p[1]}) rotate(${a}) scale(${s})" d="M14 0 L-12 -13 L-6 0 L-12 13Z" fill="${col}" stroke="#111" stroke-width="2"/>`;};
// puertos ingleses -> Normandia
const PORTS=[['Weymouth',[-2.46,50.61]],['Poole',[-1.98,50.71]],['Southampton',[-1.40,50.90]],['Portsmouth',[-1.09,50.80]],['Newhaven',[0.05,50.79]]];
const BEA=[[-1.17,49.42],[-0.86,49.38],[-0.56,49.35],[-0.41,49.34],[-0.29,49.31]];
// tropas alemanas en el Paso de Calais (15.o ejercito)
const RG=rng(21),GER=[];let kk=0;while(GER.length<70&&kk<20000){kk++;const p=[1.55+RG()*1.5,50.25+RG()*0.8];if(FR&&d3.geoContains(FR,p))GER.push([...p,RG()*6,RG()]);}
const RN=rng(33),GN=[];kk=0;while(GN.length<26&&kk<20000){kk++;const p=[-1.7+RG()*1.6,49.0+RG()*0.5];if(FR&&d3.geoContains(FR,p))GN.push([...p,RN()*6]);}
// tanques inflables en Kent
const TK=[];const RT=rng(5);for(let i=0;i<8;i++)TK.push([0.30+(i%4)*.27+RT()*.02,51.16+Math.floor(i/4)*.15+RT()*.01,RT()*30-15,.4*i/14]);
function tankT(x,y,s,ang,k){if(k<=0)return '';const sy=.25+.75*back(k),wob=1+Math.sin(k*18)*.06*(1-k);return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s*wob},${s*sy})"><ellipse cx="3" cy="5" rx="34" ry="22" fill="#000" opacity=".35" filter="url(#bl6)"/><rect x="-32" y="-20" width="64" height="40" rx="6" fill="#3a3f2a"/><rect x="-30" y="-20" width="60" height="9" rx="3" fill="#24271b"/><rect x="-30" y="11" width="60" height="9" rx="3" fill="#24271b"/><rect x="-26" y="-11" width="52" height="22" rx="5" fill="#69704a"/><rect x="0" y="-3" width="44" height="6" rx="3" fill="#5a6040"/><circle cx="-2" cy="0" r="13" fill="#7b8355" stroke="#3a3f2a" stroke-width="2"/><ellipse cx="-6" cy="-5" rx="6" ry="3" fill="#fff" opacity=".35"/><circle cx="-2" cy="0" r="4" fill="#3a3f2a"/></g>`;}
// paracaidistas: dos corrientes (EE.UU. sobre el Cotentin, britanicos al este del Orne)
const DZ=[[[-1.33,49.40],'us'],[[-1.22,49.36],'us'],[[-0.22,49.24],'gb']];
const R0=rng(9);const SHIPS=[];for(let i=0;i<14;i++)SHIPS.push({ll:[-1.25+i*.08+R0()*.03,49.47+(i%3)*.035+R0()*.02],f:i<7?'us':'gb',a:80+R0()*20});
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',g='',OV='';
 // ===== mapa estilo Google Earth
 M+=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`;
 const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';M+=(t<25?mapImg('weu',1,sty):'')+(t<25?mapImg('chan',1,sty):'')+(t>19.5?mapImg('norm',1,sty):'');
 const m=MAPS.weu;if(!m.land)m.land=landPath(...m.ll);
 M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${m.w} v${m.h} h${-m.w}Z ${m.land}"/></clipPath></defs><rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 const BD=`${FRP} ${UKP} ${BEP} ${NLP} ${['Germany','Ireland','Spain','Switzerland','Luxembourg','Denmark','Italy','Austria','Portugal'].filter(n=>byName[n]).map(n=>CP(n)).join(' ')}`;M+=`<path d="${BD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${BD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;
 // banderas sobre los paises en el gancho
 g+=`<g transform="${camT(c)}">${M}</g>`;
 // nombres de paises / mar
 const oW=1-clamp((t-6.0)/.5,0,1);
 [['Inglaterra',[-1.6,52.3],44],['Francia',[2.4,47.6],44],['Bélgica',[4.6,50.6],30],['Alemania',[10.0,51.0],40],['Países Bajos',[5.6,52.4],28],['Irlanda',[-8.0,53.2],34],['España',[-3.5,41.0],40],['Canal de la Mancha',[-1.9,50.05],28],['Mar del Norte',[3.0,55.2],28],['Océano Atlántico',[-7.5,47.5],28]].forEach(([n,ll,fs])=>{const q=S(ll);g+=sh(q[0],q[1],n,fs,oW*clamp((t-.2)/.4,0,1),'middle',fs<32?600:800);});
 const city=(n,ll,o,big=1)=>{if(o<=0)return '';const q=S(ll);return `<circle cx="${q[0]}" cy="${q[1]}" r="${big?8:6}" fill="none" stroke="#fff" stroke-width="3" opacity="${o}"/><circle cx="${q[0]}" cy="${q[1]}" r="${big?10:8}" fill="none" stroke="#000" stroke-width="1.5" opacity="${.5*o}"/>`+sh(q[0]+16,q[1]+10,n,big?32:26,o,'start',big?800:600);};
 // ===== 1) GANCHO: 156.000 en un dia, flechas desde los puertos
 if(t<6.0){const oP=winE(t,.4,6.0,.3,.5);PORTS.forEach(([n,ll],i)=>{g+=city(n,ll,oP*clamp((t-.5-i*.1)/.3,0,1),0);});
  PORTS.forEach(([n,ll],i)=>{const u=ease(clamp((t-1.0-i*.18)/2.4,0,1));const A=S(ll),B=S(BEA[i]);const pts=bez(A,[(A[0]+B[0])/2+(i-2)*18,(A[1]+B[1])/2],B,30);g+=`<g opacity="${oP}">`+trailV(pts,u,'#ffd60a',7,'',1)+head(pts,u,'#ffd60a',.9)+`</g>`;});
  const q=S([-0.75,49.25]);g+=`<g opacity="${oP}">`+city('Normandía',[-0.6,49.18],clamp((t-2.6)/.4,0,1))+`</g>`;
  g+=`<g opacity="${winE(t,.2,5.6,.3,.5)}">`+bigT(540,360,['6 DE JUNIO DE 1944'],t-.2,[64],['#fff'])+`</g>`;
  const n=ease(clamp((t-1.2)/2.6,0,1));if(t>1.1)g+=`<g opacity="${winE(t,1.1,6.0,.3,.5)}"><rect x="140" y="1430" width="800" height="210" rx="10" fill="#111" opacity=".82"/><text x="540" y="1540" text-anchor="middle" ${FF} font-size="104" fill="#ffd60a">${fmt(156000*n)}</text><text x="540" y="1605" text-anchor="middle" ${FF} font-size="40" fill="#fff">SOLDADOS · UN SOLO DÍA</text></g>`;
  [['us',[-2.6,51.15]],['gb',[-1.2,51.25]],['ca',[0.2,51.2]]].forEach(([f,ll],i)=>{const q=S(ll);g+=`<g opacity="${oP}">`+flagCirc(q[0],q[1],42,f,t-2.2-i*.15)+`</g>`;});}
 // ===== 2) LA MENTIRA: ejercito falso en Dover
 if(t>5.6&&t<19.4){const o=winE(t,5.6,19.4,.4,.6);let A='';
  A+=city('Dover',[1.31,51.13],clamp((t-6.6)/.4,0,1))+city('Calais',[1.86,50.95],clamp((t-6.8)/.4,0,1));
  [['Inglaterra',[-0.05,51.0]],['Francia',[2.3,50.15]]].forEach(([n,ll])=>{const q=S(ll);A+=sh(q[0],q[1],n,44,clamp((t-6.8)/.4,0,1));});
  A+=stampV(540,330,'LA MENTIRA',t-6.4,'#ff3b4a',0,64);
  TK.forEach(([lo,la,an,d],i)=>{const q=S([lo,la]);A+=tankT(q[0],q[1],.8,an,clamp((t-8.2-d*3)/.9,0,1));});
  if(t>9.6){const q=S([0.75,51.03]);A+=stickerV(q[0]-90,q[1]+20,'TANQUES INFLABLES',t-9.6,40,0);}
  // radio falsa
  const R=S([0.55,51.62]);if(t>10.4){for(let k=0;k<4;k++){const ph=((t-10.4)*.8+k/4)%1;A+=`<circle cx="${R[0]}" cy="${R[1]}" r="${20+ph*190}" fill="none" stroke="#7fdcff" stroke-width="${5*(1-ph)}" opacity="${(1-ph)*clamp((t-10.4)/.4,0,1)}"/>`;}
   A+=`<path d="M${R[0]} ${R[1]} l-12 30 h24z M${R[0]} ${R[1]-34} v34" stroke="#fff" stroke-width="4" fill="#fff"/>`+stickerV(R[0]+150,R[1]-75,'RADIO FALSA',t-10.6,36,0,'#fff','#111');}
  // flecha falsa Dover -> Calais
  if(t>12.0){const u=ease(clamp((t-12.0)/1.4,0,1));const A1=S([1.25,51.06]),B1=S([1.80,50.99]);const pts=bez(A1,[(A1[0]+B1[0])/2,(A1[1]+B1[1])/2-60],B1,30);A+=trailV(pts,u,'#ffd60a',9,'20 14',1)+head(pts,u,'#ffd60a',1.1);
   if(t>13.2){const q=S([1.5,50.82]);A+=`<g opacity="${1-clamp((t-14.6)/.4,0,1)}">`+stickerV(q[0]+60,q[1]+40,'¿INVADEN POR AQUÍ?',t-13.2,36,0)+`</g>`;}}
  // ===== 3) Hitler se lo cree: tropas alemanas esperan en Calais
  if(t>14.4){GER.forEach(([lo,la,ph,d])=>{const e=clamp((t-14.6-d*1.6)/.4,0,1);if(e<=0)return;const q=S([lo,la]);A+=`<g opacity="${e}">`+fl(q[0]+Math.sin(t+ph)*2,q[1]+Math.cos(t*.8+ph)*2,'dn',1.5)+`</g>`;});
   A+=stampV(540,1450,'HITLER SE LO CREYÓ',t-15.2,'#ff3b4a',0,58);
   if(t>16.4){A+=`<g opacity="${clamp((t-16.4)/.4,0,1)}"><rect x="140" y="1560" width="800" height="120" rx="10" fill="#111" opacity=".82"/><text x="540" y="1615" text-anchor="middle" ${FF} font-size="40" fill="#fff">SUS MEJORES TROPAS</text><text x="540" y="1662" text-anchor="middle" ${FF} font-size="36" fill="#ffd60a">ESPERANDO EN CALAIS</text></g>`;}}
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 4) NOCHE: paracaidistas detras de la costa
 const oN=winE(t,19.2,25.0,.8,1.4);
 if(oN>0){g+=`<rect width="1080" height="1920" fill="#06142e" opacity="${.58*oN}"/>`;}
 if(t>19.6&&t<24.4){const o=winE(t,19.6,24.4,.4,.5);let A='';
  A+=city('Cherbourg',[-1.62,49.64],1)+city('Caen',[-0.37,49.18],1)+city('Sainte-Mère-Église',[-1.316,49.408],1,0)+city('Bayeux',[-0.70,49.277],1,0);
  GN.forEach(([lo,la,ph])=>{const q=S([lo,la]);A+=fl(q[0],q[1],'dn',1.0);});
  DZ.forEach(([ll,f],si)=>{const T=S(ll);for(let p=0;p<5;p++){const d0=20.2+si*.35+p*.32;const u=(t-d0)/2.0;if(u<0)continue;const x=T[0]+(p-2)*34,y=lerp(-200,2100,u);
    for(let k=0;k<4;k++){const yd=T[1]-60+k*36+(p%2)*14,td=d0+((yd+200)/2300)*2.0;const e=t-td;if(e>0&&e<3.0){const xx=x+(k%2?16:-16)+Math.sin(e*2+k)*5,s=clamp(e/.35,0,1);A+=`<g opacity="${1-clamp((e-2.2)/.8,0,1)}"><circle cx="${xx+3}" cy="${yd+4}" r="${9*s}" fill="#000" opacity=".35"/><circle cx="${xx}" cy="${yd}" r="${9*s}" fill="#f2f2ea" stroke="#9a9a8a" stroke-width="1.5"/><circle cx="${xx}" cy="${yd}" r="${3*s}" fill="#556b2f"/></g>`;}}
    if(u<1.05)A+=propPlaneTop(x,y,74,90,t,{type:'bomber',mark:f,stripes:1,shx:50,shy:80});}});
  A+=stickerV(540,330,'PARACAIDISTAS',t-20.4,52,0)+`<text x="540" y="420" text-anchor="middle" ${FF} font-size="34" fill="#fff" opacity="${clamp((t-20.8)/.4,0,1)}">NOCHE DEL 5 AL 6 DE JUNIO</text>`;
  if(t>21.6){[['EE. UU.',[-1.27,49.30]],['BRITÁNICOS',[-0.20,49.16]]].forEach(([n,ll],i)=>{const q=S(ll);A+=sh(q[0],q[1]+60,n,34,clamp((t-21.6-i*.3)/.4,0,1));});}
  g+=`<g opacity="${o}">${A}</g>`;}
 // ===== 5) AMANECER: aviones y barcos abren fuego
 if(t>23.6){const ta=t-24.0;let A='';const o=clamp((t-23.6)/.5,0,1);
  A+=city('Caen',[-0.37,49.18],1)+city('Bayeux',[-0.70,49.277],1)+city('Carentan',[-1.245,49.304],1,0)+city('Sainte-Mère-Église',[-1.316,49.408],1,0)+city('Isigny',[-1.10,49.32],1,0);
  {const q=S([-0.85,49.62]);A+=sh(q[0],q[1],'Canal de la Mancha',30,1,'middle',600);const f=S([-0.55,49.0]);A+=sh(f[0],f[1],'Francia',46,1);}
  GN.forEach(([lo,la,ph])=>{const q=S([lo,la]);A+=fl(q[0]+Math.sin(t+ph)*2,q[1],'dn',1.3);});
  SHIPS.forEach((s,i)=>{const us=ease(clamp((ta+.6-(i%4)*.25)/5.0,0,1));const q=S([s.ll[0],s.ll[1]+(1-us)*1.6]);A+=warship45Top(q[0],q[1],80,s.a,t,{flag:s.f,moving:us<1?1:0,seed:i});if(us>=1&&Math.floor(t*6+i)%5==0){A+=`<circle cx="${q[0]}" cy="${q[1]-20}" r="22" fill="#ffd27a" opacity=".85" filter="url(#bl6)"/>`;const tg=S([s.ll[0]+.02,49.33-(i%3)*.02]);const k=((t*1.3+i*.37)%1);A+=fireballV(tg[0],tg[1]+20,k,30,i+40);}});
  const coast=BEA.map(b=>S(b));
  [[0,230],[.4,560],[.8,880],[2.6,380],[3.0,720]].forEach(([d0,bx],fi)=>{[[0,0],[-55,-70],[55,-70],[-110,-140],[110,-140]].forEach(([ox,oy],k)=>{const u=(ta-d0)/2.6;if(u<0||u>1.2)return;const x=bx+ox,y=lerp(-250,2150,u)+oy;
    const cy=coast[Math.min(4,fi)][1];for(let j=0;j<6;j++){const by=cy-30+j*55,tb=d0+((by-oy+250)/2400)*2.6+.15;const kb=(ta-tb)/1.1;if(kb>0&&kb<1)A+=fireballV(x+(j%2?14:-14),by,kb,34,fi*20+k*7+j);}
    if(u<=1)A+=propPlaneTop(x,y,92,90,t,{type:'bomber',mark:fi%2?'gb':'us',shx:70,shy:110});});});
  [[1.0,-0.95,49.37],[1.3,-0.58,49.33],[1.6,-0.30,49.29],[1.9,-1.15,49.40],[3.4,-0.86,49.36],[3.8,-0.45,49.33]].forEach(([d0,lo,la],i)=>{const T=S([lo,la]);const u=(ta-d0)/1.4;if(u<0||u>1.3)return;const sx=T[0]-520,sy=T[1]-760;const x=lerp(sx,T[0]+260,u),y=lerp(sy,T[1]+380,u);const ang=Math.atan2(T[1]-sy,T[0]-sx)*180/Math.PI;
    [0,1].forEach(r=>{const ur=(u-.32-r*.06)/.3;A+=rocketV([lerp(sx,T[0]+260,.32+r*.06)+(r?18:-18),lerp(sy,T[1]+380,.32+r*.06)],T,ur);});
    const kh=(u-.62)/.6;if(kh>0&&kh<1)A+=fireballV(T[0],T[1],kh,75,90+i);
    if(u<1)A+=propPlaneTop(x,y,70,ang,t,{type:'fighter',mark:i%2?'us':'gb',stripes:1,shx:45,shy:70});});
  // contadores
  const n1=ease(clamp((ta-.4)/3.0,0,1)),n2=ease(clamp((ta-1.6)/3.0,0,1));
  A+=`<g opacity="${clamp((ta-.2)/.4,0,1)}"><rect x="60" y="1560" width="450" height="190" rx="10" fill="#111" opacity=".85"/><text x="285" y="1660" text-anchor="middle" ${FF} font-size="80" fill="#ffd60a">+${fmt(11000*n1)}</text><text x="285" y="1715" text-anchor="middle" ${FF} font-size="38" fill="#fff">AVIONES</text></g>`;
  A+=`<g opacity="${clamp((ta-1.4)/.4,0,1)}"><rect x="570" y="1560" width="450" height="190" rx="10" fill="#111" opacity=".85"/><text x="795" y="1660" text-anchor="middle" ${FF} font-size="80" fill="#ffd60a">${fmt(6939*n2)}</text><text x="795" y="1715" text-anchor="middle" ${FF} font-size="38" fill="#fff">BARCOS</text></g>`;
  A+=stickerV(540,330,'ABREN FUEGO',ta-.4,58,0);
  g+=`<g opacity="${o}">${A}</g>`;}
 // fecha
 const DT=[[0,'6 JUN 1944'],[5.8,'MESES ANTES'],[19.6,'5 JUN 1944 · NOCHE'],[24.0,'6 JUN 1944 · AMANECER']];const dt=DT.filter(d=>t>=d[0]).pop()[1];
 g+=`<rect x="40" y="170" width="${dt.length*22+40}" height="70" rx="6" fill="#222" opacity=".88"/><text x="60" y="218" ${FF} font-size="36" fill="#fff">${dt}</text>`;
 g+=`<rect width="1080" height="1920" fill="#000" opacity="${1-clamp(t/.4,0,1)}"/>`;
 return g;});
whenReady(['assets/weu_day.jpg','assets/chan_day.jpg','assets/normw_day.jpg']);
