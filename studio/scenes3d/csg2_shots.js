//CUTS=[0,3.4,6.6,10.6,14.0,18.4,21.4,25.0,29.4]
// ===== PARTE 2: disparar a lo que no ves · Aegis reparte · ESSM · señuelo =====
// ---------- SM-6 ----------
function mkSM6(){const G=new THREE.Group();const w=new THREE.MeshStandardMaterial({color:0xeef1f3,roughness:.4,metalness:.3,envMap:ENV,envMapIntensity:.7});const g=new THREE.MeshStandardMaterial({color:0x8d949a,roughness:.5,metalness:.4,envMap:ENV,envMapIntensity:.5});const dk=new THREE.MeshStandardMaterial({color:0x2a2e33,roughness:.5});
 const pr=[];const L=4.7;for(let i=0;i<=24;i++){const u=i/24;let r=.17;if(u>.8)r=.17*Math.sqrt(Math.max(0,1-Math.pow((u-.8)/.2,1.5)))+.01;pr.push(new THREE.Vector2(r,u*L));}
 const b=new THREE.Mesh(new THREE.LatheGeometry(pr,20),w);b.rotation.z=-Math.PI/2;G.add(b);const nz=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),dk);nz.position.x=4.7;G.add(nz);
 for(let k=0;k<4;k++){const h=new THREE.Group();h.rotation.x=k*Math.PI/2;const s=box(2.2,.03,.16,w,2.0,0,.24);h.add(s);const f=box(.5,.03,.5,w,.3,0,.42);h.add(f);G.add(h);}
 const bo=cyl(.27,.27,1.9,g,-.95,0,0,20);bo.rotation.z=Math.PI/2;G.add(bo);for(let k=0;k<4;k++){const h=new THREE.Group();h.rotation.x=k*Math.PI/2+Math.PI/4;h.add(box(.6,.03,.55,g,-1.6,0,.52));G.add(h);}
 const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffb050,blending:add,transparent:true,depthWrite:false,toneMapped:false}));fl.position.x=-2.4;fl.scale.set(4,2,1);G.add(fl);
 const fl2=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffffff,blending:add,transparent:true,depthWrite:false,toneMapped:false}));fl2.position.x=-2.05;fl2.scale.set(1.2,1.2,1);G.add(fl2);
 // cono de radar propio (se enciende al final)
 const cone=new THREE.Mesh(new THREE.ConeGeometry(9,40,32,1,true),new THREE.MeshBasicMaterial({color:0x6dff9a,transparent:true,opacity:0,blending:add,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));cone.rotation.z=Math.PI/2;cone.position.x=4.7+20;G.add(cone);
 G.userData={fl,fl2,cone};return G;}
// ---------- ESSM (más corto y delgado) ----------
function mkESSM(){const G=new THREE.Group();const w=new THREE.MeshStandardMaterial({color:0xe6e9ec,roughness:.45,metalness:.3,envMap:ENV,envMapIntensity:.6});
 const pr=[];const L=3.7;for(let i=0;i<=20;i++){const u=i/20;let r=.13;if(u>.82)r=.13*Math.sqrt(Math.max(0,1-Math.pow((u-.82)/.18,1.5)))+.01;pr.push(new THREE.Vector2(r,u*L));}
 const b=new THREE.Mesh(new THREE.LatheGeometry(pr,16),w);b.rotation.z=-Math.PI/2;G.add(b);for(let k=0;k<4;k++){const h=new THREE.Group();h.rotation.x=k*Math.PI/2+Math.PI/4;h.add(box(.4,.02,.3,w,.25,0,.25));G.add(h);}
 const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffb050,blending:add,transparent:true,depthWrite:false,toneMapped:false}));fl.position.x=-.5;fl.scale.set(2.6,1.3,1);G.add(fl);G.userData={fl};return G;}
// ---------- señuelo Nulka ----------
function mkNulka(){const G=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:0x3a4a3a,roughness:.6,metalness:.3});G.add(cyl(.3,.3,1.8,m,0,0,0,12));const n=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,12),m);n.position.y=1.15;G.add(n);
 const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffb060,blending:add,transparent:true,depthWrite:false,toneMapped:false}));fl.position.y=-1.4;fl.scale.set(1.6,3.2,1);G.add(fl);
 const RG=[];for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,.035,8,64),new THREE.MeshBasicMaterial({color:0xff2fc0,transparent:true,depthWrite:false,toneMapped:false}));r.userData.w=true;RG.push(r);}const gw=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xff4fd0,transparent:true,depthWrite:false,toneMapped:false}));gw.scale.set(6,6,1);G.add(gw);G.userData={fl,RG};return G;}
