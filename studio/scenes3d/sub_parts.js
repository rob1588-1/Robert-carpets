// ================= SUBMARINO BAJO EL HIELO: piezas (se unen con sarmat30 + corea60_parts en mk_sub60.py) =================
// ---------- Borei (170 m; aquí L=40) con 16 escotillas ----------
const subT=tex(2048,512,(g,w,h)=>{g.fillStyle='#3a3f44';g.fillRect(0,0,w,h);const r=rng(55);
 for(let y=0;y<h;y+=10)for(let x=(y/10%2)*6;x<w;x+=12){const v=46+r()*16;g.fillStyle=`rgb(${v},${v+2},${v+4})`;g.fillRect(x,y,11,9);}
 for(let i=0;i<900;i++){g.fillStyle=`rgba(${r()<.5?0:120},${r()<.5?0:120},${r()<.5?0:120},${.05+r()*.08})`;g.fillRect(r()*w,r()*h,4+r()*60,2+r()*12);}
 for(let i=0;i<60;i++){g.fillStyle=`rgba(10,10,12,${.5+r()*.4})`;g.fillRect(r()*w,r()*h,8+r()*30,6+r()*16);}
 g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=2;for(let i=1;i<10;i++){g.beginPath();g.moveTo(i*w/10,0);g.lineTo(i*w/10,h);g.stroke();}});
