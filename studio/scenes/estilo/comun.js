// ===== Serie CHINA y JAPON (vertical 1080x1920): mapa satelital de Asia oriental, paises en colores claros
regMap('eur','assets/eurasia_day.jpg',[-12,78],[125,20]);regMap('ruse','assets/ruse_day.jpg',[95,78],[180,20]);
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
 const st=o.cn?[['#d52b1e',0],['#d52b1e',6]]:[['#1d4fa3',0]];st.forEach(([c,dx])=>{g+=`<path d="M${128+dx} ${-B/2+1} L${136+dx} ${-B/2+1} L${120+dx} ${B/2-1} L${112+dx} ${B/2-1}Z" fill="${c}"/>`;});
 g+=`<rect x="40" y="-9" width="62" height="18" rx="3" fill="#e3e6e8" stroke="#8a9096" stroke-width="1.2"/><rect x="86" y="-7" width="14" height="14" fill="#2c3e50" opacity=".75"/><circle cx="60" cy="0" r="4" fill="#c9ced2" stroke="#777"/><rect x="18" y="-8" width="16" height="16" fill="#d7dbde" stroke="#8a9096"/><circle cx="150" cy="0" r="4.5" fill="#6b7075"/>`;
 if(o.flag&&FL[o.flag])g+=flagBadge(70,0,o.flag,ang,40,27);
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
function shakeW(g,t,L){let dx=0,dy=0;L.forEach(([t0,a])=>{const e=t-t0;if(e>0&&e<.5){const k=a*(1-e/.5);dx+=k*Math.sin(e*83);dy+=k*Math.cos(e*71);}});if(!dx&&!dy)return g;const m=Math.max(Math.abs(dx),Math.abs(dy));const sc=1+(2*m+4)/1080;return `<g transform="translate(${(540+dx).toFixed(1)},${(960+dy).toFixed(1)}) scale(${sc.toFixed(4)}) translate(-540,-960)">${g}</g>`;}
// destello blanco corto
const flashV=(t,t0,o=.6,d=.3)=>{const e=t-t0;return e>0&&e<d?`<rect width="1080" height="1920" fill="#fff" opacity="${o*(1-e/d)}"/>`:'';};
// gancho: dos banderas que chocan + pregunta grande
function hookV(t,l1,l2,f1,f2,t1=1.7){if(t>t1+.35)return '';const out=1-clamp((t-t1)/.35,0,1);const u=ease(clamp(t/.45,0,1));
 let g=`<rect width="1080" height="1920" fill="#000" opacity="${.55*out}"/>`;
 const x1=-160+u*(400+160),x2=1240-u*(1240-680);
 g+=`<g opacity="${out}">${flagCirc(x1,1060,120,f1,1)}${flagCirc(x2,1060,120,f2,1)}</g>`;
 const e=t-.45;if(e>0){g+=burstV(540,1060,clamp(e/.5,0,1),'#ffd60a',220);
  const k=back(clamp(e/.35,0,1));g+=`<g opacity="${out*clamp(e/.15,0,1)}" transform="translate(540,700) scale(${k})"><text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="94" fill="#fff" stroke="#000" stroke-width="14" paint-order="stroke">${l1}</text><text y="112" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="94" fill="#ffd60a" stroke="#000" stroke-width="14" paint-order="stroke">${l2}</text></g>`;}
 return g+flashV(t,.45,.35,.25);}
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
// ===== barcos actuales =====
// insignia de bandera derecha (no gira con el barco)
const flagBadge=(cx,cy,code,ang,fw=40,fh=27)=>`<g transform="translate(${cx},${cy}) rotate(${-ang})"><rect x="${-fw/2-3}" y="${-fh/2-3}" width="${fw+6}" height="${fh+6}" fill="#000" opacity=".6"/><g transform="translate(${-fw/2},${-fh/2})">${FL[code](fw,fh)}</g></g>`;
const wakeV=(L,B)=>`<path d="M4 ${-B*.4} L${-L*.8} ${-B*2.2} L${-L*.8} ${B*2.2} L4 ${B*.4}Z" fill="#fff" opacity=".10" filter="url(#bl6)"/><path d="M2 -8 L${-L*.7} -16 L${-L*.7} 16 L2 8Z" fill="#fff" opacity=".3" filter="url(#bl6)"/><path d="M${L-4} -4 L${L*.66} ${-B*1.5} M${L-4} 4 L${L*.66} ${B*1.5}" stroke="#fff" stroke-width="3" opacity=".35" filter="url(#bl2)"/>`;
// caza pequeno visto desde arriba: 'f35' (alas trapecio) o 'j35' (doble cola, alas en flecha)
const miniJet=(x,y,a,k='f35',s=.55)=>`<g transform="translate(${x},${y}) rotate(${a}) scale(${s})"><path d="${k=='f35'?'M20 0 L8 -3 L-2 -15 L-8 -15 L-6 -4 L-14 -3 L-19 -10 L-22 -10 L-20 0 L-22 10 L-19 10 L-14 3 L-6 4 L-8 15 L-2 15 L8 3Z':'M21 0 L10 -2.5 L-4 -16 L-9 -16 L-6 -3.5 L-15 -3 L-21 -9 L-23 -8 L-20 0 L-23 8 L-21 9 L-15 3 L-6 3.5 L-9 16 L-4 16 L10 2.5Z'}" fill="#aab2ba" stroke="#4a5058" stroke-width="1"/><path d="M14 0 L7 -1.6 L7 1.6Z" fill="#c9a227"/></g>`;
// portaaviones chino Fujian (CV-18): cubierta en angulo, 3 catapultas, isla a estribor
function fujianTop(x,y,len,ang=0,o={}){const L=316,s=len/L,id=uid('fj');
 const hull=`M0 -28 L18 -36 L236 -36 Q290 -32 316 -6 L316 6 Q290 30 236 38 L36 38 L0 30Z`;const deck=`M5 -26 L36 -32 L140 -32 L236 -62 L250 -50 L236 -36 Q284 -32 310 -6 L310 6 Q284 28 236 36 L38 36 L5 28Z`;
 let g=o.wake===0?'':wakeV(L,36);
 g+=`<path d="${deck}" fill="#000" opacity=".45" transform="translate(7,10)" filter="url(#bl6)"/><path d="${hull}" fill="#646b73"/><path d="${deck}" fill="#4a5058" stroke="#22262b" stroke-width="1.4"/><defs><clipPath id="${id}"><path d="${deck}"/></clipPath></defs><g clip-path="url(#${id})">`;
 g+=`<path d="M8 8 L246 -56" stroke="#f0f0ea" stroke-width="2.2" stroke-dasharray="10 7"/><path d="M8 22 L250 -42" stroke="#f0f0ea" stroke-width="1.4"/><path d="M8 -4 L240 -66" stroke="#f0f0ea" stroke-width="1.4"/>`;
 [[-12,.5],[4,.2],[-30,.9]].forEach(([yy,k])=>g+=`<line x1="${yy<-20?150:200}" y1="${yy}" x2="306" y2="${yy*k}" stroke="#c7ccd2" stroke-width="1.8"/>`);
 g+=`<text x="285" y="7" font-family="Montserrat" font-weight="900" font-size="20" fill="#f0f0ea" transform="rotate(90 285 0)" text-anchor="middle">18</text>`;
 [[60,-22,90],[80,-22,90],[100,-22,90],[120,-24,90],[220,26,200],[240,24,200],[260,20,200],[30,20,-60],[48,24,-60]].forEach(([a,b,r])=>g+=miniJet(a,b,r,'j35'));
 g+=`</g><g filter="url(#shd)"><rect x="158" y="22" width="52" height="14" rx="2" fill="#868d95"/><rect x="164" y="24" width="20" height="10" fill="#a1a8af"/><rect x="190" y="24" width="14" height="10" fill="#a1a8af"/><circle cx="198" cy="29" r="3" fill="#2a2e33"/></g>`;
 if(o.flag)g+=flagBadge(110,0,o.flag,ang,46,31);
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s}) translate(${-L/2},0)">${g}</g>`;}
// portaaviones japones clase Izumo (Kaga, DDH-184): cubierta recta, sin catapultas, isla larga, F-35B
function izumoTop(x,y,len,ang=0,o={}){const L=248,s=len/L,id=uid('iz');
 const deck=`M0 -22 L230 -22 Q246 -16 248 0 Q246 16 230 22 L0 22 Z`;
 let g=o.wake===0?'':wakeV(L,26);
 g+=`<path d="${deck}" fill="#000" opacity=".45" transform="translate(7,10)" filter="url(#bl6)"/><path d="${deck}" fill="#575e66" stroke="#22262b" stroke-width="1.4"/><defs><clipPath id="${id}"><path d="${deck}"/></clipPath></defs><g clip-path="url(#${id})">`;
 g+=`<line x1="4" y1="-2" x2="244" y2="-2" stroke="#f0f0ea" stroke-width="1.8" stroke-dasharray="9 7"/><line x1="4" y1="-18" x2="236" y2="-18" stroke="#f0f0ea" stroke-width="1"/><line x1="4" y1="10" x2="200" y2="10" stroke="#f0f0ea" stroke-width="1"/>`;
 for(let i=0;i<5;i++)g+=`<circle cx="${40+i*36}" cy="-10" r="6" fill="none" stroke="#f0f0ea" stroke-width="1"/>`;
 g+=`<text x="224" y="6" font-family="Montserrat" font-weight="900" font-size="15" fill="#f0f0ea" transform="rotate(${Math.cos(ang*Math.PI/180)<0?-90:90} 224 0)" text-anchor="middle">184</text>`;
 [[40,-10,0],[76,-10,0],[112,-10,0],[148,-10,0],[30,8,0]].forEach(([a,b,r])=>g+=miniJet(a,b,r,'f35',.5));
 g+=`</g><g filter="url(#shd)"><rect x="96" y="13" width="72" height="11" rx="2" fill="#868d95"/><rect x="104" y="14.5" width="18" height="8" fill="#a1a8af"/><rect x="140" y="14.5" width="18" height="8" fill="#a1a8af"/><rect x="126" y="15" width="10" height="7" fill="#2f3439"/></g>`;
 if(o.flag)g+=flagBadge(200,-2,o.flag,ang,40,27);
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s}) translate(${-L/2},0)">${g}</g>`;}
// destructor chino Tipo 055: largo y liso, mastil integrado, 112 celdas VLS
function t055Top(x,y,len,ang=0,o={}){const L=250,B=30,s=len/L,id=uid('t5');
 const hull=`M0 ${-B/2+3} L4 ${-B/2} L160 ${-B/2} Q222 ${-B/2+2} 250 0 Q222 ${B/2-2} 160 ${B/2} L4 ${B/2} L0 ${B/2-3}Z`;
 let g=o.wake===0?'':wakeV(L,B);
 g+=`<path d="${hull}" fill="#000" opacity=".45" transform="translate(5,7)" filter="url(#bl6)"/><path d="${hull}" fill="#6b737b" stroke="#2a2e33" stroke-width="1.2"/><defs><clipPath id="${id}"><path d="${hull}"/></clipPath></defs><g clip-path="url(#${id})"><rect x="0" y="${-B/2+2.5}" width="250" height="${B-5}" fill="#8a929a"/>`;
 g+=`<rect x="2" y="${-B/2+3}" width="40" height="${B-6}" fill="#59606a"/><circle cx="21" cy="0" r="8" fill="none" stroke="#e8d44a" stroke-width="1.4"/>`;
 const vls=(x0,nx)=>{let r=`<rect x="${x0}" y="-9" width="${nx*3.2}" height="18" fill="#454b52"/>`;for(let i=0;i<nx;i++)for(let j=0;j<5;j++)r+=`<rect x="${x0+.4+i*3.2}" y="${-8.4+j*3.4}" width="2.5" height="2.5" fill="#6f777f"/>`;return r;};
 g+=vls(46,8)+vls(178,10);
 g+=`<g filter="url(#shd)"><path d="M74 -12 L104 -12 L108 -8 L108 8 L104 12 L74 12Z" fill="#a3aab1"/><rect x="88" y="-7" width="12" height="14" rx="3" fill="#30353a"/><path d="M118 -14 L164 -14 L172 -6 L172 6 L164 14 L118 14Z" fill="#b2b8be"/><path d="M128 -9 L160 -9 L166 -3 L166 3 L160 9 L128 9Z" fill="#c4c9ce"/><rect x="140" y="-4" width="14" height="8" fill="#4a5056"/></g>`;
 g+=`<circle cx="212" cy="0" r="5.5" fill="#a0a7ae" stroke="#3a3f44"/><line x1="216" y1="0" x2="234" y2="0" stroke="#3a3f44" stroke-width="1.8"/></g>`;
 g+=`<text x="240" y="0" font-family="Montserrat" font-weight="900" font-size="9" fill="#f0f0ea" transform="rotate(90 240 0)" text-anchor="middle">${o.num||'101'}</text>`;
 if(o.flag)g+=flagBadge(60,0,o.flag,ang,36,24);
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s}) translate(${-L/2},0)">${g}</g>`;}
// ===================== serie RUSIA INVENCIBLE =====================
const ECOL={Russia:'#ff8a80',Ukraine:'#fff176',Belarus:'#a5d6a7',Poland:'#b39ddb',Germany:'#ffcc80',France:'#81d4fa',Lithuania:'#c5e1a5',Latvia:'#ffcc80',Estonia:'#90caf9',Finland:'#b2dfdb',Kazakhstan:'#e6ee9c',Mongolia:'#ffe082',China:'#ffab91',Romania:'#ce93d8',Moldova:'#f48fb1',Turkey:'#ffb74d',Sweden:'#80deea',Norway:'#bcaaa4',Austria:'#ef9a9a',Czechia:'#80cbc4','Czech Rep.':'#80cbc4',Hungary:'#dce775',Slovakia:'#80deea',Italy:'#a5d6a7',Spain:'#ffe0b2',Belgium:'#ffab91',Netherlands:'#f48fb1',Switzerland:'#e1bee7',Denmark:'#c5e1a5','United Kingdom':'#b3e5fc',Bulgaria:'#80cbc4',Georgia:'#bcaaa4',Uzbekistan:'#d7ccc8',Turkmenistan:'#ffe0b2',Iran:'#c8e6c9',Kyrgyzstan:'#f8bbd0',Tajikistan:'#b2ebf2',Afghanistan:'#d7ccc8'};
const EBN=Object.keys(ECOL).concat(['Serbia','Croatia','Bosnia and Herz.','Slovenia','Albania','Macedonia','North Macedonia','Montenegro','Kosovo','Greece','Portugal','Ireland','Luxembourg','Armenia','Azerbaijan','Syria','Iraq','Pakistan','India','Nepal','North Korea','South Korea','Japan']).filter(n=>byName[n]);
const EBD=EBN.map(n=>CP(n)).join(' ');
const EFILL=Object.keys(ECOL).filter(n=>byName[n]).map(n=>`<path d="${CP(n)}" fill="${ECOL[n]}"/>`).join('');
// mapa base estilo Crimea: satelite BlueMarble NG + mar azulado + paises en colores claros + bordes blancos
function baseEu(z,fo=.38,east=0){const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';let M=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#21428a"/>`;
 if(east)M+=mapImg('ruse',1,sty);M+=mapImg('eur',1,sty);
 const m=MAPS.eur;if(!m.land)m.land=landPath(...m.ll);const r=MAPS.ruse;
 const X0=east?m.x:m.x,X1=east?r.x+r.w:m.x+m.w;if(east&&!r.land)r.land=landPath(...r.ll);
 M+=`<defs><clipPath id="seaE"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${X1-m.x} v${m.h} h${-(X1-m.x)}Z ${m.land} ${east?r.land:''}"/></clipPath><clipPath id="landE"><path d="${m.land} ${east?r.land:''}"/></clipPath></defs><rect x="${m.x}" y="${m.y}" width="${X1-m.x}" height="${m.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaE)"/>`;
 if(east){const y0=m.y,y1=m.y+m.h,x0=m.x-2000,w=(r.x+r.w)-m.x+4000;M+=`<defs><linearGradient id="fdT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21428a" stop-opacity="1"/><stop offset="1" stop-color="#21428a" stop-opacity="0"/></linearGradient><linearGradient id="fdB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21428a" stop-opacity="0"/><stop offset="1" stop-color="#21428a" stop-opacity="1"/></linearGradient></defs><rect x="${x0}" y="${y0-2}" width="${w}" height="420" fill="url(#fdT)"/><rect x="${x0}" y="${y1-700}" width="${w}" height="702" fill="url(#fdB)"/>`;}
 M+=`<g opacity="${fo}">${EFILL}</g><path d="${EBD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${EBD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;return M;}
// capa sobre la tierra (en coordenadas del mundo): nieve o barro
function landTint(col,o,blend='normal'){if(o<=0)return '';const m=MAPS.eur;return `<rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="${col}" opacity="${o}" clip-path="url(#landE)" style="mix-blend-mode:${blend}"/>`;}
// nieve que cae (pantalla)
function snowV(t,o,n=140){if(o<=0)return '';let g=`<g opacity="${o}">`;for(let i=0;i<n;i++){const sp=.12+rnd(i)*.18,k=((t*sp+rnd(i+300))%1);const x=(rnd(i+100)*1180-50)+Math.sin(t*1.3+i)*25,y=k*2000-40,r=1.5+rnd(i+200)*3.5;g+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${.5+.5*rnd(i+50)}"/>`;}return g+'</g>';}
// lluvia (pantalla)
function rainV(t,o,n=120){if(o<=0)return '';let g=`<g opacity="${o}" stroke="#cfe3ff" stroke-width="2" stroke-linecap="round">`;for(let i=0;i<n;i++){const k=((t*(1.4+rnd(i)*.8)+rnd(i+300))%1);const x=rnd(i+100)*1200-60+k*60,y=k*2100-80;g+=`<line x1="${x}" y1="${y}" x2="${x+10}" y2="${y+46}" opacity="${.35+.4*rnd(i+7)}"/>`;}return g+'</g>';}
// franja del ejercito al estilo Minard: ancho segun cuantos hombres quedan (w0 -> w1), color, avance u
function armyBand(pts,u,w0,w1,col,o=1){if(u<=0||o<=0)return '';const n=pts.length-1,m=Math.max(1,Math.round(u*n));let g=`<g opacity="${o}" stroke-linecap="round">`;
 for(let i=0;i<m;i++){const w=w0+(w1-w0)*(i/n);g+=`<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[i+1][0]}" y2="${pts[i+1][1]}" stroke="#000" stroke-width="${w+5}" opacity=".35"/>`;}
 for(let i=0;i<m;i++){const w=w0+(w1-w0)*(i/n);g+=`<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[i+1][0]}" y2="${pts[i+1][1]}" stroke="${col}" stroke-width="${w}"/>`;}
 const [p,a]=headOf(pts,u);const w=w0+(w1-w0)*(m/n);g+=`<path transform="translate(${p[0]},${p[1]}) rotate(${a})" d="M${w*.9} 0 L${-w*.35} ${-w*.95} L${-w*.35} ${w*.95}Z" fill="${col}" stroke="#000" stroke-opacity=".4" stroke-width="2"/>`;return g+'</g>';}
