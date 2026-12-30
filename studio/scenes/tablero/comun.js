// TABLERO CONTRA CHINA - comun (vertical, core.js)
regMap('world','assets/world2_day.jpg',[-180,82],[180,-60]);
regMap('carib','assets/carib_day.jpg',[-100,45],[-55,0]);
regMap('me','assets/me2_day.jpg',[15,50],[75,0]);
regMap('asia','assets/easia_day.jpg',[70,72],[160,-10]);
FL.cn=(w,h)=>{const u=h/20;let g=`<rect width="${w}" height="${h}" fill="#de2910"/>`+starP(w/2-h*.2,h/2-h*.06,u*3.6,'#ffde00');[[10,2],[12,4],[12,7],[10,9]].forEach(([x,y])=>g+=starP(w/2-h*.2+(x-5)*u*1.25,h/2-h*.06+(y-5)*u*1.25,u*1.1,'#ffde00'));return g;};
FL.pa=(w,h)=>`<rect width="${w}" height="${h}" fill="#fff"/><rect x="${w/2}" width="${w/2}" height="${h/2}" fill="#d21034"/><rect y="${h/2}" width="${w/2}" height="${h/2}" fill="#005293"/>`+starP(w/4,h/4,h*.12,'#005293')+starP(w*3/4,h*3/4,h*.12,'#d21034');
FL.gl=(w,h)=>`<rect width="${w}" height="${h/2}" fill="#fff"/><rect y="${h/2}" width="${w}" height="${h/2}" fill="#d00c33"/><path d="M${w*.12} ${h/2} A${h/3} ${h/3} 0 0 1 ${w*.12+h*2/3} ${h/2}Z" fill="#d00c33"/><path d="M${w*.12} ${h/2} A${h/3} ${h/3} 0 0 0 ${w*.12+h*2/3} ${h/2}Z" fill="#fff"/>`;
FL.dk=(w,h)=>`<rect width="${w}" height="${h}" fill="#c8102e"/><rect x="${w*.32}" width="${h*.12}" height="${h}" fill="#fff"/><rect y="${h*.44}" width="${w}" height="${h*.12}" fill="#fff"/>`;
FL.nato=(w,h)=>`<rect width="${w}" height="${h}" fill="#004990"/><g transform="translate(${w/2},${h/2})"><circle r="${h*.2}" fill="none" stroke="#fff" stroke-width="${h*.03}"/><path d="M0 ${-h*.36} L${h*.06} ${-h*.06} L${h*.36} 0 L${h*.06} ${h*.06} L0 ${h*.36} L${-h*.06} ${h*.06} L${-h*.36} 0 L${-h*.06} ${-h*.06}Z" fill="#fff"/></g>`;
regMap('gl','assets/gl_day.jpg',[-95,84],[10,52]);regMap('meN','assets/me2_night.jpg',[15,50],[75,0]);
FL.tw=(w,h)=>{let g=`<rect width="${w}" height="${h}" fill="#fe0000"/><rect width="${w/2}" height="${h/2}" fill="#000095"/>`;const cx=w/4,cy=h/4,r=h*.15;for(let i=0;i<12;i++){const a=i*Math.PI/6;g+=`<path d="M${cx+Math.cos(a-.2)*r*.6} ${cy+Math.sin(a-.2)*r*.6} L${cx+Math.cos(a)*r} ${cy+Math.sin(a)*r} L${cx+Math.cos(a+.2)*r*.6} ${cy+Math.sin(a+.2)*r*.6}Z" fill="#fff"/>`;}return g+`<circle cx="${cx}" cy="${cy}" r="${r*.55}" fill="#fff" stroke="#000095" stroke-width="${r*.08}"/>`;};
// bordes de todos los paises (fino, blanco)
const MESH=path(topojson.mesh(WORLD,WORLD.objects.countries,(a,b)=>a!==b));
const COAST=path(topojson.mesh(WORLD,WORLD.objects.countries,(a,b)=>a===b));
const bordAll=(o=1)=>o<=0?'':`<path d="${MESH}" fill="none" stroke="#fff" stroke-opacity="${.55*o}" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`;
// mapa natural, un poco mas luminoso
const brt=`<filter id="brt" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="1.25" intercept=".02"/><feFuncG type="linear" slope="1.25" intercept=".02"/><feFuncB type="linear" slope="1.2" intercept=".03"/></feComponentTransfer><feColorMatrix type="saturate" values="1.15"/></filter>`;
const ocean=()=>`<defs><linearGradient id="ocg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2a52"/><stop offset=".5" stop-color="#0f2f5a"/><stop offset="1" stop-color="#0a1f40"/></linearGradient>${brt}</defs><rect width="${Wd}" height="${Hd}" fill="url(#ocg)"/>`;
const natMap=(k,o=1,dx=0)=>{if(o<=0)return '';const m=MAPS[k];
 // el mapamundi se funde con el oceano arriba y abajo (sin bordes duros)
 if(k=='world'){const id=uid('wf');return `<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".10" stop-color="#fff"/><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="${id}" maskUnits="userSpaceOnUse" x="${m.x+dx}" y="${m.y}" width="${m.w}" height="${m.h}"><rect x="${m.x+dx}" y="${m.y}" width="${m.w}" height="${m.h}" fill="url(#${id}g)"/></mask></defs><g mask="url(#${id})"><image href="${m.img}" x="${m.x+dx}" y="${m.y}" width="${m.w}" height="${m.h}" preserveAspectRatio="none" opacity="${o}" filter="url(#brt)"/></g>`;}
 return `<image href="${m.img}" x="${m.x+dx}" y="${m.y}" width="${m.w}" height="${m.h}" preserveAspectRatio="none" opacity="${o}" filter="url(#brt)"/>`;};
