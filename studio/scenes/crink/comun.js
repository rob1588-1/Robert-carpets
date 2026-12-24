// ===== Video largo CRINK (16:9): utilidades comunes =====
regMap('world','assets/world_day.jpg',[-180,82],[180,-20]);
regMap('eu2','assets/rw_day.jpg',[8,76],[62,47]);
// Rusia sin Crimea (el contorno de Crimea va aparte, sin color)
const RUP=subPath('Russia',b=>!(b[0][0]>32&&b[1][0]<37&&b[0][1]>44&&b[1][1]<46.6));
const NB=['Ukraine','Belarus','Poland','Lithuania','Latvia','Estonia','Finland','Norway','Sweden','Kazakhstan','Mongolia','China','Georgia','Azerbaijan','Germany','Uzbekistan','Turkmenistan','Kyrgyzstan','Japan','North Korea','South Korea','Canada','United States of America','Denmark','Romania','Moldova','Turkey','Iran','Afghanistan','Czechia','Slovakia','Hungary','Austria','Greenland','Iceland','United Kingdom','France','Netherlands','Belgium','Mexico','India','Pakistan'].filter(n=>byName[n]);
const NBP=NB.map(n=>CP(n)).join(' ');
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
FL.cn=(w,h)=>{const u=h/20;let g=`<rect width="${w}" height="${h}" fill="#de2910"/>`+starP(w/2-h*.2,h/2-h*.06,u*3.6,'#ffde00');[[10,2],[12,4],[12,7],[10,9]].forEach(([x,y])=>g+=starP(w/2-h*.2+(x-5)*u*1.25,h/2-h*.06+(y-5)*u*1.25,u*1.1,'#ffde00'));return g;};
FL.kp=(w,h)=>`<rect width="${w}" height="${h}" fill="#024fa2"/><rect y="${h*.17}" width="${w}" height="${h*.66}" fill="#fff"/><rect y="${h*.2}" width="${w}" height="${h*.6}" fill="#ed1c27"/><circle cx="${w/2-h*.2}" cy="${h/2}" r="${h*.22}" fill="#fff"/>`+starP(w/2-h*.2,h/2,h*.2,'#ed1c27');
const NB2=['Iran','Iraq','Turkey','Saudi Arabia','Afghanistan','Pakistan','India','Vietnam','Laos','Myanmar','Thailand','Taiwan','Syria','Jordan','Israel','Egypt','Oman','Yemen','United Arab Emirates','Armenia','Nepal','Bangladesh','Philippines','Malaysia','Indonesia'].filter(n=>byName[n]);
const NBP2=NB2.map(n=>CP(n)).join(' ');
const bordersA=(z,o=1)=>o<=0?'':`<path d="${NBP} ${NBP2} ${RUP}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="${4/z}"/><path d="${NBP} ${NBP2} ${RUP}" fill="none" stroke="#fff" stroke-opacity="${.7*o}" stroke-width="${1.3/z}"/>`;
// los cuatro del CRINK: [nombre mapa, bandera, color, rotulo, letra, centro]
const CRK=[['China','cn','#ff3b30','CHINA','C',[103,35]],['Russia','ru','#4da3ff','RUSIA','R',[98,60]],['Iran','ir','#2ecc71','IRÁN','I',[54,32.5]],['North Korea','kp','#ffd60a','COREA DEL NORTE','NK',[127,40]]];
const cPath=n=>n==='Russia'?RUP:CP(n);
// pais resaltado: bandera semitransparente + borde neon que se dibuja
// Rusia: franjas de su bandera por latitud (la caja de Rusia cruza el meridiano 180 y deforma la bandera)
function ruStripes(o){const y=l=>P([0,l])[1];const a=y(78),b=y(66),c=y(55),d=y(40);const id=uid('rs');
 return `<defs><clipPath id="${id}"><path d="${RUP}"/></clipPath></defs><g clip-path="url(#${id})" opacity="${o}"><rect x="0" y="${a}" width="16000" height="${b-a}" fill="#fff"/><rect x="0" y="${b}" width="16000" height="${c-b}" fill="#0039a6"/><rect x="0" y="${c}" width="16000" height="${d-c}" fill="#d52b1e"/></g>`;}
function crkHL(i,e,fo=.55){if(e<=0)return '';const [n,code,col]=CRK[i];const u=clamp(e/1.2,0,1);const o=fo*ease(clamp(e/.8,0,1));return (n==='Russia'?ruStripes(o):flagFill(n,code,o,cPath(n)))+traceV(cPath(n),col,u,1,0);}
