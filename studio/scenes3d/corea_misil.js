// ===== misil Hwasong y su lanzador para el motor «cerco» (sacados de corea60_parts.js) =====
// mkHwasong(env,brillo) · mkTEL(env) = {truck,WL,erect(ángulo),mis} · mkPlume(escala), animPlume(P,t) · drawFlagKP(g,x,y,w,h)
function fixLatheUV(g,y0,y1){const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,(p.getY(i)-y0)/(y1-y0));uv.needsUpdate=true;}
function drawFlagKP(g,x,y,w,h){g.fillStyle='#024fa2';g.fillRect(x,y,w,h);g.fillStyle='#fff';g.fillRect(x,y+h*.167,w,h*.666);g.fillStyle='#ed1c27';g.fillRect(x,y+h*.2,w,h*.6);g.fillStyle='#fff';g.beginPath();g.arc(x+w*.35,y+h*.5,h*.24,0,7);g.fill();
 g.fillStyle='#ed1c27';g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?h*.09:h*.22;g.lineTo(x+w*.35+Math.cos(a)*r,y+h*.5+Math.sin(a)*r);}g.closePath();g.fill();}
const hwT=tex(2048,2048,(g,w,h)=>{g.fillStyle='#202427';g.fillRect(0,0,w,h);const r=rng(12);
 for(let i=0;i<50000;i++){g.fillStyle=r()<.5?`rgba(0,0,0,${.05+r()*.07})`:`rgba(255,255,255,${.015+r()*.03})`;g.fillRect(r()*w,r()*h,1+r()*3,1+r()*70);}
 g.strokeStyle='rgba(5,6,7,.85)';g.lineWidth=4;[.36,.66,.86].forEach(f=>{g.beginPath();g.moveTo(0,h*(1-f));g.lineTo(w,h*(1-f));g.stroke();});
 for(let i=0;i<8;i++){g.beginPath();g.moveTo(i*w/8,0);g.lineTo(i*w/8,h);g.strokeStyle='rgba(6,7,8,.5)';g.lineWidth=2;g.stroke();}
 for(let i=0;i<40;i++){const x=r()*w,y=r()*h,a=24+r()*70,b=18+r()*50;g.strokeStyle='rgba(8,9,10,.9)';g.lineWidth=2;g.strokeRect(x,y,a,b);}
 g.save();g.translate(w*.25,h*.52);g.rotate(-Math.PI/2);g.fillStyle='rgba(242,242,238,.95)';g.font='bold 150px "WenQuanYi Zen Hei"';g.textAlign='center';g.textBaseline='middle';g.fillText('화성포-20',0,0);g.restore();
 g.save();g.translate(w*.25,h*.18);g.rotate(-Math.PI/2);drawFlagKP(g,-90,-60,180,120);g.restore();
 g.save();g.translate(w*.75,h*.52);g.rotate(-Math.PI/2);g.fillStyle='rgba(242,242,238,.9)';g.font='bold 110px "WenQuanYi Zen Hei"';g.textAlign='center';g.textBaseline='middle';g.fillText('화성포-20',0,0);g.restore();});
function mkHwasong(env,eI){eI=eI||1;const G0=new THREE.Group(),G=new THREE.Group();const L=26,Rr=1.2,Lb=L*.84;G.position.y=-L/2;G0.add(G);
 const body=new THREE.MeshPhysicalMaterial({color:0xffffff,map:hwT,metalness:.55,roughness:.42,clearcoat:.4,clearcoatRoughness:.3,envMap:env,envMapIntensity:1.1*eI});
 const noseMat=new THREE.MeshPhysicalMaterial({color:0x1c1f22,metalness:.6,roughness:.3,clearcoat:.8,envMap:env,envMapIntensity:1.2*eI,transparent:true});
 const band=new THREE.MeshPhysicalMaterial({color:0x3a3f45,metalness:.9,roughness:.35,envMap:env,envMapIntensity:eI});
 const prof=[new THREE.Vector2(0,.15),new THREE.Vector2(Rr*.97,.15)];for(let k=0;k<=40;k++)prof.push(new THREE.Vector2(Rr,.4+k/40*(Lb-.4)));
 const lg=new THREE.LatheGeometry(prof,96);fixLatheUV(lg,0,Lb);G.add(new THREE.Mesh(lg,body));
 const np=[];const Ln=L-Lb;for(let i=0;i<=40;i++){const u=i/40;const rr=Rr*Math.pow(Math.max(0,1-Math.pow(u,2.2)),.62);np.push(new THREE.Vector2(Math.max(rr,.05),Lb+u*Ln));}
 G.add(new THREE.Mesh(new THREE.LatheGeometry(np,96),noseMat));
 [.36,.66].forEach(f=>{const b=new THREE.Mesh(new THREE.TorusGeometry(Rr*1.005,.04,8,96),band);b.rotation.x=Math.PI/2;b.position.y=L*.84*f/0.84*0.84;G.add(b);});
 const noz=new THREE.Mesh(new THREE.CylinderGeometry(.85,1.05,.9,48,1,true),new THREE.MeshStandardMaterial({color:0x15171a,metalness:.9,roughness:.45,side:THREE.DoubleSide,envMap:env}));noz.position.y=-.2;G.add(noz);
 const WH=new THREE.Group();const whM=new THREE.MeshPhysicalMaterial({color:0xd9a441,metalness:1,roughness:.28,clearcoat:.6,envMap:env,envMapIntensity:1.6*eI,emissive:0x2a1600});
 const busM=new THREE.MeshStandardMaterial({color:0x8a8f96,metalness:.8,roughness:.4,envMap:env});
 const bus=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.05,.5,40),busM);bus.position.y=Lb+.05;WH.add(bus);
 for(let i=0;i<3;i++){const a=i/3*Math.PI*2;const c=new THREE.Mesh(new THREE.ConeGeometry(.36,1.7,32),whM);c.position.set(Math.cos(a)*.52,Lb+1.15,Math.sin(a)*.52);WH.add(c);}
 WH.visible=false;G.add(WH);
 G0.userData={noseMat,L,WH};return G0;}
