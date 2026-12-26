// Capas del mapa de Europa, parte 3 (lon -12..62, lat 66..34, Mercator, 4096 px de ancho):
// bordes y cada país con su bandera. Uso: node scenes3d/rp_ovl.mjs -> assets/rp_bord.png, rp_ru.png, rp_sy.png ...
import {geoMercator,geoPath,geoContains} from 'd3-geo';import * as topo from 'topojson-client';import fs from 'fs';import {createRequire} from 'module';const {chromium}=createRequire(import.meta.url)('playwright');
const RL0=-12,RL1=62,RA0=66,RA1=34,W=4096;const rad=Math.PI/180;const k=W/((RL1-RL0)*rad);const my=l=>Math.log(Math.tan(Math.PI/4+l*rad/2));const H=Math.round(k*(my(RA0)-my(RA1)));
const SW=2.2;const pr=geoMercator().rotate([-(RL0+RL1)/2,0]).scale(k).translate([W/2,k*my(RA0)]);const path=geoPath(pr);
const wa=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const C=topo.feature(wa,wa.objects.countries).features;
// Crimea: el atlas la pone dentro de Rusia; la pasamos a Ucrania (territorio ucraniano ocupado)
{const ru=C.find(f=>f.properties.name=='Russia'),ua=C.find(f=>f.properties.name=='Ukraine');const polys=ru.geometry.coordinates;const ix=polys.findIndex(pp=>geoContains({type:'Polygon',coordinates:pp},[34.1,45.0]));
 if(ix>=0){const cr=polys.splice(ix,1)[0];if(ua.geometry.type=='Polygon')ua.geometry={type:'MultiPolygon',coordinates:[ua.geometry.coordinates]};ua.geometry.coordinates.push(cr);}}
const by=n=>C.filter(f=>f.properties.name==n);const dOf=n=>by(n).map(f=>path(f)).join('');const bb=n=>path.bounds({type:'FeatureCollection',features:by(n)});
const P_=(lat,lon)=>pr([lon,lat]);const PL=pts=>'M'+pts.map(([la,lo])=>P_(la,lo).map(v=>v.toFixed(1)).join(',')).join('L')+'Z';
const bord=topo.mesh(wa,wa.objects.countries,(a,b)=>a!==b);const coast=topo.mesh(wa,wa.objects.countries,(a,b)=>a===b);
const svg=b=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${b}</svg>`;
const star=(cx,cy,r,rot=0,col='#ffde00')=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5+rot,rr=i%2?r*.38:r;p+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+','+(cy+Math.sin(a)*rr).toFixed(1);}return `<path d="${p}Z" fill="${col}"/>`;};
const full=c=>`<rect width="${W}" height="${H}" fill="${c}"/>`;
const clipD=(d,id,body,col)=>`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${body}</g><path d="${d}" fill="none" stroke="${col}" stroke-width="${5*SW}"/>`;
const clip=(n,body,col)=>clipD(dOf(n),'k'+n.replace(/\W/g,''),body,col);
const hb=(n,cols)=>{const [[x0,y0],[x1,y1]]=bb(n);const h=(y1-y0)/cols.length;return full(cols[cols.length-1])+cols.map((c,i)=>`<rect y="${i?y0+i*h:0}" width="${W}" height="${i?h:y0+h}" fill="${c}"/>`).join('');};
const vb=(n,cols)=>{const [[x0,y0],[x1,y1]]=bb(n);const w=(x1-x0)/cols.length;return full(cols[cols.length-1])+cols.map((c,i)=>`<rect x="${i?x0+i*w:0}" width="${i?w:x0+w}" height="${H}" fill="${c}"/>`).join('');};
const yl=l=>P_(l,60)[1];
const ru=`<rect width="${W}" height="${yl(57)}" fill="#ffffff"/><rect y="${yl(57)}" width="${W}" height="${yl(51)-yl(57)}" fill="#0039a6"/><rect y="${yl(51)}" width="${W}" height="${H}" fill="#d52b1e"/>`;
// Siria (bandera de la época de Asad: rojo, blanco, negro, dos estrellas verdes)
const sy=(()=>{const [[x0,y0],[x1,y1]]=bb('Syria');const h=(y1-y0)/3,cx=(x0+x1)/2,cy=(y0+y1)/2;return hb('Syria',['#ce1126','#ffffff','#000000'])+star(cx-h*.9,cy,h*.42,0,'#007a3d')+star(cx+h*.9,cy,h*.42,0,'#007a3d');})();
const kz=(()=>{const [[x0,y0],[x1,y1]]=bb('Kazakhstan');const cx=x0+(x1-x0)*.5,cy=y0+(y1-y0)*.42,r=(y1-y0)*.14;let rays='';for(let i=0;i<32;i++){const a=i/32*Math.PI*2;rays+=`<line x1="${cx+Math.cos(a)*r*1.25}" y1="${cy+Math.sin(a)*r*1.25}" x2="${cx+Math.cos(a)*r*1.75}" y2="${cy+Math.sin(a)*r*1.75}" stroke="#fec50c" stroke-width="${r*.12}"/>`;}
 return full('#00afca')+`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fec50c"/>`+rays+`<path d="M${cx-r*1.8},${cy+r*2.3} q${r*1.8},${-r*.9} ${r*3.6},0 q${-r*1.8},${r*.4} ${-r*3.6},0" fill="#fec50c"/>`;})();
