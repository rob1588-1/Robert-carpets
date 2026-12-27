// Capas de "Países que ya no existen" (parte 1). Uso: node scenes3d/px_ovl.mjs sa|ce|sea -> assets/px_<reg>_*.png
import {geoMercator,geoPath} from 'd3-geo';import * as topo from 'topojson-client';import fs from 'fs';import {createRequire} from 'module';const {chromium}=createRequire(import.meta.url)('playwright');
const REG={am:[-95,-30,16,-57],sa:[-86,-56,16,-8],ce:[2,30,57,39],sea:[98,116,24,6]};const RK=process.argv[2];const [RL0,RL1,RA0,RA1]=REG[RK];const W=4096;
const rad=Math.PI/180;const k=W/((RL1-RL0)*rad);const my=l=>Math.log(Math.tan(Math.PI/4+l*rad/2));const H=Math.round(k*(my(RA0)-my(RA1)));
const SW=2.6;const pr=geoMercator().rotate([-(RL0+RL1)/2,0]).scale(k).translate([W/2,k*my(RA0)]);const path=geoPath(pr);
const wa=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const C=topo.feature(wa,wa.objects.countries).features;
const by=n=>C.filter(f=>f.properties.name==n);const miss=[];const dOf=(...ns)=>ns.map(n=>{const f=by(n);if(!f.length)miss.push(n);return f.map(x=>path(x)).join('');}).join('');
const bb=(...ns)=>path.bounds({type:'FeatureCollection',features:ns.flatMap(by)});const P_=(la,lo)=>pr([lo,la]);const yl=la=>P_(la,(RL0+RL1)/2)[1];
const PL=pts=>'M'+pts.map(([a,b])=>P_(a,b).map(v=>v.toFixed(1)).join(',')).join('L')+'Z';
const bord=topo.mesh(wa,wa.objects.countries,(a,b)=>a!==b),coast=topo.mesh(wa,wa.objects.countries,(a,b)=>a===b);
const svg=b=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${b}</svg>`;const full=c=>`<rect width="${W}" height="${H}" fill="${c}"/>`;
let cid=0;const clipD=(d,body,col)=>{const id='c'+(cid++);return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${body}</g><path d="${d}" fill="none" stroke="${col||'#fff'}" stroke-width="${4*SW}" stroke-linejoin="round"/>`;};
const hb=(box,cols,ws)=>{const [[x0,y0],[x1,y1]]=box;const h=y1-y0;ws=ws||cols.map(()=>1);const T=ws.reduce((a,b)=>a+b,0);let y=y0,o=full(cols[cols.length-1]);cols.forEach((c,i)=>{const hh=h*ws[i]/T;o+=`<rect x="0" y="${i?y:0}" width="${W}" height="${i?hh:y0+hh}" fill="${c}"/>`;y+=hh;});return o;};
const star=(cx,cy,r,col)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.38:r;p+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+','+(cy+Math.sin(a)*rr).toFixed(1);}return `<path d="${p}Z" fill="${col}"/>`;};
const F={};
F.bord=`<path d="${path(bord)}" fill="none" stroke="#e8f6ff" stroke-width="${2*SW}" stroke-opacity=".85"/><path d="${path(coast)}" fill="none" stroke="#fff" stroke-width="${1.1*SW}" stroke-opacity=".3"/>`;
if(RK=='am'){
 F.cl=clipD(dOf('Chile'),(()=>{const [[x0,y0],[x1,y1]]=bb('Chile');const h=y1-y0;return full('#d52b1e')+`<rect width="${W}" height="${y0+h*.5}" fill="#fff"/><rect width="${W}" height="${y0+h*.2}" fill="#0039a6"/>`+star((x0+x1)/2,y0+h*.1,h*.035,'#fff');})());
 F.co=clipD(dOf('Colombia'),hb(bb('Colombia'),['#fcd116','#003893','#ce1126'],[2,1,1]));
 F.pa=clipD(dOf('Panama'),(()=>{const [[x0,y0],[x1,y1]]=bb('Panama');const xm=(x0+x1)/2,ym=(y0+y1)/2;return full('#fff')+`<rect x="${xm}" y="0" width="${W}" height="${ym}" fill="#d21034"/><rect x="0" y="${ym}" width="${xm}" height="${H}" fill="#005293"/>`+star(x0+(x1-x0)*.25,y0+(y1-y0)*.25,(y1-y0)*.12,'#005293')+star(x0+(x1-x0)*.75,y0+(y1-y0)*.75,(y1-y0)*.12,'#d21034');})());
 const DZ=PL([[9.25,-79.0],[9.35,-78.2],[8.9,-77.3],[8.3,-76.75],[7.3,-76.6],[6.9,-77.2],[7.4,-77.95],[8.2,-78.5],[8.8,-79.0]]);
 F.dar=`<clipPath id="dz"><path d="${dOf('Panama','Colombia')}"/></clipPath><g clip-path="url(#dz)"><path d="${DZ}" fill="#ff2a1a" fill-opacity=".75"/><path d="${DZ}" fill="none" stroke="#ff8a7a" stroke-width="${3*SW}"/></g>`;}
