// ===== SERIE «EL CERCO» (16:9): mapa 3D con relieve real, jaula de acero sobre la cadena de islas, barcos detallados =====
MAT.hull.side=THREE.DoubleSide;// el casco (loft) tiene las caras al revés: sin esto el costado cercano no se ve
const TL=new THREE.TextureLoader(),TX={};let pend=0;
function ld(k,f,raw){pend++;TL.load('../assets/'+f,t=>{if(!raw)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;TX[k]=t;pend--;},undefined,()=>{console.log('ERR falta',f);pend--;});}
['day','night'].forEach(q=>{ld('A'+q,`crc_ancho_${q}.jpg`,1);ld('T'+q,`crc_taiwan_${q}.jpg`,1);});['h','land'].forEach(q=>{ld('A'+q,`crc_ancho_${q}.png`,1);ld('T'+q,`crc_taiwan_${q}.png`,1);});ld('Amask','crc_ancho_mask.png',1);ld('Astars','crc_ancho_stars.png',1);ld('Apais','crc_ancho_pais.png',1);ld('Apaisa','crc_ancho_paisa.png',1);
const cnFlagT=tex(380,254,(g,w,h)=>{g.fillStyle='#de2910';g.fillRect(0,0,w,h);const st=(x,y,r,a)=>{g.beginPath();for(let i=0;i<10;i++){const q=-Math.PI/2+i*Math.PI/5+(a||0),rr=i%2?r*.382:r;g.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr);}g.closePath();g.fillStyle='#ffde00';g.fill();};st(64,64,38);[[126,26,.3],[152,52,.1],[152,90,-.1],[126,116,-.3]].forEach(p=>st(p[0],p[1],13,p[2]));});
const MW=(()=>{const s=new THREE.Scene();const sky=mkSky();s.add(sky);
 const U=2.5,LC=126,my=a=>Math.log(Math.tan(Math.PI/4+a*Math.PI/360))*180/Math.PI,MC=(my(50)+my(-3))/2;
 const xy=(la,lo,h)=>V3((lo-LC)*U,h||0,-(my(la)-MC)*U);
 const U0={t:{value:0},night:{value:0},cn:{value:0},pa:{value:0},al:{value:0},bd:{value:1},fog:{value:new THREE.Color(.70,.80,.90)},f0:{value:70},f1:{value:190},sun:{value:V3(-.45,.42,-.6).normalize()},off:{value:0},offC:{value:new THREE.Vector2()},cut:{value:9e9},lite:{value:1}};
 const VS=`uniform sampler2D h;uniform float hk;varying vec2 vU;varying vec3 vW;void main(){vU=uv;float e=texture2D(h,uv).r;vec3 p=position;p.z+=e*e*hk;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
 const FS=NOISE+`uniform sampler2D d,n,l,mk,st,cp,ca;uniform float pa,t,night,cn,al,bd,f0,f1,off,cut,lite,isT;uniform vec3 fog,sun;uniform vec2 offC;uniform vec4 bx;varying vec2 vU;varying vec3 vW;
 void main(){vec3 a=texture2D(d,vU).rgb;float L=texture2D(l,vU).r;vec3 V=cameraPosition-vW;float D=length(V);V/=D;
  // agua viva: olas finas y brillo del sol
  float fw=max(length(dFdx(vW.xz)),length(dFdy(vW.xz)));vec3 kk=1.-smoothstep(vec3(.12),vec3(.45),fw*vec3(3.1,7.3,15.)); // cada ola se apaga antes de ser más fina que un punto: sin vibración
  float w1=mix(.5,ns(vW.xz*3.1+vec2(t*.3,t*.12)),kk.x),w2=mix(.5,ns(vW.xz*7.3-vec2(t*.35,-t*.25)),kk.y),w3=mix(.5,ns(vW.xz*15.+vec2(t*.5,t*.4)),kk.z);vec3 nn=normalize(vec3((w1-.5)*.22+(w2-.5)*.18+(w3-.5)*.12,1.,(w2-.5)*.22+(w1-.5)*.18-(w3-.5)*.12));
  float sp=pow(max(dot(reflect(-V,nn),sun),0.),44.);float fr=pow(1.-max(dot(nn,V),0.),4.);float near=smoothstep(130.,25.,D);
  vec3 wa=a*(1.+(w1*.5+w2*.5-.5)*.16*near)+vec3(.55,.68,.8)*fr*.55+vec3(1.,.93,.8)*sp*.24*(.35+.65*near);
  a=mix(wa,a,L);
  {vec2 mu=vec2((vW.x-bx.x)/(bx.y-bx.x),(vW.z-bx.w)/(bx.z-bx.w));vec4 m=texture2D(mk,mu);float str=texture2D(st,mu).r;vec3 lum=vec3(dot(a,vec3(.3,.59,.11)));
   vec3 fl=mix(vec3(.88,.10,.06),vec3(1.,.86,.05),str)*(.35+lum*1.55);a=mix(a,fl,m.r*cn*.78);
   vec3 bl=vec3(.10,.42,.95)*(.35+lum*1.7);a=mix(a,bl,m.g*al*.62);{vec3 pc=texture2D(cp,mu).rgb*(.42+lum*1.35);a=mix(a,pc,texture2D(ca,mu).r*pa*.86);}a=mix(a,vec3(1.),m.b*bd*.85);}
  vec3 nt=texture2D(n,vU).rgb;float nl=dot(nt,vec3(.3,.59,.11));
  float dd=distance(vW.xz,offC)+ (ns(vW.xz*2.2)-.5)*1.6;float on=1.-smoothstep(off+.05,off-.05,dd);float edge=smoothstep(.35,0.,abs(dd-off))*step(.01,off);
  vec3 li=(pow(nt,vec3(1.35))*vec3(1.15,.80,.42)+vec3(1.,.93,.75)*smoothstep(.72,1.,nl)*.45)*1.25*lite*on*(1.+edge*1.2*step(.5,fract(t*13.)));
  vec3 ng=a*vec3(.27,.33,.50)+li;a=mix(a,ng,night);
  vec3 fg=mix(fog,vec3(.10,.14,.24),night);a=mix(a,fg,smoothstep(f0,f1,D));
  float al_=1.;if(isT>.5){vec2 q=min(vU,1.-vU);al_=smoothstep(0.,.10,min(q.x,q.y));}
  gl_FragColor=vec4(a,al_);}`;
 function mk(k,la0,la1,lo0,lo1,hk,seg,y){const u=Object.assign({},U0,{d:{value:null},n:{value:null},l:{value:null},h:{value:null},mk:{value:null},st:{value:null},cp:{value:null},ca:{value:null},hk:{value:hk},isT:{value:k=='T'?1:0},bx:{value:(()=>{const p=xy(50,96),q=xy(-3,156);return new THREE.Vector4(p.x,q.x,p.z,q.z);})()}});
  const a=xy(la0,lo0),b=xy(la1,lo1);const m=new THREE.Mesh(new THREE.PlaneGeometry(b.x-a.x,b.z-a.z,seg,seg),new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS,transparent:k=='T',depthWrite:k!='T'}));
  m.rotation.x=-Math.PI/2;m.position.set((a.x+b.x)/2,y,(a.z+b.z)/2);m.renderOrder=k=='T'?1:0;s.add(m);return m;}
 const A=mk('A',50,-3,96,156,1.9,700,0),T=mk('T',27,20.6,117,125,1.9,420,.004);
 // mar que continúa fuera del mapa (se funde con la bruma)
 const out=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600),new THREE.MeshBasicMaterial({color:0x062a52,toneMapped:false}));out.rotation.x=-Math.PI/2;out.position.y=-.3;s.add(out);
 s.fog=new THREE.Fog(0xb2cce6,70,190);sky.material.fog=false;
 s.add(new THREE.HemisphereLight(0xe8f1ff,0x4a5a70,1.5));const sl=new THREE.DirectionalLight(0xfff0d8,3.2);sl.position.set(-45,60,-60);s.add(sl);const s2=new THREE.DirectionalLight(0x9fc4ff,.8);s2.position.set(50,30,60);s.add(s2);
 // ---- la jaula: barrotes de acero sobre la cadena de islas
 const CH=[[35.4,129.6],[34.2,129.3],[32.6,130.3],[31,130.7],[28.4,129.5],[26.5,128],[24.9,125.3],[24.3,123.6],[23.6,121.3],[21.6,121.0],[18.4,121.4],[15.5,120.9],[12.8,120.6],[10,118.6],[7.6,116.9],[5.6,115.6]];
 const cur=new THREE.CatmullRomCurve3(CH.map(p=>xy(p[0],p[1],0)),false,'catmullrom',.4);const LEN=cur.getLength();const NB=Math.round(LEN/.92),HB=6.2;
 const stl=new THREE.MeshStandardMaterial({color:0x59626c,roughness:.33,metalness:.92,envMap:ENV,envMapIntensity:1.25});
 const bg=new THREE.CylinderGeometry(.105,.105,HB,14);bg.translate(0,HB/2,0);const tg=new THREE.ConeGeometry(.19,.7,14);tg.translate(0,HB+.35,0);
 const bars=new THREE.InstancedMesh(bg,stl,NB+1),tips=new THREE.InstancedMesh(tg,stl,NB+1);bars.frustumCulled=tips.frustumCulled=false;s.add(bars,tips);
 const BP=[];for(let i=0;i<=NB;i++)BP.push(cur.getPointAt(i/NB));
 const rg=new THREE.CylinderGeometry(.085,.085,1,8);rg.rotateZ(Math.PI/2);const rails=[.9,HB-.75].map(()=>{const m=new THREE.InstancedMesh(rg,stl,NB);m.frustumCulled=false;s.add(m);return m;});const RY=[.9,HB-.75];
 // anillos de espuma al clavarse cada barrote
 const FO=BP.map(p=>{const m=new THREE.Mesh(new THREE.RingGeometry(.55,1,40),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.copy(p).setY(.06);m.visible=false;s.add(m);return m;});
 const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),CO=new THREE.Color();{CO.set(0xffffff);for(let i=0;i<=NB;i++){bars.setColorAt(i,CO);tips.setColorAt(i,CO);if(i<NB)rails.forEach(m=>m.setColorAt(i,CO));}}
 const ST=[];// puerta: open=[i0,i1,angulo] gira los barrotes i0..i1 alrededor de i0
 function PP(i,o){const P=BP[i];if(!o||!o.open||i<=o.open[0]||i>o.open[1])return P;const H=BP[o.open[0]],a=o.open[2],x=P.x-H.x,z=P.z-H.z;return V3(H.x+x*Math.cos(a)-z*Math.sin(a),0,H.z+x*Math.sin(a)+z*Math.cos(a));}
 // jaula(p): p=0..1 avance de norte a sur · gap={i0,i1,y,op} tramo que sube/baja o se abre
 function cage(tt,o){o=o||{};const sp=o.sp||.011;let done=0;for(let i=0;i<=NB;i++){const e=tt-i*sp;let y=0,k=0;if(e>0){const f=clamp(e/.26,0,1);y=o.rise?-(1-eo(clamp(e/.5,0,1)))*7.6:(1-f*f)*13;k=1;if(e>=.26)done=i;}
   if(o.gaps&&o.gaps.some(g=>i>=g[0]&&i<=g[1]))k=0;if(o.sink&&i>=o.sink[0]&&i<=o.sink[1]){y-=8*Math.pow(clamp(o.sink[2]-Math.abs(i-(o.sink[0]+o.sink[1])/2)*.05,0,1),2);}
   {const hv=o.hot&&i>=o.hot[0]&&i<=o.hot[1]?clamp(o.hot[2]*(o.hot[1]-o.hot[0]+1)-(i-o.hot[0]),0,1):0;CO.setRGB(1+hv*2.2,1-hv*.93,1-hv*.95);bars.setColorAt(i,CO);tips.setColorAt(i,CO);if(i<NB)rails.forEach(m=>m.setColorAt(i,CO));}
   if(o.skip&&i>=o.skip[0]&&i<=o.skip[1]){const g=o.gapT;if(g==null||g<=0)k=0;else{const f=clamp((g-Math.abs(i-(o.skip[0]+o.skip[1])/2)*.03)/.24,0,1);k=f>0?1:0;y=(1-f*f)*13;}}
   const P=PP(i,o);ST[i]=[k,y];M4.compose(V3(P.x,y,P.z),Q.identity(),k?V3(1,1,1):V3(.00001,.00001,.00001));bars.setMatrixAt(i,M4);tips.setMatrixAt(i,M4);
   const fe=(o.skip&&i>=o.skip[0]&&i<=o.skip[1])?(o.gapT||-1)-.24:e-.26;const F=FO[i];F.visible=k>0&&fe>0&&fe<.7;if(F.visible){const z=.3+fe*3.2;F.scale.setScalar(z);F.material.opacity=.75*(1-fe/.7);}}
  for(let i=0;i<NB;i++){const on=ST[i][0]&&ST[i+1][0]&&!(o.open&&i==o.open[1])&&!(o.sink&&Math.abs(ST[i][1]-ST[i+1][1])>1.6);const a=PP(i,o),b=PP(i+1,o),L=a.distanceTo(b);RY.forEach((h,j)=>{const y=h+Math.max(ST[i][1],ST[i+1][1]);Q.setFromUnitVectors(V3(1,0,0),b.clone().sub(a).normalize());M4.compose(V3((a.x+b.x)/2,y,(a.z+b.z)/2),Q,on?V3(L,1,1):V3(.0001,.0001,.0001));rails[j].setMatrixAt(i,M4);});}
  rails.forEach(m=>{m.visible=true;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;});bars.instanceColor.needsUpdate=tips.instanceColor.needsUpdate=true;
  bars.instanceMatrix.needsUpdate=tips.instanceMatrix.needsUpdate=true;bars.visible=tips.visible=true;}
 function noCage(){bars.visible=tips.visible=false;rails.forEach(m=>m.visible=false);FO.forEach(f=>f.visible=false);}
 // índice de barrote más cercano a un punto
 const idx=p=>{let b=0,d=1e9;BP.forEach((q,i)=>{const e=q.distanceTo(p);if(e<d){d=e;b=i;}});return b;};
 // ---- barcos detallados a escala exagerada
 const SC=.0135;const ships=[];function ship(code,num){const d=mkDDG(num);d.traverse(o=>{if(o.material&&o.material.map===usFlagT&&code=='cn'){o.material=o.material.clone();o.material.map=cnFlagT;}});
  if(code=='cn'){const f=new THREE.Mesh(new THREE.PlaneGeometry(46,30,10,4),new THREE.MeshBasicMaterial({map:cnFlagT,side:THREE.DoubleSide,toneMapped:false}));f.geometry.translate(-23,0,0);f.position.set(-30,61,0);f.scale.setScalar(.65);d.add(f);d.add(cyl(.7,.7,60,MAT.dark,-30,42,0,8));f.userData.base=f.geometry.attributes.position.array.slice();d.userData.big=f;}
  const G=new THREE.Group();G.add(d);d.scale.setScalar(SC);const w=mkWake(560,46);w.position.set(-60,3,0);d.add(w);G.userData={d,w};G.visible=false;s.add(G);ships.push(G);return G;}
 const CN=[];for(let i=0;i<9;i++)CN.push(ship('cn',String(101+i)));
 function put(S,p,dir,t){S.visible=true;S.position.set(p.x,.03+Math.sin(t*1.6+p.x)*.01,p.z);S.rotation.y=Math.atan2(-dir.z,dir.x);S.rotation.x=Math.sin(t*1.3+p.z)*.012;const f=S.userData.d.userData.big;if(f){const a=f.geometry.attributes.position,b=f.userData.base;for(let i=0;i<a.count;i++){const x=b[i*3];a.array[i*3+2]=Math.sin(x*.16+t*7)*-x*.07;}a.needsUpdate=true;}}
 // brillos reutilizables
 const GL=Array.from({length:40},()=>{const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,blending:add,transparent:true,depthWrite:false,toneMapped:false,fog:false}));g.visible=false;s.add(g);return g;});let gk=0;
 function glow(p,sz,col,o){const g=GL[gk++%40];g.visible=true;g.position.copy(p);g.scale.set(sz,sz,1);g.material.color.set(col);g.material.opacity=o==null?1:o;}
 const dawn=new THREE.Mesh(new THREE.SphereGeometry(39000,48,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{sun:{value:V3(1,.09,.1).normalize()}},vertexShader:'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:NOISE+`uniform vec3 sun;varying vec3 vD;void main(){float e=max(vD.y,0.);vec3 c=mix(vec3(1.,.74,.48),vec3(.45,.60,.82),smoothstep(0.,.30,e));c=mix(c,vec3(.16,.30,.58),smoothstep(.25,.9,e));vec2 q=vD.xz/(vD.y+.12);float cl=ns(q*1.3)*.6+ns(q*3.1)*.3+ns(q*7.)*.1;c=mix(c,vec3(1.,.72,.55),smoothstep(.52,.8,cl)*.55*smoothstep(.02,.15,e));float s=max(dot(vD,sun),0.);c+=vec3(1.,.8,.5)*(pow(s,900.)*3.+pow(s,60.)*.45+pow(s,8.)*.22);gl_FragColor=vec4(c,1.);}`}));dawn.visible=false;s.add(dawn);
 function sunrise(){sky.visible=false;dawn.visible=true;U0.sun.value.set(1,.16,.1).normalize();U0.fog.value.setRGB(.96,.76,.56);s.fog.color.set(0xf0bf90);sl.position.set(80,22,8);sl.color.set(0xffc78a);sl.intensity=4;}
 const cam=new THREE.PerspectiveCamera(40,W/H,.05,60000);
 function reset(t){[[A,'A'],[T,'T']].forEach(([m,k])=>{const u=m.material.uniforms;if(!u.d.value){u.d.value=TX[k+'day'];u.n.value=TX[k+'night'];u.l.value=TX[k+'land'];u.h.value=TX[k+'h'];u.mk.value=TX.Amask;u.st.value=TX.Astars;u.cp.value=TX.Apais;u.ca.value=TX.Apaisa;}});
  U0.t.value=t;U0.night.value=0;U0.cn.value=0;U0.pa.value=0;U0.al.value=0;U0.bd.value=1;U0.off.value=0;U0.lite.value=1;U0.f0.value=70;U0.f1.value=190;s.fog.near=70;s.fog.far=190;s.fog.color.set(0xb2cce6);out.material.color.set(0x1d4470);T.visible=true;ships.forEach(x=>x.visible=false);GL.forEach(x=>x.visible=false);gk=0;noCage();stl.emissive.set(0x000000);stl.color.set(0x59626c);sky.visible=true;sky.rotation.y=2.4;dawn.visible=false;U0.sun.value.set(-.45,.42,-.6).normalize();U0.fog.value.setRGB(.70,.80,.90);sl.position.set(-45,60,-60);sl.color.set(0xfff0d8);sl.intensity=3.2;}
 function at(p,q,fov){s.fog.near=U0.f0.value;s.fog.far=U0.f1.value;look(cam,p,q,fov||40);sky.position.copy(cam.position);dawn.position.copy(cam.position);}
 return {s,cam,xy,U0,A,T,cur,BP,NB,HB,cage,noCage,idx,CN,put,glow,reset,at,stl,sky,sl,sunrise,VS,FS};})();

// ---- otros mapas con relieve (mismo material): Pacífico completo y Oahu
function mkMap(k,la0,la1,lo0,lo1,U,hk,seg,og){const s=new THREE.Scene();const sky=mkSky();sky.rotation.y=2.4;s.add(sky);const my=a=>Math.log(Math.tan(Math.PI/4+a*Math.PI/360))*180/Math.PI,MC=(my((og||[la0])[0])+my((og||[0,la1])[1]))/2,LC=og?(og[2]+og[3])/2:(lo0+lo1)/2; // og = centro del mapa antiguo, para no mover cámaras ni nombres
 const xy=(la,lo,h)=>V3((lo-LC)*U,h||0,-(my(la)-MC)*U);const a=xy(la0,lo0),b=xy(la1,lo1);const f=v=>({value:v});
 const u={d:f(null),n:f(null),l:f(null),h:f(null),mk:f(null),st:f(null),cp:f(null),ca:f(null),pa:f(0),hk:f(hk),isT:f(0),bx:f(new THREE.Vector4(a.x,b.x,a.z,b.z)),t:f(0),night:f(0),cn:f(0),al:f(0),bd:f(0),fog:f(new THREE.Color(.70,.80,.90)),f0:f(70),f1:f(190),sun:f(V3(-.45,.42,-.6).normalize()),off:f(0),offC:f(new THREE.Vector2()),cut:f(9e9),lite:f(1)};
 const pg=new THREE.PlaneGeometry(b.x-a.x,b.z-a.z,seg,Math.round(seg*(b.z-a.z)/(b.x-a.x)));pg.translate((a.x+b.x)/2,-(a.z+b.z)/2,0);const m=new THREE.Mesh(pg,new THREE.ShaderMaterial({uniforms:u,vertexShader:MW.VS,fragmentShader:og?MW.FS.replace('smoothstep(0.,.10,','smoothstep(0.,.03,'):MW.FS,transparent:k=='Q'}));m.rotation.x=-Math.PI/2;s.add(m);
 const out=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600),new THREE.MeshBasicMaterial({color:0x1d4470,toneMapped:false}));out.rotation.x=-Math.PI/2;out.position.y=-.3;s.add(out);s.fog=new THREE.Fog(0xb2cce6,70,190);
 s.add(new THREE.HemisphereLight(0xe8f1ff,0x4a5a70,1.5));const sl=new THREE.DirectionalLight(0xfff0d8,3.2);sl.position.set(-45,60,-60);s.add(sl);const cam=new THREE.PerspectiveCamera(40,W/H,.05,60000);
 return {s,cam,xy,u,sky,sl,out,go(t){if(!u.d.value){u.d.value=TX[k+'day'];u.l.value=TX[k+'land'];u.h.value=TX[k+'h'];u.mk.value=TX[k+'mask']||null;u.cp.value=TX[k+'pais']||null;u.ca.value=TX[k+'paisa']||null;}u.t.value=t;},at(p,q,fv){if(og){const e=p.clone().sub(q),L=e.length(),a=Math.min(1.36,Math.asin(e.y/L)+.27),h=Math.hypot(e.x,e.z);p=q.clone().add(V3(e.x/h*L*Math.cos(a),L*Math.sin(a),e.z/h*L*Math.cos(a)));} // mapa casi de frente: llena la pantalla sin verse doblado
 s.fog.near=u.f0.value;s.fog.far=u.f1.value;look(cam,p,q,fv||40);sky.position.copy(cam.position);}};}
// ---- humo y fuego por partículas (posiciones deterministas)
// textura de voluta con volumen (luz arriba a la izquierda, sombra abajo) para humo y hongos
const puffT=tex(256,256,(g,w,h)=>{const im=g.createImageData(w,h),r=rng(17),G=64,V=Array.from({length:G*G},()=>r());const n=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b),q=(p,o)=>V[((p%G+G)%G)+((o%G+G)%G)*G];return (q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v;};const fb=(x,y)=>n(x,y)*.5+n(x*2.1+7,y*2.1)*.27+n(x*4.3,y*4.3+9)*.15+n(x*8.7,y*8.7)*.08;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=(x/w-.5)*2,Y=(y/h-.5)*2,d=Math.hypot(X,Y),f=fb(x/22,y/22),f2=fb((x+7)/22,(y+7)/22);const a=clamp((.93-d-(f-.5)*.75)/.30,0,1);const nz=Math.sqrt(Math.max(0,1-d*d));const l=clamp(.50+(-X*.30-Y*.46)+nz*.10+(f-f2)*1.7,.12,1);const i=(y*w+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=l*255;im.data[i+3]=a*a*255;}g.putImageData(im,0,0);});
function puffs(s,n,additive){return Array.from({length:n},()=>{const p=new THREE.Sprite(new THREE.SpriteMaterial({map:additive?glowT:puffT,transparent:true,depthWrite:false,depthTest:!additive,toneMapped:false,fog:false,blending:additive?add:THREE.NormalBlending}));p.visible=false;s.add(p);return p;});}
// hongo nuclear: e=segundos desde el destello, H=altura final
function mkMush(s){const N=300,A=puffs(s,N),F=puffs(s,3,1),r=rng(91),D=[];for(let i=0;i<N;i++)D.push([r(),r(),r(),r()]);const ring=new THREE.Mesh(new THREE.RingGeometry(.93,1,96),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;s.add(ring);
 return (P,e,Hh)=>{const on=e>0;A.forEach(x=>x.visible=on);F.forEach(x=>x.visible=on);ring.visible=on&&e<1.6;if(!on)return;const g=eo(clamp(e/2.6,0,1)),h=Hh*g,cool=clamp((e-.25)/1.5,0,1);
  A.forEach((sp,i)=>{const [a,b,c,d]=D[i],an=a*Math.PI*2;let x,y,z,sz,hot;if(i<170){const R=Hh*.30*g,tr=R*.62,ph=b*Math.PI*2+e*1.3;const rr=R*.75+Math.cos(ph)*tr*.75;x=Math.cos(an)*rr;z=Math.sin(an)*rr;y=h*.84+Math.sin(ph)*tr*.72;sz=Hh*(.13+.10*c)*(.35+.65*g);hot=clamp(.55-Math.sin(ph)*.5,0,1);}
   else if(i<245){const q=(i-170)/75;y=h*.80*q;const rr=Hh*(.055+.05*Math.pow(1-q,3))*(.4+b);x=Math.cos(an)*rr;z=Math.sin(an)*rr;sz=Hh*(.10+.06*c);hot=q*.6;}
   else{const rr=Hh*(.14+.34*g)*(.5+.6*b);x=Math.cos(an)*rr;z=Math.sin(an)*rr;y=Hh*.03*(1+c);sz=Hh*(.13+.07*c);hot=0;}
   sp.position.set(P.x+x,P.y+y,P.z+z);sp.scale.set(sz,sz,1);const k=(1-cool)*1+cool*hot*.55,sh=.62+.36*(y/(Hh+.001))+d*.10;sp.material.color.setRGB(lerp(sh,1.25,k),lerp(sh*.90,.62,k),lerp(sh*.82,.18,k));sp.material.opacity=.96*clamp(e/.12,0,1);sp.material.rotation=d*6.28*.12;});
  F.forEach((f,j)=>{const z=[Hh*4.6*Math.exp(-e*3.4),Hh*1.5*Math.exp(-e*1.1),Hh*.8*Math.exp(-e*.8)][j]+.001;f.position.set(P.x,P.y+(j?h*.8:Hh*.12),P.z);f.scale.set(z,z,1);f.material.color.set([0xffffff,0xffb060,0xffe0a0][j]);f.material.opacity=1;});
  const R=Hh*(.2+e*1.25);ring.position.set(P.x,P.y+.06,P.z);ring.scale.setScalar(R);ring.material.opacity=.7*(1-e/1.6);};}
// explosión pequeña con columna de humo negro
function mkHit(s,seed){const A=puffs(s,34),F=puffs(s,2,1),r=rng(seed*37+5),D=A.map(()=>[r()-.5,r(),r()-.5,r()]);return (P,e,z0)=>{const on=e>0;[...A,...F].forEach(x=>x.visible=on);if(!on)return;const fz=1.01*(1-Math.exp(-e/2.4))+.10*e; // el humo sale rápido y luego sube despacio, para que no vibre
  A.forEach((sp,i)=>{const [a,b,c,d]=D[i],q=((fz+i/34)%1),up=fz>i/34?q:-1;sp.visible=up>=0;const hh=up*z0*4.2;sp.position.set(P.x+a*z0*.5+hh*.35,P.y+hh,P.z+c*z0*.5);const z=z0*(.75+up*2.4);sp.scale.set(z,z,1);const g=.10+.10*d+up*.14;const hot=clamp(1-up*5,0,1);sp.material.color.setRGB(lerp(g,1.4,hot),lerp(g,.55,hot),lerp(g,.10,hot));sp.material.opacity=.97*(1-up*up*.85);});
  F[0].position.set(P.x,P.y+z0*.4,P.z);const z=z0*6*Math.exp(-e*4)+.001;F[0].scale.set(z,z,1);F[0].material.color.set(0xfff0c8);F[1].position.copy(F[0].position);const y=z0*(1.7+.07*Math.sin(e*6.1+seed)+.05*Math.sin(e*9.7+seed*2));F[1].scale.set(y,y,1);F[1].material.color.set(0xff7a22);};}
