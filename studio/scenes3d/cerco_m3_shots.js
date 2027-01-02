//CUTS=[0,6]
//PARTS=cerco_comun,cerco_comun3,iran_modelos,iran_comun,corea_monte,cerco_f35
// ===== MOAB · en la pista: pesa como seis carros; en un avión de combate no cabe; la lleva un avión de carga =====
ld('cem','campo/cem_dif.jpg');ld('ar','campo/ar_dif.jpg');ld('arN','campo/ar_nor.jpg',1);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;
const AP=(()=>{const s=new THREE.Scene();const SD=V3(-.55,.42,.62).normalize();s.fog=new THREE.Fog(0xd9c3a4,160,1700);const sky=mkDawn(s,{sun:V3(-.6,.10,-.9),a:[.96,.80,.62],b:[.62,.72,.84],c:[.20,.38,.66],n:[1.,.92,.84],k:.5});s.add(new THREE.HemisphereLight(0xcfe0ff,0x8a7458,1.25));const k=new THREE.DirectionalLight(0xffdfb4,3.6);k.position.copy(SD).multiplyScalar(120);k.castShadow=true;k.shadow.mapSize.set(2048,2048);Object.assign(k.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:300});k.shadow.bias=-.0004;k.shadow.normalBias=.04;k.target.position.set(0,0,-14);s.add(k,k.target);
 const T=(key,rep)=>{const m=TX[key].clone();m.wrapS=m.wrapT=THREE.RepeatWrapping;m.repeat.set(rep,rep);m.anisotropy=6;m.needsUpdate=true;return m;};
 const G1=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9}));G1.rotation.x=-Math.PI/2;G1.receiveShadow=true;G1.position.z=-28;s.add(G1);const G2=new THREE.Mesh(new THREE.PlaneGeometry(5000,5000),new THREE.MeshStandardMaterial({color:0xe2cfae,roughness:1}));G2.rotation.x=-Math.PI/2;G2.position.y=-.6;s.add(G2);
 const mt=mkLand(s,4200,200,(x,z)=>{const d=Math.hypot(x,z);return -3+sm((d-700)/900)*Math.pow(ridge(x*.16+5,z*.16)*.62,1.8)*330;},(x,y,z,ny)=>[.72,.58,.44]);
 const ln=new THREE.MeshStandardMaterial({color:0xe6c445,roughness:.8});for(const x of [-9,9])s.add((()=>{const q=box(.18,.02,120,ln,x,.02,-28);q.receiveShadow=true;return q;})());
 // bomba en su carro de transporte
 const B=new THREE.Group();const b=mkMOAB();b.position.y=1.42;B.add(b);const cm=new THREE.MeshStandardMaterial({color:0xd9a92a,map:grayT,roughness:.55,metalness:.3});B.add(box(6.6,.16,1.3,cm,0,.72,0));for(const x of [-2.1,0,2.1])for(const z of [-.5,.5]){const q=box(.18,.42,.28,cm,x,.96,z*.9);q.rotation.x=z*.9;B.add(q);}for(const x of [-2.5,-1.7,1.7,2.5])for(const z of [-.72,.72]){const w=cyl(.34,.34,.22,MAT.black,x,.34,z,22);w.rotation.x=Math.PI/2;B.add(w);}B.add(cyl(.05,.05,1.9,cm,4.0,.72,0,8).rotateZ(Math.PI/2));s.add(B);
 const col=[0xa51a1e,0xe4e6e6,0x1c4f86,0x2a2d31,0xb9bcc0,0x3f6a4a],C=col.map((c,i)=>{const q=mkCarro(c);q.rotation.y=-Math.PI/2;s.add(q);return q;});
 const F=mkF35();F.userData.fl.visible=false;F.traverse(o=>{if(o.isSprite)o.visible=false;});F.position.set(1,2.05,-17);F.rotation.y=.0;s.add(F);const Rd=new THREE.Group();s.add(Rd);for(const [x,z] of [[5,0],[-1.5,2],[-1.5,-2]])Rd.add(cyl(.09,.09,1.5,IM.st,x+1,1.0,-17+z,10),cyl(.36,.36,.26,MAT.black,x+1,.36,-17+z,20).rotateX(Math.PI/2));
 const P=mkC130();P.position.set(-.5,3.35,-36);P.rotation.y=-.0+Math.PI/2;s.add(P);{for(const [x,z] of [[10.5,0],[2.6,2],[.4,2],[2.6,-2],[.4,-2]]){const w=cyl(.68,.68,.5,MAT.black,x,-2.65,z,24);w.rotation.x=Math.PI/2;P.add(w);P.add(box(.2,.9,.2,IM.st,x,-2.2,z));}}
 s.traverse(o=>{if(o.isMesh&&o!==G1&&o!==G2&&o!==mt&&!(o.material.isMeshBasicMaterial)){o.castShadow=true;o.receiveShadow=true;}});sky.castShadow=false;mt.castShadow=false;
 const cam=new THREE.PerspectiveCamera(30,W/H,.5,9000);let ok=0;
 return {s,cam,B,C,F,P,R:Rd,go(t){if(!ok&&TX.cem){ok=1;{const q=losaT('cem');q.wrapS=q.wrapT=THREE.RepeatWrapping;q.repeat.set(5,5);q.anisotropy=8;G1.material.map=q;};G1.material.needsUpdate=true;G2.material.map=T('ar',34);G2.material.needsUpdate=true;mt.material.map=T('ar',60);mt.material.needsUpdate=true;}C.forEach((c,i)=>{const e=eo(clamp((t-1.0-i*.17)/.8,0,1));c.visible=e>.001;c.position.set((i-2.5)*2.5,0,lerp(26,7.2,e));});helices(P,0);},at(p,q,f){look(cam,p,q,f);sky.position.copy(cam.position);}};})();
const vis=(c,f,p)=>{AP.C.forEach(q=>q.visible=q.visible&&!!c);AP.F.visible=AP.R.visible=!!f;AP.P.visible=!!p;};
const SHOTS=[
 t=>{AP.go(t-.55);vis(1,1,0);const k=tz(t/6,.2);AP.at(V3(lerp(1.5,.5,k),lerp(8.2,8.6,k),lerp(28,27.2,k)),V3(0,2.5,-1),35);return [[AP.s,AP.cam]];},
 /*t=>{AP.go(-9);vis(0,1,0);const k=tz(t/3,.2);AP.at(V3(lerp(-5,-4,k),lerp(6.6,6.9,k),lerp(21.5,20.8,k)),V3(0,1.9,-7),31);return [[AP.s,AP.cam]];},*/
 t=>{AP.go(-9);vis(0,0,1);const k=tz(t/3.2,.2);AP.at(V3(lerp(-3.4,-2.6,k),lerp(8.6,8.9,k),lerp(25,24.2,k)),V3(-.1,3.4,-16),32);return [[AP.s,AP.cam]];}];
function labels(i,t){let o=DEFI;const c=AP.cam;if(i==0)o+=T1('CASI 10.000 KILOS',330,t+.1,104,'#fff',1.9)+T1('COMO SEIS CARROS',330,t-1.95,104,'#fff',1.7)+T1('EN UN AVIÓN DE COMBATE|NO CABE',300,t-3.9,92);if(i==1)o+=T1('LA SUELTA UN|AVIÓN DE CARGA',300,t+.05,100);return o;}
