// ================= COREA 60 s: piezas nuevas (se unen con sarmat30 en tools_mk_corea.py) =================
function mkStreams2(n,len,r0,top){const G=new THREE.Group();const rs=rng(91);const L=[];
 for(let i=0;i<n;i++){const a0=rs()*Math.PI*2,tw=(rs()-.5)*2.4,rr=r0+rs()*.8;const pts=[];for(let k=0;k<=40;k++){const u=k/40;const a=a0+tw*u;pts.push(new THREE.Vector3(Math.cos(a)*(rr+u*u*1.1),top-u*len,Math.sin(a)*(rr+u*u*1.1)));}
  const tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,.03+rs()*.035,6,false),new THREE.MeshBasicMaterial({map:strT.clone(),transparent:true,depthWrite:false,blending:add,opacity:.6,color:0xe8f0ff}));
  tb.material.map.needsUpdate=true;tb.material.map.wrapS=THREE.RepeatWrapping;tb.userData={ph:rs(),sp:.8+rs()*.8};G.add(tb);L.push(tb);}
 G.userData.L=L;return G;}
function placeTip(m,tip,back){m.updateMatrixWorld();const d=new THREE.Vector3(0,1,0).applyQuaternion(m.quaternion);m.position.copy(tip).addScaledVector(d,-(m.userData.L/2-(back||0)));}
function fixLatheUV(g,y0,y1){const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,(p.getY(i)-y0)/(y1-y0));uv.needsUpdate=true;}
// ---------- Hwasong-20 (26 m x 2,4 m, casco casi negro con letras blancas) ----------
function drawFlagKP(g,x,y,w,h){g.fillStyle='#024fa2';g.fillRect(x,y,w,h);g.fillStyle='#fff';g.fillRect(x,y+h*.167,w,h*.666);g.fillStyle='#ed1c27';g.fillRect(x,y+h*.2,w,h*.6);g.fillStyle='#fff';g.beginPath();g.arc(x+w*.35,y+h*.5,h*.24,0,7);g.fill();
 g.fillStyle='#ed1c27';g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?h*.09:h*.22;g.lineTo(x+w*.35+Math.cos(a)*r,y+h*.5+Math.sin(a)*r);}g.closePath();g.fill();}
const hwT=tex(2048,2048,(g,w,h)=>{g.fillStyle='#202427';g.fillRect(0,0,w,h);const r=rng(12);
 for(let i=0;i<50000;i++){g.fillStyle=r()<.5?`rgba(0,0,0,${.05+r()*.07})`:`rgba(255,255,255,${.015+r()*.03})`;g.fillRect(r()*w,r()*h,1+r()*3,1+r()*70);}
 g.strokeStyle='rgba(5,6,7,.85)';g.lineWidth=4;[.36,.66,.86].forEach(f=>{g.beginPath();g.moveTo(0,h*(1-f));g.lineTo(w,h*(1-f));g.stroke();});
 for(let i=0;i<8;i++){g.beginPath();g.moveTo(i*w/8,0);g.lineTo(i*w/8,h);g.strokeStyle='rgba(6,7,8,.5)';g.lineWidth=2;g.stroke();}
 for(let i=0;i<40;i++){const x=r()*w,y=r()*h,a=24+r()*70,b=18+r()*50;g.strokeStyle='rgba(8,9,10,.9)';g.lineWidth=2;g.strokeRect(x,y,a,b);}
 g.save();g.translate(w*.25,h*.52);g.rotate(-Math.PI/2);g.fillStyle='rgba(242,242,238,.95)';g.font='bold 150px "WenQuanYi Zen Hei"';g.textAlign='center';g.textBaseline='middle';g.fillText('화성포-20',0,0);g.restore();
 g.save();g.translate(w*.25,h*.18);g.rotate(-Math.PI/2);drawFlagKP(g,-90,-60,180,120);g.restore();
 g.save();g.translate(w*.75,h*.52);g.rotate(-Math.PI/2);g.fillStyle='rgba(242,242,238,.9)';g.font='bold 110px "WenQuanYi Zen Hei"';g.textAlign='center';g.textBaseline='middle';g.fillText('화성포-20',0,0);g.restore();});
function mkHwasong(env,eI){eI=eI||1;const G0=new THREE.Group(),G=new THREE.Group();const L=26,Rr=1.2,Lb=L*.84;G.position.y=-L/2;G0.add(G);
 const body=new THREE.MeshPhysicalMaterial({color:0xffffff,map:hwT,metalness:.55,roughness:.42,clearcoat:.4,clearcoatRoughness:.3,envMap:env,envMapIntensity:1.1*eI});
 const noseMat=new THREE.MeshPhysicalMaterial({color:0x1c1f22,metalness:.6,roughness:.3,clearcoat:.8,envMap:env,envMapIntensity:1.2*eI,transparent:true});
 const band=new THREE.MeshPhysicalMaterial({color:0x3a3f45,metalness:.9,roughness:.35,envMap:env,envMapIntensity:eI});
 const prof=[new THREE.Vector2(0,.15),new THREE.Vector2(Rr*.97,.15)];for(let k=0;k<=40;k++)prof.push(new THREE.Vector2(Rr,.4+k/40*(Lb-.4)));
 const lg=new THREE.LatheGeometry(prof,96);fixLatheUV(lg,0,Lb);G.add(new THREE.Mesh(lg,body));
 const np=[];const Ln=L-Lb;for(let i=0;i<=40;i++){const u=i/40;const rr=Rr*Math.pow(Math.max(0,1-Math.pow(u,2.2)),.62);np.push(new THREE.Vector2(Math.max(rr,.05),Lb+u*Ln));}
 G.add(new THREE.Mesh(new THREE.LatheGeometry(np,96),noseMat));
 [.36,.66].forEach(f=>{const b=new THREE.Mesh(new THREE.TorusGeometry(Rr*1.005,.04,8,96),band);b.rotation.x=Math.PI/2;b.position.y=L*.84*f/0.84*0.84;G.add(b);});
 const noz=new THREE.Mesh(new THREE.CylinderGeometry(.85,1.05,.9,48,1,true),new THREE.MeshStandardMaterial({color:0x15171a,metalness:.9,roughness:.45,side:THREE.DoubleSide,envMap:env}));noz.position.y=-.2;G.add(noz);
 const WH=new THREE.Group();const whM=new THREE.MeshPhysicalMaterial({color:0xd9a441,metalness:1,roughness:.28,clearcoat:.6,envMap:env,envMapIntensity:1.6*eI,emissive:0x2a1600});
 const busM=new THREE.MeshStandardMaterial({color:0x8a8f96,metalness:.8,roughness:.4,envMap:env});
 const bus=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.05,.5,40),busM);bus.position.y=Lb+.05;WH.add(bus);
 for(let i=0;i<3;i++){const a=i/3*Math.PI*2;const c=new THREE.Mesh(new THREE.ConeGeometry(.36,1.7,32),whM);c.position.set(Math.cos(a)*.52,Lb+1.15,Math.sin(a)*.52);WH.add(c);}
 WH.visible=false;G.add(WH);
 G0.userData={noseMat,L,WH};return G0;}
// ---------- interceptor GBI (17 m, gris claro) ----------
function mkGBI(env){const G0=new THREE.Group(),G=new THREE.Group();const L=17,Rr=.64;G.position.y=-L/2;G0.add(G);
 const bT=tex(512,1024,(g,w,h)=>{g.fillStyle='#d9dce0';g.fillRect(0,0,w,h);g.fillStyle='#2a2d31';g.fillRect(0,h*.52,w,h*.05);g.fillRect(0,h*.2,w,h*.04);const r=rng(3);for(let i=0;i<4000;i++){g.fillStyle=`rgba(0,0,0,${r()*.06})`;g.fillRect(r()*w,r()*h,1,1+r()*30);}g.fillStyle='#1a1c20';g.font='bold 60px sans-serif';g.save();g.translate(w*.3,h*.75);g.rotate(-Math.PI/2);g.fillText('U.S.',0,0);g.restore();});
 const m=new THREE.MeshStandardMaterial({map:bT,metalness:.2,roughness:.45,envMap:env});
 const prof=[new THREE.Vector2(0,.1),new THREE.Vector2(Rr,.1)];for(let k=0;k<=20;k++)prof.push(new THREE.Vector2(k/20<.55?Rr:Rr*.82,.3+k/20*L*.74));
 for(let i=0;i<=20;i++){const u=i/20;prof.push(new THREE.Vector2(Math.max(.03,Rr*.82*(1-u*u)),L*.74+.3+u*L*.24));}
 const lg=new THREE.LatheGeometry(prof,48);fixLatheUV(lg,0,L);G.add(new THREE.Mesh(lg,m));
 const noz=new THREE.Mesh(new THREE.CylinderGeometry(.45,.6,.6,32,1,true),new THREE.MeshStandardMaterial({color:0x222,metalness:.8,roughness:.4,side:THREE.DoubleSide}));noz.position.y=-.1;G.add(noz);
 G0.userData={L};return G0;}
// llama de motor
const flameT=tex(64,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.12,'rgba(255,240,190,1)');gr.addColorStop(.4,'rgba(255,170,70,.8)');gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);const g2=g.createLinearGradient(0,0,w,0);g2.addColorStop(0,'rgba(0,0,0,1)');g2.addColorStop(.5,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=g2;g.fillRect(0,0,w,h);});
function mkPlume(sc){const P=new THREE.Group();const m1=new THREE.MeshBasicMaterial({map:flameT,transparent:true,blending:add,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});
 for(let i=0;i<3;i++){const pl=new THREE.Mesh(new THREE.PlaneGeometry(2.4*sc,14*sc),m1);pl.position.y=-7*sc;pl.rotation.y=i*Math.PI/3;pl.rotation.z=Math.PI;P.add(pl);}
 const core=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xfff2c8,blending:add,transparent:true,depthWrite:false,toneMapped:false}));core.scale.set(5*sc,5*sc,1);P.add(core);
 const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xff9a40,blending:add,transparent:true,depthWrite:false,toneMapped:false,opacity:.6}));halo.scale.set(14*sc,14*sc,1);halo.position.y=-2*sc;P.add(halo);P.userData={core,halo,sc};return P;}
function animPlume(P,t){const f=1+.18*Math.sin(t*90)+.1*Math.sin(t*37);P.scale.set(1,f,1);const sc=P.userData.sc;P.userData.core.scale.set(5*sc*f,5*sc*f,1);}
// bocanadas de humo (ruido fractal)
function vnoise(seed){const r=rng(seed),N=64,g=[];for(let i=0;i<N*N;i++)g.push(r());const f=x=>x*x*(3-2*x);return (x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;const a=(i,j)=>g[((j&63)*N+(i&63))];const u=f(xf),v=f(yf);return lerp(lerp(a(xi,yi),a(xi+1,yi),u),lerp(a(xi,yi+1),a(xi+1,yi+1),u),v);};}
function puffT(seed){return tex(128,128,(g,w,h)=>{const n=vnoise(seed);const im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(x-w/2)/(w/2),dy=(y-h/2)/(h/2),d=Math.sqrt(dx*dx+dy*dy);
 let v=0,a=1,fq=3;for(let o=0;o<5;o++){v+=n(x/w*fq+o*7,y/h*fq+o*3)*a;a*=.5;fq*=2;}v/=1.9;const al=clamp((1-d)*1.6-.1,0,1)*clamp(v*1.6-.25,0,1);const sh=clamp(.55+.45*(v-.3)-dy*.25,0,1);const k=(y*w+x)*4;im.data[k]=im.data[k+1]=im.data[k+2]=255*sh;im.data[k+3]=255*al;}g.putImageData(im,0,0);});}
