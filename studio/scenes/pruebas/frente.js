// PRUEBA: mapa de frente (estilo mapa claro) - Zaporiyia. Linea aproximada, solo demostracion.
regMap('zap','assets/zap_day.jpg',[33,48.8],[39,45.5]);
const D=12;const UA=CP('Ukraine');
const LINE0=[[33.0,46.62],[33.35,46.75],[33.9,47.02],[34.42,47.47],[34.66,47.50],[35.05,47.56],[35.3,47.60],[35.5,47.55],[35.8,47.49],[36.05,47.53],[36.25,47.62],[36.5,47.70],[36.85,47.86],[37.3,47.95],[38.0,48.10],[39.2,48.35]];
// avance ruso hacia Huliaipole con el tiempo
const lineAt=u=>LINE0.map(([x,y])=>{const k=Math.exp(-Math.pow((x-36.35)/.35,2));return [x,y+k*.16*u];});
const latOn=(L,x)=>{for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1];if(x>=a[0]&&x<=b[0])return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return L[L.length-1][1];};
const R=rng(21);const RUF=[],UAF=[];for(let i=0;i<190;i++){const x=34.0+R()*4.0;RUF.push([x,-(.03+Math.pow(R(),1.7)*.9),R()*6]);}for(let i=0;i<150;i++){const x=34.6+R()*3.6;UAF.push([x,.03+Math.pow(R(),1.7)*.9,R()*6]);}
const BOOM=[];for(let i=0;i<16;i++)BOOM.push([34.9+R()*2.1,(R()-.45)*.22,1.2+R()*10,.9+R()*.6]);
const CITY=[['Zaporiyia',[35.14,47.84],1],['Melitópol',[35.37,46.85],1],['Tokmak',[35.71,47.25],1],['Huliaipole',[36.26,47.66],0],['Polohy',[36.25,47.48],0],['Orijiv',[35.79,47.57],0],['Vasylivka',[35.28,47.44],0],['Enerhodar',[34.66,47.50],0],['Berdiansk',[36.80,46.76],1],['Robotyne',[35.83,47.45],0],['Stepnohirsk',[35.33,47.59],0]];
const ROADS=[[['E105'],[[35.14,47.84],[35.25,47.62],[35.28,47.44],[35.33,47.15],[35.37,46.85]]],[['H-08'],[[35.79,47.57],[35.75,47.40],[35.71,47.25],[35.55,47.05],[35.37,46.85]]],[['T-0803'],[[36.25,47.48],[36.45,47.12],[36.80,46.76]]],[['M-14'],[[35.37,46.85],[36.0,46.80],[36.80,46.76],[37.5,47.05]]]];
const lf=`<filter id="lite" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .55 .15 0 0 .3 .55 .15 0 0 .3 .55 .15 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="linear" slope="2.4" intercept="-.08"/><feFuncG type="linear" slope="2.4" intercept="-.08"/><feFuncB type="linear" slope="2.4" intercept="-.08"/></feComponentTransfer><feComponentTransfer><feFuncR type="table" tableValues="0.60 0.70 0.86 0.91 0.93 0.95 0.96 0.97"/><feFuncG type="table" tableValues="0.78 0.83 0.87 0.90 0.92 0.94 0.95 0.96"/><feFuncB type="table" tableValues="0.88 0.90 0.86 0.87 0.89 0.91 0.93 0.94"/></feComponentTransfer></filter>`;
const K=[[0,35.55,47.42,11.0],[12,35.75,47.45,11.8]];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const u=ease(clamp((t-1.5)/9,0,1));const L=lineAt(u);
 const pl=pts=>'M'+pts.map(p=>P(p).map(v=>v.toFixed(1)).join(',')).join('L');
 const occ=pl([...L,[39.2,45.4],[33.0,45.4]])+'Z';
 let M=`<defs>${lf}<clipPath id="ua"><path d="${UA}"/></clipPath><pattern id="fort" patternUnits="userSpaceOnUse" width="${8/c.z}" height="${8/c.z}" patternTransform="rotate(45)"><rect width="${3/c.z}" height="${8/c.z}" fill="#c8812f"/></pattern></defs>`+mapImg('zap',1,'filter="url(#lite)"');
 // fronteras de pais
 M+=`<path d="${UA}" fill="none" stroke="#8a8a8a" stroke-width="2" stroke-dasharray="10 6" vector-effect="non-scaling-stroke"/>`;
 // carreteras
 ROADS.forEach(([n,p])=>{M+=`<path d="${pl(p)}" fill="none" stroke="#fff" stroke-width="7" vector-effect="non-scaling-stroke"/><path d="${pl(p)}" fill="none" stroke="#e8c37a" stroke-width="3.5" vector-effect="non-scaling-stroke"/>`;});
 // zona ocupada
 M+=`<g clip-path="url(#ua)"><path d="${occ}" fill="#e0525a" fill-opacity=".42"/></g>`;
 // fortificaciones (franja naranja rayada del lado ruso)
 const F1=L.map(([x,y])=>[x,y-.035]),F2=L.map(([x,y])=>[x,y-.085]).reverse();
 M+=`<g clip-path="url(#ua)"><path d="${pl([...F1,...F2])}Z" fill="url(#fort)" opacity=".8"/></g>`;
 // linea del frente: roja gruesa + linea ucraniana azul punteada
 M+=`<path d="${pl(L)}" fill="none" stroke="#fff" stroke-width="9" vector-effect="non-scaling-stroke"/><path d="${pl(L)}" fill="none" stroke="#d91e2b" stroke-width="5" vector-effect="non-scaling-stroke"/>`;
 M+=`<path d="${pl(L.map(([x,y])=>[x,y+.03]))}" fill="none" stroke="#2f6fd6" stroke-width="3" stroke-dasharray="9 7" vector-effect="non-scaling-stroke"/>`;
 let g=`<g transform="${camT(c)}">${M}</g>`;
 // ciudades
 CITY.forEach(([n,ll,big])=>{const q=S(ll);g+=`<circle cx="${q[0]}" cy="${q[1]}" r="${big?9:6}" fill="#fff" stroke="#333" stroke-width="3"/><text x="${q[0]+14}" y="${q[1]-10}" font-family="Montserrat" font-weight="800" font-size="${big?34:26}" fill="#2a2a2a" stroke="#fff" stroke-width="6" paint-order="stroke">${n}</text>`;});
 ROADS.forEach(([n,p])=>{const q=S(p[1]);g+=`<rect x="${q[0]-34}" y="${q[1]-14}" width="68" height="28" rx="4" fill="#fff" stroke="#555" stroke-width="2"/><text x="${q[0]}" y="${q[1]+8}" font-family="Montserrat" font-weight="800" font-size="18" text-anchor="middle" fill="#333">${n}</text>`;});
 // banderitas de unidades
 const fl=(x,y,code)=>`<g transform="translate(${x-9},${y-6})"><rect x="-1.5" y="-1.5" width="21" height="15" fill="#222"/>${FL[code](18,12)}</g>`;
 RUF.forEach(([x,dy,ph])=>{const y=latOn(L,x)+dy;if(y<45.6)return;const q=S([x,y]);g+=fl(q[0]+Math.sin(t*.7+ph)*2,q[1]+Math.cos(t*.6+ph)*2,'ru');});
 UAF.forEach(([x,dy,ph])=>{const y=latOn(L,x)+dy;const q=S([x,y]);g+=fl(q[0]+Math.sin(t*.7+ph)*2,q[1]+Math.cos(t*.6+ph)*2,'ua');});
 // explosiones con humo
 BOOM.forEach(([x,dy,t0,dur])=>{const k=(t-t0)/dur;if(k<0||k>1.8)return;const q=S([x,latOn(L,x)+dy]);
  if(k<1)g+=burstV(q[0],q[1],k,'#ffb347',110)+`<circle cx="${q[0]}" cy="${q[1]}" r="${40*(1-k)}" fill="#ffdf6e" opacity="${1-k}"/><circle cx="${q[0]}" cy="${q[1]}" r="${26*(1-k)}" fill="#fff" opacity="${1-k}"/>`;const sm=clamp(k/1.8,0,1);for(let j=0;j<5;j++){const a=j*1.3+x*10;g+=`<circle cx="${q[0]+Math.cos(a)*18*sm}" cy="${q[1]-12*sm-j*6*sm}" r="${18+45*sm}" fill="#2e2e2e" opacity="${.6*(1-sm)}" filter="url(#bl6)"/>`;}});
 // fecha y contadores
 const d0=new Date(Date.UTC(2025,9,1)).getTime(),dd=new Date(d0+u*76*864e5);const M3=['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
 g+=`<rect x="40" y="200" width="330" height="70" rx="6" fill="#222" opacity=".85"/><text x="205" y="248" ${FF} font-size="38" text-anchor="middle" fill="#fff">${dd.getUTCDate()} ${M3[dd.getUTCMonth()]} 2025</text>`;
 const nR=Math.round(lerp(101200,158300,u)),nU=Math.round(lerp(64100,71800,u));const fmt=n=>n.toLocaleString('es-ES').replace(/,/g,'.');
 g+=`<g transform="translate(40,1580)"><rect width="430" height="250" rx="8" fill="#1d1d1d" opacity=".9"/><text x="24" y="52" ${FF} font-size="34" fill="#ffd60a">TROPAS EN LA ZONA</text>
  <g transform="translate(24,82)">${FL.ru(66,44)}</g><text x="110" y="120" ${FF} font-size="56" fill="#fff">${fmt(nR)}</text>
  <g transform="translate(24,166)">${FL.ua(66,44)}</g><text x="110" y="204" ${FF} font-size="56" fill="#fff">${fmt(nU)}</text></g>`;
 g+=`<text x="1040" y="1880" font-family="Montserrat" font-weight="800" font-size="20" text-anchor="end" fill="#555">PRUEBA · LÍNEA Y CIFRAS APROXIMADAS</text>`;
 return g;});
whenReady(['assets/zap_day.jpg']);
