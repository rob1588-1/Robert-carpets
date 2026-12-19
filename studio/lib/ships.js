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
// destructor tipo Arleigh Burke visto desde arriba (gris naval, radar SPY, VLS, cubierta de helicoptero)
function destroyerTop(x,y,len,ang=0,o={}){const L=250,B=32,s=len/L,id=uid('dd');
 const hull=`M0 ${-B/2+3} L4 ${-B/2} L150 ${-B/2} Q215 ${-B/2+2} 250 0 Q215 ${B/2-2} 150 ${B/2} L4 ${B/2} L0 ${B/2-3}Z`;
 let g='';
 if(o.wake!==0){const wl=(o.wake||1)*230;g+=`<path d="M2 ${-B/2+4} L${-wl} ${-B*1.7} L${-wl} ${B*1.7} L2 ${B/2-4}Z" fill="#fff" opacity=".10" filter="url(#bl6)"/><path d="M1 -5 L${-wl*.85} -12 L${-wl*.85} 12 L1 5Z" fill="#fff" opacity=".3" filter="url(#bl6)"/><path d="M244 -3 L150 ${-B*1.1} M244 3 L150 ${B*1.1}" stroke="#fff" stroke-width="3" opacity=".4" filter="url(#bl2)"/>`;}
 g+=`<path d="${hull}" fill="#000" opacity=".45" transform="translate(5,7)" filter="url(#bl6)"/><path d="${hull}" fill="#5d646c" stroke="#2a2e33" stroke-width="1.2"/>`;
 g+=`<defs><clipPath id="${id}c"><path d="${hull}"/></clipPath></defs><g clip-path="url(#${id}c)"><rect x="0" y="${-B/2+2.5}" width="250" height="${B-5}" fill="#7f868e"/>`;
 // cubierta de helicoptero
 g+=`<rect x="2" y="${-B/2+3}" width="38" height="${B-6}" fill="#4f555c"/><circle cx="20" cy="0" r="9" fill="none" stroke="#e8d44a" stroke-width="1.4"/><line x1="4" y1="0" x2="40" y2="0" stroke="#fff" stroke-width="1"/>`;
 // VLS popa y proa
 const vls=(x0,nx)=>{let r=`<rect x="${x0}" y="-8" width="${nx*3.2}" height="16" fill="#3d4349"/>`;for(let i=0;i<nx;i++)for(let j=0;j<5;j++)r+=`<rect x="${x0+.4+i*3.2}" y="${-7.6+j*3.2}" width="2.5" height="2.5" fill="#6a7178"/>`;return r;};
 g+=vls(44,6)+vls(172,9);
 // superestructura de popa, chimeneas, superestructura de proa con radar SPY
 g+=`<g filter="url(#shd)"><rect x="66" y="-10" width="24" height="20" fill="#9aa1a8"/><rect x="74" y="-7" width="9" height="14" rx="2" fill="#2b2f33"/><rect x="100" y="-9" width="14" height="18" rx="3" fill="#8f969d"/><rect x="103" y="-6" width="8" height="12" rx="2" fill="#1e2124"/>
 <path d="M122 -13 L160 -13 L166 -7 L166 7 L160 13 L122 13Z" fill="#a7aeb5"/><path d="M130 -9 L156 -9 L160 -4 L160 4 L156 9 L130 9Z" fill="#b6bcc2"/><rect x="138" y="-3" width="10" height="6" fill="#4a5056"/><line x1="143" y1="-14" x2="143" y2="14" stroke="#30353a" stroke-width="1.5"/>
 <path d="M158 -12 L165 -7 L163 -5 L156 -10Z" fill="#2a3a4a"/><path d="M158 12 L165 7 L163 5 L156 10Z" fill="#2a3a4a"/></g>`;
 // canon de proa
 g+=`<circle cx="205" cy="0" r="5.5" fill="#a0a7ae" stroke="#3a3f44" stroke-width="1"/><line x1="209" y1="0" x2="226" y2="0" stroke="#3a3f44" stroke-width="1.8"/></g>`;
 g+=`<text x="232" y="4" font-family="Montserrat" font-weight="900" font-size="7" fill="#e8ecef" opacity=".7">${o.num||''}</text>`;
 if(o.flag){const fw=34,fh=22;g+=`<g transform="translate(55,0) rotate(${-ang})"><rect x="${-fw/2-3}" y="${-fh/2-3}" width="${fw+6}" height="${fh+6}" fill="#000" opacity=".6"/><g transform="translate(${-fw/2},${-fh/2})">${FL[o.flag](fw,fh)}</g></g>`;}
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s}) translate(${-L/2},0)">${g}</g>`;}
// avion de pasajeros visto desde arriba (morro hacia +x)
function planeTop(x,y,len,ang=0,sh=18){const s=len/100;
 const body=`M50 0 Q48 -5 40 -5.2 L-38 -4.6 Q-48 -3 -50 0 Q-48 3 -38 4.6 L40 5.2 Q48 5 50 0Z`;
 const wing=`M14 -4 L-12 -50 L-20 -50 L-6 -4Z M14 4 L-12 50 L-20 50 L-6 4Z`;const tail=`M-36 -3 L-48 -18 L-52 -18 L-46 -3Z M-36 3 L-48 18 L-52 18 L-46 3Z`;
 const all=body+' '+wing+' '+tail;
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><path d="${all}" fill="#000" opacity=".35" transform="translate(${sh},${sh})" filter="url(#bl6)"/><path d="${wing}" fill="#d9dee3" stroke="#6b737b" stroke-width=".8"/><path d="${tail}" fill="#d9dee3" stroke="#6b737b" stroke-width=".8"/>
 <ellipse cx="2" cy="-22" rx="7" ry="2.6" fill="#7b838b"/><ellipse cx="2" cy="22" rx="7" ry="2.6" fill="#7b838b"/><path d="${body}" fill="#f4f6f8" stroke="#6b737b" stroke-width=".8"/><path d="M46 -2.4 Q49 0 46 2.4 L44 2 L44 -2Z" fill="#33414f"/><line x1="-40" y1="0" x2="40" y2="0" stroke="#c6ccd2" stroke-width="1.2"/></g>`;}
// bote de madera pequeno visto desde arriba (pescadores / refugiados), ang en grados, x,y = centro
function boatTop(x,y,len,ang=0,t=0,o={}){const s=len/60;const hull='M-30 -7 Q-31 0 -30 7 L14 8 Q26 6 31 0 Q26 -6 14 -8Z';
 let g=`<path d="M-28 -6 L-95 -22 L-95 22 L-28 6Z" fill="#fff" opacity=".13" filter="url(#bl6)"/><path d="M-29 -3 L-70 -8 L-70 8 L-29 3Z" fill="#fff" opacity=".25" filter="url(#bl2)"/>`;
 g+=`<path d="${hull}" fill="#000" opacity=".45" transform="translate(3,4)" filter="url(#bl2)"/><path d="${hull}" fill="#6b4a2e" stroke="#2b1a0e" stroke-width="1.4"/>`;
 g+=`<path d="M-27 -5 Q-28 0 -27 5 L13 6 Q23 4 27 0 Q23 -4 13 -6Z" fill="#9a7148"/>`;
 for(let i=-1;i<=1;i++)g+=`<line x1="-26" y1="${i*2.6}" x2="22" y2="${i*2.2}" stroke="#7a5534" stroke-width=".8"/>`;
 g+=`<rect x="-10" y="-6" width="3" height="12" fill="#4a321d"/><rect x="6" y="-6" width="3" height="12" fill="#4a321d"/>`;
 (o.people||[[-18,-2],[-16,2.5],[-1,-2.5],[0,2],[15,0]]).forEach(([px,py],i)=>g+=`<circle cx="${px}" cy="${py}" r="2.6" fill="${['#2d2a26','#3b3530','#24221f'][i%3]}"/>`);
 const r=Math.sin(t*2.2+x*.01)*2;
 return `<g transform="translate(${x},${y}) rotate(${-ang+r}) scale(${s})">${g}</g>`;}