const ge=(()=>{const [[x0,y0],[x1,y1]]=bb('Georgia');const cx=(x0+x1)/2,cy=(y0+y1)/2,w=(x1-x0),h=(y1-y0);return full('#ffffff')+`<rect x="${cx-w*.06}" width="${w*.12}" height="${H}" fill="#ff0000"/><rect y="${cy-h*.1}" width="${W}" height="${h*.2}" fill="#ff0000"/>`;})();
const tj=hb('Tajikistan',['#cc0000','#ffffff','#006600'])+(()=>{const [[x0,y0],[x1,y1]]=bb('Tajikistan');const cx=(x0+x1)/2,cy=(y0+y1)/2,r=(y1-y0)*.1;return `<path d="M${cx-r},${cy+r*.4} L${cx-r*.7},${cy-r*.5} L${cx-r*.3},${cy+r*.1} L${cx},${cy-r*.7} L${cx+r*.3},${cy+r*.1} L${cx+r*.7},${cy-r*.5} L${cx+r},${cy+r*.4}Z" fill="#f8c300"/>`;})();
const af=vb('Afghanistan',['#000000','#d32011','#007a36']);
const byf=(()=>{const [[x0,y0],[x1,y1]]=bb('Belarus');const h=y1-y0;return `<rect width="${W}" height="${y0+h*.67}" fill="#cf101a"/><rect y="${y0+h*.67}" width="${W}" height="${H}" fill="#007d2c"/><rect x="${x0}" y="${y0}" width="${(x1-x0)*.1}" height="${h}" fill="#ffffff"/>`;})();
const ua=(()=>{const [[x0,y0],[x1,y1]]=bb('Ukraine');const ym=(y0+y1)/2;return `<rect width="${W}" height="${ym}" fill="#0057b7"/><rect y="${ym}" width="${W}" height="${H}" fill="#ffd700"/>`;})();
const am=hb('Armenia',['#d90012','#0033a0','#f2a800']);const az=hb('Azerbaijan',['#00b5e2','#ef3340','#509e2f']);
// Abjasia y Osetia del Sur (aproximados): rayas de Rusia = territorio bajo protección rusa
const ABK=PL([[43.40,40.00],[43.58,40.25],[43.50,40.90],[43.30,41.45],[43.05,41.90],[42.80,42.15],[42.55,41.95],[42.40,41.60],[42.60,41.48],[42.88,41.05],[43.10,40.55],[43.25,40.15]]);
const SOS=PL([[42.68,43.55],[42.75,44.10],[42.70,44.55],[42.48,44.70],[42.28,44.40],[42.18,44.20],[42.10,43.85],[42.20,43.50],[42.42,43.40]]);
const rstr=`<pattern id="rf" patternUnits="userSpaceOnUse" width="40" height="30"><rect width="40" height="10" fill="#ffffff"/><rect y="10" width="40" height="10" fill="#0039a6"/><rect y="20" width="40" height="10" fill="#d52b1e"/></pattern>`;
const abso=rstr+[ABK,SOS].map(d=>`<path d="${d}" fill="url(#rf)" stroke="#ffffff" stroke-width="${3*SW}"/>`).join('');
const NATO=['Poland','Lithuania','Latvia','Estonia','Finland','Sweden','Norway','Denmark','Germany','Netherlands','Belgium','Luxembourg','France','United Kingdom','Portugal','Spain','Italy','Greece','Turkey','Bulgaria','Romania','Hungary','Slovakia','Czechia','Slovenia','Croatia','Albania','Montenegro','Macedonia','North Macedonia'];
const natoD=NATO.map(n=>dOf(n)).join('');console.log('nato missing',NATO.filter(n=>!by(n).length));
const files={
 eu3_bord:svg(`<path d="${path(bord)}" fill="none" stroke="#e8f6ff" stroke-width="${2.2*SW}" stroke-opacity=".85"/><path d="${path(coast)}" fill="none" stroke="#ffffff" stroke-width="${1.2*SW}" stroke-opacity=".3"/>`),
 eu3_ru:svg(clip('Russia',ru,'#9fd0ff')),eu3_by:svg(clip('Belarus',byf,'#ffffff')),eu3_ua:svg(clip('Ukraine',ua,'#ffffff')),
 eu3_nato:svg(`<path d="${natoD}" fill="#1e5bd8" stroke="#9fc4ff" stroke-width="${2*SW}"/>`),
};
const br=await chromium.launch();const p=await br.newPage({viewport:{width:W,height:H}});
for(const [n,s] of Object.entries(files)){await p.setContent(`<html><body style="margin:0;background:transparent">${s}</body></html>`);await p.screenshot({path:`assets/${n}.png`,omitBackground:true});console.log(n);}
await br.close();console.log(W,H);
