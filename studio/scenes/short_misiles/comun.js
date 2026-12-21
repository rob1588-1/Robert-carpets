// ===== Serie CHINA (16:9): utilidades comunes (copia de eeuu/comun.js con mapa de China)
regMap('world','assets/world_day.jpg',[-180,82],[180,-20]);
regMap('eu2','assets/cn_day.jpg',[70,55],[140,15]);
// Rusia sin Crimea (el contorno de Crimea va aparte, sin color)
const RUP=subPath('Russia',b=>!(b[0][0]>32&&b[1][0]<37&&b[0][1]>44&&b[1][1]<46.6));
const NB=['Ukraine','Belarus','Poland','Lithuania','Latvia','Estonia','Finland','Norway','Sweden','Kazakhstan','Mongolia','China','Georgia','Azerbaijan','Germany','Uzbekistan','Turkmenistan','Kyrgyzstan','Japan','North Korea','South Korea','Canada','United States of America','Denmark','Romania','Moldova','Turkey','Iran','Afghanistan','Czechia','Slovakia','Hungary','Austria','Greenland','Iceland','United Kingdom','France','Netherlands','Belgium','Mexico','India','Pakistan','Vietnam','Laos','Myanmar','Thailand','Nepal','Bhutan','Bangladesh','Taiwan','Philippines','Tajikistan','Cambodia','Malaysia','Indonesia'].filter(n=>byName[n]);
const NBP=NB.map(n=>byName[n]?path(simpFeat(byName[n],.08,.08)):'').join(' ');
// texto blanco con sombra suave (estilo Google Earth)
const sh=(x,y,txt,fs,o,an='middle',w=800,col='#fff',ls=2)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" letter-spacing="${ls}" fill="#000" opacity="${.7*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" letter-spacing="${ls}" fill="${col}" opacity="${o}">${txt}</text>`;
// mapa base: mundo + Europa detallada (borde difuminado)
function baseMap(z){return mapImg('world')+`<defs><filter id="fe"><feGaussianBlur stdDeviation="160"/></filter><mask id="m_eu2"><rect x="${MAPS.eu2.x+260}" y="${MAPS.eu2.y+260}" width="${MAPS.eu2.w-520}" height="${MAPS.eu2.h-520}" fill="#fff" filter="url(#fe)"/></mask></defs><g mask="url(#m_eu2)">${mapImg('eu2')}</g>`;}
// bordes blancos finos de todos los paises
const bordersW=(z,o=1)=>o<=0?'':`<path d="${NBP} ${RUP}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="${4/z}"/><path d="${NBP} ${RUP}" fill="none" stroke="#fff" stroke-opacity="${.75*o}" stroke-width="${1.4/z}"/>`;
// Rusia resaltada: relleno rojo claro + borde neon
const russiaHL=(u,o=1,fo=.22)=>traceV(RUP,'#ff4d4d',u,o,fo);
// nombres de paises
function countryNames(S,list,o){return list.map(([t,ll,fs])=>{const p=S(ll);return sh(p[0],p[1],t,fs||26,o,'middle',800,'#fff',3);}).join('');}
// iconos: silo, camion, submarino (badge circular)
function icon(kind,x,y,e,s=1){if(e<=0)return '';const k=back(clamp(e/.35,0,1))*s;let g='';
 if(kind==='silo')g=`<rect x="-14" y="8" width="28" height="7" fill="#111"/><path d="M0 -20 L5 -10 L5 10 L-5 10 L-5 -10Z" fill="#111"/>`;
 if(kind==='truck')g=`<rect x="-19" y="-8" width="30" height="10" fill="#111"/><path d="M-17 -10 L12 -16 L12 -12 L-17 -6Z" fill="#111"/><rect x="11" y="-10" width="9" height="12" fill="#111"/>`+[-14,-6,2,13].map(c=>`<circle cx="${c}" cy="5" r="3.6" fill="#111"/>`).join('');
 if(kind==='sub')g=`<path d="M-21 2 Q-21 -5 -12 -5 L14 -5 Q22 -4 22 1 Q22 6 14 6 L-12 6 Q-21 6 -21 2Z" fill="#111"/><rect x="-4" y="-12" width="9" height="8" rx="2" fill="#111"/><path d="M-21 1 L-27 -5 L-27 7Z" fill="#111"/>`;
 return `<g transform="translate(${x},${y}) scale(${k})" opacity="${clamp(e/.15,0,1)}"><circle r="34" fill="#000" opacity=".35" filter="url(#bl6)" transform="translate(3,5)"/><circle r="30" fill="#ffd60a" stroke="#000" stroke-width="4"/>${g}</g>`;}