// ---------- explosión ----------
function mkBoom(s){const core=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xfff0d0,blending:add,transparent:true,depthWrite:false,toneMapped:false}));const fire=[],smk=[];const r=rng(77);
 for(let i=0;i<14;i++){const f=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeT,color:0xff8a30,blending:add,transparent:true,depthWrite:false,toneMapped:false}));f.userData.d=V3(r()-.5,r()-.3,r()-.5).normalize().multiplyScalar(.5+r());s.add(f);fire.push(f);}
 for(let i=0;i<16;i++){const f=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeT,color:0x3a3632,transparent:true,depthWrite:false}));f.userData.d=V3(r()-.5,r()*.6,r()-.5).normalize().multiplyScalar(.4+r()*.8);s.add(f);smk.push(f);}
 s.add(core);const o={core,fire,smk,set(p,e,sc){sc=sc||1;const on=e>=0&&e<4;core.visible=fire[0].visible=on;[core,...fire,...smk].forEach(x=>x.visible=on);if(!on)return;
  const k=eo(clamp(e/.5,0,1));core.position.copy(p);const cs=sc*30*(1-clamp(e/.35,0,1))+.01;core.scale.set(cs,cs,1);
  fire.forEach((f,i)=>{f.position.copy(p).addScaledVector(f.userData.d,sc*9*k);const z=sc*(8+10*k);f.scale.set(z,z,1);f.material.opacity=clamp(1-e/1.1,0,1);});
  smk.forEach((f,i)=>{f.position.copy(p).addScaledVector(f.userData.d,sc*12*eo(clamp(e/2.5,0,1))).add(V3(0,e*2*sc,0));const z=sc*(9+16*eo(clamp(e/3,0,1)));f.scale.set(z,z,1);f.material.opacity=clamp((e-.15)/.4,0,1)*clamp(1-(e-1.5)/2.5,0,1)*.8;});}};return o;}
function mkSmoke(s,n,col){const A=[];for(let i=0;i<n;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeT,color:col||0xeef2f4,transparent:true,depthWrite:false,opacity:0}));sp.visible=false;s.add(sp);A.push(sp);}return A;}

// ---------- objetos de la parte 2 en el mar ----------
const P2=(()=>{const s=SEA.s;const sm=[];for(let i=0;i<6;i++){const m=mkSM6();m.visible=false;s.add(m);m.userData.tr=mkSmoke(s,60);sm.push(m);}
 const es=[];for(let i=0;i<4;i++){const m=mkESSM();m.visible=false;s.add(m);m.userData.tr=mkSmoke(s,30);es.push(m);}
 const nk=mkNulka();nk.scale.setScalar(2.2);nk.visible=false;s.add(nk);nk.userData.RG.forEach(r=>s.add(r));const B=[mkBoom(s),mkBoom(s),mkBoom(s)];const puff=mkSmoke(s,40);
 // tapa del lanzador vertical y tubo transparente con 4 ESSM
 const hatchM=new THREE.MeshStandardMaterial({color:0x7d858c,roughness:.6,metalness:.4});const hatch=new THREE.Group();const hp=box(1.6,.2,1.6,hatchM,.8,0,0);hatch.add(hp);s.add(hatch);
 const tube=new THREE.Mesh(new THREE.BoxGeometry(2.4,7,2.4),new THREE.MeshPhysicalMaterial({color:0x9fdcff,transparent:true,opacity:.22,roughness:.1,metalness:0,depthWrite:false,side:THREE.DoubleSide}));s.add(tube);
 const tubeE=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.4,7,2.4)),new THREE.LineBasicMaterial({color:0x7fe0ff}));s.add(tubeE);
 return {sm,es,nk,B,puff,hatch,tube,tubeE};})();
