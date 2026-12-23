// ---------- PRUEBA: el casco se vuelve transparente y se ve la sala de control con la tripulación ----------
// Todo dentro de la sala está en METROS; el submarino se escala x4.25 (L=40 -> 170 m).
function scrTex(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return {c,g:c.getContext('2d'),t};}
// pantallas animadas
const SCR=(()=>{const A=scrTex(512,320),B=scrTex(512,320),C=scrTex(512,320),D=scrTex(512,320),M=scrTex(1024,640);const r=rng(5);
 const blips=Array.from({length:7},()=>[r()*6.28,.25+r()*.65]);const wf=[];for(let i=0;i<160;i++)wf.push(Array.from({length:128},()=>r()));
 function frame(g,w,h,title,col){g.fillStyle='#020a0c';g.fillRect(0,0,w,h);g.strokeStyle=col;g.globalAlpha=.6;g.lineWidth=3;g.strokeRect(6,6,w-12,h-12);g.globalAlpha=1;
  g.fillStyle=col;g.font='bold 26px Oswald, sans-serif';g.fillText(title,18,38);}
 function upd(t){
  // sonar circular con barrido
  {const {g}=A,w=512,h=320;frame(g,w,h,'SONAR PASIVO','#58ff9a');const cx=330,cy=170,R=135;g.strokeStyle='#1d6b3c';g.lineWidth=2;for(let k=1;k<=3;k++){g.beginPath();g.arc(cx,cy,R*k/3,0,7);g.stroke();}
   g.beginPath();g.moveTo(cx-R,cy);g.lineTo(cx+R,cy);g.moveTo(cx,cy-R);g.lineTo(cx,cy+R);g.stroke();const a=t*1.6;
   for(let k=0;k<26;k++){g.fillStyle=`rgba(88,255,154,${.22*(1-k/26)})`;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,R,a-k*.04-.04,a-k*.04);g.fill();}
   blips.forEach(([b,d])=>{const age=((a-b)%6.283+6.283)%6.283;const o=Math.max(0,1-age/3);g.fillStyle=`rgba(180,255,200,${o})`;g.beginPath();g.arc(cx+Math.cos(b)*R*d,cy+Math.sin(b)*R*d,5,0,7);g.fill();});
   g.fillStyle='#58ff9a';g.font='22px Oswald, sans-serif';g.fillText('RUMBO 012°',22,90);g.fillText('CONTACTOS 7',22,122);g.fillText(`PROF ${(118+Math.sin(t)*2).toFixed(0)} M`,22,154);A.t.needsUpdate=true;}
  // cascada de sonido (waterfall)
  {const {g}=B,w=512,h=320;frame(g,w,h,'CASCADA · BANDA ANCHA','#ffb347');const off=Math.floor(t*30);for(let y=0;y<62;y++){const row=wf[(off-y+16000)%160];for(let x=0;x<120;x++){const v=row[x]*(x>55&&x<62?1.8:1)*(x>92&&x<96?1.5:1);g.fillStyle=`rgba(255,${140+v*90|0},40,${Math.min(1,v*.55)})`;g.fillRect(16+x*4,52+y*4.2,4,4.2);}}B.t.needsUpdate=true;}
  // estado / profundidad
  {const {g}=C,w=512,h=320;frame(g,w,h,'ESTADO DEL BUQUE','#7fd6ff');const L=[['PROFUNDIDAD',118+Math.sin(t)*2,'M'],['VELOCIDAD',12,'NUDOS'],['RUIDO',38+Math.sin(t*3)*1.5,'dB'],['HIELO ARRIBA',4.1,'M']];
   L.forEach((q,i)=>{const y=80+i*58;g.fillStyle='#7fd6ff';g.font='22px Oswald, sans-serif';g.fillText(q[0],22,y);g.font='bold 30px Oswald, sans-serif';g.fillText(q[1].toFixed(q[1]%1?1:0)+' '+q[2],250,y);
    g.fillStyle='#103040';g.fillRect(22,y+10,460,10);g.fillStyle='#7fd6ff';g.fillRect(22,y+10,460*(.35+.3*Math.abs(Math.sin(t*.7+i))),10);});C.t.needsUpdate=true;}
  // misiles: 16 tubos
  {const {g}=D,w=512,h=320;frame(g,w,h,'TUBOS DE MISILES · 16','#ff5a4a');for(let i=0;i<16;i++){const x=40+(i%8)*56,y=90+Math.floor(i/8)*100;const on=(Math.floor(t*2)+i)%5!=0;g.strokeStyle='#ff5a4a';g.lineWidth=3;g.beginPath();g.arc(x+18,y+22,22,0,7);g.stroke();
   g.fillStyle=on?'#ff5a4a':'#5a1a14';g.beginPath();g.arc(x+18,y+22,12,0,7);g.fill();g.fillStyle='#ffb0a8';g.font='18px Oswald, sans-serif';g.fillText(String(i+1).padStart(2,'0'),x+8,y+70);}D.t.needsUpdate=true;}
  // mesa de navegación: carta del Ártico
  {const {g}=M,w=1024,h=640;g.fillStyle='#03121c';g.fillRect(0,0,w,h);g.strokeStyle='rgba(90,200,255,.25)';g.lineWidth=2;for(let x=0;x<w;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}for(let y=0;y<h;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();}
   g.strokeStyle='#5ac8ff';g.lineWidth=4;const rr=rng(3);for(let k=0;k<3;k++){g.beginPath();let a=0;for(let i=0;i<=40;i++){a=i/40*6.283;const R=(140+k*110)*(1+.12*Math.sin(a*5+k*2));const x=512+Math.cos(a)*R*1.3,y=320+Math.sin(a)*R*.8;i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
   g.setLineDash([14,10]);g.strokeStyle='#ffd21a';g.lineWidth=5;g.beginPath();g.moveTo(150,520);g.bezierCurveTo(330,420,420,260,512+Math.sin(t*.2)*4,320);g.stroke();g.setLineDash([]);
   const bl=.5+.5*Math.sin(t*6);g.fillStyle=`rgba(255,80,60,${.4+.6*bl})`;g.beginPath();g.arc(512,320,14,0,7);g.fill();g.strokeStyle=`rgba(255,80,60,${1-bl})`;g.lineWidth=4;g.beginPath();g.arc(512,320,14+bl*40,0,7);g.stroke();
   g.fillStyle='#bfe9ff';g.font='bold 34px Oswald, sans-serif';g.fillText('OCÉANO ÁRTICO · 84°N',40,60);M.t.needsUpdate=true;}
 }
 return {A:A.t,B:B.t,C:C.t,D:D.t,M:M.t,upd};})();
// marinero con figura humana por partes (no bloques): overol azul marino, cabeza con pelo, orejas, auriculares opcionales
const SAILM={suit:new THREE.MeshStandardMaterial({color:0x22324e,roughness:.85}),suitD:new THREE.MeshStandardMaterial({color:0x1a263c,roughness:.9}),
 skin:new THREE.MeshStandardMaterial({color:0xc08a68,roughness:.7}),skin2:new THREE.MeshStandardMaterial({color:0x9a6a4c,roughness:.7}),hair:new THREE.MeshStandardMaterial({color:0x1c140e,roughness:.9}),hair2:new THREE.MeshStandardMaterial({color:0x5a4030,roughness:.9}),
 shoe:new THREE.MeshStandardMaterial({color:0x0c0c0c,roughness:.45}),hs:new THREE.MeshStandardMaterial({color:0x111418,roughness:.4,metalness:.3}),patch:new THREE.MeshStandardMaterial({color:0xc8a040,roughness:.6})};
function mkSailor(o){o=o||{};const M=SAILM;const G=new THREE.Group();const sk=o.dark?M.skin2:M.skin,hr=o.blond?M.hair2:M.hair;
 const cyl=(r1,r2,h,m,seg)=>new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg||12),m);const sph=(r,m)=>new THREE.Mesh(new THREE.SphereGeometry(r,16,12),m);
 const hipY=o.sit?.5:.94;const H=new THREE.Group();H.position.y=hipY;G.add(H);
 const pel=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.14,4,12),M.suit);pel.rotation.z=Math.PI/2;pel.scale.set(1.05,1,.9);H.add(pel);
 const T=new THREE.Group();T.rotation.x=o.sit?-.14:0;H.add(T);
 const prof=[[0,.0],[.15,.0],[.165,.08],[.16,.18],[.175,.3],[.19,.42],[.185,.5],[.15,.56],[.07,.6],[0,.6]].map(q=>new THREE.Vector2(q[0],q[1]));
 const ch=new THREE.Mesh(new THREE.LatheGeometry(prof,20),M.suit);ch.scale.set(1.25,1,.8);ch.position.y=.02;T.add(ch);
 const col=new THREE.Mesh(new THREE.TorusGeometry(.062,.018,6,16),M.suitD);col.rotation.x=Math.PI/2;col.position.y=.6;T.add(col);
 for(const s2 of [-1,1]){const pk=new THREE.Mesh(new THREE.BoxGeometry(.08,.07,.012),M.suitD);pk.position.set(s2*.09,.38,-.145);T.add(pk);}
 const belt=cyl(.17,.17,.045,M.suitD);belt.position.y=.07;belt.scale.set(1.24,1,.82);T.add(belt);const bk=new THREE.Mesh(new THREE.BoxGeometry(.05,.035,.01),M.hs);bk.position.set(0,.07,-.142);T.add(bk);
 const pt=new THREE.Mesh(new THREE.BoxGeometry(.07,.05,.01),M.patch);pt.position.set(-.1,.42,-.12);T.add(pt);
 const nk=cyl(.05,.055,.1,sk);nk.position.y=.6;T.add(nk);
 const HD=new THREE.Group();HD.position.y=.72;T.add(HD);
 const hd=sph(.1,sk);hd.scale.set(.88,1.08,.98);HD.add(hd);
 const hair=new THREE.Mesh(new THREE.SphereGeometry(.104,16,10,0,Math.PI*2,0,Math.PI*.55),hr);hair.position.set(0,.012,.012);hair.scale.set(.9,1.06,1);HD.add(hair);
 for(const s of [-1,1]){const e=sph(.022,sk);e.position.set(s*.088,-.005,.005);e.scale.set(.5,1,.8);HD.add(e);}
 const ns=new THREE.Mesh(new THREE.ConeGeometry(.018,.04,8),sk);ns.rotation.x=-Math.PI/2;ns.position.set(0,-.01,-.1);HD.add(ns);
 for(const s2 of [-1,1]){const ey=sph(.011,M.hair);ey.position.set(s2*.035,.015,-.088);HD.add(ey);const br=new THREE.Mesh(new THREE.BoxGeometry(.035,.007,.01),hr);br.position.set(s2*.035,.038,-.09);HD.add(br);}
 const jaw=sph(.08,sk);jaw.position.set(0,-.045,-.015);jaw.scale.set(.95,.7,1);HD.add(jaw);
 if(o.headset){const band=new THREE.Mesh(new THREE.TorusGeometry(.11,.01,6,20,Math.PI),M.hs);band.position.y=.0;HD.add(band);for(const s of [-1,1]){const cup=cyl(.04,.04,.03,M.hs);cup.rotation.z=Math.PI/2;cup.position.set(s*.1,-.01,0);HD.add(cup);}}
 if(o.cap){const c=cyl(.105,.108,.06,M.suitD);c.position.y=.07;HD.add(c);const v=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.01,16,1,false,Math.PI*.5,Math.PI),M.suitD);v.position.set(0,.045,-.06);HD.add(v);}
 const ARM=[];for(const s of [-1,1]){const S=new THREE.Group();S.position.set(s*.2,.5,0);T.add(S);const sh=sph(.07,M.suit);S.add(sh);
  const u=new THREE.Mesh(new THREE.CapsuleGeometry(.06,.2,6,12),M.suit);u.position.y=-.15;S.add(u);const E=new THREE.Group();E.position.y=-.3;S.add(E);
  const f=new THREE.Mesh(new THREE.CapsuleGeometry(.05,.19,6,12),M.suit);f.position.y=-.13;E.add(f);const hn=sph(.045,sk);hn.position.y=-.28;hn.scale.set(.8,1.1,.5);E.add(hn);ARM.push([S,E]);}
 const LEG=[];for(const s of [-1,1]){const L=new THREE.Group();L.position.set(s*.095,0,0);H.add(L);const th=new THREE.Mesh(new THREE.CylinderGeometry(.1,.08,.46,14),M.suitD);th.position.y=-.22;L.add(th);
  const kn=sph(.075,M.suitD);kn.position.y=-.45;L.add(kn);const K=new THREE.Group();K.position.y=-.45;L.add(K);const sn=new THREE.Mesh(new THREE.CylinderGeometry(.078,.062,.44,14),M.suitD);sn.position.y=-.21;K.add(sn);
  const sh=new THREE.Mesh(new THREE.CapsuleGeometry(.05,.14,4,8),M.shoe);sh.rotation.x=Math.PI/2;sh.position.set(0,-.44,-.05);K.add(sh);LEG.push([L,K]);
  if(o.sit){L.rotation.x=Math.PI/2;K.rotation.x=-Math.PI/2;}}
 if(o.sit){// silla de oficina
  const cm=new THREE.MeshStandardMaterial({color:0x2a2d33,roughness:.6,metalness:.3});const seat=new THREE.Mesh(new THREE.BoxGeometry(.46,.07,.46),cm);seat.position.set(0,.44,-.12);G.add(seat);
  const bk=new THREE.Mesh(new THREE.BoxGeometry(.42,.5,.06),cm);bk.position.set(0,.78,.16);bk.rotation.x=.1;G.add(bk);const po=cyl(.03,.03,.36,cm,8);po.position.set(0,.24,-.12);G.add(po);
  for(let k=0;k<5;k++){const a=k/5*6.283;const lg=new THREE.Mesh(new THREE.BoxGeometry(.04,.03,.3),cm);lg.position.set(Math.sin(a)*.14,.05,-.12+Math.cos(a)*.14);lg.rotation.y=a;G.add(lg);}}
 G.userData={ARM,LEG,HD,T,o};return G;}
