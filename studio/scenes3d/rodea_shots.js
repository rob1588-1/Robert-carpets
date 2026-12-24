// ---------- tomas: EE. UU. rodea a China, parte 1 (vertical, ~27 s) ----------
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
function proj(p,cam){const v=p.clone().project(cam);return [(v.x+1)/2*W,(1-v.y)/2*H,v.z<1];}
const B={hum:[36.96,127.03],osan:[37.09,127.03],misawa:[40.70,141.37],yokota:[35.75,139.35],yokosuka:[35.28,139.67],iwakuni:[34.15,132.24],sasebo:[33.16,129.72],kadena:[26.35,127.77],futenma:[26.27,127.75],
 guam:[13.44,144.79],luzon:[18.3,121.6],palawan:[9.8,118.7],darwin:[-12.46,130.84],taiwan:[23.7,121.0]};
const P=(k,z)=>{const b=B[k];return AP.xy(b[0],b[1],z);};
const RING=['hum','misawa','yokosuka','iwakuni','sasebo','kadena','taiwan','luzon','palawan','darwin','guam'];
const T0=[38.2,126.8],CNc=[33,110];
let TROOPS_ON=false;
const SHOTS=[
 // 0 China está rodeada: caída desde lo alto, China se pinta con su bandera, anillos que se cierran
 t=>{AP.prep();AP.reset();const m=AP.mat.uniforms;m.k.value=0;m.li.value=1;const e=ease(clamp(t/2.6,0,1));
  AP.CN.material.opacity=eo(clamp((t-.3)/.5,0,1))*(.78+.22*Math.max(0,Math.sin(t*14))*(t<1.2?1:0));AP.BD.material.opacity=.7;AP.AL.material.opacity=0;
  RING.forEach((k,i)=>{const a=t-1.0-i*.12;if(a>0){AP.pulse(P(k),a,lerp(9,3,eo(clamp(a/.6,0,1))),0x5fe8ff);AP.dot(P(k),2.2,0x9ff2ff);}});
  const c=AP.xy(25,122);AP.look(V3(c.x-6,c.y-lerp(40,60,e),lerp(240,95,e)),V3(c.x,c.y+lerp(10,2,e),0),40);return [[AP.s,AP.cam]];},
 // 1 +80.000 soldados en un arco de islas de Corea a Australia: el haz de luz recorre la cadena
 t=>{AP.prep();AP.reset();AP.mat.uniforms.k.value=0;AP.CN.material.opacity=.8;AP.BD.material.opacity=.7;AP.AL.material.opacity=eo(clamp((t-.4)/1.5,0,1))*.85;const p=eo(clamp((t-.15)/2.6,0,1));
  AP.beam('ch',AP.chainC,p,.35,0x4fd8ff);const hp=AP.chainC.getPoint(Math.max(.001,p));AP.dot(hp,5,0xffffff);AP.dot(hp,9,0x4fd8ff,.8);
  ['hum','misawa','yokosuka','kadena','taiwan','luzon','palawan','darwin'].forEach((k,i)=>{const a=t-.3-i*.3;if(a>0){AP.dot(P(k),2.6,0x9ff2ff);AP.pulse(P(k),a,3.2,0x5fe8ff,.8);}});
  const u=ease(clamp(t/3.2,0,1));const c=AP.xy(lerp(30,6,u),lerp(124,126,u));AP.look(V3(c.x-30,c.y-42,72),V3(c.x+2,c.y+4,0),44);return [[AP.s,AP.cam]];},
 // 2 la primera cadena de islas: vista desde el Pacífico hacia China, aliados en azul
 t=>{AP.prep();AP.reset();AP.mat.uniforms.k.value=0;AP.CN.material.opacity=.8;AP.BD.material.opacity=.7;AP.AL.material.opacity=eo(clamp(t/.8,0,1))*.9;
  AP.beam('ch',AP.chainC,1,.35+.08*Math.sin(t*6),0x4fd8ff);RING.slice(0,10).forEach((k,i)=>AP.dot(P(k),2.4+.6*Math.sin(t*5+i),0x9ff2ff));
  const u=ease(clamp(t/3,0,1));const c=AP.xy(18,124);AP.look(V3(c.x+lerp(44,36,u),c.y+lerp(-72,-62,u),lerp(96,86,u)),V3(c.x-4,c.y+6,0),44);return [[AP.s,AP.cam]];},
 // 3 objetivo: que la marina china no salga al Pacífico. Barcos chinos frenados por el muro de luz
 t=>{AP.prep();AP.reset();AP.mat.uniforms.k.value=0;AP.CN.material.opacity=.8;AP.BD.material.opacity=.7;AP.AL.material.opacity=.7;
  AP.beam('ch',AP.chainC,1,.3,0x4fd8ff);AP.wall.visible=true;AP.wall.scale.z=lerp(0,6,eo(clamp((t-.2)/1,0,1)));AP.wall.material.uniforms.o.value=1;AP.wall.material.uniforms.p.value=1;AP.wall.material.uniforms.t.value=t;
  const st=[[31,122.4],[30,123],[28.5,121.8],[22.5,116.5],[20,114]],en=[[28.6,127.2],[27.2,126.3],[25.6,124.6],[21.8,119.9],[19.5,119.4]];
  AP.SH.forEach((sh,i)=>{const k=clamp((t-.1)/2.4,0,1),e=eo(k);const a=AP.xy(...st[i]),b=AP.xy(...en[i]);sh.visible=true;sh.position.copy(a.clone().lerp(b,e)).setZ(.15);sh.rotation.z=Math.atan2(b.y-a.y,b.x-a.x);sh.userData.wk.material.opacity=.55*(1-k*k);
   if(t>2.5){const q=t-2.5-i*.05;if(q>0){AP.pulse(b,q,3,0xff3a2a);AP.dot(b,3,0xff5a3a);}}});
  const u=ease(clamp(t/3.6,0,1));const c=AP.xy(26,123);AP.look(V3(c.x-lerp(20,10,u),c.y-lerp(30,24,u),lerp(30,22,u)),V3(c.x+2,c.y+3,0),46);return [[AP.s,AP.cam]];},
 // 4 Corea del Sur ≈24.000 (mapa de día, alejado) con soldados de EE. UU. sobre el mapa
 t=>{AP.prep();AP.reset();AP.mat.uniforms.k.value=1;AP.CN.material.opacity=.55;AP.BD.material.opacity=.9;AP.AL.material.opacity=.8;
  ['hum','osan'].forEach((k,i)=>{AP.pulse(P(k),t+i*.3,2.4,0x5fe8ff);AP.dot(P(k),1.4,0xffffff);});
  const c=AP.xy(36.2,127.9);troops(t,c,1.25);TROOPS_ON=true;const u=ease(clamp(t/3.2,0,1));AP.look(V3(c.x-lerp(8,4,u),c.y-lerp(34,30,u),lerp(30,26,u)),V3(c.x,c.y+2,0),42);return [[AP.s,AP.cam]];},
 // 5 Japón ≈53.000: la cámara recorre Japón, las bases se encienden, sale un portaaviones
 t=>{AP.prep();AP.reset();AP.mat.uniforms.k.value=1;AP.CN.material.opacity=.45;AP.BD.material.opacity=.9;AP.AL.material.opacity=eo(clamp(t/.5,0,1))*.72;
  ['misawa','yokota','yokosuka','iwakuni','sasebo'].forEach((k,i)=>{const a=t-.2-i*.45;if(a>0){AP.dot(P(k),1.8,0xffffff);AP.pulse(P(k),a,2.6,0x5fe8ff);}});
  const y0=P('yokosuka');AP.CV.visible=true;AP.CV.position.copy(y0).add(V3(.5+t*.7,-1.2-t*.5,.12));AP.CV.rotation.z=-.6;AP.CV.scale.setScalar(.8);
  const u=ease(clamp(t/4,0,1));const c=AP.xy(lerp(38,34,u),lerp(139,132.5,u));AP.look(V3(c.x+lerp(10,6,u),c.y-lerp(24,20,u),lerp(40,32,u)),V3(c.x,c.y+1.5,0),44);return [[AP.s,AP.cam]];},
 // 6 la mitad en Okinawa: noche, abanicos de radar desde Kadena
 t=>{AP.prep();AP.reset();AP.mat.uniforms.k.value=.25;AP.CN.material.opacity=.4;AP.BD.material.opacity=.9;AP.AL.material.opacity=.85;const k=P('kadena');
  AP.fan(0,k,eo(clamp((t-.3)/.5,0,1)),14,1.9+Math.sin(t*1.2)*.5);AP.fan(1,k,eo(clamp((t-.6)/.5,0,1)),11,3.3+Math.sin(t*1.5+1)*.45);
  AP.pulse(k,t,3,0xffa040);AP.dot(k,2.4,0xffd0a0);AP.dot(P('futenma'),1.6,0xffd0a0);
  const u=ease(clamp(t/3.9,0,1));AP.look(V3(k.x+lerp(-9,-4,u),k.y-lerp(15,10,u),lerp(16,11,u)),V3(k.x+.5,k.y+1,0),44);return [[AP.s,AP.cam]];},
 // 7 se aleja: toda la cadena encendida y, al fondo, Guam (lo que viene)
 t=>{AP.prep();AP.reset();AP.mat.uniforms.k.value=0;AP.CN.material.opacity=.8*(.85+.15*Math.sin(t*8));AP.BD.material.opacity=.7;AP.AL.material.opacity=.7;
  AP.beam('ch',AP.chainC,1,.4,0x4fd8ff);RING.slice(0,10).forEach(k=>AP.dot(P(k),2.6,0x9ff2ff));const g=P('guam');AP.pulse(g,t,lerp(2,6,eo(clamp((t-1.2)/1,0,1))),0xffd21a,eo(clamp((t-1.2)/.6,0,1)));if(t>1.2)AP.dot(g,3,0xffe080);
  const u=ease(clamp(t/3.5,0,1));const c=AP.xy(20,128);AP.look(V3(c.x+lerp(-4,6,u),c.y-lerp(45,70,u),lerp(60,120,u)),V3(c.x+lerp(0,6,u),c.y+lerp(4,0,u),0),42);return [[AP.s,AP.cam]];},
];
const MAPS=[];
const CY=1610;
function topL(a,b,e){if(e<=0)return '';const o=clamp(e/.2,0,1),k=1+.1*(1-eo(clamp(e/.3,0,1)));return `<g opacity="${o}" transform="translate(540,330) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="104" fill="#ffd21a" stroke="#000" stroke-width="2" filter="url(#sh)">${a}</text>`+(b?`<text y="74" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="56" fill="#fff" filter="url(#sh)">${b}</text>`:'')+'</g>';}
function flagC(code,x,y,r,e){if(e<=0)return '';const o=clamp(e/.25,0,1),k=.6+.4*eo(clamp(e/.35,0,1));let f='';
 if(code=='us'){for(let i=0;i<13;i++)f+=`<rect x="${-r}" y="${-r+i*2*r/13}" width="${2*r}" height="${2*r/13+1}" fill="${i%2?'#fff':'#b22234'}"/>`;f+=`<rect x="${-r}" y="${-r}" width="${r*.95}" height="${r*14/13}" fill="#3c3b6e"/>`;for(let i=0;i<4;i++)for(let j=0;j<4;j++)f+=`<circle cx="${-r+r*.15+j*r*.22}" cy="${-r+r*.18+i*r*.25}" r="${r*.045}" fill="#fff"/>`;}
 if(code=='kr'){f=`<rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" fill="#fff"/><circle r="${r*.42}" fill="#cd2e3a"/><path d="M${-r*.42},0 a${r*.21},${r*.21} 0 0,0 ${r*.42},0 a${r*.21},${r*.21} 0 0,1 ${r*.42},0 a${r*.42},${r*.42} 0 0,1 ${-r*.84},0Z" fill="#0047a0"/>`;
  [[-1,-1],[1,1],[1,-1],[-1,1]].forEach(([a,b])=>{f+=`<g transform="translate(${a*r*.62},${b*r*.62}) rotate(${a*b>0?-45:45})">${[0,1,2].map(q=>`<rect x="${-r*.16}" y="${-r*.1+q*r*.08}" width="${r*.32}" height="${r*.05}" fill="#000"/>`).join('')}</g>`;});}
 if(code=='jp'){f=`<rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" fill="#fff"/><circle r="${r*.5}" fill="#bc002d"/>`;}
 if(code=='cn'){f=`<rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" fill="#de2910"/><text x="${-r*.35}" y="${-r*.05}" font-size="${r*.9}" fill="#ffde00" text-anchor="middle">★</text>`;}
 return `<g transform="translate(${x},${y}) scale(${k})" opacity="${o}"><clipPath id="fc${code}${x|0}"><circle r="${r}"/></clipPath><g clip-path="url(#fc${code}${x|0})">${f}</g><circle r="${r}" fill="none" stroke="#fff" stroke-width="5"/></g>`;}
