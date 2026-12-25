// ---------- EE. UU. rodea a China, PARTE 3: Malaca, petróleo, islas artificiales, marina, misiles a Guam, cierre ----------
// petrolero 3D (casco rojo/negro, cubierta con tuberías, castillo blanco a popa) con bandera
function mkTanker(code){const G=new THREE.Group();const L=3,Bm=.5;
 const sh=new THREE.Shape();sh.moveTo(-L/2,-Bm/2);sh.lineTo(L*.36,-Bm/2);sh.quadraticCurveTo(L/2,-Bm*.4,L/2,0);sh.quadraticCurveTo(L/2,Bm*.4,L*.36,Bm/2);sh.lineTo(-L/2,Bm/2);sh.closePath();
 const red=new THREE.MeshStandardMaterial({color:0x1d1f22,roughness:.55,metalness:.2}),deckM=new THREE.MeshStandardMaterial({color:0x3f5a45,roughness:.8}),wh=new THREE.MeshStandardMaterial({color:0xe8e8e8,roughness:.5}),pipe=new THREE.MeshStandardMaterial({color:0xb8b090,roughness:.5,metalness:.4});
 const h=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.16,bevelEnabled:false}),red);G.add(h);const bt=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false}),new THREE.MeshStandardMaterial({color:0x9a2a20,roughness:.7}));bt.scale.set(1.01,1.04,1);G.add(bt);
 const dk=new THREE.Mesh(new THREE.ShapeGeometry(sh),deckM);dk.position.z=.161;G.add(dk);
 const pp=new THREE.Mesh(new THREE.BoxGeometry(L*.7,.03,.03),pipe);pp.position.set(.05,0,.18);G.add(pp);
 for(let i=0;i<7;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.03,10),pipe);c.rotation.x=Math.PI/2;c.position.set(-.85+i*.3,(i%2?.12:-.12),.18);G.add(c);}
 const cs=new THREE.Mesh(new THREE.BoxGeometry(.36,.44,.32),wh);cs.position.set(-L/2+.24,0,.32);G.add(cs);const fu=new THREE.Mesh(new THREE.BoxGeometry(.14,.16,.22),new THREE.MeshStandardMaterial({color:0x222222}));fu.position.set(-L/2+.12,0,.55);G.add(fu);
 const wk=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.6),new THREE.MeshBasicMaterial({map:glowT,color:0xdff6ff,transparent:true,opacity:.45,blending:add,depthWrite:false}));wk.position.set(-2.8,0,.02);G.add(wk);
 const f=new THREE.Sprite(new THREE.SpriteMaterial({map:flagTex(code),toneMapped:false,depthTest:false}));f.scale.set(.45,.3,1);f.position.set(-L/2+.24,0,.85);G.add(f);
 const wn=new THREE.Mesh(new THREE.BoxGeometry(.37,.45,.04),new THREE.MeshBasicMaterial({color:0x2a3a4a}));wn.position.set(-L/2+.24,0,.42);G.add(wn);const rf=new THREE.Mesh(new THREE.BoxGeometry(.3,.5,.05),wh);rf.position.set(-L/2+.26,0,.5);G.add(rf);
 G.userData.wk=wk;G.visible=false;AP.s.add(G);return G;}
// isla artificial: arrecife de arena con pista de aterrizaje, hangares y radar
function mkIsle(){const G=new THREE.Group();const sh=new THREE.Shape();const P_=[[-1.6,-.35],[-.6,-.42],[1.5,-.3],[1.7,0],[1.4,.38],[.2,.5],[-.4,.9],[-.9,.85],[-1,.4],[-1.7,.2]];P_.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));sh.closePath();
 const sand=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelThickness:.03,bevelSize:.06,bevelSegments:2}),new THREE.MeshStandardMaterial({color:0xd9cfb0,roughness:.9}));G.add(sand);
 const ring=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:0x7fe0d0,transparent:true,opacity:.5}));ring.scale.setScalar(1.35);ring.position.z=-.01;G.add(ring);
 const rw=new THREE.Mesh(new THREE.PlaneGeometry(2.9,.18),new THREE.MeshStandardMaterial({color:0x34363a,roughness:.8}));rw.position.set(0,-.1,.1);G.add(rw);
 for(let i=0;i<9;i++){const d=new THREE.Mesh(new THREE.PlaneGeometry(.12,.025),new THREE.MeshBasicMaterial({color:0xffffff}));d.position.set(-1.3+i*.32,-.1,.105);G.add(d);}
 const bm=new THREE.MeshStandardMaterial({color:0xbfc3c8,roughness:.6});for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.2,.16,.1),bm);b.position.set(-.6+i*.25,.25,.14);G.add(b);}
 const dome=new THREE.Mesh(new THREE.SphereGeometry(.1,14,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.4}));dome.rotation.x=Math.PI/2;dome.position.set(-.6,.62,.1);G.add(dome);
 G.visible=false;AP.s.add(G);return G;}
