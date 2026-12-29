// Capas del Short "Espías en Cuba": node scenes3d/cu_ovl.mjs -> assets/cu_*.png (Mercator lon -90..-70, lat 32..14, 4096 px)
import {geoMercator,geoPath} from 'd3-geo';import * as topo from 'topojson-client';import fs from 'fs';import {createRequire} from 'module';const {chromium}=createRequire(import.meta.url)('playwright');
const L0=-90,L1=-70,A0=32,A1=14,W=4096,rad=Math.PI/180,k=W/((L1-L0)*rad),my=l=>Math.log(Math.tan(Math.PI/4+l*rad/2)),H=Math.round(k*(my(A0)-my(A1)));
const pr=geoMercator().rotate([-(L0+L1)/2,0]).scale(k).translate([W/2,k*my(A0)]);const path=geoPath(pr);
const wa=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json'));const C=topo.feature(wa,wa.objects.countries).features;
const by=n=>C.filter(f=>f.properties.name==n);const dOf=n=>by(n).map(x=>path(x)).join('');const bb=n=>path.bounds({type:'FeatureCollection',features:by(n)});
const bord=topo.mesh(wa,wa.objects.countries,(a,b)=>a!==b),coast=topo.mesh(wa,wa.objects.countries,(a,b)=>a===b);
const svg=b=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${b}</svg>`;
let cid=0;const clipD=(d,body,col)=>{const id='c'+(cid++);return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${body}</g><path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-linejoin="round"/>`;};
const star=(cx,cy,r,col)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.38:r;p+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+','+(cy+Math.sin(a)*rr).toFixed(1);}return `<path d="${p}Z" fill="${col}"/>`;};
const F={};
F.bord=`<path d="${path(coast)}" fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".45"/><path d="${path(bord)}" fill="none" stroke="#e8f6ff" stroke-width="5" stroke-opacity=".9"/>`;
{const [[x0,y0],[x1,y1]]=bb('Cuba');const h=y1-y0,w=x1-x0;let s='';for(let i=0;i<5;i++)s+=`<rect x="0" y="${y0+i*h/5}" width="${W}" height="${h/5+1}" fill="${i%2?'#fff':'#002a8f'}"/>`;
 s=`<rect width="${W}" height="${H}" fill="#002a8f"/>`+s+`<path d="M${x0-10},${y0-10} L${x0+w*.3},${(y0+y1)/2} L${x0-10},${y1+10}Z" fill="#cf142b"/>`+star(x0+w*.1,(y0+y1)/2,h*.22,'#fff');
 F.cu=clipD(dOf('Cuba'),s,'#7fe0ff');}
{const [[x0,y0],[x1,y1]]=path.bounds({type:'Polygon',coordinates:[[[-90,31],[-79.5,31],[-79.5,24.3],[-90,24.3],[-90,31]]]});let s='';const h=(y1-y0)/13;for(let i=0;i<13;i++)s+=`<rect x="0" y="${y0+i*h}" width="${W}" height="${h+.5}" fill="${i%2?'#fff':'#b22234'}"/>`;
 s+=`<rect x="0" y="${y0}" width="${x0+(x1-x0)*.45}" height="${h*7}" fill="#3c3b6e"/>`;for(let r=0;r<5;r++)for(let c=0;c<6;c++)s+=star(x0+(x1-x0)*(.04+c*.07),y0+h*(.7+r*1.3),h*.35,'#fff');
 F.us=clipD(dOf('United States of America'),s,'#9fc8ff');}
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:W,height:H}});
 for(const [n,b] of Object.entries(F)){await p.setContent(`<html><body style="margin:0;background:transparent">${svg(b)}</body></html>`);await p.screenshot({path:`assets/cu_${n}.png`,omitBackground:true});console.log('ok',n);}
 await br.close();})();