const PT=[puffT(3),puffT(17),puffT(41)];
// ---------- mundo de nubes oscuras con el Hwasong ----------
const CL=(()=>{const s=new THREE.Scene();s.background=tex(4,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0b0d10');gr.addColorStop(.5,'#22262d');gr.addColorStop(1,'#3a3f47');g.fillStyle=gr;g.fillRect(0,0,w,h);});
 s.fog=new THREE.Fog(0x2a2e35,300,2600);
 s.add(new THREE.HemisphereLight(0xdfe6f0,0x2a2d33,1.4));const k=new THREE.DirectionalLight(0xffffff,3.4);k.position.set(-40,80,60);s.add(k);const rim=new THREE.DirectionalLight(0xbcd0ff,2.0);rim.position.set(40,-10,-60);s.add(rim);
 const dir=new THREE.Vector3(1,.03,0).normalize(),V=210;const pos=t=>new THREE.Vector3(0,0,0).addScaledVector(dir,V*t);
 const m=mkHwasong(ENV_CL,1.3);s.add(m);const st=mkStreams2(16,28,1.2,13);m.add(st);const plC=mkPlume(1.3);plC.position.y=-13.3;m.add(plC);
 const clouds=[];const r=rng(5);
 for(let i=0;i<480;i++){const k=Math.floor(r()*10);const zz=r()<.05?20+r()*60:-(60+Math.pow(r(),.7)*2200);const far=zz<-500||zz>0;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,color:new THREE.Color().setHSL(.6,.05,.55+r()*.35)}));sp.userData={k,far};
  const sz=(zz>0?60+r()*90:120+r()*520)*(1+Math.max(0,-zz)/1400);sp.scale.set(sz,sz,1);sp.position.set(-500+r()*3000,(r()<.5?-1:1)*(r()*380)+(-40+r()*60)-sz*.15,zz);
  if(zz>0&&Math.abs(sp.position.y)<sz*.25)sp.position.y+=(sp.position.y<0?-1:1)*sz*.35;s.add(sp);clouds.push(sp);}
 function setTex(){clouds.forEach(sp=>{if(!sp.material.map){sp.material.map=TX[(sp.userData.far?'cb':'c')+sp.userData.k];sp.material.needsUpdate=true;}});}
 return {s,m,st,pos,dir,go(t){setTex();const p=pos(t);m.position.copy(p).add(new THREE.Vector3(Math.sin(t*53)*.03,Math.sin(t*41)*.04,0));m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);m.rotateY(t*.5+2.2);animStreams(st,t);animPlume(plC,t);}};})();
const CAM=new THREE.PerspectiveCamera(30,W/H,.5,8000);
const EV1=mkEarthView('sa',-30,-10,-14,10,0xcddbea,0x0a1838);EV1.mat.uniforms.hs.value=4;
const EVS=mkEarthView('sa',-30,-10,-14,10,0x9fc0ea,0x000000);EVS.mat.uniforms.hs.value=9;EVS.sky.material.fragmentShader=EVS.sky.material.fragmentShader.replace('vec3 mid=vec3(.32,.5,.76)','vec3 mid=vec3(.05,.1,.22)');EVS.sky.material.needsUpdate=true;
// misil sobre la Tierra (pasada de primer plano)
const MS=(()=>{const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xcfe0ff,0xdfe8f2,1.0));const k=new THREE.DirectionalLight(0xfff6ea,3.6);k.position.set(-30,50,40);s.add(k);const b=new THREE.DirectionalLight(0xa8c8ff,1.6);b.position.set(10,-40,10);s.add(b);
 const m=mkHwasong(ENV_SKY,1.2);s.add(m);const st=mkStreams2(14,26,1.2,13);m.add(st);const pl=mkPlume(1.4);pl.position.y=-13.3;m.add(pl);
 const SM=[];for(let i=0;i<70;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[i%3],transparent:true,depthWrite:false,color:0xf2f2f4}));s.add(sp);SM.push(sp);}
 const cam=new THREE.PerspectiveCamera(32,W/H,.5,3000);
 return {s,m,st,pl,SM,cam};})();
// ---------- lanzador de 11 ejes (camuflaje en manchas, cabina cuadrada, llantas grandes, erector) ----------
const camoT=tex(1024,512,(g,w,h)=>{g.fillStyle='#3c4630';g.fillRect(0,0,w,h);const r=rng(77);const C=['#252d1c','#56603f','#1b2114','#6c7258','#323c26'];
 for(let i=0;i<45;i++){g.fillStyle=C[i%5];g.globalAlpha=.8;g.beginPath();const x=r()*w,y=r()*h,rx=70+r()*160,ry=40+r()*90;for(let k=0;k<=14;k++){const a=k/14*Math.PI*2,q=.65+.35*Math.sin(a*3+i);g.lineTo(x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q);}g.fill();}
 g.globalAlpha=1;for(let i=0;i<5000;i++){g.fillStyle=`rgba(0,0,0,${r()*.06})`;g.fillRect(r()*w,r()*h,1+r()*3,1+r()*14);}});
const panT=tex(512,256,(g,w,h)=>{g.drawImage(camoT.image,0,0,w,h);g.strokeStyle='rgba(15,18,12,.8)';g.lineWidth=3;g.strokeRect(5,5,w-10,h-10);g.beginPath();g.moveTo(w/2,5);g.lineTo(w/2,h-5);g.stroke();
 g.fillStyle='rgba(20,24,16,.9)';for(let i=0;i<16;i++){[12,h-12].forEach(y=>{g.beginPath();g.arc(12+i*(w-24)/15,y,3.2,0,7);g.fill();});}g.fillStyle='rgba(30,30,26,.8)';g.fillRect(w*.42,h*.45,w*.06,h*.08);g.fillRect(w*.92,h*.45,w*.06,h*.08);});
function mkTEL(env){const T=new THREE.Group();const cm=new THREE.MeshStandardMaterial({map:camoT,roughness:.7,metalness:.2,envMap:env,envMapIntensity:.4}),pm=new THREE.MeshStandardMaterial({map:panT,roughness:.68,metalness:.2,envMap:env,envMapIntensity:.4});
 const dk=new THREE.MeshStandardMaterial({color:0x1b1f17,roughness:.75,metalness:.35}),stl=new THREE.MeshStandardMaterial({color:0x3a3f36,roughness:.5,metalness:.6,envMap:env});
 const tire=new THREE.MeshStandardMaterial({color:0x111111,roughness:.95}),glass=new THREE.MeshPhysicalMaterial({color:0x0a1218,metalness:.2,roughness:.05,clearcoat:1,envMap:env,envMapIntensity:1.5});
 const box=(w,h,d,x,y,z,m,p)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m||cm);o.position.set(x,y,z);(p||T).add(o);return o;};
 box(33,1.0,2.4,-.5,1.75,0,dk);box(30,.3,3.6,-2,2.35,0,cm);
 // cajones laterales con remaches (dos filas)
 for(let i=0;i<6;i++)for(const z of [1.86,-1.86]){box(3.9,1.4,.12,-14+i*4.6,3.05,z,pm);}
 for(let i=0;i<11;i++)for(const z of [1.9,-1.9]){box(1.9,.5,.16,i<2?17.4-i*2.3:12.2-(i-2)*2.7,1.95,z,cm);} // guardabarros
 // cabina cuadrada (frente recto), rejilla, ventanas pequeñas, faros
 const cab=box(5.2,3.3,3.7,16.6,3.55,0,pm);box(5.0,.25,3.8,16.6,5.32,0,cm);
 for(let i=0;i<9;i++)box(.08,1.3,.12,19.22,2.75,-1.1+i*.27,dk);box(.1,1.4,2.6,19.21,2.75,0,dk).scale.set(1,1,1);
 for(let i=0;i<9;i++)box(.1,1.2,.1,19.26,2.75,-1.1+i*.27,stl);
 for(const z of [-.95,.95]){const g2=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.9),glass);g2.position.set(19.22,4.4,z);g2.rotation.y=Math.PI/2;T.add(g2);}
 for(const x of [15.0,17.4])for(const z of [-1.86,1.86]){const g2=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.85),glass);g2.position.set(x,4.4,z*1.002);if(z<0)g2.rotation.y=Math.PI;T.add(g2);}
 box(.4,.6,3.9,19.4,1.75,0,stl);for(const z of [-1.3,1.3]){const hk=new THREE.Mesh(new THREE.TorusGeometry(.16,.05,6,12),stl);hk.position.set(19.65,1.75,z);hk.rotation.y=Math.PI/2;T.add(hk);}
 for(const z of [-1.45,1.45]){const hl=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.1,16),new THREE.MeshStandardMaterial({color:0xfff2d0,emissive:0xffe8b0,emissiveIntensity:2}));hl.rotation.z=Math.PI/2;hl.position.set(19.27,2.4,z);T.add(hl);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xfff2d0,blending:add,transparent:true,depthWrite:false,toneMapped:false,opacity:.7}));sp.position.set(19.5,2.4,z);sp.scale.set(1.4,1.4,1);T.add(sp);}
 box(1.4,2.6,3.5,12.9,3.7,0,pm);// caja de equipos detrás de la cabina
 // llantas grandes con dibujo y bujes con pernos
 const WL=[];for(let i=0;i<11;i++)for(const z of [-1.55,1.55]){const w=new THREE.Group();const ti=new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,.72,36),tire);ti.rotation.x=Math.PI/2;w.add(ti);
  for(let k=0;k<16;k++){const tr=new THREE.Mesh(new THREE.BoxGeometry(.2,.08,.7),tire);const a=k/16*Math.PI*2;tr.position.set(Math.cos(a)*.96,Math.sin(a)*.96,0);tr.rotation.z=a;w.add(tr);}
  const hb=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.76,18),new THREE.MeshStandardMaterial({color:0x3a4430,roughness:.6,metalness:.3}));hb.rotation.x=Math.PI/2;w.add(hb);for(let k=0;k<8;k++){const bt=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.8,6),stl);const a=k/8*Math.PI*2;bt.position.set(Math.cos(a)*.32,Math.sin(a)*.32,0);bt.rotation.x=Math.PI/2;w.add(bt);}
  w.position.set(i<2?17.4-i*2.3:12.2-(i-2)*2.7,.95,z);T.add(w);WL.push(w);}
 // erector con pivote atrás: armazón en escalera + cuna + misil
 const ER=new THREE.Group();ER.position.set(-15.5,3.75,0);T.add(ER);
 for(const z of [-.95,.95])box(27.5,.45,.35,13.75,0,z,stl,ER);for(let i=0;i<12;i++)box(.3,.35,2.2,1+i*2.3,0,0,stl,ER);
 for(let i=0;i<9;i++){box(.5,.8,.25,2+i*3,.8,1.05,cm,ER);box(.5,.8,.25,2+i*3,.8,-1.05,cm,ER);}
 const mis=mkHwasong(env,.7);mis.rotation.z=-Math.PI/2;mis.position.set(13.5,1.45,0);ER.add(mis);
 // cilindro hidráulico
 const cyl=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,1,16),stl),rod=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,1,12),new THREE.MeshStandardMaterial({color:0xd0d4d8,metalness:1,roughness:.15,envMap:env}));T.add(cyl,rod);
 const A=new THREE.Vector3(-4,2.6,0);
 function erect(a){ER.rotation.z=a;ER.updateMatrix();const B=new THREE.Vector3(9,0,0).applyMatrix4(ER.matrix);const d=B.clone().sub(A),L=d.length(),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());
  cyl.quaternion.copy(q);rod.quaternion.copy(q);cyl.scale.set(1,L*.55,1);cyl.position.copy(A).addScaledVector(d,.275);rod.scale.set(1,L*.5,1);rod.position.copy(A).addScaledVector(d,.75);cyl.visible=rod.visible=a>.02;}
 erect(0);return {truck:T,WL,erect,mis};}
