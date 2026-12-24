// ---------- CRINK: mapa 3D de Europa a Washington (lon 0..305, lat 75..-15, Mercator), noche/día, cada país con su bandera ----------
ld('cwD','crw_day.jpg');ld('cwN','crw_night.jpg');['bord','ru','cn','ir','kp','us','ua','west'].forEach(k=>ld('cw_'+k,'crw_'+k+'.png'));
const DREG={ua:[18,52,60,40,['bord','ru','ua','west','occ14','occ22','occ25']],ko:[117,147,46,28,['bord','cn','kp','ru','west']],ir:[38,68,42,20,['bord','ir']]};
for(const r in DREG){ld('cd_'+r+'D','crd_'+r+'_day.jpg');ld('cd_'+r+'N','crd_'+r+'_night.jpg');DREG[r][4].forEach(k=>ld('cd_'+r+'_'+k,'crw_d_'+r+'_'+k+'.png'));}
const WM=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x000000);
 const L0=0,L1=305,A0=75,A1=-15;const Wm=659,Hm=Wm*3528/8192;const my=l=>Math.log(Math.tan((90+l)*Math.PI/360));const m0=my(A1),m1=my(A0);
 const xy=(lat,lon,z)=>{if(lon<0)lon+=360;return new THREE.Vector3((lon-L0)/(L1-L0)*Wm-Wm/2,(my(lat)-m0)/(m1-m0)*Hm-Hm/2,z||0);};
 const mat=new THREE.ShaderMaterial({uniforms:{d:{value:null},n:{value:null},k:{value:0},li:{value:1}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D d,n;uniform float k,li;varying vec2 vU;void main(){vec3 a=texture2D(d,vU).rgb*vec3(1.02,1.06,1.12);vec3 b=texture2D(n,vU).rgb;float L=dot(b,vec3(.3,.59,.11));vec3 nb=b*.55+vec3(1.,.72,.38)*smoothstep(.05,.4,L)*.95*li;vec3 dn=a*.04+nb;vec3 c=mix(dn,a,k);float e=smoothstep(0.,.03,vU.x)*smoothstep(1.,.97,vU.x)*smoothstep(0.,.04,vU.y)*smoothstep(1.,.96,vU.y);gl_FragColor=vec4(pow(max(c*e,0.),vec3(1./2.2)),1.);}'});
 s.add(new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),mat));
 let lo_=1;const lay=(z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,depthTest:false,toneMapped:false}));m.position.z=z;m.renderOrder=Math.round(z*100);s.add(m);return m;};
 const L={bord:lay(.09),ru:lay(.03),cn:lay(.05),ir:lay(.04),kp:lay(.06),us:lay(.045),ua:lay(.035),west:lay(.032)};
 // zonas de detalle (textura 100 px/grado encima del mapa general)
 const DM={};const LZ={west:.01,ru:.02,ua:.025,occ14:.026,occ22:.027,occ25:.028,ir:.03,cn:.035,kp:.04,bord:.06};const O={occ14:0,occ22:0,occ25:0};
 for(const r in DREG){const [l0,l1,a0,a1,ks]=DREG[r];const p0=xy(a1,l0),p1=xy(a0,l1);const w=p1.x-p0.x,h=p1.y-p0.y;
  const m=mat.clone();m.transparent=true;m.depthWrite=false;m.depthTest=false;m.fragmentShader=mat.fragmentShader.replace('gl_FragColor=vec4(pow(max(c*e,0.),vec3(1./2.2)),1.);','gl_FragColor=vec4(pow(max(c,0.),vec3(1./2.2)),e);').replace('smoothstep(0.,.03,vU.x)*smoothstep(1.,.97,vU.x)*smoothstep(0.,.04,vU.y)*smoothstep(1.,.96,vU.y)','smoothstep(0.,.12,vU.x)*smoothstep(1.,.88,vU.x)*smoothstep(0.,.12,vU.y)*smoothstep(1.,.88,vU.y)');
  const base=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);base.position.set(p0.x+w/2,p0.y+h/2,.1);base.renderOrder=10;s.add(base);const ly={};
  ks.forEach(k=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,depthTest:false,toneMapped:false}));q.position.set(p0.x+w/2,p0.y+h/2,.1+LZ[k]);q.renderOrder=11+Object.keys(LZ).indexOf(k);s.add(q);ly[k]=q;});
  DM[r]={base,m,ly};}
 function sync(){for(const r in DM){const d=DM[r];d.m.uniforms.k.value=mat.uniforms.k.value;d.m.uniforms.li.value=mat.uniforms.li.value;for(const k in d.ly)d.ly[k].material.opacity=L[k]?L[k].material.opacity:O[k];}}
 const add_=o=>{s.add(o);return o;};
 const glow=(col,sz)=>{const g=add_(new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:col,blending:add,transparent:true,depthWrite:false,toneMapped:false})));g.scale.set(sz,sz,1);g.visible=false;return g;};
 const tubes={};function tube(key,curve,p,r,col,op,p0){const old=tubes[key];if(old){s.remove(old);old.geometry.dispose();old.material.dispose();tubes[key]=null;}p0=p0||0;if(p-p0<=.005)return;const N=160;const pts=curve.getPoints(N);const a=Math.floor(p0*N),b=Math.max(a+2,Math.round(p*N));const sub=new THREE.CatmullRomCurve3(pts.slice(a,b+1));const n=b-a;const m=new THREE.Mesh(new THREE.TubeGeometry(sub,n*2,r,6,false),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op==null?1:op,toneMapped:false,depthWrite:false,blending:op==null?THREE.NormalBlending:add}));m.renderOrder=50;s.add(m);tubes[key]=m;}
 function beam(key,curve,p,r,col,p0,o){tube(key,curve,p,r*.45,0xffffff,o==null?null:o,p0);tube(key+'g',curve,p,r*2.4,col,.5*(o==null?1:o),p0);}
 function clearT(){for(const k in tubes){if(tubes[k]){s.remove(tubes[k]);tubes[k].geometry.dispose();tubes[k]=null;}}}
 function pathC(L,z,closed){return new THREE.CatmullRomCurve3(L.map(p=>xy(p[0],p[1],z==null?.35:z)),!!closed);}
 function arc(a,b,h,z0){const A=xy(a[0],a[1],z0||.3),B=xy(b[0],b[1],z0||.3);const P=[];for(let i=0;i<=24;i++){const u=i/24;const p=A.clone().lerp(B,u);p.z+=h*Math.sin(Math.PI*u);P.push(p);}return new THREE.CatmullRomCurve3(P);}
 const PUL=Array.from({length:40},()=>add_(new THREE.Mesh(new THREE.RingGeometry(.86,1,96),new THREE.MeshBasicMaterial({color:0x5fe8ff,transparent:true,blending:add,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}))));let pk=0;
 function pulse(P,t,sz,col,o){for(let j=0;j<3;j++){const r=PUL[pk++%PUL.length];r.visible=true;r.material.color.set(col||0x5fe8ff);const ph=(t*.9+j/3)%1;r.position.copy(P).setZ(.15);r.scale.setScalar(sz*(.15+ph));r.material.opacity=(1-ph)*.95*(o==null?1:o);}}
 const GL=Array.from({length:60},()=>glow(0x7fe8ff,1));let gk=0;
 function dot(P,sz,col,o){const g=GL[gk++%GL.length];g.visible=true;g.material.color.set(col||0x7fe8ff);g.material.opacity=o==null?1:o;g.position.copy(P);if(P.z<.3)g.position.z=.3;g.scale.set(sz,sz,1);}
 // ojivas: nube de puntos que sube desde los cuatro paises
 const NW=900,wpos=new Float32Array(NW*3),wseed=[];const r=rng(99);
 const AREAS=[[[50,70],[40,140]],[[25,42],[85,120]],[[27,37],[47,60]],[[38,42],[125,129.5]]];const WN=[560,240,0,100];
 let q=0;AREAS.forEach((ar,i)=>{for(let j=0;j<WN[i];j++){if(q>=NW)break;wseed.push([ar[0][0]+r()*(ar[0][1]-ar[0][0]),ar[1][0]+r()*(ar[1][1]-ar[1][0]),r()]);q++;}});
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.BufferAttribute(wpos,3));wg.setDrawRange(0,q);
 const WP=add_(new THREE.Points(wg,new THREE.PointsMaterial({map:glowT,color:0xffb347,size:3.4,transparent:true,blending:add,depthWrite:false,toneMapped:false})));WP.visible=false;
 const WA=[];{let c=0;WN.forEach((n,i)=>{for(let j=0;j<n;j++)WA.push(i);});}
 function warheads(t,o,mask,sz,hs){WP.visible=o>0;WP.material.opacity=o;WP.material.size=sz||3.4;hs=hs||1;for(let i=0;i<q;i++){const [la,lo,sd]=wseed[i];const p=xy(la,lo);const u=mask&&!mask.includes(WA[i])?0:clamp((t-sd*1.2)/1.4,0,1);wpos[i*3]=p.x;wpos[i*3+1]=p.y;wpos[i*3+2]=.3+eo(u)*(8+sd*10)*hs;}wg.attributes.position.needsUpdate=true;}
 const fanMat=()=>new THREE.ShaderMaterial({transparent:true,blending:add,depthWrite:false,side:THREE.DoubleSide,uniforms:{o:{value:0},col:{value:new THREE.Color(1,.5,.12)}},vertexShader:'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float o;uniform vec3 col;varying vec2 vP;void main(){float d=length(vP);float an=atan(vP.y,vP.x);float sp=.35;float ed=smoothstep(.03,0.,sp-abs(an))*1.6;float rim=smoothstep(.04,0.,abs(d-.985))*.9;float fill=(.3+.6*(1.-d))*(1.-smoothstep(.97,1.,d));float a=(fill+ed*(1.-d*.55)+rim)*o;gl_FragColor=vec4(col*a+vec3(1.,.9,.7)*ed*.35*o,a);}'});
 const FANS=[0,1].map(()=>{const m=add_(new THREE.Mesh(new THREE.CircleGeometry(1,64,-.35,.7),fanMat()));m.visible=false;return m;});
 function fan(k,P,o,R,rot){const m=FANS[k];m.visible=o>0;m.position.copy(P).setZ(.2+k*.01);m.scale.setScalar(R);m.rotation.z=rot;m.material.uniforms.o.value=o;}
 // destellos de explosion (esfera de fuego que crece)
 const FB=Array.from({length:6},()=>{const m=add_(new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.MeshBasicMaterial({color:0xffa030,transparent:true,blending:add,depthWrite:false,toneMapped:false})));m.visible=false;return m;});
 function fire(k,P,e,R){const m=FB[k];if(e<=0||e>1.6){m.visible=false;return;}m.visible=true;const u=eo(clamp(e/.5,0,1));m.position.copy(P);m.scale.set(R*u,R*u,R*u*.6);m.material.opacity=(1-clamp((e-.3)/1.3,0,1))*.9;m.material.color.setHSL(.08-.05*clamp(e,0,1),1,.6);}
 const cam=new THREE.PerspectiveCamera(40,W/H,.5,4000);cam.up.set(0,0,1);
 function look(p,t,fov){cam.position.copy(p);cam.lookAt(t);cam.fov=fov||40;cam.updateProjectionMatrix();}
 function reset(){[...PUL,...GL].forEach(o=>o.visible=false);pk=0;gk=0;FANS.forEach(f=>f.visible=false);FB.forEach(f=>f.visible=false);WP.visible=false;clearT();for(const k in L)L[k].material.opacity=0;for(const k in O)O[k]=0;L.bord.material.opacity=.6;}
 function prep(){if(!mat.uniforms.d.value&&TX.cwD){mat.uniforms.d.value=TX.cwD;mat.uniforms.n.value=TX.cwN;for(const k in L){L[k].material.map=TX['cw_'+k];L[k].material.needsUpdate=true;}
  for(const r in DM){const d=DM[r];d.m.uniforms.d.value=TX['cd_'+r+'D'];d.m.uniforms.n.value=TX['cd_'+r+'N'];for(const k in d.ly){d.ly[k].material.map=TX['cd_'+r+'_'+k];d.ly[k].material.needsUpdate=true;}}
  s.traverse(o=>{if(o.renderOrder==0&&o!==s&&!o.geometry?.parameters?.width)o.renderOrder=50;});}}
 return {s,cam,xy,mat,L,O,DM,sync,pathC,beam,tube,arc,pulse,dot,fan,fire,warheads,look,reset,prep,clearT};})();
