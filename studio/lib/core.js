// ===== MinutosCuriososRY studio: nucleo de mapas (vertical 1080x1920) =====
const Wd=1080,Hd=1920;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ease=x=>{x=clamp(x,0,1);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=x=>{x=clamp(x,0,1);const c1=1.7,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const lerp=(a,b,u)=>a+(b-a)*u;
const winE=(t,a,b,fi=.3,fo=.3)=>clamp((t-a)/fi,0,1)*(1-clamp((t-(b-fo))/fo,0,1));
function rng(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
let _uid=0;const uid=p=>p+(_uid++);
// ---- proyeccion: mundo cuadrado de TWW px (Web Mercator, igual que las imagenes NASA GIBS)
const TWW=16000;
const P=d3.geoMercator().scale(TWW/(2*Math.PI)).translate([TWW/2,TWW/2]).precision(.2);
const path=d3.geoPath(P);
const FEAT=topojson.feature(WORLD,WORLD.objects.countries).features;const byName={};FEAT.forEach(f=>byName[f.properties.name]=f);
const _cp={};const CP=n=>_cp[n]||(_cp[n]=path(byName[n]));
// imagenes satelitales registradas: [lonW,latN] - [lonE,latS]
const MAPS={};function regMap(k,img,ll0,ll1){const a=P(ll0),b=P(ll1);MAPS[k]={img,x:a[0],y:a[1],w:b[0]-a[0],h:b[1]-a[1],ll:[ll0[0]-2,ll1[1]-2,ll1[0]+2,ll0[1]+2]};}
// ---- camara: claves [t,lon,lat,z]
function cam(K,t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];const u=ease(clamp((t-a[0])/((b[0]-a[0])||1),0,1));
 const pa=P([a[1],a[2]]),pb=P([b[1],b[2]]);return {f:[lerp(pa[0],pb[0],u),lerp(pa[1],pb[1],u)],z:Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),u))};}
const scr=(c,ll)=>{const p=P(ll);return [Wd/2+(p[0]-c.f[0])*c.z,Hd/2+(p[1]-c.f[1])*c.z];};
const camT=c=>`translate(${Wd/2},${Hd/2}) scale(${c.z}) translate(${-c.f[0]},${-c.f[1]})`;
// capa de mapa (dentro de camT)
const mapImg=(k,o=1,extra='')=>{const m=MAPS[k];return `<image href="${m.img}" x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" preserveAspectRatio="none" opacity="${o}" ${extra}/>`;};
// ---- defs comunes
function baseDefs(){return `<defs>
<filter id="neon" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="bl2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>
<filter id="bl6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="bl14" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="vg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
<filter id="duo" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .55 .15 0 0 .3 .55 .15 0 0 .3 .55 .15 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues="0.02 0.10 0.30 0.58"/><feFuncG type="table" tableValues="0.07 0.24 0.48 0.75"/><feFuncB type="table" tableValues="0.16 0.42 0.70 0.92"/></feComponentTransfer></filter>
<filter id="duoL" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .55 .15 0 0 .3 .55 .15 0 0 .3 .55 .15 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="linear" slope="2.6" intercept="-.15"/><feFuncG type="linear" slope="2.6" intercept="-.15"/><feFuncB type="linear" slope="2.6" intercept="-.15"/></feComponentTransfer><feComponentTransfer><feFuncR type="table" tableValues="0.22 0.48 0.78 0.95"/><feFuncG type="table" tableValues="0.32 0.60 0.86 0.98"/><feFuncB type="table" tableValues="0.48 0.74 0.95 1"/></feComponentTransfer></filter>
<filter id="shd" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="6" dy="9" stdDeviation="5" flood-opacity=".55"/></filter>
</defs>`;}
// ---- borde neon que se dibuja (u 0..1), dentro de camT
function traceV(d,col,u,o=1,fo=.18){if(u<=0||o<=0)return '';return `<g opacity="${o}"><path d="${d}" fill="${col}" fill-opacity="${fo*u}"/><path d="${d}" fill="none" stroke="${col}" stroke-width="13" opacity=".45" filter="url(#neon)" vector-effect="non-scaling-stroke" pathLength="1" stroke-dasharray="${u} 1"/><path d="${d}" fill="none" stroke="${col}" stroke-width="3.5" vector-effect="non-scaling-stroke" pathLength="1" stroke-dasharray="${u} 1"/></g>`;}
// ---- textos
const FF=`font-family="Montserrat" font-weight="900"`;
function tagV(x,y,lines,e,size=40,col='#fff',anchor='middle'){if(e<=0)return '';const k=clamp(e/.25,0,1);
 return `<g opacity="${k}" transform="translate(${x},${y+(1-k)*12})">${lines.map((l,i)=>`<text y="${i*size*1.08}" text-anchor="${anchor}" ${FF} font-size="${size}" fill="${col}" stroke="#000" stroke-width="${size*.17}" paint-order="stroke" letter-spacing="-.5">${l}</text>`).join('')}</g>`;}