const flameT=tex(64,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.12,'rgba(255,240,190,1)');gr.addColorStop(.4,'rgba(255,170,70,.8)');gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);const g2=g.createLinearGradient(0,0,w,0);g2.addColorStop(0,'rgba(0,0,0,1)');g2.addColorStop(.5,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=g2;g.fillRect(0,0,w,h);});
function mkPlume(sc){const P=new THREE.Group();const m1=new THREE.MeshBasicMaterial({map:flameT,transparent:true,blending:add,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});
 for(let i=0;i<3;i++){const pl=new THREE.Mesh(new THREE.PlaneGeometry(2.4*sc,14*sc),m1);pl.position.y=-7*sc;pl.rotation.y=i*Math.PI/3;pl.rotation.z=Math.PI;P.add(pl);}
 const core=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xfff2c8,blending:add,transparent:true,depthWrite:false,toneMapped:false}));core.scale.set(5*sc,5*sc,1);P.add(core);
 const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xff9a40,blending:add,transparent:true,depthWrite:false,toneMapped:false,opacity:.6}));halo.scale.set(14*sc,14*sc,1);halo.position.y=-2*sc;P.add(halo);P.userData={core,halo,sc};return P;}
function animPlume(P,t){const f=1+.18*Math.sin(t*90)+.1*Math.sin(t*37);P.scale.set(1,f,1);const sc=P.userData.sc;P.userData.core.scale.set(5*sc*f,5*sc*f,1);}
const camoT=tex(1024,512,(g,w,h)=>{g.fillStyle='#3c4630';g.fillRect(0,0,w,h);const r=rng(77);const C=['#252d1c','#56603f','#1b2114','#6c7258','#323c26'];
 for(let i=0;i<45;i++){g.fillStyle=C[i%5];g.globalAlpha=.8;g.beginPath();const x=r()*w,y=r()*h,rx=70+r()*160,ry=40+r()*90;for(let k=0;k<=14;k++){const a=k/14*Math.PI*2,q=.65+.35*Math.sin(a*3+i);g.lineTo(x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q);}g.fill();}
 g.globalAlpha=1;for(let i=0;i<5000;i++){g.fillStyle=`rgba(0,0,0,${r()*.06})`;g.fillRect(r()*w,r()*h,1+r()*3,1+r()*14);}});
const panT=tex(512,256,(g,w,h)=>{g.drawImage(camoT.image,0,0,w,h);g.strokeStyle='rgba(15,18,12,.8)';g.lineWidth=3;g.strokeRect(5,5,w-10,h-10);g.beginPath();g.moveTo(w/2,5);g.lineTo(w/2,h-5);g.stroke();
 g.fillStyle='rgba(20,24,16,.9)';for(let i=0;i<16;i++){[12,h-12].forEach(y=>{g.beginPath();g.arc(12+i*(w-24)/15,y,3.2,0,7);g.fill();});}g.fillStyle='rgba(30,30,26,.8)';g.fillRect(w*.42,h*.45,w*.06,h*.08);g.fillRect(w*.92,h*.45,w*.06,h*.08);});