// ---------- el lanzador sale del bosque y levanta el misil ----------
const EL=(()=>{const s=new THREE.Scene();s.background=tex(4,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#5d6a78');gr.addColorStop(.55,'#b9b2a4');gr.addColorStop(1,'#8a8070');g.fillStyle=gr;g.fillRect(0,0,w,h);});s.fog=new THREE.Fog(0xa8a496,60,420);
 s.add(new THREE.HemisphereLight(0xdfe6ee,0x4a4232,1.1));const sun=new THREE.DirectionalLight(0xffe6c0,2.8);sun.position.set(60,50,40);s.add(sun);
 const gT=tex(512,512,(g,w,h)=>{g.fillStyle='#6b5e44';g.fillRect(0,0,w,h);const r=rng(5);for(let i=0;i<20000;i++){g.fillStyle=r()<.5?`rgba(60,70,40,${r()*.3})`:`rgba(120,100,70,${r()*.25})`;g.fillRect(r()*w,r()*h,1+r()*3,1+r()*3);}});gT.wrapS=gT.wrapT=THREE.RepeatWrapping;gT.repeat.set(50,50);
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(1500,1500),new THREE.MeshStandardMaterial({map:gT,roughness:1}));gr.rotation.x=-Math.PI/2;s.add(gr);
 // árboles sin hojas (troncos y ramas finas) al fondo
 const trM=new THREE.MeshStandardMaterial({color:0x3a332c,roughness:1});const r=rng(19);
 for(let i=0;i<160;i++){const tr=new THREE.Group();const h=10+r()*14;const tk=new THREE.Mesh(new THREE.CylinderGeometry(.12,.35,h,6),trM);tk.position.y=h/2;tr.add(tk);
  for(let k=0;k<7;k++){const bl=2+r()*4;const br=new THREE.Mesh(new THREE.CylinderGeometry(.04,.1,bl,4),trM);const a=r()*Math.PI*2;br.position.set(Math.cos(a)*bl*.3,h*(.45+r()*.5),Math.sin(a)*bl*.3);br.rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8);tr.add(br);}
  tr.position.set(-120+r()*260,0,-30-r()*120);s.add(tr);}
 const TEL=mkTEL(ENV_CL);s.add(TEL.truck);TEL.truck.rotation.y=.0;
 const dust=[];for(let i=0;i<24;i++){const d=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[i%3],transparent:true,depthWrite:false,color:0xb0a080,opacity:.0}));s.add(d);dust.push(d);}
 const cam=new THREE.PerspectiveCamera(34,W/H,.5,1500);
 return {s,cam,go(t){const a=ease(clamp((t-.2)/2.2,0,1))*Math.PI/2*.985;TEL.erect(a);
  dust.forEach((d,i)=>{const e=clamp(t-.1-i*.02,0,3);d.position.set(-16+Math.sin(i*2.1)*(2+e*3),.8+e*.8,Math.cos(i*1.7)*(2+e*3));d.scale.setScalar(2+e*3);d.material.opacity=e>0?.25*(1-e/3):0;});
  const u=t/2.6;cam.position.set(lerp(40,34,u),lerp(5,7,u),lerp(52,56,u));cam.lookAt(lerp(0,-6,u),lerp(7,14,ease(u)),0);cam.updateProjectionMatrix();}};})();
// ---------- desfile nocturno en Pionyang ----------
const PD=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x03050b);s.fog=new THREE.Fog(0x070a14,80,420);
 s.add(new THREE.HemisphereLight(0x4a5a80,0x101010,.45));const moon=new THREE.DirectionalLight(0xc8d6ff,1.0);moon.position.set(-60,80,40);s.add(moon);
 const stoneT=tex(1024,1024,(g,w,h)=>{g.fillStyle='#232326';g.fillRect(0,0,w,h);const r=rng(9);for(let i=0;i<20000;i++){g.fillStyle=`rgba(${r()<.5?0:255},${r()<.5?0:255},${r()<.5?0:255},${r()*.05})`;g.fillRect(r()*w,r()*h,2,2);}g.strokeStyle='rgba(20,20,20,.5)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*w/8,0);g.lineTo(i*w/8,h);g.stroke();g.beginPath();g.moveTo(0,i*h/8);g.lineTo(w,i*h/8);g.stroke();}});
 stoneT.wrapS=stoneT.wrapT=THREE.RepeatWrapping;stoneT.repeat.set(60,60);
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(1200,1200),new THREE.MeshPhysicalMaterial({map:stoneT,roughness:.42,metalness:.15,clearcoat:.5,clearcoatRoughness:.35,envMap:ENV_CL,envMapIntensity:.35}));gr.rotation.x=-Math.PI/2;s.add(gr);
 for(const z of [-7.5,7.5]){const ln=new THREE.Mesh(new THREE.PlaneGeometry(1200,.35),new THREE.MeshBasicMaterial({color:0xd8d8d0}));ln.rotation.x=-Math.PI/2;ln.position.set(0,.02,z);s.add(ln);}
 // soldados en formación: figura humana por partes (instanciada), mirando a la avenida
 const uni=new THREE.MeshStandardMaterial({color:0x2c3322,roughness:.8}),uniD=new THREE.MeshStandardMaterial({color:0x252b1d,roughness:.85}),bootM=new THREE.MeshStandardMaterial({color:0x111111,roughness:.4,metalness:.2}),
  skin=new THREE.MeshStandardMaterial({color:0xa07858,roughness:.75}),beltM=new THREE.MeshStandardMaterial({color:0x2a2418,roughness:.6}),redM2=new THREE.MeshStandardMaterial({color:0xa01418,roughness:.6}),gunM=new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:.5,metalness:.5});
 const P=[// [geometría, material, x, y, z, rotX, rotZ]
  [new THREE.CylinderGeometry(.095,.08,.84,8),uniD,-.11,.48,0,0,0],[new THREE.CylinderGeometry(.095,.08,.84,8),uniD,.11,.48,0,0,0],
  [new THREE.BoxGeometry(.13,.1,.27),bootM,-.1,.05,.04,0,0],[new THREE.BoxGeometry(.13,.1,.27),bootM,.1,.05,.04,0,0],
  [new THREE.CylinderGeometry(.25,.2,.64,12),uni,0,1.18,0,0,0],[new THREE.CylinderGeometry(.205,.205,.07,12),beltM,0,.92,0,0,0],[new THREE.CylinderGeometry(.21,.23,.2,12),uni,0,.82,0,0,0],
  [new THREE.SphereGeometry(.25,12,6,0,Math.PI*2,0,Math.PI/2),uni,0,1.48,0,0,0],
  [new THREE.CylinderGeometry(.07,.06,.62,8),uni,-.3,1.17,0,0,.06],[new THREE.CylinderGeometry(.07,.06,.62,8),uni,.3,1.17,.0,0,-.06],
  [new THREE.SphereGeometry(.055,6,5),skin,-.32,.85,0,0,0],[new THREE.SphereGeometry(.055,6,5),skin,.32,.85,0,0,0],
  [new THREE.CylinderGeometry(.05,.06,.1,8),skin,0,1.52,0,0,0],[new THREE.SphereGeometry(.1,10,8),skin,0,1.63,.01,0,0],
  [new THREE.CylinderGeometry(.17,.115,.1,14),uni,0,1.76,0,0,0],[new THREE.CylinderGeometry(.112,.112,.035,12),redM2,0,1.715,0,0,0],
  [new THREE.BoxGeometry(.16,.015,.08),bootM,0,1.7,.12,.3,0],
  [new THREE.BoxGeometry(.045,.95,.07),gunM,.36,1.25,-.05,0,-.12]];
 const SOL=[];const N=3600;const mtx=[];
 for(const side of [-1,1])for(let blk=0;blk<5;blk++)for(let i=0;i<12;i++)for(let j=0;j<30;j++){if(mtx.length>=N)break;const x=-110+blk*46+j*1.0,z=side*(12+i*1.05);
  const M=new THREE.Matrix4().makeRotationY(side<0?0:Math.PI);M.setPosition(x,0,z);mtx.push(M);}
 P.forEach(q=>{const im=new THREE.InstancedMesh(q[0],q[1],mtx.length);const L=new THREE.Matrix4().compose(new THREE.Vector3(q[2],q[3],q[4]),new THREE.Quaternion().setFromEuler(new THREE.Euler(q[5],0,q[6])),new THREE.Vector3(1,1,1));
  mtx.forEach((M,k)=>im.setMatrixAt(k,M.clone().multiply(L)));s.add(im);SOL.push(im);});
 // tribuna con banderas rojas y edificio iluminado al fondo
 const bld=new THREE.Mesh(new THREE.BoxGeometry(260,26,20),new THREE.MeshStandardMaterial({color:0x8a8476,roughness:.8}));bld.position.set(0,13,-95);s.add(bld);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(270,4,26),new THREE.MeshStandardMaterial({color:0x2f5a3a,roughness:.6}));roof.position.set(0,28,-95);s.add(roof);
 const winT=tex(1024,128,(g,w,h)=>{g.fillStyle='#2a2620';g.fillRect(0,0,w,h);for(let i=0;i<64;i++)for(let j=0;j<3;j++){g.fillStyle=Math.random()<.85?'#ffd98a':'#6a5a40';g.fillRect(i*16+4,j*40+10,8,24);}});
 const win=new THREE.Mesh(new THREE.PlaneGeometry(256,22),new THREE.MeshBasicMaterial({map:winT,toneMapped:false,color:0xb0a080}));win.position.set(0,13,-84.9);s.add(win);
 const st=new THREE.Mesh(new THREE.BoxGeometry(160,8,14),new THREE.MeshStandardMaterial({color:0x6a665e}));st.position.set(0,4,-48);s.add(st);
 const redM=new THREE.MeshStandardMaterial({color:0xc41018,roughness:.6,side:THREE.DoubleSide,emissive:0x300000});for(let i=0;i<26;i++){const f=new THREE.Mesh(new THREE.PlaneGeometry(4,7),redM);f.position.set(-80+i*6.4,14,-41);s.add(f);const pole=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,12),new THREE.MeshStandardMaterial({color:0xcccccc}));pole.position.set(-82+i*6.4,10,-41);s.add(pole);}
 // focos al cielo
 const beamM=new THREE.ShaderMaterial({transparent:true,blending:add,depthWrite:false,side:THREE.DoubleSide,vertexShader:'varying float vY;void main(){vY=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float vY;void main(){float a=(1.-vY)*.18;gl_FragColor=vec4(vec3(.75,.85,1.)*a,a);}'});
 const BE=[];for(let i=0;i<10;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(6,.6,200,24,1,true),beamM);b.geometry.translate(0,100,0);b.position.set(-150+i*34,0,-110);b.rotation.z=(i%2?.25:-.25);b.rotation.x=-.15;s.add(b);BE.push(b);}
 const lamps=[];for(let i=0;i<30;i++){const L=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffe6b0,blending:add,transparent:true,depthWrite:false,toneMapped:false}));L.position.set(-150+i*10,9,(i%2?-1:1)*30);L.scale.set(6,6,1);s.add(L);lamps.push(L);}
 const pL=new THREE.PointLight(0xffe0b0,2600,140,1.5);pL.position.set(0,22,26);const pL3=new THREE.PointLight(0xcfe0ff,1500,140,1.5);pL3.position.set(40,16,30);s.add(pL3);s.add(pL);const pL2=new THREE.PointLight(0xffe0b0,1200,120,1.6);pL2.position.set(-30,20,-22);s.add(pL2);
 const TEL=mkTEL(ENV_CL);const truck=TEL.truck,WL=TEL.WL;
 s.add(truck);const cam=new THREE.PerspectiveCamera(36,W/H,.5,1500);
 return {s,cam,go(t){const x=-28+t*4.2;truck.position.set(x,0,0);WL.forEach(w=>w.rotation.z=-t*4.2/.82);BE.forEach((b,i)=>{b.rotation.z=(i%2?1:-1)*(.2+.12*Math.sin(t*.8+i));});lamps.forEach((l,i)=>l.material.opacity=.8+.2*Math.sin(t*5+i));
  if(t<1.6){const v=t/1.6;cam.position.set(x+lerp(30,25,v),lerp(2.0,2.4,v),lerp(8.5,7.5,v));cam.lookAt(x+lerp(2,5,v),3,0);}
  else if(t<3.1){const v=(t-1.6)/1.5;cam.position.set(lerp(-46,-38,v),lerp(30,27,v),lerp(64,58,v));cam.lookAt(lerp(-8,-4,v),1,-10);}
  else{const v=(t-3.1)/1.5;cam.position.set(x+lerp(21,19,v),lerp(1.1,1.3,v),lerp(6.2,5.8,v));cam.lookAt(x+lerp(-6,-3,v),4.6,0);}
  cam.fov=36;cam.updateProjectionMatrix();}};})();