// pieza de ajedrez (peon) dorada con numero; col = color del borde
function pawnV(x,y,s,e,num,col='#ffd60a',blue=0){if(e<=0)return '';const k=back(clamp(e/.35,0,1));const id=uid('pw');const f1=blue?'#cfe3ff':'#fff2a8',f2=blue?'#2d6bd8':'#d79b00',f3=blue?'#123a7a':'#7a5200';
 return `<g transform="translate(${x},${y+(1-k)*-40}) scale(${s*k})"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f3}"/><stop offset=".35" stop-color="${f1}"/><stop offset=".7" stop-color="${f2}"/><stop offset="1" stop-color="${f3}"/></linearGradient></defs>
 <ellipse cx="6" cy="2" rx="30" ry="9" fill="#000" opacity=".45" filter="url(#bl6)"/>
 <path d="M-26 0 Q-26 -9 -18 -11 L-11 -13 Q-8 -30 -12 -40 L-15 -44 Q-15 -49 -9 -49 Q-12 -56 -12 -62 A12 12 0 1 1 12 -62 Q12 -56 9 -49 Q15 -49 15 -44 L12 -40 Q8 -30 11 -13 L18 -11 Q26 -9 26 0Z" fill="url(#${id})" stroke="${f3}" stroke-width="1.5"/>
 <ellipse cx="-4" cy="-66" rx="4" ry="6" fill="#fff" opacity=".55"/>
 ${num?`<g transform="translate(24,-60)"><circle r="15" fill="#000" stroke="${col}" stroke-width="3"/><text y="7" text-anchor="middle" ${FF} font-size="21" fill="${col}">${num}</text></g>`:''}</g>`;}
