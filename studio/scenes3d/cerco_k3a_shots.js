//CUTS=[0,12.2]
//PARTS=cerco_comun,cerco_comun3,corea_misil,corea_geo,corea_comun,corea_monte,cerco_modelos2,corea_obus,corea_cn,tum_data
// ===== LA JUGADA DE KIM (1) · 0 el río Tumen con relieve real (Sentinel-2) · 1 la compuerta con dos candados =====
ld('tuD','tum_day.jpg',1);ld('tuH','tum_h.png',1);ld('tuM','tum_m.png',1);ld('tuR','tum_r.png',1);ld('roc','campo/rocoso_dif.jpg');
// 1 unidad = 100 m
const TU=(()=>{const s=new THREE.Scene(),E=TUM.E,KX=822,KZ=1111,LO=130.66,LA=42.40,xy=(la,lo,h)=>V3((lo-LO)*KX,h||0,-(la-LA)*KZ),a=xy(E[3],E[0]),b=xy(E[1],E[2]);const f=v=>({value:v});const SUN=V3(-.62,.42,-.42).normalize();
 let HD=null;const hAt=(x,z)=>{if(!HD)return 0;const u=clamp((x-a.x)/(b.x-a.x),0,.9999)*HD.w|0,v=clamp((z-a.z)/(b.z-a.z),0,.9999)*HD.h|0;return HD.d[v*HD.w+u]/100*HK;};const HK=3.4;
 const u={d:f(null),h:f(null),m:f(null),r:f(null),bx:f(new THREE.Vector4(a.x,b.x,a.z,b.z)),sun:f(SUN),hk:f(HK/100),t:f(0),cn:f(0),ru:f(0),kp:f(0),rv:f(0),last:f(0),i3:f(40/255+200/255*TUM.i3/TUM.rio.length)};
 const VS='uniform sampler2D h;uniform vec4 bx;uniform float hk;varying vec2 q;varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);q=vec2((p.x-bx.x)/(bx.y-bx.x),(p.z-bx.z)/(bx.w-bx.z));p.y=texture2D(h,q).r*hk;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}';
 const FS=NOISE+`uniform sampler2D d,h,m,r;uniform vec4 bx;uniform vec3 sun;uniform float hk,t,cn,ru,kp,rv,last,i3;varying vec2 q;varying vec3 w;
 void main(){vec2 uv=vec2(q.x,1.-q.y);vec3 c=pow(texture2D(d,uv).rgb,vec3(2.2));vec3 M=texture2D(m,uv).rgb;vec4 R=texture2D(r,uv);vec2 e=vec2(1./2800.,1./2610.)*1.3;
  vec2 g=vec2(texture2D(h,q+vec2(e.x,0.)).r-texture2D(h,q-vec2(e.x,0.)).r,texture2D(h,q+vec2(0.,e.y)).r-texture2D(h,q-vec2(0.,e.y)).r)*hk/(2.*e*vec2(bx.y-bx.x,bx.w-bx.z));
  float sea=smoothstep(.35,.75,M.b),riv=R.r;vec3 n=normalize(vec3(-g.x*1.25,1.,-g.y*1.25));float nl=max(dot(n,sun),0.)/sun.y;
  vec3 V=normalize(cameraPosition-w);float det=ns(w.xz*1.7)*.5+ns(w.xz*4.3)*.5;
  c=c*mix(vec3(.34,.44,.66),vec3(1.62,1.36,1.02),clamp(nl*.80-.12,0.,1.3))*(.86+.28*det);
  // mar
  float pl=clamp((pow(textureLod(d,uv,5.5).g,2.2)-.010)*16.,0.,1.);vec3 sc=mix(vec3(.012,.060,.095),vec3(.085,.155,.135),pl*.8);vec2 wv=vec2(ns(w.xz*.55+t*.25)-.5,ns(w.xz*.55+9.-t*.2)-.5)*.10+vec2(ns(w.xz*1.7-t*.5)-.5,ns(w.xz*1.7+4.+t*.4)-.5)*.05;
  vec3 N=normalize(vec3(wv.x,1.,wv.y));float fr=.02+.98*pow(1.-max(dot(N,V),0.),5.);sc=mix(sc,vec3(.46,.58,.70),fr*.8);sc+=vec3(1.,.86,.66)*pow(max(dot(reflect(-sun,N),V),0.),90.)*.5;c=mix(c,sc*vec3(.9,1.05,1.15),sea);
  // paises
  float land=1.-sea;float K=M.r,RU=M.g*land,KP=(1.-smoothstep(.15,.85,M.r+M.g))*land;vec2 st=vec2(1./2800.,1./2610.)*2.2;
  vec3 m1=texture2D(m,uv+st).rgb,m2=texture2D(m,uv-st).rgb,m3=texture2D(m,uv+vec2(st.x,-st.y)).rgb,m4=texture2D(m,uv+vec2(-st.x,st.y)).rgb;
  float eK=clamp(abs(m1.r-m2.r)+abs(m3.r-m4.r),0.,1.);
  float lu=dot(c,vec3(.3,.6,.1));vec3 cr=mix(c,vec3(lu),.55);
  c=mix(c,cr*vec3(2.4,.34,.26)+vec3(.085,.004,.002),K*cn*.80);c=mix(c,cr*vec3(.55,.95,2.1)+vec3(.002,.012,.055),RU*ru*.62);c=mix(c,cr*vec3(2.1,1.45,.42)+vec3(.045,.026,.0),KP*kp*.55);
  c=mix(c,vec3(1.,.16,.08),eK*cn*.85);
  // rio: luz que baja hasta donde llega rv (0..1) y ultimo tramo en blanco
  float pr=(R.g-40./255.)/(200./255.);float on=smoothstep(rv+.012,rv-.012,pr)*step(.1,R.g);float fl=.75+.35*ns(vec2(pr*130.-t*2.2,1.));vec3 rc=mix(vec3(.10,.55,.95),vec3(1.,.93,.80),step(i3,R.g)*last);c=mix(c,rc*fl,riv*on*.92);
  // bruma
  float D=length(cameraPosition-w);float ed=max(smoothstep(.02,.0,q.x)+smoothstep(.98,1.,q.x),smoothstep(.985,1.,q.y));float hz=clamp(1.-exp(-pow(D/1150.,3.4)),0.,1.);hz=max(hz,smoothstep(.16,.0,q.y)*.9);c=mix(c,vec3(.52,.66,.82),hz);
  gl_FragColor=vec4(pow(clamp(c*1.10,0.,1.),vec3(1./2.2)),1.);}`;
 const gg=new THREE.PlaneGeometry(b.x-a.x,b.z-a.z,1300,1200);const gm=new THREE.Mesh(gg,new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS}));gm.rotation.x=-Math.PI/2;gm.position.set((a.x+b.x)/2,0,(a.z+b.z)/2);gm.frustumCulled=false;s.add(gm);s.background=new THREE.Color().setRGB(.52,.66,.82);
 const init=()=>{if(HD||!TX.tuH)return;const im=TX.tuH.image,cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const p=g.getImageData(0,0,im.width,im.height).data,D=new Float32Array(im.width*im.height);for(let i=0;i<D.length;i++)D[i]=(p[i*4]*256+p[i*4+1])/65535*1200;HD={d:D,w:im.width,h:im.height};const t=new THREE.DataTexture(D,im.width,im.height,THREE.RedFormat,THREE.FloatType);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;u.h.value=t;u.d.value=TX.tuD;u.m.value=TX.tuM;u.r.value=TX.tuR;};
 const T3=TUM.rio[TUM.i3],EN=TUM.rio[TUM.rio.length-1],p3=xy(T3[0],T3[1],.6),pe=xy(EN[0],EN[1],.6);
 // mojón en la punta de China y regla de 15 km hasta el mar
 const rm=new THREE.MeshBasicMaterial({color:0xff3420,toneMapped:false}),wm=new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false,transparent:true});
 const PI=new THREE.Group();const c1=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,34,16),rm);c1.position.y=17;PI.add(c1);const rg=new THREE.Mesh(new THREE.TorusGeometry(5.6,.8,10,60),rm);rg.rotation.x=Math.PI/2;rg.position.y=1.2;PI.add(rg);PI.position.copy(p3);s.add(PI);
 const DR=new THREE.Group();s.add(DR);const off=V3(30,7,0);const A=p3.clone().add(V3(13,7,-3)),Bq=pe.clone().add(V3(13,7,-3)),n=15,dv=Bq.clone().sub(A),L=dv.length(),ang=Math.atan2(-dv.z,dv.x);const bar=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(L/n*.90,.7,3.1),new THREE.MeshBasicMaterial({color:i%2?0xffffff:0xffc61a,toneMapped:false}));m.position.copy(A).addScaledVector(dv,(i+.5)/n);m.rotation.y=ang;DR.add(m);bar.push(m);}
 // barrera: el paso cerrado
 const cam=new THREE.PerspectiveCamera(34,W/H,1,6000);
 return {s,cam,xy,p3,pe,A,Bq,go(t){init();u.t.value=t;u.rv.value=lerp(-.05,1.05,sm((t-.5)/3.0));u.cn.value=sm((t-3.3)/1.0);const k=sm((t-8.9)/1.1);u.last.value=k;u.ru.value=k;u.kp.value=sm((t-9.5)/1.1);const e=back1(clamp((t-4.1)/.6,0,1));PI.visible=t>4.1;PI.scale.set(1,Math.max(.01,e),1);rg.scale.setScalar(1+.14*Math.sin(t*4));bar.forEach((m,i)=>{const q=clamp((t-5.0-i*.09)/.28,0,1);m.visible=q>0;m.scale.setScalar(.3+.7*eo(q));});},at(p,q,fo){look(cam,p,q,fo);}};})();