function bigT(x,y,lines,e,sizes,cols){if(e<=0)return '';const k=back(clamp(e/.35,0,1));let yy=0,g='';lines.forEach((l,i)=>{const s=sizes[i]||sizes[0];yy+=i?s*1.08:0;g+=`<text y="${yy}" text-anchor="middle" ${FF} font-size="${s}" fill="${cols[i]||'#fff'}" stroke="#000" stroke-width="${s*.15}" paint-order="stroke">${l}</text>`;});return `<g transform="translate(${x},${y}) scale(${k})">${g}</g>`;}
function stickerV(x,y,txt,e,size=64,rot=-5,bg='#ffd60a',fg='#000'){if(e<=0)return '';const k=back(clamp(e/.3,0,1));const w=txt.length*size*.7+50,h=size*1.3;
 return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})"><rect x="${-w/2-8}" y="${-h/2-8}" width="${w+16}" height="${h+16}" fill="#000"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${bg}"/><text y="${size*.36}" text-anchor="middle" ${FF} font-size="${size}" fill="${fg}">${txt}</text></g>`;}
function stampV(x,y,txt,e,col='#ff3b4a',rot=-10,fs=70){if(e<=0)return '';const k=1+1.2*(1-ease(clamp(e/.25,0,1)));const w=txt.length*(fs*.8+3)+50;return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})" opacity="${clamp(e/.12,0,1)}"><rect x="${-w/2}" y="${-fs*.75}" width="${w}" height="${fs*1.4}" rx="8" fill="#000" fill-opacity=".4" stroke="${col}" stroke-width="8"/><text y="${fs*.36}" text-anchor="middle" ${FF} font-size="${fs}" fill="${col}" letter-spacing="3">${txt}</text></g>`;}
function pinV(x,y,name,e,dx=18,dy=-18,fs=30){if(e<=0)return '';const k=back(clamp(e/.35,0,1));const w=name.length*fs*.66+28;
 return `<g transform="translate(${x},${y})" opacity="${clamp(e/.15,0,1)}"><circle r="${10*k}" fill="#fff" stroke="#000" stroke-width="3"/><g transform="translate(${dx},${dy-fs-14}) scale(${k})"><rect width="${w}" height="${fs+14}" rx="4" fill="#fff" stroke="#000" stroke-width="3"/><text x="${w/2}" y="${fs+2}" text-anchor="middle" ${FF} font-size="${fs}" fill="#111">${name}</text></g></g>`;}