// pulso que late
const pulseV=(x,y,t,col='#ffd60a',R=60,o=1)=>{if(window.RAW!=null)t=window.RAW;let g='';for(let i=0;i<3;i++){const q=((t*.8+i/3)%1);g+=`<circle cx="${x}" cy="${y}" r="${R*q}" fill="none" stroke="${col}" stroke-width="${5*(1-q)}" opacity="${o*(1-q)}"/>`;}return g;};
// rotulo de pais (blanco con sombra)
const nameV=(x,y,txt,e,fs=40,col='#fff')=>{const w=txt.length*fs*.36+20;return tagV(clamp(x,w,Wd-w),y,[txt],e,fs,col);};
// barra oscura detras del texto superior
const topBand=(o,h=420,y=0)=>o<=0?'':`<defs><linearGradient id="tbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset=".75" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect y="${y}" width="${Wd}" height="${h}" fill="url(#tbg)" opacity="${o}"/>`;
// bandera estirada a la caja del pais (se ve la bandera completa)
const _fbS={};function flagFillS(name,code,o=1){if(o<=0)return '';const b=_fbS[name]||(_fbS[name]=path.bounds(byName[name]));const id=uid('fs');const x=b[0][0],y=b[0][1],w=b[1][0]-x,h=b[1][1]-y;
 return `<defs><clipPath id="${id}"><path d="${CP(name)}"/></clipPath></defs><g clip-path="url(#${id})" opacity="${o}"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 300 200" preserveAspectRatio="none">${FL[code](300,200)}</svg></g>`;}
