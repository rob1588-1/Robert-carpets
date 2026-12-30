// ===== La Habana 3D: el ataque del 28-dic-2026 (4 F-35, almacenes del astillero de Casablanca) =====
MAT.ram=new THREE.MeshStandardMaterial({color:0x9aa3ad,roughness:.5,metalness:.35,map:tex(1024,1024,(g,w,h)=>{g.fillStyle='#b9c0c7';g.fillRect(0,0,w,h);const r=rng(11);for(let i=0;i<9000;i++){g.fillStyle=r()<.5?`rgba(0,0,0,${r()*.06})`:`rgba(255,255,255,${r()*.06})`;g.fillRect(r()*w,r()*h,2+r()*8,1+r()*3);}g.strokeStyle='rgba(30,36,44,.55)';g.lineWidth=2;for(let i=0;i<46;i++){const x=r()*w,y=r()*h,l=40+r()*170;g.beginPath();g.moveTo(x,y);if(r()<.5){g.lineTo(x+l,y);if(r()<.6)g.lineTo(x+l,y+l*.5);}else g.lineTo(x,y+l);g.stroke();}})});MAT.ram.map.wrapS=MAT.ram.map.wrapT=THREE.RepeatWrapping;
MAT.ramD=new THREE.MeshStandardMaterial({color:0x5d666f,roughness:.55,metalness:.4});MAT.cano=new THREE.MeshStandardMaterial({color:0x6a5526,roughness:.08,metalness:.9,envMap:ENV,envMapIntensity:1.6});
// F-35 visto con detalle (15,7 m de largo, +x adelante)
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
const JT=[0,1,2,3].map(()=>{const j=mkF35();j.scale.setScalar(.045);CC.sc.add(j);return j;});
// bombas guiadas
const BM=[...Array(8)].map(()=>{const G=new THREE.Group();const pr=[];for(let i=0;i<=14;i++){const u=i/14;pr.push(new THREE.Vector2(.2*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(u-.45)/.56,3))),u*3.4));}const b=new THREE.Mesh(new THREE.LatheGeometry(pr,14),MAT.ramD);b.position.y=-1.7;b.rotation.x=0;G.add(b);for(let k=0;k<4;k++){const f=new THREE.Mesh(new THREE.BoxGeometry(.7,.55,.03),MAT.ram);f.position.y=1.6;f.rotation.y=k*Math.PI/2;f.translateX(.3);G.add(f);}G.scale.setScalar(.085);G.visible=false;CC.sc.add(G);return G;});
// almacenes, gruas y muelles del astillero
const roofT=tex(256,256,(g,w,h)=>{g.fillStyle='#8d9096';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){g.fillStyle=x%16?'#7d8087':'#9da1a8';g.fillRect(x,0,4,h);}const r=rng(4);for(let i=0;i<60;i++){g.fillStyle=`rgba(110,60,30,${r()*.35})`;g.fillRect(r()*w,r()*h,6+r()*22,10+r()*60);}});
const wallM=new THREE.MeshStandardMaterial({color:0x8a8782,roughness:.9}),roofM=new THREE.MeshStandardMaterial({map:roofT,roughness:.75,metalness:.2}),ruinM=new THREE.MeshStandardMaterial({color:0x2a211c,roughness:1});
const SH=CCS.shed.map(([x,z,w,d],i)=>{const G=new THREE.Group(),y=CC.hAt(x,z);G.position.set(x,y,z);const n=Math.max(2,Math.round((w>d?w:d)/.42)),al=w>=d;G.add(box(w*.94,.13,d*.94,wallM,0,.065,0));
 for(let k=0;k<n;k++){const L=(al?w:d)*.94/n,Q=(al?d:w)*.94;const s=new THREE.Shape();s.moveTo(-L/2,0);s.lineTo(0,.075);s.lineTo(L/2,0);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:Q,bevelEnabled:false});const u=g.attributes.uv;for(let q=0;q<u.count;q++)u.setXY(q,u.getX(q)*2.5,u.getY(q)*2.5);g.translate(0,.13,-Q/2);const m=new THREE.Mesh(g,roofM);const c=((k+.5)/n-.5)*(al?w:d)*.94;if(al)m.position.x=c;else{m.position.z=c;m.rotation.y=Math.PI/2;}G.add(m);}
 for(let k=0;k<5;k++){const l=glowS(0xffd8a0,.13);l.position.set((k/4-.5)*w,.12,d*.49);G.add(l);}
 CC.sc.add(G);const ru=new THREE.Group();ru.position.copy(G.position);ru.add(box(w*.94,.03,d*.94,ruinM,0,.015,0));for(let k=0;k<9;k++){const b=box(al?.02:w*.9,.012,al?d*.9:.02,ruinM,al?((k+.5)/9-.5)*w*.9:0,.05+.02*(k%3),al?0:((k+.5)/9-.5)*d*.9);b.rotation.x=.08*(k%3-1);ru.add(b);}const r=rng(20+i);for(let k=0;k<7;k++){const l=glowS(0xff6a1c,.16);l.position.set((r()-.5)*w*.8,.06,(r()-.5)*d*.8);ru.add(l);}for(let k=0;k<60;k++){const b=box(.02+r()*.09,.01+r()*.05,.02+r()*.07,ruinM,(r()-.5)*w*.9,.03,(r()-.5)*d*.9);b.rotation.set(r()*.6,r()*3,r()*.6);ru.add(b);}ru.visible=false;CC.sc.add(ru);return {G,ru,p:V3(x,y+.08,z),w,d};});
