//CUTS=[0,3.4,7.0,10.6,14.2,17.8,21.4,24.8,28.4]
// ===== Los 5 países que Rusia protege · PARTE 2: Nº3 Tayikistán (base 201, frontera afgana) y Nº2 Corea del Norte (pacto 2024, veto) =====
['bord','ru','cn','kp','west'].forEach(k=>ld('ko_'+k,'crw_d_ko_'+k+'.png'));ld('ko_day','crd_ko_day.jpg');
['bord','ru','cn','kp'].forEach(k=>ld('w_'+k,'crw_'+k+'.png'));ld('w_day','crw_day.jpg');ld('rp_af','rp_afr.png');
// bandera rusa 3D que ondea
const ruFlagT=tex(380,200,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h/3);g.fillStyle='#0039a6';g.fillRect(0,h/3,w,h/3+1);g.fillStyle='#d52b1e';g.fillRect(0,2*h/3,w,h/3+1);});
function mkRuFlag(w){const G=new THREE.Group();const f=mkFlag(w);f.material=new THREE.MeshStandardMaterial({map:ruFlagT,side:THREE.DoubleSide,roughness:.8});f.position.y=w*1.6;G.add(f);
 G.add(cyl(w*.025,w*.03,w*2,new THREE.MeshStandardMaterial({color:0xd0d4d8,metalness:.7,roughness:.3}),0,w,0));G.userData.f=f;return G;}
// capa Afganistán en MR
{const k='af';const mt=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,toneMapped:false});const p=new THREE.Mesh(MR.LY.ru.p.geometry,mt);p.rotation.x=-Math.PI/2;p.position.y=.055;p.renderOrder=55;MR.s.add(p);MR.LY.af={k,mt,p};
 const g0=MR.go;MR.go=function(){g0();if(!mt.map&&TX.rp_af){mt.map=TX.rp_af;mt.needsUpdate=true;}};}
