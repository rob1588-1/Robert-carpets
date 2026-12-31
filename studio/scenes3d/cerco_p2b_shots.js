//CUTS=[0,.5,11.4,19.1,19.2,23.1,26.4,29.6]
//WARP={1:[[0,0],[6.2,3.1],[9.9,6.35],[10.9,7]],4:[[0,0],[3.9,3.3]],5:[[0,0],[3.3,2.6]],6:[[0,0],[3.2,2.4]]}
// (tomas 0 y 3 ya no se usan: el barco llega en la 1 y la escolta entra en la 2)
//PARTS=cerco_comun,cerco_modelos,cerco_modelos2
// ===== 2. ASFIXIAR A TAIWÁN · mar y puerto: 0 llega el barco de gas · 1 once tanques, once días · 2 el barco de gas va hacia Taiwán · 3 a su lado EE. UU. · 4 el dedo en el botón · 5 si lo deja pasar · 6 si dispara =====
// ---- terminal de gas con once tanques cortados
const TM=(()=>{const s=new THREE.Scene();lights(s);const sky=mkSky();s.add(sky);const oc=mkOcean();s.add(oc);
 {const f=new THREE.DirectionalLight(0xfff3e2,2.7);f.position.set(-300,420,700);s.add(f);}
 const con=new THREE.MeshStandardMaterial({color:0xd9d6cd,map:grayT,roughness:.8,side:THREE.DoubleSide}),inn=new THREE.MeshStandardMaterial({color:0x4b5660,roughness:.7,side:THREE.DoubleSide}),gnd=new THREE.MeshStandardMaterial({color:0x8d8f8b,map:grayT,roughness:.95});
 const rmp=new THREE.MeshStandardMaterial({color:0xe6b53a,roughness:.6});
 const q=box(1900,9,420,gnd,0,2,-330);s.add(q);s.add(box(1900,2.5,5,MAT.dark,0,6.8,-121));for(let i=0;i<60;i++)s.add(box(5,7,3,MAT.black,-930+i*31.5,2.5,-118.5));
 // cerros verdes detrás
 const hg=new THREE.PlaneGeometry(9000,2600,180,52);hg.rotateX(-Math.PI/2);{const p=hg.attributes.position,c=[],r=rng(3),G=48,V=Array.from({length:G*G},()=>r());const n=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b),q=(p,o)=>V[((p%G+G)%G)+((o%G+G)%G)*G];return (q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v;};
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const d=clamp((1100-z)/1900,0,1);const h=(n(x/520+9,z/520+9)*.6+n(x/210,z/210)*.27+n(x/80,z/80)*.13)*720*Math.pow(d,1.1)-10;p.setY(i,h);const l=.55+n(x/60,z/60)*.7;c.push(.105*l,.17*l,.075*l);}hg.setAttribute('color',new THREE.Float32BufferAttribute(c,3));hg.computeVertexNormals();}
 s.add(box(9000,4,900,new THREE.MeshStandardMaterial({color:0x4b6238,roughness:1}),0,2.2,-920));const hl=new THREE.Mesh(hg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));hl.position.set(0,2,-1790);s.add(hl);s.fog=new THREE.Fog(0x9fb2c4,900,6500);
 const RT=40,HT=44,TK=[];const gl=new THREE.MeshStandardMaterial({color:0x1fa0e8,emissive:0x0f6fc0,emissiveIntensity:1.0,roughness:.15,metalness:.1,transparent:true,opacity:.94});
 for(let i=0;i<11;i++){const G=new THREE.Group();G.position.set((i-5)*98,6.5,-205);const a0=1.02,al=Math.PI*2-2*a0;
  G.add(new THREE.Mesh(new THREE.CylinderGeometry(RT,RT,HT,80,1,true,a0,al),con));G.add(new THREE.Mesh(new THREE.CylinderGeometry(RT-3,RT-3,HT,80,1,true,a0,al),inn));
  for(const k of [1,-1]){const e=box(3.2,HT,1.0,con,Math.sin(k*a0)*(RT-1.5),0,Math.cos(a0)*(RT-1.5));e.rotation.y=k*a0+Math.PI/2;G.add(e);}G.children.forEach(o=>o.position.y+=HT/2);
  const d=new THREE.Mesh(new THREE.SphereGeometry(RT*1.42,72,20,0,Math.PI*2,0,Math.asin(1/1.42)),con);d.position.y=HT-RT*1.42*Math.cos(Math.asin(1/1.42));G.add(d);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(RT,1.1,8,80),MAT.sup);ring.rotation.x=Math.PI/2;ring.position.y=HT;G.add(ring);const r2=ring.clone();r2.position.y=1;G.add(r2);
  for(let k=0;k<7;k++){const b=box(1.6,HT,1.6,con,Math.sin(a0+(k+.5)/7*al)*(RT+.7),HT/2,Math.cos(a0+(k+.5)/7*al)*(RT+.7));G.add(b);}
  G.add(cyl(1.6,1.6,9,MAT.sup,6,HT+20,0,12));G.add(cyl(1.6,1.6,9,MAT.sup,-6,HT+20,0,12));G.add(box(22,1.2,10,rmp,0,HT+16.6,0));
  const m=gl.clone(),L=new THREE.Mesh(new THREE.CylinderGeometry(RT-3.4,RT-3.4,1,80),m);G.add(L);const top=new THREE.Mesh(new THREE.CircleGeometry(RT-3.4,64),new THREE.MeshBasicMaterial({color:0x9fe2ff,transparent:true,opacity:.75,toneMapped:false}));top.rotation.x=-Math.PI/2;G.add(top);s.add(G);TK.push({G,L,top,m});}
 // tuberías con gas en marcha y brazos de carga
 const PU={t:{value:0},on:{value:1}};const pm2=new THREE.ShaderMaterial({uniforms:PU,vertexShader:'varying vec3 p;varying vec3 n;void main(){p=position;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p,n;uniform float t,on;void main(){float l=.45+.55*max(n.y,0.);float b=smoothstep(.55,1.,fract(p.y*.012-t*.9));gl_FragColor=vec4(mix(vec3(.62,.66,.70)*l,vec3(.35,.85,1.),b*on),1.);}'});
 for(let k=0;k<3;k++){const c=cyl(2,2,1150,pm2,0,11+k*0,-146+k*7,14);c.rotation.z=Math.PI/2;s.add(c);}for(let i=0;i<36;i++)s.add(box(2,6,22,MAT.dark,-560+i*32,8,-139));for(let i=0;i<11;i++){const c=cyl(1.4,1.4,22,pm2,(i-5)*98,11,-157,12);c.rotation.x=Math.PI/2;s.add(c);}
 for(let i=0;i<4;i++){const x=300+i*16;s.add(cyl(1.4,1.8,30,MAT.dark,x,21,-126,10));const a=box(1.8,1.8,30,MAT.dark,x,34,-113);a.rotation.x=.3;s.add(a);}
 const lng=mkLNG();s.add(lng);const cam=new THREE.PerspectiveCamera(40,W/H,1,90000);
 function lev(i,v){const {L,top,m,G}=TK[i];const h=Math.max(.02,v*(HT-5));L.scale.y=h;L.position.y=h/2+.6;top.position.y=h+.7;const on=v>.02;L.visible=top.visible=on;}
 return {s,cam,TK,lev,lng,HT,go(t){oc.material.uniforms.t.value=t;PU.t.value=t;PU.on.value=TK[10].L.visible?1:0;},at(p,q,f){look(cam,p,q,f);sky.position.copy(cam.position);}};})();
