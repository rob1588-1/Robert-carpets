//CUTS=[0,3.4,7.0,10.4,14.0,17.6,21.2,24.6,27.6,33.0]
// ===== Los 5 países que Rusia protege · PARTE 3: Nº1 Bielorrusia (Napoleón, Hitler, nucleares, tratado, Oreshnik) + pregunta final =====
['bord','ru','by','ua','nato'].forEach(k=>ld('eu_'+k,'eu3_'+k+'.png'));ld('eu_day','eu3_day.jpg');
function flatMap(key,L0,L1,A0,A1,Wm,imgW,imgH,keys){const s=new THREE.Scene();s.background=new THREE.Color(0x02040a);lights(s);
 const Hm=Wm*imgH/imgW;const my=l=>Math.log(Math.tan((90+l)*Math.PI/360));const m0=my(A1),m1=my(A0);
 const xy=(lat,lon,h)=>V3((lon-L0)/(L1-L0)*Wm-Wm/2,h||0,-((my(lat)-m0)/(m1-m0)*Hm-Hm/2));
 const mk=(k,y)=>{const mt=new THREE.MeshBasicMaterial({transparent:k!='day',opacity:k=='day'?1:0,depthWrite:false,toneMapped:false});const p=new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),mt);p.rotation.x=-Math.PI/2;p.position.y=y;p.renderOrder=Math.round(y*1000);s.add(p);return {k,mt,p};};
 const base=mk('day',0);base.mt.color=new THREE.Color(.82,.86,.92);const LY={};keys.forEach((k,i)=>LY[k]=mk(k,.01+i*.004));
 const cam=new THREE.PerspectiveCamera(38,W/H,.1,4000);
 return {s,cam,xy,LY,base,lay(o,dim){base.mt.color.setScalar(dim??.86);Object.values(LY).forEach(l=>l.mt.opacity=0);for(const k in o)LY[k].mt.opacity=o[k]*(k=='bord'?1:.62);},
  view(lat,lon,h,back){const T=xy(lat,lon,0);cam.position.copy(T).add(V3(0,h,h*back));cam.up.set(0,1,0);cam.lookAt(T);cam.updateProjectionMatrix();},
  go(){if(!base.mt.map&&TX[key+'_day']){base.mt.map=TX[key+'_day'];base.mt.needsUpdate=true;for(const k in LY){LY[k].mt.map=TX[key+'_'+k];LY[k].mt.needsUpdate=true;}}}};}