const FLG=mkRuFlag(1.1);FLG.visible=false;MR.s.add(FLG);
// frontera Tayikistán–Afganistán (este → oeste)
const TJAF=[[37.23,74.89],[37.36,74.73],[37.4,74.44],[37.37,74.2],[37.28,73.95],[37.26,73.63],[37.38,73.73],[37.44,73.63],[37.46,73.38],[37.17,72.76],[36.9,72.15],[36.68,71.73],[36.85,71.53],[37.27,71.46],[37.8,71.55],[37.93,71.55],[37.9,71.32],[38.17,71.33],[38.46,70.88],[38.19,70.52],[37.94,70.24],[37.77,70.26],[37.54,70.12],[37.6,69.94],[37.55,69.49],[37.29,69.43],[37.12,69.3],[37.27,69.05],[37.33,68.88],[37.27,68.82],[37.26,68.67],[37.14,68.39],[37.01,68.26],[36.97,67.96],[37.17,67.76]];
// muro de luz sobre la frontera (cinta vertical)
const WALL=(()=>{const P=TJAF.slice().reverse().map(([a,b])=>MR.xy(a,b,0));const pos=[],uv=[],idx=[];let acc=0;const L=[0];for(let i=1;i<P.length;i++){acc+=P[i].distanceTo(P[i-1]);L.push(acc);}
 P.forEach((q,i)=>{pos.push(q.x,0,q.z,q.x,1.4,q.z);uv.push(L[i]/acc,0,L[i]/acc,1);if(i){const a=(i-1)*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);
 const wt=tex(16,256,(c,w,h)=>{const gr=c.createLinearGradient(0,h,0,0);gr.addColorStop(0,'rgba(120,230,255,1)');gr.addColorStop(.35,'rgba(70,200,255,.55)');gr.addColorStop(1,'rgba(40,160,255,0)');c.fillStyle=gr;c.fillRect(0,0,w,h);for(let y=0;y<h;y+=22){c.fillStyle='rgba(200,250,255,.35)';c.fillRect(0,y,w,3);}});
 const m=new THREE.MeshBasicMaterial({map:wt,transparent:true,depthWrite:false,blending:add,side:THREE.DoubleSide,toneMapped:false});
 const w=new THREE.Mesh(g,m);w.renderOrder=200;MR.s.add(w);w.visible=false;const NI=idx.length;w.userData.set=(p,t)=>{g.setDrawRange(0,Math.max(0,Math.floor(p*NI/6)*6));wt.offset.y=-t*.3;wt.wrapT=THREE.RepeatWrapping;};return w;})();

// ---------- mapa Corea / Japón (lon 117..147, lat 46..28) ----------
function flatMap(key,L0,L1,A0,A1,Wm,imgW,imgH,keys){const s=new THREE.Scene();s.background=new THREE.Color(0x02040a);lights(s);
 const Hm=Wm*imgH/imgW;const my=l=>Math.log(Math.tan((90+l)*Math.PI/360));const m0=my(A1),m1=my(A0);
 const xy=(lat,lon,h)=>V3((lon-L0)/(L1-L0)*Wm-Wm/2,h||0,-((my(lat)-m0)/(m1-m0)*Hm-Hm/2));
 const mk=(k,y)=>{const mt=new THREE.MeshBasicMaterial({transparent:k!='day',opacity:k=='day'?1:0,depthWrite:false,toneMapped:false});const p=new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),mt);p.rotation.x=-Math.PI/2;p.position.y=y;p.renderOrder=Math.round(y*1000);s.add(p);return {k,mt,p};};
 const base=mk('day',0);base.mt.color=new THREE.Color(.82,.86,.92);const LY={};keys.forEach((k,i)=>LY[k]=mk(k,.01+i*.004));
 const cam=new THREE.PerspectiveCamera(38,W/H,.1,4000);
 return {s,cam,xy,LY,base,lay(o,dim){base.mt.color.setScalar(dim??.86);Object.values(LY).forEach(l=>l.mt.opacity=0);for(const k in o)LY[k].mt.opacity=o[k]*(k=='bord'?1:.62);},
  view(lat,lon,h,back){const T=xy(lat,lon,0);cam.position.copy(T).add(V3(0,h,h*back));cam.lookAt(T);cam.updateProjectionMatrix();},
  go(){if(!base.mt.map&&TX[key+'_day']){base.mt.map=TX[key+'_day'];base.mt.needsUpdate=true;for(const k in LY){LY[k].mt.map=TX[key+'_'+k];LY[k].mt.needsUpdate=true;}}}};}