// ---- compuerta de acero en la boca del río: dos candados con bandera
const GT=(()=>{const s=new THREE.Scene(),SD=V3(.55,.20,-.80);s.fog=new THREE.Fog(0xcfd3d6,240,2100);s.add(new THREE.HemisphereLight(0xdfe8f6,0x5f5a4c,1.35));const k=new THREE.DirectionalLight(0xffdcb0,3.0);k.position.set(-130,120,160);s.add(k);const f=new THREE.DirectionalLight(0xc6d6ff,1.1);f.position.set(150,60,80);s.add(f);
 const sky=mkDawn(s,{sun:SD,a:[.95,.86,.74],b:[.66,.75,.86],c:[.28,.44,.70],n:[.97,.95,.93],k:.6});const oc=mkOcean();s.add(oc);
 const h=(x,z)=>{const d=Math.abs(x+Math.sin(z*.005)*10)-96;const b=clamp(d/20,0,1);return -4+b*b*(3-2*b)*9+Math.pow(clamp((d-40)/420,0,1),1.25)*(10+78*nz2(x*.0042+3,z*.0042+7)+30*nz2(x*.012,z*.012))+clamp((-z-600)/700,0,1)*(70*nz2(x*.003+9,z*.003))+(nz2(x*.09,z*.09)-.5)*1.4*b;};
 const LM=mkLand(s,2600,460,h,(x,y,z,ny)=>{const rk=clamp((.80-ny)/.3,0,1)*.5,q=nz2(x*.03,z*.03),be=clamp(1-(y-1)/5,0,1);return [lerp(lerp(.50+q*.22,1.05,rk*.7),1.25,be),lerp(lerp(.74+q*.24,1.0,rk*.7),1.12,be),lerp(lerp(.36+q*.10,.9,rk*.7),.92,be)];});
 const PA=[],r=rng(12);while(PA.length<2600){const x=(r()*2-1)*560,z=130-Math.pow(r(),1.2)*900;if(Math.abs(x)<132||h(x,z)<6||nz2(x*.014,z*.014)<.42)continue;PA.push([x,z,8+r()*7]);}const PN=mkPines(s,PA,h,false,0xb9cf9c);
 // obra: pilares y hojas
 const ct=tex(1024,1024,(g,w,hh)=>{g.fillStyle='#a7a59c';g.fillRect(0,0,w,hh);const q=rng(4);for(let i=0;i<26000;i++){g.fillStyle=q()<.5?`rgba(0,0,0,${q()*.09})`:`rgba(255,255,255,${q()*.08})`;g.fillRect(q()*w,q()*hh,1+q()*5,1+q()*4);}g.strokeStyle='rgba(40,42,44,.5)';g.lineWidth=5;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(0,i*256);g.lineTo(w,i*256);g.moveTo(i*256,0);g.lineTo(i*256,hh);g.stroke();}for(let i=0;i<46;i++){const x=q()*w,y=q()*300,l=260+q()*600,z=g.createLinearGradient(0,y,0,y+l);z.addColorStop(0,'rgba(58,46,34,.34)');z.addColorStop(1,'rgba(58,46,34,0)');g.fillStyle=z;g.fillRect(x,y,4+q()*20,l);}});ct.wrapS=ct.wrapT=THREE.RepeatWrapping;const cM=new THREE.MeshStandardMaterial({map:ct,roughness:.95});
 const st=tex(1024,512,(g,w,hh)=>{g.fillStyle='#5d7480';g.fillRect(0,0,w,hh);const q=rng(9);for(let i=0;i<15000;i++){g.fillStyle=q()<.5?`rgba(20,26,30,${q()*.14})`:`rgba(220,230,235,${q()*.09})`;g.fillRect(q()*w,q()*hh,1+q()*6,1+q()*3);}for(let i=0;i<70;i++){const x=q()*w,y=q()*hh*.7,l=60+q()*260,z=g.createLinearGradient(0,y,0,y+l);z.addColorStop(0,'rgba(110,62,34,.34)');z.addColorStop(1,'rgba(122,62,28,0)');g.fillStyle=z;g.fillRect(x,y,2+q()*10,l);}});st.wrapS=st.wrapT=THREE.RepeatWrapping;const sM=new THREE.MeshStandardMaterial({map:st,roughness:.5,metalness:.45,envMap:ENV,envMapIntensity:.45}),dM=new THREE.MeshStandardMaterial({color:0x2b343b,map:grayT,roughness:.5,metalness:.55,envMap:ENV,envMapIntensity:.4});
 const GW=80,GT0=19;const hz=tex(1024,64,(g,w,hh)=>{g.fillStyle='#e0b02a';g.fillRect(0,0,w,hh);g.fillStyle='#1d2126';for(let x=-64;x<w;x+=64){g.beginPath();g.moveTo(x,hh);g.lineTo(x+32,hh);g.lineTo(x+64,0);g.lineTo(x+32,0);g.fill();}const q=rng(3);for(let i=0;i<900;i++){g.fillStyle=`rgba(70,60,50,${q()*.25})`;g.fillRect(q()*w,q()*hh,2+q()*14,1+q()*3);}});hz.wrapS=THREE.RepeatWrapping;hz.repeat.set(3,1);const hM=new THREE.MeshStandardMaterial({map:hz,roughness:.6});
 for(const z of [-1,1]){const x=z*(GW+13);s.add(box(26,40,30,cM,x,8,0),box(29,2.4,33,cM,x,29,0),box(90,22,24,cM,z*(GW+70),5,0));s.add(box(11,8,11,sM,x,34,-4),box(13,.9,13,dM,x,38.4,-4));for(let i=0;i<9;i++)s.add(box(.3,3.0,.3,dM,x-13+i*3.25,31.6,15.6));for(const y of [33,31.6])s.add(box(26.3,.25,.25,dM,x,y,15.6));for(let i=0;i<4;i++)s.add(box(1.2,26,1.2,cM,x-9+i*6,8,15.4));}
 const ubox=(...a)=>{const m=box(...a),u=m.geometry.attributes.uv,o=a[4]*.137+a[5]*.311;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*Math.max(a[0],a[2])/46+o,u.getY(i)*a[1]/23+o*1.7);return m;};
 for(const z of [-1,1]){const G=new THREE.Group();G.position.set(z*GW/2,0,0);s.add(G);G.add(ubox(GW-.5,GT0+6,2.4,sM,0,GT0/2-3,0),box(GW-.5,1.5,2.7,hM,0,GT0-.75,0));for(const y of [2.2,7.6,13.0])G.add(ubox(GW-.5,1.0,2.6,sM,0,y,1.7),ubox(GW-.5,2.2,.35,sM,0,y,3.0));for(let i=0;i<15;i++)G.add(ubox(.45,GT0+2,1.5,sM,-GW/2+2+i*(GW-4)/14,GT0/2-1.6,1.7));G.add(box(GW-.5,.35,4.4,dM,0,GT0+.2,-.6));for(let i=0;i<26;i++)G.add(box(.16,2.4,.16,dM,-GW/2+1+i*(GW-2)/25,GT0+1.5,1.4));for(const y of [GT0+2.7,GT0+1.6])G.add(box(GW-1,.16,.16,dM,0,y,1.4));}
 s.add(box(1.3,GT0+6,3.0,dM,0,GT0/2-3,.3));
 // herrajes y candados
 const iron=new THREE.MeshStandardMaterial({color:0x9aa4ab,map:grayT,roughness:.28,metalness:.9,envMap:ENV,envMapIntensity:1.1}),gold=new THREE.MeshStandardMaterial({color:0xd6a341,map:grayT,roughness:.28,metalness:.85,envMap:ENV,envMapIntensity:1.25});
 const LK=(x0,tx)=>{const G=new THREE.Group();G.position.set(x0,11.2,5.6);G.scale.setScalar(.92);s.add(G);for(const z of [-1,1]){G.add(box(8,2.6,1.3,dM,z*6.2,4.6,-2.3));const e=new THREE.Mesh(new THREE.TorusGeometry(1.5,.5,12,30),iron);e.position.set(z*2.2,4.6,-1.6);e.rotation.y=Math.PI/2;G.add(e);}
  const sh=new THREE.Mesh(new THREE.TorusGeometry(3.3,.82,18,50,Math.PI),iron);sh.position.y=3.0;G.add(sh);for(const z of [-1,1]){const c=cyl(.82,.82,2.6,iron,z*3.3,1.9,0,18);G.add(c);}
  const S=new THREE.Shape(),w=5.6,hh=8.2,q=1.3;S.moveTo(-w+q,-hh/2);S.lineTo(w-q,-hh/2);S.quadraticCurveTo(w,-hh/2,w,-hh/2+q);S.lineTo(w,hh/2-q);S.quadraticCurveTo(w,hh/2,w-q,hh/2);S.lineTo(-w+q,hh/2);S.quadraticCurveTo(-w,hh/2,-w,hh/2-q);S.lineTo(-w,-hh/2+q);S.quadraticCurveTo(-w,-hh/2,-w+q,-hh/2);const g=new THREE.ExtrudeGeometry(S,{depth:2.4,bevelEnabled:true,bevelSize:.35,bevelThickness:.35,bevelSegments:4});const b=new THREE.Mesh(g,gold);b.position.set(0,-3.0,-1.2);G.add(b);
  const fp=new THREE.Mesh(new THREE.PlaneGeometry(9.0,4.5),new THREE.MeshStandardMaterial({map:tx,roughness:.42,metalness:.1,envMap:ENV,envMapIntensity:.35}));fp.position.set(0,-1.5,1.60);G.add(fp);const rim=box(9.6,5.1,.2,iron,0,-1.5,1.47);G.add(rim);
  const kh=cyl(.95,.95,.3,MAT.black,0,-5.2,1.55,24);kh.rotation.x=Math.PI/2;G.add(kh);const ks=box(.62,1.7,.3,MAT.black,0,-5.95,1.55);G.add(ks);const kr=new THREE.Mesh(new THREE.TorusGeometry(1.28,.18,10,36),iron);kr.position.set(0,-5.2,1.6);G.add(kr);return G;};
 const L1=LK(11.5,ruFlagB),L2=LK(-11.5,kpFlagT);s.add(box(44,2.4,1.2,dM,0,15.4,3.4));
 // llave
 const KY=new THREE.Group();{const ring=new THREE.Mesh(new THREE.TorusGeometry(2.5,.55,16,50),gold);ring.position.z=9.6;KY.add(ring);const sf=cyl(.5,.5,8.4,gold,0,0,3.3,20);sf.rotation.x=Math.PI/2;KY.add(sf);for(const z of [6.4,5.6]){const c=cyl(.78,.78,.35,gold,0,0,z,20);c.rotation.x=Math.PI/2;KY.add(c);}KY.add(box(.42,1.5,.7,gold,0,-1.0,-.4),box(.42,1.1,.5,gold,0,-.85,.7));const tg=new THREE.Mesh(new THREE.PlaneGeometry(4.6,2.3),new THREE.MeshStandardMaterial({map:kpFlagT,roughness:.5,side:THREE.DoubleSide}));tg.position.set(0,-4.4,9.7);KY.add(tg,cyl(.06,.06,1.6,iron,0,-2.9,9.7,8));}KY.rotation.order='YXZ';s.add(KY);
 // barco chino esperando detrás
 const SH=mkBoxShip();shipHull(SH);SH.rotation.y=-Math.PI/2;SH.scale.set(1.02,1.02,1.12);SH.traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material)){o.material=o.material.clone();o.material.side=THREE.DoubleSide;}});s.add(SH);const FG=new THREE.Group();bigFlag(FG,cnFlagT3,22,11,22);s.add(FG);
 const FR=[[1,ruFlagB],[-1,kpFlagT]].map(([z,t])=>{const G=new THREE.Group();bigFlag(G,t,24,12,24);G.position.set(z*(GW+13),30,4);s.add(G);return G;});
 const cam=new THREE.PerspectiveCamera(38,W/H,.5,9000);
 return {s,cam,KY,L1,L2,go(t){if(!LM.material.map&&TX.roc){const m=TX.roc.clone();m.wrapS=m.wrapT=THREE.RepeatWrapping;m.repeat.set(90,90);m.needsUpdate=true;LM.material.map=m;LM.material.needsUpdate=true;}oc.material.uniforms.t.value=t;PN(cam.position);SH.position.set(0,0,-lerp(300,168,1-Math.pow(1-clamp(t/5,0,1),2)));FG.position.set(0,26,SH.position.z+118);FR.forEach((G,i)=>waveF(G,t,i));waveF(FG,t,2);
   const e=sm((t-3.3)/1.7);KY.position.set(-11.5+lerp(14,0,e),lerp(13,6.42,e),lerp(25,11.6,e));KY.rotation.set(lerp(.5,0,e),lerp(1.15,0,e),Math.sin(t*1.5)*.05*(1-e));KY.visible=t>3.0;},at(p,q,fo){look(cam,p,q,fo);sky.position.copy(cam.position);}};})();