// ---- mar abierto: barco de gas, destructor de EE. UU., barcos chinos
const SE=(()=>{const s=new THREE.Scene();lights(s);const sky=mkSky();s.add(sky);const oc=mkOcean();s.add(oc);
 {const f=new THREE.DirectionalLight(0xfff3e2,2.0);f.position.set(300,380,700);s.add(f);}
 const L=mkLNG();s.add(L);const U=mkDDG('112');s.add(U);{const w=mkWake(1500,30);w.position.x=-75;U.add(w);const f=new THREE.Mesh(new THREE.PlaneGeometry(26,14.5,12,4),new THREE.MeshBasicMaterial({map:usFlagT,side:THREE.DoubleSide,toneMapped:false}));f.geometry.translate(-13,0,0);f.position.set(-68,24,0);U.add(f);U.add(cyl(.3,.3,30,MAT.dark,-68,17,0,8));f.userData.base=f.geometry.attributes.position.array.slice();f.userData.w=26;U.userData.big=f;}
 const C=[0,1,2,3,4].map(i=>{const d=cnify(mkDDG(String(118+i*3)),[24,-68,26]);s.add(d);const w=mkWake(1300,30);w.position.x=-75;d.add(w);d.userData.wk=w;return d;});
 // Taiwán a lo lejos: sierra azulada
 const rg=(z,hh,col,sd)=>{const sh=new THREE.Shape(),r=rng(sd);let y=.5;sh.moveTo(-9000,0);for(let i=0;i<=120;i++){y+=(r()-.5)*.22;y=clamp(y,.2,1);const e=Math.sin(clamp(i/120,0,1)*Math.PI);sh.lineTo(-9000+i*150,hh*y*Math.pow(e,.6));}sh.lineTo(9000,0);const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:col,fog:false,side:THREE.DoubleSide,toneMapped:false}));return m;};
 const TWN=new THREE.Group();[[0,1150,0x8ca3b8,8],[-500,820,0x7590a8,21],[-900,480,0x5f7f93,34]].forEach(([x,h,c,sd])=>{const m=rg(0,h,c,sd);m.rotation.y=-Math.PI/2;m.position.x=x;TWN.add(m);});s.add(TWN);
 const wall=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:{value:0},k:{value:0},g:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float t,k,g;void main(){float a=pow(1.-v.y,1.6)*.75+.25*step(.93,fract(v.y*7.-t*.6))*(1.-v.y);float d=abs(v.x-.5);a*=smoothstep(g*.55-.02,g*.55+.02,d+.001);gl_FragColor=vec4(1.,.13,.06,a*k);}'}));s.add(wall);
 const cam=new THREE.PerspectiveCamera(40,W/H,1,90000);const asm=mkASM();asm.scale.setScalar(3.2);s.add(asm);const PF=puffs(s,70),FL=puffs(s,3,1);
 function go(t){oc.material.uniforms.t.value=t;L.position.y=Math.sin(t*.4)*.3;L.rotation.x=Math.sin(t*.45)*.004;[U,...C].forEach((d,i)=>{d.visible=false;d.position.y=Math.sin(t*.7+i)*.4;d.rotation.x=Math.sin(t*.6+i)*.008;waveBig(d,t);['flag','flag2'].forEach(k=>d.userData[k]&&waveFlag(d.userData[k],t));});L.visible=true;TWN.visible=false;wall.visible=false;asm.visible=false;PF.forEach(p=>p.visible=false);FL.forEach(p=>p.visible=false);wall.material.uniforms.t.value=t;}
 return {s,cam,L,U,C,TWN,wall,asm,PF,FL,go,at(p,q,f){look(cam,p,q,f);sky.position.copy(cam.position);}};})();