// ---- banderas
const FL={
 us:(w,h)=>{let g=`<rect width="${w}" height="${h}" fill="#fff"/>`;for(let i=0;i<13;i+=2)g+=`<rect y="${h*i/13}" width="${w}" height="${h/13+.3}" fill="#b22234"/>`;const cw=w*.4,ch=h*7/13;g+=`<rect width="${cw}" height="${ch}" fill="#3c3b6e"/>`;for(let r=0;r<5;r++)for(let c=0;c<6;c++)g+=`<circle cx="${cw*(c+.5)/6}" cy="${ch*(r+.5)/5}" r="${Math.min(cw/14,ch/12)}" fill="#fff"/>`;return g;},
 cu:(w,h)=>{let g='';for(let i=0;i<5;i++)g+=`<rect y="${h*i/5}" width="${w}" height="${h/5+.3}" fill="${i%2?'#fff':'#002a8f'}"/>`;g+=`<path d="M0 0 L${w*.43} ${h/2} L0 ${h}Z" fill="#cf142b"/>`+starP(w*.15,h/2,h*.17,'#fff');return g;},
 ve:(w,h)=>{let g=`<rect width="${w}" height="${h/3+.3}" fill="#ffcc00"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#00247d"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#cf142b"/>`;for(let i=0;i<8;i++){const a=Math.PI*(1.12-.24*i/7*3.1/1.0)/1;}
  for(let i=0;i<8;i++){const a=(200+i*(140/7))*Math.PI/180;g+=starP(w/2+Math.cos(a)*h*.27,h*.66+Math.sin(a)*h*.27,h*.045,'#fff');}return g;},
 ru:(w,h)=>`<rect width="${w}" height="${h/3+.3}" fill="#fff"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#0039a6"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#d52b1e"/>`,
 su:(w,h)=>`<rect width="${w}" height="${h}" fill="#cc0000"/>`+starP(w*.2,h*.14,h*.06,'none','#ffd700',h*.012)+`<g transform="translate(${w*.2},${h*.36}) scale(${h/100})" fill="#ffd700"><path d="M-9,-13 A14 14 0 1 0 12 6 L9 4 A11 11 0 1 1 -6 -11 Z"/><path d="M-12 10 L5 -7 L3 -9 L9 -13 L12 -10 L7 -5 L-10 12 Z"/></g>`,
 ua:(w,h)=>`<rect width="${w}" height="${h/2+.3}" fill="#0057b7"/><rect y="${h/2}" width="${w}" height="${h/2}" fill="#ffd700"/>`,
 ir:(w,h)=>`<rect width="${w}" height="${h/3+.3}" fill="#239f40"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#fff"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#da0000"/><path d="M${w/2} ${h*.37} C${w/2-h*.09} ${h*.43} ${w/2-h*.09} ${h*.57} ${w/2} ${h*.63} C${w/2+h*.09} ${h*.57} ${w/2+h*.09} ${h*.43} ${w/2} ${h*.37}Z M${w/2} ${h*.37} L${w/2} ${h*.63}" fill="none" stroke="#da0000" stroke-width="${h*.035}"/>`,
 sa:(w,h)=>`<rect width="${w}" height="${h}" fill="#006c35"/><path d="M${w*.24} ${h*.42} q${w*.06} ${-h*.12} ${w*.12} 0 t${w*.12} 0 t${w*.12} 0 t${w*.12} 0" fill="none" stroke="#fff" stroke-width="${h*.05}"/><path d="M${w*.26} ${h*.66} L${w*.72} ${h*.66} L${w*.76} ${h*.62}" fill="none" stroke="#fff" stroke-width="${h*.04}"/>`,
 qa:(w,h)=>{let d=`M0 0 L${w*.3} 0`;for(let i=0;i<9;i++){d+=` L${w*.4} ${h*(i+.5)/9} L${w*.3} ${h*(i+1)/9}`;}return `<rect width="${w}" height="${h}" fill="#8a1538"/><path d="${d} L0 ${h}Z" fill="#fff"/>`;},
 ae:(w,h)=>`<rect width="${w}" height="${h/3+.3}" fill="#00732f"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#fff"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#000"/><rect width="${w*.25}" height="${h}" fill="#ff0000"/>`,
 kw:(w,h)=>`<rect width="${w}" height="${h/3+.3}" fill="#007a3d"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#fff"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#ce1126"/><path d="M0 0 L${w*.25} ${h/3} L${w*.25} ${2*h/3} L0 ${h}Z" fill="#000"/>`,
 jo:(w,h)=>`<rect width="${w}" height="${h/3+.3}" fill="#000"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#fff"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#007a3d"/><path d="M0 0 L${w*.5} ${h/2} L0 ${h}Z" fill="#ce1126"/>`+starP(w*.33,h/2,h*.13,'#fff'),
 gb:(w,h)=>`<rect width="${w}" height="${h}" fill="#012169"/><path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="#fff" stroke-width="${h*.2}"/><path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="#c8102e" stroke-width="${h*.07}"/><path d="M${w/2} 0V${h}M0 ${h/2}H${w}" stroke="#fff" stroke-width="${h*.33}"/><path d="M${w/2} 0V${h}M0 ${h/2}H${w}" stroke="#c8102e" stroke-width="${h*.2}"/>`,
 fr:(w,h)=>`<rect width="${w/3+.3}" height="${h}" fill="#0055a4"/><rect x="${w/3}" width="${w/3+.3}" height="${h}" fill="#fff"/><rect x="${2*w/3}" width="${w/3}" height="${h}" fill="#ef4135"/>`,
 nl:(w,h)=>`<rect width="${w}" height="${h/3+.3}" fill="#ae1c28"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#fff"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#21468b"/>`,
 ph:(w,h)=>{let g=`<rect width="${w}" height="${h/2+.3}" fill="#0038a8"/><rect y="${h/2}" width="${w}" height="${h/2}" fill="#ce1126"/><path d="M0 0 L${h*.866} ${h/2} L0 ${h}Z" fill="#fff"/><circle cx="${h*.3}" cy="${h/2}" r="${h*.1}" fill="#fcd116"/>`;for(let i=0;i<8;i++){const a=i*Math.PI/4;g+=`<line x1="${h*.3}" y1="${h/2}" x2="${h*.3+Math.cos(a)*h*.17}" y2="${h/2+Math.sin(a)*h*.17}" stroke="#fcd116" stroke-width="${h*.025}"/>`;}[[.09,.13],[.09,.87],[.72,.5]].forEach(([x,y])=>g+=starP(h*x,h*y,h*.045,'#fcd116'));return g;},
 au:(w,h)=>`<rect width="${w}" height="${h}" fill="#012169"/><svg width="${w/2}" height="${h/2}" viewBox="0 0 ${w} ${h}">${FL.gb(w,h)}</svg>`+starP(w*.25,h*.75,h*.11,'#fff')+[[.75,.2],[.62,.47],[.88,.4],[.75,.82]].map(([x,y])=>starP(w*x,h*y,h*.06,'#fff')).join(''),
 jp:(w,h)=>`<rect width="${w}" height="${h}" fill="#fff"/><circle cx="${w/2}" cy="${h/2}" r="${h*.3}" fill="#bc002d"/>`,
 mx:(w,h)=>`<rect width="${w/3+.3}" height="${h}" fill="#006847"/><rect x="${w/3}" width="${w/3+.3}" height="${h}" fill="#fff"/><rect x="${2*w/3}" width="${w/3}" height="${h}" fill="#ce1126"/><circle cx="${w/2}" cy="${h/2}" r="${h*.14}" fill="#8c5a2b" opacity=".85"/>`};