subT.wrapS=subT.wrapT=THREE.RepeatWrapping;
function mkBorei(env){const G=new THREE.Group();const L=40,R=1.8;
 const skin=new THREE.MeshStandardMaterial({color:0xffffff,map:subT,metalness:.15,roughness:.78,envMap:env,envMapIntensity:.6});
 const dark=new THREE.MeshStandardMaterial({color:0x17191b,metalness:.3,roughness:.6,envMap:env,envMapIntensity:.6});
 const hatchM=new THREE.MeshStandardMaterial({color:0x2c3033,metalness:.4,roughness:.5,envMap:env,envMapIntensity:.8});
 // casco: perfil a lo largo de Y y luego tumbado sobre X (proa en +X)
 const prof=[];const N=70;for(let i=0;i<=N;i++){const u=i/N;let r;
  if(u<.09){const v=u/.09;r=R*Math.sqrt(1-Math.pow(1-v,2));}else if(u<.66)r=R;else{const v=(u-.66)/.34;r=R*(1-Math.pow(v,1.7)*.78);}
  prof.push(new THREE.Vector2(Math.max(r,.02),(1-u)*L));}
 prof.reverse();const hg=new THREE.LatheGeometry(prof,64);const uv=hg.attributes.uv,ps=hg.attributes.position;for(let i=0;i<uv.count;i++){uv.setX(i,uv.getX(i)*3);uv.setY(i,ps.getY(i)/L*4);}
 const hull=new THREE.Mesh(hg,skin);hull.rotation.z=-Math.PI/2;hull.position.x=-L/2;G.add(hull);// proa en x=+20, popa en x=-20
 // joroba de misiles detrás de la vela
 const humpM=new THREE.MeshStandardMaterial({color:0x3b4045,metalness:.15,roughness:.8,envMap:env,envMapIntensity:.6});const hump=new THREE.Mesh(new THREE.CapsuleGeometry(1.15,11,8,32),humpM);hump.rotation.z=Math.PI/2;hump.scale.set(1,1,1.42);hump.position.set(-1.5,R*.45,0);G.add(hump);
 // 16 escotillas (2 filas de 8)
 const HT=[];for(let i=0;i<16;i++){const row=i%2,col=Math.floor(i/2);const pv=new THREE.Group();pv.position.set(3.4-col*1.15-.4,R*.45+1.12,row?.55:-.55);
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.08,24),hatchM);lid.position.set(0,0,row?.42:-.42);pv.add(lid);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.44,.04,6,24),dark);rim.rotation.x=Math.PI/2;rim.position.copy(lid.position);pv.add(rim);
  pv.position.z+=row?-.42:.42;const tube=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.06,24),new THREE.MeshBasicMaterial({color:0x020304}));tube.position.set(0,-.02,row?.42:-.42);G.add(tube);tube.position.add(pv.position);
  const nose=new THREE.Mesh(new THREE.SphereGeometry(.3,16,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0x7d878c,metalness:.5,roughness:.4,envMap:env}));nose.position.copy(tube.position).add(new THREE.Vector3(0,-.12,0));G.add(nose);
  pv.userData={lid,row};G.add(pv);HT.push(pv);}
 // vela (torre) con timones
 const sh=new THREE.Shape();sh.moveTo(2.2,0);sh.bezierCurveTo(2.2,.7,.6,.75,-2.4,.55);sh.lineTo(-2.4,-.55);sh.bezierCurveTo(.6,-.75,2.2,-.7,2.2,0);
 const sg=new THREE.ExtrudeGeometry(sh,{depth:3.4,bevelEnabled:true,bevelThickness:.12,bevelSize:.1,bevelSegments:3,curveSegments:24});sg.rotateX(-Math.PI/2);
 const sail=new THREE.Mesh(sg,skin);sail.position.set(6.2,R*.82,0);G.add(sail);
 const top=new THREE.Mesh(new THREE.BoxGeometry(3.6,.12,.9),dark);top.position.set(6.1,R*.82+3.5,0);G.add(top);
 [[6.6,.35],[5.6,.25],[5.0,.3]].forEach(q=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,1.2+q[1]*2,8),dark);m.position.set(q[0],R*.82+4.1,0);G.add(m);});
 const win=new THREE.Mesh(new THREE.BoxGeometry(1.2,.16,1.12),new THREE.MeshStandardMaterial({color:0x0a0c0e,roughness:.2,metalness:.6}));win.position.set(7.4,R*.82+3.1,0);G.add(win);
 // timones de proa (retráctiles en el casco)
 [-1,1].forEach(s=>{const f=new THREE.Mesh(new THREE.BoxGeometry(1.6,.12,1.7),skin);f.position.set(15.5,.1,s*(R+.75));G.add(f);});
 // popa en cruz con placas y tobera (pump-jet)
 const finSh=new THREE.Shape();finSh.moveTo(0,0);finSh.lineTo(-3.2,0);finSh.lineTo(-3.4,2.6);finSh.lineTo(-1.6,2.6);finSh.closePath();
 const fg=new THREE.ExtrudeGeometry(finSh,{depth:.18,bevelEnabled:false});fg.translate(0,0,-.09);
 for(let k=0;k<4;k++){const f=new THREE.Mesh(fg,skin);const a=k*Math.PI/2;f.position.set(-13.5,0,0);f.rotation.x=a;G.add(f);
  if(k%2==1){const ep=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.2,.12),skin);ep.position.set(-15.9,0,0);ep.rotation.x=a;ep.translateY(2.7);G.add(ep);}}
 const shroud=new THREE.Mesh(new THREE.CylinderGeometry(.95,1.05,2.2,40,1,true),new THREE.MeshStandardMaterial({color:0x202325,roughness:.6,metalness:.3,side:THREE.DoubleSide,envMap:env}));shroud.rotation.z=Math.PI/2;shroud.position.x=-19.2;G.add(shroud);
 const hub=new THREE.Mesh(new THREE.ConeGeometry(.5,1.4,24),dark);hub.rotation.z=Math.PI/2;hub.position.x=-19.9;G.add(hub);
 G.userData={HT,L,R};return G;}