// ---------- estudio con título 3D ----------
const ST=(()=>{const s=new THREE.Scene();s.background=tex(4,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#000000');gr.addColorStop(.55,'#0d0f12');gr.addColorStop(1,'#050506');g.fillStyle=gr;g.fillRect(0,0,w,h);});s.fog=new THREE.Fog(0x08090b,60,220);
 s.add(new THREE.HemisphereLight(0x9aa8c0,0x050505,.5));const sp=new THREE.SpotLight(0xffffff,1500,300,.42,.8,1.4);sp.position.set(-5,55,-10);sp.target.position.set(0,0,0);s.add(sp,sp.target);
 const sp2=new THREE.SpotLight(0xa8c4ff,2500,300,.5,.8,1.4);sp2.position.set(50,18,-40);sp2.target.position.set(0,4,0);s.add(sp2,sp2.target);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(800,800),new THREE.MeshPhysicalMaterial({color:0x08090a,metalness:.3,roughness:.6,clearcoat:.4,clearcoatRoughness:.4,envMap:ENV_ST}));fl.rotation.x=-Math.PI/2;s.add(fl);
 const m=mkHwasong(ENV_ST,.6);m.rotation.z=Math.PI/2;m.rotation.x=Math.PI;m.position.set(0,3.6,0);s.add(m);
 const man=new THREE.Group();const mm=new THREE.MeshStandardMaterial({color:0x4e545b,roughness:.6,metalness:.1});
 const leg=new THREE.CapsuleGeometry(.11,.78,4,8);const l1=new THREE.Mesh(leg,mm);l1.position.set(-.1,.5,0);const l2=l1.clone();l2.position.x=.1;const tor=new THREE.Mesh(new THREE.CapsuleGeometry(.2,.5,4,10),mm);tor.position.y=1.25;const hd=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),mm);hd.position.y=1.72;
 const a1=new THREE.Mesh(new THREE.CapsuleGeometry(.07,.55,4,8),mm);a1.position.set(-.28,1.2,0);const a2=a1.clone();a2.position.x=.28;man.add(l1,l2,tor,hd,a1,a2);man.position.set(-2.5,0,3.0);
 const silver=new THREE.MeshPhysicalMaterial({color:0xdfe5ec,metalness:1,roughness:.18,clearcoat:1,envMap:ENV_ST,envMapIntensity:2.2});const side=new THREE.MeshPhysicalMaterial({color:0x7a828c,metalness:1,roughness:.3,envMap:ENV_ST});
 const red=new THREE.MeshPhysicalMaterial({color:0xe0141c,metalness:.3,roughness:.22,clearcoat:1,clearcoatRoughness:.1,envMap:ENV_ST,envMapIntensity:1.5,emissive:0x300004});const redS=new THREE.MeshPhysicalMaterial({color:0x7a060a,metalness:.3,roughness:.35,envMap:ENV_ST});
 const T1=text3D('HWASONG-20',2.3,.45,silver,side);T1.position.set(0,12,0);s.add(T1);const T2=text3D('ICBM',4.6,1.2,red,redS);T2.position.set(-2,11,2);s.add(T2);
 const kl=new THREE.PointLight(0xffffff,600,60,1.5);kl.position.set(0,18,12);s.add(kl);const cam=new THREE.PerspectiveCamera(34,W/H,.5,1000);
 return {s,cam,go(t){const sw=1.45;T1.visible=t<sw;T2.visible=t>=sw;const k2=eo(clamp((t-sw)/.5,0,1));T2.scale.setScalar(.8+.2*k2);T2.rotation.y=lerp(.25,.12,clamp((t-sw)/2,0,1));T1.rotation.y=lerp(-.08,.05,t/sw);
  if(t<sw){const u=t/sw;cam.position.set(lerp(-6,2,u),lerp(4,4.5,u),lerp(96,90,u));cam.lookAt(lerp(-2,0,u),7.5,0);}else{const u=(t-sw)/2.35;cam.position.set(lerp(-9,-6,u),lerp(3.5,4,u),lerp(88,82,u));cam.lookAt(lerp(-1,0,u),7.5,0);}cam.updateProjectionMatrix();}};})();
// ---------- globo: alcance y ruta Pionyang -> Washington sobre Alaska ----------
const GK=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x000000);s.add(new THREE.AmbientLight(0xffffff,.6));const k=new THREE.DirectionalLight(0xffffff,2.6);k.position.set(-30,30,60);s.add(k);
 const globe=new THREE.Group();s.add(globe);const PY=[39.03,125.75],DC=[38.9,-77.04];const pyV=ll3(PY[0],PY[1],1).normalize();
 const mat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.7,metalness:0});
 mat.onBeforeCompile=sh=>{sh.uniforms.rr={value:0};sh.uniforms.pv={value:pyV};mat.userData.sh=sh;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=normalize(position);');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;uniform float rr;uniform vec3 pv;').replace('#include <dithering_fragment>','#include <dithering_fragment>\nfloat ang=acos(clamp(dot(vOP,pv),-1.,1.));float inside=step(ang,rr);float edge=smoothstep(.035,0.,abs(ang-rr));float edge2=smoothstep(.012,0.,abs(ang-rr));float lu=dot(gl_FragColor.rgb,vec3(.3,.59,.11));gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(lu)*vec3(1.5,.45,.35)+vec3(.25,.03,0.),inside*.78);gl_FragColor.rgb+=vec3(1.,.35,.2)*edge*.6*step(.001,rr)+vec3(1.,.8,.6)*edge2*step(.001,rr);');};
 const e=new THREE.Mesh(new THREE.SphereGeometry(10,160,120),mat);globe.add(e);
 const atm=new THREE.Mesh(new THREE.SphereGeometry(10.4,96,64),new THREE.ShaderMaterial({transparent:true,blending:add,side:THREE.BackSide,depthWrite:false,vertexShader:'varying vec3 vN,vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',fragmentShader:'varying vec3 vN,vV;void main(){float f=pow(1.-abs(dot(vN,vV)),3.);gl_FragColor=vec4(vec3(.35,.6,1.)*f*1.2,f);}'}));s.add(atm);
 const stars=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:6000},(_,i)=>{const r=rng(i+9);return (r()-.5)*1200;}),3)),new THREE.PointsMaterial({color:0xffffff,size:.9,sizeAttenuation:false,transparent:true,opacity:.7}));s.add(stars);
 const a=ll3(PY[0],PY[1],1).normalize(),b=ll3(DC[0],DC[1],1).normalize();const om=Math.acos(a.dot(b));const PTS=[];for(let i=0;i<=200;i++){const u=i/200;const v=a.clone().multiplyScalar(Math.sin((1-u)*om)/Math.sin(om)).add(b.clone().multiplyScalar(Math.sin(u*om)/Math.sin(om)));PTS.push(v.multiplyScalar(10.12+Math.sin(u*Math.PI)*1.9));}
 const PAC=[];for(let i=0;i<=120;i++){const u=i/120;const lon=lerp(125.75,360-77.04,u);PAC.push(ll3(lerp(39,38.9,u)-Math.sin(u*Math.PI)*6,lon>180?lon-360:lon,10.1+Math.sin(u*Math.PI)*.8));}
 const trM=new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),trG=new THREE.MeshBasicMaterial({color:0xcfe4ff,transparent:true,opacity:.35,blending:add,depthWrite:false});
 const pcM=new THREE.MeshBasicMaterial({color:0xff4a3a,transparent:true,opacity:.9,toneMapped:false});let tube=null,tube2=null,ptb=null;
 const head=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),new THREE.MeshBasicMaterial({color:0xff2020,toneMapped:false}));globe.add(head);const hg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xff3030,blending:add,transparent:true,depthWrite:false}));hg.scale.set(2.2,2.2,1);globe.add(hg);
 const dots=[PY,DC].map(p=>{const d=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffd060,blending:add,transparent:true,depthWrite:false,toneMapped:false}));d.position.copy(ll3(p[0],p[1],10.1));d.scale.set(1.4,1.4,1);globe.add(d);return d;});
 const cam=new THREE.PerspectiveCamera(30,W/H,.5,3000);let styl=false;
 function stylize(){const img=TX.earth.image;const c=document.createElement('canvas');c.width=2048;c.height=1024;const g=c.getContext('2d');g.drawImage(img,0,0,2048,1024);const d=g.getImageData(0,0,2048,1024),a=d.data;
  for(let i=0;i<a.length;i+=4){const r=a[i],gg=a[i+1],bb=a[i+2];const sea=bb>r+8&&bb>gg-4&&r<90;if(sea){const k=(bb-r)/120;a[i]=20+10*k;a[i+1]=70+40*k;a[i+2]=190+40*k;}else{const L=(r+gg+bb)/3;a[i]=clamp(r*1.1+40,0,255);a[i+1]=clamp(gg*1.15+38,0,255);a[i+2]=clamp(bb*.8+20,0,255);if(L>200){a[i]=a[i+1]=a[i+2]=225;}}}
  g.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;mat.map=t;mat.needsUpdate=true;styl=true;}
 function tubeTo(pts,p,r,m,old){if(old){globe.remove(old);old.geometry.dispose();}if(p<=0.005)return null;const n=Math.max(2,Math.round(p*(pts.length-1)));const t=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.slice(0,n+1)),n,r,8,false),m);globe.add(t);return t;}
 const qView=(lat,lon)=>new THREE.Quaternion().setFromUnitVectors(ll3(lat,lon,1).normalize(),new THREE.Vector3(0,.3,1).normalize());
 return {s,cam,go(t,mode){if(!styl&&TX.earth){mat.map=TX.earth;mat.emissiveMap=TX.earth;mat.emissive.set(0x9aa4b0);mat.needsUpdate=true;styl=true;}const sh=mat.userData.sh;
  if(mode==0){// anillo de alcance
   globe.quaternion.copy(qView(lerp(48,50,t/4.4),lerp(178,-138,ease(clamp(t/4.4,0,1)))));if(sh)sh.uniforms.rr.value=ease(clamp((t-.2)/3.4,0,1))*2.36;[tube,tube2,ptb].forEach(o=>o&&(o.visible=false));head.visible=hg.visible=false;}
  else{if(sh)sh.uniforms.rr.value=0;head.visible=hg.visible=true;
   const pp=clamp((t-.1)/1.9,0,1);ptb=tubeTo(PAC,eo(pp),.08,pcM,ptb);pcM.opacity=.9*(1-clamp((t-2.4)/.6,0,1));
   const p=ease(clamp((t-2.6)/4.6,0,1));tube=tubeTo(PTS,p,.07,trM,tube);tube2=tubeTo(PTS,p,.22,trG,tube2);const hp=PTS[Math.round(p*200)];head.position.copy(hp);hg.position.copy(hp);
   globe.quaternion.copy(qView(lerp(50,62,ease(clamp(t/7.5,0,1))),lerp(175,-135,ease(clamp((t-1.5)/6,0,1)))));}
  cam.position.set(0,1.4,lerp(84,78,clamp(t/7.5,0,1)));cam.lookAt(0,1,0);cam.updateProjectionMatrix();},pac:()=>{const h=PAC[60].clone();h.applyQuaternion(globe.quaternion);return h;}};})();