function hideP2(){P2.sm.forEach(m=>{m.visible=false;m.userData.tr.forEach(x=>x.visible=false);});P2.es.forEach(m=>{m.visible=false;m.userData.tr.forEach(x=>x.visible=false);});P2.nk.visible=false;P2.nk.userData.RG.forEach(r=>r.visible=false);P2.B.forEach(b=>b.set(V3(),-1));P2.puff.forEach(x=>x.visible=false);P2.hatch.visible=false;P2.tube.visible=false;P2.tubeE.visible=false;}
// trayectoria del SM-6: sale vertical y gira hacia la amenaza (noreste)
const THR=V3(.8,0,.6).normalize();
function sm6Curve(o){return new THREE.CubicBezierCurve3(o.clone(),o.clone().add(V3(0,700,0)),o.clone().addScaledVector(THR,2600).add(V3(0,1500,0)),o.clone().addScaledVector(THR,9000).add(V3(0,600,0)));}
function flyAlong(m,curve,u,du){const p=curve.getPoint(clamp(u,0,1));const q=curve.getPoint(clamp(u+.002,0,1));m.position.copy(p);m.quaternion.setFromUnitVectors(V3(1,0,0),q.clone().sub(p).normalize());m.visible=true;
 const T=m.userData.tr;T.forEach((sp,i)=>{const uu=u-i*du;if(uu<0){sp.visible=false;return;}sp.visible=true;sp.position.copy(curve.getPoint(uu));const k=i/T.length;const z=3+k*22;sp.scale.set(z,z,1);sp.material.opacity=.6*(1-k);});
 const f=1+.15*Math.sin(u*900);if(m.userData.fl)m.userData.fl.scale.set(4*f,2*f,1);}
function launchPuff(A,o,e,sc){A.forEach((sp,i)=>{if(e<0||e>4){sp.visible=false;return;}const a=i/A.length*Math.PI*2*3.1,r0=(i%5)*.3;sp.visible=true;const rr=sc*(3+r0*4)*eo(clamp(e/1.2,0,1))*(1+i%3*.3);sp.position.copy(o).add(V3(Math.cos(a)*rr,1+sc*(i%7)*.6*eo(clamp(e/1.5,0,1))+e*1.5,Math.sin(a)*rr));const z=sc*(4+7*eo(clamp(e/2,0,1)));sp.scale.set(z,z,1);sp.material.opacity=.42*clamp(1-(e-1)/3,0,1);});}

// ---------- tubo del lanzador vertical en corte (estudio oscuro) ----------
const CELL=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x05080d);s.add(new THREE.HemisphereLight(0xc8d8ea,0x101418,1.2));const k=new THREE.DirectionalLight(0xffffff,2.6);k.position.set(5,10,8);s.add(k);
 const gl=new THREE.Mesh(new THREE.BoxGeometry(2.4,7.4,2.4),new THREE.MeshPhysicalMaterial({color:0x9fdcff,transparent:true,opacity:.16,roughness:.05,depthWrite:false,side:THREE.DoubleSide}));gl.position.y=3.7;s.add(gl);
 const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.4,7.4,2.4)),new THREE.LineBasicMaterial({color:0x7fe0ff}));ed.position.y=3.7;s.add(ed);
 const dk=new THREE.Mesh(new THREE.BoxGeometry(9,.3,9),new THREE.MeshStandardMaterial({map:vlsT,roughness:.7}));dk.position.y=7.45;s.add(dk);const grid=new THREE.GridHelper(9,6,0x3a7090,0x1d3a4a);grid.position.y=7.62;s.add(grid);
 const E=[];for(let i=0;i<4;i++){const m=mkESSM();m.rotation.z=Math.PI/2;m.position.set([-.55,.55,-.55,.55][i],.4,[-.55,-.55,.55,.55][i]);m.userData.fl.visible=false;s.add(m);E.push(m);}
 const cam=new THREE.PerspectiveCamera(36,W/H,.1,200);
 return {s,cam,labels:[[V3(0,7.5,0),'TUBO DEL LANZADOR',-40,-200],[V3(.55,2.2,.55),'4 MISILES ESSM',60,160]],go(t){const a=lerp(.6,1.1,t/2);cam.position.set(Math.sin(a)*13,lerp(5,5.6,t/2),Math.cos(a)*13);cam.lookAt(0,3.6,0);cam.updateProjectionMatrix();}};})();