// ---------- Bulava (12 m; aquí 8,5) ----------
function mkBulava(env){const G0=new THREE.Group(),G=new THREE.Group();const L=8.5,R=.5;G.position.y=-L/2;G0.add(G);
 const bT=tex(512,1024,(g,w,h)=>{g.fillStyle='#3d4240';g.fillRect(0,0,w,h);const r=rng(8);for(let i=0;i<3000;i++){g.fillStyle=`rgba(0,0,0,${r()*.08})`;g.fillRect(r()*w,r()*h,1,1+r()*40);}g.fillStyle='#d8d8d0';g.fillRect(0,h*.62,w,h*.012);g.fillRect(0,h*.33,w,h*.012);g.fillStyle='#1c1f1e';g.fillRect(0,h*.47,w,h*.03);});
 const m=new THREE.MeshStandardMaterial({map:bT,metalness:.4,roughness:.5,envMap:env});
 const p=[new THREE.Vector2(0,0),new THREE.Vector2(R*.95,0)];for(let k=0;k<=10;k++)p.push(new THREE.Vector2(R,.2+k/10*L*.7));for(let k=1;k<=24;k++){const u=k/24;p.push(new THREE.Vector2(Math.max(.03,R*Math.pow(1-Math.pow(u,2),.7)),L*.7+.2+u*(L*.3-.2)));}
 const lg=new THREE.LatheGeometry(p,48);fixLatheUV(lg,0,L);G.add(new THREE.Mesh(lg,m));G0.userData={L};return G0;}
// ---------- textura de hielo visto desde abajo / desde arriba ----------
const iceBelowT=tex(1024,1024,(g,w,h)=>{const n=vnoise(21),n2=vnoise(5);const d=g.createImageData(w,h),a=d.data;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0,f=1,am=1;for(let o=0;o<5;o++){v+=am*n(x/w*8*f,y/h*8*f);f*=2;am*=.5;}v/=1.9;const c=n2(x/w*22,y/h*22);const crack=Math.pow(1-Math.abs(c-.5)*2,18);
  const k=Math.min(1,Math.max(0,(v-.25)*1.6));const i=(y*w+x)*4;a[i]=40+k*150+crack*60;a[i+1]=110+k*130+crack*60;a[i+2]=140+k*110+crack*50;a[i+3]=255;}
 g.putImageData(d,0,0);});iceBelowT.wrapS=iceBelowT.wrapT=THREE.RepeatWrapping;
const iceTopT=tex(1024,1024,(g,w,h)=>{const n=vnoise(33),n2=vnoise(9);const d=g.createImageData(w,h),a=d.data;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0,f=1,am=1;for(let o=0;o<5;o++){v+=am*n(x/w*6*f,y/h*6*f);f*=2;am*=.5;}v/=1.9;const c=n2(x/w*14,y/h*14);const crack=Math.pow(1-Math.abs(c-.5)*2,30);
  const s=205+v*45-crack*90;const i=(y*w+x)*4;a[i]=s*.93;a[i+1]=s*.97;a[i+2]=Math.min(255,s*1.04+8);a[i+3]=255;}
 g.putImageData(d,0,0);});iceTopT.wrapS=iceTopT.wrapT=THREE.RepeatWrapping;
const rayT=tex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.5,'rgba(220,250,255,.35)');gr.addColorStop(1,'rgba(200,240,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);
 const g2=g.createLinearGradient(0,0,w,0);g2.addColorStop(0,'rgba(0,0,0,1)');g2.addColorStop(.5,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=g2;g.fillRect(0,0,w,h);});
