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
function boatTop(x,y,len,ang=0,t=0,o={}){const s=len/60,id=uid('bt');const R=rng(o.seed||11);const hull='M-30 -8 Q-32 0 -30 8 L12 9.5 Q26 7 32 0 Q26 -7 12 -9.5Z';
 let g=`<defs><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3c22"/><stop offset=".5" stop-color="#8a6238"/><stop offset="1" stop-color="#4e3420"/></linearGradient><clipPath id="${id}c"><path d="${hull}"/></clipPath></defs>`;
 g+=`<path d="M-28 -7 L-110 -26 L-110 26 L-28 7Z" fill="#fff" opacity=".1" filter="url(#bl6)"/>`;
 for(let i=0;i<12;i++){const k=((i/12)+t*.45)%1;g+=`<circle cx="${-30-k*70}" cy="${(R()-.5)*(6+k*26)}" r="${1+R()*2}" fill="#fff" opacity="${.5*(1-k)}"/>`;}
 g+=`<path d="M31 -2 Q22 -10 8 -13 M31 2 Q22 10 8 13" stroke="#fff" stroke-width="2" fill="none" opacity=".6" filter="url(#bl2)"/>`;
 // remos que se mueven
 const ph=Math.sin(t*5+(o.seed||0));[-1,1].forEach(sd=>{g+=`<line x1="-2" y1="${sd*8}" x2="${-2-7*ph}" y2="${sd*17}" stroke="#c9a46a" stroke-width="1.8"/><ellipse cx="${-2-7*ph}" cy="${sd*17.5}" rx="3" ry="1.4" fill="#c9a46a"/>`;if(ph>.3)g+=`<circle cx="${-4-7*ph}" cy="${sd*18.5}" r="3" fill="#fff" opacity=".4"/>`;});
 g+=`<path d="${hull}" fill="#000" opacity=".5" transform="translate(3,5)" filter="url(#bl2)"/><path d="${hull}" fill="url(#${id}w)" stroke="#2a1a0c" stroke-width="1.6"/>`;
 g+=`<g clip-path="url(#${id}c)"><path d="M-27 -6 Q-28 0 -27 6 L12 7.5 Q23 5 28 0 Q23 -5 12 -7.5Z" fill="#a47a4a"/>`;
 for(let i=-2;i<=2;i++)g+=`<line x1="-28" y1="${i*2.8}" x2="28" y2="${i*2.2}" stroke="#7a5532" stroke-width=".7"/>`;
 for(let i=0;i<7;i++)g+=`<line x1="${-24+i*7.5}" y1="-9" x2="${-24+i*7.5}" y2="9" stroke="#6b4a2a" stroke-width="1.1" opacity=".8"/>`;
 g+=`</g>`;
 g+=`<rect x="-12" y="-7.5" width="3.2" height="15" fill="#4a321d"/><rect x="5" y="-7.5" width="3.2" height="15" fill="#4a321d"/>`;
 // bultos y personas (cabezas con gorro/panuelo, hombros)
 g+=`<rect x="14" y="-5" width="8" height="6" rx="1.5" fill="#7d7a6a" stroke="#3a382e" stroke-width=".6"/><ellipse cx="-24" cy="3" rx="4" ry="3" fill="#5d5a50"/>`;
 (o.people||[[-19,-3],[-18,3.5],[-4,-3.5],[-3,3],[11,3],[-25,-3]]).forEach(([px,py],i)=>{const sh=['#3a3a44','#4b3b30','#2e3a2e','#5a4636'][i%4],hd=['#1f1b17','#d8d2c0','#2b2520','#6e2a24'][i%4];g+=`<ellipse cx="${px-1}" cy="${py}" rx="3.6" ry="4.2" fill="${sh}"/><circle cx="${px+.5}" cy="${py}" r="2.4" fill="${hd}" stroke="#111" stroke-width=".4"/>`;});
 const r=Math.sin(t*2.2+x*.01)*2;
 return `<g transform="translate(${x},${y}) rotate(${-ang+r}) scale(${s})">${g}</g>`;}
