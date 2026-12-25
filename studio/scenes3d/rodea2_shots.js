// ---------- EE. UU. rodea a China, PARTE 2: Guam, bombarderos, Filipinas (9 bases), AUKUS, submarinos, el punto débil ----------
// B-2 (ala volante, borde de salida en sierra) y submarino nuclear, en 3D sobre el mapa
function mkB2(){const G=new THREE.Group();const pts=[[1,0],[-.36,1.3],[-.5,1.17],[-.24,.78],[-.47,.42],[-.3,0]];const sh=new THREE.Shape();
 pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));for(let i=pts.length-2;i>0;i--)sh.lineTo(pts[i][0],-pts[i][1]);sh.closePath();
 const m=new THREE.MeshStandardMaterial({color:0x40444b,roughness:.45,metalness:.35,envMap:ENV_SKY});
 const w=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.04,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:2}),m);G.add(w);
 const hump=new THREE.Mesh(new THREE.SphereGeometry(.3,20,10),m);hump.scale.set(1.5,.55,.28);hump.position.set(.25,0,.06);G.add(hump);
 const cp=new THREE.Mesh(new THREE.SphereGeometry(.08,12,8),new THREE.MeshStandardMaterial({color:0x101418,roughness:.1,metalness:.8,envMap:ENV_SKY}));cp.scale.set(1.6,1.4,.6);cp.position.set(.6,0,.1);G.add(cp);
 for(const s of [-1,1]){const n=new THREE.Mesh(new THREE.BoxGeometry(.3,.12,.04),m);n.position.set(.05,s*.3,.08);G.add(n);}
 G.visible=false;AP.s.add(G);return G;}
function mkSub(){const G=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:0x15181c,roughness:.5,metalness:.3,envMap:ENV_SKY});
 const h=new THREE.Mesh(new THREE.CapsuleGeometry(.2,2.6,8,20),m);h.rotation.z=Math.PI/2;h.scale.set(1,1,.8);G.add(h);
 const sl=new THREE.Mesh(new THREE.BoxGeometry(.42,.1,.28),m);sl.position.set(.7,0,.22);G.add(sl);
 for(const a of [0,Math.PI/2]){const f=new THREE.Mesh(new THREE.BoxGeometry(.22,.6,.02),m);f.position.set(-1.38,0,0);f.rotation.x=a;G.add(f);}
 const wk=new THREE.Mesh(new THREE.PlaneGeometry(4,.7),new THREE.MeshBasicMaterial({map:glowT,color:0xbff0ff,transparent:true,opacity:.45,blending:add,depthWrite:false}));wk.position.set(-2.6,0,.25);G.add(wk);
 const f=new THREE.Sprite(new THREE.SpriteMaterial({map:flagTex('au'),toneMapped:false,depthTest:false}));f.scale.set(.5,.33,1);f.position.set(.7,0,.75);G.add(f);
 G.visible=false;AP.s.add(G);return G;}
const _ft=flagTex;flagTex=function(code){if(code!='au')return _ft(code);return tex(192,128,(g,w,h)=>{g.fillStyle='#012169';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=14;g.beginPath();g.moveTo(0,0);g.lineTo(96,64);g.moveTo(96,0);g.lineTo(0,64);g.stroke();g.strokeStyle='#c8102e';g.lineWidth=5;g.stroke();
 g.fillStyle='#fff';g.fillRect(40,0,16,64);g.fillRect(0,24,96,16);g.fillStyle='#c8102e';g.fillRect(44,0,8,64);g.fillRect(0,28,96,8);g.fillStyle='#fff';[[48,100,11],[150,30,7],[130,64,7],[170,56,6],[150,104,7]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,7);g.fill();});});};