// ---------- mapa del golfo de Omán (lon 38..68, lat 42..20, Mercator): la flota frente a Irán ----------
ld('irD','crd_ir_day.jpg');ld('irB','crw_d_ir_bord.png');ld('irF','crw_d_ir_ir.png');
const GM=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x000000);lights(s);
 const L0=38,L1=68,A0=42,A1=20;const Wm=150,Hm=150*2940/3400;const my=l=>Math.log(Math.tan((90+l)*Math.PI/360));const m0=my(A1),m1=my(A0);
 const xy=(lat,lon,h)=>V3((lon-L0)/(L1-L0)*Wm-Wm/2,h||0,-((my(lat)-m0)/(m1-m0)*Hm-Hm/2));
 const mat=new THREE.ShaderMaterial({uniforms:{d:{value:null},b:{value:null},f:{value:null},k:{value:0}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D d,b,f;uniform float k;varying vec2 vU;void main(){vec3 a=texture2D(d,vU).rgb;float L=dot(a,vec3(.3,.59,.11));a=mix(vec3(.03,.13,.25)+a*.6,a,smoothstep(.05,.13,L));vec4 fl=texture2D(f,vU);a=mix(a,fl.rgb,fl.a*.30*k);vec4 bd=texture2D(b,vU);a=mix(a,vec3(1.),bd.a*.85);float e=smoothstep(0.,.04,vU.x)*smoothstep(1.,.96,vU.x)*smoothstep(0.,.04,vU.y)*smoothstep(1.,.96,vU.y);gl_FragColor=vec4(a*e,1.);}'});
 mat.toneMapped=false;const pl=new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),mat);pl.rotation.x=-Math.PI/2;s.add(pl);
 // la flota (barcos 3D a escala exagerada para que se vean sobre el mapa)
 const G0=xy(23.1,60.9,0);const SC=.014;const hd=2.5;
 const cv=mkCV();cv.scale.setScalar(SC);cv.position.copy(G0);cv.rotation.y=hd;s.add(cv);
 const off=[[3.6,-2.2],[3.4,2.6],[-3.4,-1.4]];const D=['112','117','108'].map((n,k)=>{const d=mkDDG(n);d.scale.setScalar(SC*1.25);d.position.copy(G0).add(V3(off[k][0],0,off[k][1]));d.rotation.y=hd;s.add(d);return d;});
 const wk=[cv,...D].map(o=>{const w=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:glowT,color:0xdff4ff,transparent:true,opacity:.55,depthWrite:false,toneMapped:false}));w.rotation.x=-Math.PI/2;w.rotation.z=hd;s.add(w);return [o,w];});
 // sitios de lanzamiento en la costa de Irán
 const LS=[[25.7,57.8],[27.15,56.4],[25.45,58.7],[26.3,57.2],[25.3,59.6],[25.6,58.2],[25.35,60.4],[26.9,56.9],[25.25,61.0]].map(([a,b])=>xy(a,b,.05));
 const cam=new THREE.PerspectiveCamera(40,W/H,.1,1000);
 function thr(k,T){const p0=LS[k];const tg=[cv,...D][k%3+1].position;const f=clamp(.06+T*.075+(k%3)*.01,0,1);return p0.clone().lerp(tg,f).setY(.05);}
 return {s,cam,xy,cv,D,LS,thr,go(t,T){if(!mat.uniforms.d.value&&TX.irD){mat.uniforms.d.value=TX.irD;mat.uniforms.b.value=TX.irB;mat.uniforms.f.value=TX.irF;}
  mat.uniforms.k.value=clamp((T-.3)/1,0,1);
  wk.forEach(([o,w],k)=>{const L=k?2.6:3.6;w.scale.set(L,.5,1);const bk=V3(-Math.cos(hd),0,Math.sin(hd));w.position.copy(o.position).addScaledVector(bk,L*.55).setY(.02);});
  const u=T/7.4;cam.position.copy(xy(lerp(18.2,18.8,u),lerp(61.0,60.9,u),lerp(46,41,u)));cam.lookAt(xy(lerp(24.2,24.2,u),lerp(60.2,60.2,u),0));cam.fov=40;cam.updateProjectionMatrix();}};})();