// ---- puente del barco chino: ventanas, consola y el botón
const BR=(()=>{const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xbcd0e6,0x1a1f26,.9));const k=new THREE.DirectionalLight(0xfff0dc,2.6);k.position.set(-3,5,-7);s.add(k);const p2=new THREE.PointLight(0xff3018,0,5,1.6);s.add(p2);const fr=new THREE.DirectionalLight(0xaac4e6,1.1);fr.position.set(2,4,6);s.add(fr);
 const met=new THREE.MeshStandardMaterial({color:0x59636c,map:grayT,roughness:.55,metalness:.4,envMap:ENV,envMapIntensity:.35}),dk=new THREE.MeshStandardMaterial({color:0x1d2227,roughness:.6,metalness:.35,envMap:ENV,envMapIntensity:.25});
 const B=(w,h,d,x,y,z,m,rx)=>{const o=box(w,h,d,m||met,x,y,z);if(rx)o.rotation.x=rx;s.add(o);return o;};
 // marco de ventanas
 B(20,3,.4,0,4.55,-4.6,dk);B(20,3.0,.5,0,-.35,-4.6,dk);[-7.2,-3.6,3.6,7.2].forEach(x=>B(.34,3,.42,x,2.1,-4.6,dk));B(20,.10,.6,0,1.2,-4.45,met);B(20,.10,.6,0,3.02,-4.45,met);
 // consola
 const ds=B(13,.3,3.4,0,.42,-1.7,met,.20);B(13,1.6,.3,0,-.35,.05,dk);
 const pan=tex(1024,512,(g,w,h)=>{g.fillStyle='#03161c';g.fillRect(0,0,w,h);g.strokeStyle='rgba(90,220,235,.35)';g.lineWidth=3;for(let i=0;i<9;i++){g.beginPath();g.arc(w/2,h*.92,60+i*62,Math.PI,Math.PI*2);g.stroke();}g.fillStyle='#fff';g.beginPath();g.moveTo(w/2,h*.86);g.lineTo(w/2+18,h*.97);g.lineTo(w/2-18,h*.97);g.fill();g.fillStyle='#ffd21a';g.fillRect(w/2-12,120,24,24);g.fillStyle='#4aa8ff';g.fillRect(w/2+70,136,22,22);g.strokeStyle='#ff3a24';g.lineWidth=5;g.strokeRect(w/2-40,92,80,80);g.beginPath();g.moveTo(w/2,h*.85);g.lineTo(w/2,176);g.stroke();});
 [[-3.3,2.7,0],[3.4,2.7,0]].forEach(([x,w])=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,1.35),new THREE.MeshBasicMaterial({map:pan,toneMapped:false}));p.rotation.x=-Math.PI/2+.2;p.position.set(x,.63,-1.95);s.add(p);});
 const r=rng(8),kc=[0xff5030,0xffb040,0x40ff90,0x60c8ff,0xd8d8d8];for(let i=0;i<90;i++){const x=-6+(i%30)*.41;if(Math.abs(x)<1.3)continue;const z=.55+Math.floor(i/30)*.28;const q=new THREE.Mesh(new THREE.BoxGeometry(.16,.06,.12),new THREE.MeshStandardMaterial({color:0x30363b,emissive:r()<.3?kc[Math.floor(r()*5)]:0,emissiveIntensity:.8,roughness:.5}));q.position.set(x,.17,z);ds.add(q);}
 // botón con franjas y tapa
 const BT=new THREE.Group();BT.position.set(0,.66,-1.15);BT.rotation.x=.2;s.add(BT);const st=tex(512,512,(g,w,h)=>{g.fillStyle='#e8b70c';g.fillRect(0,0,w,h);g.fillStyle='#14161a';for(let i=-10;i<20;i++){g.beginPath();g.moveTo(i*70,0);g.lineTo(i*70+35,0);g.lineTo(i*70+35+w*.6,h);g.lineTo(i*70+w*.6,h);g.fill();}g.fillStyle='#22282d';g.fillRect(62,62,w-124,h-124);});
 BT.add(new THREE.Mesh(new THREE.BoxGeometry(1.5,.12,1.5),new THREE.MeshStandardMaterial({map:st,roughness:.5,metalness:.2})));const col=cyl(.44,.48,.16,new THREE.MeshStandardMaterial({color:0xaab2b8,roughness:.3,metalness:.85,envMap:ENV}),0,.12,0,48);BT.add(col);
 const rm=new THREE.MeshStandardMaterial({color:0xc4140c,emissive:0xff1a08,emissiveIntensity:.5,roughness:.22,metalness:.05,envMap:ENV,envMapIntensity:.6});const pr=[[0,.20],[.18,.195],[.30,.165],[.35,.11],[.36,0]].reverse().map(q=>new THREE.Vector2(q[0],q[1]));const bt=new THREE.Mesh(new THREE.LatheGeometry(pr,48),rm);bt.position.y=.18;BT.add(bt);
 const lid=new THREE.Group();lid.position.set(0,.08,-.72);const lm=new THREE.MeshStandardMaterial({color:0xff5040,transparent:true,opacity:.32,roughness:.08,metalness:.1,envMap:ENV,envMapIntensity:1,side:THREE.DoubleSide});lid.add(box(1.3,.03,1.3,lm,0,.46,.68));[[-.65,.68,.03,1.3],[.65,.68,.03,1.3]].forEach(([x,z,w,d])=>lid.add(box(w,.46,d,lm,x,.23,z)));lid.add(box(1.3,.46,.03,lm,0,.23,1.33));BT.add(lid);
 const cam=new THREE.PerspectiveCamera(40,W/H,.05,100);
 return {s,cam,go(t,op,h){lid.rotation.x=-op*1.9;const q=.5+.5*Math.sin(t*6.5);rm.emissiveIntensity=.35+q*1.1;p2.position.set(0,1.5,-1.0);p2.intensity=4+q*9;}};})();
