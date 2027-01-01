// ===== campo de batalla con barro real: relieve, cráteres, trinchera, charcos y sombras de campo_prep.py =====
// fotos de barro y cielo: Poly Haven (CC0)
['n0_a','n0_b','n1_a','n1_b','n2_a','n2_b','hondo_dif','hondo_nor','seco_dif','seco_nor','rocoso_dif','rocoso_nor','cielo'].forEach(k=>ld('C'+k,'campo/'+k+'.jpg',1));ld('Ctablas','campo/tablas_dif.jpg');
const binF=f=>{const x=new XMLHttpRequest();x.open('GET','./assets/campo/'+f,false);x.overrideMimeType('text/plain; charset=x-user-defined');x.send();const t=x.responseText,b=new Uint8Array(t.length);for(let i=0;i<t.length;i++)b[i]=t.charCodeAt(i)&255;return new Float32Array(b.buffer);};
const CSUN=(()=>{const a=-20*Math.PI/180,e=13*Math.PI/180;return V3(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e));})();
const CIELO=`uniform sampler2D sky;vec3 cielo(vec3 d,float lod){float u=.6387+(atan(d.z,d.x)+.34907)/6.28318,v=acos(clamp(d.y,-1.,1.))/3.14159*4096./2250.;vec3 c=pow(textureLod(sky,vec2(fract(u),1.-min(v,.995)),lod).rgb,vec3(2.2));float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.12)*vec3(1.10,.97,.86);c=pow(c,vec3(1.18))*.86;return c;}`;
function mkCampo(s){const NA=1100,NR=860,P=binF('malla.bin'),A=binF('alt.bin');
 const h=(x,z)=>{const u=clamp((x+16)/90*1024-.5,0,1022.9),v=clamp((z+74)/90*1024-.5,0,1022.9),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,q=(m,n)=>A[n*1024+m];return (q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b;};
 const g=new THREE.BufferGeometry(),I=new Uint32Array((NA-1)*(NR-1)*6);let k=0;for(let j=0;j<NR-1;j++)for(let i=0;i<NA-1;i++){const a=j*NA+i,b=a+NA;I[k++]=a;I[k++]=a+1;I[k++]=b;I[k++]=a+1;I[k++]=b+1;I[k++]=b;}g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(I,1));
 const SR=new THREE.WebGLRenderTarget(3072,3072,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter}),SC=new THREE.OrthographicCamera(-26,26,15,-15,1,160),c0=V3(10,0,-1);SC.position.copy(c0).addScaledVector(CSUN,80);SC.lookAt(c0);SC.updateMatrixWorld();SC.updateProjectionMatrix();SC.layers.set(1);const DM=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});
 const f=v=>({value:v}),U={sun:f(CSUN),sky:f(null),so:f(SR.texture),sm:f(new THREE.Matrix4().multiplyMatrices(SC.projectionMatrix,SC.matrixWorldInverse)),fl:f(Array.from({length:8},()=>new THREE.Vector4())),t:f(0)};
 const N={a0:'Cn0_a',b0:'Cn0_b',a1:'Cn1_a',b1:'Cn1_b',a2:'Cn2_a',b2:'Cn2_b',hd:'Chondo_dif',hn:'Chondo_nor',sd:'Cseco_dif',sn:'Cseco_nor',rd:'Crocoso_dif',rn:'Crocoso_nor'};for(const k in N)U[k]=f(null);
 const M=new THREE.ShaderMaterial({uniforms:U,vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
 fragmentShader:NOISE+CIELO+`
 #include <packing>
 uniform sampler2D a0,b0,a1,b1,a2,b2,hd,hn,sd,sn,rd,rn,so;uniform vec3 sun;uniform mat4 sm;uniform vec4 fl[8];uniform float t;varying vec3 w;
 float bor(vec2 u,float m){vec2 q=min(u,1.-u);return clamp(min(q.x,q.y)/m,0.,1.);}
 vec2 rt(vec2 p,float a,float s){float c=cos(a),n=sin(a);return vec2(p.x*c-p.y*n,-(p.x*n+p.y*c))/s;}
 vec2 nw(vec3 n,float a){float c=cos(a),s=sin(a);n=n*2.-1.;return n.x*vec2(c,-s)+n.y*vec2(-s,-c);}
 vec3 L(vec3 c){return pow(c,vec3(2.2));}
 void main(){vec2 p=w.xz;vec3 V=cameraPosition-w;float d=length(V);V/=d;
  vec2 u0=(p-vec2(-16.,-74.))/90.,u1=(p-vec2(-40.,-260.))/300.,u2=(p-vec2(-150.,-1050.))/1200.;float k0=bor(u0,.045),k1=bor(u1,.05);
  vec3 A=mix(mix(texture2D(a2,u2).rgb,texture2D(a1,u1).rgb,k1),texture2D(a0,u0).rgb,k0),B=mix(mix(texture2D(b2,u2).rgb,texture2D(b1,u1).rgb,k1),texture2D(b0,u0).rgb,k0);
  vec2 nx=A.rg*2.-1.;float sh=A.b,ao=B.r,agua=smoothstep(.35,.62,B.g),fre=B.b;
  float ty=ns(p*.13+7.)*.6+ns(p*.5)*.28+ns(p*1.9)*.12,near=1./(1.+d*d*.0011);
  vec2 q1=rt(p,2.1,2.9),q2=rt(p,.3,2.1),q3=rt(p,1.2,3.3),q4=rt(p,.5,9.5);
  vec3 ch=L(texture2D(hd,q1).rgb)*.62+L(texture2D(hd,q4).rgb)*.55,cs=L(texture2D(sd,q2).rgb),cr=L(texture2D(rd,q3).rgb);
  float ks=smoothstep(.50,.68,ty+(ao-.5)*.25),kr=clamp(smoothstep(.28,.85,fre+(ty-.5)*.5),0.,1.)*(1.-ks*.3);
  vec3 al=mix(ch*vec3(1.22,1.,.80),cs*vec3(.72,.66,.60),ks*.72);al=mix(al,cr*vec3(.86,.74,.62),kr*.75);
  al*=.55+.9*ns(p*.045+3.)*.6+.35*ns(p*.9);
  vec2 dn=mix(nw(texture2D(hn,q1).rgb,2.1),nw(texture2D(sn,q2).rgb,.3),ks);dn=mix(dn,nw(texture2D(rn,q3).rgb,1.2),kr);
  nx+=dn*.62*near*(1.-agua);vec3 n=normalize(vec3(nx.x,sqrt(max(1.-dot(nx,nx),.06)),nx.y));
  float hum=clamp(smoothstep(.62,.30,ao)*.5+smoothstep(.45,.25,ty)*.75+smoothstep(.02,.4,B.g)*.9,0.,1.)*(1.-.5*kr);
  al*=mix(1.,.50,hum);
  vec4 sp=sm*vec4(w+n*.05,1.);vec3 sq=sp.xyz*.5+.5;float os=1.;if(sq.x>0.&&sq.x<1.&&sq.y>0.&&sq.y<1.){os=0.;for(int i=0;i<9;i++){vec2 o=vec2(float(i%3)-1.,float(i/3)-1.)*vec2(.00045,.0008);os+=step(sq.z-.0011,unpackRGBAToDepth(texture2D(so,sq.xy+o)));}os/=9.;}
  float lz=sh*os;vec3 sc=vec3(1.,.66,.38)*5.6;float nl=max(dot(n,sun),0.);
  float az=dot(normalize(n.xz+1e-4),normalize(sun.xz))*length(n.xz);
  vec3 amb=(vec3(.36,.39,.50)*(.55+.45*n.y)+vec3(.85,.55,.34)*max(.18+az,0.)*.75)*ao*1.25;
  vec3 c=al*(amb+sc*nl*lz);
  float ro=mix(.82,.26,hum);vec3 H=normalize(V+sun);float nh=max(dot(n,H),0.),nv=max(dot(n,V),.03),a=ro*ro,D=a*a/(3.1416*pow(nh*nh*(a*a-1.)+1.,2.));float fr=.03+.97*pow(1.-max(dot(H,V),0.),5.);
  c+=sc*min(D*fr*.25/max(nv,.25),3.2)*nl*lz;
  vec3 r=reflect(-V,n);r.y=abs(r.y)+.02;float fv=.03+.97*pow(1.-nv,5.);c+=cielo(normalize(r),3.+ro*5.)*min(fv,.55)*hum*ao*.85;
  for(int i=0;i<8;i++){if(fl[i].w>0.){vec3 q=fl[i].xyz-w;float e=dot(q,q);c+=al*vec3(1.,.58,.24)*fl[i].w*max(dot(n,q/sqrt(e)),0.)/(e+4.);}}
  if(agua>0.){vec2 o=vec2(ns(p*7.+t*.5),ns(p*7.3-t*.45+9.))-.5;vec3 m=normalize(vec3(o.x*.030,1.,o.y*.030));float v2=max(dot(m,V),.02),f2=.03+.97*pow(1.-v2,5.);vec3 e=reflect(-V,m);e.y=max(e.y,.015);
   vec3 g=min(cielo(normalize(e),2.5),vec3(.62,.50,.42))*mix(.45,.85,lz);vec3 x=al*.35*(amb+sc*.12*lz)+vec3(.012,.009,.006);x=mix(x,g,clamp(f2*1.35+.10,0.,.92));x+=sc*pow(max(dot(e,sun),0.),420.)*5.*lz;c=mix(c,x,agua);}
  vec3 vd=-V;vd.y=max(vd.y,0.)*.5+.035;float fo=1.-exp(-pow(d/330.,1.25));vec3 fc=cielo(normalize(vd),5.);fc=mix(vec3(dot(fc,vec3(.34,.5,.16))),fc,.42)*vec3(1.10,.93,.82);c=mix(c,fc*.86,fo);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});const m=new THREE.Mesh(g,M);m.frustumCulled=false;s.add(m);
 const sky=new THREE.Mesh(new THREE.SphereGeometry(4000,64,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{sky:U.sky,sun:U.sun},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:CIELO+`uniform vec3 sun;varying vec3 v;void main(){vec3 d=normalize(v);vec3 e=d;e.y=max(e.y,.004);vec3 c=cielo(normalize(e),0.);c*=mix(1.,.72,smoothstep(.02,.5,d.y));vec3 q=normalize(vec3(sun.x,.035,sun.z));float a=max(dot(d,q),0.);c+=vec3(1.,.62,.30)*(pow(a,1400.)*1.6+pow(a,60.)*.35+pow(a,9.)*.10);gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}));sky.renderOrder=-5;s.add(sky);let rdy=false;
 return {h,U,sky,CX:-10,CZ:13,prep(t){if(!rdy){for(const k in N){const q=TX[N[k]];q.wrapS=q.wrapT=/hondo|seco|rocoso/.test(N[k])?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;q.anisotropy=8;q.needsUpdate=true;U[k].value=q;}const q=TX.Ccielo;q.wrapS=THREE.RepeatWrapping;q.anisotropy=1;q.generateMipmaps=true;q.minFilter=THREE.LinearMipmapLinearFilter;q.needsUpdate=true;U.sky.value=q;rdy=true;}U.t.value=t;
   const o=s.overrideMaterial,cc=new THREE.Color();R.getClearColor(cc);const ca=R.getClearAlpha();s.overrideMaterial=DM;R.setRenderTarget(SR);R.setClearColor(0xffffff,1);R.clear();R.render(s,SC);R.setRenderTarget(null);R.setClearColor(cc,ca);s.overrideMaterial=o;}};}
