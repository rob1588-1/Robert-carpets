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
