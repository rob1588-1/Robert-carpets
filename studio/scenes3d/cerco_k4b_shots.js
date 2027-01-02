//CUTS=[0,11.6]
//PARTS=cerco_comun,corea_misil,corea_emblemas,corea_maquina
// ===== LA MÁQUINA COMPLETA (2) · 0 cuatro piezas que encajan y el misil que sale · 1 la mitad del programa =====
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const TP=[2.1,3.5,5.1,6.8],TMS=9.3; // cuándo encaja cada pieza (se ajusta a la voz)
const hwG=tex(2048,2048,(g,w,h)=>{g.filter='brightness(4.9) blur(2.5px)';g.drawImage(hwT.image,0,0);g.filter='none';g.globalCompositeOperation='multiply';g.fillStyle='#ffb02a';g.fillRect(0,0,w,h);});
// ---- la nave con ocho misiles de pie
const HA=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x080a0d);s.fog=new THREE.Fog(0x1a222c,60,170);s.add(new THREE.HemisphereLight(0xc4d4f0,0x4a4038,1.9));
 const k=new THREE.DirectionalLight(0xffeeda,3.4);k.position.set(-20,30,30);s.add(k);const b=new THREE.DirectionalLight(0x7fa6ff,1.6);b.position.set(18,14,-30);s.add(b);
 const conT=tex(1024,1024,(g,w,h)=>{g.fillStyle='#59606a';g.fillRect(0,0,w,h);const q=rng(5);for(let i=0;i<420;i++){const x=q()*w,y=q()*h,z=40+q()*150,c=q()<.5?'18,22,28':'150,160,172';const gr=g.createRadialGradient(x,y,0,x,y,z);gr.addColorStop(0,`rgba(${c},${q()*.14})`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(x-z,y-z,2*z,2*z);}g.fillStyle='rgba(10,12,15,.6)';g.fillRect(0,0,w,5);g.fillRect(0,0,5,h);});conT.wrapS=conT.wrapT=THREE.RepeatWrapping;conT.repeat.set(14,7);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(200,100),new THREE.MeshStandardMaterial({map:conT,roughness:.5,metalness:.2,transparent:true,opacity:.80}));fl.rotation.x=-Math.PI/2;fl.renderOrder=2;s.add(fl);
 const wT=conT.clone();wT.repeat.set(10,2);wT.needsUpdate=true;const wl=new THREE.Mesh(new THREE.PlaneGeometry(200,60),new THREE.MeshStandardMaterial({map:wT,color:0xaab4c0,roughness:.9}));wl.position.set(0,30,-24);s.add(wl);
 const st=new THREE.MeshStandardMaterial({color:0x2a3038,roughness:.5,metalness:.7,envMap:ENV,envMapIntensity:.5});for(let i=-5;i<=5;i++)s.add(box(1.1,44,1.6,st,i*9,22,-23));for(const y of [13,26])s.add(box(100,.8,1.4,st,0,y,-22.6));
 const lT=new THREE.MeshBasicMaterial({color:0xe8f1ff,toneMapped:false});for(let i=-4;i<=4;i++){const l=box(4.6,.16,.5,lT,i*9,25.2,-21.6);s.add(l);}
 const goldM=new THREE.MeshStandardMaterial({map:hwG,color:0xffffff,roughness:.34,metalness:.85,envMap:ENV,envMapIntensity:1.0,emissive:0x5a2c00,emissiveIntensity:.35});
 const P=[];const mk=()=>{const G=new THREE.Group(),h=mkHwasong(ENV,1.0);h.position.y=13+1.4;h.rotation.y=1.55;G.add(h);G.add(cyl(1.7,2.1,1.3,st,0,.65,0,40));return G;};
 for(let i=0;i<8;i++){const x=(i-3.5)*6.3;const G=mk();G.position.set(x,0,0);s.add(G);const D=mk();D.position.set(x,0,0);D.scale.y=-1;s.add(D);let U=null;if(i<4){const pl=new THREE.Plane(V3(0,-1,0),0),pl2=new THREE.Plane(V3(0,1,0),0);const gm=goldM.clone(),gm2=goldM.clone();gm.clippingPlanes=[pl];gm2.clippingPlanes=[pl2];[[gm,1],[gm2,-1]].forEach(([mt,sg])=>{const h=mkHwasong(ENV,1);h.traverse(o=>{if(o.isMesh)o.material=mt;});const Q=new THREE.Group();h.position.y=14.4;h.scale.set(1.02,1.001,1.02);Q.add(h);Q.position.set(x,0,0);Q.scale.y=sg;s.add(Q);});const ring=new THREE.Mesh(new THREE.TorusGeometry(1.36,.07,10,60),new THREE.MeshBasicMaterial({color:0xfff0b8,toneMapped:false}));ring.rotation.x=Math.PI/2;ring.position.x=x;s.add(ring);U={pl,pl2,ring};}P.push({G,U,x});}
 const dg=['0','1','$','7','4','9','3','8'].map(c=>tex(64,64,(g,w,h)=>{g.font='bold 54px "JetBrains Mono"';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(c,32,34);}));
 const DG=Array.from({length:120},(_,i)=>{const r=rng(i*37+5);r();const m=new THREE.Sprite(new THREE.SpriteMaterial({map:dg[i%8],transparent:true,blending:add,depthWrite:false,toneMapped:false}));m.userData=[r(),r(),r(),i%4];s.add(m);return m;});
 for(const x of [-27,-9,9,27]){const q=new THREE.SpotLight(0xdce8ff,2600,70,.8,.9,1.6);q.position.set(x,27,-14);q.target.position.set(x,6,-24);s.add(q,q.target);}
 const gl=new THREE.PointLight(0xffb040,0,60,1.4);gl.position.set(-12,8,12);s.add(gl);const cam=new THREE.PerspectiveCamera(36,W/H,.5,400);
 return {s,cam,go(t){let on=0;P.forEach((p,i)=>{if(!p.U)return;const u=ease(clamp((t-1.5-i*.35)/1.5,0,1)),y=lerp(1.2,28,u);p.U.pl.constant=y;p.U.pl2.constant=y;p.U.ring.position.y=y;p.U.ring.visible=u>.01&&u<.9;on=Math.max(on,u);});gl.intensity=420*on;
  DG.forEach(m=>{const [a,b,c,k]=m.userData,e=(t-1.3-k*.35-a*1.5)/1.3;m.visible=e>0&&e<1;if(!m.visible)return;const an=b*6.283+e*2.6,q=2.0+c*.5;m.position.set(P[k].x+Math.cos(an)*q,1+e*24,Math.sin(an)*q);const z=.9+.5*c;m.scale.set(z,z,1);m.material.color.set(0xffc24a);m.material.opacity=Math.sin(e*3.14)*.9;});}};})();