const KM=flatMap('ko',117,147,46,28,150,3400,2577,['ru','cn','west','kp','bord']);
const WM=flatMap('w',0,305,75,-15,600,8192,3528,['ru','cn','kp','bord']);
// escudo sobre Corea del Norte
const SHD=(()=>{const g=new THREE.SphereGeometry(1,64,32,0,Math.PI*2,0,Math.PI/2);const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:add,side:THREE.DoubleSide,uniforms:{t:{value:0},o:{value:0},hit:{value:new THREE.Vector4(0,0,0,0)}},
  vertexShader:'varying vec3 vN,vV,vP;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:`varying vec3 vN,vV,vP;uniform float t,o;uniform vec4 hit;void main(){float f=pow(1.-abs(dot(vN,vV)),2.2);
   vec2 h=vec2(atan(vP.z,vP.x)*6.,vP.y*10.);vec2 q=abs(fract(h+vec2(0.,t*.3))-.5);float hx=smoothstep(.44,.5,max(q.x,q.y));
   float d=distance(vP,hit.xyz);float r=smoothstep(.12,0.,abs(d-hit.w*.9))*(1.-hit.w)*3.;
   float a=(f*.9+hx*.18+.06+r)*o;gl_FragColor=vec4(vec3(.3,.75,1.)*(1.+r),a);}`});
 const d=new THREE.Mesh(g,m);d.renderOrder=300;KM.s.add(d);const C=KM.xy(40.2,127.1,0);d.position.copy(C);d.scale.set(7.2,4.2,6.2);return d;})();
// misiles de ataque que chocan contra el escudo
const ATK=[0,1,2,3].map(()=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xff4030,blending:add,transparent:true,depthWrite:false,toneMapped:false}));sp.visible=false;KM.s.add(sp);return sp;});
const BOOM=[0,1,2,3].map(()=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xffb060,blending:add,transparent:true,depthWrite:false,toneMapped:false}));sp.visible=false;KM.s.add(sp);return sp;});
const ATKP=[[[36.0,132.5],[39.4,130.0]],[[35.2,124.2],[38.3,124.9]],[[37.0,135.0],[40.8,130.6]],[[34.4,128.6],[38.2,128.0]]];
function attack(t){let hitV=null;ATKP.forEach(([a,b],k)=>{const s0=k*.45;const u=clamp((t-s0)/1.1,0,1);const A=KM.xy(a[0],a[1],1.2),B=KM.xy(b[0],b[1],2.2);const sp=ATK[k],bm=BOOM[k];
  sp.visible=u>0&&u<1;sp.position.lerpVectors(A,B,u);sp.scale.setScalar(1.4);const hb=t-s0-1.1;bm.visible=hb>0&&hb<.6;if(bm.visible){bm.position.copy(B);const z=1+hb*8;bm.scale.set(z,z,1);bm.material.opacity=1-hb/.6;
  if(!hitV){const l=B.clone().sub(SHD.position);l.x/=SHD.scale.x;l.y/=SHD.scale.y;l.z/=SHD.scale.z;hitV=new THREE.Vector4(l.x,l.y,l.z,hb/.6);}}});
 SHD.material.uniforms.hit.value.copy(hitV||new THREE.Vector4(9,9,9,1));}
function hideK(){ATK.concat(BOOM).forEach(s=>s.visible=false);}

const SHOTS=[
 // 0: Nº3 Tayikistán
 t=>{MR.go();MR.hideAll();WALL.visible=false;FLG.visible=false;MR.lay({ru:.35,kz:.15,tj:.55*clamp(t/.6,0,1),bord:.9});const u=ease(clamp(t/3.2,0,1));MR.view(lerp(46,38.2,u),lerp(66,70.5,u),lerp(120,62,u),.6);return [[MR.s,MR.cam]];},
 // 1: base 201, la mayor fuera de Rusia (Dusambé, Bokhtar, Kulob)
 t=>{MR.go();MR.hideAll();WALL.visible=false;MR.lay({ru:.3,tj:.45,bord:.9});MR.pulse(0,38.56,68.77,t,0xff3a2a,.5);MR.pulse(1,37.84,68.78,t+.3,0xff3a2a,.35);MR.pulse(2,37.91,69.78,t+.6,0xff3a2a,.35);
  FLG.visible=true;FLG.position.copy(MR.xy(38.56,68.77,0));const a=eo(clamp((t-.3)/.8,0,1));FLG.scale.set(1,a,1);waveFlag(FLG.userData.f,t);FLG.rotation.y=-.5;
  MR.view(lerp(37.7,37.75,t/3.6),lerp(69.1,69.2,t/3.6),lerp(26,22,ease(t/3.6)),.8);return [[MR.s,MR.cam]];},
 // 2: unos 7.000 soldados
 t=>{MR.go();MR.hideAll();MR.lay({ru:.3,tj:.45,bord:.9});FLG.visible=true;FLG.scale.set(1,1,1);waveFlag(FLG.userData.f,t+4);MR.troops(MR.xy(38.2,68.75,0),t,.1,36,.5,9);MR.pulse(0,38.56,68.77,t,0xff3a2a,.5);
  MR.view(37.9,68.8,lerp(22,20,t/3.6),.8);return [[MR.s,MR.cam]];},
 // 3: vigilan la frontera con Afganistán (muro de luz que se dibuja)
 t=>{MR.go();MR.hideAll();FLG.visible=false;MR.lay({ru:.3,tj:.45,af:.45*clamp(t/.6,0,1),bord:.9});WALL.visible=true;WALL.userData.set(clamp((t-.5)/2.4,0,1),t);
  const u=ease(clamp(t/3.6,0,1));MR.view(lerp(36.4,36.0,u),lerp(70.6,71.0,u),lerp(52,48,u),.7);return [[MR.s,MR.cam]];},
 // 4: para que el caos de los talibanes no llegue a Asia Central
 t=>{MR.go();MR.hideAll();MR.lay({ru:.3,tj:.45,af:.45,kz:.2,bord:.9});WALL.visible=true;WALL.userData.set(1,t);
  MR.pulse(0,34.53,69.17,t,0xff3a2a,.9);MR.pulse(1,36.73,68.86,t+.4,0xff3a2a,.7);MR.view(lerp(37.6,38.4,t/3.6),lerp(68.5,68.2,t/3.6),lerp(78,92,ease(t/3.6)),.6);return [[MR.s,MR.cam]];},
 // 5: Nº2 Corea del Norte — pacto de 2024 Moscú–Pionyang
 t=>{WM.go();WM.lay({ru:.32,kp:.7*clamp((t-.8)/.6,0,1),cn:.2,bord:.9},.8);const u=ease(clamp((t-.3)/2.8,0,1));WM.view(lerp(50,40,u),lerp(40,122,u),lerp(150,170,u),.55);return [[WM.s,WM.cam]];},
 // 6: si alguien ataca a Corea del Norte, Rusia ayuda de inmediato (escudo)
 t=>{KM.go();KM.lay({ru:.45,cn:.2,west:.15,kp:.65,bord:.9},.8);SHD.material.uniforms.t.value=t;SHD.material.uniforms.o.value=eo(clamp((t-.2)/.7,0,1));const k=eo(clamp((t-.2)/.7,0,1));SHD.scale.set(7.2,4.2*k,6.2);
  hideK();attack(t-1.0);const u=ease(clamp(t/3.6,0,1));KM.view(lerp(40.4,39.9,u),lerp(127.6,128.0,u),lerp(70,64,u),.55);return [[KM.s,KM.cam]];},
 // 7: veto en la ONU
 t=>{KM.go();KM.lay({ru:.45,cn:.2,west:.15,kp:.65,bord:.9},.45);hideK();SHD.material.uniforms.t.value=t;SHD.material.uniforms.o.value=.8;SHD.scale.set(7.2,4.2,6.2);SHD.material.uniforms.hit.value.set(9,9,9,1);
  KM.view(lerp(40.6,40.4,t/3.6),lerp(127.4,127.6,t/3.6),lerp(74,70,t/3.6),.5);return [[KM.s,KM.cam]];},
];
window.FASTS={};
const TOPS={0:['TAYIKISTÁN','LA FRONTERA SUR DE RUSIA',.3],1:['BASE 201','LA MAYOR BASE RUSA FUERA DE RUSIA',.2],2:['UNOS 7.000 SOLDADOS','RUSOS EN TAYIKISTÁN',.2],3:['FRONTERA CON AFGANISTÁN','1.350 KM DE FRONTERA',.2],
 4:['ASIA CENTRAL','LOS TALIBANES NO DEBEN PASAR',.2],5:['COREA DEL NORTE','JUNIO 2024: PACTO CON MOSCÚ',.3],6:['SI LA ATACAN','RUSIA DEBE AYUDARLA DE INMEDIATO',.2],7:['VETO EN LA ONU','RUSIA BLOQUEA NUEVAS SANCIONES',.2]};
const RANK={0:3,1:3,2:3,3:3,4:3,5:2,6:2,7:2};
function mtx(S,lat,lon,txt,sz,e,col,dy){if(e<=0)return '';const [x,y,z]=proj(S.xy(lat,lon,0),S.cam);if(z>1||x<40||x>1040||y<600||y>1700)return '';return `<text x="${x}" y="${y+(dy||0)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz}" fill="${col||'#fff'}" opacity="${clamp(e/.3,0,1)}" filter="url(#sh)" letter-spacing="2">${txt}</text>`;}
function rankB(n,e){if(e<=0)return '';const k=1+.3*(1-eo(clamp(e/.35,0,1)));return `<g transform="translate(540,540) scale(${k})" opacity="${clamp(e/.2,0,1)}"><circle r="92" fill="#ffd21a" stroke="#000" stroke-width="6"/><text y="-30" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="#000">Nº</text><text y="56" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="110" fill="#000">${n}</text></g>`;}
function arcSVG(S,a,b,prog,col,h,wd){if(prog<=0)return '';const A=S.xy(a[0],a[1],0),B=S.xy(b[0],b[1],0);const P=[];for(let i=0;i<=60*prog;i++){const u=i/60;const q=A.clone().lerp(B,u);q.y+=Math.sin(u*Math.PI)*h;P.push(proj(q,S.cam));}
 if(P.length<2)return '';const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');const e=P[P.length-1];return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd*2.4}" stroke-opacity=".25" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"/><circle cx="${e[0]}" cy="${e[1]}" r="${wd*1.6}" fill="#fff"/>`;}
