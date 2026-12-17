// ===== barcos realistas vistos desde arriba =====
// Marco del barco: x de popa (0) a proa (L); y<0 babor. Se dibuja centrado y rotado.
// petrolero tipo Aframax/Suezmax: casco negro, cubierta roja oxido, tuberias, colector, superestructura blanca a popa.
function tankerTop(x,y,len,ang=0,o={}){const L=250,B=44,s=len/L,id=uid('tk');const deck=o.deck||'#8a3b2c',R=rng(7);
 const hull=`M6 ${-B/2+6} Q0 ${-B/2+8} 0 ${-B/2+16} L0 ${B/2-16} Q0 ${B/2-8} 6 ${B/2-6} L8 ${B/2} L196 ${B/2} Q238 ${B/2} 250 0 Q238 ${-B/2} 196 ${-B/2} L8 ${-B/2}Z`;
 const dk=`M10 ${-B/2+3} L196 ${-B/2+3} Q234 ${-B/2+3} 245 0 Q234 ${B/2-3} 196 ${B/2-3} L10 ${B/2-3} Q4 ${B/2-6} 4 ${B/2-14} L4 ${-B/2+14} Q4 ${-B/2+6} 10 ${-B/2+3}Z`;
 let g=`<defs><clipPath id="${id}c"><path d="${dk}"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>`;
 // estela
 if(o.wake!==0){const wl=(o.wake||1)*260;g+=`<path d="M4 ${-B/2+8} L${-wl} ${-B*1.6} L${-wl} ${B*1.6} L4 ${B/2-8}Z" fill="#fff" opacity=".10" filter="url(#bl6)"/><path d="M2 -6 L${-wl*.8} -14 L${-wl*.8} 14 L2 6Z" fill="#fff" opacity=".28" filter="url(#bl6)"/><path d="M238 ${-B/2+6} L${130} ${-B*1.1} M238 ${B/2-6} L130 ${B*1.1}" stroke="#fff" stroke-width="3" opacity=".35" filter="url(#bl2)"/>`;}
 g+=`<path d="${hull}" fill="#000" opacity=".45" transform="translate(5,8)" filter="url(#bl6)"/>`;
 g+=`<path d="${hull}" fill="#16181b" stroke="#000" stroke-width="1.2"/><path d="${dk}" fill="${deck}"/>`;
 g+=`<g clip-path="url(#${id}c)">`;
 // textura de oxido
 for(let i=0;i<60;i++)g+=`<rect x="${10+R()*230}" y="${-B/2+R()*B}" width="${2+R()*6}" height="${1+R()*3}" fill="#000" opacity="${.05+R()*.12}"/>`;
 // pasarela central y tuberias longitudinales
 g+=`<rect x="44" y="-2.2" width="186" height="4.4" fill="#d8d4c8"/>`;[-6,-4.2,4.2,6].forEach(yy=>g+=`<line x1="44" y1="${yy}" x2="226" y2="${yy}" stroke="#c9c4b4" stroke-width="1.1"/>`);
 [-9,9].forEach(yy=>g+=`<line x1="50" y1="${yy}" x2="220" y2="${yy}" stroke="#6a6a62" stroke-width="1.4"/>`);
 // domos de tanques
 for(let i=0;i<6;i++){const xx=58+i*28;[-13,13].forEach(yy=>g+=`<circle cx="${xx}" cy="${yy}" r="2.6" fill="#c9c4b4" stroke="#333" stroke-width=".6"/>`);g+=`<line x1="${xx+14}" y1="${-B/2+4}" x2="${xx+14}" y2="${B/2-4}" stroke="#000" stroke-width=".6" opacity=".3"/>`;}
 // colector central (manifold) y grua
 g+=`<rect x="128" y="${-B/2+4}" width="14" height="${B-8}" fill="#7d7b72"/>`;for(let i=0;i<6;i++)g+=`<line x1="${129+i*2.4}" y1="${-B/2+4}" x2="${129+i*2.4}" y2="${B/2-4}" stroke="#d8d4c8" stroke-width="1"/>`;
 g+=`<circle cx="136" cy="${-B/2+9}" r="3.2" fill="#e6b800"/><line x1="136" y1="${-B/2+9}" x2="150" y2="${-B/2+2}" stroke="#e6b800" stroke-width="2"/><circle cx="136" cy="${B/2-9}" r="3.2" fill="#e6b800"/><line x1="136" y1="${B/2-9}" x2="150" y2="${B/2-2}" stroke="#e6b800" stroke-width="2"/>`;
 // castillo de proa
 g+=`<path d="M220 ${-B/2+3} Q238 ${-B/2+5} 245 0 Q238 ${B/2-5} 220 ${B/2-3}Z" fill="#9a9a92"/>`;[[228,-6],[228,6],[236,0]].forEach(([a,b])=>g+=`<circle cx="${a}" cy="${b}" r="2.2" fill="#333"/>`);
 g+=`</g>`;
 // superestructura blanca (popa) con alerones del puente
 g+=`<g filter="url(#shd)"><rect x="10" y="${-B/2+5}" width="30" height="${B-10}" rx="1.5" fill="#f2f2ee"/><rect x="34" y="${-B/2-1}" width="6" height="${B+2}" fill="#e8e8e2"/><rect x="14" y="${-B/2+9}" width="20" height="${B-18}" fill="#fbfbf8"/>
 <rect x="12" y="-5" width="10" height="10" rx="1" fill="#222"/><rect x="12" y="-1.4" width="10" height="2.8" fill="${o.funnel||'#c22'}"/></g>`;
 g+=`<rect x="20" y="${-B/2+2}" width="9" height="4" rx="2" fill="#ff7a1a"/><rect x="20" y="${B/2-6}" width="9" height="4" rx="2" fill="#ff7a1a"/>`;
 g+=`<path d="${hull}" fill="url(#${id}g)" opacity=".7"/>`;
 // bandera en cubierta (siempre derecha)
 if(o.flag){const fw=40,fh=27;g+=`<g transform="translate(90,0) rotate(${-ang})"><rect x="${-fw/2-3}" y="${-fh/2-3}" width="${fw+6}" height="${fh+6}" fill="#000" opacity=".6"/><g transform="translate(${-fw/2},${-fh/2})">${FL[o.flag](fw,fh)}</g></g>`;}
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s}) translate(${-L/2},0)">${g}</g>`;}