// ---------- mapa de Norteamérica (día u oscuro tipo sala de control) ----------
const NM=(()=>{const s=new THREE.Scene();s.background=new THREE.Color().setRGB(.004,.016,.05,THREE.LinearSRGBColorSpace);const Wm=160,Hm=160*4562/4800;const my=l=>Math.log(Math.tan((90+l)*Math.PI/360));const m0=my(8),m1=my(83);
 const xy=(lat,lon)=>new THREE.Vector3((lon+170)/160*Wm-Wm/2,(my(lat)-m0)/(m1-m0)*Hm-Hm/2,0);
 const mat=new THREE.ShaderMaterial({uniforms:{map:{value:null},nmap:{value:null},dk:{value:0},px:{value:new THREE.Vector2(1/4800,1/4562)}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D map,nmap;uniform float dk;uniform vec2 px;varying vec2 vU;float land(vec2 u){vec3 c=sqrt(texture2D(map,u,3.5).rgb);float w=smoothstep(.0,.04,c.b-max(c.r,c.g)*.95)*(1.-smoothstep(.3,.45,c.r+c.g+c.b));return 1.-w;}void main(){vec3 c=texture2D(map,vU).rgb;vec3 day=c*vec3(1.05,1.08,1.12);float l=dot(c,vec3(.3,.59,.11));float e=0.;for(int k=0;k<4;k++){float s=float(k+1)*3.;e+=abs(land(vU+vec2(px.x*s,0.))-land(vU-vec2(px.x*s,0.)))+abs(land(vU+vec2(0.,px.y*s))-land(vU-vec2(0.,px.y*s)));}e=clamp(e*.3,0.,1.);float ld=land(vU);vec3 nl=texture2D(nmap,vU).rgb;float li=smoothstep(.1,.75,max(nl.r,nl.g)-nl.b*.35);vec3 dark=mix(vec3(.004,.016,.05),vec3(.02,.05,.13)+vec3(.09,.14,.27)*l*1.3,ld)+vec3(1.,.7,.32)*li*1.3+vec3(.25,.75,1.)*e*.4;float ef=smoothstep(0.,.06,vU.x)*smoothstep(1.,.94,vU.x)*smoothstep(0.,.06,vU.y)*smoothstep(1.,.94,vU.y);dark=mix(vec3(.004,.016,.05),dark,ef);gl_FragColor=vec4(mix(day,dark,dk),1.);\n#include <colorspace_fragment>\n}'});
 const pl=new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),mat);s.add(pl);
 const add_=o=>{s.add(o);return o;};
 const fireT=tex(128,128,(g,w,h)=>{const r=rng(7);for(let i=0;i<60;i++){const x=w/2+(r()-.5)*w*.35,y=h/2+(r()-.5)*h*.35,rr=w*(.06+r()*.14);const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,'rgba(255,240,200,.9)');gr.addColorStop(.4,'rgba(255,150,40,.5)');gr.addColorStop(1,'rgba(200,60,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);}});
 const glow=(col,sz)=>{const g=add_(new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:col,blending:add,transparent:true,depthWrite:false,toneMapped:false})));g.scale.set(sz,sz,1);return g;};
 const tubes={};function tube(key,curve,p,r,col,op){const old=tubes[key];if(old){s.remove(old);old.geometry.dispose();old.material.dispose();}if(p<=.005){tubes[key]=null;return;}const n=Math.max(2,Math.round(p*80));const sub=new THREE.CatmullRomCurve3(curve.getPoints(80).slice(0,n+1));const m=new THREE.Mesh(new THREE.TubeGeometry(sub,n*2,r,6,false),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op==null?1:op,toneMapped:false,depthWrite:false}));s.add(m);tubes[key]=m;}
 function beam(key,curve,p,r,col){tube(key,curve,p,r*.45,0xffffff);const old=tubes[key+'g'];if(old){s.remove(old);old.geometry.dispose();old.material.dispose();tubes[key+'g']=null;}if(p<=.005)return;const n=Math.max(2,Math.round(p*80));const sub=new THREE.CatmullRomCurve3(curve.getPoints(80).slice(0,n+1));const m=new THREE.Mesh(new THREE.TubeGeometry(sub,n*2,r*2.2,8,false),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.55,blending:add,toneMapped:false,depthWrite:false}));s.add(m);tubes[key+'g']=m;}
 const fanMat=()=>new THREE.ShaderMaterial({transparent:true,blending:add,depthWrite:false,side:THREE.DoubleSide,uniforms:{o:{value:0},col:{value:new THREE.Color(1,.5,.12)}},vertexShader:'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float o;uniform vec3 col;varying vec2 vP;void main(){float d=length(vP);float an=atan(vP.y,vP.x);float sp=.3;float ed=smoothstep(.03,0.,sp-abs(an))*1.6;float rim=smoothstep(.04,0.,abs(d-.985))*.9;float fill=(.30+.6*(1.-d))*(1.-smoothstep(.97,1.,d));float core=smoothstep(.05,0.,abs(an))*.25*(1.-d);float a=(fill+ed*(1.-d*.55)+rim+core)*o;gl_FragColor=vec4(col*a+vec3(1.,.9,.7)*ed*.35*o,a);}'});
 const FANS=[0,1,2,3].map(()=>{const m=add_(new THREE.Mesh(new THREE.CircleGeometry(1,64,-.3,.6),fanMat()));m.visible=false;const c=glow(0xffa040,0);return {m,c};});
 function showFan(k,P,e,t,R,base,amp,sp){const F=FANS[k];const o=eo(clamp(e/.5,0,1));if(o<=0)return;F.m.visible=true;F.m.position.copy(P).setZ(.6+k*.02);F.m.scale.setScalar(R*(.3+.7*o));F.m.rotation.z=base+Math.sin(t*sp+k)*amp;F.m.material.uniforms.o.value=o;F.c.visible=true;F.c.position.copy(P).setZ(.8);F.c.scale.setScalar(5+1.5*Math.sin(t*8+k));}
 const PUL=[0,1,2,3,4,5].map(()=>add_(new THREE.Mesh(new THREE.RingGeometry(.86,1,96),new THREE.MeshBasicMaterial({color:0xffa040,transparent:true,blending:add,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}))));
 function pulse(k0,P,t,sz,col){for(let j=0;j<3;j++){const r=PUL[k0+j];r.visible=true;r.material.color.set(col||0xffa040);const ph=(t*.8+j/3)%1;r.position.copy(P).setZ(.55);r.scale.setScalar(sz*(.15+ph));r.material.opacity=(1-ph)*.95;}}
 function clearT(){for(const k in tubes){if(tubes[k]){s.remove(tubes[k]);tubes[k].geometry.dispose();tubes[k]=null;}}}
 const arc=(a,b,h)=>new THREE.CatmullRomCurve3(Array.from({length:21},(_,i)=>{const u=i/20;return a.clone().lerp(b,u).add(new THREE.Vector3(0,0,Math.sin(u*Math.PI)*h));}));
 // ruta principal: entra por el oeste (desde Asia) sobre Alaska y baja hacia Washington
 const DCp=xy(38.9,-77.04),FG=xy(63.97,-145.73),VB=xy(34.73,-120.57),CLR=xy(64.29,-149.19);
 const route=new THREE.CatmullRomCurve3([new THREE.Vector3(-Wm/2-30,xy(58,-170).y,6),xy(63,-160).setZ(12),xy(62,-130).setZ(16),xy(54,-100).setZ(14),xy(45,-85).setZ(8),DCp.clone().setZ(.3)]);
 const head=glow(0xff4030,5),hd2=glow(0xffffff,1.6),dcG=glow(0xff6040,0),blast=add_(new THREE.Sprite(new THREE.SpriteMaterial({map:fireT,blending:add,transparent:true,depthWrite:false,toneMapped:false})));
 const rings=[0,1,2].map(i=>{const r=add_(new THREE.Mesh(new THREE.RingGeometry(.92,1,96),new THREE.MeshBasicMaterial({color:0xffa040,transparent:true,blending:add,depthWrite:false,toneMapped:false,side:THREE.DoubleSide})));return r;});
 const fan=add_(new THREE.Mesh(new THREE.CircleGeometry(1,48,Math.PI*.55,.9),new THREE.ShaderMaterial({transparent:true,blending:add,depthWrite:false,uniforms:{o:{value:0},sw:{value:0}},vertexShader:'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float o,sw;varying vec2 vP;void main(){float d=length(vP);float an=atan(vP.y,vP.x);float s=smoothstep(.08,0.,abs(fract(an*1.3-sw)-.5)-.38);float a=((1.-d)*.35+smoothstep(.9,1.,d)*.5+s*.4)*o;gl_FragColor=vec4(vec3(1.,.55,.15)*a,a);}'})));
 const icG=[0,1,2,3,4,5].map(()=>glow(0x9fe8ff,0));
 const many=Array.from({length:14},(_,i)=>{const r=rng(i*7+3);const tgt=[[40.7,-74],[38.9,-77],[41.9,-87.6],[34.05,-118.2],[37.8,-122.4],[47.6,-122.3],[29.8,-95.4],[33.7,-84.4],[39.7,-105],[25.8,-80.2],[42.4,-71],[44.9,-93.3],[32.8,-96.8],[36.2,-115.1]][i];const b=xy(tgt[0],tgt[1]);const a=new THREE.Vector3(-Wm/2-20,xy(55+r()*12,-170).y,0);return {c:new THREE.CatmullRomCurve3([a.setZ(4),xy(62+r()*6,-150+r()*20).setZ(14+r()*4),xy(52+r()*8,-115+r()*20).setZ(12),b.clone().setZ(.3)]),b,d:r()*.9,h:glow(0xff4030,0),x:glow(0xff8040,0),stop:i<3};});
 // radares 3D (antena parabólica que gira, brillo y ondas sobre el mapa)
 s.add(new THREE.HemisphereLight(0xdfe8ff,0x223344,1.3));const dl=new THREE.DirectionalLight(0xffffff,2.6);dl.position.set(-40,-60,120);s.add(dl);
 const rdM=new THREE.MeshStandardMaterial({color:0xe9edf2,metalness:.35,roughness:.35,envMap:ENV_SKY,side:THREE.DoubleSide}),rbM=new THREE.MeshStandardMaterial({color:0x6c7580,metalness:.6,roughness:.4,envMap:ENV_SKY});
 function mkRadar(){const G=new THREE.Group();const I=new THREE.Group();G.add(I);I.rotation.x=Math.PI/2;
  const b=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.5,.6,24),rbM);b.position.y=.3;I.add(b);const m=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,2.2,12),rbM);m.position.y=1.6;I.add(m);
  const head=new THREE.Group();head.position.y=2.7;I.add(head);const tilt=new THREE.Group();tilt.rotation.x=-.75;head.add(tilt);
  const dish=new THREE.Mesh(new THREE.SphereGeometry(2.6,32,12,0,Math.PI*2,0,.62),rdM);dish.rotation.x=Math.PI;dish.position.y=2.6;tilt.add(dish);
  for(let k=0;k<3;k++){const st=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.9,6),rbM);const a=k/3*Math.PI*2;st.position.set(Math.cos(a)*.55,.95,Math.sin(a)*.55);st.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);tilt.add(st);}
  const fd=new THREE.Mesh(new THREE.SphereGeometry(.22,12,8),rbM);fd.position.y=1.85;tilt.add(fd);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0x7fe8ff,blending:add,transparent:true,depthWrite:false,toneMapped:false}));gl.position.set(0,0,4.6);G.add(gl);
  const rg=[0,1].map(()=>{const r=new THREE.Mesh(new THREE.RingGeometry(.9,1,72),new THREE.MeshBasicMaterial({color:0x7fe8ff,transparent:true,blending:add,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));r.position.z=.25;G.add(r);return r;});
  s.add(G);G.userData={head,gl,rg};return G;}
 const RAD={CLR:[mkRadar(),mkRadar()],FG:[mkRadar(),mkRadar()],VB:[mkRadar(),mkRadar()]};
 function showRad(key,P,e,t,sc){RAD[key].forEach((g,i)=>{const k=eo(clamp((e-i*.18)/.5,0,1));g.visible=k>0;if(!k)return;const ov=1+.25*Math.sin(clamp((e-i*.18)/.5,0,1)*Math.PI);
   g.position.copy(P).add(new THREE.Vector3(i?2.6*sc:-2.6*sc,i?-1.2*sc:1.2*sc,0));g.scale.setScalar(sc*k*ov);g.userData.head.rotation.y=t*(i?1.6:-1.3)+i*2;
   const gm=g.userData.gl;gm.scale.setScalar(2.2+.8*Math.sin(t*7+i*2));gm.material.opacity=.8;
   g.userData.rg.forEach((r,j)=>{const ph=((t*.6+j*.5+i*.25)%1);r.scale.setScalar(1.5+ph*7);r.material.opacity=(1-ph)*.55*k;});});}
 const cam=new THREE.PerspectiveCamera(40,W/H,.5,3000);
 function hideAll(){for(const k in RAD)RAD[k].forEach(g=>g.visible=false);clearT();[head,hd2,dcG,blast].forEach(o=>o.visible=false);FANS.forEach(F=>{F.m.visible=false;F.c.visible=false;});PUL.forEach(r=>r.visible=false);rings.forEach(r=>r.visible=false);fan.visible=false;icG.forEach(g=>g.visible=false);many.forEach(m=>{m.h.visible=m.x.visible=false;});}
 function setCam(px,py,pz,lx,ly){cam.position.set(px,py,pz);cam.up.set(0,1,0);cam.lookAt(lx,ly,0);cam.fov=40;cam.updateProjectionMatrix();}
 return {s,cam,xy,go(t,mode){if(!mat.uniforms.map.value&&TX.nam)mat.uniforms.map.value=TX.nam;if(!mat.uniforms.nmap.value&&TX.namN)mat.uniforms.nmap.value=TX.namN;hideAll();
  if(mode=='llega'){mat.uniforms.dk.value=1;const p=eo(clamp(t/1.8,0,1));beam('r',route,p,.5,0xff3a1a);if(t>1.6)pulse(0,DCp,t,16,0xff6040);head.visible=p<1;head.position.copy(route.getPoint(p));dcG.visible=t>1.7;dcG.scale.setScalar(4+3*Math.sin(t*8));dcG.position.copy(DCp).setZ(.5);
   const u=t/2.3;setCam(lerp(-10,4,u),lerp(-100,-70,u),lerp(150,95,ease(u)),lerp(-14,0,ease(u)),lerp(-10,-12,u));}
  else if(mode=='radar'){mat.uniforms.dk.value=1;showFan(0,CLR,t,t,52,2.85,.38,1.1);showFan(1,CLR,t-.35,t,44,2.05,.45,.8);
   showRad('CLR',CLR,t-.2,t,1.9);
   const p=clamp(t/2.8,0,1)*.42;beam('r',route,p,.4,0xff3a1a);head.visible=true;head.position.copy(route.getPoint(p));hd2.visible=true;hd2.position.copy(head.position);
   const u=t/2.8;setCam(CLR.x-lerp(4,8,u),CLR.y-lerp(62,56,u),lerp(112,100,ease(u)),CLR.x-lerp(8,11,u),CLR.y+lerp(0,2,u));}
  else if(mode=='bases'){mat.uniforms.dk.value=1;showFan(0,CLR,t,t,48,2.6,.45,1.1);showFan(1,FG,t-.4,t,42,1.7,.5,.9);showFan(2,VB,t-1.4,t,44,2.9,.4,1.0);pulse(0,FG,t,9,0x7fe8ff);if(t>1.3)pulse(3,VB,t,7,0x7fe8ff);showRad('FG',FG,t-.4,t,2.2);showRad('VB',VB,t-1.4,t,1.7);const p=.42+clamp(t/3,0,1)*.12;beam('r',route,p,.4,0xff3a1a);head.visible=true;head.position.copy(route.getPoint(p));
   [[FG,.9],[VB,1.9]].forEach((q,i)=>{const e=clamp((t-q[1])/.9,0,1);if(e>0){const c=arc(q[0].clone().setZ(.3),route.getPoint(.53),10+i*6);beam('i'+i,c,eo(e),.3,0x6fd8ff);icG[i].visible=true;icG[i].scale.setScalar(3);icG[i].position.copy(c.getPoint(eo(e)));}});
   const u=t/3;const mx=(FG.x+VB.x)/2+6,my2=(FG.y+VB.y)/2;setCam(mx+lerp(2,0,u),my2-lerp(50,44,u),lerp(150,140,ease(u)),mx,my2+lerp(3,5,u));}
  else if(mode=='muchos'){mat.uniforms.dk.value=1;const A=t<2.7;
   showFan(0,CLR,t,t,30,2.6,.45,1.1);showFan(1,FG,t,t,24,1.9,.5,.9);
   if(A){const p=clamp(t/1.6,0,1)*.62;beam('r',route,p,.4,0xff3a1a);head.visible=p<.62;head.position.copy(route.getPoint(p));const e=clamp((t-.5)/1.1,0,1);const c=arc(FG.clone().setZ(.3),route.getPoint(.62),10);beam('i0',c,eo(e),.3,0x6fd8ff);icG[0].visible=e<1;icG[0].scale.setScalar(3);icG[0].position.copy(c.getPoint(eo(e)));
    if(t>1.6){blast.visible=true;const k=clamp((t-1.6)/.5,0,1);blast.position.copy(route.getPoint(.62)).setZ(14);blast.scale.setScalar(4+10*eo(k));blast.material.opacity=1-k*.6;}}
   else{const T=t-2.7;many.forEach((m,i)=>{const p=clamp((T-m.d*.6)/1.8,0,1);const pe=m.stop?Math.min(p,.55):p;beam('m'+i,m.c,pe,.32,0xff3a1a);m.h.visible=p>0&&pe<1&&!(m.stop&&p>.55);m.h.scale.setScalar(3.4);m.h.position.copy(m.c.getPoint(pe));
     if(m.stop&&p>.55){m.x.visible=true;m.x.scale.setScalar(6*(1-clamp((p-.55)/.3,0,1)));m.x.position.copy(m.c.getPoint(.55));}
     if(!m.stop&&p>=1){m.x.visible=true;m.x.scale.setScalar(5+2*Math.sin(T*9+i));m.x.position.copy(m.b).setZ(.6);}});
    [0,1,2].forEach(i=>{const e=clamp((T-.2-i*.25)/1.0,0,1);const c=arc((i==2?VB:FG).clone().setZ(.3),many[i].c.getPoint(.55),10);beam('i'+i,c,eo(e),.26,0x6fd8ff);});}
   const u=t/5.4;setCam(lerp(-16,-14,u),lerp(-118,-108,u),lerp(178,170,u),lerp(-16,-14,u),lerp(-14,-12,u));}
  },P:{DCp,FG,VB,CLR}};})();