ld('ipMY','ip_my.png');const MYL=new THREE.Mesh(new THREE.PlaneGeometry(160,160*6630/4800),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,toneMapped:false}));MYL.position.z=.04;AP.s.add(MYL);
const B2=[0,1,2].map(mkB2),SUBS=[0,1].map(mkSub);window.HIDE=[...B2,...SUBS];
Object.assign(B,{andersen:[13.58,144.93],stirling:[-32.24,115.69],
 basa:[14.99,120.49],magsaysay:[15.43,121.09],lumbia:[8.41,124.61],bautista:[9.74,118.76],mactan:[10.31,123.98],
 osias:[18.47,122.15],lallo:[18.12,121.74],melchor:[16.94,121.78],balabac:[7.99,117.06]});
const OLD5=['basa','magsaysay','lumbia','bautista','mactan'],NEW4=['osias','lallo','melchor','balabac'];
const MALACA=new THREE.CatmullRomCurve3([[7.5,97.6],[5.6,99.4],[3.9,100.6],[2.6,101.6],[1.6,102.9],[1.2,103.8],[1.5,104.6]].map(p=>AP.xy(p[0],p[1],.3)));
function base(t){AP.prep();AP.reset();if(!MYL.material.map&&TX.ipMY){MYL.material.map=TX.ipMY;MYL.material.needsUpdate=true;}MYL.material.opacity=0;const m=AP.mat.uniforms;m.k.value=t;m.li.value=1;}
const S2=[
 // 0 Guam: la cámara sale de la cadena hacia el Pacífico abierto
 t=>{base(0);AP.CN.material.opacity=.8;AP.BD.material.opacity=.7;AP.AL.material.opacity=.75;AP.beam('ch',AP.chainC,1,.3,0x4fd8ff);RING.slice(0,10).forEach(k=>AP.dot(P(k),2.2,0x9ff2ff));
  const g=P('guam');AP.pulse(g,t,lerp(3,7,eo(clamp((t-.6)/.8,0,1))),0xffd21a);AP.dot(g,3.4,0xffe080);
  const ar=new THREE.CatmullRomCurve3([P('kadena',.3),AP.xy(22,138,3),g.clone().setZ(.3)]);AP.beam('ar',ar,eo(clamp((t-.2)/1.4,0,1)),.18,0xffd21a);
  const u=ease(clamp(t/3.4,0,1));const c=AP.xy(lerp(22,15,u),lerp(132,143,u));AP.look(V3(c.x-lerp(18,8,u),c.y-lerp(46,30,u),lerp(60,34,u)),V3(c.x+lerp(0,1,u),c.y+3,0),44);return [[AP.s,AP.cam]];},
 // 1 bombarderos B-2 despegan de Guam y vuelan hacia China
 t=>{base(.75);AP.CN.material.opacity=.8;AP.BD.material.opacity=.7;AP.AL.material.opacity=.75;const g=P('andersen');AP.pulse(g,t,3,0xffd21a);AP.dot(g,2.6,0xffe080);
  const tg=[[24,124],[19.5,121],[28,126]];
  B2.forEach((b,i)=>{const k=clamp((t-.1-i*.25)/3.4,0,1);const cv=new THREE.CatmullRomCurve3([g.clone().add(V3(i*.8,-i*.8,1.2)),AP.xy(lerp(14,20,.5)+i*1.2,136,6),AP.xy(tg[i][0],tg[i][1],5)]);
   AP.beam('b'+i,cv,eo(k),.035,0xdff2ff);const p=cv.getPoint(Math.max(.001,eo(k))),q=cv.getPoint(Math.min(1,eo(k)+.01));b.visible=k>0;b.position.copy(p);b.scale.setScalar(1.7);b.rotation.set(0,0,Math.atan2(q.y-p.y,q.x-p.x));});
  const L=B2[0],fw=V3(Math.cos(L.rotation.z),Math.sin(L.rotation.z),0);const lp=L.visible?L.position.clone():g.clone();const u=ease(clamp(t/3.6,0,1));
  AP.look(lp.clone().add(fw.clone().multiplyScalar(-lerp(13,17,u))).add(V3(fw.y*lerp(6,4,u),-fw.x*lerp(6,4,u),lerp(7,11,u))),lp.clone().add(fw.clone().multiplyScalar(6)).setZ(0),48);return [[AP.s,AP.cam]];},
 // 2 Filipinas 2023: de 5 a 9 bases
 t=>{base(.55);AP.CN.material.opacity=.5;AP.BD.material.opacity=.9;AP.AL.material.opacity=.9;
  OLD5.forEach((k,i)=>{const a=t-.2-i*.12;if(a>0){AP.dot(P(k),1.8,0x9ff2ff);AP.pulse(P(k),a,2.2,0x5fe8ff,.8);}});
  NEW4.forEach((k,i)=>{const a=t-1.4-i*.35;if(a>0){AP.dot(P(k),2.6,0xffe080);AP.pulse(P(k),a,lerp(6,2.6,eo(clamp(a/.5,0,1))),0xffd21a);}});
  const u=ease(clamp(t/3.4,0,1));const c=AP.xy(13,121.5);AP.look(V3(c.x+lerp(4,2,u),c.y-lerp(40,32,u),lerp(46,38,u)),V3(c.x,c.y+2,0),42);return [[AP.s,AP.cam]];},
 // 3 cuatro bases nuevas miran a Taiwán: haces desde el norte de Luzón hacia Taiwán
 t=>{base(.4);AP.CN.material.opacity=.7;AP.BD.material.opacity=.9;AP.AL.material.opacity=.9;const tw=P('taiwan',.3);
  ['osias','lallo','melchor'].forEach((k,i)=>{const b=P(k,.3);AP.dot(b,2.2,0xffe080);AP.pulse(b,t+i*.2,2.4,0xffd21a);const cv=new THREE.CatmullRomCurve3([b,b.clone().lerp(tw,.5).setZ(3),tw]);AP.beam('w'+i,cv,eo(clamp((t-.3-i*.25)/1.2,0,1)),.12,0xffb020);});
  AP.fan(0,P('lallo'),eo(clamp((t-.5)/.5,0,1)),12,1.75+Math.sin(t*1.6)*.35);AP.pulse(tw,t,3,0xff4030,.8);
  const u=ease(clamp(t/3.4,0,1));const c=AP.xy(20.6,121.6);AP.look(V3(c.x-lerp(14,8,u),c.y-lerp(20,16,u),lerp(16,12,u)),V3(c.x+.5,c.y+1,0),44);return [[AP.s,AP.cam]];},
 // 4 AUKUS: Australia, Reino Unido y EE. UU.
 t=>{base(.3);AP.CN.material.opacity=.6;AP.BD.material.opacity=.8;AP.AL.material.opacity=eo(clamp(t/.6,0,1))*.6;const au=AP.xy(-24,134);AP.pulse(au,t,lerp(10,26,eo(clamp(t/1.2,0,1))),0x5fe8ff,.7);
  const st=P('stirling');AP.dot(st,2.4,0xffe080);AP.pulse(st,t,3,0xffd21a);const dw=P('darwin');AP.dot(dw,2.4,0xffe080);AP.pulse(dw,t+.4,3,0xffd21a);
  const u=ease(clamp(t/3.6,0,1));const c=AP.xy(lerp(-8,-20,u),lerp(128,130,u));AP.look(V3(c.x-lerp(6,2,u),c.y-lerp(60,48,u),lerp(80,64,u)),V3(c.x,c.y+4,0),44);return [[AP.s,AP.cam]];},
 // 5 submarinos nucleares australianos salen a vigilar
 t=>{base(1);AP.CN.material.opacity=.6;AP.BD.material.opacity=.8;AP.AL.material.opacity=.45;const d=P('darwin');
  SUBS.forEach((s,i)=>{const a=AP.xy(-11.2-i*.6,129.6+i*1.4,.15),b=AP.xy(-6.5-i*.4,127.8+i*2.8,.15);const e=ease(clamp(t/3.6,0,1));s.visible=true;s.position.copy(a.clone().lerp(b,e));s.rotation.z=Math.atan2(b.y-a.y,b.x-a.x);s.scale.setScalar(1.4);
   AP.pulse(s.position,t*.8+i*.4,7,0x5fe8ff,.6);});AP.dot(d,2.4,0xffe080);
  const u=ease(clamp(t/3.6,0,1));const c=AP.xy(lerp(-10.8,-8.4,u),lerp(130.2,129.6,u));AP.look(V3(c.x+lerp(15,12,u),c.y-lerp(14,11,u),lerp(15,12,u)),V3(c.x-1,c.y+2,0),44);return [[AP.s,AP.cam]];},
 // 6 el punto más débil: un pasillo de mar (Malaca) que late en rojo
 t=>{base(0);MYL.material.opacity=eo(clamp((t-1.2)/.8,0,1))*.9;AP.mat.uniforms.li.value=.8;AP.CN.material.opacity=.7;AP.BD.material.opacity=.8;AP.AL.material.opacity=.4;
  const p=eo(clamp((t-.8)/1.6,0,1));AP.beam('ml',MALACA,p,.28+.08*Math.sin(t*8),0xff3a2a);if(p>0)AP.dot(MALACA.getPoint(Math.max(.001,p)),5,0xffffff);
  if(t>2.4){const m=MALACA.getPoint(.55);AP.pulse(m,t,lerp(4,9,eo(clamp((t-2.4)/.8,0,1))),0xff3a2a);}
  const u=ease(clamp(t/5,0,1));const c=AP.xy(lerp(18,3.5,u),lerp(114,102,u));AP.look(V3(c.x+lerp(-6,3,u),c.y-lerp(55,22,u),lerp(80,26,u)),V3(c.x,c.y+lerp(6,2,u),0),44);return [[AP.s,AP.cam]];},
];
SHOTS.splice(0,SHOTS.length,...S2);
function flag2(code,x,y,r,e){if(code!='uk'&&code!='au'&&code!='ph')return flagC(code,x,y,r,e);if(e<=0)return '';const o=clamp(e/.25,0,1),k=.6+.4*eo(clamp(e/.35,0,1));let f='';
 const uj=(x0,y0,w,h)=>`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#012169"/><path d="M${x0},${y0}L${x0+w},${y0+h}M${x0+w},${y0}L${x0},${y0+h}" stroke="#fff" stroke-width="${h*.2}"/><path d="M${x0},${y0}L${x0+w},${y0+h}M${x0+w},${y0}L${x0},${y0+h}" stroke="#c8102e" stroke-width="${h*.07}"/><path d="M${x0+w/2},${y0}V${y0+h}M${x0},${y0+h/2}H${x0+w}" stroke="#fff" stroke-width="${h*.32}"/><path d="M${x0+w/2},${y0}V${y0+h}M${x0},${y0+h/2}H${x0+w}" stroke="#c8102e" stroke-width="${h*.18}"/>`;
 if(code=='uk')f=uj(-r*1.4,-r,r*2.8,r*2);
 if(code=='au'){f=`<rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" fill="#012169"/>`+uj(-r,-r,r,r)+[[-.5,.55,.16],[.5,-.5,.09],[.3,.05,.09],[.7,-.05,.08],[.5,.6,.09]].map(([a,b,c])=>`<circle cx="${a*r}" cy="${b*r}" r="${c*r}" fill="#fff"/>`).join('');}
 if(code=='ph')f=`<rect x="${-r}" y="${-r}" width="${2*r}" height="${r}" fill="#0038a8"/><rect x="${-r}" y="0" width="${2*r}" height="${r}" fill="#ce1126"/><path d="M${-r},${-r}L${r*.2},0L${-r},${r}Z" fill="#fff"/><circle cx="${-r*.55}" r="${r*.16}" fill="#fcd116"/>`;
 return `<g transform="translate(${x},${y}) scale(${k})" opacity="${o}"><clipPath id="f2${code}${x|0}"><circle r="${r}"/></clipPath><g clip-path="url(#f2${code}${x|0})">${f}</g><circle r="${r}" fill="none" stroke="#fff" stroke-width="5"/></g>`;}