const TK=[0,1,2,3,4,5].map(()=>mkTanker('cn'));
const SEA=new THREE.CatmullRomCurve3([[6.6,97.6],[5.2,98.8],[4.0,99.9],[3.0,100.75],[2.1,101.55],[1.45,102.7],[1.15,103.6]].map(p=>AP.xy(p[0],p[1],.12)));
const SEA2=new THREE.CatmullRomCurve3(SEA.getPoints(60).map(p=>p.clone().add(new THREE.Vector3(.25,-.75,0))));const ISL=[0,1,2,3].map(mkIsle);
const NAVY=Array.from({length:14},(_,i)=>{const g=AP.SH[i%5].clone();g.visible=false;AP.s.add(g);return g;});
// portaaviones chinos: copia del portaaviones con bandera china
const CNCV=[0,1,2].map(()=>{const g=AP.CV.clone();g.traverse(o=>{if(o.isSprite)o.material=new THREE.SpriteMaterial({map:flagTex('cn'),toneMapped:false,depthTest:false});});g.visible=false;AP.s.add(g);return g;});
window.HIDE=[...B2,...SUBS,...TK,...ISL,...NAVY,...CNCV];
Object.assign(B,{fiery:[9.55,112.89],subi:[10.92,114.08],mischief:[9.9,115.53],woody:[16.83,112.33],sing:[1.29,103.85],shang:[31.2,121.6],guang:[22.3,113.6],dalian:[38.9,121.6],qingdao:[36.0,120.3],sanya:[18.2,109.5]});
const OIL=new THREE.CatmullRomCurve3([[5.5,88.2],[6,94],[5.8,97.6],[3.9,100.6],[1.4,103.9],[5,107.5],[12,111.5],[19,114.5],[22.2,113.9]].map(p=>AP.xy(p[0],p[1],.3)));
const OIL2=new THREE.CatmullRomCurve3([[1.4,103.9],[6,108.5],[15,114],[24,120],[31,122.5]].map(p=>AP.xy(p[0],p[1],.3)));
function lightsCN(v){AP.mat.uniforms.li.value=v;}
function fleet(t,sc){
  // la flota china sale de sus puertos y se planta frente a la cadena de islas
  const ports=['dalian','qingdao','shang','guang','sanya'];
  const goal=[[31.2,124.2],[29.4,124],[27.6,123.3],[30.3,125.2],[26.2,122.2],[24.2,119.6],[23,118.3],[21.2,118.2],[19.6,116.6],[18,115.6],[16.4,114.6],[14.8,115.8],[20.4,114.8],[25.6,120.6]];
  NAVY.forEach((s,i)=>{const pt=ports[[0,1,2,1,2,2,3,3,3,4,4,4,3,2][i]];const a=P(pt,.15),b=AP.xy(goal[i][0],goal[i][1],.15);const k=clamp((t-.05-i*.05)/2.6,0,1),e=eo(k);
   s.visible=true;s.position.copy(a.clone().lerp(b,e));s.rotation.z=Math.atan2(b.y-a.y,b.x-a.x);s.scale.setScalar(1.6*sc);});
  const cg=[[28.6,122.6,'shang'],[22.2,117.2,'guang'],[17.4,113.6,'sanya']];
  CNCV.forEach((v,i)=>{const a=P(cg[i][2],.15),b=AP.xy(cg[i][0],cg[i][1],.15);const e=eo(clamp((t-.2-i*.15)/2.8,0,1));v.visible=true;v.position.copy(a.clone().lerp(b,e));v.rotation.z=Math.atan2(b.y-a.y,b.x-a.x);v.scale.setScalar(2.1*sc);});
}
const S3=[
 // 0 Malaca de cerca: fila de petroleros con bandera china entre Malasia e Indonesia
 t=>{base(1);MYL.material.opacity=.45;AP.CN.material.opacity=0;AP.BD.material.opacity=.9;AP.AL.material.opacity=0;
  AP.tube('rt',SEA2,eo(clamp(t/2.5,0,1)),.05,0xffa040,.55);TK.forEach((k,i)=>{if(i>4)return;const u=clamp(.16+i*.125+t*.016,0,1);const p=SEA.getPoint(u),q=SEA.getPoint(Math.min(1,u+.01));k.visible=true;k.position.copy(p).setZ(.12);k.rotation.z=Math.atan2(q.y-p.y,q.x-p.x);k.scale.setScalar(.55);});
  const u=ease(clamp(t/3.4,0,1));const c=AP.xy(lerp(3.6,2.5,u),lerp(100.4,101.4,u));AP.look(V3(c.x-lerp(4.5,3,u),c.y-lerp(9,8,u),lerp(6.5,5.5,u)),V3(c.x+.3,c.y+.6,0),44);return [[AP.s,AP.cam]];},
 // 1 la mayor parte del petróleo de China pasa por aquí: rutas de luz naranja hasta la costa china
 t=>{base(.1);MYL.material.opacity=.7;AP.CN.material.opacity=.75;AP.BD.material.opacity=.8;AP.AL.material.opacity=.4;
  AP.beam('o1',OIL,eo(clamp(t/2,0,1)),.3,0xff9a1a);AP.beam('o2',OIL2,eo(clamp((t-.8)/1.8,0,1)),.24,0xff9a1a);
  for(let j=0;j<6;j++){const ph=(t*.35+j/6)%1;if(t>.4){AP.dot(OIL.getPoint(ph),2.4,0xffd080);}}
  AP.pulse(P('sing'),t,4,0xff6a3a);
  const u=ease(clamp(t/3.4,0,1));const c=AP.xy(lerp(6,12,u),lerp(100,108,u));AP.look(V3(c.x-lerp(4,2,u),c.y-lerp(42,52,u),lerp(52,66,u)),V3(c.x+2,c.y+6,0),44);return [[AP.s,AP.cam]];},
 // 2 si lo cierran: barrera roja en Malaca, la ruta se corta y China se apaga
 t=>{base(0);const off=eo(clamp((t-1.1)/1.6,0,1));lightsCN(1-off*.9);MYL.material.opacity=.6;AP.CN.material.opacity=.75*(1-off*.65);AP.BD.material.opacity=.8;AP.AL.material.opacity=.3;
  const cut=lerp(1,.48,eo(clamp((t-.5)/.6,0,1)));AP.beam('o1',OIL,1-off*.95,.26*(1-off*.6),0xff9a1a);
  const s=P('sing',.3);AP.pulse(s,t*1.4,lerp(3,6,eo(clamp(t/.6,0,1))),0xff2a1a);AP.dot(s,lerp(2,6,eo(clamp((t-.3)/.4,0,1))),0xff3a2a);
  const u=ease(clamp(t/3.4,0,1));const c=AP.xy(lerp(10,18,u),lerp(106,110,u));AP.look(V3(c.x-2,c.y-lerp(48,60,u),lerp(60,80,u)),V3(c.x+2,c.y+lerp(6,10,u),0),44);return [[AP.s,AP.cam]];},
 // 3 islas artificiales en medio del Mar de China Meridional (Spratly y Paracelso)
 t=>{base(1);AP.CN.material.opacity=.6;AP.BD.material.opacity=.9;AP.AL.material.opacity=.55;
  ['fiery','subi','mischief','woody'].forEach((k,i)=>{const a=clamp((t-.3-i*.35)/.6,0,1);const I=ISL[i];I.visible=a>0;I.position.copy(P(k)).setZ(lerp(-.3,.05,eo(a)));I.scale.setScalar(.9*eo(a)+.01);I.rotation.z=.3+i*.7;if(a>0){AP.pulse(P(k),t-i*.35,3.6,0xff4030,.8);}});
  const u=ease(clamp(t/3.4,0,1));const c=AP.xy(lerp(14,11,u),lerp(113,114,u));AP.look(V3(c.x+lerp(-6,-3,u),c.y-lerp(22,16,u),lerp(22,15,u)),V3(c.x,c.y+2,0),44);return [[AP.s,AP.cam]];},
 // 4 la marina con más barcos del mundo: decenas de buques chinos salen de sus puertos
 t=>{base(.2);lightsCN(1);AP.CN.material.opacity=.75;AP.BD.material.opacity=.8;AP.AL.material.opacity=.5;
  const ports=['dalian','qingdao','shang','guang','sanya'];const goal=[[33,126],[30,127],[27,125.5],[20,119],[16,115],[13,113],[24,123],[35,124],[18,117.5],[22,121],[29,124.5],[14.5,116],[31.5,125],[25.5,121]];
  NAVY.forEach((s,i)=>{const a=P(ports[i%5],.15),b=AP.xy(goal[i][0],goal[i][1],.15);const k=clamp((t-.1-i*.06)/2.8,0,1),e=eo(k);s.visible=k>0;s.position.copy(a.clone().lerp(b,e));s.rotation.z=Math.atan2(b.y-a.y,b.x-a.x);s.scale.setScalar(1.7);});
  ports.forEach((k,i)=>AP.pulse(P(k),t+i*.2,3,0xff4030,.8));
  const u=ease(clamp(t/3.4,0,1));const c=AP.xy(lerp(27,24,u),lerp(118,119,u));AP.look(V3(c.x+lerp(8,11,u),c.y-lerp(22,26,u),lerp(22,28,u)),V3(c.x-1,c.y+3,0),44);return [[AP.s,AP.cam]];},
 // 5 misiles que llegan hasta Guam: arcos rojos desde China y anillo de alcance
 t=>{base(0);AP.CN.material.opacity=.8;AP.BD.material.opacity=.7;AP.AL.material.opacity=.6;AP.beam('ch',AP.chainC,1,.25,0x4fd8ff);
  const g=P('guam',.3);const L=[[26,116.5],[24.5,114.5],[28,117.5]];
  L.forEach((l,i)=>{const a=AP.xy(l[0],l[1],.3);const cv=new THREE.CatmullRomCurve3([a,a.clone().lerp(g,.5).setZ(16+i*2),g]);const k=eo(clamp((t-.2-i*.3)/2.2,0,1));AP.beam('m'+i,cv,k,.14,0xff3a2a);if(k>0&&k<1){const h=cv.getPoint(k);AP.dot(h,4,0xffffff);AP.dot(h,8,0xff5a2a,.7);}if(k>=1)AP.pulse(g,t-2.4-i*.3,6,0xff3a2a);});
  AP.dot(g,3,0xffe080);
  const u=ease(clamp(t/3.4,0,1));const c=AP.xy(21,134.5);AP.look(V3(c.x-lerp(2,-2,u),c.y-lerp(40,34,u),lerp(158,146,u)),V3(c.x,c.y+6,0),44);return [[AP.s,AP.cam]];},
 // 6 EE. UU. rodea a China... y China se prepara para romper el cerco: onda roja empuja la cadena azul
 t=>{base(0);AP.CN.material.opacity=.8*(.85+.15*Math.sin(t*9));AP.BD.material.opacity=.7;AP.AL.material.opacity=.7;
  const fl=t>1.8?(.6+.4*Math.sin(t*30)):1;AP.beam('ch',AP.chainC,1,.35*fl,0x4fd8ff);RING.slice(0,10).forEach(k=>AP.dot(P(k),2.4,0x9ff2ff));
  const c0=AP.xy(30,112);for(let j=0;j<3;j++){const ph=((t*.45)+j/3)%1;const r=lerp(6,46,ph);AP.pulse(c0,0,r*1.15,0xff3a2a,(1-ph)*.6*eo(clamp((t-.3)/.6,0,1)));}
  fleet(t,1);const ports=['dalian','qingdao','shang','guang','sanya'];
  ports.forEach((k,i)=>AP.pulse(P(k),t+i*.2,3.4,0xff4030,.7));
  const u=ease(clamp(t/3.6,0,1));const c=AP.xy(lerp(24,23,u),lerp(121,120,u));AP.look(V3(c.x-lerp(6,2,u),c.y-lerp(58,44,u),lerp(84,58,u)),V3(c.x+1,c.y+lerp(6,4,u),0),42);return [[AP.s,AP.cam]];},
 // 7 cierre: ¿quién tiene rodeado a quién? Mapa amplio, cadena azul contra China roja
 t=>{base(0);AP.CN.material.opacity=.85;AP.BD.material.opacity=.7;AP.AL.material.opacity=.75;AP.beam('ch',AP.chainC,1,.4,0x4fd8ff);RING.forEach(k=>AP.dot(P(k),2.4,0x9ff2ff));
  ['fiery','subi','mischief','woody'].forEach(k=>AP.pulse(P(k),t,3,0xff4030,.8));fleet(t+3.6,1.5);
  const u=ease(clamp(t/4,0,1));const c=AP.xy(18,122);AP.look(V3(c.x+lerp(-8,4,u),c.y-lerp(86,96,u),lerp(150,170,u)),V3(c.x,c.y+12,0),42);return [[AP.s,AP.cam]];},
];
SHOTS.splice(0,SHOTS.length,...S3);
function flag3(code,x,y,r,e){if(code=='my'){if(e<=0)return '';const o=clamp(e/.25,0,1);let f='';for(let i=0;i<14;i++)f+=`<rect x="${-r}" y="${-r+i*2*r/14}" width="${2*r}" height="${2*r/14+1}" fill="${i%2?'#fff':'#cc0001'}"/>`;f+=`<rect x="${-r}" y="${-r}" width="${r}" height="${r*8/7}" fill="#010066"/><circle cx="${-r*.55}" cy="${-r*.45}" r="${r*.3}" fill="#fc0"/><circle cx="${-r*.47}" cy="${-r*.45}" r="${r*.25}" fill="#010066"/>`;
 return `<g transform="translate(${x},${y})" opacity="${o}"><clipPath id="f3my"><circle r="${r}"/></clipPath><g clip-path="url(#f3my)">${f}</g><circle r="${r}" fill="none" stroke="#fff" stroke-width="5"/></g>`;}return flag2(code,x,y,r,e);}
