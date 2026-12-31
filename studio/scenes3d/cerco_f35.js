// F-35 de scenes3d/hav_shots.js
const glowS=(c,z)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:c,blending:add,transparent:true,depthWrite:false,toneMapped:false}));s.scale.set(z,z,1);return s;};
MAT.ram=new THREE.MeshStandardMaterial({color:0x9aa3ad,roughness:.5,metalness:.35,map:tex(1024,1024,(g,w,h)=>{g.fillStyle='#b9c0c7';g.fillRect(0,0,w,h);const r=rng(11);for(let i=0;i<9000;i++){g.fillStyle=r()<.5?`rgba(0,0,0,${r()*.06})`:`rgba(255,255,255,${r()*.06})`;g.fillRect(r()*w,r()*h,2+r()*8,1+r()*3);}g.strokeStyle='rgba(30,36,44,.55)';g.lineWidth=2;for(let i=0;i<46;i++){const x=r()*w,y=r()*h,l=40+r()*170;g.beginPath();g.moveTo(x,y);if(r()<.5){g.lineTo(x+l,y);if(r()<.6)g.lineTo(x+l,y+l*.5);}else g.lineTo(x,y+l);g.stroke();}})});MAT.ram.map.wrapS=MAT.ram.map.wrapT=THREE.RepeatWrapping;
MAT.ramD=new THREE.MeshStandardMaterial({color:0x5d666f,roughness:.55,metalness:.4});MAT.cano=new THREE.MeshStandardMaterial({color:0x6a5526,roughness:.08,metalness:.9,envMap:ENV,envMapIntensity:1.6});
function mkF35(){const G=new THREE.Group();
 const SE=[[8,.03,.02,-.02],[7.4,.24,.2,-.2],[6.4,.5,.46,-.42],[5.2,.78,.72,-.6],[4,1.0,.95,-.75],[2.9,1.45,1.08,-.85],[1.8,1.8,1.16,-.92],[0,1.9,1.2,-.95],[-2.4,1.78,1.1,-.88],[-4.6,1.4,.92,-.72],[-6.2,.86,.7,-.6],[-6.9,.66,.6,-.54]];const NN=28,P=[],U=[],I=[];
 SE.forEach(([x,w,tp,bt])=>{for(let k=0;k<=NN;k++){const a=k/NN*Math.PI*2,c=Math.cos(a),s=Math.sin(a);P.push(x,s>=0?tp*Math.pow(s,1.25):-bt*-Math.pow(-s,1.1),w*Math.sign(c)*Math.pow(Math.abs(c),.75));U.push(x/6,k/NN*2);}});
 for(let i=0;i<SE.length-1;i++)for(let k=0;k<NN;k++){const a=i*(NN+1)+k,b=a+NN+1;I.push(a,a+1,b,b,a+1,b+1);}
 const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));fg.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));fg.setIndex(I);fg.computeVertexNormals();const fm=MAT.ram.clone();fm.side=THREE.DoubleSide;G.add(new THREE.Mesh(fg,fm));
 const plate=(pts,d,y)=>{const s=new THREE.Shape();pts.forEach(([x,z],i)=>i?s.lineTo(x,z):s.moveTo(x,z));s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:.05,bevelSize:.06,bevelSegments:2});const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/6,u.getY(i)/6);g.rotateX(Math.PI/2);g.translate(0,y+d,0);return g;};
 for(const s of [1,-1]){const m=a=>a.map(([x,z])=>[x,z*s]);
  G.add(new THREE.Mesh(plate(m([[6.2,.35],[2.6,1.75],[1.9,1.9],[-3,1.9],[-3,.5]]),.12,.12),MAT.ram));
  G.add(new THREE.Mesh(plate(m([[2.2,1.5],[-2.35,5.35],[-3.7,5.35],[-4.5,1.4]]),.14,.1),MAT.ram));
  G.add(new THREE.Mesh(plate(m([[-4.6,1.0],[-7.0,3.55],[-7.9,3.45],[-7.4,.9]]),.1,.05),MAT.ram));
  const fs=new THREE.Shape();[[-3.2,0],[-5.5,2.7],[-6.9,2.7],[-6.4,0]].forEach(([x,y],i)=>i?fs.lineTo(x,y):fs.moveTo(x,y));const f=new THREE.Mesh(new THREE.ExtrudeGeometry(fs,{depth:.1,bevelEnabled:true,bevelThickness:.03,bevelSize:.04,bevelSegments:1}),MAT.ram);f.position.set(0,.6,1.35*s);f.rotation.x=s*.42;G.add(f);
  const inl=box(1.5,.75,.5,MAT.ramD,3.2,.0,1.32*s);inl.rotation.y=-s*.32;G.add(inl);
  const tl=glowS(s>0?0x30ff70:0xff3030,.9);tl.position.set(-2.9,.2,5.4*s);G.add(tl);}
 const cn=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),MAT.cano);cn.scale.set(1.75,.62,.6);cn.position.set(4.0,.86,0);cn.rotation.z=-.05;G.add(cn);
 const nz=cyl(.52,.62,1.0,MAT.black,-7.2,.02,0,18);nz.rotation.z=Math.PI/2;G.add(nz);const g1=glowS(0xff8a30,3.4);g1.position.set(-8.2,.02,0);G.add(g1);const g2=glowS(0xfff0d0,1.4);g2.position.set(-7.9,.02,0);G.add(g2);
 const fl=new THREE.Mesh(new THREE.ConeGeometry(.42,3.6,18,1,true),new THREE.MeshBasicMaterial({color:0xff8c3a,transparent:true,opacity:.55,blending:add,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));fl.rotation.z=Math.PI/2;fl.position.x=-9.4;G.add(fl);
 G.userData={g1,fl};return G;}