window.LBL=function(i,lt){let o='';const A=AP.xy;
 if(i==0){o+=topL('≈7.000','SOLDADOS EN GUAM',lt-.8);o+=flag2('us',540,560,52,lt-1);o+=tag(P('guam'),'GUAM',lt-.7,56,'#ffd21a',-50);o+=tag(A(37.5,139),'JAPÓN',lt,36);o+=tag(A(12.5,122),'FILIPINAS',lt,34);o+=tag(A(23.7,121.2),'TAIWÁN',lt,30);o+=tag(A(18,150),'OCÉANO PACÍFICO',lt-.3,38,'#9fe8ff');}
 if(i==1){o+=topL('BOMBARDEROS','DE LARGO ALCANCE',lt-.3);o+=tag(P('andersen'),'GUAM',lt,44,'#ffd21a',-40);o+=tag(A(25,121),'CHINA ◂',lt-1.6,44,'#ffb0a0');}
 if(i==2){o+=topL('2023','FILIPINAS ABRE 9 BASES A EE. UU.',lt-.2);o+=flag2('ph',440,560,52,lt-.3);o+=flag2('us',640,560,52,lt-.5);o+=tag(A(12.6,123.3),'FILIPINAS',lt-.1,56);o+=tag(A(23.7,121.2),'TAIWÁN',lt-.3,36);o+=tag(A(14,113.5),'MAR DE CHINA MERIDIONAL',lt-.5,30,'#9fe8ff');
  const n=Math.min(9,5+NEW4.filter((k,j)=>lt-1.4-j*.35>0).length);o+=`<text x="540" y="1640" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="120" fill="#ffd21a" filter="url(#sh)" opacity="${clamp((lt-.3)/.3,0,1)}">${n} BASES</text>`;}
 if(i==3){o+=topL('4 BASES NUEVAS','MIRAN HACIA TAIWÁN',lt-.3);o+=tag(P('taiwan'),'TAIWÁN',lt-.2,52,'#fff',-30);o+=tag(A(17.4,120.4),'LUZÓN (FILIPINAS)',lt-.4,34);o+=tag(P('lallo'),'CAGAYÁN',lt-.6,30,'#ffd21a',50);o+=tag(P('melchor'),'ISABELA',lt-.8,30,'#ffd21a',50);}
 if(i==4){o+=topL('AUKUS','',lt-.6);o+=flag2('au',360,520,58,lt-.7);o+=flag2('uk',540,520,58,lt-.9);o+=flag2('us',720,520,58,lt-1.1);
  o+=tag(A(-17,133),'AUSTRALIA',lt-.2,64);o+=tag(A(-6,143),'PAPÚA NUEVA GUINEA',lt-.4,28,'#ddd');o+=tag(A(-2,114),'INDONESIA',lt-.4,32,'#ddd');o+=tag(P('darwin'),'DARWIN',lt-.6,30,'#ffd21a',-34);o+=tag(P('stirling'),'PERTH',lt-.8,30,'#ffd21a',-34);}
 if(i==5){o+=topL('SUBMARINOS','NUCLEARES',lt-.3);o+=tag(A(-13,131.5),'AUSTRALIA',lt,44);o+=tag(P('darwin'),'DARWIN',lt-.2,30,'#ffd21a',44);o+=tag(A(-9.4,124.6),'TIMOR',lt-.3,30,'#ddd');}
 if(i==6){o+=tag(A(28,108),'CHINA',lt,56);o+=tag(A(3.8,101.8),'MALASIA',lt-.4,36);o+=tag(A(-0.5,101.2),'INDONESIA',lt-.5,36);o+=tag(A(12.5,122),'FILIPINAS',lt,32);o+=tag(A(16,101),'TAILANDIA',lt-.2,32,'#ddd');o+=tag(A(14,108.5),'VIETNAM',lt-.2,32,'#ddd');
  o+=topL('EL PUNTO DÉBIL','DE CHINA',lt-2.6);}
 return o;};