// ---------- escena bajo el hielo ----------
const UI=(()=>{const s=new THREE.Scene();const bg=new THREE.Color(0x0a3a48);s.background=bg;s.fog=new THREE.FogExp2(0x0a3a48,.016);
 s.add(new THREE.HemisphereLight(0xaef0ff,0x0a2a33,2.2));const sun=new THREE.DirectionalLight(0xe8fbff,3.4);sun.position.set(10,60,20);s.add(sun);const fill=new THREE.DirectionalLight(0x6fc8e0,1.6);fill.position.set(40,-5,40);s.add(fill);
 const sub=mkBorei(ENV_CL);s.add(sub);
 const FLEET=[[-34,-7,-34],[30,-11,-52],[-70,-14,-78],[64,-5,-30],[0,-18,-96],[-100,-9,-58],[96,-13,-88]].map(p=>{const b=mkBorei(ENV_CL);b.position.set(p[0],p[1],p[2]);b.visible=false;s.add(b);return b;});
 const ice=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshBasicMaterial({map:iceBelowT,side:THREE.DoubleSide,fog:true}));ice.material.map.repeat.set(9,9);ice.rotation.x=Math.PI/2;ice.position.y=16;s.add(ice);
 // quillas de hielo colgando
 const kg=new THREE.IcosahedronGeometry(1,1);const kM=new THREE.MeshStandardMaterial({color:0x9fd8e6,roughness:.4,metalness:0,emissive:0x0a3440,flatShading:true});const keels=new THREE.InstancedMesh(kg,kM,180);const r=rng(77);const mm=new THREE.Matrix4();
 for(let i=0;i<180;i++){const x=(r()-.5)*500;let z=(r()-.5)*400;if(Math.abs(z)<140)z+=z<0?-140:140;const sx=3+r()*12,sy=.6+r()*1.6,sz=2+r()*6;mm.compose(new THREE.Vector3(x,16-sy*.3,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(r(),r()*6,r())),new THREE.Vector3(sx,sy,sz));keels.setMatrixAt(i,mm);}s.add(keels);
 // rayos de luz
 const rays=Array.from({length:22},(_,i)=>{const r=rng(i*13+2);const m=new THREE.Mesh(new THREE.PlaneGeometry(2+r()*4,60),new THREE.MeshBasicMaterial({map:rayT,transparent:true,opacity:.18+r()*.18,blending:add,depthWrite:false,side:THREE.DoubleSide,fog:false}));m.position.set((r()-.5)*120,-14,(r()-.5)*70);m.rotation.z=.18+(r()-.5)*.1;m.userData={ph:r()*6,y:r()*6,b:m.material.opacity};s.add(m);return m;});
 // partículas en el agua
 const pg=new THREE.BufferGeometry();const pp=[];for(let i=0;i<3000;i++){pp.push((r()-.5)*160,(r()-.5)*60,(r()-.5)*120);}pg.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));
 const parts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xcff6ff,size:.09,transparent:true,opacity:.7,depthWrite:false}));s.add(parts);
 // burbujas del lanzamiento en frío
 const bub=Array.from({length:70},(_,i)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[i%3],color:0xe8fbff,transparent:true,depthWrite:false,opacity:0}));s.add(sp);return sp;});
 const mis=mkBulava(ENV_CL);mis.visible=false;s.add(mis);
 const cam=new THREE.PerspectiveCamera(40,W/H,.3,2000);
 const SX=(t)=>t*1.6;// la nave avanza
 function rays_(t,k){rays.forEach(m=>{m.material.opacity=m.userData.b*k*(.75+.25*Math.sin(t*.8+m.userData.ph));m.rotation.z=.18+.04*Math.sin(t*.3+m.userData.ph);});}
 function look(px,py,pz,lx,ly,lz,fov){cam.position.set(px,py,pz);cam.lookAt(lx,ly,lz);cam.fov=fov||40;cam.updateProjectionMatrix();}
 return {s,cam,sub,go(t,mode){const x=SX(t);sub.position.set(x,0,0);sub.rotation.set(0,0,Math.sin(t*.4)*.01);parts.position.x=0;mis.visible=false;FLEET.forEach(b=>b.visible=false);bub.forEach(b=>b.material.opacity=0);sub.userData.HT.forEach(h=>h.rotation.x=0);
   s.fog.density=.016;rays_(t,1);
   if(mode=='ancho'){// se acerca de frente, de tres cuartos
    look(x+lerp(44,34,t/5),lerp(-1,2,t/5),lerp(36,28,t/5),x-2,1.5,0,40);}
   else if(mode=='escotillas'){// cámara sobre la joroba: se abren las 16 escotillas
    sub.userData.HT.forEach((h,i)=>{const e=eo(clamp((t-.6-i*.12)/.5,0,1));h.rotation.x=(h.userData.row?1:-1)*e*1.9;});
    look(x+lerp(12,7,(t-5)/5),lerp(12,9.5,(t-5)/5),lerp(14,11,(t-5)/5),x-1.6,2.4,0,40);}
   else if(mode=='lado'){// de lado y lejos: se ve entero (170 m)
    s.fog.density=.0055;const u=(t-6.6)/6;look(x-1+u*3,lerp(1.5,.5,u),lerp(118,104,u),x-1+u*3,1,0,36);}
   else if(mode=='arriba'){// desde abajo: la nave pasa bajo el hielo
    look(x-6,-20,20,x+1,4,0,50);}
   else if(mode=='fin'){// los ocho Borei aparecen en la niebla y se pierden
    sub.position.x=t*1.6;FLEET.forEach((b,k)=>{b.visible=true;b.position.x=[-34,30,-70,64,0,-100,96][k]+t*1.6;});const u=t/8;s.fog.density=lerp(.006,.016,clamp((u-.55)*2.2,0,1));rays_(t,1-u*.7);
    look(lerp(-24,-46,ease(u)),lerp(2,6,ease(u)),lerp(34,96,ease(u)),t*1.6-8,lerp(1,-5,ease(u)),lerp(0,-70,ease(u)),40);}
   else if(mode=='lanza'){// lanzamiento en frío: burbuja y el misil sube hacia el hielo
    sub.position.set(0,0,0);const h=sub.userData.HT[4];sub.userData.HT.forEach(q=>q.rotation.x=0);h.rotation.x=(h.userData.row?1:-1)*1.9;
    const hp=new THREE.Vector3();h.getWorldPosition(hp);const k=clamp((t-.35)/2.2,0,1);mis.visible=t>.35;mis.position.set(hp.x,hp.y+4.3+eo(k)*k*26,hp.z+(h.userData.row?.42:-.42));
    bub.forEach((b,i)=>{const r=rng(i+40);const age=t-.35-r()*.6;if(age<0){b.material.opacity=0;return;}const yy=hp.y+age*(7+r()*8);b.position.set(hp.x+(r()-.5)*(1+age*2.5),yy,hp.z+(r()-.5)*(1+age*2.5));const sz=.5+age*2.2*r()+r();b.scale.set(sz,sz,1);b.material.opacity=Math.max(0,.85-age*.32);b.material.rotation=i;});
    look(hp.x+9,hp.y-1.5+t*2,hp.z+11,hp.x-.5,hp.y+3.5+t*4.5,hp.z,52);}
  }};})();