// titulo de seccion arriba a la izquierda (barra amarilla)
function secTitle(lines,e){if(e<=0)return '';const k=ease(clamp(e/.5,0,1));const w=Math.max(...lines.map((l,i)=>l.length*(i?20:40)*.72))+60;
 return `<g transform="translate(${-w+(w+60)*k},70)"><rect x="0" y="0" width="${w}" height="64" fill="#ffd60a"/><rect x="0" y="0" width="10" height="64" fill="#d52b1e"/><text x="30" y="48" ${FF} font-size="40" fill="#000">${lines[0]}</text>${lines[1]?`<rect x="0" y="64" width="${w*.8}" height="40" fill="#000" fill-opacity=".8"/><text x="30" y="93" font-family="Montserrat" font-weight="800" font-size="20" letter-spacing="2" fill="#fff">${lines[1]}</text>`:''}</g>`;}
// arco geodesico (gran circulo) en coordenadas de mundo
const geoArc=(a,b,n=120)=>{const f=d3.geoInterpolate(a,b);const r=[];for(let i=0;i<=n;i++)r.push(P(f(i/n)));return r;};
// circulo de alcance (km) en coordenadas de mundo
const rangeC=(c,km)=>path(d3.geoCircle().center(c).radius(km/111.2).precision(1)());
// leyenda abajo a la izquierda: [[icono,texto,t0],...]
function legend(items,t,o=1){let g='';items.forEach(([k,txt,t0],i)=>{const e=t-t0;if(e<=0)return;const y=800+i*82;const a=clamp(e/.3,0,1);
 g+=`<g opacity="${a*o}" transform="translate(${(1-ease(a))*-60},0)"><rect x="40" y="${y-36}" width="${txt.length*24+120}" height="72" rx="36" fill="#000" fill-opacity=".62"/>${icon(k,76,y,e,.95)}<text x="124" y="${y+13}" ${FF} font-size="36" letter-spacing="2" fill="#fff">${txt}</text></g>`;});return g;}
// contorno simplificado (sin islitas ni fiordos) para que el neon no tiemble
function simpFeat(f,tol=.12,minA=.15){const ringA=r=>{let a=0;for(let i=0;i<r.length-1;i++)a+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return Math.abs(a/2);};
 const dec=r=>{const o=[r[0]];for(let i=1;i<r.length-1;i++){const q=o[o.length-1];if(Math.hypot(r[i][0]-q[0],r[i][1]-q[1])>=tol)o.push(r[i]);}o.push(r[r.length-1]);return o;};
 const g=f.geometry;const polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;
 const out=polys.filter(pl=>ringA(pl[0])>=minA).map(pl=>[dec(pl[0])]);
 return {type:'Feature',properties:{},geometry:{type:'MultiPolygon',coordinates:out}};}
const USS=path(simpFeat(byName['United States of America'],.15,.8));
const CNS=path(simpFeat(byName['China'],.12,.5));
const RUS=path(simpFeat(byName['Russia'],.25,2));
const KPS=path(simpFeat(byName['North Korea'],.05,.05));
const cnHL=(u,o=1,fo=.12)=>traceS(CNS,'#ff4d4d',u,o,fo);
// borde neon estable: brillo con trazos anchos semitransparentes (sin filtro de desenfoque)
function traceS(d,col,u,o=1,fo=.1){if(u<=0||o<=0)return '';const da=`vector-effect="non-scaling-stroke" pathLength="1" stroke-dasharray="${u} 1" stroke-linejoin="round" stroke-linecap="round"`;
 return `<g opacity="${o}"><path d="${d}" fill="${col}" fill-opacity="${fo*u}"/><path d="${d}" fill="none" stroke="${col}" stroke-width="16" opacity=".10" ${da}/><path d="${d}" fill="none" stroke="${col}" stroke-width="9" opacity=".22" ${da}/><path d="${d}" fill="none" stroke="${col}" stroke-width="3.5" ${da}/></g>`;}
