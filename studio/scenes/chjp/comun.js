// ===== Serie CHINA y JAPON (vertical 1080x1920): mapa satelital de Asia oriental, paises en colores claros
regMap('asia','assets/easia_day.jpg',[70,72],[160,-10]);
const sh=(x,y,txt,fs,o,an='middle',w=800,col='#fff',ls=2)=>o<=0?'':`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" letter-spacing="${ls}" fill="#000" opacity="${.7*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" letter-spacing="${ls}" fill="${col}" opacity="${o}">${txt}</text>`;
const head=(pts,u,col,s=1)=>{if(u<=0)return '';const [p,a]=headOf(pts,u);return `<path transform="translate(${p[0]},${p[1]}) rotate(${a}) scale(${s})" d="M18 0 L-14 -16 L-7 0 L-14 16Z" fill="${col}" stroke="#111" stroke-width="2"/>`;};
const BDN=['China','Japan','North Korea','South Korea','Taiwan','Mongolia','Russia','Vietnam','Laos','Myanmar','Philippines','Kazakhstan','India','Nepal','Bhutan','Bangladesh','Thailand','Cambodia','Kyrgyzstan','Tajikistan','Pakistan','Afghanistan'].filter(n=>byName[n]);
const BD=BDN.map(n=>CP(n)).join(' ');
const CCOL={China:'#ff8a80',Japan:'#fff5f5','North Korea':'#a5d6a7','South Korea':'#a5d6a7',Taiwan:'#fff176',Mongolia:'#e6ee9c',Russia:'#b0bec5',Vietnam:'#ce93d8',Laos:'#80cbc4',Myanmar:'#ffcc80',Philippines:'#81d4fa',Thailand:'#bcaaa4',Kazakhstan:'#e6ee9c',India:'#ffe0b2'};
const CFILL=Object.keys(CCOL).filter(n=>byName[n]).map(n=>`<path d="${CP(n)}" fill="${CCOL[n]}"/>`).join('');
// mapa base: satelite + mar azulado + paises en colores claros + bordes blancos
function baseAsia(z,fo=.38){let M=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`+mapImg('asia',1,'style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"');
 const m=MAPS.asia;if(!m.land)m.land=landPath(...m.ll);
 M+=`<defs><clipPath id="seaA"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${m.w} v${m.h} h${-m.w}Z ${m.land}"/></clipPath></defs><rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaA)"/>`;
 M+=`<g opacity="${fo}">${CFILL}</g><path d="${BD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${BD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;return M;}
// bandera de la dinastia Qing (amarilla con dragon azul y perla roja), simplificada
FL.qing=(w,h)=>`<rect width="${w}" height="${h}" fill="#f6c800"/><path d="M${w*.2} ${h*.7} C${w*.35} ${h*.3} ${w*.5} ${h*.85} ${w*.65} ${h*.45} S${w*.85} ${h*.55} ${w*.88} ${h*.35}" fill="none" stroke="#1d4fa3" stroke-width="${h*.12}" stroke-linecap="round"/><circle cx="${w*.18}" cy="${h*.25}" r="${h*.12}" fill="#d52b1e"/>`;
FL.cn=(w,h)=>{const s=h/20;let g=`<rect width="${w}" height="${h}" fill="#de2910"/>`;const st=(cx,cy,r,a=0)=>{let p='';for(let i=0;i<10;i++){const rr=i%2?r*.38:r,an=a-Math.PI/2+i*Math.PI/5;p+=(i?'L':'M')+(cx+rr*Math.cos(an)).toFixed(2)+' '+(cy+rr*Math.sin(an)).toFixed(2);}return `<path d="${p}Z" fill="#ffde00"/>`;};
 g+=st(5*s,5*s,3*s);[[10,2],[12,4],[12,7],[10,9]].forEach(([x,y])=>g+=st(x*s,y*s,1*s,.4));return g;};
// buque de guerra de acero de fines del siglo XIX visto desde arriba (casco gris, 2 chimeneas, torres), bandera en popa
function ironTop(x,y,len,ang=0,o={}){const L=200,B=30,s=len/L,id=uid('ir');const hc=o.hull||'#6f7378',dk=o.deck||'#a89a80';
 const hull=`M0 ${-B/2+4} Q2 ${-B/2} 14 ${-B/2} L140 ${-B/2} Q185 ${-B/2+3} 200 0 Q185 ${B/2-3} 140 ${B/2} L14 ${B/2} Q2 ${B/2} 0 ${B/2-4}Z`;
 let g=`<path d="M8 ${-B/2+5} L-180 ${-B*1.6} L-180 ${B*1.6} L8 ${B/2-5}Z" fill="#fff" opacity=".12" filter="url(#bl6)"/><path d="M196 -3 L120 ${-B*1.0} M196 3 L120 ${B*1.0}" stroke="#fff" stroke-width="3" opacity=".45"/>`;
 g+=`<path d="${hull}" fill="#000" opacity=".35" transform="translate(4,6)" filter="url(#bl6)"/><path d="${hull}" fill="${hc}" stroke="#2b2d30" stroke-width="2"/>`;
 g+=`<path d="M10 ${-B/2+4} L140 ${-B/2+4} Q180 -6 192 0 Q180 6 140 ${B/2-4} L10 ${B/2-4}Z" fill="${dk}"/>`;
 for(let i=0;i<14;i++)g+=`<line x1="${16+i*12}" y1="${-B/2+5}" x2="${16+i*12}" y2="${B/2-5}" stroke="#7d705a" stroke-width=".8" opacity=".6"/>`;
 const tur=(cx,dir)=>`<circle cx="${cx}" cy="0" r="10" fill="#55595e" stroke="#222" stroke-width="1.5"/><rect x="${dir>0?cx:cx-26}" y="-2.5" width="26" height="2.2" fill="#2a2a2a"/><rect x="${dir>0?cx:cx-26}" y=".8" width="26" height="2.2" fill="#2a2a2a"/>`;
 g+=tur(160,1)+tur(36,-1);
 g+=`<rect x="78" y="-11" width="56" height="22" rx="3" fill="#8e9297" stroke="#333" stroke-width="1.2"/><rect x="118" y="-8" width="14" height="16" fill="#cfd2d4" stroke="#333" stroke-width="1"/>`;
 g+=`<ellipse cx="96" cy="0" rx="7" ry="6" fill="#2b2b2b"/><ellipse cx="96" cy="0" rx="4" ry="3.4" fill="#111"/><ellipse cx="82" cy="0" rx="7" ry="6" fill="#2b2b2b"/><ellipse cx="82" cy="0" rx="4" ry="3.4" fill="#111"/>`;
 g+=`<circle cx="66" cy="0" r="2.6" fill="#3a2f22"/><circle cx="140" cy="0" r="2.6" fill="#3a2f22"/><line x1="66" y1="-12" x2="66" y2="12" stroke="#3a2f22" stroke-width="1.4"/><line x1="140" y1="-12" x2="140" y2="12" stroke="#3a2f22" stroke-width="1.4"/>`;
 for(let i=0;i<4;i++)g+=`<rect x="${52+i*22}" y="${-B/2+1}" width="7" height="4" fill="#333"/><rect x="${52+i*22}" y="${B/2-5}" width="7" height="4" fill="#333"/>`;
 if(o.smoke!==0)for(let i=0;i<6;i++){const k=((i/6)+(o.t||0)*.35)%1;g+=`<circle cx="${89-k*90}" cy="${(i%2?1:-1)*k*8}" r="${5+k*12}" fill="#555" opacity="${.45*(1-k)}" filter="url(#bl6)"/>`;}
 if(o.flag&&FL[o.flag]){const wv=Math.sin((o.t||0)*9)*2;g+=`<line x1="4" y1="0" x2="-4" y2="0" stroke="#222" stroke-width="2"/><g transform="translate(-30,${-10+wv*.3})"><g transform="scale(1.3)">${`<svg width="20" height="13" viewBox="0 0 20 13" overflow="visible"><path d="M0 0 Q5 ${wv} 10 0 T20 0 L20 13 Q15 ${13+wv} 10 13 T0 13Z" fill="#000" opacity=".25" transform="translate(1,2)"/>${FL[o.flag](20,13)}</svg>`}</g></g>`;}
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s}) translate(-100,0)" opacity="${o.op==null?1:o.op}">${g}</g>`;}
// insignia circular dorada con un caracter chino + rotulo
function glyph(x,y,ch,lab,e,s=1){if(e<=0)return '';const k=back(clamp(e/.4,0,1))*s;const a=clamp(e/.2,0,1);
 return `<g transform="translate(${x},${y}) scale(${k})" opacity="${a}"><circle r="62" fill="#000" opacity=".4" filter="url(#bl6)" transform="translate(3,6)"/><circle r="56" fill="#fff8e1" stroke="#c99700" stroke-width="6"/><text y="24" text-anchor="middle" font-family="WenQuanYi Zen Hei" font-size="68" fill="#8b0000">${ch}</text></g>`+sh(x,y+100*s,lab,30,a,'middle',900,'#ffd60a',2);}
