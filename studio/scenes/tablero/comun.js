// TABLERO CONTRA CHINA - comun (vertical, core.js)
regMap('world','assets/world2_day.jpg',[-180,82],[180,-60]);
regMap('carib','assets/carib_day.jpg',[-100,45],[-55,0]);
regMap('me','assets/me2_day.jpg',[15,50],[75,0]);
regMap('asia','assets/easia_day.jpg',[70,72],[160,-10]);
FL.cn=(w,h)=>{const u=h/20;let g=`<rect width="${w}" height="${h}" fill="#de2910"/>`+starP(w/2-h*.2,h/2-h*.06,u*3.6,'#ffde00');[[10,2],[12,4],[12,7],[10,9]].forEach(([x,y])=>g+=starP(w/2-h*.2+(x-5)*u*1.25,h/2-h*.06+(y-5)*u*1.25,u*1.1,'#ffde00'));return g;};
FL.pa=(w,h)=>`<rect width="${w}" height="${h}" fill="#fff"/><rect x="${w/2}" width="${w/2}" height="${h/2}" fill="#d21034"/><rect y="${h/2}" width="${w/2}" height="${h/2}" fill="#005293"/>`+starP(w/4,h/4,h*.12,'#005293')+starP(w*3/4,h*3/4,h*.12,'#d21034');
FL.gl=(w,h)=>`<rect width="${w}" height="${h/2}" fill="#fff"/><rect y="${h/2}" width="${w}" height="${h/2}" fill="#d00c33"/><path d="M${w*.12} ${h/2} A${h/3} ${h/3} 0 0 1 ${w*.12+h*2/3} ${h/2}Z" fill="#d00c33"/><path d="M${w*.12} ${h/2} A${h/3} ${h/3} 0 0 0 ${w*.12+h*2/3} ${h/2}Z" fill="#fff"/>`;
FL.tw=(w,h)=>{let g=`<rect width="${w}" height="${h}" fill="#fe0000"/><rect width="${w/2}" height="${h/2}" fill="#000095"/>`;const cx=w/4,cy=h/4,r=h*.15;for(let i=0;i<12;i++){const a=i*Math.PI/6;g+=`<path d="M${cx+Math.cos(a-.2)*r*.6} ${cy+Math.sin(a-.2)*r*.6} L${cx+Math.cos(a)*r} ${cy+Math.sin(a)*r} L${cx+Math.cos(a+.2)*r*.6} ${cy+Math.sin(a+.2)*r*.6}Z" fill="#fff"/>`;}return g+`<circle cx="${cx}" cy="${cy}" r="${r*.55}" fill="#fff" stroke="#000095" stroke-width="${r*.08}"/>`;};
// bordes de todos los paises (fino, blanco)
const MESH=path(topojson.mesh(WORLD,WORLD.objects.countries,(a,b)=>a!==b));
const COAST=path(topojson.mesh(WORLD,WORLD.objects.countries,(a,b)=>a===b));
const bordAll=(o=1)=>o<=0?'':`<path d="${MESH}" fill="none" stroke="#fff" stroke-opacity="${.55*o}" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`;
// mapa natural, un poco mas luminoso
const brt=`<filter id="brt" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="1.25" intercept=".02"/><feFuncG type="linear" slope="1.25" intercept=".02"/><feFuncB type="linear" slope="1.2" intercept=".03"/></feComponentTransfer><feColorMatrix type="saturate" values="1.15"/></filter>`;
const ocean=()=>`<defs><linearGradient id="ocg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2a52"/><stop offset=".5" stop-color="#0f2f5a"/><stop offset="1" stop-color="#0a1f40"/></linearGradient>${brt}</defs><rect width="${Wd}" height="${Hd}" fill="url(#ocg)"/>`;
const natMap=(k,o=1,dx=0)=>{if(o<=0)return '';const m=MAPS[k];return `<image href="${m.img}" x="${m.x+dx}" y="${m.y}" width="${m.w}" height="${m.h}" preserveAspectRatio="none" opacity="${o}" filter="url(#brt)"/>`;};
// pieza de ajedrez (peon) dorada con numero; col = color del borde
function pawnV(x,y,s,e,num,col='#ffd60a',blue=0){if(e<=0)return '';const k=back(clamp(e/.35,0,1));const id=uid('pw');const f1=blue?'#cfe3ff':'#fff2a8',f2=blue?'#2d6bd8':'#d79b00',f3=blue?'#123a7a':'#7a5200';
 return `<g transform="translate(${x},${y+(1-k)*-40}) scale(${s*k})"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f3}"/><stop offset=".35" stop-color="${f1}"/><stop offset=".7" stop-color="${f2}"/><stop offset="1" stop-color="${f3}"/></linearGradient></defs>
 <ellipse cx="6" cy="2" rx="30" ry="9" fill="#000" opacity=".45" filter="url(#bl6)"/>
 <path d="M-26 0 Q-26 -9 -18 -11 L-11 -13 Q-8 -30 -12 -40 L-15 -44 Q-15 -49 -9 -49 Q-12 -56 -12 -62 A12 12 0 1 1 12 -62 Q12 -56 9 -49 Q15 -49 15 -44 L12 -40 Q8 -30 11 -13 L18 -11 Q26 -9 26 0Z" fill="url(#${id})" stroke="${f3}" stroke-width="1.5"/>
 <ellipse cx="-4" cy="-66" rx="4" ry="6" fill="#fff" opacity=".55"/>
 ${num?`<g transform="translate(24,-60)"><circle r="15" fill="#000" stroke="${col}" stroke-width="3"/><text y="7" text-anchor="middle" ${FF} font-size="21" fill="${col}">${num}</text></g>`:''}</g>`;}
// pulso que late
const pulseV=(x,y,t,col='#ffd60a',R=60,o=1)=>{let g='';for(let i=0;i<3;i++){const q=((t*.8+i/3)%1);g+=`<circle cx="${x}" cy="${y}" r="${R*q}" fill="none" stroke="${col}" stroke-width="${5*(1-q)}" opacity="${o*(1-q)}"/>`;}return g;};
// rotulo de pais (blanco con sombra)
const nameV=(x,y,txt,e,fs=40,col='#fff')=>{const w=txt.length*fs*.36+20;return tagV(clamp(x,w,Wd-w),y,[txt],e,fs,col);};
// barra oscura detras del texto superior
const topBand=(o,h=420,y=0)=>o<=0?'':`<defs><linearGradient id="tbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset=".75" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect y="${y}" width="${Wd}" height="${h}" fill="url(#tbg)" opacity="${o}"/>`;
// bandera estirada a la caja del pais (se ve la bandera completa)
const _fbS={};function flagFillS(name,code,o=1){if(o<=0)return '';const b=_fbS[name]||(_fbS[name]=path.bounds(byName[name]));const id=uid('fs');const x=b[0][0],y=b[0][1],w=b[1][0]-x,h=b[1][1]-y;
 return `<defs><clipPath id="${id}"><path d="${CP(name)}"/></clipPath></defs><g clip-path="url(#${id})" opacity="${o}"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 300 200" preserveAspectRatio="none">${FL[code](300,200)}</svg></g>`;}
