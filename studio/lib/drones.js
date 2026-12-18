// ===== drones realistas vistos desde arriba =====
// helice en movimiento: disco borroso + dos palas tenues que giran
function propV(x,y,r,t,spd=40,id){const a=(t*spd*57.3)%360;return `<g transform="translate(${x},${y})"><circle r="${r}" fill="url(#${id})"/><g transform="rotate(${a})" opacity=".45"><path d="M0 0 L${r*.95} ${-r*.07} Q${r} 0 ${r*.95} ${r*.07}Z M0 0 L${-r*.95} ${r*.07} Q${-r} 0 ${-r*.95} ${-r*.07}Z" fill="#20242a"/></g><circle r="${r}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="${r*.03}"/></g>`;}
// dron FPV de carreras con carga (ojiva PG-7) — frente hacia +x
function fpvTop(x,y,size,ang=0,t=0,o={}){const s=size/100,id=uid('fpv');const sh=o.shadow??12;
 let g=`<defs><radialGradient id="${id}p"><stop offset="0" stop-color="#9aa3ad" stop-opacity=".05"/><stop offset=".55" stop-color="#c8ced4" stop-opacity=".22"/><stop offset=".97" stop-color="#e6eaee" stop-opacity=".32"/><stop offset="1" stop-color="#e6eaee" stop-opacity="0"/></radialGradient>
 <radialGradient id="${id}m" cx=".35" cy=".35"><stop offset="0" stop-color="#9aa2ab"/><stop offset=".6" stop-color="#4a5058"/><stop offset="1" stop-color="#22262b"/></radialGradient><pattern id="${id}w" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#1a1c1f"/><path d="M0 0 L3 3" stroke="#2c2f34" stroke-width=".8"/></pattern></defs>`;
 const M=[[24,-24],[24,24],[-24,-24],[-24,24]];
 // sombra
 g+=`<g transform="translate(${sh},${sh})" opacity=".4" filter="url(#bl6)">${M.map(([a,b])=>`<circle cx="${a}" cy="${b}" r="19" fill="#000"/>`).join('')}<rect x="-16" y="-8" width="44" height="16" fill="#000"/></g>`;
 // brazos de carbono
 M.forEach(([a,b])=>g+=`<path d="M0 0 L${a} ${b}" stroke="url(#${id}w)" stroke-width="7" stroke-linecap="round"/><path d="M0 0 L${a} ${b}" stroke="#000" stroke-opacity=".5" stroke-width="7.6" fill="none" stroke-linecap="round" style="mix-blend-mode:multiply"/>`);
 // placa central, bateria con cinta, controlador
 g+=`<rect x="-14" y="-10" width="30" height="20" rx="3" fill="url(#${id}w)" stroke="#000" stroke-width=".8"/>`;
 // ojiva PG-7 (cilindro oliva con cono) bajo el frente
 if(o.payload!==0)g+=`<g><rect x="-6" y="-4.2" width="30" height="8.4" rx="1.5" fill="#4c5a2c" stroke="#222" stroke-width=".6"/><path d="M24 -4.2 L36 -1.6 Q38 0 36 1.6 L24 4.2Z" fill="#5c6b36" stroke="#222" stroke-width=".6"/><rect x="2" y="-4.2" width="3" height="8.4" fill="#2b2f1a"/><rect x="-6" y="-4.2" width="30" height="2.6" fill="#fff" opacity=".12"/></g>`;
 g+=`<rect x="-15" y="-6.5" width="20" height="13" rx="1.5" fill="#2a2d31" stroke="#000" stroke-width=".6"/><rect x="-11" y="-6.5" width="3" height="13" fill="#e8b400"/><rect x="-15" y="-6.5" width="20" height="3.5" fill="#fff" opacity=".08"/>`;
 // camara al frente y antenas atras
 g+=`<rect x="15" y="-4" width="7" height="8" rx="1.5" fill="#111"/><circle cx="22.5" cy="0" r="2.6" fill="#0d2238" stroke="#e07a1a" stroke-width="1"/><circle cx="22" cy="-.8" r=".8" fill="#9cd2ff"/>`;
 g+=`<path d="M-16 -4 L-26 -11" stroke="#111" stroke-width="1.6"/><circle cx="-26" cy="-11" r="1.8" fill="#222"/><path d="M-16 4 L-26 11" stroke="#111" stroke-width="1.6"/><circle cx="-26" cy="11" r="1.8" fill="#c22"/>`;
 // motores y helices
 M.forEach(([a,b],i)=>g+=`<circle cx="${a}" cy="${b}" r="6.2" fill="#1b1d20"/><circle cx="${a}" cy="${b}" r="5.4" fill="url(#${id}m)" stroke="#0a0a0a" stroke-width=".6"/>${[0,1,2,3].map(k=>`<circle cx="${a+Math.cos(k*1.57+.78)*3.2}" cy="${b+Math.sin(k*1.57+.78)*3.2}" r=".55" fill="#ccc"/>`).join('')}<circle cx="${a}" cy="${b}" r="1.6" fill="#888"/>`+propV(a,b,18,t,i%2?-40:40,id+'p'));
 g+=[[-10,-7],[10,-7],[-10,7],[10,7]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r=".7" fill="#9aa"/>`).join('');
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})">${g}</g>`;}
// Shahed-136 / Geran-2 (ala delta, helice impulsora atras) — morro hacia +x
function shahedTop(x,y,len,ang=0,t=0,o={}){const s=len/100,id=uid('sh');const c=o.color||'#2b2e33',sh=o.shadow??14;
 const wing=`M34 -4 L-42 -36 L-48 -36 L-48 36 L-42 36 L34 4Z`;
 const body=`M50 0 Q50 -5.5 42 -6 L-44 -5.5 L-48 -4 L-48 4 L-44 5.5 L42 6 Q50 5.5 50 0Z`;
 let g=`<defs><radialGradient id="${id}p"><stop offset="0" stop-color="#9aa3ad" stop-opacity=".05"/><stop offset=".6" stop-color="#c8ced4" stop-opacity=".2"/><stop offset=".97" stop-color="#e6eaee" stop-opacity=".3"/><stop offset="1" stop-color="#e6eaee" stop-opacity="0"/></radialGradient>
 <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>`;
 g+=`<path d="${wing} ${body}" fill="#000" opacity=".38" transform="translate(${sh},${sh})" filter="url(#bl6)"/>`;
 g+=`<path d="${wing}" fill="${c}" stroke="#0c0d0f" stroke-width=".8"/>`;
 // lineas de panel y alerones
 g+=`<path d="M20 -6 L-38 -32 M20 6 L-38 32" stroke="#000" stroke-opacity=".35" stroke-width=".6"/><path d="M-36 -30 L-46 -30 L-46 -20 L-38 -20Z M-36 30 L-46 30 L-46 20 L-38 20Z" fill="#000" opacity=".25"/>`;
 // derivas verticales en las puntas (vistas de arriba)
 g+=`<rect x="-50" y="-37.5" width="12" height="3" rx="1" fill="#16181b"/><rect x="-50" y="34.5" width="12" height="3" rx="1" fill="#16181b"/>`;
 g+=`<path d="${body}" fill="${c}" stroke="#0c0d0f" stroke-width=".8"/><path d="${body}" fill="url(#${id}b)"/>`;
 g+=`<path d="M50 0 Q50 -5.5 42 -6 L40 -6 L40 6 L42 6 Q50 5.5 50 0Z" fill="#15171a"/><rect x="10" y="-4" width="14" height="8" rx="1" fill="#000" opacity=".25"/><circle cx="-10" cy="0" r="2" fill="#000" opacity=".4"/>`;
 // motor y helice impulsora
 g+=`<rect x="-52" y="-3.5" width="6" height="7" rx="1.5" fill="#1a1b1e"/>`+`<g transform="translate(-53,0) scale(.25,1)">${propV(0,0,15,t,60,id+'p')}</g>`;
 if(o.label)g+=`<text x="-5" y="20" font-family="Montserrat" font-weight="800" font-size="5" fill="#fff" opacity=".5" transform="rotate(-90 -5 20)">${o.label}</text>`;
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})">${g}</g>`;}
