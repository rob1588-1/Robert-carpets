// Capas para el mapa 3D del CRINK (lon 0..305, lat 75..-15, Mercator, centro 152.5): bordes y cada pais con su bandera.
// Uso: node scenes3d/crink_ovl.mjs -> assets/crw_bord.png, crw_cn.png, crw_ru.png, crw_ir.png, crw_kp.png, crw_us.png
import {geoMercator,geoPath} from 'd3-geo';import * as topo from 'topojson-client';import fs from 'fs';import {createRequire} from 'module';const {chromium}=createRequire(import.meta.url)('playwright');
const REG={'':[0,305,75,-15,4096],'d_ua_':[18,52,60,40,3400],'d_ko_':[117,147,46,28,3400],'d_ir_':[38,68,42,20,3400]};
const RK=process.argv[2]||'';const [RL0,RL1,RA0,RA1,W]=REG[RK];const rad=Math.PI/180;const k=W/((RL1-RL0)*rad);const my=l=>Math.log(Math.tan(Math.PI/4+l*rad/2));const H=Math.round(k*(my(RA0)-my(RA1)));
const SW=RK?3.2:1;const pr=geoMercator().rotate([-(RL0+RL1)/2,0]).scale(k).translate([W/2,k*my(RA0)]);const path=geoPath(pr);
const wa=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const C=topo.feature(wa,wa.objects.countries).features;
// Crimea: el atlas la pone dentro de Rusia; la pasamos a Ucrania (territorio ucraniano ocupado)
import {geoContains} from 'd3-geo';
{const ru=C.find(f=>f.properties.name=='Russia'),ua=C.find(f=>f.properties.name=='Ukraine');const polys=ru.geometry.coordinates;const ix=polys.findIndex(pp=>geoContains({type:'Polygon',coordinates:pp},[34.1,45.0]));
 const cr=polys.splice(ix,1)[0];if(ua.geometry.type=='Polygon')ua.geometry={type:'MultiPolygon',coordinates:[ua.geometry.coordinates]};ua.geometry.coordinates.push(cr);}
