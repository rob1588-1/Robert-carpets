// Capas transparentes para el mapa Indo-Pacífico (lon 88..162, lat 52..-38, Mercator): bordes, China con su bandera, aliados.
// Uso: node scenes3d/rodea_ovl.mjs  -> assets/ip_bord.png, ip_cn.png, ip_al.png
import {geoMercator,geoPath} from 'd3-geo';import * as topo from 'topojson-client';import fs from 'fs';import {createRequire} from 'module';const {chromium}=createRequire(import.meta.url)('playwright');
const W=2400,H=Math.round(2400*6630/4800);const L0=88,L1=162,LA0=52;const rad=Math.PI/180;const k=W/((L1-L0)*rad);
const my=l=>Math.log(Math.tan(Math.PI/4+l*rad/2));
const pr=geoMercator().scale(k).translate([-k*L0*rad,k*my(LA0)]);const path=geoPath(pr);
const wa=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const C=topo.feature(wa,wa.objects.countries).features;
const by=n=>C.filter(f=>f.properties.name==n);
const cn=by('China');console.log('china',cn.length);
const AL=['South Korea','Japan','Philippines','Australia','Taiwan'];
const bord=topo.mesh(wa,wa.objects.countries,(a,b)=>a!==b);const coast=topo.mesh(wa,wa.objects.countries,(a,b)=>a===b);
const svg=(body,defs='')=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${defs}</defs>${body}</svg>`;
const star=(cx,cy,r,rot=0)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5+rot,rr=i%2?r*.38:r;p+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+','+(cy+Math.sin(a)*rr).toFixed(1);}return `<path d="${p}Z" fill="#ffde00"/>`;};
const cnd=cn.map(f=>path(f)).join('');const [[bx0,by0],[bx1,by1]]=path.bounds({type:'FeatureCollection',features:cn});
const S=(by1-by0)*.16;const sx=bx0+(bx1-bx0)*.62,sy=by0+(by1-by0)*.42;// estrellas sobre el este de China
const stars=star(sx,sy,S)+[[1.7,-.9],[2.2,-.3],[2.2,.5],[1.7,1.1]].map(([a,b],i)=>star(sx+a*S,sy+b*S,S*.33,.3*i)).join('');
const files={
 ip_bord:svg(`<path d="${path(bord)}" fill="none" stroke="#e8f6ff" stroke-width="2.2" stroke-opacity=".85"/><path d="${path(coast)}" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-opacity=".35"/>`),
 ip_cn:svg(`<clipPath id="c"><path d="${cnd}"/></clipPath><g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="#de2910"/>${stars}</g><path d="${cnd}" fill="none" stroke="#ffd0c0" stroke-width="5"/>`),
 ip_al:svg(AL.map(n=>`<path d="${by(n).map(f=>path(f)).join('')}" fill="#2f7bff" fill-opacity=".55" stroke="#9fd0ff" stroke-width="4"/>`).join('')),
};
const br=await chromium.launch();const p=await br.newPage({viewport:{width:W,height:H}});
for(const [n,s] of Object.entries(files)){await p.setContent(`<html><body style="margin:0;background:transparent">${s}</body></html>`);await p.screenshot({path:`assets/${n}.png`,omitBackground:true});console.log(n);}
await br.close();