function council(lt){if(lt<.4)return '';const N=15;let o='';const cx=540,cy=1480,R=280;const ord=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14];const RU=7,CN=8;
 o+=`<rect x="${cx-R-70}" y="${cy-R-90}" width="${2*R+140}" height="${R+190}" rx="24" fill="rgba(0,0,0,.72)" stroke="#9fd0ff" stroke-width="3" opacity="${clamp((lt-.4)/.3,0,1)}"/>`;
 o+=`<text x="${cx}" y="${cy-R-38}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#fff" opacity="${clamp((lt-.4)/.3,0,1)}">CONSEJO DE SEGURIDAD · 15 PAÍSES</text>`;
 for(let i=0;i<N;i++){const a=Math.PI+i/(N-1)*Math.PI;const x=cx+Math.cos(a)*R*.85,y=cy+Math.sin(a)*R*.85+40;const e=lt-.7-i*.06;if(e<=0)continue;const veto=i==RU||i==CN;const col=veto?'#ff3a2a':'#3ad66a';
  o+=`<g opacity="${clamp(e/.2,0,1)}"><circle cx="${x}" cy="${y}" r="30" fill="${col}" stroke="#000" stroke-width="4"/>`+(veto?`<path d="M${x-12} ${y-12} L${x+12} ${y+12} M${x+12} ${y-12} L${x-12} ${y+12}" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`:`<path d="M${x-13} ${y} L${x-4} ${y+10} L${x+14} ${y-11}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`)+`</g>`;}
 const e2=lt-2.0;if(e2>0){o+=`<text x="${cx-150}" y="${cy+95}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#3ad66a" opacity="${clamp(e2/.3,0,1)}">13 SÍ</text><text x="${cx+150}" y="${cy+95}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#ff3a2a" opacity="${clamp(e2/.3,0,1)}">2 VETOS</text>`;
  o+=`<text x="${cx}" y="${cy+5}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="#fff" opacity="${clamp(e2/.3,0,1)}">RUSIA Y CHINA</text>`;}
 const e3=lt-2.6;if(e3>0){const k=1+.25*(1-eo(clamp(e3/.3,0,1)));o+=`<g transform="translate(540,880) scale(${k})" opacity="${clamp(e3/.2,0,1)}"><rect x="-260" y="-80" width="520" height="140" rx="16" fill="rgba(0,0,0,.8)" stroke="#ff3a2a" stroke-width="7"/><text y="40" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="104" fill="#ff3a2a" letter-spacing="6">SANCIONES</text><line x1="-230" y1="5" x2="230" y2="5" stroke="#ff3a2a" stroke-width="12"/></g>`;}
 return o;}
