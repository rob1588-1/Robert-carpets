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

// misil visto desde arriba (realista: cuerpo metalico, aletas, llama)
function missileTop(x,y,len,ang=0,t=0,o={}){const s=len/100,id=uid('ms');const c=o.color||'#d9dde2';
 let g=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="#6b7178"/></linearGradient><radialGradient id="${id}f"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffd27a"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient></defs>`;
 const fl=1+.18*Math.sin(t*60)+.1*Math.sin(t*37);
 g+=`<ellipse cx="${-62*fl}" cy="0" rx="${22*fl}" ry="6" fill="url(#${id}f)"/><circle cx="-50" cy="0" r="7" fill="#ffb347" opacity=".6" filter="url(#bl2)"/>`;
 g+=`<path d="M-44 -4 L-50 -13 L-36 -13 L-30 -4Z M-44 4 L-50 13 L-36 13 L-30 4Z" fill="#8d939a" stroke="#2a2d31" stroke-width=".6"/>`;
 g+=`<path d="M50 0 Q46 -4.5 36 -5 L-46 -5 L-48 -3.5 L-48 3.5 L-46 5 L36 5 Q46 4.5 50 0Z" fill="url(#${id})" stroke="#2a2d31" stroke-width=".7"/>`;
 g+=`<path d="M50 0 Q46 -4.5 36 -5 L34 -5 L34 5 L36 5 Q46 4.5 50 0Z" fill="#3a3e44"/><path d="M10 -5 L4 -9 L-4 -9 L-2 -5Z M10 5 L4 9 L-4 9 L-2 5Z" fill="#9aa0a7" stroke="#2a2d31" stroke-width=".5"/><line x1="-20" y1="-5" x2="-20" y2="5" stroke="#2a2d31" stroke-width=".6"/>`;
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})" filter="url(#shd)">${g}</g>`;}
// Hadid-110 desde arriba: delta facetado, aleta, tobera con llama
function hadidTop(x,y,len,ang=0,t=0,o={}){const s=len/100,id=uid('hd');const c=o.color||'#8e9aa7';const fl=1+.15*Math.sin(t*55);
 let g=`<defs><radialGradient id="${id}f"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#ffc061"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient></defs>`;
 g+=`<ellipse cx="${-58*fl}" cy="0" rx="${16*fl}" ry="5" fill="url(#${id}f)"/>`;
 g+=`<path d="M10 -6 L-36 -44 L-42 -44 L-42 44 L-36 44 L10 6Z" fill="${c}" stroke="#2a2d31" stroke-width=".8"/>`;
 g+=`<path d="M52 0 L26 -6 L12 -7.5 L-46 -6.5 L-48 -4 L-48 4 L-46 6.5 L12 7.5 L26 6Z" fill="${c}" stroke="#2a2d31" stroke-width=".8"/><path d="M52 0 L26 -6 L12 -7.5 L-46 -6.5 L-46 0Z" fill="#fff" opacity=".12"/><path d="M52 0 L-46 0" stroke="#000" stroke-opacity=".2" stroke-width=".6"/>`;
 g+=`<line x1="26" y1="-6" x2="26" y2="6" stroke="#1c1e21" stroke-width="1"/><rect x="2" y="-3" width="10" height="6" fill="#c9ced3"/><path d="M-26 -1.2 L-42 -1.2 L-44 1.2 L-26 1.2Z" fill="#59636d"/><rect x="-51" y="-3.5" width="5" height="7" rx="1" fill="#2b2420"/>`;
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})" filter="url(#shd)">${g}</g>`;}
// interceptor Sting desde arriba: bala con 4 rotores en X atras
function stingTop(x,y,len,ang=0,t=0){const s=len/100,id=uid('st');let g='';
 [[-30,-26],[-30,26],[-14,-26],[-14,26]].forEach(([a,b])=>{g+=`<line x1="-20" y1="0" x2="${a}" y2="${b}" stroke="#15161a" stroke-width="4"/>`;g+=propV(a,b,13,t,70,id+a+b);});
 g+=`<path d="M48 0 Q42 -8 26 -9 L-30 -9 L-34 -6 L-34 6 L-30 9 L26 9 Q42 8 48 0Z" fill="#33363b" stroke="#0e0f11" stroke-width=".8"/><path d="M48 0 Q42 -8 26 -9 L20 -9 L20 9 L26 9 Q42 8 48 0Z" fill="#4b5a2a"/><rect x="6" y="-4" width="8" height="8" fill="#0e0f11"/><line x1="-34" y1="0" x2="-44" y2="-6" stroke="#0e0f11" stroke-width="1.5"/><circle cx="-44" cy="-6" r="2" fill="#e0701a"/>`;
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})" filter="url(#shd)">${g}</g>`;}
// ---- caza (tipo Su-34/Su-35) visto desde arriba; ang en grados (0 = derecha), blur = desenfoque de velocidad
function jetTop(x,y,len,ang=0,t=0,o={}){const s=len/100,id=uid('jt');const c1=o.c1||'#6f7f8e',c2=o.c2||'#9aa8b5';const bl=o.blur||0;const fl=.8+.2*Math.sin(t*60);
 const fus='M50 0 Q44 -2.2 34 -3.4 L14 -4.6 L-22 -5.6 L-40 -5.2 L-46 -4.2 L-46 4.2 L-40 5.2 L-22 5.6 L14 4.6 L34 3.4 Q44 2.2 50 0Z';
 const wing='M12 -4.6 L-14 -34 L-22 -34 L-20 -5.6Z M12 4.6 L-14 34 L-22 34 L-20 5.6Z';
 const tail='M-30 -5.4 L-44 -17 L-48 -17 L-46 -5Z M-30 5.4 L-44 17 L-48 17 L-46 5Z';
 const can='M24 -3.8 L20 -11 L14 -11 L16 -4.2Z M24 3.8 L20 11 L14 11 L16 4.2Z';
 let g=`<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".5" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></linearGradient>
  <radialGradient id="${id}n"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffd27a"/><stop offset=".7" stop-color="#ff7a2a" stop-opacity=".7"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient>
  ${bl?`<filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${bl} ${bl*.12}"/></filter>`:''}</defs>`;
 let body=`<path d="${wing}" fill="url(#${id}g)" stroke="#3b4550" stroke-width=".6"/><path d="${tail}" fill="url(#${id}g)" stroke="#3b4550" stroke-width=".5"/><path d="${can}" fill="url(#${id}g)" stroke="#3b4550" stroke-width=".4"/>`;
 body+=`<path d="${fus}" fill="url(#${id}g)" stroke="#36404a" stroke-width=".7"/>`;
 // tomas de aire, motores y toberas
 body+=`<rect x="-46" y="-4.4" width="22" height="3.6" rx="1" fill="#59656f"/><rect x="-46" y=".8" width="22" height="3.6" rx="1" fill="#59656f"/><circle cx="-47" cy="-2.6" r="2.2" fill="#2a2a2a"/><circle cx="-47" cy="2.6" r="2.2" fill="#2a2a2a"/>`;
 body+=`<ellipse cx="${-52-6*fl}" cy="-2.6" rx="${7*fl}" ry="2.6" fill="url(#${id}n)"/><ellipse cx="${-52-6*fl}" cy="2.6" rx="${7*fl}" ry="2.6" fill="url(#${id}n)"/>`;
 // cabina
 body+=`<path d="M40 0 Q36 -2.3 27 -2.6 L22 -2.2 L22 2.2 L27 2.6 Q36 2.3 40 0Z" fill="#1d2b36"/><path d="M37 -1 Q33 -2 28 -2" stroke="#9fd0ff" stroke-width=".8" fill="none" opacity=".8"/>`;
 // lineas de paneles y armas bajo las alas (bombas planeadoras)
 body+=`<line x1="-20" y1="0" x2="30" y2="0" stroke="#4b5560" stroke-width=".4" opacity=".6"/><path d="M-4 -14 L-16 -26 M-4 14 L-16 26" stroke="#4b5560" stroke-width=".4"/>`;
 if(o.bombs!==0)[-17,17].forEach(yy=>body+=`<rect x="-14" y="${yy-1.6}" width="16" height="3.2" rx="1.6" fill="#4a4f45" stroke="#222" stroke-width=".4"/>`);
 body+=`<path d="M-14 -34 L-22 -34 L-21 -31 L-15 -31Z M-14 34 L-22 34 L-21 31 L-15 31Z" fill="#c33"/>`;
 // estrella roja de Rusia en las alas
 if(o.mark==='il')[[-16,-22],[-16,22]].forEach(([sx,sy])=>{body+=`<circle cx="${sx}" cy="${sy}" r="3.6" fill="#fff"/>`;const r=2.4;[-Math.PI/2,Math.PI/2].forEach(a0=>{let d='';for(let i=0;i<3;i++){const q=a0+i*2*Math.PI/3;d+=(i?'L':'M')+(sx+Math.cos(q)*r).toFixed(2)+' '+(sy+Math.sin(q)*r).toFixed(2);}body+=`<path d="${d}Z" fill="none" stroke="#0038b8" stroke-width=".6"/>`;});});
 else if(o.mark!=='none')[[-16,-22],[-16,22]].forEach(([sx,sy])=>body+=starP(sx,sy,3.2,'#c8102e','#fff',.6));
 let sh=`<g transform="translate(${o.shx??26},${o.shy??38})" opacity=".35"><path d="${wing}" fill="#000"/><path d="${fus}" fill="#000"/><path d="${tail}" fill="#000"/></g>`;
 if(bl)body=`<g filter="url(#${id}b)">${body}</g>`,sh=`<g filter="url(#${id}b)">${sh}</g>`;
 return `<g transform="translate(${x},${y}) rotate(${-ang}) scale(${s})">${g}${sh}${body}</g>`;}
// ---- bola de fuego realista que se convierte en columna de humo; k = 0..1 (progreso), R = tamano
function fireballV(x,y,k,R=120,seed=1){if(k<=0||k>=1)return '';const id=uid('fb');const r=rng(seed);let g=`<defs><radialGradient id="${id}f"><stop offset="0" stop-color="#fff6d0"/><stop offset=".25" stop-color="#ffd35a"/><stop offset=".55" stop-color="#ff7a1a"/><stop offset=".8" stop-color="#c2310f"/><stop offset="1" stop-color="#5a1a0a" stop-opacity="0"/></radialGradient>
 <radialGradient id="${id}s"><stop offset="0" stop-color="#4a4440"/><stop offset=".6" stop-color="#2f2b28"/><stop offset="1" stop-color="#2a2624" stop-opacity="0"/></radialGradient>
 <filter id="${id}t" x="-60%" y="-60%" width="220%" height="220%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="${R*.35}" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
 const fireA=k<.55?1:1-(k-.55)/.45,fk=ease(clamp(k/.35,0,1));
 // humo que sube y crece
 let sm='';for(let i=0;i<9;i++){const a=r()*6.28,d=r()*R*.5,rise=k*R*(.6+r()*.9),rr=R*(.35+r()*.35)*(.4+k*1.1);sm+=`<circle cx="${Math.cos(a)*d}" cy="${Math.sin(a)*d*.6-rise}" r="${rr}" fill="url(#${id}s)" opacity="${clamp(k*2.2,0,1)*(1-clamp((k-.6)/.4,0,1))*.95}"/>`;}
 let fi='';for(let i=0;i<8;i++){const a=r()*6.28,d=r()*R*.45*fk,rr=R*(.3+r()*.4)*fk;fi+=`<circle cx="${Math.cos(a)*d}" cy="${Math.sin(a)*d-k*R*.35}" r="${rr}" fill="url(#${id}f)"/>`;}
 const flash=k<.12?`<circle r="${R*1.6*(k/.12)}" fill="#fff8d8" opacity="${.85*(1-k/.12)}"/>`:'';
 const ring=k<.4?`<circle r="${R*(.4+2.2*k)}" fill="none" stroke="#fff" stroke-width="${6*(1-k/.4)}" opacity="${.6*(1-k/.4)}"/>`:'';
 return `<g transform="translate(${x},${y})">${g}<ellipse cx="0" cy="${R*.15}" rx="${R*1.1*fk}" ry="${R*.45*fk}" fill="#000" opacity="${.25*fireA}"/><g filter="url(#${id}t)">${sm}<g opacity="${fireA}">${fi}</g></g>${flash}${ring}</g>`;}

// bombardero furtivo B-2 visto desde arriba (ala volante, borde de salida en sierra). len = envergadura
function b2Top(x,y,len,ang=0,o={}){const s=len/180,id=uid('b2');
 const wing='M34 0 L-14 -90 L-24 -78 L-8 -52 L-24 -26 L-10 0 L-24 26 L-8 52 L-24 78 L-14 90Z';
 let g=`<defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2b3036"/><stop offset=".6" stop-color="#4a5058"/><stop offset="1" stop-color="#5d646c"/></linearGradient></defs>`;
 if(o.shadow!==0)g+=`<path d="${wing}" fill="#000" opacity=".35" transform="translate(${o.shx??30},${o.shy??40})" filter="url(#bl6)"/>`;
 g+=`<path d="${wing}" fill="url(#${id}g)" stroke="#1d2126" stroke-width="1"/>`;
 g+=`<path d="M30 0 L-2 -16 L-12 -10 L-12 10 L-2 16Z" fill="#525960" opacity=".9"/><path d="M24 -3.5 L18 -6 L16 0 L18 6 L24 3.5Z" fill="#1a2430"/>`;
 g+=`<path d="M4 -22 L-6 -28 L-10 -20Z M4 22 L-6 28 L-10 20Z" fill="#33393f"/><path d="M-12 -18 L-20 -22 M-12 18 L-20 22" stroke="#22262b" stroke-width="2"/>`;
 g+=`<path d="M34 0 L-14 -90" stroke="#6e757d" stroke-width="1" opacity=".7"/><path d="M34 0 L-14 90" stroke="#6e757d" stroke-width="1" opacity=".7"/>`;
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})">${g}</g>`;}
// aviones de helice 2a GM vistos desde arriba: o.type 'bomber' (cuatrimotor tipo B-17) | 'fighter' (tipo P-47/Typhoon)
// o.mark 'us' (estrella) | 'gb' (escarapela RAF); o.stripes franjas de invasion (Dia D); hélices giratorias
function propPlaneTop(x,y,len,ang=0,t=0,o={}){const s=len/100,id=uid('pp');const bom=o.type==='bomber';const col=o.col||(o.mark==='gb'?'#5b6248':'#6b6a45');const dk='#2d2f22';
 let g=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}"/><stop offset=".5" stop-color="#8f8e66"/><stop offset="1" stop-color="${col}"/></linearGradient></defs>`;
 const fus=bom?'M50 0 Q48 -5 40 -6 L-40 -4 L-50 -1.5 L-50 1.5 L-40 4 L40 6 Q48 5 50 0Z':'M54 0 Q53 -7 44 -7.5 L10 -6.5 L-38 -3 L-46 -1 L-46 1 L-38 3 L10 6.5 L44 7.5 Q53 7 54 0Z';
 const wing=bom?'M14 -6 L6 -70 L-2 -70 L-6 -6Z M14 6 L6 70 L-2 70 L-6 6Z':'M20 -6 Q16 -40 8 -56 L2 -56 Q-4 -40 -8 -6Z M20 6 Q16 40 8 56 L2 56 Q-4 40 -8 6Z';
 const tail=bom?'M-36 -3 L-42 -24 L-50 -24 L-48 -3Z M-36 3 L-42 24 L-50 24 L-48 3Z':'M-32 -2 L-36 -18 L-44 -18 L-44 -2Z M-32 2 L-36 18 L-44 18 L-44 2Z';
 const all=fus+' '+wing+' '+tail;
 if(o.shadow!==0)g+=`<path d="${all}" fill="#000" opacity=".3" transform="translate(${o.shx??16},${o.shy??22})" filter="url(#bl6)"/>`;
 g+=`<path d="${wing}" fill="url(#${id})" stroke="${dk}" stroke-width=".8"/><path d="${tail}" fill="url(#${id})" stroke="${dk}" stroke-width=".7"/>`;
 if(o.stripes){const ys=bom?[10,30]:[12,34];[-1,1].forEach(sg=>{for(let k=0;k<5;k++){const y0=ys[0]+(ys[1]-ys[0])*k/5;g+=`<rect x="-8" y="${sg>0?y0:-y0-(ys[1]-ys[0])/5}" width="${bom?20:26}" height="${(ys[1]-ys[0])/5+.2}" fill="${k%2?'#111':'#f2f2f2'}" opacity=".95"/>`;}});}
 g+=`<path d="${fus}" fill="url(#${id})" stroke="${dk}" stroke-width=".8"/>`;
 if(o.stripes){for(let k=0;k<5;k++)g+=`<rect x="${-30+k*2.4}" y="-4.2" width="2.4" height="8.4" fill="${k%2?'#111':'#f2f2f2'}"/>`;}
 // cabina
 g+=bom?`<ellipse cx="38" cy="0" rx="5" ry="3" fill="#9fc3d8" stroke="#333" stroke-width=".6"/><circle cx="47" cy="0" r="2.6" fill="#bcd6e6"/>`:`<ellipse cx="18" cy="0" rx="7" ry="3.4" fill="#9fc3d8" stroke="#333" stroke-width=".6"/>`;
 // insignias en las alas
 const ins=(cx,cy,r)=>o.mark==='gb'?`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1f3a8a"/><circle cx="${cx}" cy="${cy}" r="${r*.45}" fill="#b3122e"/>`:`<g transform="translate(${cx},${cy})"><rect x="${-r*1.7}" y="${-r*.35}" width="${r*3.4}" height="${r*.7}" fill="#fff" stroke="#1a2f6b" stroke-width=".6"/><circle r="${r}" fill="#1a2f6b"/>${starP(0,0,r*.9,'#fff')}</g>`;
 g+=ins(4,bom?-52:-44,bom?6:5.5)+ins(4,bom?52:44,bom?6:5.5);
 // motores y helices (disco borroso girando)
 const eng=bom?[[-18],[18],[-38],[38]]:[[0]];const ph=t*90;
 eng.forEach(([ey])=>{const ex=bom?20:54;if(bom)g+=`<rect x="6" y="${ey-3.2}" width="16" height="6.4" rx="3" fill="${dk}"/>`;const r=bom?8:13;
  g+=`<ellipse cx="${ex+1}" cy="${ey}" rx="1.4" ry="${r}" fill="#ccc" opacity=".35"/><line x1="${ex+1}" y1="${ey-r*Math.cos(ph)}" x2="${ex+1}" y2="${ey+r*Math.cos(ph)}" stroke="#222" stroke-width="1.4" opacity=".7"/>`;});
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})">${g}</g>`;}
// cohete pequeno con estela de humo (de un caza a su blanco), u 0..1
function rocketV(A,B,u){if(u<=0||u>=1)return '';const x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u),x0=lerp(A[0],B[0],Math.max(0,u-.35)),y0=lerp(A[1],B[1],Math.max(0,u-.35));
 return `<line x1="${x0}" y1="${y0}" x2="${x}" y2="${y}" stroke="#ddd" stroke-width="5" opacity=".55" filter="url(#bl2)" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="5" fill="#ffd27a"/><circle cx="${x}" cy="${y}" r="10" fill="#ff8a00" opacity=".5" filter="url(#bl6)"/>`;}