const sombra=o=>{o.traverse(q=>{if(q.isMesh)q.layers.enable(1);});return o;};
// sacos de arena: A=[{x,y,z,a,k}]
const sacoG=(()=>{const g=new THREE.SphereGeometry(1,20,14),p=g.attributes.position,pw=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++){let x=pw(p.getX(i),.55),y=pw(p.getY(i),.75),z=pw(p.getZ(i),.62);const n=nz2(x*3+9,z*3+y*2)*.14;y=y*(1-.18*x*x)-Math.max(0,1-Math.abs(x)*1.4)*.10;p.setXYZ(i,x*.33*(1+n*.2),y*.125*(1+n),z*.20*(1+n));}g.computeVertexNormals();return g;})();
const sacoT=tex(512,256,(g,w,h)=>{g.fillStyle='#8a7654';g.fillRect(0,0,w,h);const r=rng(9);for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3){const q=r();g.fillStyle=((x+y)/3)%2?`rgba(40,28,14,${.18+q*.22})`:`rgba(230,205,160,${q*.16})`;g.fillRect(x,y,3,3);}for(let i=0;i<60;i++){const x=r()*w,y=r()*h,q=20+r()*70,a=g.createRadialGradient(x,y,0,x,y,q);a.addColorStop(0,`rgba(38,26,14,${r()*.42})`);a.addColorStop(1,'rgba(38,26,14,0)');g.fillStyle=a;g.fillRect(0,0,w,h);}});
function mkSacos(s,A){const m=new THREE.InstancedMesh(sacoG,new THREE.MeshStandardMaterial({map:sacoT,roughness:.95}),A.length),M=new THREE.Matrix4(),r=rng(31),C=new THREE.Color();A.forEach((a,i)=>{const k=(a.k||1)*(.93+r()*.14);M.compose(V3(a.x,a.y,a.z),new THREE.Quaternion().setFromEuler(new THREE.Euler((r()-.5)*.16,a.a+(r()-.5)*.22,(r()-.5)*.14)),V3(k,k*(.9+r()*.2),k));m.setMatrixAt(i,M);const q=.55+r()*.4;m.setColorAt(i,C.setRGB(q,q*.95,q*.88));});m.frustumCulled=false;m.layers.enable(1);s.add(m);return m;}
// árbol destrozado: tronco torcido con puntas astilladas
const cortezaT=tex(256,512,(g,w,h)=>{g.fillStyle='#4b3f33';g.fillRect(0,0,w,h);const r=rng(17);for(let i=0;i<900;i++){const x=r()*w,y=r()*h;g.strokeStyle=r()<.6?`rgba(14,10,8,${.2+r()*.5})`:`rgba(150,130,108,${r()*.3})`;g.lineWidth=1+r()*4;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+r()*8-4,y+20,x+r()*10-5,y+50,x+r()*12-6,y+50+r()*80);g.stroke();}});
function mkTronco(s,x,y,z,L,sd){const r=rng(sd*13+7),G=new THREE.Group(),m=mkTronco.m||(mkTronco.m=new THREE.MeshStandardMaterial({map:cortezaT,roughness:.95}));const rama=(p,d,l,r0,n)=>{const N=7,P=[p.clone()],q=p.clone(),v=d.clone();for(let i=0;i<N;i++){v.add(V3((r()-.5)*.28,(r()-.35)*.10,(r()-.5)*.28)).normalize();q.addScaledVector(v,l/N);P.push(q.clone());}const cv=new THREE.CatmullRomCurve3(P),g=new THREE.TubeGeometry(cv,14,1,9,false),a=g.attributes.position,c=V3(0,0,0);for(let i=0;i<=14;i++){cv.getPointAt(i/14,c);const rr=r0*(1-.62*i/14)*(i==14&&n==0?.25+.5*r():1);for(let j=0;j<=9;j++){const k=i*10+j,e=V3(a.getX(k),a.getY(k),a.getZ(k)).sub(c).multiplyScalar(rr*(1+.22*Math.sin(j*2.4+i)));if(i>12&&n==0)e.addScaledVector(v,(j%3-1)*r0*1.6);a.setXYZ(k,c.x+e.x,c.y+e.y,c.z+e.z);}}g.computeVertexNormals();G.add(new THREE.Mesh(g,m));
   if(n<2){const K=n?1+Math.floor(r()*2):2+Math.floor(r()*4);for(let i=0;i<K;i++){const u=.35+r()*.6,an=r()*6.28;rama(cv.getPointAt(u),V3(Math.cos(an)*.9,.35+r()*.5,Math.sin(an)*.9).normalize(),l*(.16+r()*.24),r0*(1-.62*u)*.5,n+1);}}};rama(V3(0,-.4,0),V3((r()-.5)*.3,1,(r()-.5)*.3).normalize(),L,.07+L*.036,0);G.position.set(x,y,z);s.add(G);return sombra(G);}