// guardacostas visto desde arriba (casco blanco con franja; China roja/azul, Japon azul), bandera en popa
function cgTop(x,y,len,ang=0,o={}){const L=180,B=26,s=len/L;const hull=`M0 ${-B/2+3} L6 ${-B/2} L120 ${-B/2} Q165 ${-B/2+2} 180 0 Q165 ${B/2-2} 120 ${B/2} L6 ${B/2} L0 ${B/2-3}Z`;
 let g=`<path d="M6 ${-B/2+4} L-170 ${-B*1.7} L-170 ${B*1.7} L6 ${B/2-4}Z" fill="#fff" opacity=".14" filter="url(#bl6)"/><path d="M176 -3 L110 ${-B} M176 3 L110 ${B}" stroke="#fff" stroke-width="3" opacity=".5"/>`;
 g+=`<path d="${hull}" fill="#000" opacity=".35" transform="translate(4,6)" filter="url(#bl6)"/><path d="${hull}" fill="#f4f5f6" stroke="#9aa0a6" stroke-width="1.5"/>`;
 const st=o.cn?[['#d52b1e',0],['#1d4fa3',7]]:[['#1d4fa3',0]];st.forEach(([c,dx])=>{g+=`<path d="M${128+dx} ${-B/2+1} L${136+dx} ${-B/2+1} L${120+dx} ${B/2-1} L${112+dx} ${B/2-1}Z" fill="${c}"/>`;});
 g+=`<rect x="40" y="-9" width="62" height="18" rx="3" fill="#e3e6e8" stroke="#8a9096" stroke-width="1.2"/><rect x="86" y="-7" width="14" height="14" fill="#2c3e50" opacity=".75"/><circle cx="60" cy="0" r="4" fill="#c9ced2" stroke="#777"/><rect x="18" y="-8" width="16" height="16" fill="#d7dbde" stroke="#8a9096"/><circle cx="150" cy="0" r="4.5" fill="#6b7075"/>`;
 if(o.flag&&FL[o.flag]){const wv=Math.sin((o.t||0)*9)*2;g+=`<g transform="translate(-26,${-8+wv*.3}) scale(1.2)"><svg width="20" height="13" viewBox="0 0 20 13" overflow="visible">${FL[o.flag](20,13)}</svg></g>`;}
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s}) translate(-90,0)" opacity="${o.op==null?1:o.op}">${g}</g>`;}
// zona recortada dentro de un pais (relleno con color, recortado por un poligono lon/lat)
function zoneFill(country,poly,col,o,id){if(o<=0)return '';const d='M'+poly.map(p=>P(p).join(' ')).join('L')+'Z';
 return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})"><path d="${CP(country)}" fill="${col}" opacity="${o}"/></g>`;}