function tag(p,txt,e,sz,col,dy){if(e<=0)return '';const [x,y,ok]=proj(p,AP.cam);if(!ok)return '';const o=clamp(e/.25,0,1);return `<text x="${x}" y="${y+(dy||0)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz||46}" fill="${col||'#fff'}" opacity="${o}" stroke="#000" stroke-width="1.5" filter="url(#sh)" letter-spacing="2">${txt}</text>`;}
function counter(n,e){return Math.round(n*eo(clamp(e/1.2,0,1))).toLocaleString('es-ES').replace(/,/g,'.');}
function labels(i,lt){let o='';const A=AP.xy;
 if(i==0){o+=topL('CHINA','RODEADA',lt-1.1);o+=tag(A(34,103),'CHINA',lt-.5,64);}
 if(i==1){o+=topL('+80.000','SOLDADOS DE EE. UU.',lt-.3);o+=flagC('us',540,560,58,lt-.6);o+=tag(A(36,128.5),'COREA DEL SUR',lt-.3,38);o+=tag(A(37,138),'JAPÓN',lt-.6,44);o+=tag(A(23.7,121),'TAIWÁN',lt-1.2,38);o+=tag(A(13,122.5),'FILIPINAS',lt-1.6,40);o+=tag(A(-24,134),'AUSTRALIA',lt-2.2,48);}
 if(i==2){o+=topL('PRIMERA CADENA','DE ISLAS',lt-.3);o+=tag(A(37.5,139),'JAPÓN',lt-.3,40);o+=tag(A(36,128),'COREA DEL SUR',lt-.4,30);o+=tag(A(23.7,121),'TAIWÁN',lt-.5,32);o+=tag(A(12.5,122),'FILIPINAS',lt-.6,36);o+=tag(A(34,108),'CHINA',lt,60);o+=tag(A(14,140),'OCÉANO PACÍFICO',lt-.6,40,'#9fe8ff');}
 if(i==3){o+=topL('CERRADO','EL PASO AL PACÍFICO',lt-2.4);o+=tag(A(30.5,124.8),'MAR DE CHINA ORIENTAL',lt-.2,32,'#cfe9ff');}
 if(i==4){o+=topL('≈'+counter(24000,lt-.3),'SOLDADOS EN COREA DEL SUR',lt-.3);o+=flagC('kr',440,560,52,lt-.4);o+=flagC('us',640,560,52,lt-.6);o+=tag(A(34.2,126.9),'SOLDADOS DE EE. UU.',lt-.9,40,'#fff');o+=tag(A(39,126),'COREA DEL NORTE',lt,32,'#ddd');}
 if(i==5){o+=tag(A(38.6,139.6),'JAPÓN',lt-.2,78,'#fff');o+=tag(A(35.6,128.1),'COREA DEL SUR',lt-.3,38);o+=tag(A(43.5,128),'CHINA',lt-.3,50);o+=tag(A(46,137),'RUSIA',lt-.4,44,'#ddd');o+=tag(A(33,145),'OCÉANO PACÍFICO',lt-.5,36,'#9fe8ff');o+=tag(A(39.2,134.5),'MAR DE JAPÓN',lt-.5,30,'#9fe8ff');o+=topL('≈'+counter(53000,lt-.3),'SOLDADOS EN JAPÓN',lt-.3);o+=flagC('jp',440,560,52,lt-.4);o+=flagC('us',640,560,52,lt-.6);
  [['misawa','MISAWA'],['yokota','YOKOTA'],['yokosuka','YOKOSUKA'],['iwakuni','IWAKUNI'],['sasebo','SASEBO']].forEach(([k,n],j)=>o+=tag(P(k),n,lt-.2-j*.45,32,'#ffd21a',-34));}
 if(i==6){o+=topL('LA MITAD','EN UNA SOLA ISLA',lt-.4);o+=tag(A(27.4,128.6),'JAPÓN',lt-.2,40,'#fff');o+=tag(A(24.6,121.1),'TAIWÁN',lt-.3,40);o+=tag(A(28.5,123.5),'CHINA ▸',lt-.4,36,'#ffb0a0');o+=tag(P('kadena'),'OKINAWA',lt-.2,52,'#fff',90);o+=tag(P('kadena'),'KADENA',lt-.7,32,'#ffd21a',-36);}
 if(i==7){o+=tag(A(34,108),'CHINA',lt,60);o+=tag(A(37.5,139),'JAPÓN',lt,40);o+=tag(A(36,128.2),'COREA DEL SUR',lt,28);o+=tag(A(23.7,121.3),'TAIWÁN',lt,30);o+=tag(A(12.5,122),'FILIPINAS',lt,36);o+=tag(A(-22,134),'AUSTRALIA',lt,44);o+=tag(P('guam'),'GUAM',lt-1.3,46,'#ffd21a',-40);}
 return o;}