// ---------- el hielo se rompe y el misil enciende (desde arriba) ----------
const IB=(()=>{const s=new THREE.Scene();s.background=tex(4,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7d93a8');gr.addColorStop(.55,'#b9c9d6');gr.addColorStop(1,'#dfe8ee');g.fillStyle=gr;g.fillRect(0,0,w,h);});s.fog=new THREE.Fog(0xc7d4de,120,900);
 s.add(new THREE.HemisphereLight(0xe8f2ff,0x6f8090,1.5));const sun=new THREE.DirectionalLight(0xfff0dd,2.4);sun.position.set(-80,40,-60);s.add(sun);const FL=new THREE.PointLight(0xffa860,0,200,1.4);s.add(FL);
 const ice=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600,1,1),new THREE.MeshStandardMaterial({map:iceTopT,roughness:.55,metalness:0}));ice.material.map.repeat.set(30,30);ice.rotation.x=-Math.PI/2;s.add(ice);
 const hole=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshStandardMaterial({color:0x0b2630,roughness:.15,metalness:.2}));hole.rotation.x=-Math.PI/2;hole.position.y=.05;s.add(hole);
 const r=rng(91);const cg=new THREE.DodecahedronGeometry(.6,0);const cM=new THREE.MeshStandardMaterial({color:0xf2f8fc,roughness:.35,emissive:0x2a3a44,flatShading:true});const NC=120;const chunks=new THREE.InstancedMesh(cg,cM,NC);s.add(chunks);
 const CH=Array.from({length:NC},()=>{const a=r()*Math.PI*2,d=r()*3.2;return {p:new THREE.Vector3(Math.cos(a)*d,0,Math.sin(a)*d),v:new THREE.Vector3(Math.cos(a)*(3+r()*9),9+r()*16,Math.sin(a)*(3+r()*9)),s:new THREE.Vector3(.3+r()*1.6,.12+r()*.18,.3+r()*1.3),q:new THREE.Euler(r()*6,r()*6,r()*6),w:new THREE.Vector3(r()*6-3,r()*6-3,r()*6-3)};});
 const spray=Array.from({length:90},(_,i)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[i%3],color:0xf4fbff,transparent:true,depthWrite:false,opacity:0}));s.add(sp);return sp;});
 const smoke=Array.from({length:80},(_,i)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[i%3],color:0xd8dde2,transparent:true,depthWrite:false,opacity:0}));s.add(sp);return sp;});
 const mis=mkBulava(ENV_CL);mis.scale.setScalar(1.4);s.add(mis);const pl=mkPlume(.9);s.add(pl);
 const cam=new THREE.PerspectiveCamera(40,W/H,.3,3000);const mm=new THREE.Matrix4();
 return {s,cam,go(t){const tb=.25;const e=clamp((t-tb)/.35,0,1);hole.scale.setScalar(.1+eo(e)*5.5);hole.visible=t>tb;
  CH.forEach((c,i)=>{const T=Math.max(0,t-tb-(i%7)*.02);const p=c.p.clone().addScaledVector(c.v,T).add(new THREE.Vector3(0,-9.8*T*T*.5,0));if(p.y<.2)p.y=.2+Math.abs(Math.sin(T*3+i))*.1;
   const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(c.q.x+c.w.x*T,c.q.y+c.w.y*T,c.q.z+c.w.z*T));mm.compose(t<tb?new THREE.Vector3(0,-50,0):p,q,c.s);chunks.setMatrixAt(i,mm);});chunks.instanceMatrix.needsUpdate=true;
  spray.forEach((sp,i)=>{const rr=rng(i+3);const T=t-tb-rr()*.3;if(T<0){sp.material.opacity=0;return;}const a=rr()*6.28,v=2+rr()*7;sp.position.set(Math.cos(a)*v*T,1+(10+rr()*14)*T-4.9*T*T,Math.sin(a)*v*T);if(sp.position.y<.5)sp.position.y=.5;const sz=2+T*7*rr()+rr()*3;sp.scale.set(sz,sz,1);sp.material.opacity=Math.max(0,.95-T*.45);sp.material.rotation=i;});
  // el misil sale de punta, se detiene arriba y enciende
  const tm=t-tb-.15;const L=mis.userData.L*1.4;let y;const tig=1.1;if(tm<0)y=-L;else if(tm<tig)y=-L/2+ (L*.5+16)*eo(clamp(tm/tig,0,1));else y=16+Math.pow(tm-tig,2)*26+(tm-tig)*8;
  mis.position.set(0,y,0);mis.rotation.z=Math.sin(tm*1.3)*.03;const lit=tm>tig;pl.visible=lit;pl.position.set(0,y-L/2,0);animPlume(pl,t);FL.intensity=lit?60:0;FL.position.set(0,y-L/2-2,0);
  smoke.forEach((sp,i)=>{const rr=rng(i+60);const T=tm-tig-i*.03;if(T<0){sp.material.opacity=0;return;}const yy=16+Math.pow(Math.max(0,tm-tig-(T)),2)*26;const by=Math.max(1,y-L/2-2-T*6);sp.position.set((rr()-.5)*(1+T*4),Math.min(by,16+i*.4),(rr()-.5)*(1+T*4));const sz=3+T*6;sp.scale.set(sz,sz,1);sp.material.opacity=Math.max(0,.85-T*.25);sp.material.rotation=i;});
  const ty=Math.max(8,y*.7);cam.position.set(lerp(30,26,t/3.4),lerp(6,8,t/3.4),lerp(44,40,t/3.4));cam.lookAt(0,Math.min(ty,8+t*7),0);cam.fov=44;cam.updateProjectionMatrix();}};})();
