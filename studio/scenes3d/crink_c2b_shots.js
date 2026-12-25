// ---------- CRINK capítulo 2 (versión variada): escenas 3D + mapa de día ----------
const LL=(a,b,z)=>WM.xy(a,b,z);
const C2={kursk:[51.7,36.2],tum:[42.42,130.64]};
function cvT(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function lightRig(s,amb,key){s.add(new THREE.HemisphereLight(0xcfd8e6,0x202020,amb||.6));const k=new THREE.DirectionalLight(0xfff0dc,key||2.6);k.position.set(-20,30,25);s.add(k);const r=new THREE.DirectionalLight(0x8fb4ff,1.2);r.position.set(25,10,-20);s.add(r);return k;}
const CAM3=new THREE.PerspectiveCamera(40,W/H,.1,2000);
function look3(p,t,f){CAM3.position.copy(p);CAM3.lookAt(t);CAM3.fov=f||40;CAM3.updateProjectionMatrix();}
// --- almacén de proyectiles ---
const SHL=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x07080a);s.fog=new THREE.Fog(0x07080a,18,80);lightRig(s,.9,2.2);
 [[-6,8],[6,8],[0,22],[-6,36],[6,36]].forEach(([x,z])=>{const l=new THREE.SpotLight(0xffd9a0,900,60,.75,.5,1.4);l.position.set(x,14,z);l.target.position.set(x,0,z);s.add(l);s.add(l.target);});
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:0x2a2b2d,roughness:.85,map:cvT(512,512,(g,w,h)=>{g.fillStyle='#3a3b3e';g.fillRect(0,0,w,h);for(let i=0;i<3000;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.15})`;g.fillRect(Math.random()*w,Math.random()*h,3,3);}g.strokeStyle='#c9a227';g.lineWidth=8;g.beginPath();g.moveTo(w*.48,0);g.lineTo(w*.48,h);g.moveTo(w*.52,0);g.lineTo(w*.52,h);g.stroke();})}));fl.material.map.wrapS=fl.material.map.wrapT=THREE.RepeatWrapping;fl.material.map.repeat.set(4,4);fl.rotation.x=-Math.PI/2;s.add(fl);
 const prof=[[0,0],[.42,0],[.44,.05],[.44,.25],[.47,.27],[.47,.4],[.44,.42],[.44,2.1],[.4,2.5],[.3,2.9],[.16,3.2],[.08,3.3],[0,3.32]].map(p=>new THREE.Vector2(p[0],p[1]));
 const geo=new THREE.LatheGeometry(prof,24);const mat=new THREE.MeshStandardMaterial({color:0x56603a,metalness:.55,roughness:.42});
 const band=new THREE.MeshStandardMaterial({color:0xb87333,metalness:.9,roughness:.3});const bg=new THREE.CylinderGeometry(.475,.475,.13,24);
 const pal=new THREE.MeshStandardMaterial({color:0x6b5232,roughness:.9});
 const P=[];for(let side=-1;side<=1;side+=2)for(let k=0;k<14;k++)for(let lv=0;lv<3;lv++){const x0=side*(3.2+lv*0),z0=k*3.4,y0=lv*3.7;P.push([x0+side*1.8,z0,y0]);}
 const per=36;const N=P.length*per;const IM=new THREE.InstancedMesh(geo,mat,N),IB=new THREE.InstancedMesh(bg,band,N);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),sc=new THREE.Vector3(1,1,1);let n=0;
 P.forEach(([x0,z0,y0])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(3.2,.22,3.2),pal);b.position.set(x0,y0+.11,z0);s.add(b);for(let i=0;i<6;i++)for(let j=0;j<6;j++){const p=new THREE.Vector3(x0-1.33+i*.53,y0+.22,z0-1.33+j*.53);m4.compose(p,q,sc);IM.setMatrixAt(n,m4);m4.compose(p.clone().add(new THREE.Vector3(0,.33,0)),q,sc);IB.setMatrixAt(n,m4);n++;}});
 s.add(IM);s.add(IB);return {s};})();
// --- microchip ---
const CHP=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x020604);lightRig(s,.5,2.4);
 const tr=cvT(2048,2048,(g,w,h)=>{g.fillStyle='#0b3d22';g.fillRect(0,0,w,h);g.strokeStyle='#d8b04a';g.lineWidth=7;const r=rng(9);for(let i=0;i<260;i++){let x=r()*w,y=r()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){if(r()<.5)x+=(r()-.5)*500;else y+=(r()-.5)*500;g.lineTo(x,y);}g.stroke();g.fillStyle='#e9c66a';g.beginPath();g.arc(x,y,10,0,7);g.fill();}});
 const pcb=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({map:tr,roughness:.5,metalness:.3}));pcb.rotation.x=-Math.PI/2;s.add(pcb);
 const glowT=cvT(1024,1024,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.strokeStyle='#5fe8ff';g.lineWidth=6;const r=rng(21);for(let i=0;i<60;i++){let x=w/2+(r()-.5)*120,y=h/2+(r()-.5)*120;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++){if(k%2)x+=(r()-.5)*600;else y+=(r()-.5)*600;g.lineTo(x,y);}g.stroke();}});
 const gl=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshBasicMaterial({map:glowT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));gl.rotation.x=-Math.PI/2;gl.position.y=.02;s.add(gl);
 const top=cvT(1024,1024,(g,w,h)=>{g.fillStyle='#111214';g.fillRect(0,0,w,h);g.fillStyle='#3a3c40';g.font='bold 120px Oswald, sans-serif';g.textAlign='center';g.fillText('HECHO EN',w/2,h/2-30);g.fillText('CHINA',w/2,h/2+110);g.beginPath();g.arc(120,120,36,0,7);g.fill();});
 const body=new THREE.Mesh(new THREE.BoxGeometry(10,1.2,10),[0,0,new THREE.MeshStandardMaterial({map:top,roughness:.35,metalness:.2}),0,0,0].map(m=>m||new THREE.MeshStandardMaterial({color:0x151618,roughness:.4})));body.position.y=.9;s.add(body);
 const pinM=new THREE.MeshStandardMaterial({color:0xd8d8dc,metalness:1,roughness:.22});const pg=new THREE.BoxGeometry(.32,.18,1.6);const IP=new THREE.InstancedMesh(pg,pinM,64);const m4=new THREE.Matrix4();let n=0;
 for(let sd=0;sd<4;sd++)for(let i=0;i<16;i++){const u=-4.2+i*.56;const o=new THREE.Object3D();if(sd<2){o.position.set(u,.3,(sd?1:-1)*5.6);}else{o.position.set((sd==2?1:-1)*5.6,.3,u);o.rotation.y=Math.PI/2;}o.updateMatrix();IP.setMatrixAt(n++,o.matrix);}s.add(IP);
 const sweep=new THREE.PointLight(0x9fe8ff,0,30,1.5);s.add(sweep);return {s,gl,sweep};})();
// --- misil en rayos X ---
const MSL=(()=>{const s=new THREE.Scene();s.background=cvT(4,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#05070c');gr.addColorStop(.6,'#0d1420');gr.addColorStop(1,'#1a2230');g.fillStyle=gr;g.fillRect(0,0,w,h);});lightRig(s,1.2,3.4);
 const G=new THREE.Group();s.add(G);const shell=new THREE.MeshStandardMaterial({color:0x7a8a5a,metalness:.4,roughness:.45,transparent:true,opacity:1});
 const body=new THREE.Mesh(new THREE.CylinderGeometry(1,1,14,32),shell);body.rotation.z=Math.PI/2;G.add(body);const nose=new THREE.Mesh(new THREE.ConeGeometry(1,4,32),shell);nose.rotation.z=-Math.PI/2;nose.position.x=9;G.add(nose);
 for(let i=0;i<4;i++){const f=new THREE.Mesh(new THREE.BoxGeometry(2.2,.12,1.6),shell);const a=i*Math.PI/2;f.position.set(-6,Math.cos(a)*1.5,Math.sin(a)*1.5);f.rotation.x=a;G.add(f);}
 const wire=new THREE.Mesh(new THREE.CylinderGeometry(1.01,1.01,14,32,8,true),new THREE.MeshBasicMaterial({color:0x5fe8ff,wireframe:true,transparent:true,opacity:0}));wire.rotation.z=Math.PI/2;G.add(wire);
 const box=new THREE.Mesh(new THREE.BoxGeometry(2.4,1.2,1.2),new THREE.MeshStandardMaterial({color:0x1a5a3a,emissive:0x2ecc71,emissiveIntensity:.6}));box.position.x=5;G.add(box);
 const chip=new THREE.Mesh(new THREE.BoxGeometry(.9,.25,.9),new THREE.MeshStandardMaterial({color:0x111111,emissive:0x5fe8ff,emissiveIntensity:1.5}));chip.position.set(5,.72,0);G.add(chip);
 const fl=new THREE.Mesh(new THREE.ConeGeometry(.8,5,16),new THREE.MeshBasicMaterial({color:0xff7a20,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));fl.rotation.z=Math.PI/2;fl.position.x=-9.5;G.add(fl);
 return {s,G,shell,wire,box,chip,fl};})();
// --- barriles ---
const BRL=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x06070a);s.fog=new THREE.Fog(0x06070a,30,90);lightRig(s,.5,2.6);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:0x1b1c1f,roughness:.9}));fl.rotation.x=-Math.PI/2;s.add(fl);
 const prof=[];for(let i=0;i<=40;i++){const y=i/40*3.4;let r=1.1;if(Math.abs(y-1.13)<.06||Math.abs(y-2.27)<.06)r=1.16;if(y<.06||y>3.34)r=1.14;prof.push(new THREE.Vector2(r,y));}prof.unshift(new THREE.Vector2(0,0));prof.push(new THREE.Vector2(0,3.4));
 const geo=new THREE.LatheGeometry(prof,40);const B=[];for(let i=0;i<10;i++){const m=new THREE.MeshStandardMaterial({color:0x1f2a33,metalness:.6,roughness:.35});const b=new THREE.Mesh(geo,m);b.position.set(-12.6+i*2.8,0,0);s.add(b);B.push(b);}return {s,B};})();

// --- drones Shahed 3D para el mapa (ala delta, fuselaje, aletas, hélice) ---
const DRN=(()=>{const DS=new THREE.Scene();const G=new THREE.Group();DS.add(G);G.visible=false;G.add(new THREE.HemisphereLight(0xe8eeff,0x2a2018,1.6));const dl=new THREE.DirectionalLight(0xfff2dd,2.4);dl.position.set(-30,-60,90);G.add(dl);
 const mb=new THREE.MeshStandardMaterial({color:0xc9ccc4,roughness:.55,metalness:.2,emissive:0x1a1a18}),md=new THREE.MeshStandardMaterial({color:0x3a3c38,roughness:.6});
 const sh=new THREE.Shape();sh.moveTo(.22,0);sh.lineTo(-.42,.5);sh.lineTo(-.5,.5);sh.lineTo(-.4,0);sh.lineTo(-.5,-.5);sh.lineTo(-.42,-.5);sh.lineTo(.22,0);
 const wingG=new THREE.ExtrudeGeometry(sh,{depth:.025,bevelEnabled:false});wingG.translate(0,0,-.012);
 const fusG=new THREE.CylinderGeometry(.055,.06,.9,12);fusG.rotateZ(Math.PI/2);const noseG=new THREE.SphereGeometry(.055,12,8);noseG.scale(2.2,1,1);
 const finG=new THREE.BoxGeometry(.12,.012,.14);const propG=new THREE.CylinderGeometry(.13,.13,.008,20);propG.rotateZ(Math.PI/2);
 const pm=new THREE.MeshBasicMaterial({color:0x222222,transparent:true,opacity:.45});
 const D=[];for(let i=0;i<24;i++){const g=new THREE.Group();const w=new THREE.Mesh(wingG,mb);const f=new THREE.Mesh(fusG,mb);f.position.x=-.05;const n=new THREE.Mesh(noseG,mb);n.position.x=.4;
  const f1=new THREE.Mesh(finG,md);f1.position.set(-.46,.5,.06);const f2=f1.clone();f2.position.y=-.5;const pr=new THREE.Mesh(propG,pm);pr.position.x=-.51;
  [w,f,n,f1,f2,pr].forEach(m=>{m.renderOrder=70;g.add(m);});g.scale.setScalar(1.45);G.add(g);D.push(g);}
 const glowT=cvT(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,230,1)');r.addColorStop(.25,'rgba(255,200,80,.95)');r.addColorStop(.6,'rgba(255,90,20,.55)');r.addColorStop(1,'rgba(120,20,0,0)');g.fillStyle=r;g.fillRect(0,0,w,h);});
 const smT=cvT(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(60,55,50,.8)');r.addColorStop(1,'rgba(40,40,40,0)');g.fillStyle=r;g.fillRect(0,0,w,h);});
 const EX=[...Array(10)].map(()=>{const f=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false}));const sm=new THREE.Sprite(new THREE.SpriteMaterial({map:smT,transparent:true,depthWrite:false}));
  const rg=new THREE.Mesh(new THREE.RingGeometry(.93,1,48),new THREE.MeshBasicMaterial({color:0xffa040,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));[sm,f,rg].forEach(o=>{o.visible=false;G.add(o);});return {f,sm,rg};});let ek=0;
 const X=new THREE.Vector3(1,0,0);let k=0;
 return {DS,boom(P,e,R){if(ek>=EX.length||e<0||e>1.6)return;const x=EX[ek++];const u=eo(clamp(e/.35,0,1));x.f.visible=x.sm.visible=x.rg.visible=true;x.f.position.copy(P).setZ(P.z+.4);x.f.scale.setScalar(R*(.8+2.2*u)*(e<.15?1.5:1));x.f.material.opacity=1-clamp((e-.25)/1.1,0,1);x.sm.position.copy(P).setZ(P.z+.6+e*.8);x.sm.scale.setScalar(R*(.8+1.6*eo(clamp(e/1.6,0,1))));x.sm.material.opacity=.7*clamp(e/.3,0,1)*(1-clamp((e-.8)/.8,0,1));x.rg.position.copy(P).setZ(.05);x.rg.scale.setScalar(R*(.2+1.3*eo(clamp(e/1.0,0,1))));x.rg.material.opacity=.9*(1-clamp(e/1.2,0,1));},begin(){G.visible=true;k=0;ek=0;D.forEach(d=>d.visible=false);EX.forEach(x=>{x.f.visible=x.sm.visible=x.rg.visible=false;});},put(P,T){if(k>=D.length)return;const d=D[k++];d.visible=true;d.position.copy(P);d.quaternion.setFromUnitVectors(X,T.clone().normalize());},hide(){G.visible=false;}};})();
const _rsD=WM.reset;WM.reset=function(){_rsD();DRN.hide();};
const SHOTS=[
 // 0 la guerra los juntó: mapa de DÍA, tres rayos hacia Moscú
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=1;WM.mat.uniforms.li.value=0;['ir','kp','cn','ru'].forEach(k=>LO(k).opacity=.4);LO('ua').opacity=.45;[['teh',0x2ecc71],['pyo',0xffd21a],['pek',0xff3b30]].forEach(([k,c],i)=>{const p=eo(clamp((t-.3-i*.35)/1.3,0,1));WM.beam('j'+i,WM.arc(CI[k],CI.mos,k=='teh'?12:24),p,.6,c);});WM.pulse(X('mos'),t,8,0xffffff);
  const u=ease(clamp(t/3,0,1));const c=LL(lerp(50,48,u),lerp(80,70,u));WM.look(V3(c.x,c.y-lerp(150,125,u),lerp(150,120,u)),V3(c.x,c.y+10,0),44);return [[WM.s,WM.cam]];},
 // 1 almacén de proyectiles 3D
 t=>{const u=ease(clamp(t/4,0,1));look3(V3(lerp(-1.6,-.6,u),lerp(1.4,4.5,u),lerp(-2,6,u)),V3(lerp(-4.5,-3,u),lerp(1.2,1.6,u),lerp(6,16,u)),48);return [[SHL.s,CAM3]];},
 // 3 Kursk: 11.000 soldados (mapa de día)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=1;WM.mat.uniforms.li.value=0;LO('ru').opacity=.35;LO('ua').opacity=.45;LO('kp').opacity=.6;WM.O.occ25=.7;const a=WM.arc(CI.pyo,C2.kursk,40);const p=eo(clamp((t-.2)/1.8,0,1));WM.beam('tk',a,p,.7,0xffd21a);for(let j=0;j<14;j++){const ph=((t*.25)+j/14)%1;if(ph<p)WM.dot(a.getPoint(ph),3.5,0xfff0b0);}if(p>=1)WM.pulse(LL(...C2.kursk),t-2,10,0xffd21a);
  const u=ease(clamp(t/3.4,0,1));const c=LL(48,lerp(90,62,u));WM.look(V3(c.x,c.y-lerp(185,160,u),lerp(170,140,u)),V3(c.x,c.y+12,0),44);return [[WM.s,WM.cam]];},
 // 4 primera vez en una guerra en Europa (mapa de día, Europa)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=1;WM.mat.uniforms.li.value=0;LO('west').opacity=.3;LO('ua').opacity=.45;LO('ru').opacity=.3;WM.O.occ25=.7;WM.pulse(LL(...C2.kursk),t,5,0xffd21a);WM.dot(LL(...C2.kursk),3,0xffffff);
  const u=ease(clamp(t/2.8,0,1));const c=LL(51,lerp(20,28,u));WM.look(V3(c.x,c.y-lerp(60,48,u),lerp(54,42,u)),V3(c.x,c.y+4,0),44);return [[WM.s,WM.cam]];},
 // 5 microchip 3D
 t=>{const u=ease(clamp(t/4,0,1));const a=lerp(-.9,.5,u);const r=lerp(26,15,u);look3(V3(Math.sin(a)*r,lerp(18,9,u),Math.cos(a)*r),V3(0,.8,0),40);CHP.gl.material.opacity=clamp((t-.8)/.8,0,1)*(.6+.4*Math.sin(t*6));CHP.sweep.intensity=200;CHP.sweep.position.set(Math.sin(t*1.5)*12,6,Math.cos(t*1.5)*12);return [[CHP.s,CAM3]];},
 // 6 90 % (chip de fondo, más lejos)
 t=>{const a=.5+t*.12;look3(V3(Math.sin(a)*30,22,Math.cos(a)*30),V3(0,0,0),40);CHP.gl.material.opacity=.7+.3*Math.sin(t*6);CHP.sweep.position.set(Math.sin(t*1.5)*12,6,Math.cos(t*1.5)*12);return [[CHP.s,CAM3]];},
 // 7 misil: sin el chip no vuela
 t=>{const x=clamp((t-.3)/.7,0,1);MSL.shell.opacity=1-.75*x;MSL.wire.material.opacity=.5*x;const bad=t>1.5;MSL.chip.material.emissive.set(bad?0xff2a1a:0x5fe8ff);MSL.chip.material.emissiveIntensity=bad?2+Math.sin(t*30):1.5;MSL.box.material.emissive.set(bad?0x661010:0x2ecc71);
  const f=clamp((t-1.9)/1.5,0,1);MSL.G.position.set(lerp(-4,6,t/3.4),-f*f*14,0);MSL.G.rotation.z=-f*.9;MSL.G.rotation.x=t*.4;MSL.fl.visible=!(t>1.9&&Math.sin(t*40)>0)&&t<2.6;MSL.fl.scale.set(1,1+.2*Math.sin(t*50),1);
  look3(V3(0,3,19),V3(1,-1.5,0),40);return [[MSL.s,CAM3]];},
 // 8 barriles: +80 % del petróleo de Irán va a China
 t=>{BRL.B.forEach((b,i)=>{const q=clamp((t-.8-i*.18)/.3,0,1);const toCn=i<8;b.material.color.set(0x1f2a33).lerp(new THREE.Color(toCn?0xc8241a:0x1f2a33),q);b.position.y=toCn?Math.sin(clamp(q,0,1)*Math.PI)*.6:0;});
  const u=ease(clamp(t/3.8,0,1));look3(V3(lerp(-14,10,u),lerp(6,4.5,u),lerp(16,14,u)),V3(lerp(-4,2,u),1.4,0),40);return [[BRL.s,CAM3]];},
 // 9 Rusia → Corea del Norte: petróleo, comida, dinero, misiles y satélites (mapa de día)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=1;WM.mat.uniforms.li.value=0;LO('ru').opacity=.35;LO('kp').opacity=.6;const a=WM.arc(CI.mos,CI.pyo,30);const p=eo(clamp((t-.2)/1.4,0,1));WM.beam('rk',a,p,.7,0x4da3ff);for(let j=0;j<8;j++){const ph=((t*.25)+j/8)%1;if(ph<p)WM.dot(a.getPoint(ph),3.5,0xffffff);}if(p>=1)WM.pulse(X('pyo'),t-1.6,7,0xffd21a);
  const u=ease(clamp(t/4,0,1));const c=LL(50,lerp(95,110,u));WM.look(V3(c.x,c.y-lerp(150,135,u),lerp(135,120,u)),V3(c.x,c.y+10,0),44);return [[WM.s,WM.cam]];},
 // 10 contra las ciudades ucranianas (mapa nocturno, enjambre)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ua').opacity=.55;LO('ru').opacity=.3;WM.O.occ25=.8;DRN.begin();const cities=[[50.45,30.52],[49.99,36.23],[46.48,30.73],[49.84,24.03],[48.46,35.05],[47.84,35.14],[50.25,28.66]];let f=0;
  cities.forEach((c,i)=>{for(let j=0;j<3;j++){const a=WM.arc([lerp(47,52,((i*3+j)*.37)%1),lerp(38.5,40.5,((i*3+j)*.61)%1)],c,1.2);const p=clamp((t-.1-(i*3+j)*.07)/1.3,0,1);if(p>0&&p<1){DRN.put(a.getPoint(p),a.getTangent(p));WM.dot(a.getPoint(Math.max(0,p-.04)),.5,0xff8a30,.6);}const te=t-.1-(i*3+j)*.07-1.3;if(p>=1&&j<2)DRN.boom(a.getPoint(1),te,1.6);}});
  const u=ease(clamp(t/3,0,1));const c=LL(49,lerp(31,33,u));WM.look(V3(c.x,c.y-lerp(30,26,u),lerp(26,22,u)),V3(c.x,c.y+2,0),44);return [[WM.s,WM.cam],[DRN.DS,WM.cam]];},
];
function pctDonut(lt){const p=.9*eo(clamp((lt-.3)/1.4,0,1));const R2=170,cx=1460,cy=560;const a=-Math.PI/2+p*2*Math.PI;const x=cx+R2*Math.cos(a),y=cy+R2*Math.sin(a);
 return `<g opacity="${clamp(lt/.3,0,1)}"><circle cx="${cx}" cy="${cy}" r="${R2}" fill="none" stroke="#ffffff22" stroke-width="56"/><path d="M${cx},${cy-R2} A${R2},${R2} 0 ${p>.5?1:0} 1 ${x},${y}" fill="none" stroke="#ff3b30" stroke-width="56"/><text x="${cx}" y="${cy+40}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="120" fill="#fff" filter="url(#sh)">${Math.round(p*100)}%</text></g>`;}
function labels(i,lt){let o='';
 if(i==0){o+=topL('LA GUERRA','QUE LOS JUNTÓ DE VERDAD',lt-.3,140);o+=tag(X('mos'),'MOSCÚ',lt-.2,44,'#fff',-40);o+=tag(LL(32.5,54),'IRÁN',lt-.4,36);o+=tag(LL(40.3,127),'COREA DEL NORTE',lt-.7,30);o+=tag(LL(34,104),'CHINA',lt-1,44);}
 if(i==1){o+=`<g opacity="${clamp((lt-.3)/.3,0,1)}"><text x="960" y="560" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="170" fill="#ffd21a" stroke="#000" stroke-width="3" filter="url(#sh)">+${counter(12000000,lt-.3,2.6)}</text><text x="960" y="640" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#fff" filter="url(#sh)" letter-spacing="4">PROYECTILES DE ARTILLERÍA</text></g>`;o+=flagC('kp',960,330,56,lt-.2);o+=`<text x="960" y="1040" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="28" fill="#ccc" opacity="${clamp((lt-1)/.3,0,1)}">SEGÚN LA INTELIGENCIA DE COREA DEL SUR</text>`;}
 if(i==2){o+=topL('≈ '+counter(11000,lt-.3,1.6),'SOLDADOS NORCOREANOS A KURSK · 2024',lt-.3);o+=flagC('kp',250,150,48,lt-.2);o+=tag(LL(...C2.kursk),'KURSK',lt-2,40,'#ffd21a',-40);o+=tag(X('pyo'),'PIONYANG',lt-.3,34,'#fff',46);}
 if(i==3){o+=stamp('PRIMERA VEZ',960,330,lt-.3,'#ffd21a',-5,110);o+=`<text x="960" y="470" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="50" fill="#fff" filter="url(#sh)" opacity="${clamp((lt-.8)/.3,0,1)}">COREA DEL NORTE MANDA TROPAS A UNA GUERRA EN EUROPA</text>`;o+=tag(LL(...C2.kursk),'KURSK',lt-.2,40,'#ffd21a',-40);o+=tag(LL(49,31),'UCRANIA',lt-.3,40);o+=tag(LL(52,19),'POLONIA',lt-.4,30);o+=tag(LL(51,10),'ALEMANIA',lt-.5,30);}
 if(i==4){o+=topL('CHINA NO MANDA ARMAS…','…MANDA LAS PIEZAS',lt-.4);o+=flagC('cn',250,150,48,lt-.2);}
 if(i==5){o+=`<rect width="1920" height="1080" fill="#000" opacity=".45"/>`;o+=pctDonut(lt);o+=`<g opacity="${clamp((lt-.4)/.3,0,1)}"><text x="160" y="470" font-family="Oswald" font-weight="700" font-size="72" fill="#ffd21a" filter="url(#sh)">DE LOS MICROCHIPS</text><text x="160" y="560" font-family="Oswald" font-weight="700" font-size="72" fill="#fff" filter="url(#sh)">QUE RUSIA IMPORTA</text><text x="160" y="650" font-family="Oswald" font-weight="700" font-size="72" fill="#ff5a4a" filter="url(#sh)">SALE DE CHINA</text></g>`;o+=`<text x="160" y="760" font-family="Oswald" font-weight="700" font-size="38" fill="#fff" opacity="${clamp((lt-1.8)/.3,0,1)}" filter="url(#sh)">+ LA MAYORÍA DE LAS MÁQUINAS PARA FABRICAR ARMAS</text><text x="960" y="1040" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="28" fill="#ccc" opacity="${clamp((lt-.8)/.3,0,1)}">SEGÚN EL GOBIERNO DE EE. UU.</text>`;}
 if(i==6){o+=topL(lt<1.5?'EL CEREBRO DEL MISIL':'SIN PIEZAS CHINAS…',lt<1.5?'CHIPS DE CHINA':'…MUCHOS MISILES NO VUELAN',lt<1.5?lt-.3:lt-1.5);}
 if(i==7){o+=topL('+80 %','DEL PETRÓLEO QUE IRÁN VENDE VA A CHINA',lt-.3);o+=flagC('ir',250,150,48,lt-.2);o+=flagC('cn',1670,150,48,lt-1.2);o+=`<text x="960" y="1000" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#fff" filter="url(#sh)" opacity="${clamp((lt-2.4)/.3,0,1)}">Y EL PETRÓLEO BARATO DE RUSIA, TAMBIÉN</text>`;}
 if(i==8){o+=topL('¿Y COREA DEL NORTE?','',lt-.2);o+=flagC('kp',250,150,48,lt-.2);[['⛽','PETRÓLEO',.8],['🌾','COMIDA',1.2],['💵','DINERO',1.6],['🚀','MISILES Y SATÉLITES · SEGÚN SEÚL',2.2]].forEach(([e,n,d],j)=>{const q=lt-d;if(q<=0)return;const dx=-60*(1-eo(clamp(q/.3,0,1)));o+=`<g transform="translate(${90+dx},${560+j*96})" opacity="${clamp(q/.2,0,1)}"><rect x="0" y="-46" width="${j==3?720:420}" height="80" rx="10" fill="#000" fill-opacity=".72"/><rect x="0" y="-46" width="12" height="80" fill="#4da3ff"/><text x="34" y="12" font-family="Oswald" font-weight="700" font-size="44" fill="#fff">${e} ${n}</text></g>`;});o+=tag(X('pyo'),'COREA DEL NORTE',lt-1.6,32,'#fff',46);o+=tag(X('mos'),'MOSCÚ',lt-.2,36,'#fff',-36);}
 if(i==9){o+=topL('POR CIENTOS','CONTRA LAS CIUDADES DE UCRANIA',lt-.3);o+=tag(LL(50.45,30.52),'KIEV',lt-.4,34,'#fff',-30);o+=tag(LL(46.48,30.73),'ODESA',lt-.6,30,'#fff',40);o+=tag(LL(49.99,36.23),'JÁRKOV',lt-.5,30,'#fff',-30);}
 return o;}