// ---------- explosión nuclear (partículas) con burbuja de Hiroshima ----------
const BL=(()=>{const S=new THREE.Scene();S.background=tex(4,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#030405');gr.addColorStop(.6,'#0d0b09');gr.addColorStop(1,'#140f0a');g.fillStyle=gr;g.fillRect(0,0,w,h);});S.fog=new THREE.Fog(0x0e0b08,150,900);
 S.add(new THREE.HemisphereLight(0x4a5260,0x1a1410,1.0));const FL=new THREE.PointLight(0xffa050,0,900,1.6);S.add(FL);
 const gT=tex(512,512,(c,w,h)=>{c.fillStyle='#1d1914';c.fillRect(0,0,w,h);const r=rng(8);for(let i=0;i<20000;i++){c.fillStyle=`rgba(${r()<.5?20:90},${r()<.5?16:72},${r()<.5?10:52},${r()*.3})`;c.fillRect(r()*w,r()*h,1+r()*3,1+r()*3);}c.strokeStyle='rgba(200,150,90,.35)';c.lineWidth=2;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*w/8,0);c.lineTo(i*w/8,h);c.stroke();c.beginPath();c.moveTo(0,i*h/8);c.lineTo(w,i*h/8);c.stroke();}});gT.wrapS=gT.wrapT=THREE.RepeatWrapping;gT.repeat.set(40,40);
 const gnd=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600),new THREE.MeshStandardMaterial({map:gT,roughness:1}));gnd.rotation.x=-Math.PI/2;S.add(gnd);
 const P=[];const r=rng(123);function sp(kind,n){for(let i=0;i<n;i++){const hot=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[i%3],transparent:true,depthWrite:false,blending:add,toneMapped:false}));const smk=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[(i+1)%3],transparent:true,depthWrite:false}));S.add(smk);S.add(hot);P.push({kind,hot,smk,a:r(),b:r(),c:r(),d:r(),rot:r()*6});}}
 sp('ball',240);sp('stem',110);sp('dust',150);sp('cap',150);
 const cond=new THREE.Mesh(new THREE.TorusGeometry(1,.06,12,128),new THREE.MeshBasicMaterial({map:glowT,color:0xdfe6ee,transparent:true,depthWrite:false,blending:add}));cond.rotation.x=Math.PI/2;S.add(cond);
 const gfl=new THREE.Mesh(new THREE.RingGeometry(.9,1,128),new THREE.MeshBasicMaterial({color:0xffd8a0,transparent:true,blending:add,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));gfl.rotation.x=-Math.PI/2;gfl.position.y=.5;S.add(gfl);
 const core=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xfff0d0,blending:add,transparent:true,depthWrite:false,toneMapped:false}));S.add(core);
 // burbuja de Hiroshima
 const hb=new THREE.Group();const hball=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[0],color:0xffc070,blending:add,transparent:true,depthWrite:false,toneMapped:false}));hball.scale.set(5,5,1);hb.add(hball);const hcore=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xfff0c0,blending:add,transparent:true,depthWrite:false,toneMapped:false}));hcore.scale.set(4,4,1);hb.add(hcore);
 const bub=new THREE.Mesh(new THREE.RingGeometry(4.6,5,96),new THREE.MeshBasicMaterial({color:0xffc888,transparent:true,blending:add,toneMapped:false,side:THREE.DoubleSide}));hb.add(bub);const bg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffa050,blending:add,transparent:true,depthWrite:false,opacity:.5}));bg.scale.set(16,16,1);hb.add(bg);hb.position.set(-14,34,30);S.add(hb);
 const cHot=[new THREE.Color(0xffffff),new THREE.Color(0xfff1b8),new THREE.Color(0xffb347),new THREE.Color(0xe0581a),new THREE.Color(0x7a2a0c)];function hotCol(T){T=clamp(T,0,1)*4;const i=Math.min(3,Math.floor(T));return cHot[i].clone().lerp(cHot[i+1],T-i);}
 const smokeA=new THREE.Color(0x4a3f36),smokeB=new THREE.Color(0xa89078),glowO=new THREE.Color(0xff7a2a);const Rf=9;const hgt=t=>Rf*.9+(t<.4?0:Math.pow(t-.4,1.3)*5.2);
 function frame(t){const h=hgt(t),rb=Rf*eo(clamp(t/.55,0,1))*(1+.05*t),torusU=ease(clamp((t-1.3)/2.4,0,1));const Rm=lerp(rb*.25,rb*1.25,torusU)+t*.6,rm=lerp(rb*.85,rb*.62,torusU);
  P.forEach(p=>{let x=0,y=0,z=0,sz=1,T=0,heat=0,so=0,ho=0;if(t<=0){p.hot.visible=p.smk.visible=false;return;}
   if(p.kind=='ball'||p.kind=='cap'){const ph=p.a*Math.PI*2;const th=p.b*Math.PI*2-t*(.9+p.c*.6)*torusU*1.4;const u=Math.acos(2*p.c-1),rr=Math.cbrt(p.d)*rb;const sx=rr*Math.sin(u)*Math.cos(ph),sy=rr*Math.cos(u),sz2=rr*Math.sin(u)*Math.sin(ph);const k=p.kind=='cap'?1:.85;const tx=(Rm+rm*k*Math.cos(th))*Math.cos(ph),ty=rm*k*Math.sin(th)*.8,tz=(Rm+rm*k*Math.cos(th))*Math.sin(ph);
    x=lerp(sx,tx,torusU);y=h+lerp(sy,ty,torusU);z=lerp(sz2,tz,torusU);const tur=1.2+t*.5;x+=Math.sin(t*1.7+p.a*20)*tur*.4;y+=Math.sin(t*1.3+p.b*20)*tur*.3;z+=Math.cos(t*1.5+p.c*20)*tur*.4;sz=(p.kind=='cap'?7:5.5)*(rb/Rf)*(1+torusU*.8)*(.7+p.d*.6);
    T=clamp((t-.15)/(4.2+p.d*2.5),0,1)*.9+(p.kind=='cap'?.1:0);const inner=clamp(.5-Math.cos(th)*.5,0,1);heat=(1-clamp((t-3.2-p.d*2)/3.5,0,1)*.75)*(.55+.45*inner);ho=clamp(t/.08,0,1)*heat;so=clamp((t-.6)/1.2,0,1)*(.55+.25*p.a);if(p.kind=='cap'){so*=clamp((t-1.2)/.8,0,1);ho*=clamp((t-1.0)/.6,0,1);}}
   else if(p.kind=='stem'){const e=clamp((t-1.0)/1.2,0,1);if(e<=0){p.hot.visible=p.smk.visible=false;return;}const yy=((p.a+t*.18)%1);y=yy*h*.92;const rad=lerp(Rf*.55,Rf*.28,clamp(yy*1.4,0,1))*(1+.25*Math.sin(t*2+p.b*9));const ang=p.b*Math.PI*2+t*.6;x=Math.cos(ang)*rad*p.c;z=Math.sin(ang)*rad*p.c;sz=(3.5+p.d*3)*(1+yy*.6)*e;T=.6+yy*.3;heat=(1-clamp((t-4.5)/3,0,1)*.7)*(.3+.7*yy)*.7;ho=heat*e;so=e*(.7+.3*p.a);}
   else{const e=clamp((t-.25)/2.5,0,1);if(e<=0){p.hot.visible=p.smk.visible=false;return;}const ang=p.a*Math.PI*2;const rad=Rf*.8+eo(e)*Rf*(3.2+p.b*1.6)+t*1.5;x=Math.cos(ang)*rad;z=Math.sin(ang)*rad;sz=(5+p.d*7)*(.5+e*.9);y=sz*.5+p.c*Rf*.4*(1+e);T=.8;heat=(1-e)*.25;ho=heat;so=clamp(e*3,0,1)*(.35+.25*p.c);}
   p.hot.visible=p.smk.visible=true;p.hot.position.set(x,y,z);p.smk.position.set(x,y+.2,z+.3);p.hot.scale.set(sz*1.05,sz*1.05,1);p.smk.scale.set(sz*1.15,sz*1.15,1);p.hot.material.rotation=p.rot+t*.15;p.smk.material.rotation=-p.rot-t*.1;
   p.hot.material.color.copy(hotCol(T));p.hot.material.opacity=clamp(ho,0,1)*.9;const lit=clamp(heat*1.4,0,1);p.smk.material.color.copy(smokeA.clone().lerp(smokeB,.35+.3*p.b).lerp(glowO,lit*.55));p.smk.material.opacity=clamp(so,0,1)*(.4+.4*(1-lit));});
  core.visible=t>0;core.position.set(0,h,0);const cs=rb*3.2*(1-clamp((t-.3)/2.2,0,1)*.6);core.scale.set(cs,cs,1);core.material.opacity=(1-clamp((t-.2)/2.6,0,1)*.85)*.8;
  FL.position.set(0,h,0);FL.intensity=t<=0?0:(t<.25?9000*(t/.25):9000*Math.exp(-(t-.25)*.7))+900;const cr=Rf*(1.5+clamp((t-1.2)/2,0,1)*2.2);cond.scale.set(cr,cr,cr);cond.position.y=h*.62;cond.material.opacity=clamp((t-1.1)/.5,0,1)*clamp(1-(t-2.4)/1.6,0,1)*.35;
  const gr=8+t*70;gfl.scale.set(gr,gr,1);gfl.material.opacity=t<=0?0:clamp(1-t/1.4,0,1)*.5;return h;}
 const gm=new THREE.MeshStandardMaterial({color:0xffcf90,emissive:0xff9a40,emissiveIntensity:.0,roughness:.5});const GT1=text3D('150 KILOTONES',5,.4,gm),GT2=text3D('10x HIROSHIMA',3.8,.4,gm);[GT1,GT2].forEach((g,i)=>{g.visible=false;});
 const cam=new THREE.PerspectiveCamera(40,W/H,.1,4000);
 return {s:S,cam,go(t){const gk=clamp((t-2.0)/.6,0,1);gm.emissiveIntensity=gk*1.6;gm.opacity=gk;gm.transparent=true;const hf=clamp(t/.4,0,1)*(1-clamp((t-1.5)/.3,0,1));hb.visible=hf>0;hb.scale.setScalar(Math.max(.001,hf));bub.rotation.z=t;hball.material.rotation=t*.5;hcore.material.opacity=.7+.3*Math.sin(t*20);
  const e=(t-1.6)*1.45;frame(e);const u=t/5;cam.position.set(lerp(-26,-10,u),lerp(42,36,u),lerp(150,170,ease(u)));cam.lookAt(0,lerp(20,24,ease(u)),0);cam.updateProjectionMatrix();},hbPos:()=>hb.position};})();
