//CUTS=[0,3.0,6.2,9.8,13.2,16.8,20.8,24.6,28.6]
// ===== PARTE 3: Phalanx · 96 tubos · China: cientos de misiles a la vez =====
// ---------- CIWS Phalanx ----------
function mkCIWS(){const G=new THREE.Group();const w=new THREE.MeshStandardMaterial({color:0xeef0f2,roughness:.45,metalness:.15,envMap:ENV,envMapIntensity:.6});const g=new THREE.MeshStandardMaterial({color:0x8a9096,roughness:.5,metalness:.5,envMap:ENV,envMapIntensity:.5});const dk=new THREE.MeshStandardMaterial({color:0x2a2e33,roughness:.5,metalness:.6});
 G.add(cyl(1.1,1.3,.8,g,0,.4,0,24));const yaw=new THREE.Group();yaw.position.y=.8;G.add(yaw);yaw.add(box(1.6,.9,1.8,w,0,.45,0));
 const pit=new THREE.Group();pit.position.y=1.5;yaw.add(pit);
 // cuerpo blanco con el radomo arriba ("R2-D2")
 pit.add(cyl(.95,.95,2.2,w,-.3,1.3,0,32));const dome=new THREE.Mesh(new THREE.SphereGeometry(.95,32,16,0,Math.PI*2,0,Math.PI/2),w);dome.position.set(-.3,2.4,0);pit.add(dome);
 pit.add(box(.5,1.2,1.5,w,.55,.9,0));pit.add(box(1.4,1.0,1.3,g,-1.1,.2,0));
 // seis cañones que giran
 const bar=new THREE.Group();bar.position.set(.7,.05,0);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const b=cyl(.05,.05,2.6,dk,1.3,Math.cos(a)*.17,Math.sin(a)*.17,8);b.rotation.z=Math.PI/2;bar.add(b);}
 const sh=cyl(.28,.28,.9,g,.4,0,0,16);sh.rotation.z=Math.PI/2;bar.add(sh);const ring=cyl(.26,.26,.12,dk,2.4,0,0,16);ring.rotation.z=Math.PI/2;bar.add(ring);pit.add(bar);
 const mz=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffc060,blending:add,transparent:true,depthWrite:false,toneMapped:false}));mz.position.set(3.4,.05,0);mz.scale.set(2.4,2.4,1);pit.add(mz);
 G.userData={yaw,pit,bar,mz};return G;}
const P3=(()=>{const s=SEA.s;const cw=mkCIWS();s.add(cw);SEA.D[0].children.forEach(c=>{if(Math.abs(c.position.x-34)<.1&&c.position.y>20)c.visible=false;});const TR=[];for(let i=0;i<140;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffa830,blending:add,transparent:true,depthWrite:false,toneMapped:false}));sp.visible=false;s.add(sp);TR.push(sp);}
 const B=mkBoom(s);return {cw,TR,B};})();
function hideP3(){P3.TR.forEach(x=>x.visible=false);P3.B.set(V3(),-1);P3.cw.userData.mz.visible=false;}
// misil que llega al destructor DDG 112 (tiempo común de las tomas 0–2)
function inc(Tg){const d=SEA.D[0];d.updateMatrixWorld();const ship=d.localToWorld(V3(0,0,0));const dist=3000-260*Tg;const p=ship.clone().addScaledVector(THR,dist);p.y=5;return {p,ship,dist};}
const TH3=7.4;
function placeMissile(Tg){const m=SEA.MS[0];const {p}=inc(Tg);m.visible=Tg<TH3;m.position.copy(p);m.quaternion.setFromUnitVectors(V3(1,0,0),THR.clone().negate());const pts=[];for(let k=0;k<26;k++)pts.push(p.clone().addScaledVector(THR,4+k*12).setY(5+k*.05));setTrail(m.userData.trail,pts,1.6,4);if(!m.visible)m.userData.trail.forEach(x=>x.visible=false);}
function ciwsAim(Tg){const d=SEA.D[0];const cw=P3.cw;cw.position.copy(d.localToWorld(V3(34,20.6,4.5)));cw.quaternion.copy(d.quaternion);cw.updateMatrixWorld();
 const tgt=inc(Math.min(Tg,TH3)).p;const lp=cw.worldToLocal(tgt.clone());const yaw=Math.atan2(-lp.z,lp.x);const k=clamp((Tg-3.4)/1.4,0,1);cw.userData.yaw.rotation.y=lerp(1.2,yaw,ease(k));
 const el=Math.atan2(lp.y-2.3,Math.hypot(lp.x,lp.z));cw.userData.pit.rotation.z=lerp(.35,el,ease(k));cw.userData.bar.rotation.x=Tg>5.6?Tg*60:0;cw.updateMatrixWorld();}