// ---- buque de guerra de la 2a GM visto desde arriba (detallado): torres, chimeneas con humo, botes salvavidas, espuma animada
function warship45Top(x,y,len,ang=0,t=0,o={}){const L=250,B=30,s=len/L,id=uid('ws');const R=rng(o.seed||3);const mv=o.moving!==0;
 const hull=`M0 ${-B/2+4} Q2 ${-B/2} 10 ${-B/2} L160 ${-B/2} Q215 ${-B/2+1} 250 0 Q215 ${B/2-1} 160 ${B/2} L10 ${B/2} Q2 ${B/2} 0 ${B/2-4}Z`;
 let g=`<defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5058"/><stop offset=".5" stop-color="#7d858d"/><stop offset="1" stop-color="#3c4148"/></linearGradient>
 <linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d747b"/><stop offset=".5" stop-color="#8f969c"/><stop offset="1" stop-color="#666d74"/></linearGradient>
 <clipPath id="${id}c"><path d="${hull}"/></clipPath></defs>`;
 if(mv){// estela con espuma
  g+=`<path d="M4 ${-B/2+3} L-260 ${-B*2.1} L-260 ${B*2.1} L4 ${B/2-3}Z" fill="#fff" opacity=".08" filter="url(#bl6)"/><path d="M3 -6 L-210 -14 L-210 14 L3 6Z" fill="#fff" opacity=".28" filter="url(#bl6)"/>`;
  for(let i=0;i<26;i++){const k=((i/26)+t*.35)%1,xx=-k*240,sp=4+k*B*1.6,yy=(R()-.5)*2*sp,r=1.5+R()*3;g+=`<circle cx="${xx}" cy="${yy}" r="${r}" fill="#fff" opacity="${.55*(1-k)}"/>`;}
  g+=`<path d="M246 -2 Q200 ${-B*.9} 120 ${-B*1.25} M246 2 Q200 ${B*.9} 120 ${B*1.25}" stroke="#fff" stroke-width="3.5" fill="none" opacity=".5" filter="url(#bl2)"/><path d="M250 0 Q238 -9 226 -14 M250 0 Q238 9 226 14" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/>`;}
 g+=`<path d="${hull}" fill="#000" opacity=".5" transform="translate(6,9)" filter="url(#bl6)"/><path d="${hull}" fill="url(#${id}h)" stroke="#1f2328" stroke-width="1.3"/>`;
 g+=`<g clip-path="url(#${id}c)"><path d="M6 ${-B/2+3} L160 ${-B/2+3} Q210 ${-B/2+4} 240 0 Q210 ${B/2-4} 160 ${B/2-3} L6 ${B/2-3}Z" fill="url(#${id}d)"/>`;
 for(let i=1;i<8;i++)g+=`<line x1="8" y1="${-B/2+3+i*(B-6)/8}" x2="230" y2="${-B/2+3+i*(B-6)/8}" stroke="#5c6369" stroke-width=".45" opacity=".7"/>`;
 g+=`</g><path d="M236 0 L250 0" stroke="#2a2e33" stroke-width="1.2"/><circle cx="238" cy="-4" r="1.6" fill="#222"/><circle cx="238" cy="4" r="1.6" fill="#222"/><path d="M238 -4 L222 -2 M238 4 L222 2" stroke="#333" stroke-width=".9"/>`;
 const tur=(cx,dir)=>`<g transform="translate(${cx},0)"><circle r="8.5" fill="#000" opacity=".35" transform="translate(2,3)"/><path d="M-8 -7 L5 -7 Q10 0 5 7 L-8 7Z" fill="#7b838a" stroke="#2b2f34" stroke-width="1"/><path d="M-6 -5 L3 -5" stroke="#a7aeb4" stroke-width="1.5"/>${[-2.5,2.5].map(dy=>`<rect x="${dir>0?4:-34}" y="${dy-1}" width="30" height="2" fill="#3a3f44"/>`).join('')}</g>`;
 g+=tur(200,1)+tur(178,1)+tur(40,-1);
 // superestructura en capas
 g+=`<rect x="112" y="-10" width="52" height="20" rx="2" fill="#000" opacity=".35" transform="translate(3,4)"/><rect x="112" y="-10" width="52" height="20" rx="2" fill="#8c949b" stroke="#2b2f34" stroke-width="1"/><rect x="138" y="-8" width="22" height="16" rx="2" fill="#a2a9af" stroke="#2b2f34" stroke-width=".8"/><rect x="150" y="-6" width="9" height="12" fill="#2d3238"/><rect x="152" y="-5" width="5" height="10" fill="#6fa8c9" opacity=".6"/>`;
 g+=`<rect x="70" y="-9" width="36" height="18" rx="2" fill="#838b92" stroke="#2b2f34" stroke-width="1"/>`;
 // chimeneas
 [[124,6],[90,5.5]].forEach(([cx,r])=>{g+=`<ellipse cx="${cx}" cy="0" rx="${r*1.4}" ry="${r}" fill="#000" opacity=".35" transform="translate(3,4)"/><ellipse cx="${cx}" cy="0" rx="${r*1.4}" ry="${r}" fill="#6a7178" stroke="#23272b" stroke-width="1"/><ellipse cx="${cx}" cy="0" rx="${r}" ry="${r*.65}" fill="#141618"/>`;});
 // botes salvavidas y antiaereos
 [[96,-12],[96,12],[108,-12],[108,12]].forEach(([bx,by])=>g+=`<ellipse cx="${bx}" cy="${by}" rx="5" ry="2.2" fill="#d9d4c4" stroke="#555" stroke-width=".6"/>`);
 [[60,-9],[60,9],[168,-12],[168,12]].forEach(([ax,ay])=>g+=`<circle cx="${ax}" cy="${ay}" r="2.6" fill="#5b6268" stroke="#222" stroke-width=".6"/><line x1="${ax}" y1="${ay}" x2="${ax+8}" y2="${ay-(ay>0?-1:1)*2}" stroke="#2a2e33" stroke-width="1.1"/>`);
 // mastiles
 g+=`<line x1="146" y1="-13" x2="146" y2="13" stroke="#2a2e33" stroke-width="1.3"/><circle cx="146" cy="0" r="2.4" fill="#2a2e33"/><line x1="64" y1="-8" x2="64" y2="8" stroke="#2a2e33" stroke-width="1"/>`;
 // humo de las chimeneas
 if(mv)for(let i=0;i<10;i++){const k=((i/10)+t*.6)%1;const sx=124-k*120,sy=(R()-.5)*6-k*10,r=4+k*14;g+=`<circle cx="${sx}" cy="${sy}" r="${r}" fill="#4a4a4a" opacity="${.35*(1-k)}" filter="url(#bl6)"/>`;}
 if(o.flag){const fw=17,fh=11;g+=`<g transform="translate(14,0) rotate(${-ang})"><rect x="${-fw/2-2}" y="${-fh/2-2}" width="${fw+4}" height="${fh+4}" fill="#000" opacity=".6"/><g transform="translate(${-fw/2},${-fh/2})">${FL[o.flag](fw,fh)}</g></g>`;}
 return `<g transform="translate(${x},${y}) rotate(${-ang}) scale(${s}) translate(${-L/2},0)">${g}</g>`;}
