//CUTS=[0,6.2,13,21.4,28.4]
//PARTS=cerco_comun,cerco_comun3,iran_modelos,iran_humo,iran_comun,iran_telefono,iran_fotos
// ===== Irán 2 · el portaaviones: 0 foto real y el anuncio · 1 el video llega a los teléfonos · 2 videojuego, otro barco, FALSO · 3 foto real: no le pasó nada =====
ld('l1','irn_linc1.jpg');ld('l2','irn_linc2.jpg');
const F2=mkFoto('l2',1560/1900),F1=mkFoto('l1',1470/2240);
const GM=mkMap('G',56,-5,18,80,2.5,3.4,620),gx=(a,b,h)=>GM.xy(a,b,h||0);
const gmGo=(t,n)=>{GM.go(t);const u=GM.u;u.n.value=TX.Gnight;u.pa.value=.62;u.night.value=n;u.lite.value=1.7;u.off.value=0;u.f0.value=60;u.f1.value=170;GM.out.visible=false;GM.sky.visible=false;if(!GM.s.background)GM.s.background=new THREE.Color().setRGB(.046,.076,.15);};
// --- el barco ardiendo (solo existe dentro del teléfono)
window.LUZH={tinte:[.085,.078,.074],sol:[1.9,1.7,1.45],cielo:[.45,.52,.62],alto:7.6};
const BU=(()=>{const s=new THREE.Scene();lights(s);const sky=mkSky();s.add(sky);const oc=mkOcean();s.add(oc);const C=mkCV();s.add(C);const w=mkWake(1500,60);w.position.x=-150;C.add(w);const H_=[0,1,2,3,4,5].map(i=>mkHit(s,31+i*7)),r=rng(8);const PP_=[V3(40,24,6),V3(-30,24,-8),V3(-95,24,8),V3(95,23,-6),V3(0,30,24),V3(-60,24,0)];const fl=[0,1,2].map(i=>{const l=new THREE.PointLight(0xff7a24,0,420,1.4);l.position.copy(PP_[i]).add(V3(0,26,0));s.add(l);return l;});
 return {s,sky,C,go(t){oc.material.uniforms.t.value=t;H_.forEach((f,i)=>f(PP_[i],t+7+i*.9,[30,24,26,18,20,22][i]));fl.forEach((l,i)=>l.intensity=1500*(1+.12*Math.sin(t*5.1+i*2)));['flag','flag2'].forEach(k=>C.userData[k]&&waveFlag(C.userData[k],t));}};})();
const VD=mkVid();
const TF=(()=>{const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xbfd2ff,0x3a1c10,1.1));const k=new THREE.DirectionalLight(0xffe0bd,3.2);k.position.set(-5,7,9);s.add(k);const k2=new THREE.DirectionalLight(0xff6a30,3.4);k2.position.set(7,-4,2);s.add(k2);const cam=new THREE.PerspectiveCamera(22,W/H,.1,400);
 const P=vidPhone(mkPhone(),VD);s.add(P.G);const M=Array.from({length:7},()=>{const q=mkPhone();q.G.children[2].material.map=P.T;vidPhone(q,VD);s.add(q.G);return q.G;});return {s,cam,P,M};})();
// capa de la pantalla: k=0 publicación · 1 videojuego · 2 otro barco
function capa(k,t){const {g,T}=TF.P;g.clearRect(0,0,900,1950);let q=g.createLinearGradient(0,0,0,300);q.addColorStop(0,'rgba(0,0,0,.75)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,900,300);
 if(k==0){q=g.createLinearGradient(0,1350,0,1950);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=q;g.fillRect(0,1350,900,600);rr(g,64,190,330,62,14,'#d3121c');ui(g,'ÚLTIMA HORA',229,234,38,'#fff',800,'center');uiW(g,'Arde un portaaviones de Estados Unidos',64,1610,64,'#fff',800,700,78);ui(g,'Reenviado muchas veces',64,1800,38,'#c9d1dc',400);
  // corazón, comentario y flecha
  const y0=1120;g.fillStyle='#ff3b52';g.beginPath();g.moveTo(800,y0+44);g.bezierCurveTo(720,y0-10,752,y0-62,800,y0-24);g.bezierCurveTo(848,y0-62,880,y0-10,800,y0+44);g.fill();rr(g,752,y0+120,96,72,26,'#fff');g.beginPath();g.moveTo(772,y0+186);g.lineTo(772,y0+214);g.lineTo(804,y0+186);g.fill();g.beginPath();g.moveTo(800,y0+272);g.lineTo(856,y0+322);g.lineTo(800,y0+372);g.lineTo(800,y0+342);g.quadraticCurveTo(760,y0+342,744,y0+376);g.quadraticCurveTo(748,y0+304,800,y0+302);g.closePath();g.fill();}
 if(k==1){g.strokeStyle='rgba(120,255,170,.95)';g.lineWidth=6;const cx=450+Math.sin(t*1.1)*26,cy=930+Math.cos(t*.9)*20;g.beginPath();g.arc(cx,cy,92,0,7);g.stroke();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){g.beginPath();g.moveTo(cx+a*58,cy+b*58);g.lineTo(cx+a*140,cy+b*140);g.stroke();}ui(g,'MISIÓN 4',64,240,54,'#7dffb0',800);ui(g,'PUNTOS',836,206,34,'#7dffb0',600,'right');ui(g,'12 450',836,262,58,'#fff',800,'right');
  ui(g,'VIDA',64,1690,38,'#fff',700);rr(g,64,1712,360,34,8,'rgba(0,0,0,.6)');rr(g,70,1718,230,22,5,'#45e07a');ui(g,'MISILES',836,1690,38,'#fff',700,'right');for(let i=0;i<5;i++)rr(g,640+i*42,1712,26,40,6,i<3?'#ffb52e':'rgba(255,255,255,.28)');g.strokeStyle='rgba(120,255,170,.9)';g.lineWidth=5;g.beginPath();g.arc(160,1480,104,0,7);g.stroke();g.fillStyle='rgba(10,40,24,.55)';g.fill();g.beginPath();g.moveTo(160,1480);g.lineTo(160+100*Math.cos(t*2),1480+100*Math.sin(t*2));g.stroke();g.fillStyle='#ff5a3a';g.beginPath();g.arc(190,1440,10,0,7);g.fill();}
 if(k==2){g.fillStyle='rgba(18,8,0,.34)';g.fillRect(0,0,900,1950);rr(g,64,190,470,76,14,'rgba(0,0,0,.72)');ui(g,'JULIO DE 2020',299,244,54,'#ffd9a0',800,'center');rr(g,64,1690,520,76,14,'rgba(0,0,0,.72)');ui(g,'OTRO BARCO',324,1746,56,'#fff',800,'center');}
 uiBar(g);T.needsUpdate=true;}