// contador grande centrado
const bigNum=(y,txt,sub,e,col='#fff',fs=150)=>{if(e<=0)return '';const a=clamp(e/.3,0,1),k=back(clamp(e/.45,0,1));return `<g opacity="${a}" transform="translate(540,${y}) scale(${k})"><text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${fs}" fill="${col}" stroke="#000" stroke-width="${fs/7}" paint-order="stroke">${txt}</text><text y="${fs*.5}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${fs*.3}" fill="#ffd60a" stroke="#000" stroke-width="7" paint-order="stroke">${sub}</text></g>`;};
const bigTxt2=(y,l1,l2,e,fs=72)=>{if(e<=0)return '';const a=clamp(e/.3,0,1),k=back(clamp(e/.45,0,1));return `<g opacity="${a}" transform="translate(540,${y}) scale(${k})"><text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${fs}" fill="#fff" stroke="#000" stroke-width="${fs/7}" paint-order="stroke">${l1}</text><text y="${fs*1.2}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${fs}" fill="#ffd60a" stroke="#000" stroke-width="${fs/7}" paint-order="stroke">${l2}</text></g>`;};
const NAMES=[['CHINA',[110,34],54],['JAPÓN',[138.6,36.6],46],['COREA',[127.6,39.6],32],['MONGOLIA',[104,46],30],['RUSIA',[130,50],32],['TAIWÁN',[121,23.6],30],['MAR AMARILLO',[123.2,35.3],24],['OCÉANO PACÍFICO',[141,29],26],['MAR DE CHINA ORIENTAL',[125.5,29.2],22]];
function names(S,list,o){let g='';list.forEach(([n,ll,fs])=>{const q=S(ll);if(q[0]<(n.length>6?220:140)||q[0]>(n.length>6?860:940)||q[1]<200||q[1]>1800)return;g+=sh(q[0],q[1],n,fs,o*(n.startsWith('MAR')||n.startsWith('OCÉ')?.9:1),'middle',n.length>8?800:900);});return g;}
// ===== mejoras v2 =====
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
// temblor de camara: lista de [t0,amplitud]; decae en .5 s
function shakeW(g,t,L){let dx=0,dy=0;L.forEach(([t0,a])=>{const e=t-t0;if(e>0&&e<.5){const k=a*(1-e/.5);dx+=k*Math.sin(e*83);dy+=k*Math.cos(e*71);}});return dx||dy?`<g transform="translate(${dx.toFixed(1)},${dy.toFixed(1)})">${g}</g>`:g;}
// destello blanco corto
const flashV=(t,t0,o=.6,d=.3)=>{const e=t-t0;return e>0&&e<d?`<rect width="1080" height="1920" fill="#fff" opacity="${o*(1-e/d)}"/>`:'';};
// gancho: dos banderas que chocan + pregunta grande
function hookV(t,l1,l2,f1,f2,t1=1.7){if(t>t1+.35)return '';const out=1-clamp((t-t1)/.35,0,1);const u=ease(clamp(t/.45,0,1));
 let g=`<rect width="1080" height="1920" fill="#000" opacity="${.55*out}"/>`;
 const x1=-160+u*(400+160),x2=1240-u*(1240-680);
 g+=`<g opacity="${out}">${flagCirc(x1,1060,120,f1,1)}${flagCirc(x2,1060,120,f2,1)}</g>`;
 const e=t-.45;if(e>0){g+=burstV(540,1060,clamp(e/.5,0,1),'#ffd60a',220);
  const k=back(clamp(e/.35,0,1));g+=`<g opacity="${out*clamp(e/.15,0,1)}" transform="translate(540,700) scale(${k})"><text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="94" fill="#fff" stroke="#000" stroke-width="14" paint-order="stroke">${l1}</text><text y="112" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="94" fill="#ffd60a" stroke="#000" stroke-width="14" paint-order="stroke">${l2}</text></g>`;}
 return g+flashV(t,.45,.75,.3);}
