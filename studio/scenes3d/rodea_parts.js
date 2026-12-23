// ---------- EE. UU. rodea a China: mapa 3D del Indo-Pacífico (lon 88..162, lat 52..-38, Mercator) ----------
ld('ipD','indopac_day.jpg');ld('ipN','indopac_night.jpg');ld('ipCN','ip_cn.png');ld('ipAL','ip_al.png');ld('ipBD','ip_bord.png');
function flagTex(code){return tex(192,128,(g,w,h)=>{
 if(code=='cn'){g.fillStyle='#de2910';g.fillRect(0,0,w,h);const st=(x,y,r,a)=>{g.beginPath();for(let i=0;i<10;i++){const q=-Math.PI/2+i*Math.PI/5+(a||0),rr=i%2?r*.38:r;g.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr);}g.closePath();g.fillStyle='#ffde00';g.fill();};st(32,32,19);[[64,13],[76,26],[76,44],[64,56]].forEach(p=>st(p[0],p[1],7,.4));}
 else if(code=='us'){for(let i=0;i<13;i++){g.fillStyle=i%2?'#fff':'#b22234';g.fillRect(0,i*h/13,w,h/13+1);}g.fillStyle='#3c3b6e';g.fillRect(0,0,w*.42,h*7/13);g.fillStyle='#fff';for(let i=0;i<5;i++)for(let j=0;j<6;j++)g.fillRect(6+j*13,5+i*13,4,4);}
});}
const AP=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x000000);
 const L0=88,L1=162,A0=52,A1=-38;const Wm=160,Hm=160*6630/4800;const my=l=>Math.log(Math.tan((90+l)*Math.PI/360));const m0=my(A1),m1=my(A0);
 const xy=(lat,lon,z)=>new THREE.Vector3((lon-L0)/(L1-L0)*Wm-Wm/2,(my(lat)-m0)/(m1-m0)*Hm-Hm/2,z||0);
 const mat=new THREE.ShaderMaterial({uniforms:{d:{value:null},n:{value:null},k:{value:0},li:{value:1}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D d,n;uniform float k,li;varying vec2 vU;void main(){vec3 a=texture2D(d,vU).rgb*vec3(1.02,1.06,1.12);vec3 b=texture2D(n,vU).rgb;float L=dot(b,vec3(.3,.59,.11));vec3 nb=b*.5+vec3(1.,.7,.35)*smoothstep(.04,.35,L)*.9*li;vec3 dn=a*.035+nb;vec3 c=mix(dn,a,k);float e=smoothstep(0.,.05,vU.x)*smoothstep(1.,.95,vU.x)*smoothstep(0.,.04,vU.y)*smoothstep(1.,.96,vU.y);gl_FragColor=vec4(pow(max(c*e,0.),vec3(1./2.2)),1.);}'});
 const pl=new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),mat);s.add(pl);
 const lay=(z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,toneMapped:false}));m.position.z=z;s.add(m);return m;};
 const AL=lay(.03),CN=lay(.05),BD=lay(.07);
 const add_=o=>{s.add(o);return o;};
 const glow=(col,sz)=>{const g=add_(new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:col,blending:add,transparent:true,depthWrite:false,toneMapped:false})));g.scale.set(sz,sz,1);g.visible=false;return g;};
 const tubes={};function tube(key,curve,p,r,col,op){const old=tubes[key];if(old){s.remove(old);old.geometry.dispose();old.material.dispose();tubes[key]=null;}if(p<=.005)return;const n=Math.max(2,Math.round(p*120));const sub=new THREE.CatmullRomCurve3(curve.getPoints(120).slice(0,n+1));const m=new THREE.Mesh(new THREE.TubeGeometry(sub,n*2,r,6,false),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op==null?1:op,toneMapped:false,depthWrite:false,blending:op==null?THREE.NormalBlending:add}));s.add(m);tubes[key]=m;}
 function beam(key,curve,p,r,col){tube(key,curve,p,r*.45,0xffffff);tube(key+'g',curve,p,r*2.4,col,.5);}
 function clearT(){for(const k in tubes){if(tubes[k]){s.remove(tubes[k]);tubes[k].geometry.dispose();tubes[k]=null;}}}
 const PUL=Array.from({length:30},()=>add_(new THREE.Mesh(new THREE.RingGeometry(.86,1,96),new THREE.MeshBasicMaterial({color:0x5fe8ff,transparent:true,blending:add,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}))));let pk=0;
 function pulse(P,t,sz,col,o){for(let j=0;j<3;j++){const r=PUL[pk++%PUL.length];r.visible=true;r.material.color.set(col||0x5fe8ff);const ph=(t*.9+j/3)%1;r.position.copy(P).setZ(.12);r.scale.setScalar(sz*(.15+ph));r.material.opacity=(1-ph)*.95*(o==null?1:o);}}
 const GL=Array.from({length:30},()=>glow(0x7fe8ff,1));let gk=0;
 function dot(P,sz,col,o){const g=GL[gk++%GL.length];g.visible=true;g.material.color.set(col||0x7fe8ff);g.material.opacity=o==null?1:o;g.position.copy(P).setZ(.3);g.scale.set(sz,sz,1);}
 // abanicos de radar
 const fanMat=()=>new THREE.ShaderMaterial({transparent:true,blending:add,depthWrite:false,side:THREE.DoubleSide,uniforms:{o:{value:0},col:{value:new THREE.Color(1,.5,.12)}},vertexShader:'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float o;uniform vec3 col;varying vec2 vP;void main(){float d=length(vP);float an=atan(vP.y,vP.x);float sp=.35;float ed=smoothstep(.03,0.,sp-abs(an))*1.6;float rim=smoothstep(.04,0.,abs(d-.985))*.9;float fill=(.3+.6*(1.-d))*(1.-smoothstep(.97,1.,d));float a=(fill+ed*(1.-d*.55)+rim)*o;gl_FragColor=vec4(col*a+vec3(1.,.9,.7)*ed*.35*o,a);}'});
 const FANS=[0,1,2,3].map(()=>{const m=add_(new THREE.Mesh(new THREE.CircleGeometry(1,64,-.35,.7),fanMat()));m.visible=false;return m;});
 function fan(k,P,o,R,rot){const m=FANS[k];m.visible=o>0;m.position.copy(P).setZ(.2+k*.01);m.scale.setScalar(R);m.rotation.z=rot;m.material.uniforms.o.value=o;}
 // muro de luz a lo largo de la cadena de islas
 const CH=[[38.5,128.6],[35.5,134],[33.2,130.3],[29.5,129.6],[26.3,127.8],[24.2,123.8],[23.5,121.4],[18.5,121.5],[13.5,123.8],[9.5,118.5],[5.5,116.6],[1.5,118.5],[-4.5,124.5],[-9.5,128.5],[-12.4,130.8]];
 const chainC=new THREE.CatmullRomCurve3(CH.map(p=>xy(p[0],p[1],.25)));
 const wallG=(()=>{const N=200,pos=[],uv=[],idx=[];const pts=chainC.getPoints(N);pts.forEach((p,i)=>{pos.push(p.x,p.y,0,p.x,p.y,1);uv.push(i/N,0,i/N,1);if(i<N){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);return g;})();
 const wall=add_(new THREE.Mesh(wallG,new THREE.ShaderMaterial({transparent:true,blending:add,depthWrite:false,side:THREE.DoubleSide,uniforms:{o:{value:0},p:{value:0},t:{value:0}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float o,p,t;varying vec2 vU;void main(){if(vU.x>p)discard;float v=vU.y;float a=(1.-v)*(1.-v)*.8+smoothstep(.04,0.,abs(fract(v*6.-t*1.5)-.5)-.44)*.25*(1.-v);a+=smoothstep(.01,0.,p-vU.x)*.6;gl_FragColor=vec4(vec3(.35,.85,1.)*a*o,a*o);}'})));
 wall.visible=false;
 // barcos 3D (destructores chinos, portaaviones de EE. UU.)
 const steel=new THREE.MeshStandardMaterial({color:0x8c939b,roughness:.5,metalness:.4,envMap:ENV_SKY}),dk=new THREE.MeshStandardMaterial({color:0x4c535b,roughness:.6,metalness:.3,envMap:ENV_SKY});
 function hullShape(L,B){const sh=new THREE.Shape();sh.moveTo(-L/2,-B*.42);sh.lineTo(L*.18,-B/2);sh.quadraticCurveTo(L*.42,-B*.38,L/2,0);sh.quadraticCurveTo(L*.42,B*.38,L*.18,B/2);sh.lineTo(-L/2,B*.42);sh.closePath();return sh;}
 function flagSpr(code,sz){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:flagTex(code),toneMapped:false,depthTest:false}));sp.scale.set(sz*1.5,sz,1);return sp;}
 function mkShip(code){const G=new THREE.Group();const h=new THREE.Mesh(new THREE.ExtrudeGeometry(hullShape(2.4,.36),{depth:.16,bevelEnabled:false}),steel);G.add(h);
  const sup=new THREE.Mesh(new THREE.BoxGeometry(.7,.24,.22),dk);sup.position.set(-.05,0,.27);G.add(sup);const br=new THREE.Mesh(new THREE.BoxGeometry(.3,.2,.16),steel);br.position.set(.25,0,.45);G.add(br);
  const ms=new THREE.Mesh(new THREE.CylinderGeometry(.02,.03,.45,6),dk);ms.rotation.x=Math.PI/2;ms.position.set(.05,0,.6);G.add(ms);const gun=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.08,10),dk);gun.rotation.x=Math.PI/2;gun.position.set(.75,0,.2);G.add(gun);
  const wk=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.5),new THREE.MeshBasicMaterial({map:glowT,color:0xdff6ff,transparent:true,opacity:.5,blending:add,depthWrite:false}));wk.position.set(-2.4,0,.02);G.add(wk);
  const f=flagSpr(code,.42);f.position.set(0,0,1.15);G.add(f);G.visible=false;s.add(G);G.userData.wk=wk;return G;}
 function mkCarrier(){const G=new THREE.Group();const h=new THREE.Mesh(new THREE.ExtrudeGeometry(hullShape(3.3,.62),{depth:.2,bevelEnabled:false}),dk);G.add(h);
  const deck=new THREE.Mesh(new THREE.BoxGeometry(3.3,.8,.04),new THREE.MeshStandardMaterial({color:0x3a3e44,roughness:.8}));deck.position.set(-.05,.02,.22);deck.rotation.z=.04;G.add(deck);
  const ln=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.02),new THREE.MeshBasicMaterial({color:0xfff2a0}));ln.position.set(-.1,0,.245);ln.rotation.z=.09;G.add(ln);
  const isl=new THREE.Mesh(new THREE.BoxGeometry(.32,.12,.36),steel);isl.position.set(.25,-.3,.42);G.add(isl);
  for(let i=0;i<6;i++){const j=new THREE.Mesh(new THREE.ConeGeometry(.05,.18,3),steel);j.rotation.z=-Math.PI/2;j.rotation.x=Math.PI/2;j.position.set(-1+i*.3,.18,.26);G.add(j);}
  const wk=new THREE.Mesh(new THREE.PlaneGeometry(4.5,.8),new THREE.MeshBasicMaterial({map:glowT,color:0xdff6ff,transparent:true,opacity:.5,blending:add,depthWrite:false}));wk.position.set(-3.4,0,.02);G.add(wk);
  const f=flagSpr('us',.5);f.position.set(0,0,1.3);G.add(f);G.visible=false;s.add(G);return G;}
 const SH=[0,1,2,3,4].map(()=>mkShip('cn'));const CV=mkCarrier();
 s.add(new THREE.HemisphereLight(0xdfe8ff,0x223344,1.4));const dl=new THREE.DirectionalLight(0xffffff,2.4);dl.position.set(-40,-60,120);s.add(dl);
 const cam=new THREE.PerspectiveCamera(40,W/H,.1,3000);cam.up.set(0,0,1);
 function look(p,t,fov){cam.position.copy(p);cam.lookAt(t);cam.fov=fov||40;cam.updateProjectionMatrix();}
 function reset(){[...PUL,...GL].forEach(o=>o.visible=false);pk=0;gk=0;FANS.forEach(f=>f.visible=false);SH.forEach(x=>x.visible=false);CV.visible=false;wall.visible=false;clearT();}
 function prep(){if(!mat.uniforms.d.value&&TX.ipD){mat.uniforms.d.value=TX.ipD;mat.uniforms.n.value=TX.ipN;CN.material.map=TX.ipCN;AL.material.map=TX.ipAL;BD.material.map=TX.ipBD;[CN,AL,BD].forEach(m=>m.material.needsUpdate=true);}}
 return {s,cam,xy,mat,CN,AL,BD,beam,tube,pulse,dot,fan,wall,chainC,SH,CV,look,reset,prep,clearT};})();