// ---------- Washington desde el satélite: anillos de daño ----------
const DCS=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x000000);const Wk=47.5,Hk=44.4;
 const mat=new THREE.MeshBasicMaterial({color:0xffffff});const pl=new THREE.Mesh(new THREE.PlaneGeometry(Wk,Hk),mat);s.add(pl);
 const cx=(-77.0091+77.30)/.55*Wk-Wk/2,cy=Hk/2-(39.10-38.8899)/.4*Hk;const C0=new THREE.Vector3(cx,cy,0);
 const ringM=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,toneMapped:false,side:THREE.DoubleSide});
 const fill5=new THREE.Mesh(new THREE.CircleGeometry(1,96),ringM(0xff2010,.28));const line5=new THREE.Mesh(new THREE.RingGeometry(.985,1,128),ringM(0xff3a2a,1));const fill7=new THREE.Mesh(new THREE.CircleGeometry(1,96),ringM(0xff9020,.13));const line7=new THREE.Mesh(new THREE.RingGeometry(.99,1,128),ringM(0xffa040,.9));
 const fb=new THREE.Mesh(new THREE.CircleGeometry(1,64),ringM(0xfff0c0,.95));const fbg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffd080,blending:add,transparent:true,depthWrite:false,toneMapped:false}));
 [fill7,line7,fill5,line5,fb,fbg].forEach((o,i)=>{o.position.copy(C0).setZ(.02+i*.01);s.add(o);});
 const cam=new THREE.PerspectiveCamera(36,W/H,.1,500);
 return {s,cam,C0,go(t){if(!mat.map&&TX.dc){mat.map=TX.dc;mat.needsUpdate=true;}const f=clamp(t/.15,0,1)*(1-clamp((t-.5)/1.2,0,1));fb.scale.setScalar(.6);fb.material.opacity=.95*clamp(t/.1,0,1)*(1-clamp((t-1.6)/1,0,1)*.8);fbg.scale.setScalar(4+16*f);fbg.material.opacity=f;
  const e5=eo(clamp((t-.3)/1.2,0,1)),e7=eo(clamp((t-.9)/1.2,0,1));fill5.scale.setScalar(5*e5+.001);line5.scale.setScalar(5*e5+.001);fill7.scale.setScalar(7*e7+.001);line7.scale.setScalar(7*e7+.001);
  const u=t/3.8;cam.position.set(cx+lerp(1,0,u),cy-lerp(9,6,u),lerp(30,24,ease(u)));cam.up.set(0,1,0);cam.lookAt(cx,cy+lerp(1.5,1,u),0);cam.updateProjectionMatrix();}};})();
// ---------- interceptor que despega entre nubes (cielo azul) ----------
const IC=(()=>{const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xdfeaff,0xf0f4f8,1.2));const k=new THREE.DirectionalLight(0xfff6ea,3.6);k.position.set(-30,50,40);s.add(k);
 const m=mkGBI(ENV_SKY);s.add(m);const pl=mkPlume(.75);pl.position.y=-8.6;m.add(pl);
 const SM=[];for(let i=0;i<90;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[i%3],transparent:true,depthWrite:false,color:0xf6f7f9}));s.add(sp);SM.push(sp);}
 const cam=new THREE.PerspectiveCamera(34,W/H,.5,3000);const dir=new THREE.Vector3(.55,.83,-.1).normalize(),V=60;const P0=new THREE.Vector3(-18,-30,-70);const pos=t=>P0.clone().addScaledVector(dir,V*t);
 return {s,cam,go(t){const p=pos(t);m.position.copy(p);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);m.rotateY(t*.4);animPlume(pl,t);
  SM.forEach((sp,i)=>{const age=i*.03+((t*40)%1)*.03;const q=pos(t-age).addScaledVector(dir,-9);sp.position.copy(q).add(new THREE.Vector3(Math.sin(i*1.7)*age*2,Math.cos(i*1.3)*age*1.5,0));const sz=2.2+age*9;sp.scale.set(sz,sz,1);sp.material.opacity=.95*clamp(1-age/2.7,0,1)*clamp(age/.04,0,1);sp.visible=t-age>-1.5;});
  const tgt=pos(t).addScaledVector(dir,2);cam.position.set(tgt.x+lerp(-6,-2,t/3.5),tgt.y-lerp(10,6,t/3.5),0);cam.lookAt(tgt);cam.updateProjectionMatrix();}};})();
// ---------- satélite infrarrojo ----------
const SA=(()=>{const s=new THREE.Scene();s.add(new THREE.AmbientLight(0xffffff,.35));const k=new THREE.DirectionalLight(0xffffff,3.6);k.position.set(-40,30,30);s.add(k);
 const sat=new THREE.Group();const gold=new THREE.MeshPhysicalMaterial({color:0xd8a848,metalness:1,roughness:.35,envMap:ENV_SKY,envMapIntensity:1.4});
 const foilT=tex(256,256,(g,w,h)=>{g.fillStyle='#c89a40';g.fillRect(0,0,w,h);const r=rng(4);for(let i=0;i<500;i++){const b=r()<.5;g.fillStyle=b?`rgba(255,230,150,${.08+r()*.12})`:`rgba(90,60,10,${.08+r()*.12})`;g.beginPath();g.moveTo(r()*w,r()*h);g.lineTo(r()*w,r()*h);g.lineTo(r()*w,r()*h);g.fill();}});
 const body=new THREE.Mesh(new THREE.BoxGeometry(2.4,3.2,2.4),new THREE.MeshPhysicalMaterial({map:foilT,metalness:.9,roughness:.4,envMap:ENV_SKY}));sat.add(body);
 const tube=new THREE.Mesh(new THREE.CylinderGeometry(.75,.8,3.4,40,1,true),gold);tube.position.set(0,-3.2,0);sat.add(tube);const lens=new THREE.Mesh(new THREE.CircleGeometry(.72,40),new THREE.MeshPhysicalMaterial({color:0x101828,metalness:.2,roughness:.05,clearcoat:1,envMap:ENV_SKY}));lens.rotation.x=Math.PI/2;lens.position.y=-4.88;sat.add(lens);
 const solT=tex(256,512,(g,w,h)=>{g.fillStyle='#0b1a3a';g.fillRect(0,0,w,h);g.strokeStyle='#8090b0';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(0,i*h/8);g.lineTo(w,i*h/8);g.stroke();}for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*w/4,0);g.lineTo(i*w/4,h);g.stroke();}});
 for(const sx of [-1,1]){const pn=new THREE.Mesh(new THREE.BoxGeometry(5.5,.06,2.2),new THREE.MeshPhysicalMaterial({map:solT,metalness:.6,roughness:.25,envMap:ENV_SKY}));pn.position.set(sx*4.5,.6,0);sat.add(pn);const arm=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,1.6),gold);arm.rotation.z=Math.PI/2;arm.position.set(sx*1.6,.6,0);sat.add(arm);}
 const ant=new THREE.Mesh(new THREE.SphereGeometry(.9,24,12,0,Math.PI*2,0,Math.PI/2.4),new THREE.MeshStandardMaterial({color:0xe8e8e8,side:THREE.DoubleSide,metalness:.3,roughness:.4}));ant.position.set(0,2.2,0);sat.add(ant);
 s.add(sat);const beam=new THREE.Mesh(new THREE.ConeGeometry(14,60,48,1,true),new THREE.ShaderMaterial({transparent:true,blending:add,depthWrite:false,side:THREE.DoubleSide,uniforms:{o:{value:0},t:{value:0}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float o,t;varying vec2 vU;void main(){float a=(1.-vU.y)*.25*o*(.7+.3*sin(vU.y*40.-t*10.));gl_FragColor=vec4(vec3(1.,.3,.15)*a,a);}'}));beam.position.set(0,-34.9,0);sat.add(beam);
 const flare=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xff6a30,blending:add,transparent:true,depthWrite:false,toneMapped:false}));s.add(flare);
 const cam=new THREE.PerspectiveCamera(34,W/H,.5,3000);
 return {s,cam,go(t){sat.position.set(lerp(3,-1,t/2.4),lerp(1,2,t/2.4),-48);sat.rotation.set(-.25,t*.15+.4,.18);beam.material.uniforms.o.value=clamp((t-.5)/.4,0,1);beam.material.uniforms.t.value=t;
  const fp=new THREE.Vector3(0,-64,0).applyEuler(sat.rotation).add(sat.position);flare.position.copy(fp);const f=clamp((t-.3)/.3,0,1);flare.scale.setScalar(10*f*(1+.2*Math.sin(t*30)));
  cam.position.set(0,0,0);cam.lookAt(0,-3,-48);cam.updateProjectionMatrix();}};})();
