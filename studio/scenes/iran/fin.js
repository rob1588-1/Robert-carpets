// Cierre para YouTube: me gusta + suscribete + campana (solo animacion, sin voz)
regMap('men','assets/mideast_night.jpg',[28,44],[68,8]);
const D=4.5;
const thumb=(fill)=>`<path d="M-30 -2 L-14 -2 L-14 34 L-30 34Z" fill="${fill}"/><path d="M-10 -2 L4 -30 Q8 -40 16 -36 Q22 -32 18 -20 L14 -6 L34 -6 Q44 -6 42 4 L36 28 Q34 34 26 34 L-10 34Z" fill="${fill}"/>`;
const bell=(fill)=>`<path d="M0 -34 Q-24 -32 -24 -6 L-24 14 L-32 24 L32 24 L24 14 L24 -6 Q24 -32 0 -34Z" fill="${fill}"/><circle cy="32" r="8" fill="${fill}"/><circle cy="-36" r="5" fill="${fill}"/>`;
const hand=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})" filter="url(#shd)"><path d="M0 0 L0 -46 Q0 -56 9 -56 Q18 -56 18 -46 L18 -18 Q20 -26 28 -26 Q36 -26 36 -16 Q38 -22 46 -22 Q54 -22 54 -12 Q56 -18 63 -17 Q71 -16 71 -6 L71 26 Q71 52 46 58 L20 58 Q4 56 -6 40 L-26 10 Q-32 0 -24 -4 Q-16 -8 -8 2Z" fill="#fff" stroke="#111" stroke-width="4" stroke-linejoin="round"/></g>`;
setScene(t=>{const c=cam([[0,51.5,26.5,1.35],[D,51.5,26.5,1.42]],t);let g=`<g transform="${camT(c)}">${mapImg('men',1)}</g><rect width="${Wd}" height="${Hd}" fill="#000" opacity=".55"/>`+vignette();
 const a=clamp(t/.35,0,1);
 // tarjeta del canal
 g+=`<g opacity="${a}">`+bigT(540,520,['MINUTOS CURIOSOS RY'],t-.1,[64],['#fff'])+tagV(540,600,['MAPAS · ARMAS · GEOPOLÍTICA'],t-.3,36,'#3de0ff');
 // me gusta (se llena en 1.3 s)
 const lk=t>1.3;const lp=lk?1+.25*Math.max(0,1-(t-1.3)/.3):1;
 g+=`<g transform="translate(300,1000) scale(${back(clamp((t-.4)/.35,0,1))*lp})"><circle r="95" fill="${lk?'#2d7df6':'#1b1d22'}" stroke="#fff" stroke-width="6"/><g transform="scale(1.6)">${thumb('#fff')}</g></g>`;
 if(lk&&t<2.0){const u=(t-1.3)/.7;for(let i=0;i<10;i++){const an=i*Math.PI/5;g+=`<circle cx="${300+Math.cos(an)*(100+u*80)}" cy="${1000+Math.sin(an)*(100+u*80)}" r="${8*(1-u)}" fill="#2d7df6"/>`;}}
 // campana (suena en 3.3 s)
 const bk=t>3.3;const sw=bk?Math.sin((t-3.3)*30)*18*Math.max(0,1-(t-3.3)/.8):0;
 g+=`<g transform="translate(780,1000) scale(${back(clamp((t-.6)/.35,0,1))})"><circle r="95" fill="${bk?'#ffd60a':'#1b1d22'}" stroke="#fff" stroke-width="6"/><g transform="rotate(${sw}) scale(1.5)">${bell(bk?'#111':'#fff')}</g></g>`;
 // boton rojo: SUSCRIBETE -> SUSCRITO (en 2.3 s)
 const sb=t>2.3;const bp=sb?1+.12*Math.max(0,1-(t-2.3)/.25):1;
 g+=`<g transform="translate(540,1300) scale(${back(clamp((t-.8)/.35,0,1))*bp})"><rect x="-330" y="-80" width="660" height="160" rx="80" fill="${sb?'#3a3d42':'#e62117'}" stroke="#fff" stroke-width="6"/><text y="24" text-anchor="middle" ${FF} font-size="70" fill="#fff" letter-spacing="4">${sb?'✓ SUSCRITO':'SUSCRÍBETE'}</text></g>`;
 g+=`</g>`;
 // mano que va tocando: me gusta -> suscribete -> campana
 const P=[[540,1750],[330,1040],[330,1040],[560,1340],[560,1340],[810,1040],[810,1040],[900,1700]],T=[0.8,1.2,1.45,2.15,2.45,3.15,3.5,4.3];
 let i=0;while(i<T.length-2&&t>T[i+1])i++;const u=ease(clamp((t-T[i])/(T[i+1]-T[i]),0,1));let hx=lerp(P[i][0],P[i+1][0],u),hy=lerp(P[i][1],P[i+1][1],u);
 const press=[1.3,2.3,3.3].some(x=>t>x-.08&&t<x+.12);
 if(t>.8)g+=hand(hx,hy,press?1.05:1.2);
 g+=`<rect width="${Wd}" height="${Hd}" fill="#000" opacity="${Math.max(1-t/.35,clamp((t-4.2)/.3,0,1))}"/>`;
 return g;});
whenReady(['assets/mideast_night.jpg']);
