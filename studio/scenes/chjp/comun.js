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