const bridge=(p,q,f)=>look(BR.cam,p,q,f);
const SHOTS=[
 // 0 · compra afuera casi toda su energía: llega un barco de gas
 t=>{TM.go(t+5);for(let i=0;i<11;i++)TM.lev(i,1);TM.lng.visible=true;TM.lng.position.set(lerp(20,95,t/2.9),0,-20);const u=ease(t/3.1);TM.at(V3(lerp(410,350,u),lerp(34,62,u),lerp(250,285,u)),V3(lerp(80,60,u),lerp(36,34,u),lerp(-60,-90,u)),46);return [[TM.s,TM.cam]];},
 // 1 · once tanques, once días
 t=>{TM.go(t+12);TM.lng.visible=true;TM.lng.position.set(720,0,-88);for(let i=0;i<11;i++){const e=t-3.15-i*.29;TM.lev(i,1-ease(clamp(e/.55,0,1)));}
  const u=ease(clamp(t/3.0,0,1)),v=ease(clamp((t-3.0)/3.4,0,1));TM.at(mix(mix(V3(-560,95,70),V3(-330,120,130),u),V3(0,215,545),v),mix(mix(V3(-420,30,-200),V3(-150,34,-205),u),V3(0,6,-190),v),lerp(46,53,v));return [[TM.s,TM.cam]];},
 // 2 · un barco cargado de gas va hacia Taiwán y a su lado aparece un barco de guerra de Estados Unidos (una sola toma)
 t=>{SE.go(t+8);const X=t*13;SE.L.position.set(X,SE.L.position.y,0);SE.TWN.visible=true;SE.TWN.position.set(11500,-60,0);SE.U.visible=true;SE.U.position.set(lerp(-60,45,ease(t/7.7))+X,SE.U.position.y,140);const u=ease(clamp((t-1.2)/6.0,0,1)),q=(a,b,c)=>a.clone().multiplyScalar((1-u)*(1-u)).addScaledVector(b,2*u*(1-u)).addScaledVector(c,u*u);
  SE.at(q(V3(-340+t*8,74,96),V3(-150,150,430),V3(238,24,266)).add(V3(X,0,0)),q(V3(330,40,-10),V3(190,30,30),V3(44,22,104)).add(V3(X,0,0)),43);return [[SE.s,SE.cam]];},
 // 3 · a su lado, un barco de guerra de Estados Unidos
 t=>{SE.go(t+16);SE.L.position.set(t*13,SE.L.position.y,0);SE.TWN.visible=true;SE.TWN.position.set(11500,-60,0);SE.U.visible=true;SE.U.position.set(lerp(-70,40,t/3.3)+t*13,SE.U.position.y,140);const u=ease(t/3.4);SE.at(V3(lerp(195,235,u)+t*13,lerp(15,24,u),lerp(238,262,u)),V3(lerp(20,45,u)+t*13,lerp(24,22,u),lerp(110,100,u)),44);return [[SE.s,SE.cam]];},
 // 4 · enfrente, un capitán chino con el dedo en el botón
 t=>{SE.go(t+24);SE.L.position.set(1450-t*13,0,-60);SE.L.rotation.y=Math.PI*.93;SE.U.visible=true;SE.U.position.set(1230-t*13,0,95);SE.U.rotation.y=Math.PI*.95;const u=ease(clamp(t/2.9,0,1));const p=mix(V3(.15,2.5,2.9),V3(.55,1.95,.95),u),q=mix(V3(0,1.75,-4),V3(.05,1.12,-1.6),u),f=lerp(50,44,u);
  look(BR.cam,p,q,f);SE.cam.fov=f;SE.cam.position.set(-p.z*2,34+p.y,p.x*2);SE.cam.quaternion.copy(new THREE.Quaternion().setFromAxisAngle(V3(0,1,0),-Math.PI/2).multiply(BR.cam.quaternion));SE.cam.updateProjectionMatrix();SE.s.children[0]&&0;BR.go(t,ease(clamp((t-1.0)/.9,0,1)));return [[SE.s,SE.cam],[BR.s,BR.cam]];},
 // 5 · si lo deja pasar, el cerco se acabó
 t=>{SE.go(t+32);SE.L.rotation.y=0;SE.U.rotation.y=0;const x=lerp(-330,170,t/2.6);SE.L.position.set(x,SE.L.position.y,0);SE.U.visible=true;SE.U.position.set(x-40,SE.U.position.y,120);[[-640],[-300],[300],[640]].forEach(([z],i)=>{const d=SE.C[i];d.visible=true;d.position.set(0,d.position.y,z);d.rotation.y=Math.PI/2;d.userData.wk.visible=false;});const g=clamp((t-.55)/1.2,0,1);SE.wall.visible=true;SE.wall.position.set(0,44,0);SE.wall.scale.set(1500,88,1);SE.wall.rotation.y=Math.PI/2;SE.wall.material.uniforms.k.value=1-clamp((t-1.3)/.8,0,1)*.9;SE.wall.material.uniforms.g.value=ease(g)*.95;
  const u=ease(t/2.8);SE.at(V3(lerp(620,680,u),lerp(210,260,u),lerp(420,360,u)),V3(lerp(-60,20,u),lerp(10,5,u),0),44);return [[SE.s,SE.cam]];},
 // 6 · si dispara, empezó la guerra
 t=>{SE.go(t+40);SE.L.visible=false;const d=SE.C[0];d.visible=true;d.userData.wk.visible=true;d.position.set(0,0,0);d.rotation.y=0;SE.C[2].visible=true;SE.C[2].position.set(-260,0,-330);SE.C[2].rotation.y=0;SE.C[2].userData.wk.visible=true;const e=t-.12;const pos=q=>V3(44+q*q*52,12+130*Math.pow(q,1.15)*(q<.9?1:1),q*q*46);
  if(e>0){const p=pos(e),p1=pos(e+.03);SE.asm.visible=true;SE.asm.position.copy(p);SE.asm.quaternion.setFromUnitVectors(V3(1,0,0),p1.clone().sub(p).normalize());SE.PF.forEach((s,i)=>{const b=i/70*1.7,a=e-b;if(a<=0)return;s.visible=true;const q=pos(b),r=rng(i*31+7),c=b<.35;s.position.set(q.x+(r()-.5)*(c?26*a+5:3+a*5),c?9+r()*8+a*7:q.y-4,q.z+(r()-.5)*(c?26*a+5:3+a*5));const z=(c?17:12)+a*(c?28:20);s.scale.set(z,z,1);s.material.rotation=r()*6.28;const h=Math.exp(-a*7);s.material.color.setRGB(lerp(.86,1.5,h),lerp(.87,1.0,h),lerp(.90,.5,h));s.material.opacity=.9*Math.exp(-a*.8);});
   const tl=p.clone().addScaledVector(p1.clone().sub(p).normalize(),-13);SE.FL.forEach((s,i)=>{s.visible=true;s.position.copy(i==2?V3(44,14,0):tl);const z=i==2?130*Math.exp(-e*4.5)+.01:[52,20][i]*(1+.1*Math.sin(t*50));s.scale.set(z,z,1);s.material.color.set([0xff9a3a,0xffffff,0xffd090][i]);});}
  const u=t/1.7;SE.at(V3(lerp(175,185,u),lerp(16,13,u),lerp(120,128,u)),V3(lerp(18,42,u),lerp(22,58,ease(u)),lerp(0,10,u)),lerp(46,58,u));return [[SE.s,SE.cam]];},
];
function labels(i,t){let o='';
 if(i==0)o+=big('COMPRA AFUERA CASI TODA SU ENERGÍA',960,985,t-.5,84);
 if(i==1){o+=big('DEPÓSITOS DE GAS DE TAIWÁN',960,150,RT-.2,76);o+=big('COMPRA AFUERA CASI TODA SU ENERGÍA',960,985,RT<3.2?RT-.4:0,84);const L=TM.TK.map(k=>k.G.position.clone().add(V3(0,TM.HT+34,0)));L.forEach((p,k)=>{const e=t-3.15-k*.29;const [x,y,z]=proj(p,TM.cam);if(z<1&&t>2.9){const c=e>.3?'#ff4a34':'#fff';o+=txt(String(k+1),x,y,58,c,fade(t-2.9-k*.03));}});o+=big('GAS: CASI LA MITAD DE SU ELECTRICIDAD',960,985,RT<6.1?RT-3.3:0,80);const n=clamp(Math.floor((t-3.15)/.29)+1,0,11);if(t>3.1)o+=big(n<11?'DÍA '+Math.max(1,n):'ONCE DÍAS',960,985,n<11?1:t-6.05+.01,n<11?112:140);}
 if(i==2){o+=big('UN BARCO CARGADO DE GAS',960,985,t<3.6?t-.6:0,92);if(t<3.4)o+=name(V3(SE.L.position.x+9000,900,-600),'TAIWÁN',t-.4,58,'#fff',SE.cam,-40);o+=flag('us',150,140,t-3.9,1.35)+big('ESCOLTADO POR ESTADOS UNIDOS',960,985,t-4.0,88);}
 if(i==3){o+=flag('us',150,140,t-.4,1.35);o+=big('ESCOLTADO POR ESTADOS UNIDOS',960,985,t-.6,88);}
 if(i==4){o+=flag('cn',150,140,t-.2,1.35);o+=big('EL DEDO EN EL BOTÓN',960,985,t-1.7,104);}
 if(i==5)o+=big('SI LO DEJA PASAR',960,862,t-.15,84)+big('SE ACABÓ EL CERCO',960,1000,t-1.2,112);
 if(i==6)o+=big('SI DISPARA',960,862,t-.05,84)+big('EMPEZÓ LA GUERRA',960,1000,t-.6,112);
 return o;}