function poseSailor(P,t,ph){const {ARM,LEG,HD,o}=P.userData;
 if(o.type){// tecleando: brazos al frente, manos que se mueven
  ARM.forEach(([S,E],k)=>{S.rotation.x=.75+.05*Math.sin(t*9+ph+k*2);S.rotation.z=(k?-1:1)*.12;E.rotation.x=.75+.12*Math.max(0,Math.sin(t*11+ph+k*1.7));});
  HD.rotation.y=.25*Math.sin(t*.6+ph)*(Math.sin(t*.23+ph)>.4?1:0);HD.rotation.x=.08;}
 else if(o.point){// señala en la mesa
  const [S,E]=ARM[1];S.rotation.x=1.1+.08*Math.sin(t*1.3);S.rotation.z=-.15;E.rotation.x=.3;const [S2,E2]=ARM[0];S2.rotation.x=.2;S2.rotation.z=.25;E2.rotation.x=1.2;HD.rotation.x=.35;HD.rotation.y=.15*Math.sin(t*.8);}
 else if(o.walk){const w=Math.sin(t*5.2+ph);LEG.forEach(([L,K],k)=>{const s=k?-w:w;L.rotation.x=s*.45;K.rotation.x=-Math.max(0,-s)*.6;});ARM.forEach(([S,E],k)=>{S.rotation.x=(k?w:-w)*.4;E.rotation.x=.25;});P.userData.T.position.y=Math.abs(w)*.02;}
 else{ARM.forEach(([S,E],k)=>{S.rotation.x=.15;S.rotation.z=(k?-1:1)*.08;E.rotation.x=.9;});HD.rotation.y=.4*Math.sin(t*.5+ph);}}