if(RK=='sa'){const G=['Colombia','Venezuela','Ecuador','Panama'];const b=bb(...G);
 F.gc=clipD(dOf(...G),hb(b,['#fcd116','#003893','#ce1126'],[2,1,1]),'#fff8c0');
 F.co=clipD(dOf('Colombia'),hb(bb('Colombia'),['#fcd116','#003893','#ce1126'],[2,1,1]));
 F.ve=clipD(dOf('Venezuela'),(()=>{const bx=bb('Venezuela');const [[x0,y0],[x1,y1]]=bx;let s='';for(let i=0;i<8;i++){const a=Math.PI*(1.15+i*.1);s+=star((x0+x1)/2+Math.cos(a)*(x1-x0)*.16,(y0+y1)/2+18+Math.sin(a)*(y1-y0)*.16,(y1-y0)*.03,'#fff');}return hb(bx,['#ffcc00','#00247d','#cf142b'])+s;})());
 F.ec=clipD(dOf('Ecuador'),hb(bb('Ecuador'),['#ffdd00','#034ea2','#ed1c24'],[2,1,1]));
 F.pa=clipD(dOf('Panama'),(()=>{const [[x0,y0],[x1,y1]]=bb('Panama');const xm=(x0+x1)/2,ym=(y0+y1)/2;return full('#fff')+`<rect x="${xm}" y="0" width="${W}" height="${ym}" fill="#d21034"/><rect x="0" y="${ym}" width="${xm}" height="${H}" fill="#005293"/>`;})());
 F.ng=clipD(dOf('Colombia','Panama'),hb(bb('Colombia','Panama'),['#fcd116','#003893','#ce1126'],[2,1,1]));}
