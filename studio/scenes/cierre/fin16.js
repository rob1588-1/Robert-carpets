// PANTALLA FINAL para YouTube (20 s, sin voz): huecos para el boton de suscribirse y un video sugerido
const D=20;
const K=[[0,80,40,.102],[20,90,40,.106]];
const AR=[[[40.6,62.9],[-77,38.9],'#ff4d4d'],[[-111,47.5],[37.6,55.7],'#3de0ff'],[[97,40.3],[-118.2+360,34],'#ffd60a'],[[125.7,39],[-122.3+360,47.6],'#ffd60a']];
const ARC=AR.map(([a,b])=>arcX(a,b));
setScene(t=>{const c=camX(K,t);const z=c.z;const S=ll=>scrX(c,ll);
 let g=`<rect width="1920" height="1080" fill="#02060d"/><g transform="${camTX(c)}">${worldX(z,[-1,0,1])}</g>`;
 ARC.forEach((a,i)=>{g+=`<g opacity=".5">${trailV(a.map(S),1,AR[i][2],3,'',1)}</g>`;});
 g+=`<rect width="1920" height="1080" fill="#000" opacity=".55"/>`;
 const e=t-.2,a=clamp(e/.5,0,1);
 g+=`<g opacity="${a}"><text x="960" y="150" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="62" fill="#fff" stroke="#000" stroke-width="10" paint-order="stroke">¿QUÉ PAÍS TIENE EL MISIL MÁS PELIGROSO?</text><text x="960" y="215" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="34" letter-spacing="4" fill="#ffd60a" stroke="#000" stroke-width="7" paint-order="stroke">DÉJALO EN LOS COMENTARIOS</text></g>`;
 // hueco para el boton de suscribirse (YouTube pone ahi la foto del canal)
 const b=clamp((t-.6)/.5,0,1);const pul=1+.03*Math.sin(t*3);
 g+=`<g opacity="${b}"><circle cx="560" cy="620" r="${150*pul}" fill="#000" fill-opacity=".35" stroke="#ffd60a" stroke-width="5"/><text x="560" y="830" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="40" fill="#fff" stroke="#000" stroke-width="7" paint-order="stroke">SUSCRÍBETE</text><text x="560" y="872" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="24" letter-spacing="3" fill="#c8d2de" stroke="#000" stroke-width="5" paint-order="stroke">Y ACTIVA LA CAMPANA</text></g>`;
 // hueco para el video sugerido (16:9)
 g+=`<g opacity="${b}"><rect x="1010" y="460" width="660" height="371" rx="12" fill="#000" fill-opacity=".35" stroke="#fff" stroke-opacity=".8" stroke-width="4"/><text x="1340" y="890" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="36" fill="#fff" stroke="#000" stroke-width="7" paint-order="stroke">MIRA ESTE VIDEO</text></g>`;
 g+=`<text x="960" y="1010" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="30" letter-spacing="4" fill="#ffd60a" opacity="${a}" stroke="#000" stroke-width="6" paint-order="stroke">#MinutosCuriososRY</text>`;
 g+=vignette();g+=`<rect width="1920" height="1080" fill="#000" opacity="${1-clamp(t/.5,0,1)}"/>`;return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
