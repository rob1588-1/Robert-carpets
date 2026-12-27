// Exporta Rusia + bordes de Europa en píxeles del mapa kb_eu (lon -12..62, lat 62..34, 4096x2402, Web Mercator)
const topojson=require('topojson-client');const w=require('world-atlas/countries-50m.json');const fs=require('fs');
const L0=-12,L1=62,A0=62,A1=34,W=4096,H=2402;const my=l=>Math.log(Math.tan((90+l)*Math.PI/360));const m0=my(A0),m1=my(A1);
const P=([lo,la])=>[+((lo-L0)/(L1-L0)*W).toFixed(1),+((my(la)-m0)/(m1-m0)*H).toFixed(1)];
const C=topojson.feature(w,w.objects.countries).features;const ru=C.find(f=>f.properties.name=='Russia');
const rings=(g)=>(g.type=='Polygon'?[g.coordinates]:g.coordinates).flatMap(p=>p).map(r=>r.map(P));
const mesh=topojson.mesh(w,w.objects.countries,(a,b)=>a!==b);
const box=r=>r.some(([x,y])=>x>-200&&x<W+200&&y>-200&&y<H+200);
fs.writeFileSync('scenes/hud/geo.json',JSON.stringify({ru:rings(ru.geometry).filter(box).filter(r=>!r.every(([x])=>x>2452&&x<2701)),bord:mesh.coordinates.map(l=>l.map(P)).filter(box)}));
console.log('ok');