// ---- lancha de desembarco vista desde arriba (rampa a proa, soldados en la bodega)
function landingTop(x,y,len,ang=0,t=0,o={}){const L=100,B=26,s=len/L,id=uid('lc');const R=rng(o.seed||5);
 const hull=`M0 ${-B/2+3} Q0 ${-B/2} 4 ${-B/2} L92 ${-B/2} Q100 ${-B/2+2} 100 ${-B/2+5} L100 ${B/2-5} Q100 ${B/2-2} 92 ${B/2} L4 ${B/2} Q0 ${B/2} 0 ${B/2-3}Z`;
 let g=`<path d="M2 ${-B/2+3} L-110 ${-B*1.6} L-110 ${B*1.6} L2 ${B/2-3}Z" fill="#fff" opacity=".1" filter="url(#bl6)"/><path d="M2 -5 L-90 -10 L-90 10 L2 5Z" fill="#fff" opacity=".3" filter="url(#bl6)"/>`;
 for(let i=0;i<14;i++){const k=((i/14)+t*.5)%1;g+=`<circle cx="${-k*100}" cy="${(R()-.5)*(6+k*30)}" r="${1.5+R()*2.5}" fill="#fff" opacity="${.5*(1-k)}"/>`;}
 g+=`<path d="M100 ${-B/2+2} Q112 0 100 ${B/2-2}" stroke="#fff" stroke-width="4" fill="none" opacity=".75" filter="url(#bl2)"/>`;
 g+=`<path d="${hull}" fill="#000" opacity=".5" transform="translate(4,6)" filter="url(#bl6)"/><path d="${hull}" fill="#59605a" stroke="#1d211e" stroke-width="1.2"/>`;
 g+=`<rect x="26" y="${-B/2+3.5}" width="64" height="${B-7}" fill="#3c423d"/><rect x="88" y="${-B/2+3}" width="10" height="${B-6}" fill="#6b7269" stroke="#2a2e2a" stroke-width=".8"/>`;
 for(let r=0;r<3;r++)for(let c=0;c<9;c++){const px=30+c*6.6+(R()-.5)*1.5,py=-6.5+r*6.5+(R()-.5)*1.5;g+=`<circle cx="${px}" cy="${py}" r="2.4" fill="${R()<.5?'#4f5a3a':'#5a6444'}" stroke="#262b1c" stroke-width=".5"/>`;}
 g+=`<rect x="6" y="-8" width="16" height="16" rx="1.5" fill="#757c74" stroke="#2a2e2a" stroke-width=".8"/><rect x="16" y="-6" width="4" height="12" fill="#2b3a44"/><line x1="10" y1="-9" x2="10" y2="9" stroke="#222" stroke-width=".9"/>`;
 if(o.flag){const fw=11,fh=7;g+=`<g transform="translate(4,0) rotate(${-ang})"><rect x="${-fw/2-1.5}" y="${-fh/2-1.5}" width="${fw+3}" height="${fh+3}" fill="#000" opacity=".6"/><g transform="translate(${-fw/2},${-fh/2})">${FL[o.flag](fw,fh)}</g></g>`;}
 return `<g transform="translate(${x},${y}) rotate(${-ang}) scale(${s}) translate(${-L/2},0)">${g}</g>`;}