// ---------- soldados de EE. UU. sobre el mapa (figura humana por partes, uniforme de camuflaje, casco y fusil) ----------
const camoS=tex(256,256,(g,w,h)=>{g.fillStyle='#7a7458';g.fillRect(0,0,w,h);const r=rng(12);const C=['#5b5a3e','#8f8665','#4a4232','#a39a78'];for(let i=0;i<160;i++){g.fillStyle=C[i%4];g.beginPath();g.ellipse(r()*w,r()*h,4+r()*14,3+r()*9,r()*3,0,7);g.fill();}});
camoS.wrapS=camoS.wrapT=THREE.RepeatWrapping;
const SOLM={u:new THREE.MeshStandardMaterial({map:camoS,roughness:.85}),u2:new THREE.MeshStandardMaterial({map:camoS,color:0xcfcfcf,roughness:.9}),sk:new THREE.MeshStandardMaterial({color:0xc08a68,roughness:.7}),sk2:new THREE.MeshStandardMaterial({color:0x8a5a3c,roughness:.7}),
 hel:new THREE.MeshStandardMaterial({color:0x6e6a4e,roughness:.7}),bt:new THREE.MeshStandardMaterial({color:0x5a4a36,roughness:.6}),gun:new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:.4,metalness:.5}),vest:new THREE.MeshStandardMaterial({color:0x6a664a,roughness:.8})};