if(RK=='ce'){const PRU=PL([[51.0,5.9],[51.8,6.0],[52.3,7.0],[53.3,7.2],[53.6,8.5],[54.0,8.8],[54.8,8.6],[55.05,9.6],[54.5,10.0],[54.0,10.9],[53.5,10.7],[53.0,11.3],[53.2,12.3],[53.4,13.3],[54.2,12.6],[54.4,13.2],[54.55,14.0],[54.2,15.5],[54.6,16.8],[54.8,18.3],[54.4,18.7],[54.35,19.5],[54.6,20.0],[55.0,20.5],[55.4,21.1],[55.9,21.1],[55.4,22.3],[54.8,22.8],[54.3,22.8],[53.9,22.0],[53.3,21.0],[53.2,19.8],[52.9,19.4],[52.6,18.8],[52.3,18.0],[51.8,17.8],[51.3,18.2],[50.8,18.6],[50.2,18.7],[50.0,18.2],[50.3,17.0],[50.6,16.2],[50.8,15.0],[51.1,14.9],[51.5,14.7],[51.6,13.5],[51.4,12.5],[51.3,11.5],[51.5,10.6],[51.3,10.0],[50.6,10.0],[50.2,9.6],[50.0,8.3],[49.9,7.8],[49.6,7.2],[49.2,6.6],[49.4,6.4],[50.1,6.1],[50.75,6.0]]);
 F.pru=`<path d="${PRU}" fill="#ffffff" fill-opacity=".85"/><clipPath id="pc"><path d="${PRU}"/></clipPath><g clip-path="url(#pc)"><rect x="0" y="0" width="${W}" height="${yl(53.2)}" fill="#111"/></g><path d="${PRU}" fill="none" stroke="#ffd21a" stroke-width="${4*SW}" stroke-linejoin="round"/>`;
 F.kal=clipD(dOf('Russia'),`<rect width="${W}" height="${yl(54.95)}" fill="#fff"/><rect y="${yl(54.95)}" width="${W}" height="${yl(54.6)-yl(54.95)}" fill="#0039a6"/><rect y="${yl(54.6)}" width="${W}" height="${H}" fill="#d52b1e"/>`,'#9fd0ff');
 const YU=['Slovenia','Croatia','Bosnia and Herz.','Serbia','Montenegro','Macedonia','Kosovo'];const yb=bb(...YU);
 F.yu=clipD(dOf(...YU),hb(yb,['#003893','#ffffff','#de0000'])+(()=>{const [[x0,y0],[x1,y1]]=yb;return star((x0+x1)/2,(y0+y1)/2,(y1-y0)*.17,'#fcd116')+star((x0+x1)/2,(y0+y1)/2,(y1-y0)*.14,'#de0000');})(),'#fff8c0');
 const yk={si:['Slovenia',['#fff','#005da4','#ed1c24']],hr:['Croatia',['#ff0000','#fff','#171796']],ba:['Bosnia and Herz.',null],rs:['Serbia',['#c6363c','#0c4076','#fff']],me:['Montenegro',null],mk:['Macedonia',null],xk:['Kosovo',null]};
 for(const [c,[n,cols]] of Object.entries(yk)){const b=bb(n);const [[x0,y0],[x1,y1]]=b;let body;
  if(cols)body=hb(b,cols);else if(c=='ba')body=full('#002395')+`<path d="M${x0+(x1-x0)*.3},${y0} L${x1-(x1-x0)*.1},${y0} L${x1-(x1-x0)*.1},${y1}Z" fill="#fecb00"/>`;
  else if(c=='me')body=full('#c40308')+`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" fill="none" stroke="#d3ae3b" stroke-width="${(y1-y0)*.12}"/>`;
  else if(c=='mk')body=full('#d20000')+`<circle cx="${(x0+x1)/2}" cy="${(y0+y1)/2}" r="${(y1-y0)*.2}" fill="#ffe600"/>`;
  else body=full('#244aa5')+`<circle cx="${(x0+x1)/2}" cy="${(y0+y1)/2}" r="${(y1-y0)*.18}" fill="#d0a650"/>`;
  F['y_'+c]=clipD(dOf(n),body);}
 F.cs=clipD(dOf('Czechia','Slovakia'),(()=>{const b=bb('Czechia','Slovakia');const [[x0,y0],[x1,y1]]=b;const ym=(y0+y1)/2;return `<rect width="${W}" height="${ym}" fill="#fff"/><rect y="${ym}" width="${W}" height="${H}" fill="#d7141a"/><path d="M${x0},${y0-20} L${x0+(x1-x0)*.38},${ym} L${x0},${y1+20}Z" fill="#11457e"/>`;})(),'#fff8c0');
 F.cz=clipD(dOf('Czechia'),(()=>{const b=bb('Czechia');const [[x0,y0],[x1,y1]]=b;const ym=(y0+y1)/2;return `<rect width="${W}" height="${ym}" fill="#fff"/><rect y="${ym}" width="${W}" height="${H}" fill="#d7141a"/><path d="M${x0},${y0-20} L${x0+(x1-x0)*.5},${ym} L${x0},${y1+20}Z" fill="#11457e"/>`;})());
 F.sk=clipD(dOf('Slovakia'),hb(bb('Slovakia'),['#fff','#0b4ea2','#ee1c25']));}
if(RK=='sea'){const yv=yl(17.0);const vd=dOf('Vietnam');
 F.svn=`<clipPath id="vs"><rect x="0" y="${yv}" width="${W}" height="${H}"/></clipPath><g clip-path="url(#vs)">${clipD(vd,(()=>{const [[x0,y0],[x1,y1]]=path.bounds({type:'Polygon',coordinates:[[[104,17],[110,17],[110,8.4],[104,8.4],[104,17]]]});const h=(y1-y0);let s=full('#ffde00');for(let i=0;i<3;i++)s+=`<rect x="0" y="${y0+h*(.38+i*.09)}" width="${W}" height="${h*.05}" fill="#da251d"/>`;return s;})())}</g>`;
 F.nvn=`<clipPath id="vn"><rect x="0" y="0" width="${W}" height="${yv}"/></clipPath><g clip-path="url(#vn)">${clipD(vd,full('#da251d')+star(P_(21,105.8)[0],P_(21,105.8)[1],140,'#ffde00'))}</g>`;
 F.vn=clipD(vd,full('#da251d')+star(P_(16,106.5)[0],P_(16,106.5)[1],260,'#ffde00'));}
if(miss.length)console.log('FALTAN',miss);
const br=await chromium.launch();const p=await br.newPage({viewport:{width:W,height:H}});
for(const [n,s] of Object.entries(F)){await p.setContent(`<html><body style="margin:0;background:transparent">${svg(s)}</body></html>`);await p.screenshot({path:`assets/${RK=='am'?'kb':'px'}_${RK}_${n}.png`,omitBackground:true});}
await br.close();console.log(RK,W,H,Object.keys(F).join(','));