const by=n=>C.filter(f=>f.properties.name==n);const dOf=n=>by(n).map(f=>path(f)).join('');const bb=n=>path.bounds({type:'FeatureCollection',features:by(n)});
const P_=(lat,lon)=>pr([lon,lat]);
const bord=topo.mesh(wa,wa.objects.countries,(a,b)=>a!==b);const coast=topo.mesh(wa,wa.objects.countries,(a,b)=>a===b);
const svg=b=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${b}</svg>`;
const star=(cx,cy,r,rot=0,col='#ffde00')=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5+rot,rr=i%2?r*.38:r;p+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+','+(cy+Math.sin(a)*rr).toFixed(1);}return `<path d="${p}Z" fill="${col}"/>`;};
const full=c=>`<rect width="${W}" height="${H}" fill="${c}"/>`;
function clip(n,body,col){const d=dOf(n);const id='k'+n.replace(/\W/g,'');return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${body}</g><path d="${d}" fill="none" stroke="${col}" stroke-width="${5*SW}"/>`;}
const yl=l=>P_(l,100)[1];
const ru=`<rect y="0" width="${W}" height="${yl(66)}" fill="#ffffff"/><rect y="${yl(66)}" width="${W}" height="${yl(56)-yl(66)}" fill="#0039a6"/><rect y="${yl(56)}" width="${W}" height="${H}" fill="#d52b1e"/>`;
const cn=(()=>{const [[x0,y0],[x1,y1]]=bb('China');const S=(y1-y0)*.18,sx=x0+(x1-x0)*.42,sy=y0+(y1-y0)*.4;return full('#de2910')+star(sx,sy,S)+[[1.7,-.9],[2.2,-.3],[2.2,.5],[1.7,1.1]].map(([a,b],i)=>star(sx+a*S,sy+b*S,S*.33,.3*i)).join('');})();
const ir=(()=>{const [[x0,y0],[x1,y1]]=bb('Iran');const h=y1-y0;return `<rect width="${W}" height="${y0+h/3}" fill="#239f40"/><rect y="${y0+h/3}" width="${W}" height="${h/3}" fill="#ffffff"/><rect y="${y0+2*h/3}" width="${W}" height="${H}" fill="#da0000"/>`;})();
const kp=(()=>{const [[x0,y0],[x1,y1]]=bb('North Korea');const h=y1-y0,ym=(y0+y1)/2;return full('#024fa2')+`<rect x="0" y="${ym-h*.33}" width="${W}" height="${h*.66}" fill="#fff"/><rect x="0" y="${ym-h*.3}" width="${W}" height="${h*.6}" fill="#ed1c27"/><circle cx="${x0+(x1-x0)*.38}" cy="${ym}" r="${h*.2}" fill="#fff"/>`+star(x0+(x1-x0)*.38,ym,h*.18,0,'#ed1c27');})();
const us=(()=>{const [x0,y0]=P_(49.5,-125),[x1,y1]=P_(24.5,-66.5);const h=y1-y0;let g='';for(let i=0;i<13;i++)g+=`<rect x="0" y="${y0+i*h/13}" width="${W}" height="${h/13+1}" fill="${i%2?'#fff':'#b22234'}"/>`;g+=`<rect x="0" y="0" width="${x0+(x1-x0)*.42}" height="${y0+h*7/13}" fill="#3c3b6e"/>`;for(let i=0;i<5;i++)for(let j=0;j<8;j++)g+=star(x0+40+j*(x1-x0)*.42/8,y0+30+i*h*7/13/5.4,9,0,'#fff');return full('#b22234')+g;})();
const ua=(()=>{const [[x0,y0],[x1,y1]]=bb('Ukraine');const ym=(y0+y1)/2;return `<rect width="${W}" height="${ym}" fill="#0057b7"/><rect y="${ym}" width="${W}" height="${H}" fill="#ffd700"/>`;})();
const WEST=['Germany','France','Poland','Italy','Spain','Netherlands','Belgium','Austria','Czechia','Slovakia','Hungary','Romania','Bulgaria','Greece','Portugal','Sweden','Finland','Denmark','Estonia','Latvia','Lithuania','Ireland','Croatia','Slovenia','Luxembourg','United Kingdom','Norway','Switzerland','Canada','Japan','South Korea','Australia'];
const west=WEST.map(n=>`<path d="${dOf(n)}" fill="#2f6bff" fill-opacity=".6" stroke="#bcd4ff" stroke-width="${4*SW}"/>`).join('');
// zonas ocupadas por Rusia en Ucrania (aproximadas): 2014, marzo 2022 (máximo) y hoy
const PL=pts=>'M'+pts.map(([la,lo])=>P_(la,lo).map(v=>v.toFixed(1)).join(',')).join('L')+'Z';
const OCC={
 occ14:[PL([[46.2,32.4],[46.2,36.2],[43.8,36.2],[43.8,32.4]]),PL([[49.2,39.7],[48.65,39.4],[48.4,38.5],[48.3,38.0],[48.05,37.65],[47.75,37.65],[47.35,37.85],[47.1,37.95],[46.5,38.5],[47.5,41.5],[50,41.5]])],
 occ22:[PL([[52.5,29.4],[50.6,29.9],[50.4,30.2],[50.55,30.6],[50.6,31.3],[50.8,32.2],[50.9,33.5],[50.5,34.5],[50.3,35.3],[50.0,36.1],[49.6,36.6],[49.0,37.0],[48.6,37.6],[48.2,37.5],[47.75,36.9],[47.5,36.0],[47.45,35.3],[47.6,34.7],[47.4,34.2],[47.1,33.3],[46.95,32.4],[46.9,31.9],[46.5,31.6],[43.8,31.6],[43.8,41.5],[52.5,41.5]])],
 occ25:[PL([[50.5,37.9],[49.65,37.9],[49.2,37.95],[48.95,37.9],[48.6,38.0],[48.35,37.7],[48.2,37.3],[47.95,37.1],[47.8,36.7],[47.55,36.2],[47.5,35.8],[47.45,35.3],[47.3,34.9],[47.0,34.4],[46.8,33.6],[46.6,32.9],[46.5,32.4],[46.45,31.9],[43.8,31.9],[43.8,41.5],[50.5,41.5]])],
};
const occ=(k)=>{const d=OCC[k].join('');const ud=dOf('Ukraine');const yA=P_(49.1,30)[1],yB=P_(46.8,30)[1];
 return `<clipPath id="cu"><path d="${ud}"/></clipPath><clipPath id="co"><path d="${d}"/></clipPath><pattern id="rf" patternUnits="userSpaceOnUse" width="96" height="66"><rect width="96" height="66" fill="#7a0d06"/><rect x="5" y="5" width="86" height="19" fill="#ffffff"/><rect x="5" y="24" width="86" height="19" fill="#0039a6"/><rect x="5" y="43" width="86" height="18" fill="#d52b1e"/></pattern><g clip-path="url(#cu)"><g clip-path="url(#co)"><rect width="${W}" height="${H}" fill="url(#rf)"/></g><path d="${d}" fill="none" stroke="#ff1a0a" stroke-width="${7*SW}"/></g>`;};
const files0={
 crw_occ14:svg(occ('occ14')),crw_occ22:svg(occ('occ22')),crw_occ25:svg(occ('occ25')),
 crw_ua:svg(clip('Ukraine',ua,'#ffffff')),crw_west:svg(west),
 crw_bord:svg(`<path d="${path(bord)}" fill="none" stroke="#e8f6ff" stroke-width="${2.2*SW}" stroke-opacity=".8"/><path d="${path(coast)}" fill="none" stroke="#ffffff" stroke-width="${1.2*SW}" stroke-opacity=".3"/>`),
 crw_ru:svg(clip('Russia',ru,'#9fd0ff')),crw_cn:svg(clip('China',cn,'#ffb0a0')),crw_ir:svg(clip('Iran',ir,'#a8ffbf')),crw_kp:svg(clip('North Korea',kp,'#fff2a0')),crw_us:svg(clip('United States of America',us,'#cfe3ff')),
};
const files=Object.fromEntries(Object.entries(files0).map(([n,v])=>[n.replace('crw_','crw_'+RK),v]));
const br=await chromium.launch();const p=await br.newPage({viewport:{width:W,height:H}});
for(const [n,s] of Object.entries(files)){await p.setContent(`<html><body style="margin:0;background:transparent">${s}</body></html>`);await p.screenshot({path:`assets/${n}.png`,omitBackground:true});console.log(n);}
await br.close();