window.LBL=function(i,lt){let o='';const A=AP.xy;
 if(i==0){o+=topL('ESTRECHO','DE MALACA',lt-.2);o+=tag(A(4.6,102.2),'MALASIA',lt-.3,48);o+=tag(A(1,100.4),'INDONESIA',lt-.4,44);o+=tag(P('sing'),'SINGAPUR',lt-.6,34,'#ffd21a',-30);}
 if(i==1){o+=topL('LA MAYOR PARTE','DEL PETRÓLEO DE CHINA',lt-.3);o+=flag3('cn',540,560,52,lt-.5);o+=tag(A(20.5,102.5),'CHINA',lt,50);o+=tag(A(9,90),'OCÉANO ÍNDICO',lt-.3,32,'#9fe8ff');o+=tag(A(3.8,101.8),'MALACA',lt-.4,34,'#ffd21a');o+=tag(A(14,113.5),'MAR DE CHINA MERIDIONAL',lt-.8,28,'#9fe8ff');}
 if(i==2){o+=topL('SI LO CIERRAN','CHINA SE QUEDA SIN COMBUSTIBLE',lt-.6);o+=tag(A(25,106),'CHINA',lt,60);o+=tag(P('sing'),'✕',lt-.4,140,'#ff3a2a',40);}
 if(i==3){o+=topL('ISLAS ARTIFICIALES','EN MEDIO DEL MAR',lt-.3);o+=tag(A(8.4,113.4),'ISLAS SPRATLY',lt-1,34,'#ffd21a');o+=tag(A(17.6,112.4),'ISLAS PARACELSO',lt-1.4,30,'#ffd21a');o+=tag(A(12.4,121.6),'FILIPINAS',lt-.2,36);o+=tag(A(14,108.4),'VIETNAM',lt-.2,32,'#ddd');}
 if(i==4){o+=topL('LA MARINA','CON MÁS BARCOS DEL MUNDO',lt-.3);o+=flag3('cn',540,560,52,lt-.5);o+=tag(A(27.5,113),'CHINA',lt,60);o+=tag(A(23.7,121.2),'TAIWÁN',lt-.4,32);o+=tag(A(36,128.2),'COREA DEL SUR',lt-.4,28);}
 if(i==5){o+=topL('MISILES','QUE LLEGAN HASTA GUAM',lt-.3);o+=tag(A(25,110),'CHINA',lt,56);o+=tag(P('guam'),'GUAM',lt-.6,50,'#ffd21a',-40);o+=tag(A(37.5,139),'JAPÓN',lt,34);o+=tag(A(12.5,122),'FILIPINAS',lt,32);}
 if(i==6){o+=topL('ROMPER','EL CERCO',lt-.6);o+=tag(A(28.6,122.6),'PORTAAVIONES',lt-1.4,30,'#ffd21a',-60);o+=flag3('us',440,1580,52,lt-.2);o+=flag3('cn',640,1580,52,lt-.5);o+=tag(A(26,104),'CHINA',lt,60);o+=tag(A(-22,134),'AUSTRALIA',lt,40);o+=tag(A(37.5,139),'JAPÓN',lt,34);}
 if(i==7){const e=lt-.3;if(e>0){const k=eo(clamp(e/.4,0,1));o+=`<g opacity="${clamp(e/.25,0,1)}" transform="translate(540,880) scale(${.85+.15*k})"><rect x="-470" y="-150" width="940" height="290" rx="26" fill="#000" opacity=".55"/><text y="-30" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="#fff" filter="url(#sh)">¿QUIÉN RODEA</text><text y="90" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="110" fill="#ffd21a" filter="url(#sh)">A QUIÉN?</text></g>`;}
  o+=flag3('us',380,620,56,lt-.1);o+=flag3('cn',700,620,56,lt-.1);o+=tag(A(32,106),'CHINA',lt,56);}
 return o;};