const clip=(t,k)=>{BU.go(t);if(k==2)look(VD.cam,V3(-470+t*2,64,430),V3(-10,92,0),46);else look(VD.cam,V3(560-t*3,150,215+t*2),V3(20,78,0),44);BU.sky.position.copy(VD.cam.position);VD.draw(BU.s);};
const R1=rng(5),MP=[[-4.1,1.2],[4.1,1.5],[-4.0,-7.0],[4.15,-6.6],[0,-40],[-8.2,-2.2],[8.2,-2.4]].map(([x,y])=>[x,y-.6,-2-R1()*2,(R1()-.5)*.35,R1()*6]);
const SHOTS=[
 t=>{const k=tz(t/6.2,.2);F2.at(lerp(-.15,.05,k),lerp(-.2,-.35,k),lerp(9.9,8.7,k),0,0);return [[F2.s,F2.cam]];},
 t=>{clip(t,0);capa(0,t);gmGo(t,.9);const k=tz(t/6.8,.2);GM.at(V3(gx(24,50).x,lerp(60,57,k),gx(24,50).z+lerp(34,32,k)),gx(27,50),30);const P=TF.P.G,a=eo(clamp(t/1.1,0,1)),b=sm((t-2.5)/1.7);P.visible=true;P.position.set(0,lerp(-12,-.6,a)+Math.sin(t*.9)*.05,0);P.rotation.set(-.08,lerp(.9,.14,a)-k*.26,0);
  TF.M.forEach((m,i)=>{const [x,y,z,r,f]=MP[i],e=eo(clamp((t-2.3-i*.16)/.9,0,1));m.visible=e>0;m.position.set(x*(2.2-1.2*e),y*(2.2-1.2*e)+Math.sin(t+f)*.08,z);m.rotation.set(-.05,r,0);});look(TF.cam,V3(0,0,lerp(15.4,29,b)),V3(0,-.2*b,0),22);return [[GM.s,GM.cam],[TF.s,TF.cam]];},
 t=>{const c=t<3.3?1:2;clip(t+(c==2?6:3),c);capa(c,t);gmGo(t,.9);GM.at(V3(gx(24,50).x,57,gx(24,50).z+32),gx(27,50),30);const k=tz(t/8.4,.15),P=TF.P.G;TF.M.forEach(m=>m.visible=false);P.visible=true;P.position.set(0,-.62+Math.sin(t*.9)*.045,0);P.rotation.set(-.08,lerp(-.2,.18,k),0);look(TF.cam,V3(0,0,lerp(14.9,14.1,k)),V3(0,0,0),22);return [[GM.s,GM.cam],[TF.s,TF.cam]];},
 t=>{const k=tz(t/7,.2);F1.at(0,lerp(.35,-.15,k),lerp(8.6,9.7,k));return [[F1.s,F1.cam]];}];
function labels(i,t){let o=DEFI;
 if(i==0)o+=(t<3.7?flag('ir',960,VY(260),t-.3,1.9):'')+T1('IRÁN ANUNCIA:|«LO GOLPEAMOS»',440,t-.8,112,'#fff',2.8)+T1('EL ABRAHAM LINCOLN',300,t-3.8,104)+chico('Foto de archivo',1800,t+1);
 if(i==1)o+=chico('Recreación',1800,t+1)+T1('Y SALIÓ EL VIDEO',300,t-.5,112,'#fff',2.0)+T1('EL VIDEO LLEGÓ|A MEDIO MUNDO',270,t-2.6,112);
 if(i==2)o+=chico('Recreación',1800,t+1)+T1('¿DE DÓNDE SALIERON?',300,t-.1,104,'#fff',1.6)+T1('UN VIDEOJUEGO',290,t-1.9,124,'#fff',1.4)+T1('UN INCENDIO VIEJO|EN OTRO BARCO',260,t-3.5,104)+sello('FALSO',1010,t-5.9,230,'#c4101a');
 if(i==3)o+=T1('AL PORTAAVIONES|NO LE PASÓ NADA',290,t-.2,112,'#fff',3.3)+T1('¿MIENTE IRÁN?',330,t-3.7,128,'#fff',1.7)+T1('¿SEGURO?',340,t-5.5,160,'#ffd21a')+chico('Foto de archivo',1800,t+1);
 return o;}
