// Ártico visto desde arriba: proyección polar estereográfica EPSG:3413 (la de NASA GIBS), mapa 4096x4096.
// Exporta países (anillos en píxeles del mapa) + bordes a geo_data.js. Crimea fuera del relleno de Rusia.
const topojson=require('topojson-client');const w=require('world-atlas/countries-50m.json');const fs=require('fs');
const a=6378137,e=0.0818191908426,lc=70*Math.PI/180,l0=-45*Math.PI/180,H=4194304,N=4096;
const tf=p=>Math.tan(Math.PI/4-p/2)/Math.pow((1-e*Math.sin(p))/(1+e*Math.sin(p)),e/2);
const mc=Math.cos(lc)/Math.sqrt(1-e*e*Math.sin(lc)**2),tc=tf(lc);
const P=([lo,la])=>{const p=Math.max(la,20)*Math.PI/180,r=a*mc*tf(p)/tc,l=lo*Math.PI/180-l0;const x=r*Math.sin(l),y=-r*Math.cos(l);return [+((x+H)/(2*H)*N).toFixed(1),+((H-y)/(2*H)*N).toFixed(1)];};
const C=topojson.feature(w,w.objects.countries).features;
const want={Russia:'ru','United States of America':'us',Canada:'ca',Greenland:'gl',Denmark:'dk',Norway:'no',Iceland:'is',Finland:'fi',Sweden:'se'};
const rings=g=>(g.type=='Polygon'?[g.coordinates]:g.coordinates).flatMap(p=>p);
const out={};
for(const f of C){const k=want[f.properties.name];if(!k)continue;
 let R=rings(f.geometry).filter(r=>r.some(([,la])=>la>35));
 if(k=='ru')R=R.filter(r=>!r.every(([lo,la])=>lo>32.3&&lo<36.8&&la<46.5));
 if(k=='us')R=R.filter(r=>r.some(([lo])=>lo<-129||lo>170));   // solo Alaska
 out[k]=R.map(r=>r.map(P));}
const mesh=topojson.mesh(w,w.objects.countries,(x,y)=>x!==y);
out.bord=mesh.coordinates.filter(l=>l.some(([,la])=>la>38)).map(l=>l.map(P));
out.coast=topojson.mesh(w,w.objects.countries,(x,y)=>x===y).coordinates.filter(l=>l.some(([,la])=>la>38)).map(l=>l.map(P));
fs.writeFileSync('scenes/artico/geo_data.js','window.GEO='+JSON.stringify(out)+';');
fs.writeFileSync('scenes/artico/proj.js','// misma proyección para la página\n'+`const PJ=(()=>{const a=${a},e=${e},lc=${lc},l0=${l0},H=${H},N=${N};const tf=p=>Math.tan(Math.PI/4-p/2)/Math.pow((1-e*Math.sin(p))/(1+e*Math.sin(p)),e/2);const mc=Math.cos(lc)/Math.sqrt(1-e*e*Math.sin(lc)**2),tc=tf(lc);return (lo,la)=>{const p=la*Math.PI/180,r=a*mc*tf(p)/tc,l=lo*Math.PI/180-l0;const x=r*Math.sin(l),y=-r*Math.cos(l);return [(x+H)/(2*H)*N,(H-y)/(2*H)*N];};})();\n`);
console.log('ok',Object.keys(out).map(k=>k+':'+out[k].length).join(' '));