R.localClippingEnabled=true;
const tz=(x,r)=>{r=r||.28;x=clamp(x,0,1);const v=1/(1-r);return x<r?v*x*x/(2*r):x>1-r?1-v*(1-x)*(1-x)/(2*r):v*(x-r/2);};
function look(c,a,b,f){c.position.copy(a);c.lookAt(b);c.fov=f||40;c.updateProjectionMatrix();c.updateMatrixWorld();}
const SHOTS=[
 t=>{MQ.go(t,TP,TMS);const u=tz(t/11.6);look(MQ.cam,V3(lerp(-2.4,1.4,u),lerp(1.2,-.6,u),lerp(37,38.5,u)),V3(lerp(-.5,.3,u),lerp(-.2,-.9,u),0),38);return [[MQ.s,MQ.cam]];},
 t=>{HA.go(t);const u=tz(t/7.2);look(HA.cam,V3(lerp(-4,3,u),lerp(3.2,4.6,u),lerp(47,49,u)),V3(0,lerp(13.0,12.6,u),0),37);return [[HA.s,HA.cam]];},
];
function labels(i,t){let o='';const B=(s,a,b,z,c)=>big(s,960,132,t<b?t-a:0,z||92,c);
 if(i==0)o+=B('LA MÁQUINA COMPLETA',.2,1.95)+B('LOS PIRATAS ROBAN',2.1,3.4)+B('LAS REDES CAMBIAN EL DINERO',3.5,5.0)+B('CHINA MANTIENE VIVO AL PAÍS',5.1,6.7)+B('RUSIA PAGÓ LAS ARMAS Y LO CUBRE',6.8,9.2)+B('¿Y QUÉ SALE AL FINAL?',9.3,10.4)+B('MISILES',10.45,99,128,'#ffd21a');
 if(i==1)o+=big('LA CASA BLANCA LLEGÓ A CALCULAR…',960,985,t<2.4?t-.15:0,88)+(t>2.55?big('LA MITAD DEL PROGRAMA',960,965,t-2.55,104,'#ffd21a')+txt('PAGADA CON ATAQUES INFORMÁTICOS · CÁLCULO DE 2023',960,1034,42,'#fff',fade(t-2.9)):'');
 return o;}
