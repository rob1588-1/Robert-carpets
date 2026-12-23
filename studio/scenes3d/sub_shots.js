// ---------- tomas: submarino bajo el hielo (64 s; 19–32 y 44–56 son mapas del video original) ----------
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
function proj(p,cam){const v=p.clone().project(cam);return [(v.x+1)/2*W,(1-v.y)/2*H,v.z<1];}
const MAPS=[5];
const SHOTS=[
 t=>{UI.go(t,'ancho');return [[UI.s,UI.cam]];},        // 0 se acerca bajo el hielo
 t=>{UI.go(t+5,'escotillas');return [[UI.s,UI.cam]];},  // 1 dieciséis escotillas
 t=>{UI.go(t+6.6,'lado');return [[UI.s,UI.cam]];},      // 2 Borei ruso entero, 170 m
 t=>{CR.go(t,2.8);return [[CR.s,CR.cam]];},           // 3 casco transparente: sala de control y tripulación
 t=>{SV.go(t);return [[SV.s,SV.cam]];},                 // 4 vista de satélite: no lo encuentra
 t=>[],                                                 // 5 VIDEO ORIGINAL 19–56 (mapa, lanzamiento, radares)
 t=>{UI.go(t,'fin');return [[UI.s,UI.cam]];},           // 6 los ocho Borei se pierden en la niebla
];
const CAPS=[[0, "¿SABÍAS QUE HAY|UN SUBMARINO"], [1.86, "ESCONDIDO BAJO EL HIELO"], [3.43, "QUE PUEDE LANZAR|DIECISÉIS MISILES"], [5.22, "SIN SALIR A LA SUPERFICIE?"], [6.62, "ES UN BOREI RUSO."], [7.82, "MIDE CIENTO SETENTA METROS,"], [9.22, "MÁS QUE UN CAMPO Y MEDIO|DE FÚTBOL,"], [10.8, "Y ES UNO DE LOS SUBMARINOS|MÁS SILENCIOSOS DE RUSIA."], [12.6, "DENTRO VIVEN MÁS|DE CIEN MARINEROS"], [13.86, "QUE PASAN MESES|SIN VER EL SOL."], [15.43, "NAVEGA POR EL ÁRTICO,"], [16.65, "DONDE EL HIELO LO TAPA|DE LOS SATÉLITES."], [19, ""], [56.03, "RUSIA YA TIENE OCHO|COMO ESTE,"], [57.82, "Y ESTÁ CONSTRUYENDO MÁS."], [59.22, "Y NADIE SABE DÓNDE ESTÁN|AHORA MISMO."], [61.23, "¿CREES QUE EL HIELO ES EL|MEJOR ESCONDITE DEL MUNDO?"]];
const CY=1610;
function cap(txt,e){if(e<=0||!txt)return '';const o=clamp(e/.1,0,1),k=1+.06*(1-eo(clamp(e/.18,0,1)));const L=txt.split('|');return `<g transform="translate(540,${CY}) scale(${k})" opacity="${o}">`+L.map((l,i)=>`<text y="${i*74}" text-anchor="middle" font-family="Oswald" font-weight="600" font-size="64" fill="#fff" filter="url(#sh)">${l}</text>`).join('')+'</g>';}
function topL(a,b,e){if(e<=0)return '';const o=clamp(e/.2,0,1),k=1+.1*(1-eo(clamp(e/.3,0,1)));return `<g opacity="${o}" transform="translate(540,330) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="#ffd21a" stroke="#000" stroke-width="2" filter="url(#sh)">${a}</text>`+(b?`<text y="70" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#fff" filter="url(#sh)">${b}</text>`:'')+'</g>';}
const TOPS={0:['16 MISILES','BAJO EL HIELO',.4],1:['16 ESCOTILLAS','',.3],2:['CLASE BOREI','RUSIA',.3],3:['+100 MARINEROS','MESES BAJO EL HIELO',.3]};
function flagRU(x,y,r,e){if(e<=0)return '';const o=clamp(e/.3,0,1);return `<g opacity="${o}"><clipPath id="fc"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#fc)"><rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r/3}" fill="#fff"/><rect x="${x-r}" y="${y-r/3}" width="${2*r}" height="${2*r/3}" fill="#1c3f94"/><rect x="${x-r}" y="${y+r/3}" width="${2*r}" height="${2*r/3}" fill="#d52b1e"/></g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="5"/></g>`;}
function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);
 if(i==2){o+=flagRU(540,560,58,lt-.6);o+=sizeBar(lt);}
 if(i==6){o+=lt<5.2?topL('8 BOREI','EN SERVICIO',lt-.2):topL('¿EL MEJOR','ESCONDITE?',lt-5.2);}
 if(i==4)o+=hud(lt);
 return o;}
