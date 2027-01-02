// ===== mecanismo de engranajes de acero que encajan uno a uno (MQ) =====
// mkGear(N,m,esp,mat) = engranaje con dientes, huecos y biseles; radio de paso = N*m/2
function mkGear(N,m,dep,mat,holes){const Rp=N*m/2,Ro=Rp+m*.92,Ri=Rp-m*1.12,S=new THREE.Shape(),st=Math.PI*2/N;
 for(let i=0;i<N;i++){const a=i*st;[[Ri,-.50],[Ri,-.335],[Rp,-.235],[Ro,-.115],[Ro,.115],[Rp,.235],[Ri,.335]].forEach(([r,q],j)=>{const b=a+q*st;S[i==0&&j==0?'moveTo':'lineTo'](Math.cos(b)*r,Math.sin(b)*r);});}S.closePath();
 const r0=Ri*.50,r1=Ri*.80;for(let k=0;k<holes;k++){const a0=k/holes*Math.PI*2+.13,a1=(k+1)/holes*Math.PI*2-.13,H1=new THREE.Path();H1.absarc(0,0,r1,a0,a1,false);H1.absarc(0,0,r0,a1,a0,true);H1.closePath();S.holes.push(H1);}
 const g=new THREE.ExtrudeGeometry(S,{depth:dep,bevelEnabled:true,bevelThickness:.09,bevelSize:.07,bevelSegments:2,curveSegments:22});g.translate(0,0,-dep/2);const o=new THREE.Mesh(g,mat);o.castShadow=o.receiveShadow=true;o.userData={N,Rp,Ri};return o;}
