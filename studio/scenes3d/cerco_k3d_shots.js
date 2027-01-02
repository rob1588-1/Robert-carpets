//CUTS=[0]
//PARTS=cerco_comun,cerco_modelos2,corea_misil,corea_geo,corea_comun,corea_obus
// ===== LA JUGADA DE KIM (2b) · los barcos con armas casi dejan de salir: 111 viajes -> 5 (22 barcos en el mapa -> 1) =====
const CV=new THREE.CatmullRomCurve3([[42.20,130.40],[41.72,130.95],[41.30,131.75],[41.38,132.75],[41.95,133.15],[42.62,132.62]].map(([a,b])=>KM.xy(a,b,.16)));
const LN=mkBeam(KM.s,CV,.10,0xbfe6ff,160);
const NS=22,FLT=(()=>{const S=mkBoxShip();S.rotation.y=0;S.updateMatrixWorld(true);const L=[];S.traverse(o=>{if(o.isMesh&&!(o.material.uniforms)&&!o.material.transparent)L.push(o);});const IM=L.map(o=>{const m=new THREE.InstancedMesh(o.geometry,o.material,NS);m.frustumCulled=false;KM.s.add(m);return m;});const A=new THREE.Matrix4(),B=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=V3(0,1,0);
 return t=>{for(let i=0;i<NS;i++){const r=Math.floor(i/2),sd=i%2?1:-1,u=clamp(.075+r*.083+t*.007,0,.995),p=CV.getPoint(u),d=CV.getTangent(u),n=V3(-d.z,0,d.x).normalize();const on=back1(clamp((t-.05-r*.07)/.35,0,1)),of=i==9?1:1-sm((t-1.5-(NS-i)*.055)/.35),k=Math.max(.0001,on*of)*.0082;q.setFromAxisAngle(Y,Math.atan2(-d.z,d.x));A.compose(V3(p.x+n.x*.74*sd,.10,p.z+n.z*.74*sd),q,V3(k,k*1.15,k*1.25));L.forEach((o,j)=>{B.multiplyMatrices(A,o.matrixWorld);IM[j].setMatrixAt(i,B);});}IM.forEach(m=>m.instanceMatrix.needsUpdate=true);};})();
// ---- delante del mapa: la fábrica rusa produce más proyectiles y usa drones
const OV=(()=>{const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xe6eeff,0x54483c,1.5));const k=new THREE.DirectionalLight(0xffe2bc,3.6);k.position.set(-10,14,16);s.add(k);const f=new THREE.DirectionalLight(0x9fc0ff,1.6);f.position.set(14,4,10);s.add(f);
 const dk=new THREE.Mesh(new THREE.PlaneGeometry(200,120),new THREE.MeshBasicMaterial({color:0x050a14,transparent:true,opacity:0,depthWrite:false,toneMapped:false}));dk.position.z=-14;dk.renderOrder=-5;s.add(dk);
 const SH=Array.from({length:13},(_,i)=>{const b=i<6,m=new THREE.Mesh(SHG,SHM);m.scale.setScalar(5.0);m.userData=[b?-11.6+i*1.95:-12.6+(i-6)*1.95,b?-3.4:-4.6,b?-1.9:0,i];s.add(m);return m;});
 const D=[[3.6,3.0,0,1.75],[9.6,4.4,-2,1.7],[7.4,-.9,1,2.1],[12.0,.6,-1,1.6]].map(([x,y,z,c],i)=>{const q=mkQuad();q.scale.setScalar(c*1.55);q.traverse(o=>{if(o.isMesh&&o.material.color&&o.material.metalness!=null&&o.material!==SHM){o.material=o.material.clone();o.material.color.set(0x414a54);o.material.envMap=ENV;o.material.envMapIntensity=1.1;}else if(o.material&&o.material.opacity<1)o.material.opacity=.34;});q.userData=[x,y,z,i];s.add(q);return q;});
 const cam=new THREE.PerspectiveCamera(36,W/H,.5,300);
 return {s,cam,go(t,a,b){dk.material.opacity=.58*sm((t-a+.15)/.5);SH.forEach(m=>{const [x,y,z,i]=m.userData,e=clamp((t-a-(i%7)*.055-(i>5?.12:0))/.42,0,1),q=1-Math.pow(1-e,3);m.visible=e>0;m.position.set(x,y-(1-q)*7,z);});D.forEach(m=>{const [x,y,z,i]=m.userData,e=clamp((t-b-i*.09)/.6,0,1),q=1-Math.pow(1-e,3);m.visible=e>0;m.position.set(x+(1-q)*9,y+(1-q)*3+.16*Math.sin(t*2.2+i*1.7),z);m.rotation.set(.16+.04*Math.sin(t*1.8+i),-.5+.08*Math.sin(t*1.1+i),.06*Math.sin(t*1.5+i)+(1-q)*.35);});look(cam,V3(lerp(-.5,.5,t/6.6),1.2,27),V3(0,.3,0),36);}};})();
const TA=3.85,TB=5.0;
const SHOTS=[t=>{kmGo(t,{});LN(0,sm((t+.1)/1.1),.55);FLT(t);const k=sm(t/6.6),c=KM.xy(42.0,131.55);look(KM.cam,V3(c.x+lerp(1.2,.4,k),lerp(25.5,24.5,k),c.z+lerp(17.5,16.5,k)),V3(c.x,0,c.z+.9),40);OV.go(t,TA,TB);return t>TA-.2?[[KM.s,KM.cam],[OV.s,OV.cam]]:[[KM.s,KM.cam]];}];
function labels(i,t){let o=DEFK;const a=1-clamp((t-TA+.3)/.3,0,1);
 if(a>0){const N=(n,la,lo,z)=>name(KM.xy(la,lo,1),n,t-.1,z,'#fff',KM.cam);let s=N('RUSIA',43.42,132.95,62)+N('CHINA',43.30,129.75,56)+N('COREA DEL NORTE',41.62,129.75,42);
  s+=(t<1.45?big('111 VIAJES HASTA 2025',960,965,t-.15,112):big('SOLO 5 EN 2026',960,965,t-1.5,128,'#ffd21a'))+big('BARCOS CON ARMAS HACIA RUSIA · CONTADOS POR SATÉLITE',960,1034,t-.35,44);o+=`<g opacity="${a}">${s}</g>`;}
 o+=big('RUSIA AHORA FABRICA MÁS',960,985,t>=TA&&t<TB-.05?t-TA:0,100)+big('…Y PELEA CON DRONES',960,985,t-TB,108,'#ffd21a');
 return o;}
