// Capas para el mapa 3D del CRINK (lon 0..305, lat 75..-15, Mercator, centro 152.5): bordes y cada pais con su bandera.
// Uso: node scenes3d/crink_ovl.mjs -> assets/crw_bord.png, crw_cn.png, crw_ru.png, crw_ir.png, crw_kp.png, crw_us.png
import {geoMercator,geoPath} from 'd3-geo';import * as topo from 'topojson-client';import fs from 'fs';import {createRequire} from 'module';const {chromium}=createRequire(import.meta.url)('playwright');
const REG={'':[0,305,75,-15,4096],'d_ua_':[18,52,60,40,3400],'d_ko_':[117,147,46,28,3400],'d_ir_':[38,68,42,20,3400]};
const RK=process.argv[2]||'';const [RL0,RL1,RA0,RA1,W]=REG[RK];const rad=Math.PI/180;const k=W/((RL1-RL0)*rad);const my=l=>Math.log(Math.tan(Math.PI/4+l*rad/2));const H=Math.round(k*(my(RA0)-my(RA1)));
const SW=RK?3.2:1;const pr=geoMercator().rotate([-(RL0+RL1)/2,0]).scale(k).translate([W/2,k*my(RA0)]);const path=geoPath(pr);
const wa=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const C=topo.feature(wa,wa.objects.countries).features;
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
const files0={
 crw_ua:svg(clip('Ukraine',ua,'#ffffff')),crw_west:svg(west),
 crw_bord:svg(`<path d="${path(bord)}" fill="none" stroke="#e8f6ff" stroke-width="${2.2*SW}" stroke-opacity=".8"/><path d="${path(coast)}" fill="none" stroke="#ffffff" stroke-width="${1.2*SW}" stroke-opacity=".3"/>`),
 crw_ru:svg(clip('Russia',ru,'#9fd0ff')),crw_cn:svg(clip('China',cn,'#ffb0a0')),crw_ir:svg(clip('Iran',ir,'#a8ffbf')),crw_kp:svg(clip('North Korea',kp,'#fff2a0')),crw_us:svg(clip('United States of America',us,'#cfe3ff')),
};
const files=Object.fromEntries(Object.entries(files0).map(([n,v])=>[n.replace('crw_','crw_'+RK),v]));
const br=await chromium.launch();const p=await br.newPage({viewport:{width:W,height:H}});
for(const [n,s] of Object.entries(files)){await p.setContent(`<html><body style="margin:0;background:transparent">${s}</body></html>`);await p.screenshot({path:`assets/${n}.png`,omitBackground:true});console.log(n);}
await br.close();