function sizeBar(t){if(t<1.2)return '';const e=eo(clamp((t-1.2)/.8,0,1));const b=UI.sub.localToWorld(new THREE.Vector3(20,-3.2,0)),st=UI.sub.localToWorld(new THREE.Vector3(-20.5,-3.2,0));const [x1,y1]=proj(b,UI.cam),[x0,y0]=proj(st,UI.cam);const xm=x0+(x1-x0)*e;
 return `<g stroke="#ffd21a" stroke-width="5" fill="#ffd21a"><line x1="${x0}" y1="${y0}" x2="${xm}" y2="${y1}"/><line x1="${x0}" y1="${y0-22}" x2="${x0}" y2="${y0+22}"/>${e>.98?`<line x1="${x1}" y1="${y1-22}" x2="${x1}" y2="${y1+22}"/>`:''}</g><text x="${(x0+x1)/2}" y="${y0+80}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="72" fill="#ffd21a" opacity="${e}" filter="url(#sh)">170 M</text>`;}
function hud(t){const bl=Math.floor(t*3)%2;const sy=300+((t*420)%1300);let o=`<g fill="none" stroke="#bfffd0" stroke-width="4" opacity=".9"><path d="M90 260h90M90 260v90M990 260h-90M990 260v90M90 1480h90M90 1480v-90M990 1480h-90M990 1480v-90"/><circle cx="540" cy="870" r="120"/><path d="M540 700v80M540 960v80M370 870h80M630 870h80"/></g>`;
 o+=`<rect x="80" y="${sy}" width="920" height="6" fill="#bfffd0" opacity=".35"/>`;
 o+=`<g font-family="Oswald" font-weight="600" fill="#bfffd0" filter="url(#sh)"><text x="110" y="240" font-size="40">SATÉLITE · OCÉANO ÁRTICO</text><text x="970" y="240" font-size="40" text-anchor="end">${(84.2+t*.01).toFixed(2)}°N</text></g>`;
 if(t>.8)o+=`<g opacity="${bl?1:.35}"><rect x="250" y="1060" width="580" height="84" rx="8" fill="#000" opacity=".55"/><text x="540" y="1120" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#ff4a3a">OBJETIVO: NO DETECTADO</text></g>`;return o;}
const DEFS=`<defs><filter id="sh" x="-20%" y="-50%" width="140%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity=".9"/></filter></defs>`;
const ov=document.getElementById('ov');
function shotAt(t){const i=Math.min(SHOTS.length-1,CUTS.filter(c=>t>=c).length-1);return [i,t-CUTS[i]];}
// OVL=true: solo rótulos sobre fondo transparente (para ponerlos encima de los mapas del video original)
function render(t){const [i,lt]=shotAt(t);const NS=3;
 if(window.OVL||MAPS.includes(i)){AX.clearRect(0,0,W,H);}
 else for(let k=0;k<NS;k++){const tt=Math.max(0,lt-k*(1/60)/NS);const passes=SHOTS[i](tt);R.setClearColor(0x000000,1);R.clear();passes.forEach((p,j)=>{if(j>0)R.clearDepth();R.render(p[0],p[1]);});AX.globalAlpha=1/(k+1);AX.drawImage(R.domElement,0,0);}
 AX.globalAlpha=1;
 let o=DEFS;o+=labels(i,lt);const cc=CAPS.filter(c=>t>=c[0]).pop();o+=cap(cc[1],t-cc[0]);
 if(!window.OVL)[4,6].forEach(j=>{const d=t-CUTS[j];if(d>=0&&d<.18)o+=`<rect width="1080" height="1920" fill="#fff" opacity="${.45*(1-d/.18)}"/>`;});
 ov.innerHTML=o;}
window.render=render;
(function wait(){if(pend>0||!document.fonts){setTimeout(wait,50);return;}document.fonts.load('600 64px Oswald').then(()=>document.fonts.ready).then(()=>{render(0);window.READY=true;});})();
