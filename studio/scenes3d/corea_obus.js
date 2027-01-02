// ===== proyectiles de artillería y cañones (video de Corea del Norte, parte de Rusia) =====
const SHG=(()=>{const g=new THREE.LatheGeometry([[0,0],[.155,0],[.165,.03],[.165,.10],[.155,.12],[.155,.50],[.150,.60],[.128,.78],[.095,.92],[.06,1.02],[.05,1.03],[.045,1.10],[.02,1.13],[0,1.135]].map(p=>new THREE.Vector2(p[0],p[1])),18);return g;})(); // obús de pie, 1.13 de alto
const SHT=tex(64,512,(g,w,h)=>{g.fillStyle='#5d6844';g.fillRect(0,0,w,h);const b=(a,c,col)=>{g.fillStyle=col;g.fillRect(0,h*(1-c),w,h*(c-a));};b(0,.20,'#b98a3e');b(.20,.28,'#8a5f22');b(.50,.53,'#d9c34a');b(.84,1,'#aab0b4');const r=rng(3);for(let i=0;i<600;i++){g.fillStyle=`rgba(0,0,0,${r()*.14})`;g.fillRect(r()*w,r()*h,2+r()*8,1+r()*3);}});
const SHM=new THREE.MeshStandardMaterial({map:SHT,roughness:.42,metalness:.45,envMap:ENV,envMapIntensity:.6});
// cañón remolcado: mira hacia -z. G.userData.bar se mueve con el retroceso
function mkGun(){const G=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:0x515c42,map:grayT,roughness:.6,metalness:.35,envMap:ENV,envMapIntensity:.4}),d=MAT.dark,k=MAT.black;
 for(const x of [-1.15,1.15]){const w=cyl(.62,.62,.34,k,x,.62,0,28);w.rotation.z=Math.PI/2;G.add(w);const c=cyl(.34,.34,.38,m,x,.62,0,20);c.rotation.z=Math.PI/2;G.add(c);}G.add(box(2.2,.24,.34,m,0,.68,0),box(.9,.5,.9,m,0,.95,0));
 const P=new THREE.Group();P.position.set(0,1.35,0);P.rotation.x=.42;G.add(P);P.add(box(.5,.42,1.9,m,0,-.05,.1));const B=new THREE.Group();P.add(B);const a=(r0,r1,l,z,mt)=>{const c=cyl(r1,r0,l,mt||m,0,.2,z,22);c.rotation.x=-Math.PI/2;B.add(c);};a(.20,.17,2.2,-.7);a(.15,.115,3.4,-3.4);a(.19,.19,.55,-5.2);B.add(box(.46,.46,.7,d,0,.2,.6));for(const x of [-.17,.17]){const c=cyl(.07,.07,1.9,m,x,.48,-.6,12);c.rotation.x=Math.PI/2;P.add(c);}
 const sh=(x,w,a)=>{const q=box(w,1.15,.05,m,x,1.45,-.42);q.rotation.set(-.16,a,0);G.add(q);};sh(-.78,1.0,.22);sh(.78,1.0,-.22);
 for(const x of [-1,1]){const t=box(.20,.24,3.9,m,x*.95,.42,2.1);t.rotation.set(.13,x*.27,0);G.add(t);const s=box(.55,.5,.10,d,x*1.48,.12,4.0);G.add(s);}
 G.userData={bar:B,piv:P};return G;}
// bandera rusa grande
const ruFlagB=tex(900,600,(g,w,h)=>{['#ffffff','#0039a6','#d52b1e'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*h/3,w,h/3+1);});});
const waveF=(G,t,q)=>{const f=G.userData.big,a=f.geometry.attributes.position,b=f.userData.base,w=f.userData.w;for(let i=0;i<a.count;i++){const x=b[i*3];a.array[i*3+2]=Math.sin(x*7/w+t*3.6+(q||0))*-x*.07;}a.needsUpdate=true;};
const sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};

// dron de cuatro hélices con carga (FPV)
function mkQuad(){const DR=new THREE.Group();{const dk=new THREE.MeshStandardMaterial({color:0x23272c,roughness:.5,metalness:.4,envMap:ENV,envMapIntensity:.6});DR.add(box(.8,.18,.42,dk,0,0,0),box(.5,.22,.3,MAT.dark,0,-.18,0));const PR=[];for(const a of [1,-1])for(const b of [1,-1]){const ar=box(1.1,.07,.09,dk,a*.5,.02,b*.38);ar.rotation.y=-a*b*.72;DR.add(ar);DR.add(cyl(.09,.09,.18,MAT.dark,a*.9,.10,b*.72,12));const d=new THREE.Mesh(new THREE.CircleGeometry(.50,26),new THREE.MeshBasicMaterial({color:0x9fb2c8,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));d.rotation.x=-Math.PI/2;d.position.set(a*.9,.21,b*.72);DR.add(d);}const wr=new THREE.Mesh(SHG,SHM);wr.scale.setScalar(.62);wr.rotation.z=Math.PI/2;wr.position.set(.35,-.34,0);DR.add(wr);}return DR;}