function mkTEL(env){const T=new THREE.Group();const cm=new THREE.MeshStandardMaterial({map:camoT,roughness:.7,metalness:.2,envMap:env,envMapIntensity:.4}),pm=new THREE.MeshStandardMaterial({map:panT,roughness:.68,metalness:.2,envMap:env,envMapIntensity:.4});
 const dk=new THREE.MeshStandardMaterial({color:0x1b1f17,roughness:.75,metalness:.35}),stl=new THREE.MeshStandardMaterial({color:0x3a3f36,roughness:.5,metalness:.6,envMap:env});
 const tire=new THREE.MeshStandardMaterial({color:0x111111,roughness:.95}),glass=new THREE.MeshPhysicalMaterial({color:0x0a1218,metalness:.2,roughness:.05,clearcoat:1,envMap:env,envMapIntensity:1.5});
 const box=(w,h,d,x,y,z,m,p)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m||cm);o.position.set(x,y,z);(p||T).add(o);return o;};
 box(33,1.0,2.4,-.5,1.75,0,dk);box(30,.3,3.6,-2,2.35,0,cm);
 // cajones laterales con remaches (dos filas)
 for(let i=0;i<6;i++)for(const z of [1.86,-1.86]){box(3.9,1.4,.12,-14+i*4.6,3.05,z,pm);}
 for(let i=0;i<11;i++)for(const z of [1.9,-1.9]){box(1.9,.5,.16,i<2?17.4-i*2.3:12.2-(i-2)*2.7,1.95,z,cm);} // guardabarros
 // cabina cuadrada (frente recto), rejilla, ventanas pequeñas, faros
 const cab=box(5.2,3.3,3.7,16.6,3.55,0,pm);box(5.0,.25,3.8,16.6,5.32,0,cm);
 for(let i=0;i<9;i++)box(.08,1.3,.12,19.22,2.75,-1.1+i*.27,dk);box(.1,1.4,2.6,19.21,2.75,0,dk).scale.set(1,1,1);
 for(let i=0;i<9;i++)box(.1,1.2,.1,19.26,2.75,-1.1+i*.27,stl);
 for(const z of [-.95,.95]){const g2=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.9),glass);g2.position.set(19.22,4.4,z);g2.rotation.y=Math.PI/2;T.add(g2);}
 for(const x of [15.0,17.4])for(const z of [-1.86,1.86]){const g2=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.85),glass);g2.position.set(x,4.4,z*1.002);if(z<0)g2.rotation.y=Math.PI;T.add(g2);}
 box(.4,.6,3.9,19.4,1.75,0,stl);for(const z of [-1.3,1.3]){const hk=new THREE.Mesh(new THREE.TorusGeometry(.16,.05,6,12),stl);hk.position.set(19.65,1.75,z);hk.rotation.y=Math.PI/2;T.add(hk);}
 for(const z of [-1.45,1.45]){const hl=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.1,16),new THREE.MeshStandardMaterial({color:0xfff2d0,emissive:0xffe8b0,emissiveIntensity:2}));hl.rotation.z=Math.PI/2;hl.position.set(19.27,2.4,z);T.add(hl);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xfff2d0,blending:add,transparent:true,depthWrite:false,toneMapped:false,opacity:.7}));sp.position.set(19.5,2.4,z);sp.scale.set(1.4,1.4,1);T.add(sp);}
 box(1.4,2.6,3.5,12.9,3.7,0,pm);// caja de equipos detrás de la cabina
 // llantas grandes con dibujo y bujes con pernos
 const WL=[];for(let i=0;i<11;i++)for(const z of [-1.55,1.55]){const w=new THREE.Group();const ti=new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,.72,36),tire);ti.rotation.x=Math.PI/2;w.add(ti);
  for(let k=0;k<16;k++){const tr=new THREE.Mesh(new THREE.BoxGeometry(.2,.08,.7),tire);const a=k/16*Math.PI*2;tr.position.set(Math.cos(a)*.96,Math.sin(a)*.96,0);tr.rotation.z=a;w.add(tr);}
  const hb=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.76,18),new THREE.MeshStandardMaterial({color:0x3a4430,roughness:.6,metalness:.3}));hb.rotation.x=Math.PI/2;w.add(hb);for(let k=0;k<8;k++){const bt=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.8,6),stl);const a=k/8*Math.PI*2;bt.position.set(Math.cos(a)*.32,Math.sin(a)*.32,0);bt.rotation.x=Math.PI/2;w.add(bt);}
  w.position.set(i<2?17.4-i*2.3:12.2-(i-2)*2.7,.95,z);T.add(w);WL.push(w);}
 // erector con pivote atrás: armazón en escalera + cuna + misil
 const ER=new THREE.Group();ER.position.set(-15.5,3.75,0);T.add(ER);
 for(const z of [-.95,.95])box(27.5,.45,.35,13.75,0,z,stl,ER);for(let i=0;i<12;i++)box(.3,.35,2.2,1+i*2.3,0,0,stl,ER);
 for(let i=0;i<9;i++){box(.5,.8,.25,2+i*3,.8,1.05,cm,ER);box(.5,.8,.25,2+i*3,.8,-1.05,cm,ER);}
 const mis=mkHwasong(env,.7);mis.rotation.z=-Math.PI/2;mis.position.set(13.5,1.45,0);ER.add(mis);
 // cilindro hidráulico
 const cyl=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,1,16),stl),rod=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,1,12),new THREE.MeshStandardMaterial({color:0xd0d4d8,metalness:1,roughness:.15,envMap:env}));T.add(cyl,rod);
 const A=new THREE.Vector3(-4,2.6,0);
 function erect(a){ER.rotation.z=a;ER.updateMatrix();const B=new THREE.Vector3(9,0,0).applyMatrix4(ER.matrix);const d=B.clone().sub(A),L=d.length(),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());
  cyl.quaternion.copy(q);rod.quaternion.copy(q);cyl.scale.set(1,L*.55,1);cyl.position.copy(A).addScaledVector(d,.275);rod.scale.set(1,L*.5,1);rod.position.copy(A).addScaledVector(d,.75);cyl.visible=rod.visible=a>.02;}
 erect(0);return {truck:T,WL,erect,mis};}
