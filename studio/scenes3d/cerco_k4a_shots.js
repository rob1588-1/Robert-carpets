//CUTS=[0,9.3]
//PARTS=cerco_comun,corea_cuarto
// ===== LA MÁQUINA COMPLETA (1) · 0 el dinero robado son solo cifras hasta que se vuelve billetes · 1 once países siguen el rastro =====
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
ld('fl','banderas11.jpg');
function sm(x){x=clamp(x,0,1);return x*x*(3-2*x);}
function texF(w,h,fn){let c;const t=tex(w,h,(g)=>{c=g;fn(g,w,h);});document.fonts.load('700 64px Oswald').then(()=>{c.clearRect(0,0,w,h);fn(c,w,h);t.needsUpdate=true;});return t;}
CR.KB.visible=CR.mo.visible=false;
// ---- fajos de billetes
const billT=tex(1024,436,(g,w,h)=>{g.fillStyle='#a9bd98';g.fillRect(0,0,w,h);const r=rng(8);g.strokeStyle='#3f6b4a';g.lineWidth=10;g.strokeRect(22,22,w-44,h-44);g.lineWidth=3;g.strokeRect(40,40,w-80,h-80);
 for(let i=0;i<60;i++){g.strokeStyle=`rgba(50,98,66,${.10+r()*.12})`;g.lineWidth=2;g.beginPath();for(let x=44;x<w-44;x+=8)g.lineTo(x,h/2+Math.sin(x*.012+i*.21)*(30+i*2.4));g.stroke();}
 g.fillStyle='#8fa982';g.beginPath();g.ellipse(w/2,h/2,112,140,0,0,7);g.fill();g.strokeStyle='#3f6b4a';g.lineWidth=7;g.stroke();g.fillStyle='#35593f';g.textAlign='center';g.textBaseline='middle';g.font=`bold 190px ${sans}`;g.fillText('$',w/2,h/2+8);g.font=`bold 92px ${sans}`;for(const [x,y] of [[135,98],[w-135,98],[135,h-94],[w-135,h-94]])g.fillText('100',x,y);});
