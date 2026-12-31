// ===== modelos de la manera 2 «Asfixiar a Taiwán»: barco de gas (GNL) de esferas, portacontenedores, tanque de gas cortado =====
const lngM={hull:new THREE.MeshStandardMaterial({color:0x2f6fb4,map:grayT,roughness:.55,metalness:.25,envMap:ENV,envMapIntensity:.5}),red:new THREE.MeshStandardMaterial({color:0x7d2a22,roughness:.75}),wht:new THREE.MeshStandardMaterial({color:0xe4e7e6,roughness:.42,metalness:.12,envMap:ENV,envMapIntensity:.55}),deck:new THREE.MeshStandardMaterial({color:0x7c4a3a,roughness:.85})};
Object.values(lngM).forEach(m=>m.side=THREE.DoubleSide);
const lngTxt=tex(1024,256,(g,w,h)=>{g.font='bold 230px Oswald, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f2f5f7';g.fillText('L N G',w/2,h/2+8);});
function mkLNG(){const G=new THREE.Group();const H=[[-140,19,22,24,0],[-120,22,23.5,24,0],[-60,24,24,24,0],[60,24,24,24,0],[100,18,23,24.5,1],[128,7,16,26,5],[142,1.5,6,27.5,9],[146,0,.4,28,11]];
 G.add(loft(H,3.2,lngM.hull));G.add(loft(H.map(q=>[q[0],q[1],q[1]+.15,3.4,0]),-3,lngM.red));const dk=box(236,.5,45,lngM.deck,-14,24.2,0);G.add(dk);
 // cuatro esferas de gas
 for(let i=0;i<4;i++){const x=84-i*47,R0=20.5;const s=new THREE.Mesh(new THREE.SphereGeometry(R0,48,28,0,Math.PI*2,0,Math.PI*.62),lngM.wht);s.position.set(x,31,0);G.add(s);const sk=cyl(R0*.99,R0*1.03,11,lngM.wht,x,29,0,48);G.add(sk);G.add(cyl(2.2,2.4,3.4,MAT.sup,x,52.4,0,14));const rr=new THREE.Mesh(new THREE.TorusGeometry(R0*.985,.28,8,60),MAT.dark);rr.rotation.x=Math.PI/2;rr.position.set(x,34.6,0);G.add(rr);
  const lad=box(.5,.5,20,MAT.dark,x,46,11);lad.rotation.x=.78;G.add(lad);}
 G.add(box(178,1.4,3.4,MAT.sup,8,53.6,0));for(let i=0;i<8;i++)G.add(cyl(.45,.45,26,MAT.sup,92-i*23.6,41,i%2?1.4:-1.4,8));
 // tuberías
 for(const z of [-3.6,3.6])for(let k=0;k<2;k++){const q=cyl(.55,.55,182,MAT.wht,8,54.8+k*1.5,z*.28,10);q.rotation.z=Math.PI/2;G.add(q);}
 // puente a popa
 G.add(box(24,20,38,lngM.wht,-114,34,0));G.add(box(18,12,34,lngM.wht,-112,49,0));G.add(box(15,5,47,lngM.wht,-110,57.4,0));G.add(box(15.4,2,47.4,MAT.glass,-110,58.2,0));
 for(let f=0;f<5;f++)for(let k=0;k<9;k++)G.add(box(.3,1.3,1.8,MAT.glass,-101.9+(f>2?-1:0),28+f*4.6,-15+k*3.75));
 const fu=box(12,18,15,new THREE.MeshStandardMaterial({color:0x1f4f80,roughness:.6}),-129,51,0);G.add(fu);G.add(box(12.2,3,15.2,MAT.black,-129,60,0));G.add(cyl(.5,.7,17,MAT.sup,-109,68,0,8));G.add(box(1,.5,12,MAT.sup,-109,70,0));
 for(const s of [1,-1]){const d=new THREE.Mesh(new THREE.PlaneGeometry(62,15.5),new THREE.MeshStandardMaterial({map:lngTxt,transparent:true,roughness:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6}));d.position.set(s>0?-10:-10,14,s*24.35);if(s<0)d.rotation.y=Math.PI;G.add(d);}
 const w=mkWake(1500,52);w.position.x=-130;G.add(w);const bw=mkWake(210,34);bw.position.x=140;bw.material=bw.material.clone();bw.material.opacity=.5;G.add(bw);G.userData={L:290};return G;}
function mkBoxShip(){const G=new THREE.Group();const H=[[-140,17,20,18,0],[-100,20,21,18,0],[90,20,21,18,0],[122,8,15,20,4],[140,.5,3,22,9]];G.add(loft(H,2,new THREE.MeshStandardMaterial({color:0x7a1f1c,map:grayT,roughness:.6,side:THREE.DoubleSide})));const r=rng(77),c=[0xb5422e,0x2d6aa3,0x3f8f63,0xc9a13a,0x8c9399,0xd6d9db,0x345a7a],ms=c.map(k=>new THREE.MeshStandardMaterial({color:k,roughness:.65,metalness:.15}));
 for(let i=0;i<13;i++)for(let j=0;j<6;j++){const n=3+Math.floor(r()*3);for(let k=0;k<n;k++)if(i!=10)G.add(box(13.4,3.6,5.8,ms[Math.floor(r()*7)],100-i*16.4,20+k*3.8,-16+j*6.4));}
 G.add(box(11,30,34,lngM.wht,-64,33,0));G.add(box(11.4,2.4,40,MAT.glass,-64,46,0));const w=mkWake(1200,46);w.position.x=-130;G.add(w);return G;}