// ---------- vista de satélite espía sobre el hielo (no lo encuentra) ----------
const SV=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x0b0f12);s.add(new THREE.HemisphereLight(0xffffff,0x445566,1.6));const sun=new THREE.DirectionalLight(0xffffff,1.6);sun.position.set(-30,50,20);s.add(sun);
 const leadT=tex(1024,1024,(g,w,h)=>{const r=rng(14),N=140,P=[];for(let i=0;i<N;i++)P.push([r()*w,r()*h,200+r()*45,r()]);const n=vnoise(71);const d=g.createImageData(w,h),a=d.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let d1=1e9,d2=1e9,k=0;for(let i=0;i<N;i++){let dx=Math.abs(x-P[i][0]),dy=Math.abs(y-P[i][1]);if(dx>w/2)dx=w-dx;if(dy>h/2)dy=h-dy;const dd=dx*dx+dy*dy;if(dd<d1){d2=d1;d1=dd;k=i;}else if(dd<d2)d2=dd;}
   const e=Math.sqrt(d2)-Math.sqrt(d1);const nv=n(x/w*30,y/h*30);const water=P[k][3]<.08?1:Math.max(0,1-e/(2.5+nv*4));const b=P[k][2]-nv*40;const i=(y*w+x)*4;
   a[i]=b*(1-water)+18*water;a[i+1]=(b+4)*(1-water)+38*water;a[i+2]=(b+12)*(1-water)+52*water;a[i+3]=255;}
  g.putImageData(d,0,0);});leadT.wrapS=leadT.wrapT=THREE.RepeatWrapping;
 const ice=new THREE.Mesh(new THREE.PlaneGeometry(2000,2000),new THREE.MeshStandardMaterial({map:leadT,roughness:.7}));ice.material.map.repeat.set(5,5);ice.material.color.set(0xd8e2ea);ice.rotation.x=-Math.PI/2;s.add(ice);
 const cl=Array.from({length:14},(_,i)=>{const r=rng(i+200);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[i%3],color:0xffffff,transparent:true,opacity:.35+r()*.25,depthWrite:false}));sp.position.set((r()-.5)*260,30+r()*30,(r()-.5)*260);const sc=40+r()*70;sp.scale.set(sc,sc,1);s.add(sp);return sp;});
 const cam=new THREE.PerspectiveCamera(30,W/H,1,4000);
 return {s,cam,go(t){cam.position.set(-40+t*9,420-t*30,20+t*4);cam.up.set(0,0,-1);cam.lookAt(-40+t*9,0,20+t*4);cam.updateProjectionMatrix();}};})();