const EU=flatMap('eu',-12,62,66,34,200,4096,2908,['nato','ua','ru','by','bord']);
// anillos que laten
const RG=[];for(let i=0;i<8;i++){const r=new THREE.Mesh(new THREE.RingGeometry(.8,1,48),new THREE.MeshBasicMaterial({color:0xffd21a,transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.visible=false;r.renderOrder=90;EU.s.add(r);RG.push(r);}
function pulse(k,lat,lon,t,col,sz){for(let j=0;j<2;j++){const r=RG[k*2+j];const f=((t*.9+j*.5)%1);r.visible=true;r.position.copy(EU.xy(lat,lon,.08));r.scale.setScalar((sz||1)*(.6+f*3.2));r.material.opacity=(1-f)*.9;r.material.color.set(col||0xffd21a);}}
// escudo sobre Bielorrusia
const SHD=(()=>{const g=new THREE.SphereGeometry(1,64,32,0,Math.PI*2,0,Math.PI/2);const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:add,side:THREE.DoubleSide,uniforms:{t:{value:0},o:{value:0},hit:{value:new THREE.Vector4(9,9,9,1)}},
  vertexShader:'varying vec3 vN,vV,vP;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:`varying vec3 vN,vV,vP;uniform float t,o;uniform vec4 hit;void main(){float f=pow(1.-abs(dot(vN,vV)),2.2);
   vec2 h=vec2(atan(vP.z,vP.x)*6.,vP.y*10.);vec2 q=abs(fract(h+vec2(0.,t*.3))-.5);float hx=smoothstep(.44,.5,max(q.x,q.y));
   float d=distance(vP,hit.xyz);float r=smoothstep(.12,0.,abs(d-hit.w*.9))*(1.-hit.w)*3.;
   float a=(f*.9+hx*.18+.06+r)*o;gl_FragColor=vec4(vec3(.3,.75,1.)*(1.+r),a);}`});
 const d=new THREE.Mesh(g,m);d.renderOrder=300;EU.s.add(d);d.position.copy(EU.xy(53.6,28.0,0));d.scale.set(14,6,11);d.visible=false;return d;})();
const ATKP=[[[52.2,14.0],[53.4,22.6]],[[55.5,17.0],[54.9,23.4]],[[50.0,16.5],[52.0,23.8]]];
const ATK=ATKP.map(()=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xff4030,blending:add,transparent:true,depthWrite:false,toneMapped:false}));sp.visible=false;EU.s.add(sp);return sp;});
const BOOM=ATKP.map(()=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffb060,blending:add,transparent:true,depthWrite:false,toneMapped:false}));sp.visible=false;EU.s.add(sp);return sp;});
function attack(t){let hv=null;ATKP.forEach(([a,b],k)=>{const s0=k*.5;const u=clamp((t-s0)/1.1,0,1);const A=EU.xy(a[0],a[1],1.5),B=EU.xy(b[0],b[1],2.5);ATK[k].visible=u>0&&u<1;ATK[k].position.lerpVectors(A,B,u);ATK[k].scale.setScalar(2.4);
  const hb=t-s0-1.1;const bm=BOOM[k];bm.visible=hb>0&&hb<.6;if(bm.visible){bm.position.copy(B);const z=2+hb*14;bm.scale.set(z,z,1);bm.material.opacity=1-hb/.6;if(!hv){const l=B.clone().sub(SHD.position);l.x/=SHD.scale.x;l.y/=SHD.scale.y;l.z/=SHD.scale.z;hv=new THREE.Vector4(l.x,l.y,l.z,hb/.6);}}});
 SHD.material.uniforms.hit.value.copy(hv||new THREE.Vector4(9,9,9,1));}
// trébol nuclear 3D (disco que gira despacio)
const nucT=tex(512,512,(g,w,h)=>{g.translate(w/2,h/2);g.fillStyle='#ffd21a';g.beginPath();g.arc(0,0,250,0,Math.PI*2);g.fill();g.fillStyle='#111';for(let i=0;i<3;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,215,(i*120-30-30)*Math.PI/180,(i*120-30+30)*Math.PI/180);g.closePath();g.fill();}
 g.fillStyle='#ffd21a';g.beginPath();g.arc(0,0,62,0,Math.PI*2);g.fill();g.fillStyle='#111';g.beginPath();g.arc(0,0,42,0,Math.PI*2);g.fill();});
const NUC=[[53.3,28.6],[52.4,31.0],[54.6,26.6]].map(()=>{const m=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshBasicMaterial({map:nucT,transparent:true,toneMapped:false,side:THREE.DoubleSide}));m.visible=false;m.renderOrder=120;EU.s.add(m);return m;});
const NUCP=[[53.3,28.6],[52.4,31.0],[54.6,26.6]];
// misil Oreshnik (dos etapas, punta ojival, verde oliva oscuro)
function mkOresh(){const G=new THREE.Group();const mt=new THREE.MeshStandardMaterial({color:0x5d6a50,roughness:.5,metalness:.25,envMap:ENV,envMapIntensity:.5});const dk=new THREE.MeshStandardMaterial({color:0x1e221c,roughness:.5,metalness:.4});const lt=new THREE.MeshStandardMaterial({color:0xc9ccc4,roughness:.5,metalness:.3});
 G.add(cyl(1,1,10,mt,0,5,0,32));G.add(cyl(.98,.98,.25,dk,0,10.1,0,32));G.add(cyl(.95,.95,6,mt,0,13.3,0,32));G.add(cyl(.93,.93,.2,dk,0,16.4,0,32));
 const pr=[];for(let i=0;i<=20;i++){const u=i/20;pr.push(new THREE.Vector2(.92*Math.sqrt(1-u*u*.96),u*5));}const n=new THREE.Mesh(new THREE.LatheGeometry(pr,32),lt);n.position.y=16.5;G.add(n);
 G.add(cyl(1.05,1.25,1.2,dk,0,.2,0,32));for(let i=0;i<4;i++){const f=box(.12,2.2,1.2,dk,0,1.4,0);f.rotation.y=i*Math.PI/2;f.position.set(Math.cos(i*Math.PI/2)*1.1,1.4,Math.sin(i*Math.PI/2)*1.1);G.add(f);}
 const st=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.9),new THREE.MeshBasicMaterial({map:ruFlagT2,side:THREE.DoubleSide}));st.position.set(0,7,1.01);G.add(st);
 G.traverse(o=>{if(o.isMesh)o.castShadow=true;});return G;}
const ruFlagT2=tex(240,160,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h/3);g.fillStyle='#0039a6';g.fillRect(0,h/3,w,h/3+1);g.fillStyle='#d52b1e';g.fillRect(0,2*h/3,w,h/3+1);});
const ORE=mkOresh();ORE.scale.setScalar(.2);EU.s.add(ORE);ORE.visible=false;
const FLM=[0,1,2].map(i=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:i?0xff9a40:0xfff2c0,blending:add,transparent:true,depthWrite:false,toneMapped:false}));sp.visible=false;EU.s.add(sp);return sp;});
const SMK=[];for(let i=0;i<40;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeT,color:0xd8d4cc,transparent:true,depthWrite:false}));sp.visible=false;EU.s.add(sp);SMK.push(sp);}
function launch(t){const P0=EU.xy(53.9,27.2,0);const y=t<.4?0:.5*7*(t-.4)*(t-.4)+.6*(t-.4);ORE.visible=true;ORE.position.copy(P0).add(V3(0,y,0));ORE.rotation.set(0,0,-Math.min(.25,Math.max(0,y-6)*.04));
 FLM.forEach((f,i)=>{f.visible=t>.35;f.position.copy(ORE.position).add(V3(0,-.3-i*.35,0));const z=(i?1.4:.9)*(1+.15*Math.sin(t*40+i));f.scale.set(z*.8,z*1.6,1);});
 SMK.forEach((s,i)=>{const tt=t-.35-i*.03;if(tt<0){s.visible=false;return;}const yy=Math.max(0,.5*7*Math.max(0,tt-.05)**2);s.visible=true;const age=t-.35-tt;s.position.copy(P0).add(V3(Math.sin(i*2.1)*.15*(1+age),Math.min(yy,y)-.6+.1,Math.cos(i*1.3)*.15*(1+age)));const z=.5+age*.9+(i<6?.5:0);s.scale.set(z,z,1);s.material.opacity=.55*clamp(1-age/2.5,0,1);});}
function hide(){RG.forEach(r=>r.visible=false);SHD.visible=false;ATK.concat(BOOM,FLM,SMK).forEach(s=>s.visible=false);NUC.forEach(n=>n.visible=false);ORE.visible=false;}
// rutas
const RT={nap:[[48.85,2.35],[50.8,8.0],[52.6,15.5],[54.9,23.9],[55.19,30.2],[54.78,32.04],[55.6,35.5],[55.75,37.62]],hit:[[52.52,13.4],[52.3,18.5],[52.1,23.7],[53.9,27.56],[54.78,32.04],[55.3,35.0],[55.75,37.62]],
 road:[[53.9,27.56],[54.5,30.4],[54.78,32.04],[55.4,35.2],[55.75,37.62]]};
function pathSVG(pts,prog,col,wd,dash,head){if(prog<=0)return '';const C=new THREE.CatmullRomCurve3(pts.map(([a,b])=>EU.xy(a,b,.2)));const P=[];for(let i=0;i<=80*prog;i++)P.push(proj(C.getPoint(i/80),EU.cam));if(P.length<2)return '';
 const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');let o=`<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd*2.4}" stroke-opacity=".25" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" stroke-linejoin="round" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
 if(head!==false){const a=P[P.length-1],b=P[Math.max(0,P.length-4)];const g=Math.atan2(a[1]-b[1],a[0]-b[0]),hs=wd*2.6;o+=`<path d="M${a[0]+Math.cos(g)*hs*.6} ${a[1]+Math.sin(g)*hs*.6} L${a[0]+Math.cos(g+2.5)*hs} ${a[1]+Math.sin(g+2.5)*hs} L${a[0]+Math.cos(g-2.5)*hs} ${a[1]+Math.sin(g-2.5)*hs} Z" fill="${col}" stroke="#000" stroke-width="2"/>`;}return o;}
function arcSVG(a,b,prog,col,h,wd){if(prog<=0)return '';const A=EU.xy(a[0],a[1],0),B=EU.xy(b[0],b[1],0);const P=[];for(let i=0;i<=50*prog;i++){const u=i/50;const q=A.clone().lerp(B,u);q.y+=Math.sin(u*Math.PI)*h;P.push(proj(q,EU.cam));}
 if(P.length<2)return '';const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');const e=P[P.length-1];return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd*2.4}" stroke-opacity=".25" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"/><circle cx="${e[0]}" cy="${e[1]}" r="${wd*1.5}" fill="#fff"/>`;}
const CAP=[['LONDRES',51.5,-0.13],['PARÍS',48.86,2.35],['MADRID',40.42,-3.7],['ROMA',41.9,12.5],['BERLÍN',52.52,13.4],['ESTOCOLMO',59.33,18.07],['VARSOVIA',52.23,21.0],['ATENAS',37.98,23.73]];
const MIN=[53.9,27.56];

const SHOTS=[
 // 0: Nº1 Bielorrusia — la puerta de entrada a Moscú
 t=>{EU.go();hide();EU.s.background.set(0x02040a);EU.lay({ru:.35,by:.6*clamp((t-.3)/.6,0,1),bord:.9});pulse(0,53.9,27.56,t,0xffd21a,.8);pulse(1,55.75,37.62,t+.4,0xff3a2a,.8);const u=ease(clamp(t/3.2,0,1));EU.view(lerp(51,53.4,u),lerp(22,32.5,u),lerp(150,115,u),.5);return [[EU.s,EU.cam]];},
 // 1: por ahí llegó Napoleón (1812)
 t=>{EU.go();hide();EU.s.background.set(0x02040a);EU.lay({ru:.35,by:.55,bord:.9});const u=ease(clamp(t/3.6,0,1));EU.view(lerp(51.5,52.5,u),lerp(16,24,u),lerp(170,160,u),.45);return [[EU.s,EU.cam]];},
 // 2: y Hitler (1941)
 t=>{EU.go();hide();EU.s.background.set(0x02040a);EU.lay({ru:.35,by:.55,bord:.9});pulse(0,53.9,27.56,t,0xff3a2a,.9);const u=ease(clamp(t/3.4,0,1));EU.view(lerp(52.5,53.0,u),lerp(22,27,u),lerp(150,130,u),.45);return [[EU.s,EU.cam]];},
 // 3: Rusia instaló allí armas nucleares (2023)
 t=>{EU.go();hide();EU.s.background.set(0x02040a);EU.lay({ru:.35,by:.55,bord:.9},.7);NUCP.forEach((p,k)=>{const m=NUC[k];const a=eo(clamp((t-.4-k*.35)/.5,0,1));m.visible=a>0;m.position.copy(EU.xy(p[0],p[1],1.2+.2*Math.sin(t*2+k)));m.scale.setScalar(1.6*a);m.lookAt(EU.cam.position);pulse(k,p[0],p[1],t+k*.3,0xffd21a,.7);});
  const u=ease(clamp(t/3.6,0,1));EU.view(lerp(52.8,52.6,u),lerp(28.0,28.4,u),lerp(80,72,u),.5);return [[EU.s,EU.cam]];},
 // 4: tratado — si atacan a Bielorrusia, Rusia puede responder con armas nucleares
 t=>{EU.go();hide();EU.s.background.set(0x02040a);EU.lay({ru:.35,by:.55,nato:.35*clamp((t-.2)/.6,0,1),bord:.9},.75);SHD.visible=true;SHD.material.uniforms.t.value=t;const k=eo(clamp((t-.2)/.7,0,1));SHD.material.uniforms.o.value=k;SHD.scale.set(14,6*k,11);attack(t-1.0);
  const u=ease(clamp(t/3.6,0,1));EU.view(lerp(52.6,52.4,u),lerp(24.5,25.5,u),lerp(110,100,u),.5);return [[EU.s,EU.cam]];},
 // 5: el Oreshnik, su misil más nuevo (despegue desde los bosques de Bielorrusia)
 t=>{EU.go();hide();EU.s.background.set(0x02040a);EU.lay({ru:.3,by:.35,bord:.9});launch(t);const P0=ORE.position;EU.s.background.set(0x0b1a33);const T=EU.xy(53.9,27.2,0).add(V3(0,P0.y*.92+2.0,0));
  EU.cam.position.copy(EU.xy(53.9,27.2,0)).add(V3(6-t*.4,4.5+P0.y*.75,11-t*.4));EU.cam.lookAt(T);EU.cam.updateProjectionMatrix();return [[EU.s,EU.cam]];},
 // 6: capaz de llegar a cualquier capital de Europa en minutos
 t=>{EU.go();hide();EU.s.background.set(0x02040a);EU.lay({ru:.35,by:.55,nato:.3,bord:.9},.7);pulse(0,53.9,27.56,t,0xff3a2a,1.2);const u=ease(clamp(t/3.4,0,1));EU.view(lerp(49.5,49.0,u),lerp(15,13,u),lerp(220,250,u),.42);return [[EU.s,EU.cam]];},
 // 7: perder Bielorrusia sería perder su escudo
 t=>{EU.go();hide();EU.s.background.set(0x02040a);EU.lay({ru:.5,by:.6,nato:.4,ua:.25,bord:.9},.75);SHD.visible=true;SHD.material.uniforms.t.value=t;SHD.material.uniforms.o.value=1;SHD.scale.set(14,6,11);SHD.material.uniforms.hit.value.set(9,9,9,1);
  const u=ease(clamp(t/3.4,0,1));const T=EU.xy(53.6,lerp(29,27,u),0);EU.cam.position.copy(EU.xy(55.2,lerp(48,45,u),0)).add(V3(0,lerp(55,62,u),0));EU.cam.lookAt(T);EU.cam.updateProjectionMatrix();return [[EU.s,EU.cam]];},
 // 8: pregunta final
 t=>{EU.go();hide();EU.s.background.set(0x02040a);EU.lay({ru:.3,by:.3,bord:.6},.35);EU.view(50,26,lerp(150,160,t/5),.5);return [[EU.s,EU.cam]];},
];
window.FASTS={5:1};
const TOPS={0:['BIELORRUSIA','LA PUERTA DE ENTRADA A MOSCÚ',.3],1:['1812','POR AQUÍ LLEGÓ NAPOLEÓN',.2],2:['1941','POR AQUÍ LLEGÓ HITLER',.2],3:['ARMAS NUCLEARES','RUSAS EN BIELORRUSIA DESDE 2023',.2],
 4:['SI LA ATACAN','RUSIA PUEDE USAR ARMAS NUCLEARES',.2],5:['ORESHNIK','SU MISIL MÁS NUEVO',.4],6:['CUALQUIER CAPITAL','DE EUROPA EN MINUTOS',.2],7:['SU ESCUDO','PERDER BIELORRUSIA ES PERDERLO',.2]};
const RANK={0:1,1:1,2:1,3:1,4:1,6:1,7:1};
function mtx(lat,lon,txt,sz,e,col,dy){if(e<=0)return '';const [x,y,z]=proj(EU.xy(lat,lon,0),EU.cam);if(z>1||x<40||x>1040||y<600||y>1700)return '';return `<text x="${x}" y="${y+(dy||0)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz}" fill="${col||'#fff'}" opacity="${clamp(e/.3,0,1)}" filter="url(#sh)" letter-spacing="2">${txt}</text>`;}
function dot(lat,lon,e,col){if(e<=0)return '';const [x,y]=proj(EU.xy(lat,lon,0),EU.cam);return `<circle cx="${x}" cy="${y}" r="11" fill="${col||'#fff'}" stroke="#000" stroke-width="3" opacity="${clamp(e/.2,0,1)}"/>`;}
function rankB(n,e){if(e<=0)return '';const k=1+.3*(1-eo(clamp(e/.35,0,1)));return `<g transform="translate(540,540) scale(${k})" opacity="${clamp(e/.2,0,1)}"><circle r="92" fill="#ffd21a" stroke="#000" stroke-width="6"/><text y="-30" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="#000">Nº</text><text y="56" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="110" fill="#000">${n}</text></g>`;}
// banderas en círculo para la pregunta final
function flagC(k,x,y,r){const id='fc'+k;let b='';const R2=r*2;
 if(k=='kz')b=`<rect x="${x-r}" y="${y-r}" width="${R2}" height="${R2}" fill="#00afca"/><circle cx="${x}" cy="${y-r*.1}" r="${r*.32}" fill="#fec50c"/><path d="M${x-r*.5},${y+r*.45} q${r*.5},${-r*.25} ${r},0" stroke="#fec50c" stroke-width="${r*.12}" fill="none"/>`;
 if(k=='abso')b=`<rect x="${x-r}" y="${y-r}" width="${R2}" height="${R2*.34}" fill="#fff"/><rect x="${x-r}" y="${y-r+R2*.33}" width="${R2}" height="${R2*.34}" fill="#0039a6"/><rect x="${x-r}" y="${y-r+R2*.66}" width="${R2}" height="${R2*.34}" fill="#d52b1e"/>`;
 if(k=='tj')b=`<rect x="${x-r}" y="${y-r}" width="${R2}" height="${R2*.3}" fill="#cc0000"/><rect x="${x-r}" y="${y-r+R2*.3}" width="${R2}" height="${R2*.4}" fill="#fff"/><rect x="${x-r}" y="${y-r+R2*.7}" width="${R2}" height="${R2*.3}" fill="#006600"/><path d="M${x-r*.3},${y+r*.08} L${x-r*.2},${y-r*.15} L${x-r*.08},${y+r*.02} L${x},${y-r*.2} L${x+r*.08},${y+r*.02} L${x+r*.2},${y-r*.15} L${x+r*.3},${y+r*.08}Z" fill="#f8c300"/>`;
 if(k=='kp')b=`<rect x="${x-r}" y="${y-r}" width="${R2}" height="${R2}" fill="#024fa2"/><rect x="${x-r}" y="${y-r*.62}" width="${R2}" height="${r*1.24}" fill="#fff"/><rect x="${x-r}" y="${y-r*.55}" width="${R2}" height="${r*1.1}" fill="#ed1c27"/><circle cx="${x-r*.25}" cy="${y}" r="${r*.36}" fill="#fff"/><circle cx="${x-r*.25}" cy="${y}" r="${r*.25}" fill="#ed1c27"/>`;
 if(k=='by')b=`<rect x="${x-r}" y="${y-r}" width="${R2}" height="${R2*.67}" fill="#cf101a"/><rect x="${x-r}" y="${y-r+R2*.67}" width="${R2}" height="${R2*.34}" fill="#007d2c"/><rect x="${x-r}" y="${y-r}" width="${r*.35}" height="${R2}" fill="#fff"/>`;
 return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${b}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="6"/>`;}
function question(lt){let o='';const L=[[5,'kz','KAZAJISTÁN'],[4,'abso','ABJASIA Y OSETIA'],[3,'tj','TAYIKISTÁN'],[2,'kp','COREA DEL NORTE'],[1,'by','BIELORRUSIA']];
 o+=topL('¿CUÁL DEFENDERÍA','RUSIA PRIMERO?',lt-.1,420);
 L.forEach(([n,k,nm],i)=>{const e=lt-.5-i*.25;if(e<=0)return;const y=720+i*200;const dx=(1-eo(clamp(e/.4,0,1)))*-300;const op=clamp(e/.25,0,1);
  o+=`<g opacity="${op}" transform="translate(${dx},0)"><rect x="150" y="${y-80}" width="780" height="160" rx="22" fill="rgba(0,0,0,.72)" stroke="#ffd21a" stroke-width="4"/><circle cx="235" cy="${y}" r="52" fill="#ffd21a" stroke="#000" stroke-width="4"/><text x="235" y="${y+24}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="70" fill="#000">${n}</text>`+flagC(k,370,y,58)+`<text x="460" y="${y+22}" font-family="Oswald" font-weight="700" font-size="60" fill="#fff">${nm}</text></g>`;});
 const e=lt-2.4;if(e>0)o+=chip(540,1760,'ESCRÍBELO EN LOS COMENTARIOS',e,'#ffd21a');return o;}
function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);if(RANK[i])o+=rankB(RANK[i],i==0?lt-.1:1);const m=(a,b,t,sz,e,c,dy)=>o+=mtx(a,b,t,sz,e,c,dy);
 if(i<=2||i==4||i==7){m(52.5,28.6,'BIELORRUSIA',i==0?60:48,lt-.4,'#fff',30);m(57.5,40,'RUSIA',70,lt-.3);m(49.0,31.5,'UCRANIA',44,lt-.5);m(52.0,19.5,'POLONIA',44,lt-.5);if(i==0||i==7){m(55.3,24.0,'LITUANIA',30,lt-.6);m(56.9,25.2,'LETONIA',30,lt-.6);}}
 if(i<=2){o+=dot(55.75,37.62,lt-.2,'#ff3a2a');m(55.75,37.62,'MOSCÚ',44,lt-.2,'#ff6a5a',-30);o+=dot(53.9,27.56,lt-.3);m(53.9,27.56,'MINSK',36,lt-.3,'#fff',-26);}
 if(i==0)o+=pathSVG(RT.road,clamp((lt-1.2)/1.6,0,1),'#ffd21a',8,null,true);
 if(i==1){o+=pathSVG(RT.nap,clamp((lt-.3)/2.6,0,1),'#4f8dff',12);m(48.85,2.35,'PARÍS',36,lt-.2,'#cfe0ff',50);const e=lt-2.4;if(e>0)o+=chip(540,1560,'600.000 SOLDADOS DE NAPOLEÓN',e,'#4f8dff');}
 if(i==2){o+=pathSVG(RT.nap,1,'#4f8dff',8,null,true).replace(/stroke-opacity=".25"/,'stroke-opacity=".1"');o+=pathSVG(RT.hit,clamp((lt-.3)/2.4,0,1),'#b9bec4',14);m(52.52,13.4,'BERLÍN',36,lt-.2,'#e8e8e8',52);const e=lt-2.3;if(e>0)o+=chip(540,1560,'1812 Y 1941: EL MISMO CAMINO',e,'#ffd21a');}
 if(i==3){m(52.3,28.0,'BIELORRUSIA',54,lt-.2,'#fff',40);const e=lt-2.2;if(e>0)o+=chip(540,1560,'ARMAS NUCLEARES TÁCTICAS RUSAS',e,'#ffd21a');}
 if(i==4){m(52.0,13.5,'OTAN',60,lt-.6,'#9fc4ff');const e=lt-2.6;if(e>0)o+=chip(540,1560,'TRATADO · DICIEMBRE 2024',e,'#46e0ff');}
 if(i==5){const e=lt-1.6;if(e>0)o+=chip(540,1560,'DESPLEGADO EN BIELORRUSIA',e,'#ff6a5a');}
 if(i==6){o+=dot(53.9,27.56,lt);CAP.forEach(([n,a,b],k)=>{const e=lt-.3-k*.22;o+=arcSVG(MIN,[a,b],clamp(e/.9,0,1),'#ff4a3a',8+k*.4,5);if(e>.9)m(a,b,n,32,e-.9,'#fff',k%2?-26:46);});m(57,40,'RUSIA',60,lt-.2);
  const e=lt-2.2;if(e>0)o+=chip(540,1560,'ALCANCE: TODA EUROPA',e,'#ff6a5a');}
 if(i==7){const e=lt-1.4;if(e>0)o+=chip(540,1560,'ENTRE LA OTAN Y MOSCÚ',e,'#46e0ff');}
 if(i==8)o+=question(lt);
 return o;}
