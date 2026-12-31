// soldado de scenes3d/rodea_parts.js (con volumen, no de bloques)
const camoS=tex(256,256,(g,w,h)=>{g.fillStyle='#7a7458';g.fillRect(0,0,w,h);const r=rng(12);const C=['#5b5a3e','#8f8665','#4a4232','#a39a78'];for(let i=0;i<160;i++){g.fillStyle=C[i%4];g.beginPath();g.ellipse(r()*w,r()*h,4+r()*14,3+r()*9,r()*3,0,7);g.fill();}});
camoS.wrapS=camoS.wrapT=THREE.RepeatWrapping;
const SOLM={u:new THREE.MeshStandardMaterial({map:camoS,roughness:.85}),u2:new THREE.MeshStandardMaterial({map:camoS,color:0xcfcfcf,roughness:.9}),sk:new THREE.MeshStandardMaterial({color:0xc08a68,roughness:.7}),sk2:new THREE.MeshStandardMaterial({color:0x8a5a3c,roughness:.7}),
 hel:new THREE.MeshStandardMaterial({color:0x6e6a4e,roughness:.7}),bt:new THREE.MeshStandardMaterial({color:0x5a4a36,roughness:.6}),gun:new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:.4,metalness:.5}),vest:new THREE.MeshStandardMaterial({color:0x6a664a,roughness:.8})};
function mkSoldier(dark){const M=SOLM;const O=new THREE.Group(),G=new THREE.Group();G.rotation.x=Math.PI/2;O.add(G);const sk=dark?M.sk2:M.sk;
 const cyl=(a,b,h,m)=>new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,12),m);const sph=(r,m)=>new THREE.Mesh(new THREE.SphereGeometry(r,14,10),m);
 const H=new THREE.Group();H.position.y=.94;G.add(H);const pel=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.14,4,12),M.u);pel.rotation.z=Math.PI/2;H.add(pel);
 const T=new THREE.Group();H.add(T);const prof=[[0,0],[.15,0],[.165,.08],[.16,.18],[.18,.3],[.2,.42],[.19,.5],[.15,.56],[.07,.6],[0,.6]].map(q=>new THREE.Vector2(q[0],q[1]));
 const ch=new THREE.Mesh(new THREE.LatheGeometry(prof,18),M.u);ch.scale.set(1.25,1,.8);ch.position.y=.02;T.add(ch);
 const vs=new THREE.Mesh(new THREE.BoxGeometry(.4,.32,.3),M.vest);vs.position.y=.36;T.add(vs);for(const s of [-1,1]){const pc=new THREE.Mesh(new THREE.BoxGeometry(.09,.1,.05),M.vest);pc.position.set(s*.1,.3,-.17);T.add(pc);}
 const nk=cyl(.05,.055,.1,sk);nk.position.y=.62;T.add(nk);const HD=new THREE.Group();HD.position.y=.73;T.add(HD);const hd=sph(.1,sk);hd.scale.set(.88,1.08,.98);HD.add(hd);
 const hm=new THREE.Mesh(new THREE.SphereGeometry(.125,16,10,0,Math.PI*2,0,Math.PI*.52),M.hel);hm.position.y=.025;HD.add(hm);const rim=new THREE.Mesh(new THREE.TorusGeometry(.122,.012,6,20),M.hel);rim.rotation.x=Math.PI/2;rim.position.y=.03;HD.add(rim);
 const ARM=[];for(const s of [-1,1]){const S=new THREE.Group();S.position.set(s*.21,.5,0);T.add(S);S.add(sph(.07,M.u));const u=new THREE.Mesh(new THREE.CapsuleGeometry(.06,.2,6,10),M.u);u.position.y=-.15;S.add(u);
  const E=new THREE.Group();E.position.y=-.3;S.add(E);const f=new THREE.Mesh(new THREE.CapsuleGeometry(.05,.19,6,10),M.u);f.position.y=-.13;E.add(f);const hn=sph(.045,sk);hn.position.y=-.28;E.add(hn);ARM.push([S,E]);}
 // fusil cruzado sobre el pecho
 const gn=new THREE.Group();gn.position.set(0,.38,-.22);gn.rotation.z=.9;T.add(gn);const bd=new THREE.Mesh(new THREE.BoxGeometry(.06,.62,.07),M.gun);gn.add(bd);const mg=new THREE.Mesh(new THREE.BoxGeometry(.05,.12,.06),M.gun);mg.position.set(.05,-.02,0);gn.add(mg);
 ARM[0][0].rotation.set(.7,0,.5);ARM[0][1].rotation.x=1.4;ARM[1][0].rotation.set(.6,0,-.4);ARM[1][1].rotation.x=1.2;
 const LEG=[];for(const s of [-1,1]){const L=new THREE.Group();L.position.set(s*.095,0,0);H.add(L);const th=cyl(.1,.08,.46,M.u2);th.position.y=-.22;L.add(th);const kn=sph(.075,M.u2);kn.position.y=-.45;L.add(kn);
  const K=new THREE.Group();K.position.y=-.45;L.add(K);const sn=cyl(.078,.062,.44,M.u2);sn.position.y=-.21;K.add(sn);const b=new THREE.Mesh(new THREE.BoxGeometry(.11,.1,.24),M.bt);b.position.set(0,-.44,-.04);K.add(b);LEG.push([L,K]);}
 O.userData={LEG,T};return O;}
