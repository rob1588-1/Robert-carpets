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
let files_extra;
// aliados pintados con su bandera (semitransparente), cada bandera recortada a su país
const P_=(lat,lon)=>pr([lon,lat]);const bb=n=>path.bounds({type:'FeatureCollection',features:by(n)});
function flagAt(n,body){const d=by(n).map(f=>path(f)).join('');const id='k'+n.replace(/\W/g,'');return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})" opacity=".62">${body}</g><path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-opacity=".9"/>`;}
const full=c=>`<rect width="${W}" height="${H}" fill="${c}"/>`;
const jp=(()=>{const [x,y]=P_(37.2,139.2);return full('#ffffff')+`<circle cx="${x}" cy="${y}" r="70" fill="#bc002d"/>`;})();
const kr=(()=>{const [x,y]=P_(36.3,127.9);const r=34;return full('#ffffff')+`<circle cx="${x}" cy="${y}" r="${r}" fill="#cd2e3a"/><path d="M${x-r},${y} a${r/2},${r/2} 0 0,0 ${r},0 a${r/2},${r/2} 0 0,1 ${r},0 a${r},${r} 0 0,1 ${-2*r},0Z" fill="#0047a0"/>`+[[-1,-1],[1,1],[1,-1],[-1,1]].map(([a,b])=>`<g transform="translate(${x+a*r*1.55},${y+b*r*1.25}) rotate(${a*b>0?-35:35})">${[0,1,2].map(q=>`<rect x="-14" y="${-9+q*7}" width="28" height="4" fill="#000"/>`).join('')}</g>`).join('');})();
const ph=(()=>{const [[x0,y0],[x1,y1]]=bb('Philippines');const ym=(y0+y1)/2,h=y1-y0;return `<rect x="0" y="0" width="${W}" height="${ym}" fill="#0038a8"/><rect x="0" y="${ym}" width="${W}" height="${H}" fill="#ce1126"/><path d="M${x0-40},${y0-40} L${x0+(x1-x0)*.55},${ym} L${x0-40},${y1+40}Z" fill="#fff"/><circle cx="${x0+(x1-x0)*.18}" cy="${ym}" r="${h*.07}" fill="#fcd116"/>`;})();
const tw=(()=>{const [[x0,y0],[x1,y1]]=bb('Taiwan');const xm=(x0+x1)/2,ym=(y0+y1)/2;return full('#fe0000')+`<rect x="0" y="0" width="${xm}" height="${ym}" fill="#000095"/><circle cx="${x0+(xm-x0)*.5}" cy="${y0+(ym-y0)*.5}" r="12" fill="#fff"/>`;})();
const au=(()=>{const [[x0,y0],[x1,y1]]=bb('Australia');const w=x1-x0,h=y1-y0;const cx=x0+w*.25,cy=y0+h*.25,uw=w*.5,uh=h*.5;
 const uj=`<rect x="${x0-50}" y="${y0-50}" width="${uw+50}" height="${uh+50}" fill="#012169"/><path d="M${x0-50},${y0-50}L${x0+uw},${y0+uh}M${x0+uw},${y0-50}L${x0-50},${y0+uh}" stroke="#fff" stroke-width="${h*.07}"/><path d="M${x0-50},${y0-50}L${x0+uw},${y0+uh}M${x0+uw},${y0-50}L${x0-50},${y0+uh}" stroke="#c8102e" stroke-width="${h*.025}"/><path d="M${cx},${y0-50}V${y0+uh}M${x0-50},${cy}H${x0+uw}" stroke="#fff" stroke-width="${h*.11}"/><path d="M${cx},${y0-50}V${y0+uh}M${x0-50},${cy}H${x0+uw}" stroke="#c8102e" stroke-width="${h*.06}"/>`;
 const st=(sx,sy,r)=>star(sx,sy,r).replace('#ffde00','#fff');return full('#012169')+uj+st(x0+w*.25,y0+h*.78,h*.09)+st(x0+w*.75,y0+h*.2,h*.05)+st(x0+w*.65,y0+h*.48,h*.05)+st(x0+w*.85,y0+h*.4,h*.05)+st(x0+w*.75,y0+h*.8,h*.055);})();
const my_=(()=>{const [[x0,y0],[x1,y1]]=bb('Malaysia');const h=(y1-y0)*.9,yt=y0-10;let o='';for(let i=0;i<14;i++)o+=`<rect x="0" y="${yt+i*h/14}" width="${W}" height="${h/14+1}" fill="${i%2?'#fff':'#cc0001'}"/>`;
 o+=`<rect x="0" y="${yt-200}" width="${x0+(x1-x0)*.45}" height="${200+h*8/14}" fill="#010066"/>`;const cx=x0+(x1-x0)*.2,cy=yt+h*.28,r=h*.17;o+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fc0"/><circle cx="${cx+r*.3}" cy="${cy}" r="${r*.85}" fill="#010066"/>`+star(cx+r*1.5,cy,r*.75).replace('#ffde00','#fc0');return full('#cc0001')+o;})();
const id_=(()=>{const [[x0,y0],[x1,y1]]=bb('Indonesia');const [,ym]=P_(-3.5,110);return `<rect width="${W}" height="${ym}" fill="#ce1126"/><rect y="${ym}" width="${W}" height="${H}" fill="#ffffff"/>`;})();
const fl2=flagAt('Malaysia',my_)+flagAt('Indonesia',id_);
files_extra={ip_my:svg(fl2),ip_fl:svg(flagAt('Japan',jp)+flagAt('South Korea',kr)+flagAt('Philippines',ph)+flagAt('Taiwan',tw)+flagAt('Australia',au))};
const files={
 ip_bord:svg(`<path d="${path(bord)}" fill="none" stroke="#e8f6ff" stroke-width="2.2" stroke-opacity=".85"/><path d="${path(coast)}" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-opacity=".35"/>`),
 ip_cn:svg(`<clipPath id="c"><path d="${cnd}"/></clipPath><g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="#de2910"/>${stars}</g><path d="${cnd}" fill="none" stroke="#ffd0c0" stroke-width="5"/>`),
 ip_al:svg(AL.map(n=>`<path d="${by(n).map(f=>path(f)).join('')}" fill="#2f7bff" fill-opacity=".55" stroke="#9fd0ff" stroke-width="4"/>`).join('')),
};
const br=await chromium.launch();const p=await br.newPage({viewport:{width:W,height:H}});
const ONLY=process.argv[2];for(const [n,s] of Object.entries(ONLY?files_extra:{...files,...files_extra})){await p.setContent(`<html><body style="margin:0;background:transparent">${s}</body></html>`);await p.screenshot({path:`assets/${n}.png`,omitBackground:true});console.log(n);}
await br.close();