const crM=new THREE.MeshStandardMaterial({color:0x8f7434,roughness:.6});[[7.35,-3.7,.3],[9.05,-3.3,-.5],[6.05,-3.2,.9]].forEach(([x,z,a])=>{const G=new THREE.Group();G.add(box(.05,.62,.05,crM,0,.31,0));const j=box(.95,.028,.028,crM,.28,.6,0);G.add(j);G.add(box(.2,.05,.05,crM,-.16,.6,0));G.add(box(.012,.3,.012,crM,.62,.45,0));G.add(box(.16,.05,.16,crM,0,.03,0));const l=glowS(0xff3030,.12);l.position.set(0,.66,0);G.add(l);G.position.set(x,.05,z);G.rotation.y=a;G.scale.setScalar(.62);CC.sc.add(G);});
// explosion: destello, bola de fuego, chispas, onda en el suelo y columna de humo
function mkEx(seed){const r=rng(seed),S=CC.sc,mk=(m,c,bl)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:m,color:c,blending:bl?add:THREE.NormalBlending,transparent:true,depthWrite:false,toneMapped:false,rotation:r()*6.28}));s.visible=false;S.add(s);return s;};
 const core=mk(glowT,0xfff0cc,1),halo=mk(glowT,0xff7a20,1);const fire=[...Array(26)].map((_,i)=>{const f=mk(smokeT,[0xffb050,0xff7a22,0xf24808][i%3],1);f.userData={d:V3(r()-.5,r()*.8,r()-.5).normalize().multiplyScalar(.35+r()*.8),s:.5+r()*.9};return f;});
 const smk=[...Array(34)].map((_,i)=>{const f=mk(smokeT,0x2c2927);f.userData={d:V3(r()-.5,r()*.4,r()-.5),s:.6+r()*.8,ph:i/34};return f;});
 const spk=[...Array(26)].map(()=>{const f=mk(glowT,0xffc060,1);f.userData={d:V3(r()-.5,.35+r()*1.1,r()-.5).normalize().multiplyScalar(1.1+r()*1.9)};return f;});
 const ring=new THREE.Mesh(new THREE.RingGeometry(.95,1,80),new THREE.MeshBasicMaterial({color:0xffe0b0,transparent:true,blending:add,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));ring.rotation.x=-Math.PI/2;ring.visible=false;S.add(ring);
 return {set(p,e,k,t){const on=e>0;[core,halo,...fire,...smk,...spk,ring].forEach(o=>o.visible=on);if(!on)return 0;const fl=.85+.15*Math.sin(t*23+seed)*Math.sin(t*11+seed*2);
  core.position.copy(p).add(V3(0,.12*k,0));let s=k*3.6*(1-clamp(e/.22,0,1))+.001;core.scale.set(s,s,1);
  halo.position.copy(p).add(V3(0,.25*k,0));s=k*(2.4+1.4*Math.exp(-e*2))*fl;halo.scale.set(s,s,1);halo.material.opacity=.25*Math.exp(-e*.8)+.20;
  const g=eo(clamp(e/.7,0,1));fire.forEach((f,i)=>{const u=f.userData,burn=i<14;const lp=burn?((t*.9+i/14)%1):0;const late=E(e,.6,.8);const q=p.clone().addScaledVector(u.d,k*.62*g*(1-late*.45)).add(V3(0,k*(.2*g+(burn?late*lp*.55:e*.3)),0));f.position.copy(q);const z=k*u.s*(.35+.75*g)*(burn?1-late*(.35+.35*lp):1);f.scale.set(z,z,1);f.material.opacity=burn?lr(.40,.34*(1-lp),late):.42*clamp(1-e/1.0,0,1);f.visible=f.material.opacity>.01;});
  smk.forEach((f,i)=>{const u=f.userData;const age=(t*.16+u.ph)%1,hmax=k*(.5+3.4*eo(clamp(e/5,0,1)));const h=age*hmax;f.position.copy(p).add(V3(u.d.x*k*(.4+age*1.2)+h*.42,h+.15*k,u.d.z*k*(.4+age*1.2)+h*.12));const z=k*u.s*(.55+1.5*age);f.scale.set(z,z,1);f.material.opacity=clamp((e-.25)/.6,0,1)*.62*Math.min(1,age*9)*(1-age);const w=clamp(1-age*3.2,0,1);f.material.color.setRGB(.09+.42*w*fl,.085+.15*w*fl,.09+.04*w);});
  spk.forEach(f=>{const u=f.userData;f.position.copy(p).addScaledVector(u.d,k*e*1.25).add(V3(0,-k*e*e*1.1,0));const z=k*.09;f.scale.set(z,z,1);f.material.opacity=clamp(1-e/1.1,0,1);f.visible=e<1.1;});
  ring.position.copy(p).setY(p.y+.03);const rr=k*(.3+3.2*eo(clamp(e/.7,0,1)));ring.scale.set(rr,rr,1);ring.material.opacity=.24*clamp(1-e/.7,0,1);ring.visible=e<.7;return Math.exp(-e*3)*.8+.42*fl;}};}