function starP(cx,cy,r,fill,stroke='none',sw=0){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.4:r;d+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(2)+' '+(cy+Math.sin(a)*rr).toFixed(2);}return `<path d="${d}Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;}
function flagCirc(x,y,r,code,e){if(e<=0)return '';const s=back(clamp(e/.35,0,1));const i=uid('fc');const w=r*3.1,h=r*2.1;
 return `<g transform="translate(${x},${y}) scale(${s})"><circle r="${r+8}" fill="#000" opacity=".45" filter="url(#bl6)"/><clipPath id="${i}"><circle r="${r}"/></clipPath><g clip-path="url(#${i})"><g transform="translate(${-w/2},${-h/2})">${code==='su'?`<rect width="${w}" height="${h}" fill="#cc0000"/>`+starP(w/2,h*.2,h*.07,'none','#ffd700',h*.015)+`<g transform="translate(${w/2},${h*.58}) scale(${h/52})" fill="#ffd700"><path d="M-9,-13 A14 14 0 1 0 12 6 L9 4 A11 11 0 1 1 -6 -11 Z"/><path d="M-12 10 L5 -7 L3 -9 L9 -13 L12 -10 L7 -5 L-10 12 Z"/></g>`:FL[code](w,h)}</g></g><circle r="${r}" fill="none" stroke="#fff" stroke-width="${Math.max(4,r*.1)}"/></g>`;}
// ---- efectos
function burstV(x,y,e,col='#ffd60a',R=90){if(e<=0||e>=1)return '';const r=R*(.3+.7*ease(e)),o=1-e;let g=`<g opacity="${o}"><circle cx="${x}" cy="${y}" r="${r*1.3}" fill="${col}" opacity=".25" filter="url(#bl14)"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="#fff" opacity=".85"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="6"/>`;for(let i=0;i<12;i++){const a=i*Math.PI/6;g+=`<line x1="${x+Math.cos(a)*r*.6}" y1="${y+Math.sin(a)*r*.6}" x2="${x+Math.cos(a)*r*1.25}" y2="${y+Math.sin(a)*r*1.25}" stroke="#fff" stroke-width="3"/>`;}return g+`</g>`;}
const bez=(A,M,B,N=80)=>{const r=[];for(let i=0;i<=N;i++){const q=i/N;r.push([(1-q)*(1-q)*A[0]+2*(1-q)*q*M[0]+q*q*B[0],(1-q)*(1-q)*A[1]+2*(1-q)*q*M[1]+q*q*B[1]]);}return r;};
function trailV(pts,u,col,w=6,dash='',glow=1){if(u<=0)return '';const n=pts.length-1,m=Math.max(1,Math.round(u*n));const d='M'+pts.slice(0,m+1).map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');
 return (glow?`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w*2.6}" opacity=".35" filter="url(#bl6)" stroke-linecap="round"/>`:'')+`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:''}/>`;}
const headOf=(pts,u)=>{const n=pts.length-1,i=clamp(Math.round(u*n),1,n);const a=pts[i-1],b=pts[i];return [b,Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI];};
const vignette=()=>`<rect width="${Wd}" height="${Hd}" fill="url(#vg)"/>`;
// ---- marco de render
let _render=null;function setScene(fn){_render=fn;}
function tmap(t){const M=window.TMAP;if(!M)return t;if(t<=M[0][0])return M[0][1]+(t-M[0][0]);for(let i=1;i<M.length;i++)if(t<=M[i][0]){const a=M[i-1],b=M[i];return a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0]);}const z=M[M.length-1];return z[1]+(t-z[0]);}
// ---- clips 3D (iframe con escena three.js): visibles entre t0 y t1, tiempo propio f(t-t0)
const CLIPS=[];function clip3d(src,t0,t1,f=x=>x){const fr=document.createElement('iframe');fr.src=src;fr.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;border:0;visibility:hidden';document.body.insertBefore(fr,document.body.firstChild);CLIPS.push({fr,t0,t1,f});}
function render(t){_uid=0;window.RAW=t;t=tmap(t);const cdiv=document.getElementById('c');cdiv.style.cssText='position:absolute;left:0;top:0;z-index:1';
 CLIPS.forEach(k=>{const on=t>=k.t0&&t<k.t1;k.fr.style.visibility=on?'visible':'hidden';if(on&&k.fr.contentWindow.render)k.fr.contentWindow.render(k.f(t-k.t0));});
 const body=_render(t);document.getElementById('c').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${Wd}" height="${Hd}" viewBox="0 0 ${Wd} ${Hd}">${baseDefs()}${body}</svg>`;}
window.READY=false;
function whenReady(imgs){Promise.all(imgs.map(s=>new Promise(r=>{const i=new Image();i.onload=r;i.onerror=r;i.src=s;})).concat(CLIPS.map(k=>new Promise(r=>{const w=()=>{try{if(k.fr.contentWindow.READY)return r();}catch(e){}setTimeout(w,100);};w();})))).then(()=>document.fonts.ready).then(()=>{render(0);window.READY=true;});}

// ---- estilo del canal: satelite azul (mar oscuro, tierra clara con relieve)
let _land=null;function landPath(lon0=-180,lat0=-90,lon1=180,lat1=90){if(_land)return _land;const fs=FEAT.filter(f=>{const b=d3.geoBounds(f);if(b[0][0]>b[1][0])return b[1][1]>=lat0&&b[0][1]<=lat1;return b[1][0]>=lon0&&b[0][0]<=lon1&&b[1][1]>=lat0&&b[0][1]<=lat1;});_land=fs.map(f=>path(f)).join(' ');return _land;}
function styledMap(k,o=1){const m=MAPS[k];if(!m.land)m.land=landPath(...m.ll);return `<g opacity="${o}"><defs><clipPath id="land_${k}"><path d="${m.land}"/></clipPath></defs>${mapImg(k,1,'filter="url(#duo)"')}<g clip-path="url(#land_${k})">${mapImg(k,1,'filter="url(#duoL)"')}</g></g>`;}
// ---- foto real en un cuadro (marco blanco, sombra, pie de foto y credito)
function photoCard(x,y,w,h,href,e,rot=-3,caption='',credit=''){if(e<=0)return '';const k=back(clamp(e/.4,0,1));const id=uid('ph');const cap=caption?46:0;
 return `<g transform="translate(${x},${y}) rotate(${rot*(2-k)}) scale(${k})" opacity="${clamp(e/.15,0,1)}"><rect x="${-w/2-14}" y="${-h/2-14}" width="${w+28}" height="${h+28+cap}" fill="#000" opacity=".55" filter="url(#bl14)" transform="translate(8,14)"/><rect x="${-w/2-14}" y="${-h/2-14}" width="${w+28}" height="${h+28+cap}" fill="#f4f4f0"/><clipPath id="${id}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}"/></clipPath><image href="${href}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`+
 (caption?`<text y="${h/2+38}" text-anchor="middle" ${FF} font-size="28" fill="#111">${caption}</text>`:'')+(credit?`<text x="${w/2-4}" y="${h/2-10}" text-anchor="end" font-family="Montserrat" font-weight="800" font-size="16" fill="#fff" stroke="#000" stroke-width="3" paint-order="stroke" opacity=".85">${credit}</text>`:'')+`</g>`;}
// ---- contexto del Golfo: bordes neon de los paises + nombres (para que se sepa donde esta cada cosa)
const GULFC=[['Iran','IRÁN','#ff3b4a',[54.5,32.6]],['Saudi Arabia','ARABIA SAUDITA','#3de0ff',[45.2,24.2]],['Iraq','IRAK','#c8d6ea',[43.6,33.0]],['Kuwait','KUWAIT','#3de0ff',[47.5,29.5]],['Qatar','CATAR','#3de0ff',[51.2,25.0]],['Bahrain','BARÉIN','#3de0ff',[50.55,26.05]],['United Arab Emirates','EMIRATOS','#3de0ff',[54.3,23.5]],['Oman','OMÁN','#c8d6ea',[56.8,21.2]],['Jordan','JORDANIA','#3de0ff',[36.6,30.8]]];
function gulfBorders(t,t0,o=1){if(o<=0)return '';const u=ease(clamp((t-t0)/1.0,0,1));return GULFC.map(([n,,c])=>traceV(CP(n),c,u,o*.85,.05)).join('');}
function gulfLabels(S,t,t0,o=1,skip=[]){if(o<=0)return '';let g='';GULFC.forEach(([n,lab,c,p],i)=>{if(skip.includes(n))return;const q=S(p);if(q[0]<-150||q[0]>1230||q[1]<520||q[1]>1380)return;const e=t-t0-.5-i*.06;if(e<=0)return;const fs=lab.length>9?30:34;const tw=lab.length*(fs*.72+3);q[0]=clamp(q[0],tw/2+24,1080-tw/2-24);
 g+=`<text x="${q[0]}" y="${q[1]}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="${fs}" letter-spacing="3" fill="${c}" stroke="#000" stroke-width="7" paint-order="stroke" opacity="${o*clamp(e/.3,0,1)}">${lab}</text>`;});return g;}

// sub-poligonos de un pais (islas) filtrados por sus limites [[w,s],[e,n]]
function subPath(name,test){const g=byName[name].geometry;const polys=g.type==='MultiPolygon'?g.coordinates:[g.coordinates];return polys.filter(p=>test(d3.geoBounds({type:'Polygon',coordinates:p}))).map(p=>path({type:'Polygon',coordinates:p})).join(' ');}
// ---- relampago: chispas electricas que recorren un borde (pathLength normalizado)
function zapV(d,col,t,o=1,n=6,len=.035,speed=.05,seed=0,z=1){if(o<=0)return '';const f=Math.floor(t*24)+seed;const id='zp'+f+'_'+seed;
 const fl=.7+.3*Math.abs(Math.sin(f*12.9898+seed*7.1)*43758.5453%1);const off=-(t*speed+seed*.13)%1;
 const dash=`${len} ${1/n-len}`;
 return `<defs><filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="${f%97}"/><feDisplacementMap in="SourceGraphic" scale="${9/z}" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`+
 `<g opacity="${o*fl}" filter="url(#${id})"><path d="${d}" fill="none" stroke="${col}" stroke-width="${16/z}" opacity=".6" filter="url(#neon)" pathLength="1" stroke-dasharray="${dash}" stroke-dashoffset="${off}" stroke-linecap="round"/>`+
 `<path d="${d}" fill="none" stroke="#fff" stroke-width="${3.5/z}" pathLength="1" stroke-dasharray="${dash}" stroke-dashoffset="${off}" stroke-linecap="round"/></g>`;}
// ---- banderas Medio Oriente (2): Israel, Iran del Sha (leon y sol), Egipto, Siria, Irak (1963-91), Libano
Object.assign(FL,{
 il:(w,h)=>{const r=h*.2,cx=w/2,cy=h/2,tri=(a)=>{let d='';for(let i=0;i<3;i++){const q=a+i*2*Math.PI/3;d+=(i?'L':'M')+(cx+Math.cos(q)*r).toFixed(2)+' '+(cy+Math.sin(q)*r).toFixed(2);}return d+'Z';};
  return `<rect width="${w}" height="${h}" fill="#fff"/><rect y="${h*.1}" width="${w}" height="${h*.15}" fill="#0038b8"/><rect y="${h*.75}" width="${w}" height="${h*.15}" fill="#0038b8"/><path d="${tri(-Math.PI/2)} ${tri(Math.PI/2)}" fill="none" stroke="#0038b8" stroke-width="${h*.035}" stroke-linejoin="miter"/>`;},
 irs:(w,h)=>{const cx=w/2,cy=h/2,s=h/100;let g=`<rect width="${w}" height="${h/3+.3}" fill="#239f40"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#fff"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#da0000"/>`;
  g+=`<g transform="translate(${cx},${cy}) scale(${s})" fill="#c9a227">`;for(let i=0;i<16;i++){const a=i*Math.PI/8;g+=`<line x1="${8+Math.cos(a)*7}" y1="${-9+Math.sin(a)*7}" x2="${8+Math.cos(a)*12}" y2="${-9+Math.sin(a)*12}" stroke="#c9a227" stroke-width="1.6"/>`;}
  g+=`<circle cx="8" cy="-9" r="6.5"/><path d="M-17 9 Q-18 1 -12 -1 L-4 -2 Q0 -8 6 -6 Q9 -3 7 1 L10 9 L7 9 L4 3 L-2 4 L-6 9 L-9 9 L-8 3 Q-12 4 -13 9Z"/><path d="M-17 2 Q-24 -2 -21 -8" fill="none" stroke="#c9a227" stroke-width="2"/><path d="M12 -12 L18 -20" stroke="#c9a227" stroke-width="2"/></g>`;return g;},
 eg:(w,h)=>`<rect width="${w}" height="${h/3+.3}" fill="#ce1126"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#fff"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#000"/><path d="M${w/2} ${h*.38} L${w/2+h*.08} ${h*.46} L${w/2+h*.06} ${h*.62} L${w/2-h*.06} ${h*.62} L${w/2-h*.08} ${h*.46}Z" fill="#c09300"/>`,
 sy:(w,h)=>`<rect width="${w}" height="${h/3+.3}" fill="#007a3d"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#fff"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#000"/>`+[.3,.5,.7].map(x=>starP(w*x,h/2,h*.12,'#ce1126')).join(''),
 iq:(w,h)=>`<rect width="${w}" height="${h/3+.3}" fill="#ce1126"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#fff"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#000"/>`+[.3,.5,.7].map(x=>starP(w*x,h/2,h*.12,'#007a3d')).join(''),
 lb:(w,h)=>`<rect width="${w}" height="${h}" fill="#ed1c24"/><rect y="${h/4}" width="${w}" height="${h/2}" fill="#fff"/><path d="M${w/2} ${h*.3} L${w/2+h*.17} ${h*.62} L${w/2+h*.03} ${h*.62} L${w/2+h*.03} ${h*.7} L${w/2-h*.03} ${h*.7} L${w/2-h*.03} ${h*.62} L${w/2-h*.17} ${h*.62}Z" fill="#00a651"/>`});
// ---- bandera pintada sobre un pais (dentro de camT): cubre el pais sin deformarse
const _fb={};function flagFill(name,code,o=1,d){if(o<=0)return '';const b=_fb[name]||(_fb[name]=path.bounds(byName[name]));const id=uid('ff');const x=b[0][0],y=b[0][1],w=b[1][0]-x,h=b[1][1]-y;
 return `<defs><clipPath id="${id}"><path d="${d||CP(name)}"/></clipPath></defs><g clip-path="url(#${id})" opacity="${o}"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" overflow="hidden">${FL[code](300,200)}</svg></g>`;}
// ---- ruta suave por puntos lon/lat (Catmull-Rom) en pantalla, N puntos por tramo
function routeS(S,LL,N=12){const p=LL.map(S),r=[];for(let i=0;i<p.length-1;i++){const p0=p[Math.max(0,i-1)],p1=p[i],p2=p[i+1],p3=p[Math.min(p.length-1,i+2)];for(let k=0;k<N;k++){const q=k/N,q2=q*q,q3=q2*q;r.push([0,1].map(j=>.5*((2*p1[j])+(-p0[j]+p2[j])*q+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*q2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*q3)));}}r.push(p[p.length-1]);return r;}
FL.ps=(w,h)=>`<rect width="${w}" height="${h/3+.3}" fill="#000"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#fff"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#007a3d"/><path d="M0 0 L${w*.42} ${h/2} L0 ${h}Z" fill="#ce1126"/>`;
// Canada 1944 (Red Ensign) y marcador neutro aleman (gris, sin simbolos)
FL.ca=(w,h)=>`<rect width="${w}" height="${h}" fill="#c8102e"/><svg width="${w/2}" height="${h/2}" viewBox="0 0 ${w} ${h}">${FL.gb(w,h)}</svg><g transform="translate(${w*.74},${h*.56})"><path d="M${-h*.16} ${-h*.2} H${h*.16} V${h*.06} Q${h*.16} ${h*.22} 0 ${h*.28} Q${-h*.16} ${h*.22} ${-h*.16} ${h*.06}Z" fill="#f4f0e0" stroke="#7a5c00" stroke-width="${h*.02}"/><rect x="${-h*.16}" y="${-h*.2}" width="${h*.32}" height="${h*.1}" fill="#1e5bff"/><path d="M0 ${-h*.04} l${h*.06} ${h*.1} h${-h*.12}Z" fill="#c8102e"/></g>`;
FL.de=(w,h)=>`<rect width="${w}" height="${h}" fill="#4a4d52"/><rect x="${w*.06}" y="${h*.1}" width="${w*.88}" height="${h*.8}" fill="none" stroke="#9aa0a6" stroke-width="${h*.08}"/>`;
// bandera historica de Alemania 1935-1945 (solo para mapas de la 2a GM, decision del usuario)
FL.dn=(w,h)=>{const r=h*.3,u=r/2.9;const sw=`M${-u/2} ${-2.5*u}h${u}v${2*u}h${2*u}v${-2*u}h${-1.5*u}v${-u}h${1.5*u}z`;const arm=a=>`<path transform="rotate(${a})" d="M${-u/2} ${-2.5*u}h${u}v${2.5*u}h${-u}zM${u/2} ${-2.5*u}h${2*u}v${u}h${-2*u}z"/>`;
 return `<rect width="${w}" height="${h}" fill="#d0021b"/><circle cx="${w/2}" cy="${h/2}" r="${h*.36}" fill="#fff"/><g transform="translate(${w/2},${h/2}) rotate(45)" fill="#111">${[0,90,180,270].map(arm).join('')}</g>`;};