// ---------- el Bulava sube sobre el Polo Norte (curva de la Tierra) y suelta la 1.ª etapa ----------
const SP=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x000000);s.add(new THREE.AmbientLight(0xffffff,.25));const sun=new THREE.DirectionalLight(0xfff2e0,3.2);sun.position.set(40,60,70);s.add(sun);
 const RE=260;const em=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9});const earth=new THREE.Mesh(new THREE.SphereGeometry(RE,128,96),em);earth.position.set(10,-RE-30,-40);s.add(earth);
 const atm=new THREE.Mesh(new THREE.SphereGeometry(RE*1.02,96,64),new THREE.ShaderMaterial({transparent:true,blending:add,side:THREE.BackSide,depthWrite:false,vertexShader:'varying vec3 vN,vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',fragmentShader:'varying vec3 vN,vV;void main(){float f=pow(1.-abs(dot(vN,vV)),4.);gl_FragColor=vec4(vec3(.35,.65,1.)*f*1.6,f);}'}));atm.position.copy(earth.position);s.add(atm);
 const stars=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:9000},(_,i)=>{const r=rng(i+5);return (r()-.5)*3000;}),3)),new THREE.PointsMaterial({color:0xffffff,size:1,sizeAttenuation:false,transparent:true,opacity:.8}));s.add(stars);
 const mis=mkBulava(ENV_SKY);s.add(mis);const st1=new THREE.Group();{const sm=new THREE.MeshStandardMaterial({color:0x3d4240,metalness:.4,roughness:.5,envMap:ENV_SKY});const c=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,3.4,40),sm);st1.add(c);const nz=new THREE.Mesh(new THREE.CylinderGeometry(.32,.45,.6,32,1,true),new THREE.MeshStandardMaterial({color:0x151617,metalness:.8,roughness:.4,side:THREE.DoubleSide}));nz.position.y=-2;st1.add(nz);const rim=new THREE.Mesh(new THREE.TorusGeometry(.5,.05,8,40),new THREE.MeshStandardMaterial({color:0xd8d8d0}));rim.rotation.x=Math.PI/2;rim.position.y=1.7;st1.add(rim);}s.add(st1);const pl=mkPlume(.55);s.add(pl);const pl2=mkPlume(.35);s.add(pl2);
 // la 1.ª etapa: recortamos la parte de arriba con un plano
 const L=mis.userData.L;
 const smoke=Array.from({length:50},(_,i)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[i%3],color:0xdfe6ee,transparent:true,depthWrite:false,opacity:0}));s.add(sp);return sp;});
 const cam=new THREE.PerspectiveCamera(36,W/H,.3,5000);let tx=false;
 return {s,cam,go(t){if(!tx&&TX.earth){em.map=TX.earth;em.emissiveMap=TX.earth;em.emissive.set(0x707a86);em.needsUpdate=true;tx=true;earth.rotation.set(.25,0,0);}
  const tsep=2.4;const y=t*7;const dir=new THREE.Vector3(.35,1,0).normalize();const P=dir.clone().multiplyScalar(y);
  const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),dir);
  mis.quaternion.copy(q);mis.position.copy(P);st1.visible=t>tsep;mis.scale.set(1,1,1);
  if(t>tsep){const T=t-tsep;// etapa superior sigue, la de abajo cae y gira
   mis.scale.set(1,.55,1);mis.position.copy(P).addScaledVector(dir,L*.22+T*2.5);
   st1.position.copy(P).addScaledVector(dir,-L*.28-T*3).add(new THREE.Vector3(-T*1.2,-T*T*1.4,0));st1.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,T*.7)));}
  const tail=mis.position.clone().addScaledVector(dir,-L*mis.scale.y/2);pl.visible=t<tsep-.05||t>tsep+.35;pl.position.copy(tail);pl.quaternion.copy(q);animPlume(pl,t);pl2.visible=false;
  smoke.forEach((sp,i)=>{const age=i*.05;const tt=t-age;if(tt<0){sp.material.opacity=0;return;}const p=dir.clone().multiplyScalar(tt*7-L/2-1);sp.position.copy(p).add(new THREE.Vector3(Math.sin(i)*age,Math.cos(i*1.3)*age*.6,Math.sin(i*.7)*age));const sz=1.2+age*3;sp.scale.set(sz,sz,1);sp.material.opacity=Math.max(0,.55-age*.2);});
  const c=mis.position.clone();cam.position.set(c.x+24-t*.8,c.y+2,c.z+40);cam.up.set(0,1,0);cam.lookAt(c.x-3,c.y-9,c.z);cam.updateProjectionMatrix();}};})();