// ---- tomas
const tz=(x,r)=>{r=r||.28;x=clamp(x,0,1);const v=1/(1-r);return x<r?v*x*x/(2*r):x>1-r?1-v*(1-x)*(1-x)/(2*r):v*(x-r/2);}; // avance parejo: arranca y frena suave, sin acelerón en medio
const SHOTS=[
 t=>{TU.go(t);const k=sm(t/12.2),z=sm((t-3)/4);TU.at(V3(lerp(-4,20,k),lerp(318,284,z),lerp(322,262,z)),V3(lerp(-24,0,z),0,lerp(8,0,z)),34);return [[TU.s,TU.cam]];},
 t=>{GT.go(t);const k=tz(t/6.8);GT.at(V3(lerp(36,7,k),lerp(42,17,k),lerp(108,54,k)),V3(lerp(0,-4,k),lerp(15,9.6,k),lerp(-30,0,k)),38);return [[GT.s,GT.cam]];}];
function labels(i,t){let o=DEFK;const P=(v,c)=>proj(v,c);
 if(i==0){const c=TU.cam,a=P(TU.p3.clone().add(V3(0,28,0)),c);
  o+=big('¿UNA AMISTAD PERFECTA?',960,985,t<1.6?t-.15:0,100)+big('RÍO TUMEN',960,985,t>=1.9&&t<3.3?t-1.9:0,112);
  const cf=P(TU.xy(42.548,130.60,8),c);o+=flag('cn',cf[0],cf[1],t-3.5,1.15);
  o+=big('CHINA LLEGA HASTA AQUÍ',960,985,t>=3.5&&t<5.2?t-3.5:0,96);
  const m=P(TU.A.clone().lerp(TU.Bq,.5),c);o+=big('15 KM',m[0]+210,m[1]-10,t-5.6,100,'#ffd21a');
  const mr=P(TU.xy(42.335,130.845,0),c);o+=big('EL MAR',mr[0],mr[1],t-2.2,64,'#dff1ff');
  o+=big('SUS BARCOS GRANDES NO PUEDEN SALIR',960,985,t>=7.1&&t<9.0?t-7.1:0,88);
  const rf=P(TU.xy(42.47,130.765,6),c),kf=P(TU.xy(42.395,130.49,14),c);o+=flag('ru',rf[0],rf[1],t-9.1,1.15)+flag('kp',kf[0],kf[1],t-9.7,1.15);
  o+=big('EL ÚLTIMO TRAMO ES DE RUSIA Y COREA DEL NORTE',960,985,t-9.2,78);}
 if(i==1)o+=big('NECESITA EL PERMISO DE KIM',960,150,t<3.1?t-.3:0,96)+big('KIM TIENE UNA DE LAS LLAVES',960,150,t-3.5,96,'#ffd21a');
 return o;}
