//CUTS=[0,7.7]
//PARTS=cerco_comun,cerco_comun3,corea_misil,corea_geo,corea_comun,corea_emblemas,corea_cuerdas,corea_monte
// ===== CIERRE (2) · 0 la columna de lanzadores: nadie ha podido frenarlo · 1 la pregunta: ¿cuál cortarías? =====
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
ld('gd','campo/rocoso_dif.jpg');ld('gn','campo/rocoso_nor.jpg',1);ld('hd','campo/hondo_dif.jpg');ld('hn','campo/hondo_nor.jpg',1);
function sm(x){x=clamp(x,0,1);return x*x*(3-2*x);}
const LC=(()=>{const s=new THREE.Scene();s.fog=new THREE.Fog(0xcdb6b4,120,900);s.add(new THREE.HemisphereLight(0xc6d4f2,0x8a7a74,1.15));
 const k=new THREE.DirectionalLight(0xffc690,4.4);k.position.set(-70,46,20);k.target.position.set(10,0,-26);k.castShadow=true;k.shadow.mapSize.set(4096,4096);const q=k.shadow.camera;q.left=-90;q.right=90;q.top=60;q.bottom=-60;q.near=5;q.far=240;k.shadow.radius=3;k.shadow.bias=-.0007;s.add(k,k.target);
 const sky=mkDawn(s,{sun:V3(-.72,.13,-.68),a:[1.0,.72,.52],b:[.72,.66,.80],c:[.26,.36,.62],n:[.98,.80,.74],k:.8});
 // valle nevado con montañas; el camino pasa por z≈0 (en diagonal lo mira la cámara)
 const rd=z=>Math.abs(z+2),h=(x,z)=>{const d=rd(z),v=clamp((d-13)/150,0,1);return Math.pow(v,1.25)*(20+120*ridge(x+60,z+300))*(z<0?1:.35)+(nz2(x*.07,z*.07)-.5)*2.4*clamp((d-9)/10,0,1);};
 const ro=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95});const g1=mkLand(s,1300,460,h,(x,y,z,ny)=>{const rk=clamp((.80-ny)/.22,0,1),n=nz2(x*.09,z*.09)*.12;return [lerp(.98,.36,rk)-n,lerp(1.0,.34,rk)-n,lerp(1.06,.38,rk)-n*.6];},{roughness:.92});g1.receiveShadow=true;const uv=g1.geometry.attributes.uv,po=g1.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,po.getX(i)/26,po.getZ(i)/26);
 const rg=new THREE.PlaneGeometry(900,15,300,10);rg.rotateX(-Math.PI/2);{const p=rg.attributes.position,u=rg.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,.62-Math.pow(Math.abs(z)/7.5,6)*1.3);u.setXY(i,x/17,z/17);}rg.computeVertexNormals();}const road=new THREE.Mesh(rg,new THREE.MeshStandardMaterial({color:0xb5aaa4,roughness:.9}));road.position.z=-2;road.receiveShadow=true;s.add(road);
 const A=[],r=rng(77);while(A.length<620){const x=-300+r()*640,z=-330+r()*300;if(z>-26)continue;if(nz2(x*.03,z*.03)<.36)continue;A.push([x,z,9+r()*8]);}const pin=mkPines(s,A,h,true,0xf0dcd4);
 const T=Array.from({length:5},(_,i)=>{const m=mkTEL(ENV);m.truck.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;}});m.truck.scale.setScalar(1.05);s.add(m.truck);return m;});
 const du=puffs(s,70),cam=new THREE.PerspectiveCamera(38,W/H,1,6000);let ok=false;
 return {s,cam,go(t){if(!ok&&TX.gd){for(const k1 of ['gd','gn','hd','hn'])TX[k1].wrapS=TX[k1].wrapT=THREE.RepeatWrapping;road.material.map=TX.gd;road.material.normalMap=TX.gn;road.material.normalScale.set(1.6,1.6);road.material.needsUpdate=true;g1.material.normalMap=TX.hn;g1.material.normalScale.set(.55,.55);g1.material.needsUpdate=true;ok=true;}
  const v=5.2;T.forEach((m,i)=>{const x=22-i*47+t*v;m.truck.position.set(x,.58+Math.sin(t*5+i*2)*.02,-2);m.WL.forEach(w=>w.rotation.z=-(t*v)/1.0);});
  du.forEach((m,i)=>{const r=rng(i*41+3);r();const a=r(),b=r(),c=r(),e=(t*.45+a)%1,k1=i%5;m.visible=true;m.position.set(22-k1*47+t*v-17+b*22-e*7,1+e*2.6,-2+(c<.5?-2.6:2.6)+(c-.5)*3*e);m.scale.setScalar(2.4+e*6);m.material.color.set(0xf2e6e2);m.material.opacity=.20*Math.sin(e*3.14);});
  const u=sm(t/7.7);look(cam,V3(lerp(47,51,u),lerp(6.6,7.6,u),lerp(25,27,u)),V3(lerp(6,10,u),lerp(8.0,8.4,u),-10),40);pin(cam.position);}};})();
const T1=1.35,IT=[4.0,5.1,5.8]; // cuándo nombra cada cuerda
const SHOTS=[
 t=>{LC.go(t);return [[LC.s,LC.cam]];},
 t=>{const u=sm(t/11.5);rpMapa(t+4,0,u);const B=IT.map((a,i)=>{const e=t-a;return 1+(e>0?(e<.85?clamp(e/.2,0,1):t<6.7?lerp(1,.0,clamp((e-.85)/.25,0,1)):.55+.35*Math.sin((t-6.7)*2.2-i*2.09)):0);});RP.go(t+20,{brillo:B});look(RP.cam,V3(lerp(-.9,.9,u),lerp(2.8,2.4,u),lerp(38.2,37.2,u)),V3(0,.9,0),36);return [[KM.s,KM.cam],[RP.s,RP.cam]];},
];
function labels(i,t){let o=DEFK;const Y=985;
 if(i==0)o+=big('20 AÑOS DE CASTIGOS',960,Y,t<2.1?t-.3:0,100)+big('NADIE HA PODIDO FRENARLO',960,Y,t>=2.2&&t<4.1?t-2.2:0,96)+big('KIM PROMETE MÁS ARMAS NUCLEARES',960,Y,t-4.3,92,'#ffd21a');
 if(i==1){const a=IT.findIndex((q,j)=>t>=q&&t<(IT[j+1]||6.7));o+=rpNom(9,0,a<0?null:a)+big('ENTONCES TE TOCA A TI',960,Y,t<1.35?t-.1:0,100)+big('SI SOLO PUDIERAS CORTAR UNA…',960,Y,t>1.5&&t<2.7?t-1.5:0,92)+big('¿CUÁL CORTARÍAS?',960,Y,t-2.8,128,'#ffd21a');}
 return o;}
