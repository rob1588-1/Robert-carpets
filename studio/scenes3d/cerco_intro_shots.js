//CUTS=[0,4.0,6.4,10.8,16.0]
//PARTS=cerco_fondo
// ===== ENTRADA: China está encerrada · 5 maneras de romper la jaula =====
const O=MW.U0,xy=MW.xy;
const DEFS=`<defs><filter id="sh" x="-20%" y="-50%" width="140%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#000" flood-opacity=".95"/></filter></defs>`;
const fade=(e,a)=>clamp(e/(a||.25),0,1);
function name(p,txt,e,sz,col){if(e<=0)return '';const [x,y,z]=proj(p,MW.cam);if(z>1)return '';return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz}" fill="${col||'#fff'}" opacity="${fade(e)}" stroke="#000" stroke-width="${sz*.045}" paint-order="stroke" filter="url(#sh)" letter-spacing="${sz*.06}">${txt}</text>`;}
function big(txt,x,y,e,sz,col,a){if(e<=0)return '';const k=1+.35*(1-eo(clamp(e/.3,0,1)));return `<g transform="translate(${x},${y}) scale(${k})" opacity="${fade(e,.12)}"><text text-anchor="${a||'middle'}" font-family="Oswald" font-weight="700" font-size="${sz}" fill="${col||'#fff'}" stroke="#000" stroke-width="${sz*.03}" paint-order="stroke" filter="url(#sh)" letter-spacing="2">${txt}</text></g>`;}
// número de la manera: disco arriba a la izquierda
function num(n,e){if(e<=0)return '';const k=.5+.5*back1(clamp(e/.35,0,1));return `<g transform="translate(170,170) scale(${k})" opacity="${fade(e,.12)}"><circle r="92" fill="#0b1420" fill-opacity=".82" stroke="#fff" stroke-width="7"/><text y="50" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="138" fill="#ffd21a">${n}</text></g>`;}
const back1=x=>1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
const mix=(a,b,u)=>a.clone().lerp(b,u);
const gapP=xy(25.45,126.4),gi=MW.idx(gapP);
const g5=MW.idx(xy(20.2,121.1));const G5=[.20,.36,.50,.635,.80].map(f=>MW.BP[Math.round(f*MW.NB)].clone().setY(9.2));
const TW=xy(23.7,120.95);
const SHOTS=[
 // 0 · la jaula se clava de norte a sur, la cámara sube desde el mar de China
 t=>{FONDO();MW.reset(t);O.cn.value=1;O.f0.value=88;O.f1.value=140;O.pa.value=1;MW.cage(t+1.2,{sp:.0165});
  const u=ease(clamp((t+1.0)/4.5,0,1)),v=t*.25;MW.at(mix(xy(23.6,129.4,3.4),xy(11.5,134.5,33),u).add(V3(v,0,0)),mix(xy(31.5,119,3.2),xy(27.2,121.8,0),u),lerp(52,44,u));return [[MW.s,MW.cam]];},
 // 1 · la primera es una trampa: tres destructores van al hueco y la reja cae
 t=>{FONDO();MW.reset(t+20);O.pa.value=1;O.bd.value=.7;MW.cage(99,{skip:[gi-2,gi+3],gapT:t-1.05});
  const d=V3(.80,0,.60).normalize(),sd=V3(-.6,0,.8);const k=t<1.05?t*1.9:1.05*1.9+.75*eo((t-1.05)/1.2);
  [[-2.6,0],[-5.6,.55],[-5.4,-1.5]].forEach(([a,b],i)=>MW.put(MW.CN[i],gapP.clone().addScaledVector(d,a-2.2+k).addScaledVector(sd,b),d,t));
  if(t>1.2){const q=Math.max(0,1-(t-1.2)/.5);MW.stl.color.set(0x8a1a12);MW.stl.emissive.setRGB(.30*q+.05,.004,.002);}
  const u=t/2.4;MW.at(gapP.clone().addScaledVector(d,lerp(-12.5,-11,u)).addScaledVector(sd,lerp(4.6,3.2,u)).setY(lerp(4.4,3.3,u)),gapP.clone().addScaledVector(d,-1).setY(1.5),44);return [[MW.s,MW.cam]];},
 // 2 · Taiwán rodeada: las luces se apagan de norte a sur y luego toda la región
 t=>{FONDO();MW.reset(t+40);O.night.value=.80;O.bd.value=.35;O.offC.value.copy(new THREE.Vector2(TW.x+1,TW.z-6.2));O.off.value=t<.55?0:lerp(0,13,Math.pow(clamp((t-.55)/1.25,0,1),1.1))+Math.pow(Math.max(0,t-1.8),1.6)*22;
  MW.sl.intensity=1.1;MW.sky.visible=false;MW.s.fog.color.set(0x1a2440);
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2+t*.10;const rx=4.6,rz=6.6;const p=TW.clone().add(V3(Math.cos(a)*rx,0,Math.sin(a)*rz));const dr=V3(-Math.sin(a)*rx,0,Math.cos(a)*rz).normalize();MW.put(MW.CN[i],p,dr,t);MW.glow(p.clone().setY(.5),1.1,0xff3a24,.55+.35*Math.sin(t*6+i));}
  const u=ease(clamp((t-1.5)/2.6,0,1));MW.at(mix(xy(18.6,122.6,13).add(V3(t*.35,0,0)),xy(9,128,60),u),mix(xy(23.5,121,0),xy(27,121.5,0),u),42);return [[MW.s,MW.cam]];},
 // 3 · la quinta: silencio, amanecer, una puerta de la jaula se abre sola
 t=>{FONDO();MW.reset(t*.8+60);MW.sunrise();O.bd.value=.4;O.f0.value=45;O.f1.value=130;const a=ease(clamp((t-1.5)/3.2,0,1))*1.45;MW.cage(99,{open:[g5,g5+5,-a]});
  const c=MW.BP[g5].clone().lerp(MW.BP[g5+5],.5);const u=ease(t/5.4);MW.at(c.clone().add(V3(lerp(-13,-8.2,u),lerp(2.0,2.7,u),lerp(2.6,1.2,u))),c.clone().add(V3(4,3.1,0)),46);return [[MW.s,MW.cam]];},
 // 4 · dentro de la jaula, mirando al Pacífico: las cinco puertas
 t=>{FONDO();MW.reset(t*.8+80);MW.sunrise();O.cn.value=1;O.pa.value=1;O.bd.value=.7;O.f0.value=60;O.f1.value=125;MW.cage(99);const u=ease(t/5.6);
  MW.at(mix(xy(33.5,110.5,17),xy(30.5,113.5,14),u),mix(xy(23,123.5,2),xy(22.4,124.2,2.4),u),lerp(60,57,u));return [[MW.s,MW.cam]];},
];
function labels(i,t){let o='';
 if(i==0){o+=name(xy(33.5,109,.5),'CHINA',t+.2,118);o+=name(xy(36.2,128.2,.3),'COREA DEL SUR',t-2.9,38);o+=name(xy(15.2,107.2,.3),'VIETNAM',t-3.0,38);o+=name(xy(30.6,134.2,.5),'JAPÓN',t-2.7,50);o+=name(xy(22.2,124.4,.3),'TAIWÁN',t-1.95,46);o+=name(xy(17.6,124.6,.3),'FILIPINAS',t-2.4,46);o+=big('5 MANERAS',1330,985,t-1.9,120);}
 if(i==1){o+=num(1,t-.05);if(t>1.25)MW.CN.slice(0,3).forEach((S,k)=>{const [x,y]=proj(S.position.clone().add(V3(-.16,.32,-.12)),MW.cam),e=t-1.25-k*.08;if(e>0){const z=[84,104,118][k]+60*(1-eo(clamp(e/.25,0,1)));o+=`<g transform="translate(${x},${y})" stroke="#ff2a1a" stroke-width="7" fill="none" opacity="${fade(e,.1)}" filter="url(#sh)">`+[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>`<path d="M${a*z},${b*(z-26)}V${b*z}H${a*(z-26)}"/>`).join('')+'</g>';}});}
 if(i==2){o+=num(2,t-.05);o+=name(xy(23.7,123.0,.3),'TAIWÁN',t<1.9?t-.2:0,58);o+=name(xy(25.6,116.8,.3),'CHINA',t<1.9?t-.2:0,64);[['TELÉFONOS',1.75],['CARROS',2.55],['COMPUTADORAS',3.3]].forEach(([w,a],k)=>{const e=t-a;if(e<=0)return;const off=e>.62&&k<2;const c=off?'#5a6472':'#fff';o+=big(w,[330,790,1450][k],930,e,92,c);if(off)o+=`<path d="M${[105,640][k]},902h${[450,300][k]*clamp((e-.62)/.15,0,1)}" stroke="#ff2a1a" stroke-width="10"/>`;});}
 if(i==3){o+=num(5,t-.05);o+=big('SIN UN SOLO DISPARO',960,900,t<3.3?t-1.9:0,92);o+=big('¿YA EMPEZÓ?',960,900,t-3.4,120);}
 if(i==4){[['CHINA',28.5,114.5,84],['TAIWÁN',23.6,120.9,46],['JAPÓN',33.6,132.5,46],['FILIPINAS',15.2,121.2,46]].forEach(([n,a,b,z],k)=>{o+=name(xy(a,b,.4),n,t-.1-k*.1,z);});G5.forEach((p,k)=>{const e=t-.35-k*.28;if(e<=0)return;const [x,y]=proj(p,MW.cam);const z=.5+.5*back1(clamp(e/.35,0,1));o+=`<g transform="translate(${x},${y}) scale(${z})" opacity="${fade(e,.12)}"><circle r="58" fill="#0b1420" fill-opacity=".85" stroke="#fff" stroke-width="5"/><text y="31" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="86" fill="#ffd21a">${k+1}</text></g>`;});o+=big('¿CUÁL ESCOGERÍAS TÚ?',960,960,t-3.3,112);}
 return o;}
