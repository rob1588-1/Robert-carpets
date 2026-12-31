// mapa grande DEBAJO del mapa ancho (MW): la tierra y el mar siguen hasta los bordes de la pantalla. Uso: FONDO() dentro de cada toma, después de MW.reset
['day','land','h','mask','pais','paisa'].forEach(q=>ld('G'+q,`crc_pacg_${q}.${q=='day'?'jpg':'png'}`,1));
const FONDO=(()=>{const a=MW.xy(72,70),b=MW.xy(-40,300),f=v=>({value:v});const u=Object.assign({},MW.U0,{d:f(null),n:f(null),l:f(null),h:f(null),mk:f(null),st:f(null),cp:f(null),ca:f(null),hk:f(1.6),isT:f(0),bx:f(new THREE.Vector4(a.x,b.x,a.z,b.z))});
 const g=new THREE.PlaneGeometry(b.x-a.x,b.z-a.z,700,450);g.translate((a.x+b.x)/2,-(a.z+b.z)/2,0);const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:u,vertexShader:MW.VS,fragmentShader:MW.FS}));m.rotation.x=-Math.PI/2;m.position.y=-.22;m.renderOrder=-3;MW.s.add(m);
 const A=MW.A.material;A.transparent=true;MW.A.renderOrder=-2;A.uniforms.isT.value=1;A.fragmentShader=A.fragmentShader.replace('smoothstep(0.,.10,','smoothstep(0.,.02,');A.needsUpdate=true;
 return ()=>{if(!u.d.value){u.d.value=TX.Gday;u.l.value=TX.Gland;u.h.value=TX.Gh;u.mk.value=TX.Gmask;u.cp.value=TX.Gpais;u.ca.value=TX.Gpaisa;}};})();