const usHL=(u,o=1,fo=.1)=>traceS(USS,'#3de0ff',u,o,fo);
// icono extra: B-2 (ala volante vista desde arriba) y escudo
const _icon0=icon;icon=function(kind,x,y,e,s=1){if(kind==='b2'){if(e<=0)return '';const k=back(clamp(e/.35,0,1))*s;return `<g transform="translate(${x},${y}) scale(${k})" opacity="${clamp(e/.15,0,1)}"><circle r="34" fill="#000" opacity=".35" filter="url(#bl6)" transform="translate(3,5)"/><circle r="30" fill="#ffd60a" stroke="#000" stroke-width="4"/><path d="M0 -12 L23 8 L15 8 L11 12 L6 8 L0 12 L-6 8 L-11 12 L-15 8 L-23 8Z" fill="#111"/></g>`;}
 if(kind==='shield'){if(e<=0)return '';const k=back(clamp(e/.35,0,1))*s;return `<g transform="translate(${x},${y}) scale(${k})" opacity="${clamp(e/.15,0,1)}"><circle r="34" fill="#000" opacity=".35" filter="url(#bl6)" transform="translate(3,5)"/><circle r="30" fill="#ffd60a" stroke="#000" stroke-width="4"/><path d="M0 -17 L14 -11 L14 2 Q14 12 0 18 Q-14 12 -14 2 L-14 -11Z" fill="#111"/></g>`;}
 return _icon0(kind,x,y,e,s);};
// tarjeta con 2 lineas junto a un punto (pantalla)
function card(x,y,a,b,e,dx=40,dy=-30){if(e<=0)return '';const k=back(clamp(e/.35,0,1));const w=Math.max(a.length*25,b.length*13.5)+40;
 return `<g opacity="${clamp(e/.15,0,1)}"><line x1="${x}" y1="${y}" x2="${x+dx}" y2="${y+dy}" stroke="#fff" stroke-width="3"/><g transform="translate(${x+dx},${y+dy}) scale(${k})"><rect x="0" y="-52" width="${w}" height="80" fill="#000" opacity=".4" filter="url(#bl6)" transform="translate(4,6)"/><rect x="0" y="-52" width="${w}" height="48" fill="#ffd60a"/><text x="18" y="-16" ${FF} font-size="34" fill="#000">${a}</text><rect x="0" y="-4" width="${w}" height="32" fill="#000" fill-opacity=".85"/><text x="18" y="19" font-family="Montserrat" font-weight="800" font-size="19" letter-spacing="2" fill="#fff">${b}</text></g></g>`;}
const lbl=(S,list,o)=>countryNames(S,list,o);

// banderas China y Corea del Norte
FL.cn=(w,h)=>{const u=h/20;let g=`<rect width="${w}" height="${h}" fill="#de2910"/>`+starP(w/2-h*.2,h/2-h*.06,u*3.6,'#ffde00');[[10,2],[12,4],[12,7],[10,9]].forEach(([x,y])=>g+=starP(w/2-h*.2+(x-5)*u*1.25,h/2-h*.06+(y-5)*u*1.25,u*1.1,'#ffde00'));return g;};
FL.kp=(w,h)=>`<rect width="${w}" height="${h}" fill="#024fa2"/><rect y="${h*.17}" width="${w}" height="${h*.66}" fill="#fff"/><rect y="${h*.2}" width="${w}" height="${h*.6}" fill="#ed1c27"/><circle cx="${w/2-h*.2}" cy="${h/2}" r="${h*.22}" fill="#fff"/>`+starP(w/2-h*.2,h/2,h*.2,'#ed1c27');
// tarjeta-ficha del misil (lado derecho)
function specCard(x,y,title,rows,e){if(e<=0)return '';const a=clamp(e/.35,0,1);const k=ease(a);const w=520;let g=`<g opacity="${a}" transform="translate(${x+(1-k)*80},${y})"><rect x="6" y="10" width="${w}" height="${90+rows.length*74}" fill="#000" opacity=".45" filter="url(#bl6)"/><rect width="${w}" height="${90+rows.length*74}" fill="#0b0f16" fill-opacity=".86" stroke="#ffd60a" stroke-width="3"/><rect width="${w}" height="72" fill="#ffd60a"/><text x="24" y="51" ${FF} font-size="40" fill="#000">${title}</text>`;
 rows.forEach(([l,v],i)=>{const ee=clamp((e-.3-i*.25)/.3,0,1);g+=`<g opacity="${ee}"><text x="24" y="${118+i*74}" font-family="Montserrat" font-weight="800" font-size="20" letter-spacing="2" fill="#9fb3c8">${l}</text><text x="24" y="${150+i*74}" ${FF} font-size="34" fill="#fff">${v}</text></g>`;});return g+`</g>`;}