// ficha de unidad (marcador militar con bandera) en pantalla
function unitV(x,y,code,e,s=1,frost=0){if(e<=0)return '';const k=back(clamp(e/.35,0,1))*s;const fw=46,fh=31;return `<g transform="translate(${x},${y}) scale(${k})"><rect x="${-fw/2-4}" y="${-fh/2-4}" width="${fw+8}" height="${fh+8}" rx="3" fill="#000" opacity=".55"/><g transform="translate(${-fw/2},${-fh/2})">${FL[code](fw,fh)}</g><rect x="${-fw/2}" y="${-fh/2}" width="${fw}" height="${fh}" fill="none" stroke="#fff" stroke-width="2"/>${frost?`<rect x="${-fw/2-4}" y="${-fh/2-4}" width="${fw+8}" height="${fh+8}" rx="3" fill="#e8f6ff" opacity="${.55*frost}"/>`:''}</g>`;}
// tanque visto desde arriba (gris aleman o verde sovietico), hundimiento en barro y escarcha
function tankTop(x,y,s,ang,o={}){const c1=o.c1||'#5d6166',c2=o.c2||'#7b8086',sink=o.sink||0,frost=o.frost||0;const id=uid('tk');
 let g=`<ellipse cx="3" cy="5" rx="36" ry="24" fill="#000" opacity=".35" filter="url(#bl6)"/><rect x="-32" y="-21" width="64" height="42" rx="5" fill="#2a2c2e"/>`;
 for(let i=0;i<9;i++)g+=`<rect x="${-30+i*7}" y="-21" width="3" height="9" fill="#46494c"/><rect x="${-30+i*7}" y="12" width="3" height="9" fill="#46494c"/>`;
 g+=`<rect x="-28" y="-12" width="56" height="24" rx="4" fill="${c1}"/><circle cx="-2" cy="0" r="12" fill="${c2}" stroke="#2a2c2e" stroke-width="2"/><rect x="8" y="-2.5" width="40" height="5" rx="2" fill="#3d4044"/><rect x="-26" y="-9" width="8" height="18" fill="#3d4044" opacity=".6"/>`;
 if(o.mark)g+=`<g transform="translate(-14,0) rotate(${-ang})">${o.mark}</g>`;
 if(sink>0)g+=`<rect x="-40" y="-30" width="80" height="60" rx="18" fill="#4b3218" opacity="${.65*sink}"/><ellipse cx="0" cy="0" rx="${36+8*sink}" ry="${26+6*sink}" fill="none" stroke="#3a2510" stroke-width="5" opacity="${.6*sink}"/>`;
 if(frost>0)g+=`<rect x="-32" y="-21" width="64" height="42" rx="5" fill="#eaf6ff" opacity="${.6*frost}"/><circle cx="-2" cy="0" r="12" fill="#ffffff" opacity="${.5*frost}"/>`;
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})">${g}</g>`;}
const crossMark=`<g><rect x="-7" y="-7" width="14" height="14" fill="#fff"/><path d="M-2 -7h4v14h-4zM-7 -2h14v4h-14z" fill="#111"/></g>`;
const starMark=`<path d="M0 -8 L2.3 -2.5 L8 -2.5 L3.4 1 L5 7 L0 3.6 L-5 7 L-3.4 1 L-8 -2.5 L-2.3 -2.5Z" fill="#d52b1e" stroke="#fff" stroke-width="1"/>`;
// jinete mongol (silueta lateral pequena, mira hacia la derecha si dir=1)
function riderV(x,y,s,dir,t,o=1){const b=Math.sin(t*14)*2;return `<g transform="translate(${x},${y+b}) scale(${dir*s},${s})" opacity="${o}"><ellipse cx="0" cy="22" rx="22" ry="5" fill="#000" opacity=".35"/><path d="M-20 0 Q-10 -8 10 -6 Q18 -14 24 -12 L26 -6 Q20 -4 18 0 L16 18 L12 18 L12 4 L-6 4 L-10 18 L-14 18 L-14 4 Q-22 4 -24 -4Z" fill="#3b2a1a" stroke="#1a120a" stroke-width="1.5"/><path d="M-2 -6 L0 -24 L6 -24 L6 -6Z" fill="#7a2a1a" stroke="#1a120a"/><circle cx="3" cy="-28" r="5" fill="#c99a6a" stroke="#1a120a"/><path d="M-2 -32 L3 -40 L8 -32Z" fill="#4a3a20"/><line x1="10" y1="-30" x2="20" y2="-2" stroke="#2a1a0a" stroke-width="2"/></g>`;}
// bandera del Imperio ruso (negro, amarillo, blanco)
FL.rui=(w,h)=>`<rect width="${w}" height="${h/3+.3}" fill="#111"/><rect y="${h/3}" width="${w}" height="${h/3+.3}" fill="#f6c800"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="#fff"/>`;
// termometro
function thermoV(x,y,txt,e,col='#4fc3f7'){if(e<=0)return '';const k=back(clamp(e/.4,0,1)),f=ease(clamp(e/1.4,0,1));const h=150*(1-f)+16;return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-26" y="-150" width="52" height="230" rx="26" fill="#fff" stroke="#000" stroke-width="5"/><circle cy="100" r="46" fill="${col}" stroke="#000" stroke-width="5"/><rect x="-12" y="${70-h}" width="24" height="${h+10}" fill="${col}"/>${[0,1,2,3,4].map(i=>`<line x1="14" y1="${-120+i*40}" x2="24" y2="${-120+i*40}" stroke="#000" stroke-width="3"/>`).join('')}<text x="70" y="10" font-family="Montserrat" font-weight="900" font-size="96" fill="#fff" stroke="#000" stroke-width="12" paint-order="stroke">${txt}</text></g>`;}
// nombres con filtro de bordes
function namesE(S,list,o){let g='';list.forEach(([n,ll,fs,col])=>{const q=S(ll);if(q[0]<80||q[0]>1000||q[1]<200||q[1]>1800)return;g+=sh(q[0],q[1],n,fs,o,'middle',900,col||'#fff',2);});return g;}
const cityV=(S,ll,n,fs,o,dx=16,dy=-14,an='start')=>{if(o<=0)return '';const q=S(ll);return `<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#fff" stroke="#000" stroke-width="3" opacity="${o}"/>`+sh(q[0]+dx,q[1]+dy,n,fs,o,an,900,'#fff',2);};
// ============ ESTILO "EXPLICATIVO DINAMICO" (prueba dic-2026) ============
regMap('nam','assets/nam_day.jpg',[-170,75],[-50,10]);
// mapa oscuro tipo "sala de control": satelite apagado + costas con brillo cian + fronteras finas
function darkMap(k,z){const m=MAPS[k];if(!m.land)m.land=landPath(...m.ll);const id='dm'+k;
 return `<rect x="-99999" y="-99999" width="199999" height="199999" fill="#020307"/>`+mapImg(k,1,'style="filter:brightness(.42) saturate(.5) contrast(1.25)"')+
 `<defs><clipPath id="sea${id}"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${m.w} v${m.h} h${-m.w}Z ${m.land}"/></clipPath></defs><rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="#02060c" opacity=".55" clip-path="url(#sea${id})"/>`+
 `<path d="${m.land}" fill="none" stroke="#29d3ff" stroke-width="${10/z}" opacity=".25" filter="url(#bl6)"/><path d="${m.land}" fill="none" stroke="#5fe3ff" stroke-width="${1.8/z}" opacity=".9"/>`+
 `<path d="${EBD} ${CP('United States of America')} ${CP('Canada')} ${CP('Mexico')}" fill="none" stroke="#c9d6e3" stroke-width="${1.2/z}" opacity=".35"/>`;}
// radar: punto que brilla, anillos que laten y abanico que muestra hacia donde mira (dir en grados, -90 = norte)
function radarV(x,y,R,t,e,dir=-90,col='#ff8a1f'){if(e<=0)return '';const k=back(clamp(e/.35,0,1));let g=`<g transform="translate(${x},${y})">`;
 const a0=(dir-38)*Math.PI/180,a1=(dir+38)*Math.PI/180,fr=R*1.6*ease(clamp(e/.8,0,1));
 g+=`<path d="M0 0 L${fr*Math.cos(a0)} ${fr*Math.sin(a0)} A${fr} ${fr} 0 0 1 ${fr*Math.cos(a1)} ${fr*Math.sin(a1)}Z" fill="${col}" opacity=".16"/><path d="M${fr*Math.cos(a0)} ${fr*Math.sin(a0)} A${fr} ${fr} 0 0 1 ${fr*Math.cos(a1)} ${fr*Math.sin(a1)}" fill="none" stroke="${col}" stroke-width="3" opacity=".7"/>`;
 for(let i=0;i<3;i++){const p=((t*.6+i/3)%1);g+=`<circle r="${R*p}" fill="none" stroke="${col}" stroke-width="${3*(1-p)+1}" opacity="${.8*(1-p)*clamp(e/.4,0,1)}"/>`;}
 g+=`<circle r="${R}" fill="none" stroke="${col}" stroke-width="2" opacity=".45"/><circle r="${22*k}" fill="${col}" opacity=".35" filter="url(#bl6)"/><circle r="${9*k}" fill="#ffd9a8"/><circle r="${9*k}" fill="none" stroke="${col}" stroke-width="3"/>`;return g+'</g>';}
// marcador dorado con linea guia y rotulo (estilo "FORT GREELY, ALASKA")
function pinLead(x,y,lx,ly,txt,e,col='#ffb84a'){if(e<=0)return '';const k=back(clamp(e/.35,0,1)),u=ease(clamp((e-.2)/.4,0,1)),o=clamp((e-.45)/.25,0,1);const fs=34,w=txt.length*fs*.66+30;const an=lx>=x?'start':'end';
 let g=`<g opacity=".8"><ellipse cx="${x}" cy="${y}" rx="${40*k}" ry="${14*k}" fill="none" stroke="${col}" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="${64*k*(.5+.5*((e*1.2)%1))}" ry="${22*k*(.5+.5*((e*1.2)%1))}" fill="none" stroke="${col}" stroke-width="2" opacity="${1-((e*1.2)%1)}"/></g>`;
 g+=`<polyline points="${x},${y-70*k} ${x+(lx-x)*u*.25},${y-70*k+(ly-y+70)*u} ${x+(lx-x)*u},${y-70*k+(ly-y+70)*u}" fill="none" stroke="${col}" stroke-width="3"/>`;
 g+=`<g transform="translate(${x},${y}) scale(${k})"><path d="M0 0 C-10 -22 -30 -38 -30 -62 A30 30 0 1 1 30 -62 C30 -38 10 -22 0 0Z" fill="${col}" stroke="#3a2200" stroke-width="3"/><circle cy="-62" r="11" fill="#3a2200"/></g>`;
 if(o>0)g+=`<g opacity="${o}"><text x="${lx+(an=='start'?10:-10)}" y="${ly+12}" text-anchor="${an}" font-family="Montserrat" font-weight="900" font-size="${fs}" fill="${col}" stroke="#000" stroke-width="6" paint-order="stroke" letter-spacing="1">${txt}</text></g>`;return g;}
// bola de fuego para comparar tamanos (vista lateral sobre suelo oscuro)
function blastV(x,y,R,e,lab,sub){if(e<=0)return '';const k=ease(clamp(e/.9,0,1)),r=R*k,id=uid('bl');let g=`<defs><radialGradient id="${id}"><stop offset="0" stop-color="#fffbe8"/><stop offset=".45" stop-color="#ffe08a"/><stop offset=".8" stop-color="#ff9a2e" stop-opacity=".85"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient></defs>`;
 g+=`<ellipse cx="${x}" cy="${y}" rx="${r*2.2}" ry="${r*.35}" fill="#ff9a2e" opacity=".35" filter="url(#bl14)"/>`;
 for(let i=0;i<2;i++){const p=((e*.7+i*.5)%1);g+=`<ellipse cx="${x}" cy="${y}" rx="${r*(1.1+p*1.4)}" ry="${r*(1.1+p*1.4)*.18}" fill="none" stroke="#ffd08a" stroke-width="3" opacity="${.7*(1-p)*k}"/>`;}
 g+=`<circle cx="${x}" cy="${y-r*.82}" r="${r*1.25}" fill="url(#${id})" opacity=".55" filter="url(#bl14)"/><circle cx="${x}" cy="${y-r*.82}" r="${r}" fill="url(#${id})"/>`;
 if(lab&&e>.5)g+=`<g opacity="${clamp((e-.5)/.3,0,1)}"><text x="${x}" y="${y+r*.35+70}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${Math.max(40,R*.38)}" fill="#ffe6b0" stroke="#000" stroke-width="8" paint-order="stroke">${lab}</text>${sub?`<text x="${x}" y="${y+r*.35+122}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="32" fill="#fff" stroke="#000" stroke-width="6" paint-order="stroke">${sub}</text>`:''}</g>`;return g;}
// corte entre tomas: barrido con desenfoque + destello corto (0.18 s)
function cutFx(t,tc){const d=Math.abs(t-tc);if(d>.18)return '';const k=1-d/.18;return `<rect width="1080" height="1920" fill="#fff" opacity="${.45*k*k}"/>`;}