function fire(Tg){const cw=P3.cw;const on=Tg>5.6&&Tg<TH3+.25;const mz=cw.userData.mz;mz.visible=on;if(on){const f=.6+.6*Math.random();mz.scale.set(3*f,3*f,1);}
 const muz=cw.userData.pit.localToWorld(V3(3.4,.05,0));const tg=inc(TH3).p.clone();P3.TR.forEach((sp,i)=>{const f=((Tg*2.2+i/140)%1);const tt=Tg-5.6-f*0;if(!on||Tg-5.6<f*.45){sp.visible=false;return;}sp.visible=true;const q=muz.clone().lerp(tg,f);q.add(V3(Math.sin(i*7.1)*f*5,Math.cos(i*3.3)*f*3,Math.sin(i*1.9)*f*5));sp.position.copy(q);const z=1.6+f*3;sp.scale.set(z,z,1);sp.material.opacity=.9;});
 if(Tg>=TH3)P3.B.set(tg.clone().setY(8),Tg-TH3,1.3);}

// ---------- 96 tubos (escena de estudio) ----------
const VL=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x05080d);s.add(new THREE.HemisphereLight(0xc8d8ea,0x101418,1.1));const k=new THREE.DirectionalLight(0xffffff,2.4);k.position.set(-6,14,8);s.add(k);
 const deck=new THREE.Mesh(new THREE.BoxGeometry(30,.4,24),new THREE.MeshStandardMaterial({color:0x4a5056,roughness:.85,map:grayT}));deck.position.y=-.2;s.add(deck);
 const cells=[];const hm=new THREE.MeshStandardMaterial({color:0x7d858c,roughness:.6,metalness:.4});const holeM=new THREE.MeshBasicMaterial({color:0x050506});const glowM=()=>new THREE.MeshBasicMaterial({color:0x46e0ff,transparent:true,opacity:.0,blending:add,depthWrite:false,toneMapped:false});
 // módulo delantero 4x8 (32) y trasero 8x8 (64)
 const mk=(ox,cols,rows)=>{for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const x=ox+i*1.5,z=(j-(rows-1)/2)*1.5;const hole=box(1.3,.02,1.3,holeM,x,.01,z);s.add(hole);const hg=new THREE.Group();hg.position.set(x-.65,.06,z);const pl=box(1.3,.1,1.3,hm,.65,0,0);hg.add(pl);s.add(hg);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.36,1.36),glowM());gl.rotation.x=-Math.PI/2;gl.position.set(x,.13,z);s.add(gl);cells.push({hg,gl,x,z});}};
 mk(-11,4,8);mk(-3.5,8,8);
 const MP_=[];for(let i=0;i<9;i++){const m=mkSM6();m.scale.setScalar(1.45);m.quaternion.setFromUnitVectors(V3(1,0,0),V3(0,1,0));m.visible=false;s.add(m);const sm=[];for(let k=0;k<16;k++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeT,color:0xd8dde2,transparent:true,depthWrite:false,opacity:0}));sp.visible=false;s.add(sp);sm.push(sp);}MP_.push({m,sm});}
 const order=cells.map((c,i)=>i).sort((a,b)=>((a*37)%96)-((b*37)%96));
 const cam=new THREE.PerspectiveCamera(40,W/H,.1,200);
 return {s,cam,cells,go(t){// t: 0..7 (tomas 3 y 4)
  const n=Math.floor(clamp((t-3.6)/2.8,0,1)*96);cells.forEach((c,i)=>{const idx=order.indexOf(i);const fired=idx<n;const e=fired?clamp((t-3.6-idx/96*2.8)/.15,0,1):0;c.hg.rotation.z=e*1.9;c.gl.material.opacity=t<3.6?.35+.25*Math.sin(t*4+i*.3):(fired?0:.35);c.gl.material.color.set(fired?0xff4a3a:0x46e0ff);});
  MP_.forEach((P,k)=>{const idx=n-1-k;const m=P.m;if(idx<0){m.visible=false;P.sm.forEach(x=>x.visible=false);return;}const c=cells[order[idx]];const a=t-(3.6+idx/96*2.8);const y=-7+a*12+.5*90*a*a;
   m.position.set(c.x,y,c.z);m.visible=y<2.5;const f=.8+.3*Math.sin(t*70+k);m.children.forEach(ch=>{if(ch.isSprite)ch.scale.multiplyScalar(1);});m.userData.fl&&m.userData.fl.scale.set(6*f,3*f,1);
   P.sm.forEach((sp,j)=>{const yy=Math.min(y-3,0)+(-j*.9);const sy=Math.max(.2,y-4-j*2.2);const age=a-j*.03;if(age<0||sy<.2&&j>3){sp.visible=false;return;}sp.visible=true;sp.position.set(c.x+Math.sin(j*1.7+k)*.15*j,sy,c.z+Math.cos(j*1.3+k)*.15*j);const z=1.6+j*.35+age*3;sp.scale.set(z,z,1);sp.material.opacity=.4*(1-j/16)*clamp(1-a/.9,0,1);});});
  const u=t/7;cam.position.set(lerp(-14,-10,u),lerp(22,20,u),lerp(20,17,u));cam.lookAt(-1,0,0);cam.updateProjectionMatrix();return n;}};})();