// ===== INTRO y CIERRE del video largo: mundo "desenrollado" (se puede ver EE. UU. a ambos lados)
const wrapL=l=>((l+540)%360)-180;
const PX=([lo,la])=>{const w=wrapL(lo);const p=P([w,la]);return [p[0]+(lo-w)/360*TWW,p[1]];};
function camX(K,t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];const u=ease(clamp((t-a[0])/((b[0]-a[0])||1),0,1));
 const pa=PX([a[1],a[2]]),pb=PX([b[1],b[2]]);return {f:[lerp(pa[0],pb[0],u),lerp(pa[1],pb[1],u)],z:Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),u))};}
const camTX=c=>`translate(960,540) scale(${c.z}) translate(${-c.f[0]},${-c.f[1]})`;
const scrX=(c,ll)=>{const p=PX(ll);return [960+(p[0]-c.f[0])*c.z,540+(p[1]-c.f[1])*c.z];};
// arco geodesico con longitudes continuas, empezando en la longitud "desenrollada" de a
function arcX(a,b,n=160){const f=d3.geoInterpolate([wrapL(a[0]),a[1]],[wrapL(b[0]),b[1]]);const r=[];let prev=a[0];
 for(let i=0;i<=n;i++){let [lo,la]=f(i/n);while(lo-prev>180)lo-=360;while(prev-lo>180)lo+=360;prev=lo;r.push([lo,la]);}return r;}
function worldX(z,copies=[-1,0,1]){return copies.map(k=>`<g transform="translate(${k*TWW},0)">${baseMap(z)}${bordersW(z)}</g>`).join('');}
const pathOf=(n,tol=.1,minA=.3)=>byName[n]?path(simpFeat(byName[n],tol,minA)):'';
// reloj digital (cuenta atras)
function clockV(x,y,secs,e,lab){if(e<=0)return '';const a=clamp(e/.3,0,1);const m=Math.floor(secs/60),s=Math.floor(secs%60);const txt=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
 return `<g opacity="${a}" transform="translate(${x},${y})"><rect x="-190" y="-78" width="380" height="132" rx="14" fill="#05080d" fill-opacity=".82" stroke="#ff4d4d" stroke-width="3"/><text y="26" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="96" letter-spacing="6" fill="#ff4d4d">${txt}</text><text y="88" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="22" letter-spacing="4" fill="#fff" stroke="#000" stroke-width="5" paint-order="stroke">${lab}</text></g>`;}
const headDot=(p)=>`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#fff"/><circle cx="${p[0]}" cy="${p[1]}" r="22" fill="#ffd60a" opacity=".45" filter="url(#bl6)"/>`;
// ===== version VERTICAL (1080x1920) de las utilidades del mundo desenrollado
const camTXv=c=>`translate(${Wd/2},${Hd/2}) scale(${c.z}) translate(${-c.f[0]},${-c.f[1]})`;
const scrXv=(c,ll)=>{const p=PX(ll);return [Wd/2+(p[0]-c.f[0])*c.z,Hd/2+(p[1]-c.f[1])*c.z];};
const bigTxt=(y,txt,fs,col,o=1)=>o<=0?'':`<text x="${Wd/2}" y="${y}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${fs}" fill="${col}" stroke="#000" stroke-width="${fs/7}" paint-order="stroke" opacity="${o}">${txt}</text>`;
const topShade=()=>`<defs><linearGradient id="tsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".85"/><stop offset=".22" stop-color="#000" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient></defs><rect width="${Wd}" height="${Hd}" fill="url(#tsh)"/>`;
// curva suave por puntos [lon,lat] (Catmull-Rom), para rutas por los polos
function crv(P,n=30){const r=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
 for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;r.push([0,1].map(j=>.5*(2*p1[j]+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3)));}}
 r.push(P[P.length-1]);return r;}
// borde difuminado arriba y abajo de la imagen del mapa (donde se acaba la foto satelital)
function mapEdges(c){const a=scrXv(c,[0,82])[1],b=scrXv(c,[0,-20])[1];
 return `<defs><linearGradient id="me1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02060d"/><stop offset="1" stop-color="#02060d" stop-opacity="0"/></linearGradient><linearGradient id="me2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#02060d"/><stop offset="1" stop-color="#02060d" stop-opacity="0"/></linearGradient></defs><rect y="${a-2}" width="${Wd}" height="90" fill="url(#me1)"/><rect y="${b-88}" width="${Wd}" height="90" fill="url(#me2)"/>`;}