const EX=[0,1,2,3].map(i=>mkEx(31+i*7));
const HIT=[.62,.86,1.10,1.34]; // segundos despues de empezar la toma del astillero
function setHits(e,t){let I=0;SH.forEach((h,i)=>{const x=e-HIT[i];h.G.visible=x<.05;h.ru.visible=x>=.05;const v=EX[i].set(h.p,x,.50+.14*(i%2),t);CC.spot.value[Math.min(i,2)].set(h.p.x,h.p.z,1.9);I=Math.max(I,v);});CC.spI.value=I*1.15;}
function noJets(){JT.forEach(j=>j.visible=false);}function noBombs(){BM.forEach(b=>b.visible=false);}
function setJet(i,x,y,z,ry,bank,t){const j=JT[i];j.visible=true;j.position.set(x,y+Math.sin(t*1.7+i)*.012,z);j.rotation.set(0,ry,0);j.rotateX(bank+Math.sin(t*1.3+i*2)*.02);j.userData.fl.scale.y=.85+.25*Math.sin(t*40+i);j.userData.g1.material.opacity=.8+.2*Math.sin(t*31+i);}
function rHav(t,near){CC.tt.value=t;CC.sky.position.copy(cam.position);CC.RL.forEach((s,i)=>s.material.opacity=.25+.75*Math.pow(.5+.5*Math.sin(t*3+i),2));CC.HL.forEach(h=>h.visible=false);cam.near=near||.05;cam.far=1500;cam.updateProjectionMatrix();R.render(CC.sc,cam);}
// A: cuatro F-35 en formacion hacia La Habana
function hvA(t,d){const u=t/d;setHits(-1,t);noBombs();CC.fk.value=.000055;const z=-46+u*4.2,x=1.5,y=6.2;[[0,-.05,.8],[-.56,.02,0],[.56,.04,0],[1.12,.12,-.75]].forEach(([a,b,c],i)=>setJet(i,x+a,y+b,z+c,-Math.PI/2,0,t));
 cam.fov=46;cam.position.set(x+lr(.18,.28,u),y+lr(1.45,1.2,u),z-lr(5.1,4.6,u));cam.lookAt(x+.26,y-.10,z+1.5);rHav(t);}