// ---------- mapa del Indo-Pacífico (lon 88..162, lat 52..-38, Mercator) ----------
ld('ipD','indopac_day.jpg');ld('ipBD','ip_bord.png');ld('ipCN','ip_cn.png');
const MP=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x000000);const L0=88,L1=162,A0=52,A1=-38;const Wm=160,Hm=160*6630/4800;const my=l=>Math.log(Math.tan((90+l)*Math.PI/360));const m0=my(A1),m1=my(A0);
 const xy=(lat,lon,z)=>V3((lon-L0)/(L1-L0)*Wm-Wm/2,(my(lat)-m0)/(m1-m0)*Hm-Hm/2,z||0);
 const mat=new THREE.ShaderMaterial({uniforms:{d:{value:null},b:{value:null},c:{value:null}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D d,b,c;varying vec2 vU;void main(){vec3 a=texture2D(d,vU).rgb*vec3(.92,.98,1.08);vec4 cn=texture2D(c,vU);a=mix(a,vec3(.85,.12,.1),cn.a*.38);vec4 bd=texture2D(b,vU);a=mix(a,vec3(1.),bd.a*.9);gl_FragColor=vec4(a,1.);}'});
 const pl=new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),mat);s.add(pl);
 const G=xy(21,129,.3);// grupo de portaaviones en el mar de Filipinas
 const ring=new THREE.Mesh(new THREE.RingGeometry(1.4,1.7,64),new THREE.MeshBasicMaterial({color:0x46e0ff,transparent:true,toneMapped:false}));ring.position.copy(G);s.add(ring);
 const dot=new THREE.Mesh(new THREE.CircleGeometry(.6,32),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}));dot.position.copy(G).setZ(.35);s.add(dot);
 const r=rng(55);const CR=[],BA=[];const crM=new THREE.MeshBasicMaterial({color:0xff3a2a,transparent:true,opacity:.75,blending:add,depthWrite:false,toneMapped:false});
 for(let i=0;i<170;i++){const lat=21+r()*12,lon=108+r()*12;if(lon<110&&lat<23)continue;const A=xy(lat,lon,.4),Bt=G.clone().add(V3((r()-.5)*1.2,(r()-.5)*1.2,0));const M=A.clone().lerp(Bt,.5).setZ(1+r()*2.5);
  const c=new THREE.QuadraticBezierCurve3(A,M,Bt.clone().setZ(.4));const g=new THREE.TubeGeometry(c,40,.07,4,false);const m=new THREE.Mesh(g,crM);g.setDrawRange(0,0);s.add(m);CR.push({m,g,d:r()*.9});}
 const baM=new THREE.MeshBasicMaterial({color:0xffb030,transparent:true,opacity:.9,blending:add,depthWrite:false,toneMapped:false});const HD=[];
 for(let i=0;i<14;i++){const lat=26+r()*10,lon=100+r()*14;const A=xy(lat,lon,.4),Bt=G.clone().add(V3((r()-.5)*1.5,(r()-.5)*1.5,0));const M=A.clone().lerp(Bt,.45).setZ(26+r()*10);
  const c=new THREE.QuadraticBezierCurve3(A,M,Bt.clone().setZ(.4));const g=new THREE.TubeGeometry(c,60,.12,5,false);const m=new THREE.Mesh(g,baM);g.setDrawRange(0,0);s.add(m);
  const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffe0a0,blending:add,transparent:true,depthWrite:false,toneMapped:false}));h.scale.set(2.4,2.4,1);s.add(h);BA.push({m,g,c,h,d:r()*.8});}
 const cam=new THREE.PerspectiveCamera(36,W/H,.5,2000);
 function prog(g,p){g.setDrawRange(0,Math.floor(clamp(p,0,1)*(g.parameters.tubularSegments))*g.parameters.radialSegments*6);}
 return {s,cam,xy,G,go(t,mode){if(!mat.uniforms.d.value&&TX.ipD){mat.uniforms.d.value=TX.ipD;mat.uniforms.b.value=TX.ipBD;mat.uniforms.c.value=TX.ipCN;}
  ring.scale.setScalar(1+.25*Math.sin(t*5));
  CR.forEach(c=>prog(c.g,mode==0?(t-.4-c.d*1.8)/1.4:1));
  BA.forEach(b=>{const p=mode==1?clamp((t-.3-b.d)/2.2,0,1):0;prog(b.g,p);b.h.visible=p>0&&p<1;b.h.position.copy(b.c.getPoint(p));});
  if(mode==0){const u=t/4;cam.position.copy(MP.xy(lerp(2,3,u),lerp(122,122,u),lerp(96,88,u)));cam.up.set(0,1,0);cam.lookAt(MP.xy(lerp(24,24,u),lerp(121.5,121.5,u),0));}
  else{const u=t/3.8;cam.position.copy(MP.xy(lerp(3,4,u),lerp(134,133,u),lerp(30,28,u)));cam.up.set(0,0,1);cam.lookAt(MP.xy(lerp(25,24,u),lerp(118,119,u),10));}
  cam.updateProjectionMatrix();}};})();