// lupa circular con imagen satelital real; nace en (x0,y0) y crece hasta (cx,cy)
function lupaV(img,x0,y0,cx,cy,R,t,t0,t1,labels=[],cap=''){const o=winE(t,t0,t1,.45,.35);if(o<=0)return '';
 const k=ease(clamp((t-t0)/.6,0,1));const x=x0+(cx-x0)*k,y=y0+(cy-y0)*k,r=Math.max(1,R*k);const zm=1.6+.25*clamp((t-t0)/(t1-t0),0,1);const id=uid('lp');const W=2*R*zm;
 let g=`<line x1="${x0}" y1="${y0}" x2="${x}" y2="${y}" stroke="#ffd60a" stroke-width="4" opacity="${.8*o}"/><circle cx="${x0}" cy="${y0}" r="16" fill="none" stroke="#ffd60a" stroke-width="4" opacity="${o}"/>`;
 g+=`<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs><circle cx="${x}" cy="${y+10}" r="${r+14}" fill="#000" opacity="${.5*o}" filter="url(#bl6)"/>`;
 g+=`<g clip-path="url(#${id})" opacity="${o}"><rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" fill="#0b1a4a"/><image href="${img}" x="${x-W/2*k}" y="${y-W/2*k}" width="${W*k}" height="${W*k}" preserveAspectRatio="none"/>`;
 if(k>=1)labels.forEach(([fx,fy,txt,tl,side])=>{const a=clamp((t-tl)/.3,0,1);if(a<=0)return;const px=x+(fx-.5)*W,py=y+(fy-.5)*W;
  g+=`<circle cx="${px}" cy="${py}" r="${6+30*(1-a)}" fill="none" stroke="#ffd60a" stroke-width="4" opacity="${a}"/>`+sh(clamp(px,x-R+txt.length*13+60,x+R-txt.length*13-60),py+(side=='b'?110:-90),txt,36,a,'middle',900,'#fff',2);});
 g+=`</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ffd60a" stroke-width="8" opacity="${o}"/><circle cx="${x}" cy="${y}" r="${r+8}" fill="none" stroke="#000" stroke-width="3" opacity="${.5*o}"/>`;
 if(cap&&k>=1)g+=`<g opacity="${o}"><rect x="${cx-190}" y="${cy+R-26}" width="380" height="48" rx="24" fill="#ffd60a" stroke="#000" stroke-width="3"/><text x="${cx}" y="${cy+R+8}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="24" fill="#000" letter-spacing="2">${cap}</text></g>`;
 return g;}