// Hong Kong: rojo con flor blanca de cinco petalos
FL.hk=(w,h)=>{let g=`<rect width="${w}" height="${h}" fill="#de2910"/>`;const cx=w/2,cy=h/2,r=h*.3;for(let i=0;i<5;i++){const a=-90+i*72;g+=`<g transform="translate(${cx},${cy}) rotate(${a})"><path d="M0 0 C${r*.15} ${-r*.2} ${r*.9} ${-r*.35} ${r} ${-r*.05} C${r*.8} ${r*.25} ${r*.3} ${r*.2} 0 0Z" fill="#fff"/></g>`;}return g;};
// buque portacontenedores visto desde arriba (proa a la derecha)
function containerTop(x,y,len,ang=0,o={}){const s=len/250,R=rng(o.seed||9);const cols=['#c0392b','#2e6da4','#e6a91a','#3a7d44','#7f8c8d','#d35400','#8e44ad','#ecf0f1'];
 let g='';if(o.wake!==0){const wl=(o.wake||1)*200;g+=`<path d="M2 -12 L${-wl} -40 L${-wl} 40 L2 12Z" fill="#fff" opacity=".12" filter="url(#bl6)"/><path d="M246 -3 L150 -34 M246 3 L150 34" stroke="#fff" stroke-width="3" opacity=".35" filter="url(#bl2)"/>`;}
 g+=`<path d="M0 -15 L190 -17 Q235 -16 250 0 Q235 16 190 17 L0 15Z" fill="#2b2f36" stroke="#111" stroke-width="2"/><path d="M4 -13 L190 -15 Q228 -14 242 0 Q228 14 190 15 L4 13Z" fill="#5b2a22"/>`;
 g+=`<rect x="8" y="-12" width="22" height="24" rx="2" fill="#e8e8e8"/><rect x="12" y="-9" width="14" height="18" fill="#9aa4ad"/>`;
 for(let i=0;i<9;i++)for(let j=0;j<4;j++)g+=`<rect x="${36+i*19}" y="${-12+j*6}" width="17" height="5.4" fill="${cols[Math.floor(R()*cols.length)]}"/>`;
 g+=`<path d="M0 -15 L190 -17 Q235 -16 250 0" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/>`;
 if(o.flag){g+=`<g transform="translate(19,0) rotate(${-ang})"><rect x="-13" y="-9" width="26" height="18" fill="#000" opacity=".6"/><svg x="-11" y="-7" width="22" height="14" viewBox="0 0 300 200" preserveAspectRatio="none">${FL[o.flag](300,200)}</svg></g>`;}
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s}) translate(-125,0)" filter="url(#shd)">${g}</g>`;}
// ===== estilo PANTALLA DE INTELIGENCIA =====
const rnd=x=>{const s=Math.sin(x*127.1+311.7)*43758.5453;return s-Math.floor(s);};
function scramble(txt,e,dur){const n=txt.length,k=Math.floor(clamp(e/dur,0,1)*n);const A='ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&';
 let o='';for(let i=0;i<n;i++)o+=i<k||txt[i]==' '?txt[i]:A[Math.floor(rnd(i*7.1+Math.floor(e*24))*A.length)];return o;}
const hudDefs=`<filter id="hudf" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values=".35"/><feComponentTransfer><feFuncR type="linear" slope="1.05" intercept=".0"/><feFuncG type="linear" slope="1.1" intercept=".01"/><feFuncB type="linear" slope="1.25" intercept=".05"/></feComponentTransfer></filter><radialGradient id="hvg" cx=".5" cy=".5" r=".72"><stop offset=".5" stop-color="#1a0630" stop-opacity="0"/><stop offset="1" stop-color="#1a0630" stop-opacity=".8"/></radialGradient>`;
const hudMap=(k,o=1)=>{if(o<=0)return '';const m=MAPS[k];return `<defs>${hudDefs}</defs><image href="${m.img}" x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" preserveAspectRatio="none" opacity="${o}" filter="url(#hudf)"/>`;};
function hudFrame(t,o,lat,lon,zoom,fy=520,fh=1180){if(o<=0)return '';const fx=60,fw=960;let g=`<g opacity="${o}"><rect width="${Wd}" height="${Hd}" fill="url(#hvg)"/><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="none" stroke="rgba(200,230,255,.6)" stroke-width="2"/>`;
 [[fx,fy,1,1],[fx+fw,fy,-1,1],[fx,fy+fh,1,-1],[fx+fw,fy+fh,-1,-1]].forEach(([x,y,a,b])=>g+=`<path d="M${x},${y+b*50} V${y} H${x+a*50}" fill="none" stroke="#e6f4ff" stroke-width="6"/>`);
 g+=`<text x="${fx+10}" y="${fy-16}" font-family="monospace" font-size="22" fill="rgba(210,235,255,.85)">SAT-7 // ${lat.toFixed(4)}N ${Math.abs(lon).toFixed(4)}W // ZOOM ${zoom.toFixed(1)}x</text>`;
 g+=`<text x="${fx+fw-10}" y="${fy-16}" text-anchor="end" font-family="monospace" font-size="22" fill="rgba(255,120,170,.95)">${Math.floor(t*2)%2?'●':'○'} REC ${String(Math.floor(t*30)).padStart(5,'0')}</text>`;
 for(let col=0;col<2;col++)for(let r=0;r<12;r++){const v=Math.floor(rnd(r*13+col*101+Math.floor(t*8))*99999);g+=`<text x="${fx+fw-150+col*75}" y="${fy+60+r*34}" font-family="monospace" font-size="18" fill="rgba(200,230,255,${.2+.3*rnd(r+col*7)})">${String(v).padStart(5,'0')}</text>`;}
 for(let r=0;r<6;r++)g+=`<rect x="${fx+16}" y="${fy+fh-40-r*22}" width="${20+90*rnd(r+Math.floor(t*4))}" height="8" fill="rgba(200,230,255,.3)"/>`;
 const sy=fy+((t*.35)%1)*fh;g+=`<rect x="${fx}" y="${sy-30}" width="${fw}" height="30" fill="rgba(200,230,255,.07)"/><line x1="${fx}" y1="${sy}" x2="${fx+fw}" y2="${sy}" stroke="rgba(220,240,255,.35)" stroke-width="2"/>`;
 return g+`</g>`;}
// mira que se cierra sobre un punto
function reticle(x,y,e,col='#ff3a50'){if(e<=0)return '';const k=1-ease(clamp(e/.7,0,1));const r=46+120*k;let g=`<g opacity="${clamp(e/.2,0,1)}" transform="translate(${x},${y})"><circle r="${r}" fill="none" stroke="${col}" stroke-width="3"/>`;
 [0,90,180,270].forEach(a=>g+=`<line x1="0" y1="${-r-18}" x2="0" y2="${-r+14}" stroke="${col}" stroke-width="4" transform="rotate(${a})"/>`);return g+`<circle r="5" fill="${col}"/></g>`;}
// ficha de pieza fuera del pais: punto en el pais, linea guia, bandera en circulo, numero y nombre
function pieceTag(p,q,fl,num,name,e,fs=34,r=34){if(e<=0)return '';const k=ease(E(e,0,.6));const x=lerp(p[0],q[0],k),y=lerp(p[1],q[1],k);
 const w=name?name.length*fs*.72+30:0;const bx=clamp(q[0],r+w/2+40,Wd-w/2-20);
 let g=`<g opacity="${E(e,0,.25)}"><circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#fff" stroke="#000" stroke-width="2"/><line x1="${p[0]}" y1="${p[1]}" x2="${x}" y2="${y}" stroke="#fff" stroke-width="3" opacity=".85"/></g>`;
 if(k>=.99){g+=`<g transform="translate(${bx},${q[1]})">`;if(name)g+=`<rect x="${-w/2+r*.4}" y="${-fs*.75}" width="${w+r*.6}" height="${fs*1.5}" rx="${fs*.4}" fill="#000" fill-opacity=".72" stroke="#ffd60a" stroke-width="2.5"/><text x="${r*.7}" y="${fs*.36}" text-anchor="middle" ${FF} font-size="${fs}" fill="#fff">${name}</text>`;g+=`</g>`;
  g+=flagCirc(name?bx-w/2-r*.2:bx,q[1],r,fl,e-.55);
  if(num)g+=`<g transform="translate(${(name?bx-w/2-r*.2:bx)+r*.75},${q[1]-r*.8})" opacity="${E(e,.7,.9)}"><circle r="15" fill="#ffd60a" stroke="#000" stroke-width="2.5"/><text y="7" text-anchor="middle" ${FF} font-size="20" fill="#000">${num}</text></g>`;}
 return g;}

// F-35 visto desde arriba (imagen sacada del modelo 3D de hav_shots.js; morro a la derecha, len = largo en px)
function f35Top(x,y,len,ang=0,t=0){const w=len*1.12,h=w*.68,f=.8+.2*Math.sin((window.RAW??t)*47+x);return `<g transform="translate(${x},${y}) rotate(${ang})"><image href="assets/f35_top.png" x="${-w/2+len*.10}" y="${-h/2+len*.16}" width="${w}" height="${h}" opacity=".35" style="filter:brightness(0) blur(4px)"/><ellipse cx="${-len*.52}" cy="0" rx="${len*.13*f}" ry="${len*.035}" fill="#ffb35a" filter="url(#bl6)"/><ellipse cx="${-len*.48}" cy="0" rx="${len*.06*f}" ry="${len*.02}" fill="#fff1c8" filter="url(#bl2)"/><image href="assets/f35_top.png" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" style="filter:brightness(1.12)"/></g>`;}
// bandera de un pais recortada a una caja lon/lat (EE. UU. sin Alaska)
function flagBox(name,code,o,a,b){if(o<=0)return '';const id=uid('fb'),p=P(a),q=P(b);return `<defs><clipPath id="${id}"><path d="${CP(name)}"/></clipPath></defs><g clip-path="url(#${id})" opacity="${o}"><svg x="${p[0]}" y="${p[1]}" width="${q[0]-p[0]}" height="${q[1]-p[1]}" viewBox="0 0 300 200" preserveAspectRatio="none">${FL[code](300,200)}</svg></g>`;}
// etiqueta en pastilla oscura (se lee sobre hielo o nubes)
function pillV(x,y,l1,l2,e,col='#ffd60a',fs=32){if(e<=0)return '';const k=clamp(e/.25,0,1),w=Math.max(l1.length*fs*.74,(l2||'').length*fs*.6)+44,h=l2?fs*2.35:fs*1.6;return `<g opacity="${k}" transform="translate(${clamp(x,w/2+24,Wd-w/2-24)},${y+(1-k)*12})"><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${h}" rx="${fs*.4}" fill="#08101c" fill-opacity=".82" stroke="${col}" stroke-width="2.5"/><text y="${fs*.12}" text-anchor="middle" ${FF} font-size="${fs}" fill="#fff">${l1}</text>${l2?`<text y="${fs*1.02}" text-anchor="middle" ${FF} font-size="${fs*.76}" fill="${col}">${l2}</text>`:''}</g>`;}