const DEFS=`<defs><filter id="sh" x="-20%" y="-50%" width="140%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity=".9"/></filter></defs>`;
const ov=document.getElementById('ov');
function shotAt(t){const i=Math.min(SHOTS.length-1,CUTS.filter(c=>t>=c).length-1);return [i,t-CUTS[i]];}
function render(t){const [i,lt]=shotAt(t);const NS=3;TROOPS.forEach(x=>x.visible=false);(window.HIDE||[]).forEach(x=>x.visible=false);
 for(let k=0;k<NS;k++){const tt=Math.max(0,lt-k*(1/60)/NS);const passes=SHOTS[i](tt);R.setClearColor(0x000000,1);R.clear();passes.forEach((p,j)=>{if(j>0)R.clearDepth();R.render(p[0],p[1]);});AX.globalAlpha=1/(k+1);AX.drawImage(R.domElement,0,0);}
 AX.globalAlpha=1;let o=DEFS;o+=(window.LBL||labels)(i,lt);
 CUTS.slice(1).forEach(c=>{const d=t-c;if(d>=0&&d<.16)o+=`<rect width="1080" height="1920" fill="#fff" opacity="${.4*(1-d/.16)}"/>`;});
 ov.innerHTML=o;}
window.render=render;
(function wait(){if(pend>0||!document.fonts){setTimeout(wait,50);return;}document.fonts.load('600 64px Oswald').then(()=>document.fonts.ready).then(()=>{render(0);window.READY=true;});})();