// grabado historico en marco, con paneo lento (Ken Burns) y grano de pelicula
function printV(img,iw,ih,t,t0,t1,cy=930,pw=1000,ph=660,cap='',pan=[1,0]){const o=winE(t,t0,t1,.3,.3);if(o<=0)return '';const u=clamp((t-t0)/(t1-t0),0,1);
 const zm=1.04+.12*ease(u);const H=ph*zm,W=H*iw/ih;const sx=W-pw;const fx=pan[0]+(pan[1]-pan[0])*ease(u);const x0=540-pw/2,y0=cy-ph/2;const id=uid('pr');const k=.92+.08*ease(clamp((t-t0)/.4,0,1));
 let g=`<g opacity="${o}" transform="translate(540,${cy}) scale(${k}) translate(-540,${-cy})"><rect x="${x0-14}" y="${y0-14}" width="${pw+28}" height="${ph+28}" fill="#000" opacity=".6" filter="url(#bl6)" transform="translate(6,12)"/><rect x="${x0-12}" y="${y0-12}" width="${pw+24}" height="${ph+24}" fill="#efe4c8"/>`;
 g+=`<defs><clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${pw}" height="${ph}"/></clipPath><filter id="${id}n" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${Math.floor(t*24)%50}"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .35  0 0 0 .6 0"/></filter></defs>`;
 g+=`<g clip-path="url(#${id})"><image href="${img}" x="${x0-fx*sx}" y="${cy-H/2}" width="${W}" height="${H}" preserveAspectRatio="none" style="filter:sepia(.25) contrast(1.08)"/><rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" filter="url(#${id}n)" opacity=".22"/><rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" fill="none" stroke="#000" stroke-width="40" opacity=".25" filter="url(#bl6)"/></g>`;
 if(cap)g+=sh(540,y0+ph+64,cap,28,1,'middle',800,'#efe4c8',3);
 return g+'</g>';}
// fuego nocturno sobre una ciudad: resplandor, humo y brasas que suben
function fireV(x,y,t,o,sc=1){if(o<=0)return '';const fl=.8+.2*Math.sin(t*13)+.1*Math.sin(t*29);let g='';
 const gid=uid('fg');g+=`<defs><radialGradient id="${gid}"><stop offset="0" stop-color="#fff2b0" stop-opacity="1"/><stop offset=".18" stop-color="#ffb02e" stop-opacity=".9"/><stop offset=".45" stop-color="#ff4d00" stop-opacity=".45"/><stop offset="1" stop-color="#ff2a00" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${(300+20*Math.sin(t*7))*sc}" fill="url(#${gid})" opacity="${o*fl}" style="mix-blend-mode:screen"/>`;
 for(let i=0;i<7;i++){const a=rnd(i+20)*6.28,d=rnd(i+30)*70*sc;const f2=.6+.4*Math.sin(t*(11+i)+i);g+=`<circle cx="${x+Math.cos(a)*d}" cy="${y+Math.sin(a)*d*.6}" r="${(14+rnd(i)*16)*sc}" fill="url(#${gid})" opacity="${o*f2}"/>`;}
 for(let i=0;i<9;i++){const k=((t*.18+rnd(i))%1);g+=`<circle cx="${x+(rnd(i+9)-.5)*160*sc+k*120*sc}" cy="${y-k*520*sc}" r="${(30+k*110)*sc}" fill="#2a2a2a" opacity="${.42*o*(1-k)*Math.min(1,k*5)}" filter="url(#bl6)"/>`;}
 for(let i=0;i<46;i++){const sp=.25+rnd(i+40)*.35,k=((t*sp+rnd(i))%1);const ex=x+(rnd(i+70)-.5)*420*sc+Math.sin(t*2+i)*20+k*90*sc,ey=y+60*sc-k*760*sc;const fk=.55+.45*Math.sin(t*(9+i%5)+i);
  g+=`<circle cx="${ex}" cy="${ey}" r="${(2+rnd(i+5)*4)*sc}" fill="${i%3?'#ffb347':'#ffe9a8'}" opacity="${o*fk*(1-k)}"/>`;}
 return g;}
// salpicaduras de cañonazos alrededor de un punto
function splashV(x,y,t,t0,n=6,R=90){let g='';for(let i=0;i<n;i++){const e=t-t0-i*.22;if(e<0||e>.8)continue;const k=e/.8;const px=x+(rnd(i+3)-.5)*R*2,py=y+(rnd(i+8)-.5)*R*1.4;
 g+=`<circle cx="${px}" cy="${py}" r="${6+k*26}" fill="#fff" opacity="${.85*(1-k)}"/><circle cx="${px}" cy="${py}" r="${10+k*44}" fill="none" stroke="#fff" stroke-width="3" opacity="${.6*(1-k)}"/>`;}return g;}