// B: el astillero de Casablanca, visto desde la bahia; caen las bombas
function hvB(t,d){const u=t/d;noJets();CC.fk.value=.00009;setHits(t,t);
 BM.forEach((b,i)=>{const h=SH[i%4],t1=HIT[i%4]+(i>3?.05:0),q=(t-(t1-.55))/.55;b.visible=q>0&&q<1;if(!b.visible)return;const o=V3(i>3?.2:-.2,0,i>3?.1:-.1);const a=h.p.clone().add(o).add(V3(1.2,4.4,-1.6)),c=h.p.clone().add(o);b.position.lerpVectors(a,c,q);b.quaternion.setFromUnitVectors(V3(0,-1,0),c.clone().sub(a).normalize());});
 const sk=t>HIT[0]?Math.exp(-(t-HIT[0])*1.6)*.022:0;cam.fov=46;cam.position.set(lr(8.6,8.2,ease(u)),lr(3.6,3.3,ease(u)),lr(2.6,1.7,ease(u)));cam.lookAt(7.6+Math.sin(t*47)*sk,.75+Math.sin(t*53)*sk,-5.1);rHav(t);}
// C: giro lento sobre la bahia con la ciudad iluminada y el incendio
function hvC(t,d){const u=ease(t/d*.9+.05);noJets();noBombs();CC.fk.value=.00005;setHits(2.7+t,2.7+t);const a=lr(2.05,1.60,u),r=lr(13.5,11.2,u);cam.fov=46;cam.position.set(7.3+Math.cos(a)*r,lr(6.6,5.4,u),-5+Math.sin(a)*r);cam.lookAt(6.9,1.1,-5);rHav(t);}
const CUTS=[0,1.5,4.2,9];const SHOTS=[t=>hvA(t,1.5),t=>hvB(t,2.7),t=>hvC(t,3.8)];
function shotAt(t){let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1])i++;return [i,t-CUTS[i]];}
const ov=document.getElementById('ov');
function labels(i,lt){let o='';if(i==0)o+=lab(540,1500,'4 CAZAS F-35',lt-.05,64,'#ffd21a');
 if(i==1){const q=proj(V3(7.6,1.25,-5));o+=lab(clamp(q[0],330,750),clamp(q[1]-330,560,1100),'ASTILLERO DE CASABLANCA',lt-.05,46);}
 if(i==2){const a=proj(V3(-3.5,.5,-1.5));if(a[2]<1)o+=lab(clamp(a[0],210,870),clamp(a[1],700,1330),'LA HABANA',lt-.2,44);}
 return o;}
function render(t){const [i,lt]=shotAt(t);SHOTS[i](lt);AX.clearRect(0,0,W,H);AX.drawImage(R.domElement,0,0,W,H);ov.innerHTML=labels(i,lt);}
(function wait(){if(pend>0||!document.fonts){setTimeout(wait,60);return;}document.fonts.load('800 64px Montserrat').then(()=>document.fonts.ready).then(()=>{render(0);window.READY=true;});})();