const CR=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x0a3a48);s.fog=new THREE.FogExp2(0x0a3a48,.0075);
 s.add(new THREE.HemisphereLight(0xaef0ff,0x0a2a33,1.1));const sun=new THREE.DirectionalLight(0xe8fbff,2.0);sun.position.set(10,60,40);s.add(sun);
 const sub=mkBorei(ENV_CL);sub.scale.setScalar(4.25);s.add(sub);
 // materiales del casco: transparentes + borde de rayos X
 const XR=[];const fres=new THREE.ShaderMaterial({uniforms:{k:{value:0},c:{value:new THREE.Color(0x7fe8ff)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
  vertexShader:'varying vec3 vN,vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform float k;uniform vec3 c;varying vec3 vN,vV;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.2);gl_FragColor=vec4(c*f*k,1.);}'});
 const hullMeshes=[];sub.traverse(m=>{if(m.isMesh)hullMeshes.push(m);});
 hullMeshes.forEach(m=>{m.material=m.material.clone();m.material.transparent=true;XR.push(m.material);const g=new THREE.Mesh(m.geometry,fres);m.add(g);});
 // costillas (cuadernas) que aparecen al volverse transparente
 const ribM=new THREE.MeshBasicMaterial({color:0x7fe8ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
 for(let i=0;i<34;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(7.4,.035,6,64),ribM);r.rotation.y=Math.PI/2;r.position.x=-60+i*4;s.add(r);}
 // ---- sala de control (en metros), bajo la vela: centro en x=26
 const RM=new THREE.Group();RM.position.set(26,0,0);s.add(RM);
 const deckT=tex(512,512,(g,w,h)=>{g.fillStyle='#3a3e44';g.fillRect(0,0,w,h);g.strokeStyle='#2a2d31';g.lineWidth=4;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke();}
  const r=rng(4);for(let i=0;i<4000;i++){g.fillStyle=`rgba(255,255,255,${r()*.05})`;g.fillRect(r()*w,r()*h,2,2);}});deckT.wrapS=deckT.wrapT=THREE.RepeatWrapping;deckT.repeat.set(6,3);
 const deck=new THREE.Mesh(new THREE.BoxGeometry(18,.15,11),new THREE.MeshStandardMaterial({map:deckT,roughness:.7,metalness:.3}));deck.position.y=-1.6;RM.add(deck);
 const wallM=new THREE.MeshStandardMaterial({color:0x56606a,roughness:.55,metalness:.4}),darkM=new THREE.MeshStandardMaterial({color:0x2b3036,roughness:.5,metalness:.4});
 const back=new THREE.Mesh(new THREE.BoxGeometry(18,4.2,.15),wallM);back.position.set(0,.5,-5.2);RM.add(back);
 const ceil=new THREE.Mesh(new THREE.BoxGeometry(18,.12,11),wallM);ceil.position.y=2.65;RM.add(ceil);
 // tuberías y luces del techo
 for(let i=0;i<5;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,18,10),i%2?darkM:new THREE.MeshStandardMaterial({color:0xb08a3a,roughness:.4,metalness:.6}));p.rotation.z=Math.PI/2;p.position.set(0,2.4,-4.6+i*.22);RM.add(p);}
 const lampM=new THREE.MeshBasicMaterial({color:0x9fd8f0,toneMapped:false});for(let i=0;i<4;i++)for(const z of [-2.5,1.5]){const l=new THREE.Mesh(new THREE.BoxGeometry(2.2,.05,.18),lampM);l.position.set(-6+i*4,2.57,z);RM.add(l);}
 const pl=[[0,2,-1,0x9fdcff,16],[-5,2,1,0x9fdcff,10],[5,2,1,0x9fdcff,10],[-3,.4,-3.8,0x58ffb0,7],[3,.4,-3.8,0xff6a4a,5]];pl.forEach(q=>{const L=new THREE.PointLight(q[3],q[4],16,1.6);L.position.set(q[0],q[1],q[2]);RM.add(L);});
 // paneles con indicadores en la pared del fondo
 const gaugeT=tex(1024,256,(g,w,h)=>{g.fillStyle='#5f676e';g.fillRect(0,0,w,h);const r=rng(8);for(let i=0;i<18;i++){const x=30+i*55,y=60+(i%2)*90;g.fillStyle='#e8e2cf';g.beginPath();g.arc(x,y,22,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=3;g.beginPath();g.moveTo(x,y);const a=r()*6;g.lineTo(x+Math.cos(a)*18,y+Math.sin(a)*18);g.stroke();}
  for(let i=0;i<60;i++){g.fillStyle=['#e23','#2d4','#fc2','#eee'][i%4];g.fillRect(20+(i%30)*33,220+Math.floor(i/30)*18,10,8);}});
 const gp=new THREE.Mesh(new THREE.PlaneGeometry(16,1.1),new THREE.MeshStandardMaterial({map:gaugeT,roughness:.6,color:0x9aa4ad}));gp.position.set(0,1.75,-5.1);RM.add(gp);
 // consolas al fondo con pantallas encendidas (miran hacia la cámara)
 const scrMs=[SCR.A,SCR.B,SCR.C,SCR.D].map(t=>new THREE.MeshBasicMaterial({map:t,toneMapped:false}));
 const crew=[];const ord=[0,1,2,3,1,0];
 for(let i=0;i<6;i++){const x=-6.25+i*2.5;const c=new THREE.Group();c.position.set(x,-1.53,-4.5);RM.add(c);
  const base=new THREE.Mesh(new THREE.BoxGeometry(2.2,.78,.75),darkM);base.position.y=.39;c.add(base);
  const desk=new THREE.Mesh(new THREE.BoxGeometry(2.2,.05,.95),new THREE.MeshStandardMaterial({color:0x3c434b,roughness:.4,metalness:.5}));desk.position.set(0,.8,.1);c.add(desk);
  const tow=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.5,.35),darkM);tow.position.set(0,1.55,-.22);c.add(tow);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(1.25,.78),scrMs[ord[i]]);sc.position.set(-.25,1.62,-.04);c.add(sc);
  const sc2=new THREE.Mesh(new THREE.PlaneGeometry(.6,.38),scrMs[(ord[i]+2)%4]);sc2.position.set(.72,1.8,-.04);c.add(sc2);
  const kb=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.32),new THREE.MeshBasicMaterial({color:0x1d3a4a,toneMapped:false}));kb.rotation.x=-Math.PI/2+.2;kb.position.set(-.1,.84,.35);c.add(kb);
  for(let b=0;b<14;b++){const bt=new THREE.Mesh(new THREE.BoxGeometry(.05,.02,.05),new THREE.MeshBasicMaterial({color:[0xff3a2a,0x3aff7a,0xffd21a][b%3],toneMapped:false}));bt.position.set(.45+(b%7)*.085,.84,.3+Math.floor(b/7)*.1);c.add(bt);}
  const sl=mkSailor({sit:true,type:true,headset:i%2==0,dark:i==3,blond:i==4});sl.position.set(x-.1,-1.53,-3.45);RM.add(sl);crew.push([sl,i*1.3]);}
 // mesa de navegación con la carta del Ártico, y oficiales de pie
 const tb=new THREE.Mesh(new THREE.BoxGeometry(2.6,.95,1.5),darkM);tb.position.set(-1,-1.05,.6);RM.add(tb);
 const tt=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.3),new THREE.MeshBasicMaterial({map:SCR.M,toneMapped:false}));tt.rotation.x=-Math.PI/2;tt.position.set(-1,-.57,.6);RM.add(tt);
 const tl=new THREE.PointLight(0x5ac8ff,5,4,1.5);tl.position.set(-1,.2,.6);RM.add(tl);
 const o1=mkSailor({point:true,cap:true});o1.position.set(-1.5,-1.53,-.5);RM.add(o1);crew.push([o1,0]);
 const o2=mkSailor({stand:true,dark:true});o2.position.set(.7,-1.53,.2);o2.rotation.y=Math.PI/2+.3;RM.add(o2);crew.push([o2,2]);
 // periscopio
 const pm=new THREE.MeshStandardMaterial({color:0x9aa3aa,roughness:.3,metalness:.8});const pc=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,4.2,16),pm);pc.position.set(3.6,.5,-.6);RM.add(pc);
 const ph=new THREE.Mesh(new THREE.BoxGeometry(.5,.35,.4),pm);ph.position.set(3.6,.1,-.35);RM.add(ph);for(const s2 of [-1,1]){const hh=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.35,8),darkM);hh.rotation.z=Math.PI/2;hh.position.set(3.6+s2*.42,.05,-.35);RM.add(hh);}
 const o3=mkSailor({stand:true,blond:true});o3.position.set(3.6,-1.53,.25);o3.rotation.y=Math.PI;RM.add(o3);crew.push([o3,4]);
 // marinero que camina por la sala
 const wk=mkSailor({walk:true});wk.rotation.y=-Math.PI/2;RM.add(wk);crew.push([wk,0]);
 // agua: partículas
 const r=rng(91);const pg=new THREE.BufferGeometry();const pp=[];for(let i=0;i<2500;i++)pp.push(26+(r()-.5)*200,(r()-.5)*80,(r()-.5)*160);pg.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));
 s.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0xcff6ff,size:.12,transparent:true,opacity:.6,depthWrite:false})));
 const cam=new THREE.PerspectiveCamera(40,W/H,.1,3000);
 function go(t,T){T=T||7;SCR.upd(t);const x=clamp((t-T*.05)/(T*.25),0,1),e=x*x*(3-2*x);
  XR.forEach(m=>{m.opacity=1-e*.9;m.depthWrite=e<.5;});fres.uniforms.k.value=e*1.4;ribM.opacity=e*.35;
  RM.visible=e>0;crew.forEach(([p,ph])=>poseSailor(p,t,ph));wk.position.set(6-t*7/T,-1.53,-2.3);
  const u=ease(clamp(t/T,0,1));cam.position.set(lerp(40,31,u),lerp(7,2.0,u),lerp(58,15,u));cam.lookAt(lerp(28,26,u),lerp(3,-.3,u),lerp(0,-2,u));cam.fov=lerp(38,44,u);cam.updateProjectionMatrix();}
 return {s,cam,go};})();
