//CUTS=[0,3.6,6.5,10.7,14.9]
//PARTS=cerco_comun,cerco_modelos,cerco_f35,cerco_cazajp
// ===== 1. SALIR POR LA FUERZA · mar realista: 0 la flota china · 1 portaaviones reales · 2 el avión japonés los mira · 3 en guerra: visto por el periscopio del cazador =====
ld('lia','crc_liaoning.jpg',1);ld('fuj','crc_fujian.jpg',1);
const SE=(()=>{const s=new THREE.Scene();lights(s);const sky=mkSky();s.add(sky);const oc=mkOcean();s.add(oc);
 const cv=cnify(mkCV(),[30,-150,62]);s.add(cv);const w0=mkWake(2600,64);w0.position.x=-150;cv.add(w0);
 const POS=[[620,-300],[620,300],[260,-520],[260,520],[-160,-420],[-160,420],[-620,-260],[-620,260],[980,0],[-1000,0],[640,-760],[640,760]];
 const D=POS.map((p,i)=>{const d=cnify(mkDDG(String(101+i*7)),[17,-70,30]);s.add(d);const w=mkWake(1500,30);w.position.x=-75;d.add(w);return d;});
 const p3=new THREE.Group();[[0,0,0],[-17,1.5,-15]].forEach(q=>{const j=mkJP();j.position.set(...q);p3.add(j);});s.add(p3);const cam=new THREE.PerspectiveCamera(40,W/H,1,90000);
 function go(t,v){const x=t*(v||14);cv.position.set(x,Math.sin(t*.5)*.3,0);cv.rotation.x=Math.sin(t*.5)*.003;D.forEach((d,i)=>{d.visible=true;d.position.set(POS[i][0]+x,Math.sin(t*.7+i)*.4,POS[i][1]);d.rotation.set(Math.sin(t*.6+i)*.008,0,Math.sin(t*.8+i)*.004);});cv.visible=true;[cv,...D].forEach(o=>{waveBig(o,t);['flag','flag2'].forEach(k=>o.userData[k]&&waveFlag(o.userData[k],t));});oc.material.uniforms.t.value=t;p3.visible=false;}
 return {s,cam,cv,D,p3,go,at(p,q,f){look(cam,p,q,f);sky.position.copy(cam.position);}};})();
// fotos reales con zoom lento
const FO2=(()=>{const s=new THREE.Scene();const cam=new THREE.OrthographicCamera(-8,8,4.5,-4.5,.1,10);cam.position.z=5;const m=['lia','fuj'].map(()=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({toneMapped:false}));s.add(q);return q;});
 return {s,cam,go(k,u){m.forEach((q,i)=>{q.visible=i==k;if(!q.material.map){q.material.map=TX[['lia','fuj'][i]];q.material.map.colorSpace=THREE.SRGBColorSpace;q.material.needsUpdate=true;}});const q=m[k],a=k?856/388:982/560;const h=k?9.6:9.6,sc=lerp(1.02,1.12,u);q.scale.set(h*a*sc,h*sc,1);q.position.set(k?lerp(.9,-.3,u):lerp(-.2,.2,u),k?0:lerp(-.15,.1,u),0);}};})();
const SHOTS=[
 // 0 · la marina con más barcos del mundo: la cámara baja sobre la flota
 t=>{SE.go(t+5,16);const x=(t+5)*16,u=ease(t/3.8);SE.at(V3(x+lerp(1130,760,u),lerp(250,62,u),lerp(330,190,u)),V3(x+lerp(200,110,u),lerp(0,34,u),lerp(-60,-8,u)),42);return [[SE.s,SE.cam]];},
 // 1 · portaaviones reales Liaoning y Fujian
 t=>{const k=t<1.45?0:1;FO2.go(k,k?(t-1.45)/1.45:t/1.45);return [[FO2.s,FO2.cam]];},
 // 2 · el avión japonés los mira desde arriba
 t=>{SE.go(t+20,16);const x=(t+20)*16;const p=V3(x-150+t*30,285+Math.sin(t*1.1)*1.0,215);SE.p3.visible=true;SE.p3.position.copy(p);SE.p3.rotation.set(-.12+Math.sin(t*.9)*.02,0,0);const u=t/4.2;SE.at(p.clone().add(V3(lerp(-25,-13,u),lerp(17,16,u),lerp(19,22,u))),p.clone().add(V3(lerp(5,4,u),lerp(-9.5,-10.5,u),-14)),46);return [[SE.s,SE.cam]];},
 // 3 · en guerra: periscopio de un submarino cazador
 t=>{SE.go(t+40,9);const x=(t+40)*9;SE.D.forEach((d,i)=>d.visible=i==1||i==3||i==5);SE.cv.visible=true;const u=ease(clamp((t-1.4)/1.6,0,1));SE.at(V3(x+560,7+Math.sin(t*1.3)*.7,1180),V3(x+lerp(180,30,ease(t/4.2)),16,0),lerp(22,11,u));return [[SE.s,SE.cam]];},
];
function labels(i,t){let o='';
 if(i==0){o+=num(1,t-.15);o+=big('SALIR POR LA FUERZA',1010,985,t-.6,124);}
 if(i==1){o+=big('LA MARINA CON MÁS BARCOS',960,890,t-.25,92);o+=big('DEL MUNDO',960,1000,t-.7,92);}
 if(i==2){const q=SE.p3.position.clone().add(V3(-1,5.0,0));o+=name(q,'CAZAS JAPONESES',t-.7,60,'#fff',SE.cam);}
 if(i==3){const a=Math.sin(t*1.3)*.4;let tk='';for(let k=-24;k<=24;k++)tk+=`<path d="M${k*20},${k%5?-9:-20}V${k%5?9:20}"/><path d="M${k%5?-9:-20},${k*20}H${k%5?9:20}"/>`;
  o+=`<defs><radialGradient id="pv" gradientUnits="userSpaceOnUse" cx="960" cy="540" r="530"><stop offset=".80" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></radialGradient></defs><rect width="1920" height="1080" fill="#0a3a2a" opacity=".22"/><path fill-rule="evenodd" fill="#020403" d="M0,0H1920V1080H0zM960,20a520,520 0 1,0 .1,0z"/><circle cx="960" cy="540" r="520" fill="url(#pv)" stroke="#1b2420" stroke-width="10"/><g transform="translate(960,540)" stroke="#0c0f0d" stroke-width="3" opacity=".9"><path d="M-510,0H-60M60,0H510M0,-510V-60M0,60V510"/>${tk}</g>`;
  if(t>2.6)o+=target(960,540,150,t-2.6);o+=big('CADA HUECO, UN CAZADOR',960,985,t-1.5,92);}
 return o;}