function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);if(RANK[i])o+=rankB(RANK[i],i==0||i==5?lt-.1:1);
 const S=i<=4?MR:i==5?WM:KM;const m=(a,b,t,sz,e,c,dy)=>o+=mtx(S,a,b,t,sz,e,c,dy);
 if(i==0){m(38.7,71.0,'TAYIKISTÁN',64,lt-.4);m(41.5,64.0,'UZBEKISTÁN',40,lt-.5);m(41.6,74.6,'KIRGUISTÁN',36,lt-.5);m(34.3,66.0,'AFGANISTÁN',48,lt-.6);m(47.5,67,'KAZAJISTÁN',48,lt-.4);m(40,79,'CHINA',48,lt-.6);}
 if(i==1||i==2){const c=MR.cam;const [x,y]=proj(MR.xy(38.56,68.77,0),c);if(i==1)o+=tag(x,y,'DUSAMBÉ',lt-.6,220,-60,'#ff6a5a');else{m(38.56,68.77,'DUSAMBÉ',40,lt,'#fff',70);}
  if(i==1){const [x2,y2]=proj(MR.xy(37.84,68.78,0),c);o+=tag(x2,y2,'BOKHTAR',lt-1.2,-60,240,'#ff6a5a');const [x3,y3]=proj(MR.xy(37.91,69.78,0),c);o+=tag(x3,y3,'KULOB',lt-1.6,60,280,'#ff6a5a');}
  if(i==2){const e=lt-1.2;if(e>0)o+=chip(540,1560,'TANQUES · ARTILLERÍA · HELICÓPTEROS',e,'#ffd21a');}}
 if(i==3){m(38.6,69.6,'TAYIKISTÁN',54,lt-.3);m(35.6,69.6,'AFGANISTÁN',54,lt-.5);m(37.2,71.7,'RÍO PANJ',30,lt-1.6,'#bfe6ff',-30);const e=lt-2.6;if(e>0)o+=chip(540,1560,'LA BASE 201 RESPALDA LA FRONTERA',e,'#46e0ff');}
 if(i==4){m(39.0,71.0,'TAYIKISTÁN',44,lt-.2);m(33.9,66.5,'AFGANISTÁN',56,lt-.2);m(41.0,63.5,'UZBEKISTÁN',40,lt-.3);m(39.0,59.0,'TURKMENISTÁN',40,lt-.3);m(41.7,74.6,'KIRGUISTÁN',34,lt-.3);
  m(34.53,69.17,'KABUL',36,lt-.5,'#ff8a7a',60);const e=lt-1.4;if(e>0)o+=chip(540,1560,'DESDE 2021: AFGANISTÁN EN MANOS TALIBANES',e,'#ff6a5a');}
 if(i==5){const MO=[55.75,37.62],PY=[39.03,125.75];m(60,90,'RUSIA',90,lt-.2);m(35,103,'CHINA',60,lt-.4);m(55.75,37.62,'MOSCÚ',40,lt-.3,'#ffd21a',-34);
  o+=arcSVG(WM,MO,PY,ease(clamp((lt-.3)/2.8,0,1)),'#ffd21a',14,7);if(lt>2.2)m(39.03,125.75,'PIONYANG',40,lt-2.2,'#ffd21a',60);const e=lt-2.4;if(e>0)o+=chip(540,1560,'TRATADO DE DEFENSA MUTUA',e,'#ffd21a');}
 if(i==6||i==7){if(i==6)m(40.4,127.0,'COREA DEL NORTE',50,lt-.3,'#fff',-10);if(i==6){m(36.2,127.9,'COREA DEL SUR',40,lt-.4);m(44.2,133.0,'RUSIA',56,lt-.4);m(43.5,124.0,'CHINA',50,lt-.4);m(36.5,138.5,'JAPÓN',46,lt-.4);}
  if(i==6){ATKP.forEach(([a,b],k)=>{const u=clamp((lt-1.0-k*.45)/1.1,0,1);if(u<=0||lt-1.0-k*.45>1.5)return;const A=KM.xy(a[0],a[1],1.2),B=KM.xy(b[0],b[1],2.2);const P=[];for(let q=0;q<=20;q++){const v=Math.max(0,u-.35)+q/20*Math.min(u,.35);P.push(proj(A.clone().lerp(B,v),KM.cam));}
   const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');o+=`<path d="${d}" fill="none" stroke="#ff3a2a" stroke-width="10" stroke-linecap="round" opacity=".9"/>`;});
  const e=lt-2.6;if(e>0)o+=chip(540,1560,'ARTÍCULO 4 · AYUDA MILITAR INMEDIATA',e,'#46e0ff');}
  if(i==7){o+=council(lt);const e=lt-2.0;if(e>0)o+=chip(540,1760,'MAYO 2022',e,'#ffd21a');}}
 return o;}