function mkSoldier(dark){const M=SOLM;const O=new THREE.Group(),G=new THREE.Group();G.rotation.x=Math.PI/2;O.add(G);const sk=dark?M.sk2:M.sk;
 const cyl=(a,b,h,m)=>new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,12),m);const sph=(r,m)=>new THREE.Mesh(new THREE.SphereGeometry(r,14,10),m);
 const H=new THREE.Group();H.position.y=.94;G.add(H);const pel=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.14,4,12),M.u);pel.rotation.z=Math.PI/2;H.add(pel);
 const T=new THREE.Group();H.add(T);const prof=[[0,0],[.15,0],[.165,.08],[.16,.18],[.18,.3],[.2,.42],[.19,.5],[.15,.56],[.07,.6],[0,.6]].map(q=>new THREE.Vector2(q[0],q[1]));
 const ch=new THREE.Mesh(new THREE.LatheGeometry(prof,18),M.u);ch.scale.set(1.25,1,.8);ch.position.y=.02;T.add(ch);
 const vs=new THREE.Mesh(new THREE.BoxGeometry(.4,.32,.3),M.vest);vs.position.y=.36;T.add(vs);for(const s of [-1,1]){const pc=new THREE.Mesh(new THREE.BoxGeometry(.09,.1,.05),M.vest);pc.position.set(s*.1,.3,-.17);T.add(pc);}
 const nk=cyl(.05,.055,.1,sk);nk.position.y=.62;T.add(nk);const HD=new THREE.Group();HD.position.y=.73;T.add(HD);const hd=sph(.1,sk);hd.scale.set(.88,1.08,.98);HD.add(hd);
 const hm=new THREE.Mesh(new THREE.SphereGeometry(.125,16,10,0,Math.PI*2,0,Math.PI*.52),M.hel);hm.position.y=.025;HD.add(hm);const rim=new THREE.Mesh(new THREE.TorusGeometry(.122,.012,6,20),M.hel);rim.rotation.x=Math.PI/2;rim.position.y=.03;HD.add(rim);
 const ARM=[];for(const s of [-1,1]){const S=new THREE.Group();S.position.set(s*.21,.5,0);T.add(S);S.add(sph(.07,M.u));const u=new THREE.Mesh(new THREE.CapsuleGeometry(.06,.2,6,10),M.u);u.position.y=-.15;S.add(u);
  const E=new THREE.Group();E.position.y=-.3;S.add(E);const f=new THREE.Mesh(new THREE.CapsuleGeometry(.05,.19,6,10),M.u);f.position.y=-.13;E.add(f);const hn=sph(.045,sk);hn.position.y=-.28;E.add(hn);ARM.push([S,E]);}
 // fusil cruzado sobre el pecho
 const gn=new THREE.Group();gn.position.set(0,.38,-.22);gn.rotation.z=.9;T.add(gn);const bd=new THREE.Mesh(new THREE.BoxGeometry(.06,.62,.07),M.gun);gn.add(bd);const mg=new THREE.Mesh(new THREE.BoxGeometry(.05,.12,.06),M.gun);mg.position.set(.05,-.02,0);gn.add(mg);
 ARM[0][0].rotation.set(.7,0,.5);ARM[0][1].rotation.x=1.4;ARM[1][0].rotation.set(.6,0,-.4);ARM[1][1].rotation.x=1.2;
 const LEG=[];for(const s of [-1,1]){const L=new THREE.Group();L.position.set(s*.095,0,0);H.add(L);const th=cyl(.1,.08,.46,M.u2);th.position.y=-.22;L.add(th);const kn=sph(.075,M.u2);kn.position.y=-.45;L.add(kn);
  const K=new THREE.Group();K.position.y=-.45;L.add(K);const sn=cyl(.078,.062,.44,M.u2);sn.position.y=-.21;K.add(sn);const b=new THREE.Mesh(new THREE.BoxGeometry(.11,.1,.24),M.bt);b.position.set(0,-.44,-.04);K.add(b);LEG.push([L,K]);}
 O.userData={LEG,T};return O;}
const TROOPS=(()=>{const L=[];const r=rng(31);for(let i=0;i<5;i++)for(let j=0;j<6;j++){const s=mkSoldier(r()<.3);s.userData.g=[i,j];s.userData.ph=r()*6;s.visible=false;AP.s.add(s);L.push(s);}return L;})();
function troops(t,C,sc){// formación sobre Corea del Sur: caen desde arriba y marchan en el sitio
 TROOPS.forEach((s,k)=>{const [i,j]=s.userData.g;const d=k*.035;const a=clamp((t-.2-d)/.45,0,1);s.visible=a>0;if(!a)return;
  s.position.set(C.x+(i-2)*1.25+(j%2)*.4,C.y+(2.5-j)*1.15,lerp(6,0,eo(a))+.1);s.rotation.z=Math.PI;s.scale.setScalar(sc);
  const w=Math.sin(t*6+s.userData.ph)*(a>=1?1:0);s.userData.LEG.forEach(([L,K],q)=>{const v=q?-w:w;L.rotation.x=v*.35;K.rotation.x=-Math.max(0,-v)*.5;});});}