const MQ=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x07090c);s.add(new THREE.HemisphereLight(0xaec4e6,0x3a2a1c,.95));
 const k=new THREE.SpotLight(0xfff0d8,6800,140,.62,.7,1.7);k.position.set(-16,24,38);k.target.position.set(1,-1,0);k.castShadow=true;k.shadow.mapSize.set(2048,2048);k.shadow.camera.near=15;k.shadow.camera.far=90;k.shadow.radius=6;k.shadow.bias=-.0008;s.add(k,k.target);const f=new THREE.DirectionalLight(0x88aaff,.9);f.position.set(26,-6,18);s.add(f);
 const r=rng(91);
 const plT=tex(2048,1024,(g,w,h)=>{g.fillStyle='#59636c';g.fillRect(0,0,w,h);const q=rng(5);for(let i=0;i<500;i++){const x=q()*w,y=q()*h,z=40+q()*180,c=q()<.5?'20,26,32':'150,165,178';const gr=g.createRadialGradient(x,y,0,x,y,z);gr.addColorStop(0,`rgba(${c},${q()*.13})`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(x-z,y-z,2*z,2*z);}
  for(let i=0;i<46;i++){const x=q()*w,y=q()*h*.8,L=60+q()*260;const gr=g.createLinearGradient(0,y,0,y+L);gr.addColorStop(0,'rgba(104,58,26,.34)');gr.addColorStop(1,'rgba(104,58,26,0)');g.fillStyle=gr;g.fillRect(x,y,4+q()*12,L);}
  for(let x=0;x<w;x+=341.3){g.fillStyle='rgba(8,10,12,.75)';g.fillRect(x-3,0,6,h);g.fillStyle='rgba(220,230,240,.22)';g.fillRect(x+3,0,3,h);}g.fillStyle='rgba(8,10,12,.75)';g.fillRect(0,h/2-3,w,6);g.fillStyle='rgba(220,230,240,.22)';g.fillRect(0,h/2+3,w,3);});
 const wall=new THREE.Mesh(new THREE.PlaneGeometry(72,36),new THREE.MeshStandardMaterial({map:plT,roughness:.62,metalness:.55,envMap:ENV,envMapIntensity:.35}));wall.position.z=-5;wall.receiveShadow=true;s.add(wall);
 const riv=new THREE.InstancedMesh(new THREE.SphereGeometry(.17,14,8),new THREE.MeshStandardMaterial({color:0x9aa4ad,roughness:.35,metalness:.9,envMap:ENV,envMapIntensity:.6}),6*2*34);{const M=new THREE.Matrix4();let n=0;for(let c=0;c<6;c++)for(const d of [-.45,.45])for(let j=0;j<34;j++){M.makeTranslation(-36+(c+.0)*12+d,-17.5+j*1.06,-4.95);riv.setMatrixAt(n++,M);}}riv.castShadow=true;s.add(riv);
 const M=(c,ro,me,e)=>new THREE.MeshStandardMaterial({color:c,roughness:ro,metalness:me,envMap:ENV,envMapIntensity:e==null?.75:e});
 const steel=M(0xaab4bd,.30,.95,.85),gun=M(0x525c68,.34,.95,.95),brass=M(0xc9953c,.28,1,1.0),brassD=M(0x6e4f20,.5,1,.6),red=M(0xb3141a,.34,.55,.7),blue=M(0x1746a8,.34,.55,.8),dk=M(0x22272d,.5,.8,.5);
 const m=.46,GX=[{N:26,mat:gun,x:-14.2,y:1.9},{N:22,mat:brass,a:-.50},{N:26,mat:red,a:.50},{N:22,mat:blue,a:-.50}];const G=[];let th=null;
 GX.forEach((q,i)=>{const o=mkGear(q.N,m,1.5,q.mat,i%2?5:6),A=new THREE.Group();let x=q.x,y=q.y;if(i){const p=G[i-1],D=p.o.userData.Rp+o.userData.Rp+.03;x=p.x+Math.cos(q.a)*D;y=p.y+Math.sin(q.a)*D;}
  A.position.set(x,y,0);A.add(o);const Ri=o.userData.Ri;const ring=new THREE.Mesh(new THREE.TorusGeometry(Ri*.89,.09,12,90),i==1?steel:brass);ring.position.z=.84;ring.castShadow=true;o.add(ring);for(let j=0;j<(i%2?5:6);j++){const a=j/(i%2?5:6)*Math.PI*2,b=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.3,6),steel);b.rotation.x=Math.PI/2;b.position.set(Math.cos(a)*Ri*.645,Math.sin(a)*Ri*.645,.92);b.castShadow=true;o.add(b);}
  const er=Ri*.47;const cap=new THREE.Mesh(new THREE.CylinderGeometry(er,er,.9,72),[i==1?steel:brass,dk,dk]);cap.rotation.x=Math.PI/2;cap.position.z=.95;cap.castShadow=true;A.add(cap);const rim=new THREE.Mesh(new THREE.TorusGeometry(er,.14,14,80),i==1?steel:brass);rim.position.z=1.42;A.add(rim);const fc=new THREE.Mesh(new THREE.CircleGeometry(er-.02,72),new THREE.MeshBasicMaterial({map:EMB[i],color:0xe2e2e2,toneMapped:false}));fc.position.z=1.43;A.add(fc);
  const ax=cyl(.62,.62,5.6,steel,x,y,-2.6,32);ax.rotation.x=Math.PI/2;ax.castShadow=true;s.add(ax);const fl=cyl(1.5,1.7,.5,gun,x,y,-4.7,40);fl.rotation.x=Math.PI/2;fl.castShadow=true;s.add(fl);s.add(A);G.push({A,o,x,y,N:q.N,a:q.a});});
 // engranajes del fondo (siempre quietos hasta que arranca la máquina)
 const BG=[[-7.2,8.2,16,brassD],[-1.4,7.0,14,gun],[11.2,7.9,18,brassD],[20.6,6.4,16,gun],[-20.6,-6.4,16,brassD],[-10.8,-6.6,13,gun],[2.6,-7.0,14,brassD],[20.9,-7.4,14,brassD]].map(([x,y,N,mt],i)=>{const o=mkGear(N,.44,.7,mt,5);o.position.set(x,y,-3.3);s.add(o);const c=cyl(.7,.7,1.4,steel,x,y,-3.1,28);c.rotation.x=Math.PI/2;c.castShadow=true;s.add(c);return {o,w:(i%2?1:-1)*26/N};});
 // tubos
 for(const [y,x0,x1,q] of [[11.1,-36,36,.55],[9.9,-36,36,.32]]){const p=cyl(q,q,x1-x0,y>11?gun:brassD,(x0+x1)/2,y,-3.9,24);p.rotation.z=Math.PI/2;p.castShadow=true;s.add(p);}
 // riel y misil
 const rail=box(80,.5,2.2,dk,0,-10.05,4.6);rail.receiveShadow=true;s.add(rail);for(let i=0;i<40;i++){const q=cyl(.28,.28,2.0,steel,-29+i*1.5,-9.62,4.6,16);q.rotation.x=Math.PI/2;s.add(q);}
 const MS=new THREE.Group(),hw=mkHwasong(ENV,1.05);hw.rotation.y=1.55;const tl=new THREE.Group();tl.add(hw);tl.rotation.z=-Math.PI/2;MS.add(tl);MS.traverse(q=>{if(q.isMesh)q.castShadow=true;});s.add(MS);
 const GL=puffs(s,G.length,1),lamp=new THREE.PointLight(0xffb860,0,34,1.5);s.add(lamp);
 const cam=new THREE.PerspectiveCamera(38,W/H,.5,300);
 return {s,cam,G,T:null,go(t,T,tm){ // T = momentos en que encaja cada pieza; tm = cuándo entra el misil
  const q=Math.max(0,t-T[0]),w=.62,a0=-(q<.8?w*q*q/1.6:w*(q-.4));let a=a0;G.forEach((g,i)=>{if(i){const p=G[i-1],ph=g.a;const pA=(ph-p.r)*p.N/(2*Math.PI),pB=.5-pA;g.r=ph+Math.PI-pB*2*Math.PI/g.N;}else g.r=a0;g.o.rotation.z=g.r;
   const e=clamp((t-T[i]+.62)/.62,0,1),z=(1-Math.pow(e,2.2))*17;g.A.position.z=z;g.A.visible=t>T[i]-.62;const h=clamp((t-T[i])/.12,0,1)*(1-clamp((t-T[i]-.12)/.75,0,1));const m=GL[i];m.visible=h>.01;m.position.set(g.x,g.y,2.4);m.scale.setScalar(15);m.material.color.set(0xffc070);m.material.opacity=h*.42;if(t>=T[i]-.1)lamp.position.set(g.x,g.y-1,9);});
  lamp.intensity=150*clamp((t-T[0]+.1)/.4,0,1)*(1-clamp((t-tm)/1,0,1));BG.forEach(b=>{b.o.rotation.z=a0*b.w;});
  const u=eo(clamp((t-tm)/2.6,0,1));MS.visible=t>tm;MS.position.set(lerp(-42,-.5,u),-8.25,4.6);}};})();
