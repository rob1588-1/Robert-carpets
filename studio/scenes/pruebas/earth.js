// PRUEBA estilo "Google Earth": satelite natural (NASA Blue Marble), bordes blancos finos, nombres blancos con sombra, ciudades bilingues
regMap('eu2','assets/eu2_day.jpg',[5,72],[55,38]);
const D=9;
const NAMES=['Sweden','Finland','Norway','Estonia','Latvia','Lithuania','Poland','Belarus','Ukraine','Moldova','Russia','Slovakia','Hungary','Romania','Germany','Denmark','Czechia','Turkey','Georgia','Bulgaria','Greece','Austria','Serbia','Kazakhstan'];
const BORD=NAMES.filter(n=>byName[n]).map(n=>CP(n)).join(' ');
const LAB=[['Suecia',[16.0,62.5]],['Finlandia',[26.5,63.2]],['Estonia',[25.8,58.7]],['Letonia',[25.3,56.9]],['Lituania',[23.8,55.4]],['Polonia',[18.6,52.6]],['Bielorrusia',[28.0,53.6]],['Ucrania',[31.5,49.0]],['Moldavia',[28.6,47.2]],['Rusia',[40.0,58.0]],['Turquía',[33.5,39.8]],['Rumanía',[24.8,45.8]]];
const CIT=[['Estocolmo','',[18.07,59.33]],['San Petersburgo','Санкт-Петербург',[30.31,59.94]],['Moscú','Москва',[37.62,55.75]],['Varsovia','',[21.01,52.23]],['Kiev','Київ',[30.52,50.45]],['Helsinki','',[24.94,60.17]]];
const SEA=[['Mar Báltico',[18.6,57.2]],['Mar Negro',[34.0,43.2]],['Mar de Barents',[38,71.2]]];
const K=[[0,27.5,58.5,.68],[4.5,28.5,56.5,.74],[9,31.0,50.5,1.15]];
const sh=(x,y,txt,fs,o,an='middle',w=800)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#000" opacity="${.55*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#fff" opacity="${o}">${txt}</text>`;
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',ZP='',OV='';
 const m=MAPS.eu2;if(!m.land)m.land=landPath(...m.ll);
 M+=mapImg('eu2',1,'style="filter:saturate(1.3) contrast(1.08) brightness(1.3)"');
 M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${m.w} v${m.h} h${-m.w}Z ${m.land}"/></clipPath></defs><rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="#2f5fb8" opacity=".62" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 // bordes blancos finos con sombra (como Google Earth)
 const u=ease(clamp((t-.3)/1.6,0,1));
 M+=`<path d="${BORD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35" pathLength="1" stroke-dasharray="${u} 1"/><path d="${BORD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".9" pathLength="1" stroke-dasharray="${u} 1"/>`;
 // Ucrania resaltada con relampago corto
 if(t>5.0){const v=ease(clamp((t-5.0)/.8,0,1));M+=traceV(CP('Ukraine'),'#ffd60a',v,1,.18);if(t<6.4)ZP+=zapV(CP('Ukraine'),'#fff3a0',t,winE(t,5.0,6.4,.1,.4),6,.04,.08,3,z);}
 let g=`<g transform="${camT(c)}">${M}</g><g transform="${camT(c)}">${ZP}</g>`;
 SEA.forEach(([n,ll],i)=>{const q=S(ll);OV+=sh(q[0],q[1],n,30,clamp((t-1.2-i*.1)/.4,0,1),'middle',600);});
 LAB.forEach(([n,ll],i)=>{const q=S(ll);OV+=sh(q[0],q[1],n,n==='Ucrania'&&t>5?50:40,clamp((t-1.0-i*.08)/.4,0,1));});
 CIT.forEach(([n,n2,ll],i)=>{const q=S(ll),o=clamp((t-1.8-i*.12)/.4,0,1);if(o<=0)return;OV+=`<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="none" stroke="#fff" stroke-width="3" opacity="${o}"/><circle cx="${q[0]}" cy="${q[1]}" r="9" fill="none" stroke="#000" stroke-width="1.5" opacity="${.5*o}"/>`+sh(q[0]+18,q[1]+10,n,30,o,'start',600)+(n2?sh(q[0]+18,q[1]+44,n2,28,o,'start',600):'');});
 return g+OV;});
whenReady(['assets/eu2_day.jpg']);