window.FASTS={1:1,3:1};
const SHOTS=[
 // 0: se abre la tapa y sale el SM-6 del destructor
 t=>{SEA.place(t+140);SEA.hideM();SEA.e2.visible=false;hideP2();const d=SEA.D[0];d.updateMatrixWorld();const o=d.localToWorld(V3(44,8,2));
  P2.hatch.visible=true;P2.hatch.position.copy(d.localToWorld(V3(42.8,8.1,2)));P2.hatch.rotation.set(0,0,clamp(t/.4,0,1)*1.9);
  const te=t-.55;const m=P2.sm[0];if(te>0){const y=.5*55*te*te+6*te;m.position.copy(o).add(V3(0,y,0));m.quaternion.setFromUnitVectors(V3(1,0,0),V3(0,1,0));m.visible=true;const f=1+.2*Math.sin(t*60);m.userData.fl.scale.set(5*f,2.4*f,1);
   m.userData.tr.forEach((sp,i)=>{const yy=y-i*1.6;if(yy<0){sp.visible=false;return;}sp.visible=true;sp.position.copy(o).add(V3(Math.sin(i*1.7)*.5,yy,Math.cos(i*1.3)*.5));const z=2.5+i*.25;sp.scale.set(z,z,1);sp.material.opacity=.7*(1-i/60);});}
  launchPuff(P2.puff,o,te,1);const u=t/3.4;
  look(SEA.cam,d.localToWorld(V3(lerp(78,72,u),lerp(26,30,u),lerp(-58,-64,u))),o.clone().add(V3(0,lerp(4,40,ease(u)),0)),44);return [[SEA.s,SEA.cam]];},
 // 1: el SM-6 sube y gira hacia el horizonte
 t=>{SEA.place(t+150);SEA.hideM();SEA.e2.visible=false;hideP2();const d=SEA.D[0];d.updateMatrixWorld();const o=d.localToWorld(V3(44,8,2));const C=sm6Curve(o);const u=.03+t*.028;flyAlong(P2.sm[0],C,u,.0016);
  const p=P2.sm[0].position.clone();const q=C.getPoint(u+.01);const fw=q.clone().sub(p).normalize();
  look(SEA.cam,p.clone().addScaledVector(fw,-30).add(V3(-14,6,-10)),p.clone().addScaledVector(fw,30),40);return [[SEA.s,SEA.cam]];},
 // 2: corte de la Tierra: dispara a lo que no ve, guiado por el avión
 t=>{const C=CUR;const h=12,h2=150;C.ddg.visible=true;const P0=C.at(0,h);const t1=C.tangent(h);C.setBeam(C.B1,P0,t1.T,420,1,.04);C.B1.g.visible=true;C.BZ1.visible=true;C.BZ1.material.opacity=.16;
  const E=C.at(.03,h2);C.e2.visible=true;C.e2.position.copy(E);C.e2.rotation.set(0,0,0);animE2(C.e2,t);const t2=C.tangent(h2);C.B2.g.visible=true;C.setBeam(C.B2,E.clone(),C.at(t2.th+.03,0),700,1,-.1);
  C.M.forEach((m,i)=>{m.visible=i<2;const a=.56+i*.05-t*.012;m.position.copy(C.at(a,3));m.rotation.z=Math.PI-a;});
  if(!C.icp){C.icp=mkSM6();C.icp.scale.setScalar(5);C.s.add(C.icp);C.icT=mkTrail(C.s,40);}const k=ease(clamp((t-.3)/3.4,0,1));const a=lerp(.0,.5,k),hh=lerp(14,6,k)+Math.sin(k*Math.PI)*70;const p=C.at(a,hh);C.icp.position.copy(p);C.icp.visible=true;
  const p2=C.at(a+.01,lerp(14,6,k+.01)+Math.sin((k+.01)*Math.PI)*70);C.icp.rotation.z=Math.atan2(p2.y-p.y,p2.x-p.x);C.icp.userData.cone.material.opacity=0;C.icp.userData.fl.scale.set(4,2,1);
  const pts=[];for(let i=0;i<40;i++){const kk=k-i*.012;if(kk<0)break;pts.push(C.at(lerp(0,.5,kk),lerp(14,6,kk)+Math.sin(kk*Math.PI)*70).setZ(-1));}setTrail(C.icT,pts,4,1.5);C.icT.forEach(sp=>sp.material.opacity*=.7);C.ipos=p;
  look(C.cam,V3(115,-20,1440),V3(115,-20,0),30);return [[C.s,C.cam]];},
 // 3: cerca del blanco: enciende su propio radar y lo destruye
 t=>{SEA.place(t+170);SEA.e2.visible=false;hideP2();const dir=V3(-.8,0,-.6).normalize();const org=V3(14000,0,11000);SEA.swarm(org,dir,t*260,t,260);SEA.MS.forEach((m,i)=>{if(i!=4){m.visible=false;m.userData.trail.forEach(x=>x.visible=false);}});
  const tg=SEA.MS[4];const ti=2.1;const pT=tg.position.clone();const pI=pT.clone().addScaledVector(dir,260*(ti-t)).setY(5);
  const m=P2.sm[1];const from=pI.clone().add(V3(-700,260,-520));const k=clamp(t/ti,0,1);const p=from.clone().lerp(pI,k);const hit=t>=ti;
  if(!hit){m.position.copy(p);m.quaternion.setFromUnitVectors(V3(1,0,0),pI.clone().sub(from).normalize());m.visible=true;m.userData.cone.material.opacity=.22*clamp((t-.5)/.3,0,1)*(.8+.2*Math.sin(t*30));
   m.userData.tr.forEach((sp,i)=>{const kk=k-i*.012;if(kk<0){sp.visible=false;return;}sp.visible=true;sp.position.copy(from.clone().lerp(pI,kk));const z=2+i*.35;sp.scale.set(z,z,1);sp.material.opacity=.5*(1-i/60);});}
  else{m.visible=false;m.userData.tr.forEach(x=>x.visible=false);tg.visible=false;tg.userData.trail.forEach(x=>x.visible=false);P2.B[0].set(pI,t-ti,1.2);}
  const ln=pI.clone().sub(from).normalize();const sd=ln.clone().cross(V3(0,1,0)).normalize();const cp=from.clone().lerp(pI,Math.min(k,.93));look(SEA.cam,cp.clone().addScaledVector(ln,-28).addScaledVector(sd,9).add(V3(0,5,0)),hit?pI:pT,40);return [[SEA.s,SEA.cam]];},
 // 4: vista táctica: el Aegis sigue cada amenaza y reparte los blancos
 t=>{GM.go(t,t);return [[GM.s,GM.cam]];},
 // 5: salen los interceptores, uno para cada blanco
 t=>{GM.go(t,t+4.4);return [[GM.s,GM.cam]];},
 // 6: segunda capa: tubo en corte con 4 ESSM, y luego salen del barco
 t=>{if(t<2.0){CELL.go(t);return [[CELL.s,CELL.cam]];}const tt=t-2.0;SEA.place(t+200);SEA.hideM();SEA.e2.visible=false;hideP2();const d=SEA.D[1];d.updateMatrixWorld();const o=d.localToWorld(V3(-47,12.6,0));
  P2.hatch.visible=true;P2.hatch.position.copy(d.localToWorld(V3(-47.8,12.7,0)));P2.hatch.quaternion.copy(d.quaternion);P2.hatch.rotateZ(1.9);
  P2.es.forEach((m,i)=>{const off=V3([-.5,.5,-.5,.5][i],0,[-.5,-.5,.5,.5][i]).applyQuaternion(d.quaternion);const te=tt-.1-i*.3;let y=-1;if(te>0)y=.5*70*te*te+8*te;
   m.position.copy(o).add(off).add(V3(Math.sin(i*2)*te*te*4,y,Math.cos(i*2)*te*te*4));m.quaternion.setFromUnitVectors(V3(1,0,0),V3(Math.sin(i*2)*.08,1,Math.cos(i*2)*.08).normalize());m.visible=te>0;m.userData.fl.visible=te>0;
   m.userData.tr.forEach((sp,k)=>{const yy=y-k*1.4;if(te<=0||yy<0){sp.visible=false;return;}sp.visible=true;sp.position.copy(o).add(off).add(V3(0,yy,0));const z=1.6+k*.3;sp.scale.set(z,z,1);sp.material.opacity=.55*(1-k/30);});});
  launchPuff(P2.puff,o,tt,.6);look(SEA.cam,d.localToWorld(V3(-20,32,-62)),o.clone().add(V3(0,lerp(4,30,ease(clamp(tt/1.4,0,1))),0)),46);return [[SEA.s,SEA.cam]];},
 // 7: señuelo que imita la señal del barco y engaña al último misil
 t=>{SEA.place(t+210);SEA.hideM();SEA.e2.visible=false;hideP2();const d=SEA.D[2];d.updateMatrixWorld();const o=d.localToWorld(V3(10,12,-9));
  const nk=P2.nk;const te=t-.3;nk.visible=te>0;const side=V3(0,0,-1).applyQuaternion(d.quaternion);
  const np=o.clone().add(V3(0,Math.min(30,te*40),0)).addScaledVector(side,Math.max(0,te-.4)*16);nk.position.copy(np);nk.rotation.set(0,0,0);nk.userData.fl.scale.set(1.6,3.2*(1+.2*Math.sin(t*50)),1);
  nk.userData.RG.forEach((r,i)=>{const f=((t*.8+i/4)%1);r.visible=nk.visible&&te>.8;r.position.copy(np);r.scale.setScalar(4+f*70);r.material.opacity=(1-f)*.9;r.lookAt(SEA.cam.position);});
  // misil enemigo que se desvía hacia el señuelo y cae al agua
  const m=SEA.MS[0];m.visible=true;const A=d.localToWorld(V3(900,5,-700)),Bp=np.clone().addScaledVector(side,60).setY(0);const k=clamp((t-1.2)/2.4,0,1);
  const ship=d.localToWorld(V3(0,8,0));const aim=ship.clone().lerp(Bp,eo(clamp((k-.25)/.5,0,1)));const p=A.clone().lerp(aim,k);p.y=lerp(5,1,clamp((k-.85)/.15,0,1));m.position.copy(p);m.quaternion.setFromUnitVectors(V3(1,0,0),aim.clone().sub(A).setY(0).normalize());m.userData.trail.forEach(x=>x.visible=false);
  if(k>=1){m.visible=false;P2.B[1].set(Bp.clone().setY(2),t-3.6,1.5);}
  const u=t/4.4;look(SEA.cam,d.localToWorld(V3(lerp(-40,-30,u),lerp(40,38,u),lerp(-250,-235,u))),d.localToWorld(V3(20,24,-40)),44);return [[SEA.s,SEA.cam]];},
];
function MO_(i){return 0;}
// ---------- textos ----------
const TOPS={0:['EL DESTRUCTOR DISPARA','SIN VER TODAVÍA AL ENEMIGO',.2],1:['MISIL SM-6','SALE HACIA EL HORIZONTE',.3],2:['GUIADO POR EL AVIÓN','EL HAWKEYE LE DICE DÓNDE IR',.3],3:['ENCIENDE SU RADAR','Y BUSCA EL BLANCO SOLO',.3],4:['RADAR AEGIS','SIGUE CADA AMENAZA Y REPARTE LOS BLANCOS',.3],5:['1 MISIL = 1 BLANCO','NO GASTA DOS EN EL MISMO',.2],6:['SEGUNDA CAPA','4 MISILES EN UN SOLO TUBO',.3],7:['SEÑUELOS','IMITAN LA SEÑAL DE UN BARCO',.3]};
// amenazas para la vista táctica (posiciones respecto al grupo)
const TH=[];{const r=rng(41);for(let i=0;i<9;i++){const a=.25+i*.13+(r()-.5)*.05;TH.push({a,R:2900+r()*700,ship:i%3});}}
function thPos(g,k,t){const T=TH[k];const R=T.R-t*120;return g.clone().add(V3(Math.cos(T.a)*R,0,Math.sin(T.a)*R));}
const COL=['#46e0ff','#ffd21a','#7dffb0'];
function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);
 if(i==0){const d=SEA.D[0];const [x,y]=proj(d.localToWorld(V3(44,8,2)),SEA.cam);o+=tag(x,y,'LANZADOR VERTICAL',lt-.2,-40,170,'#7fd8ff');}
 if(i==2){const C=CUR;const [ex,ey]=proj(C.e2.position,C.cam);const [ix,iy]=proj(C.ipos,C.cam);const e=clamp((lt-.6)/.4,0,1);
  if(e>0){o+=`<line x1="${ex}" y1="${ey}" x2="${ix}" y2="${iy}" stroke="#46e0ff" stroke-width="5" stroke-dasharray="16 12" opacity="${e}"/>`;for(let j=0;j<3;j++){const f=(lt*1.2+j/3)%1;o+=`<circle cx="${lerp(ex,ix,f)}" cy="${lerp(ey,iy,f)}" r="10" fill="#bff6ff" opacity="${e}"/>`;}}
  const [sx,sy]=proj(C.at(0,12),C.cam);o+=tag(sx,sy,'SU RADAR AÚN NO LO VE',lt-.9,30,-230,'#58d8ff');
  const [mx,my]=proj(C.M[0].position,C.cam);o+=chip(Math.min(mx,880),my+110,'BLANCO',lt-1.4,'#ff4a3a');}
 if(i==3){const m=P2.sm[1];if(m.visible){const tg=SEA.MS[4];const [x,y,z]=proj(tg.position,SEA.cam);const e=lt-.8;if(e>0&&z<1)o+=`<g opacity="${clamp(e/.2,0,1)}"><rect x="${x-60}" y="${y-60}" width="120" height="120" fill="none" stroke="#ff4a3a" stroke-width="6"/><text x="${x}" y="${y-80}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#ff4a3a">BLANCO FIJADO</text></g>`;}}
 if(i==4||i==5){const c=GM.cam;const T=i==4?lt:lt+4.4;const gt=(a,b,txt,sz,e,col)=>{if(e<=0)return '';const [x,y]=proj(GM.xy(a,b,0),c);return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz}" fill="${col||'#fff'}" opacity="${clamp(e/.3,0,1)}" filter="url(#sh)" letter-spacing="3">${txt}</text>`;};
  o+=gt(25.95,61.6,'IRÁN',96,T-.2);o+=gt(22.1,59.0,'OMÁN',60,T-.4);o+=gt(24.0,58.9,'GOLFO DE OMÁN',36,T-.6,'#bfe6ff');o+=gt(26.75,56.0,'ORMUZ',32,T-.7,'#bfe6ff');o+=gt(24.4,54.6,'EMIRATOS',34,T-.6);
  const sh=GM.D.map(d=>proj(d.position,c));const names=['DDG 112','DDG 117','DDG 108'];
  sh.forEach(([x,y],k)=>{o+=chip(x,y+70,names[k],i==4?lt-.3-k*.15:1,COL[k]);});const [cx,cy]=proj(GM.cv.position,c);o+=chip(cx,cy+80,'PORTAAVIONES',i==4?lt-.2:1,'#ffffff');
  TH.forEach((h,k)=>{const p=GM.thr(k,T);const [x,y]=proj(p,c);const e=i==4?lt-.4-k*.08:1;if(e<=0)return;
   // cada amenaza: rombo rojo con número y la estela de su ruta
   const p0=GM.LS[k];const [x0,y0]=proj(p0,c);const dead=i==5&&lt>1.3+(k%3)*.25+k*.04;
   if(!dead)o+=`<line x1="${x0}" y1="${y0}" x2="${x}" y2="${y}" stroke="#ff4a3a" stroke-width="3" opacity=".6"/><path d="M${x-20} ${y} L${x} ${y-20} L${x+20} ${y} L${x} ${y+20} Z" fill="rgba(255,60,40,.35)" stroke="#ff4a3a" stroke-width="4"/><text x="${x+26}" y="${y-14}" font-family="Oswald" font-weight="700" font-size="32" fill="#ff8a7a">${k+1}</text>`;
   // asignación
   const ea=i==4?clamp((lt-1.6-k*.18)/.4,0,1):1;const [sx,sy]=sh[h.ship];if(ea>0&&!dead){const xe=lerp(sx,x,ea),ye=lerp(sy,y,ea);o+=`<line x1="${sx}" y1="${sy}" x2="${xe}" y2="${ye}" stroke="${COL[h.ship]}" stroke-width="4" stroke-dasharray="12 9" opacity=".9"/>`;}
   if(i==5){const f=clamp((lt-.2-(k%3)*.25-k*.04)/1.1,0,1);if(f>0&&!dead)o+=`<circle cx="${lerp(sx,x,f)}" cy="${lerp(sy,y,f)}" r="9" fill="#fff"/><circle cx="${lerp(sx,x,f)}" cy="${lerp(sy,y,f)}" r="20" fill="${COL[h.ship]}" opacity=".35"/>`;
    const de=lt-1.3-(k%3)*.25-k*.04;if(de>0&&de<.8)o+=`<circle cx="${x}" cy="${y}" r="${20+de*90}" fill="rgba(255,190,80,${.6*(1-de/.8)})"/><circle cx="${x}" cy="${y}" r="${10+de*40}" fill="rgba(255,255,230,${1-de/.8})"/>`;}});
  if(i==4){const e=lt-3.1;if(e>0)o+=`<g opacity="${clamp(e/.3,0,1)}"><rect x="140" y="440" width="800" height="150" rx="16" fill="rgba(0,0,0,.75)" stroke="#ffd21a" stroke-width="4"/><text x="540" y="505" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="48" fill="#fff">BLANCOS 1·4·7 → DDG 112</text><text x="540" y="565" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="48" fill="#ffd21a">BLANCOS 2·5·8 → DDG 117</text></g>`;}}
 if(i==6&&lt<2){CELL.labels.forEach((L,k)=>{const [x,y]=proj(L[0],CELL.cam);o+=tag(x,y,L[1],lt-.3-k*.3,L[2],L[3],'#7fd8ff');});}
 if(i==7){const nk=P2.nk;if(nk.visible){const [x,y]=proj(nk.position,SEA.cam);o+=tag(x,y,'SEÑUELO NULKA',lt-.8,40,-170,'#ff7ae0');}const d=SEA.D[2];const [sx,sy]=proj(d.localToWorld(V3(0,20,0)),SEA.cam);o+=chip(sx,sy-120,'BARCO REAL',lt-1.6,'#7fd8ff');
  if(lt>2.4&&lt<3.6&&SEA.MS[0].visible){const [mx,my]=proj(SEA.MS[0].position,SEA.cam);o+=chip(mx,my-70,'¡ENGAÑADO!',lt-2.4,'#ff4a3a');}}
 return o;}