// portaaviones tipo Nimitz visto desde arriba (cubierta en angulo, isla a estribor, aviones aparcados, estela) - bandera opcional
function carrierTop(x,y,len,ang=0,o={}){const L=330,s=len/L,id=uid('cv');
 const hull=`M0 -26 L20 -34 L250 -34 Q300 -30 330 -6 L330 6 Q300 30 250 36 L40 36 L0 30Z`;
 const deck=`M6 -24 L40 -30 L150 -30 L250 -58 L262 -48 L250 -34 Q296 -30 324 -6 L324 6 Q296 28 250 34 L42 34 L6 28Z`;
 let g='';
 if(o.wake!==0){g+=`<path d="M4 -24 L-260 -70 L-260 70 L4 26Z" fill="#fff" opacity=".10" filter="url(#bl6)"/><path d="M2 -8 L-220 -16 L-220 16 L2 8Z" fill="#fff" opacity=".32" filter="url(#bl6)"/><path d="M326 -4 L220 -52 M326 4 L220 52" stroke="#fff" stroke-width="3" opacity=".35" filter="url(#bl2)"/>`;}
 g+=`<path d="${deck}" fill="#000" opacity=".45" transform="translate(7,10)" filter="url(#bl6)"/><path d="${hull}" fill="#59606a"/><path d="${deck}" fill="#3b4047" stroke="#22262b" stroke-width="1.4"/>`;
 g+=`<defs><clipPath id="${id}c"><path d="${deck}"/></clipPath></defs><g clip-path="url(#${id}c)">`;
 // pista en angulo (aterrizaje) y lineas
 g+=`<path d="M8 6 L256 -54" stroke="#e9e9e2" stroke-width="2.2" stroke-dasharray="10 7"/><path d="M8 20 L262 -40" stroke="#e9e9e2" stroke-width="1.4"/><path d="M14 13 L258 -47" stroke="#ffd60a" stroke-width="1.2" stroke-dasharray="4 6"/>`;
 // catapultas de proa
 [[-10],[8]].forEach(([yy])=>g+=`<line x1="210" y1="${yy}" x2="318" y2="${yy*.4}" stroke="#9aa0a7" stroke-width="1.6"/>`);
 g+=`<path d="M150 -30 L248 -48" stroke="#9aa0a7" stroke-width="1.4"/><text x="70" y="26" font-family="Montserrat" font-weight="900" font-size="20" fill="#e9e9e2" transform="rotate(0)">72</text>`;
 // aviones aparcados (cazas pequenos)
 const jet=(jx,jy,a)=>`<g transform="translate(${jx},${jy}) rotate(${a}) scale(.5)"><path d="M18 0 L4 -3 L-4 -16 L-9 -16 L-6 -3 L-14 -2 L-18 -8 L-21 -8 L-20 0 L-21 8 L-18 8 L-14 2 L-6 3 L-9 16 L-4 16 L4 3Z" fill="#b9c0c8" stroke="#555" stroke-width="1"/></g>`;
 [[60,-20,90],[78,-20,90],[96,-20,90],[114,-22,90],[230,24,200],[250,22,200],[270,20,200],[290,16,200],[30,22,-60],[46,24,-60]].forEach(([a,b,r])=>g+=jet(a,b,r));
 g+=`</g>`;
 // isla (superestructura) a estribor
 g+=`<g filter="url(#shd)"><rect x="168" y="20" width="40" height="14" rx="2" fill="#7e858e"/><rect x="176" y="22" width="22" height="10" fill="#9aa1a9"/><circle cx="188" cy="27" r="3.4" fill="#2a2e33"/><line x1="188" y1="27" x2="188" y2="18" stroke="#d7dbe0" stroke-width="1.4"/></g>`;
 if(o.flag){const fw=40,fh=27;g+=`<g transform="translate(120,0) rotate(${-ang})"><rect x="${-fw/2-3}" y="${-fh/2-3}" width="${fw+6}" height="${fh+6}" fill="#000" opacity=".6"/><g transform="translate(${-fw/2},${-fh/2})">${FL[o.flag](fw,fh)}</g></g>`;}
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s}) translate(${-L/2},0)">${g}</g>`;}