// ---------- espacio: vehículo de impacto contra la ojiva ----------
const KV=(()=>{const s=new THREE.Scene();s.add(new THREE.AmbientLight(0xffffff,.3));const k=new THREE.DirectionalLight(0xffffff,3.8);k.position.set(-30,40,30);s.add(k);const k2=new THREE.DirectionalLight(0x8fb8ff,1.5);k2.position.set(20,-30,10);s.add(k2);
 const kv=new THREE.Group();const gold=new THREE.MeshPhysicalMaterial({color:0xd8a848,metalness:1,roughness:.3,envMap:ENV_SKY,envMapIntensity:1.5});const wht=new THREE.MeshStandardMaterial({color:0xe8eaee,metalness:.3,roughness:.4,envMap:ENV_SKY});
 const tb=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,2.6,40),gold);tb.rotation.z=Math.PI/2;tb.position.x=1.4;kv.add(tb);const ln=new THREE.Mesh(new THREE.CircleGeometry(.5,32),new THREE.MeshPhysicalMaterial({color:0x0a1020,roughness:.05,clearcoat:1,envMap:ENV_SKY}));ln.rotation.y=Math.PI/2;ln.position.x=2.71;kv.add(ln);
 const bd=new THREE.Mesh(new THREE.CylinderGeometry(.75,.85,1.6,10),wht);bd.rotation.z=Math.PI/2;kv.add(bd);
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const th=new THREE.Mesh(new THREE.CylinderGeometry(.12,.2,.7,12),wht);th.position.set(-.3,Math.cos(a)*1.0,Math.sin(a)*1.0);th.rotation.x=a;kv.add(th);const tk=new THREE.Mesh(new THREE.SphereGeometry(.32,16,12),wht);tk.position.set(-.9,Math.cos(a+.5)*.7,Math.sin(a+.5)*.7);kv.add(tk);}
 const puff=[0,1,2].map(i=>{const p=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xcfe6ff,blending:add,transparent:true,depthWrite:false}));p.position.set(-.3,i==0?1.6:-1.6,i==2?1.6:0);kv.add(p);return p;});
 s.add(kv);
 const rv=new THREE.Mesh(new THREE.ConeGeometry(.55,2.2,40),new THREE.MeshPhysicalMaterial({color:0x2a2420,metalness:.5,roughness:.45,envMap:ENV_SKY}));s.add(rv);
 // choque: bola de fuego y escombros
 const FB=[];for(let i=0;i<70;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:PT[i%3],blending:i%4==0?THREE.NormalBlending:add,transparent:true,depthWrite:false,toneMapped:false}));sp.userData={d:new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),v:.6+Math.random()};s.add(sp);FB.push(sp);}
 const DB=[];const dm=new THREE.MeshStandardMaterial({color:0x5a5048,metalness:.6,roughness:.5});for(let i=0;i<60;i++){const d=new THREE.Mesh(new THREE.TetrahedronGeometry(.08+Math.random()*.18),dm);d.userData={d:new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),v:4+Math.random()*10,r:new THREE.Vector3(Math.random(),Math.random(),Math.random())};s.add(d);DB.push(d);}
 const flash=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffffff,blending:add,transparent:true,depthWrite:false,toneMapped:false}));s.add(flash);
 const cam=new THREE.PerspectiveCamera(34,W/H,.3,3000);const HIT=new THREE.Vector3(0,0,-30);
 return {s,cam,go(t,mode){const tc=mode=='choque'?t+2.6:t;const th=2.85;// momento del choque
  const kp=HIT.clone().add(new THREE.Vector3(-(th-tc)*6,-(th-tc)*1.2,0)),rp=HIT.clone().add(new THREE.Vector3((th-tc)*7,(th-tc)*.6,0));
  const hit=tc>=th;kv.visible=rv.visible=!hit;kv.position.copy(kp);kv.rotation.set(0,0,.2+Math.sin(tc*3)*.02);rp.y+=0;rv.position.copy(rp);rv.rotation.set(0,0,Math.PI/2+.08);
  puff.forEach((p,i)=>{const o=Math.max(0,Math.sin(tc*11+i*2.1));p.scale.setScalar(.9*o);});
  const e=tc-th;flash.visible=e>0;flash.position.copy(HIT);flash.scale.setScalar(e>0?18*Math.exp(-e*4)+3*Math.exp(-e):0);
  FB.forEach((sp,i)=>{sp.visible=e>0;if(e<=0)return;const r=sp.userData.v*(1-Math.exp(-e*3))*5;sp.position.copy(HIT).addScaledVector(sp.userData.d,r);const sz=1.5+e*2.2;sp.scale.set(sz,sz,1);const T=clamp(e/2.6,0,1);if(i%4==0){sp.material.color.setRGB(.22,.2,.19);sp.material.opacity=clamp(1-e/2.2,0,1)*.45;}else{sp.material.color.setRGB(1,lerp(.85,.3,T),lerp(.45,.05,T));sp.material.opacity=clamp(1-e/2.4,0,1)*.9;}});
  DB.forEach(d=>{d.visible=e>0;if(e<=0)return;d.position.copy(HIT).addScaledVector(d.userData.d,d.userData.v*e);d.rotation.set(d.userData.r.x*e*9,d.userData.r.y*e*9,0);});
  if(mode=='choque'){cam.position.set(lerp(-3,0,t/2),lerp(3,2,t/2),HIT.z+lerp(36,32,t/2));cam.lookAt(HIT);}else{cam.position.set(kp.x-lerp(12,8,t/2.6),kp.y+4,kp.z+lerp(34,30,t/2.6));cam.lookAt(kp.x+2.5,kp.y-1,kp.z);}
  cam.updateProjectionMatrix();}};})();

// ---------- espacio: la punta se abre y las ojivas se separan ----------
const MV=(()=>{const s=new THREE.Scene();s.add(new THREE.AmbientLight(0xffffff,.35));const k=new THREE.DirectionalLight(0xfff4e0,3.8);k.position.set(-30,40,30);s.add(k);const k2=new THREE.DirectionalLight(0x8fb8ff,1.4);k2.position.set(20,-30,10);s.add(k2);
 const whM=new THREE.MeshPhysicalMaterial({color:0xd9a441,metalness:1,roughness:.28,clearcoat:.6,envMap:ENV_SKY,envMapIntensity:1.6,emissive:0x2a1600});
 const busM=new THREE.MeshStandardMaterial({color:0x8a8f96,metalness:.8,roughness:.4,envMap:ENV_SKY});const dk=new THREE.MeshPhysicalMaterial({color:0x1c1f22,metalness:.6,roughness:.3,clearcoat:.8,envMap:ENV_SKY,side:THREE.DoubleSide});
 const G=new THREE.Group();s.add(G);
 const bus=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.05,.6,40),busM);G.add(bus);
 for(let i=0;i<4;i++){const th=new THREE.Mesh(new THREE.CylinderGeometry(.08,.14,.3,10),busM);const a=i/4*Math.PI*2+.4;th.position.set(Math.cos(a)*1.02,-.1,Math.sin(a)*1.02);th.rotation.z=Math.PI/2;th.rotation.y=-a;G.add(th);}
 // dos mitades de la cofia
 const np=[];for(let i=0;i<=30;i++){const u=i/30;np.push(new THREE.Vector2(Math.max(.05,1.2*Math.pow(Math.max(0,1-Math.pow(u,2.2)),.62)),u*4.2));}
 const halves=[0,1].map(h=>{const m=new THREE.Mesh(new THREE.LatheGeometry(np,48,h*Math.PI,Math.PI),dk);m.position.y=.3;G.add(m);return m;});
 const RV=[0,1,2].map(i=>{const g=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(.36,1.7,32),whM);c.position.y=.85;g.add(c);const a=i/3*Math.PI*2;g.userData={a,d:new THREE.Vector3(Math.cos(a)*.9,1,Math.sin(a)*.9).normalize()};G.add(g);return g;});
 const puffs=RV.map(()=>{const p=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xcfe6ff,blending:add,transparent:true,depthWrite:false}));s.add(p);return p;});
 const trails=RV.map(()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1,6,1,true),new THREE.MeshBasicMaterial({color:0xbfe0ff,transparent:true,opacity:.5,blending:add,depthWrite:false}));s.add(m);return m;});
 const cam=new THREE.PerspectiveCamera(34,W/H,.3,3000);
 return {s,cam,go(t){G.position.set(0,0,-20);G.rotation.set(.35,t*.15,-.55);
  const o=eo(clamp((t-.15)/.9,0,1));halves.forEach((h,i)=>{const sg=i?1:-1;h.position.set(sg*o*2.4,.3+o*1.2,0);h.rotation.z=-sg*o*.9;});
  RV.forEach((g,i)=>{const e=Math.max(0,t-.7-i*.25);const a=g.userData.a;const base=new THREE.Vector3(Math.cos(a)*.52,.35,Math.sin(a)*.52);g.position.copy(base).addScaledVector(g.userData.d,e*e*1.6+e*1.2);g.rotation.set(Math.sin(a)*e*.15,0,-Math.cos(a)*e*.15);
   G.updateMatrixWorld();const wp=g.getWorldPosition(new THREE.Vector3());puffs[i].position.copy(wp);puffs[i].scale.setScalar(e>0&&e<.35?2.2*(1-e/.35):0);
   const bp=G.localToWorld(base.clone());const len=wp.distanceTo(bp);const tr=trails[i];tr.visible=e>0.05;tr.position.copy(bp).lerp(wp,.5);tr.scale.set(1,Math.max(.01,len),1);tr.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),wp.clone().sub(bp).normalize());});
  cam.position.set(lerp(-3,-2,t/2.6),lerp(1.5,2.5,t/2.6),lerp(6,3,t/2.6));cam.lookAt(0,lerp(1,2.5,t/2.6),-20);cam.updateProjectionMatrix();}};})();