const edgT=tex(512,128,(g,w,h)=>{const r=rng(2);for(let y=0;y<h;y+=2){const c=168+r()*56;g.fillStyle=`rgb(${c*.93|0},${c|0},${c*.86|0})`;g.fillRect(0,y,w,2);}});
const fajoM=[edgT,edgT,billT,billT,edgT,edgT].map(t=>new THREE.MeshStandardMaterial({map:t,roughness:.82})),bandM=new THREE.MeshStandardMaterial({color:0xe9dfc8,roughness:.8});
function fajo(w){const G=new THREE.Group(),h=w*.19,d=w*.426;const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),fajoM),f=new THREE.Mesh(new THREE.BoxGeometry(w*.13,h*1.03,d*1.01),bandM);b.position.y=f.position.y=h/2;f.position.x=-w*.27;G.add(b,f);G.userData.h=h;return G;}
const FJ=[];[[-3.4,0],[-1.15,0],[1.15,0],[3.4,0],[-3.4,1],[-1.15,1],[1.15,1],[3.4,1],[-2.25,2],[1.2,2],[3.35,2]].forEach(([x,k],i)=>{const f=fajo(2.0),r=rng(i*31+7);r();f.rotation.y=(r()-.5)*.14;f.userData.p=V3(x+(r()-.5)*.1,k*.385,1.9);CR.s.add(f);FJ.push(f);});
const FL0=new THREE.PointLight(0xffe3b0,0,14,1.5);FL0.position.set(0,4.4,5.4);CR.s.add(FL0);
const DZ=['0','1','$','7','4','9','3','8'].map(c=>tex(64,64,(g,w,h)=>{g.font=`bold 54px ${mono}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(c,32,34);}));
// los cinco fajos de la izquierda (5 de 11, como 2.700 de 6.300 millones) quedan dentro de un bloque de hielo
const ICE=(()=>{const fr=tex(512,256,(g,w,h)=>{g.clearRect(0,0,w,h);const r=rng(5);for(let i=0;i<260;i++){const x=r()*w,y=r()*h,d=Math.min(x,w-x,y,h-y)/(h/2),n=3+r()*5|0;g.strokeStyle=`rgba(235,248,255,${(.55-.42*Math.min(1,d*1.5))*(.4+r()*.6)})`;g.lineWidth=1+r()*2.4;let a=r()*7,px=x,py=y;g.beginPath();g.moveTo(px,py);for(let k=0;k<n;k++){a+=(r()-.5)*1.2;px+=Math.cos(a)*16;py+=Math.sin(a)*16;g.lineTo(px,py);}g.stroke();}const e=g.createLinearGradient(0,0,0,h);e.addColorStop(0,'rgba(240,250,255,.55)');e.addColorStop(.2,'rgba(200,232,255,.06)');e.addColorStop(1,'rgba(190,226,255,.18)');g.fillStyle=e;g.fillRect(0,0,w,h);});
 const G=new THREE.Group(),b=new THREE.BoxGeometry(4.62,1.46,1.34);b.translate(0,.73,0);G.add(new THREE.Mesh(b,new THREE.MeshPhysicalMaterial({color:0x7fc8f2,transparent:true,opacity:.34,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.1,envMap:ENV,envMapIntensity:1.3,depthWrite:false})),new THREE.Mesh(b,new THREE.MeshBasicMaterial({map:fr,transparent:true,depthWrite:false,toneMapped:false,opacity:.85})));G.children.forEach((m,i)=>m.renderOrder=5+i);G.add(new THREE.LineSegments(new THREE.EdgesGeometry(b),new THREE.LineBasicMaterial({color:0xe6f6ff,transparent:true,opacity:.8})));G.position.set(-2.26,0,1.9);CR.s.add(G);const l=new THREE.PointLight(0x7cc4ff,0,9,1.6);l.position.set(-2.3,2.6,4.2);CR.s.add(l);G.userData.l=l;return G;})();
const HIE=[0,1,4,5,8],T1=5.35,T2=8.1;
const NB=Array.from({length:132},(_,i)=>{const r=rng(i*53+11);r();const m=new THREE.Sprite(new THREE.SpriteMaterial({map:DZ[i%8],transparent:true,blending:add,depthWrite:false,toneMapped:false}));m.userData=[r(),r(),r(),i%11];CR.s.add(m);return m;});
function pantalla(t){const g=CR.g,T=Math.ceil(t*30-.02)/30;g.fillStyle='#0a1420';g.fillRect(0,0,1600,900);for(let i=0;i<40;i++){const k=rng(i*71+9),v=40+k()*60;for(let j=0;j<16;j++){const y=((j*62+T*v+k()*900)%992)-40;CR.tx(String(k()*10|0),20+i*40.5,y,30,`rgba(255,196,80,${.07+.16*k()})`,mono);}}
 CR.rr(190,240,1220,400,26,'rgba(6,12,20,.92)');g.strokeStyle='#ffc24a';g.lineWidth=7;g.stroke();CR.tx('SALDO ROBADO',800,345,58,'#ffe2a8',sans,'center');g.font=`bold 122px ${mono}`;g.fillStyle='#fff';g.textAlign='center';g.fillText('$6.300.000.000',800,500);CR.tx('solo son cifras en una pantalla',800,590,42,'#9fb4cc',sans,'center');CR.st.needsUpdate=true;return 0;}
function cuarto(t){CR.go(0,()=>pantalla(t));CR.go(0,()=>0);const T0=2.3;
 FJ.forEach((f,i)=>{const e=t-T0-.35-i*.17,a=clamp(e/.42,0,1);f.visible=e>0;const p=f.userData.p;f.position.set(p.x,p.y+(1-a*a)*2.6,p.z);const c=HIE.includes(i)?0:clamp((t-T2-.05*i)/.45,0,1);f.scale.setScalar(Math.max(.001,1-c*c));});const ic=sm((t-T1)/.9);ICE.visible=ic>0;ICE.scale.set(1,Math.max(.01,ic),1);ICE.userData.l.intensity=16*ic;
 FL0.intensity=20*ease(clamp((t-T0)/1.2,0,1));
 NB.forEach(m=>{const [a,b,c,k]=m.userData;if(t>T2-.1){const e=(t-T2-.05*k-a*.3)/.95;m.visible=e>0&&e<1&&!HIE.includes(k);if(!m.visible)return;const q=FJ[k].userData.p;m.position.set(q.x+(b-.5)*1.6+e*e*(5+3*c),q.y+.35+e*(1.6+2.6*b),q.z+(c-.5)*.6);const z=.26+.14*c;m.scale.set(z,z,1);m.material.color.set(0xffc24a);m.material.opacity=Math.sin(e*3.14)*.95;return;}const e=t-T0+.55-k*.17-a*.55,u=clamp(e/1.0,0,1);m.visible=e>0&&u<1;if(!m.visible)return;const q=FJ[k].userData.p,x0=(b-.5)*6.6,y0=3.5+(c-.5)*1.6;m.position.set(lerp(x0,q.x+(b-.5)*1.5,u),lerp(y0,q.y+.35,u*u)+Math.sin(u*3.14)*1.0,lerp(-1.7,q.z,u));const z=.24+.12*c;m.scale.set(z,z,1);m.material.color.set(0xffc24a);m.material.opacity=Math.sin(u*3.14)*.95;});}
// ---- el corcho de la investigación
const CB=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x0a0705);s.add(new THREE.HemisphereLight(0xfff0dc,0x4a3626,.85));
 const k=new THREE.SpotLight(0xffe2b8,2600,90,.66,.75,1.7);k.position.set(-7,15,24);k.target.position.set(0,-.5,0);k.castShadow=true;k.shadow.mapSize.set(2048,2048);k.shadow.camera.near=8;k.shadow.camera.far=50;k.shadow.radius=5;k.shadow.bias=-.0006;s.add(k,k.target);
 const cork=tex(2048,1152,(g,w,h)=>{g.fillStyle='#b98a58';g.fillRect(0,0,w,h);const r=rng(17);for(let i=0;i<90000;i++){const q=1.5+r()*4.2,c=r();g.fillStyle=c<.45?`rgba(96,58,28,${.10+r()*.22})`:c<.85?`rgba(222,178,122,${.10+r()*.22})`:`rgba(52,30,14,${.15+r()*.25})`;g.beginPath();g.ellipse(r()*w,r()*h,q,q*(.5+r()*.5),r()*3,0,7);g.fill();}});
 const bd=new THREE.Mesh(new THREE.PlaneGeometry(44,24.75),new THREE.MeshStandardMaterial({map:cork,roughness:.95}));bd.receiveShadow=true;s.add(bd);
 const wm=new THREE.MeshStandardMaterial({color:0x4a2c17,roughness:.55});
 const pinM=new THREE.MeshPhysicalMaterial({color:0xc8141c,roughness:.25,clearcoat:.8,envMap:ENV,envMapIntensity:.5}),pinG=new THREE.SphereGeometry(.2,20,14);
 const pin=(x,y,z)=>{const m=new THREE.Mesh(pinG,pinM);m.position.set(x,y,z||.42);m.castShadow=true;s.add(m);return m;};
 const card=(x,y,w,h,mt,ro)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h,10,1),mt);const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.22*Math.pow(Math.abs(p.getX(i))/(w/2),2)*(p.getY(i)<0?1:.35));m.geometry.computeVertexNormals();m.position.set(x,y,.10);m.rotation.z=ro||0;m.castShadow=m.receiveShadow=true;s.add(m);return m;};
 const F=[],FM=Array.from({length:12},(_,i)=>new THREE.MeshStandardMaterial({roughness:.85,side:THREE.DoubleSide}));
 const nm=['EE. UU.','COREA DEL SUR','JAPÓN','REINO UNIDO','FRANCIA','ALEMANIA','ITALIA','CANADÁ','AUSTRALIA','N. ZELANDA','PAÍSES BAJOS'];
 const capM=nm.map(n=>new THREE.MeshStandardMaterial({roughness:.9,side:THREE.DoubleSide,map:texF(512,110,(g,w,h)=>{g.fillStyle='#f3ecdc';g.fillRect(0,0,w,h);g.fillStyle='#17202c';g.textAlign='center';g.textBaseline='middle';g.font='700 66px Oswald';g.fillText(n,w/2,h/2+5,w-30);})}));
 nm.forEach((n,i)=>{const x=-14.5+i*2.9,y=i%2?6.5:7.1,G=[card(x,y,2.45,1.75,FM[i]),card(x,y-1.28,2.45,.56,capM[i]),pin(x,y+.66)];F.push(G);});
 const paper=(w,h,fn)=>new THREE.MeshStandardMaterial({roughness:.9,side:THREE.DoubleSide,map:texF(w,h,(g,w,h)=>{g.fillStyle='#efe7d4';g.fillRect(0,0,w,h);fn(g,w,h);})});
 const rows=(g,w,y,n,sd)=>{const r=rng(sd);for(let i=0;i<n;i++){g.fillStyle='rgba(50,60,78,.55)';let x=46;while(x<w-90){const q=30+r()*90;g.fillRect(x,y+i*34,Math.min(q,w-46-x),11);x+=q+16;}}};
 const hd=(g,w,a,c)=>{g.fillStyle=c||'#16202e';g.fillRect(0,62,w,84);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='700 56px Oswald';g.fillText(a,w/2,108,w-30);};
 const coin=(g,x,y,q)=>{g.fillStyle='#d79a22';g.beginPath();g.arc(x,y,q,0,7);g.fill();g.strokeStyle='#8a5c0c';g.lineWidth=q*.12;g.stroke();g.fillStyle='#fff3cf';g.font=`bold ${q*1.2}px ${sans}`;g.textAlign='center';g.textBaseline='middle';g.fillText('$',x,y+q*.06);};
 const cta=(n,a,sd)=>paper(512,560,(g,w,h)=>{hd(g,w,'CUENTA '+n);coin(g,w/2,242,78);g.fillStyle='#8c1418';g.font='700 64px Oswald';g.fillText(a,w/2,372,w-40);rows(g,w,440,3,sd);});
 const C=[];const P=[[-14.6,-.4],[-10.3,-3.6],[-6.3,-.1],[-2.1,-3.8],[1.9,-.2]];
 const c0=paper(512,560,(g,w,h)=>{hd(g,w,'EL ROBO','#8c1418');g.fillStyle='#16202e';g.beginPath();g.roundRect(96,166,320,190,14);g.fill();g.fillStyle='#7fb3ff';g.fillRect(114,184,284,154);g.fillStyle='#16202e';g.font=`bold 120px ${mono}`;g.fillText('$$$',w/2,262);g.fillStyle='#39455a';g.beginPath();g.moveTo(56,392);g.lineTo(456,392);g.lineTo(416,360);g.lineTo(96,360);g.fill();rows(g,w,440,3,5);});
 P.forEach((p,i)=>C.push([card(p[0],p[1],3.5,3.83,i?cta(i,['DIVIDE','MUEVE','MEZCLA','ESCONDE'][i-1],i*9+3):c0),pin(p[0],p[1]+1.72)]));
 // la tarjeta grande: los intermediarios
 const big1=paper(900,900,(g,w,h)=>{g.fillStyle='#aeb9c6';g.fillRect(36,36,w-72,600);const sil=(x,y,k,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,72*k,92*k,0,0,7);g.fill();g.beginPath();g.moveTo(x-190*k,y+330*k);g.bezierCurveTo(x-190*k,y+130*k,x-70*k,y+120*k,x-34*k,y+70*k);g.lineTo(x+34*k,y+70*k);g.bezierCurveTo(x+70*k,y+120*k,x+190*k,y+130*k,x+190*k,y+330*k);g.fill();};g.save();g.beginPath();g.rect(36,36,w-72,600);g.clip();sil(w*.27,300,1.12,'#38424f');sil(w*.73,300,1.12,'#38424f');sil(w*.5,262,1.35,'#1a212b');g.restore();
  g.fillStyle='#8c1418';g.textAlign='center';g.textBaseline='middle';g.font='700 112px Oswald';g.fillText('INTERMEDIARIOS',w/2,724,w-70);g.fillStyle='#16202e';g.font='700 62px Oswald';g.fillText('CAMBIAN LAS CIFRAS',w/2,826,w-70);});
 C.push([card(7.3,-1.9,6.0,6.0,big1),pin(7.3,.75)]);const cf=card(9.2,-.30,1.7,1.28,FM[11]);cf.position.z=.34;
 const cash=new THREE.Group();[[0,0,.0],[.25,.95,.10],[-.15,-.95,-.08]].forEach(q=>{const f=fajo(3.5);f.rotation.set(Math.PI/2,0,0);const H1=new THREE.Group();H1.add(f);H1.position.set(q[0],q[1]*1.02,0);H1.rotation.z=q[2];H1.children[0].children.forEach(m=>{m.castShadow=true;});cash.add(H1);});cash.position.set(14.2,-1.9,.12);s.add(cash);const pc=pin(14.2,.25,1.0);
 // hilo rojo de alfiler en alfiler
 const N=[...P.map(p=>V3(p[0],p[1]+1.72,.52)),V3(7.3,.75,.52),V3(14.2,.25,1.0)],rm=new THREE.MeshStandardMaterial({color:0xd01018,roughness:.7,emissive:0x50060a});
 const TH=N.slice(1).map((b,i)=>{const a=N[i],m=V3(0,0,0).addVectors(a,b).multiplyScalar(.5);m.y-=.38;m.z+=.1;const c=new THREE.QuadraticBezierCurve3(a,m,b),g=new THREE.TubeGeometry(c,40,.06,8);const o=new THREE.Mesh(g,rm);o.castShadow=true;s.add(o);return o;});
 const cam=new THREE.PerspectiveCamera(40,W/H,.5,200);
 return {s,cam,go(t){if(TX.fl&&!FM[0].map)FM.forEach((m,i)=>{const q=TX.fl.clone();q.repeat.set(.25,1/3);q.offset.set(i%4*.25,1-(Math.floor(i/4)+1)/3);q.needsUpdate=true;m.map=q;m.needsUpdate=true;});
  F.forEach((G,i)=>{const e=t+.15-i*.11,a=eo(clamp(e/.3,0,1));G.forEach((m,j)=>{m.visible=e>0;m.position.z=(j==2?.42:.10)+(1-a)*3;});});
  const u=clamp((t-.9)/3.3,0,1)*6;TH.forEach((o,i)=>{const e=clamp(u-i,0,1);o.visible=e>.001;o.geometry.setDrawRange(0,Math.floor(40*e)*48);});
  const on=(G,i)=>{const e=i==0?9:(u-(i-1))*.55-.18,a=eo(clamp(e/.3,0,1));G.forEach((m,j)=>{m.visible=e>0;m.position.z=(j==1?.42:.10)+(1-a)*2.4;});};
  C.forEach(on);cf.visible=C[5][0].visible;cf.position.z=C[5][0].position.z+.26;const e=u-5.3;cash.visible=pc.visible=e>0;cash.position.z=.12+(1-eo(clamp(e/.5,0,1)))*2.4;pc.position.z=cash.position.z+.9;}};})();
const tz=(x,r)=>{r=r||.28;x=clamp(x,0,1);const v=1/(1-r);return x<r?v*x*x/(2*r):x>1-r?1-v*(1-x)*(1-x)/(2*r):v*(x-r/2);};
function look(c,a,b,f){c.position.copy(a);c.lookAt(b);c.fov=f||40;c.updateProjectionMatrix();c.updateMatrixWorld();}
const SHOTS=[
 t=>{cuarto(t);const u=tz(t/9.3);look(CR.cam,V3(lerp(-.25,.15,u),lerp(4.85,4.8,u),lerp(10.5,10.15,u)),V3(0,1.75,0),40);return [[CR.s,CR.cam]];},
 t=>{CB.go(t);const u=tz(t/6.2);look(CB.cam,V3(lerp(-.5,.5,u),lerp(-.1,-.3,u),lerp(27.2,26.0,u)),V3(0,lerp(-.1,-.3,u),0),40);return [[CB.s,CB.cam]];},
];
function labels(i,t){let o='';
 if(i==0)o+=big('EL DINERO ROBADO NO SIRVE DE NADA…',960,985,t<2.9?t-.3:0,88)+big('…HASTA QUE SE CONVIERTE EN BILLETES',960,985,t>=3.0&&t<5.0?t-3.0:0,88,'#ffd21a')+big('YA CONGELARON MÁS DE LA TERCERA PARTE',960,985,t>=5.4&&t<7.9?t-5.4:0,84,'#bfe8ff')+big('¿Y EL RESTO?',960,985,t-8.05,120,'#ffd21a');
 if(i==1)o+=big('11 PAÍSES SIGUIERON EL RASTRO',960,985,t<3.3?t-.3:0,96)+(t>3.4?big('INTERMEDIARIOS CHINOS LO CAMBIABAN',960,965,t-3.4,88,'#ffd21a')+txt('EN ROBOS ANTERIORES · INFORME DE LOS ONCE PAÍSES',960,1032,38,'#fff',fade(t-4.0)):'');
 return o;}