window.FASTS={0:1};
const SHOTS=[
 // 0: el misil sigue volando, quedan segundos
 t=>{SEA.place(t+260);SEA.hideM();SEA.e2.visible=false;hideP2();hideP3();const Tg=t;placeMissile(Tg);ciwsAim(Tg);const m=SEA.MS[0];const p=m.position.clone();const side=V3(-THR.z,0,THR.x);
  look(SEA.cam,p.clone().addScaledVector(THR,lerp(24,18,t/3)).addScaledVector(side,1.2).add(V3(0,2.6,0)),p.clone().addScaledVector(THR,-300).setY(6),38);return [[SEA.s,SEA.cam]];},
 // 1: el Phalanx gira y lo encuentra con su propio radar
 t=>{SEA.place(t+263);SEA.hideM();SEA.e2.visible=false;hideP2();hideP3();const Tg=t+3.0;placeMissile(Tg);ciwsAim(Tg);const cw=P3.cw;const c=cw.position.clone();const d=SEA.D[0];const u=t/3.2;
  const pos=d.localToWorld(V3(34+lerp(5,4,u),20.6+lerp(4.5,4,u),4.5+lerp(15,12,u)));look(SEA.cam,pos,c.clone().add(V3(0,2.2,0)),38);return [[SEA.s,SEA.cam]];},
 // 2: pared de balas a poco más de un kilómetro
 t=>{SEA.place(t+266.2);SEA.hideM();SEA.e2.visible=false;hideP2();hideP3();const Tg=t+6.2;placeMissile(Tg);ciwsAim(Tg);fire(Tg);const d=SEA.D[0];
  const cw=P3.cw.position;const side=V3(-THR.z,0,THR.x);look(SEA.cam,cw.clone().addScaledVector(THR,-9).addScaledVector(side,2.2).add(V3(0,3.2,0)),cw.clone().addScaledVector(THR,500).setY(9),40);return [[SEA.s,SEA.cam]];},
 // 3: 96 tubos
 t=>{VL.go(t);return [[VL.s,VL.cam]];},
 // 4: se vacían: recargar en alta mar no es fácil
 t=>{VL.go(t+3.4);return [[VL.s,VL.cam]];},
 // 5: China: cientos de misiles a la vez
 t=>{MP.go(t,0);return [[MP.s,MP.cam]];},
 // 6: misiles balísticos que caen desde muy alto
 t=>{MP.go(t,1);return [[MP.s,MP.cam]];},
 // 7: cierre con pregunta
 t=>{SEA.place(t+300);SEA.hideM();SEA.e2.visible=false;hideP2();hideP3();const g=SEA.grp(t+300);const u=t/4;
  look(SEA.cam,g.clone().add(V3(lerp(420,560,u),lerp(30,70,ease(u)),lerp(-120,-200,u))),g.clone().add(V3(-20,25,0)),38);return [[SEA.s,SEA.cam]];},
];
const TOPS={0:['QUEDAN SEGUNDOS','UN MISIL SIGUE VOLANDO',.2],1:['PHALANX','LO ENCUENTRA CON SU PROPIO RADAR',.3],2:['UNA PARED DE BALAS','UNAS 4.500 POR MINUTO',.2],3:['96 TUBOS','EN CADA DESTRUCTOR',.3],4:['CUANDO SE VACÍAN…','RECARGAR EN ALTA MAR NO ES FÁCIL',.2],5:['CHINA','CIENTOS DE MISILES A LA VEZ',.3],6:['MISILES BALÍSTICOS','CAEN DESDE MUY ALTO',.3],7:['¿EL ESCUDO AGUANTARÍA?','DÉJALO EN LOS COMENTARIOS',.4]};
function mapTxt(lat,lon,txt,size,col,e){if(e<=0)return '';const [x,y]=proj(MP.xy(lat,lon,.5),MP.cam);return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${size}" fill="${col||'#fff'}" opacity="${clamp(e/.3,0,1)}" filter="url(#sh)" letter-spacing="2">${txt}</text>`;}
function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);
 if(i==1){const [x,y]=proj(P3.cw.userData.pit.localToWorld(V3(-.3,3.1,0)),SEA.cam);o+=tag(x,y,'RADAR PROPIO',lt-.8,-60,-190,'#7fd8ff');const [bx,by]=proj(P3.cw.userData.pit.localToWorld(V3(2,0,0)),SEA.cam);o+=tag(bx,by,'CAÑÓN DE 6 TUBOS',lt-1.5,40,220,'#ffd21a');}
 if(i==2){const a=P3.cw.position,b=inc(TH3).p;const [ax,ay]=proj(a,SEA.cam),[bx,by]=proj(b.clone().setY(8),SEA.cam);o+=chip((ax+bx)/2,(ay+by)/2+120,'≈ 1 KM',lt-.5,'#ffd21a');}
 if(i==3||i==4){const tt=i==3?lt:lt+3.4;const n=Math.floor(clamp((tt-3.6)/2.8,0,1)*96);const left=96-n;const col=left>30?'#7dffb0':left>0?'#ffd21a':'#ff4a3a';
  o+=`<g transform="translate(540,1460)"><rect x="-260" y="-110" width="520" height="190" rx="20" fill="rgba(0,0,0,.75)" stroke="${col}" stroke-width="5"/><text text-anchor="middle" y="20" font-family="Oswald" font-weight="700" font-size="150" fill="${col}">${left}</text><text text-anchor="middle" y="68" font-family="Oswald" font-weight="700" font-size="38" fill="#fff">TUBOS LISTOS</text></g>`;
  if(i==4&&lt>3.0){const e=lt-3.0,k=1+.25*(1-eo(clamp(e/.25,0,1)));o+=`<g transform="translate(540,1170) scale(${k})" opacity="${clamp(e/.15,0,1)}"><rect x="-230" y="-70" width="460" height="120" rx="12" fill="none" stroke="#ff4a3a" stroke-width="8"/><text text-anchor="middle" y="28" font-family="Oswald" font-weight="700" font-size="92" fill="#ff4a3a">VACÍOS</text></g>`;}}
 if(i==5||i==6){o+=mapTxt(i==5?26.5:34,i==5?115.5:104,'CHINA',90,'#fff',lt-.2);o+=mapTxt(23.7,121.4,'TAIWÁN',40,'#fff',lt-.4);o+=mapTxt(13,122.5,'FILIPINAS',40,'#fff',lt-.5);o+=mapTxt(36.5,138.5,'JAPÓN',44,'#fff',lt-.5);
  const [gx,gy]=proj(MP.G,MP.cam);o+=tag(gx,gy,'PORTAAVIONES DE EE. UU.',lt-.6,i==5?-120:-380,i==5?220:-200,'#46e0ff');
  if(i==6)o+=chip(540,1560,'DF-21D · DF-26 · «ASESINOS DE PORTAAVIONES»',lt-1.4,'#ffb030');
  if(i==5){const n=Math.min(170,Math.floor(clamp((lt-.4)/3,0,1)*170));o+=chip(540,1560,`+${n} MISILES`,lt-.6,'#ff4a3a');}}
 return o;}