// tierra que salta: P=sitio, e=segundos desde el impacto, k=tamaño
function mkTierra(s,sd,N){N=N||190;const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const q=.7+.6*nz2(p.getX(i)*2+5,p.getY(i)*2+p.getZ(i)*3);p.setXYZ(i,p.getX(i)*q,p.getY(i)*q,p.getZ(i)*q);}g.computeVertexNormals();const m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0x54402f,roughness:1}),N),r=rng(sd*71+3),D=Array.from({length:N},()=>{const a=r()*6.28,q=Math.pow(r(),.7),v=9+r()*13;return [Math.cos(a)*q*.55*v*.62,v*(1-.25*q),Math.sin(a)*q*.55*v*.62,.03+Math.pow(r(),5)*.15,r()*9];});m.frustumCulled=false;s.add(m);const PF=puffs(s,26),FL=puffs(s,2,1),PD=PF.map((_,i)=>[r()-.5,r(),r()-.5,r()]),M=new THREE.Matrix4(),Q=new THREE.Quaternion();
 return (P,e,k)=>{const on=e>0&&e<9;m.visible=on&&e<3.2;[...PF,...FL].forEach(x=>x.visible=on);if(!on)return 0;D.forEach((d,i)=>{const y=d[1]*e-4.9*e*e;Q.setFromEuler(new THREE.Euler(d[4]+e*5,d[4]*2+e*4,0));const z=y<-.3?.0001:d[3]*k;M.compose(V3(P.x+d[0]*e*k*.7,P.y+y*k*.7,P.z+d[2]*e*k*.7),Q,V3(z,z,z));m.setMatrixAt(i,M);});m.instanceMatrix.needsUpdate=true;
  PF.forEach((q,i)=>{const [a,b,c,d]=PD[i],col=i<15,v=1-Math.exp(-e*(col?2.6:1.9));const y=col?b*7.5*v+e*.35:b*1.1*v,w=col?(.5+b*1.3)*v:3.6*v;q.position.set(P.x+a*w*k*2+e*.35*k,P.y+y*k,P.z+c*w*k*2);const z=(col?1.1+b*1.5:1.6)*(.5+v*1.5)*k;q.scale.set(z*1.15,z,1);const l=.20+.16*d+.10*b;q.material.color.setRGB(l*1.12,l*.94,l*.78);q.material.opacity=(col?.62:.34)*clamp(e*9,0,1)*clamp(1-(e-2.5)/6,0,1);});
  FL.forEach((q,i)=>{q.visible=e<.22;q.position.set(P.x,P.y+.9*k,P.z);q.scale.setScalar((i?7:3.6)*k*(1-e*2));q.material.color.set(i?0xff8a30:0xfff0c0);q.material.opacity=1-e*4.5;});return e<.35?1-e/.35:0;};}
