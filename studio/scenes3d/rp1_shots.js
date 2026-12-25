//CUTS=[0,3.6,7.2,10.6,13.6,17.4,20.4,24.4,28.4]
// ===== Los 5 países que Rusia protege · PARTE 1: Siria (gancho), Nº5 Kazajistán, Nº4 Abjasia y Osetia del Sur =====
['day','bord','ru','sy','kz','ge','abso','tj','by','ua','am','az'].forEach(k=>ld('rp_'+k,k=='day'?'rp_day.jpg':'rp_'+k+'.png'));
// ---------- avión de transporte Il-76 (visto desde arriba / tres cuartos) ----------
function mkIl76(){const G=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:0x9aa1a6,roughness:.55,metalness:.35,envMap:ENV,envMapIntensity:.6});const dk=new THREE.MeshStandardMaterial({color:0x2c3136,roughness:.4,metalness:.5});const gl=new THREE.MeshStandardMaterial({color:0x10161c,roughness:.15,metalness:.8});
 const pr=[];const L=46;const R=3.4;for(let i=0;i<=40;i++){const u=i/40;let r=R;if(u<.12)r=R*Math.sqrt(u/.12)*.98+.02;if(u>.72)r=R*(1-(u-.72)/.28*.82);pr.push(new THREE.Vector2(r,u*L));}
 const f=new THREE.Mesh(new THREE.LatheGeometry(pr,28),m);f.rotation.z=Math.PI/2;f.position.x=L/2;f.scale.set(1,1,.92);G.add(f);// fuselaje: morro en +x
 // cola que sube
 f.geometry.translate(0,0,0);const tp=f.geometry.attributes.position;for(let i=0;i<tp.count;i++){const yy=tp.getY(i);const u=yy/L;if(u<.3){tp.setX(i,tp.getX(i));}}
 const tailUp=new THREE.Mesh(new THREE.CylinderGeometry(.6,2.6,13,20),m);tailUp.rotation.z=Math.PI/2+.12;tailUp.position.set(-L/2+5.5,1.2,0);G.add(tailUp);
 const nose=new THREE.Mesh(new THREE.SphereGeometry(1.3,16,12,0,Math.PI*2,0,Math.PI/2),gl);nose.rotation.z=-Math.PI/2;nose.position.set(L/2-1.2,-1.4,0);G.add(nose);// cristal del navegante
 const ck=new THREE.Mesh(new THREE.BoxGeometry(3.2,.9,3.6),gl);ck.position.set(L/2-5.2,2.6,0);G.add(ck);
 // ala alta en flecha con caída
 const sh=new THREE.Shape();sh.moveTo(4,0);sh.lineTo(-4,25);sh.lineTo(-7.5,25);sh.lineTo(-6,0);sh.lineTo(-7.5,-25);sh.lineTo(-4,-25);sh.closePath();
 const wg=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.55,bevelEnabled:false}),m);wg.rotation.x=-Math.PI/2;wg.position.set(2,3.0,0);G.add(wg);
 // 4 motores
 [[-1.5,8.5],[-3.2,16],[-1.5,-8.5],[-3.2,-16]].forEach(([x,z])=>{const n=new THREE.Mesh(new THREE.CylinderGeometry(1.05,.85,5.2,16),m);n.rotation.z=Math.PI/2;n.position.set(x+2.6,1.6,z);G.add(n);const ii=new THREE.Mesh(new THREE.CircleGeometry(.85,16),dk);ii.rotation.y=Math.PI/2;ii.position.set(x+5.25,1.6,z);G.add(ii);const py=box(2.5,1.2,.3,m,x+1.8,2.5,z);G.add(py);});
 // cola en T
 const fs=new THREE.Shape();fs.moveTo(0,0);fs.lineTo(8,0);fs.lineTo(3.2,9.5);fs.lineTo(.6,9.5);fs.closePath();const fin=new THREE.Mesh(new THREE.ExtrudeGeometry(fs,{depth:.4,bevelEnabled:false}),m);fin.position.set(-L/2+.4,2.8,-.2);G.add(fin);
 const hs=new THREE.Shape();hs.moveTo(0,0);hs.lineTo(-3.5,8.5);hs.lineTo(-6,8.5);hs.lineTo(-5,0);hs.lineTo(-6,-8.5);hs.lineTo(-3.5,-8.5);hs.closePath();const st=new THREE.Mesh(new THREE.ExtrudeGeometry(hs,{depth:.35,bevelEnabled:false}),m);st.rotation.x=-Math.PI/2;st.position.set(-L/2+5.4,12.2,0);G.add(st);
 // estrella roja en la cola y carenados del tren
 const rs=new THREE.Mesh(new THREE.CircleGeometry(1.4,5),new THREE.MeshBasicMaterial({color:0xd8261c,side:THREE.DoubleSide}));rs.position.set(-L/2+4.4,7.6,.25);G.add(rs);const rs2=rs.clone();rs2.position.z=-.65;G.add(rs2);
 for(const s of [-1,1])G.add(box(11,2.2,1.2,m,-1,-2.2,s*3.3));
 G.traverse(o=>{if(o.isMesh)o.castShadow=true;});return G;}

// ---------- mapa 3D de la región (lon 20..92, lat 60..26) ----------
const MR=(()=>{const s=new THREE.Scene();s.background=new THREE.Color(0x02040a);lights(s);s.fog=new THREE.Fog(0x02040a,700,1400);
 const L0=20,L1=92,A0=60,A1=26;const Wm=200,Hm=200*2760/4096;const my=l=>Math.log(Math.tan((90+l)*Math.PI/360));const m0=my(A1),m1=my(A0);
 const xy=(lat,lon,h)=>V3((lon-L0)/(L1-L0)*Wm-Wm/2,h||0,-((my(lat)-m0)/(m1-m0)*Hm-Hm/2));
 const mk=(k,y,op)=>{const mt=new THREE.MeshBasicMaterial({transparent:k!='day',opacity:op,depthWrite:false,toneMapped:false});const p=new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),mt);p.rotation.x=-Math.PI/2;p.position.y=y;p.renderOrder=Math.round(y*1000);s.add(p);return {k,mt,p};};
 const base=mk('day',0,1);base.mt.color=new THREE.Color(.82,.86,.92);
 const LY={};['ru','sy','kz','ge','tj','by','ua','am','az','abso','bord'].forEach((k,i)=>{LY[k]=mk(k,.01+i*.004,0);});
 // bases rusas (anillos que laten)
 const rings=[];for(let i=0;i<8;i++){const r=new THREE.Mesh(new THREE.RingGeometry(.8,1,48),new THREE.MeshBasicMaterial({color:0xff3a2a,transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.visible=false;s.add(r);rings.push(r);}
 const pulse=(k,lat,lon,t,col,sz)=>{for(let j=0;j<2;j++){const r=rings[k*2+j];const f=((t*.9+j*.5)%1);r.visible=true;r.position.copy(xy(lat,lon,.08));r.scale.setScalar((sz||1)*(.6+f*3.2));r.material.opacity=(1-f)*.9;r.material.color.set(col||0xff3a2a);}};
 // fuego y humo (Almaty 2022)
 const FI=[];for(let i=0;i<14;i++){const f=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:0xff7a20,blending:add,transparent:true,depthWrite:false,toneMapped:false}));const sm=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeT,color:0x55504a,transparent:true,depthWrite:false}));f.visible=sm.visible=false;s.add(f);s.add(sm);FI.push([f,sm]);}
 // aviones Il-76
 const PL=[0,1,2].map(()=>{const a=mkIl76();a.scale.setScalar(.05);a.visible=false;s.add(a);return a;});
 // soldados
 const SD=[];const r=rng(9);for(let i=0;i<36;i++){const so=mkSoldier(r()<.25);so.rotation.x=-Math.PI/2;so.visible=false;so.userData.ph=r()*6;s.add(so);SD.push(so);}
 const cam=new THREE.PerspectiveCamera(38,W/H,.1,2000);
 function lay(o){Object.values(LY).forEach(l=>l.mt.opacity=0);for(const k in o)LY[k].mt.opacity=o[k]*(k=='bord'||k=='abso'?1:.62);}
 function hideAll(){rings.forEach(x=>x.visible=false);FI.forEach(([a,b])=>{a.visible=b.visible=false;});PL.forEach(p=>p.visible=false);SD.forEach(x=>x.visible=false);}
 function view(lat,lon,h,back,lat2,lon2,u,h2,back2){u=u||0;const la=lerp(lat,lat2??lat,u),lo=lerp(lon,lon2??lon,u),hh=lerp(h,h2??h,u),bk=lerp(back,back2??back,u);const T=xy(la,lo,0);cam.position.copy(T).add(V3(0,hh,hh*bk));cam.up.set(0,1,0);cam.lookAt(T);cam.updateProjectionMatrix();}
 function fire(lat,lon,t,amt){const C=xy(lat,lon,0);FI.forEach(([f,sm],i)=>{const a=i*2.4,rr=.25+(i%5)*.12;const fl=.6+.4*Math.sin(t*14+i*1.7);f.visible=sm.visible=amt>0;f.position.copy(C).add(V3(Math.cos(a)*rr,.25,Math.sin(a)*rr));const z=(.5+.25*(i%3))*fl*amt;f.scale.set(z,z,1);
  const k=((t*.35+i/14)%1);sm.position.copy(C).add(V3(Math.cos(a)*rr+k*.8,.4+k*2.2,Math.sin(a)*rr));const zz=(.6+k*1.6)*amt;sm.scale.set(zz,zz,1);sm.material.opacity=.55*(1-k)*amt;});}
 function troops(C,t,t0,n,sc,cols){const nn=Math.min(n,SD.length);for(let k=0;k<nn;k++){const so=SD[k];const i=k%cols,j=Math.floor(k/cols);const a=clamp((t-t0-k*.03)/.45,0,1);so.visible=a>0;if(!a)continue;
  so.position.copy(C).add(V3((i-(cols-1)/2)*.62*sc/.35,lerp(-1.2,0,eo(a)),(j-1)*.62*sc/.35));so.scale.setScalar(sc*(.3+.7*eo(a)));so.rotation.z=0;
  const w=Math.sin(t*6+so.userData.ph)*(a>=1?1:0);so.userData.LEG.forEach(([L,K],q)=>{const v=q?-w:w;L.rotation.x=v*.35;K.rotation.x=-Math.max(0,-v)*.5;});}}
 return {s,cam,xy,LY,lay,hideAll,view,pulse,fire,PL,troops,go(){if(!base.mt.map&&TX.rp_day){base.mt.map=TX.rp_day;base.mt.needsUpdate=true;for(const k in LY){LY[k].mt.map=TX['rp_'+k];LY[k].mt.needsUpdate=true;}}}};})();

// rutas (para flechas dibujadas en la capa SVG)
const RUTA={
 rebel:[[35.93,36.63],[36.20,37.15],[35.70,36.80],[35.13,36.75],[34.73,36.71],[34.10,36.50],[33.51,36.29]],
 asad:[[33.51,36.29],[39.0,38.5],[45.0,39.5],[50.5,38.8],[55.75,37.62]],
 vdv:[[57.0,41.0],[54.6,48.0],[51.5,57.5],[47.8,66.5],[45.0,72.5],[43.35,77.04]],
 vdv2:[[54.3,48.4],[51.5,55.0],[48.6,62.5],[45.6,70.0],[43.35,77.04]],
 so:[[43.05,44.65],[42.70,44.10],[42.40,44.00],[42.23,43.97],[41.98,44.11]],
 ab:[[43.45,40.05],[43.00,41.05],[42.70,41.70],[42.45,41.95],[42.27,42.07]],
};
function curve(pts,h){return new THREE.CatmullRomCurve3(pts.map(([a,b])=>MR.xy(a,b,h||.15)),false,'catmullrom',.5);}
const CRV={};for(const k in RUTA)CRV[k]=curve(RUTA[k],k=='asad'?.2:.15);
function arrowSVG(k,prog,col,wd,cam,lift){if(prog<=0)return '';const C=CRV[k];const n=60;const P=[];for(let i=0;i<=n*prog;i++){const q=C.getPoint(i/n);if(lift)q.y+=Math.sin(i/n*Math.PI)*lift;P.push(proj(q,cam));}
 if(P.length<2)return '';const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');const a=P[P.length-1],b=P[Math.max(0,P.length-4)];const ang=Math.atan2(a[1]-b[1],a[0]-b[0]);const hs=wd*2.6;
 const h=`M${a[0]+Math.cos(ang)*hs*.6} ${a[1]+Math.sin(ang)*hs*.6} L${a[0]+Math.cos(ang+2.5)*hs} ${a[1]+Math.sin(ang+2.5)*hs} L${a[0]+Math.cos(ang-2.5)*hs} ${a[1]+Math.sin(ang-2.5)*hs} Z`;
 return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd*2.2}" stroke-opacity=".25" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" stroke-linejoin="round"/><path d="${h}" fill="${col}" stroke="#000" stroke-width="2"/>`;}
function planeOn(a,k,u,t,dz){const C=CRV[k];const p=C.getPoint(clamp(u,0,1));const q=C.getPoint(clamp(u+.01,0,1));const h=2.2;a.visible=true;a.position.copy(p).add(V3(0,h,0)).add(V3(0,0,dz||0));const dir=q.clone().sub(p).setY(0).normalize();a.rotation.set(0,Math.atan2(-dir.z,dir.x),0);a.rotateX(Math.sin(t*1.3)*.03);}

const SHOTS=[
 // 0: Siria — Rusia la protegió 9 años (bases de Hmeimim y Tartus)
 t=>{MR.go();MR.hideAll();MR.lay({sy:clamp(t/.8,0,1)*.62,ru:.35,bord:.9});MR.pulse(0,35.40,35.95,t);MR.pulse(1,34.89,35.87,t+.3);
  MR.view(34.6,37.4,lerp(68,56,ease(t/3.6)),.62);return [[MR.s,MR.cam]];},
 // 1: y la perdió en 11 días (ofensiva de 2024, Asad huye a Moscú)
 t=>{MR.go();MR.hideAll();MR.lay({sy:.62*(1-clamp((t-1.6)/1.2,0,1)*.6),ru:.4,bord:.9});const u=ease(clamp((t-1.8)/1.8,0,1));
  MR.view(lerp(34.6,44,u),lerp(38.2,38.5,u),lerp(56,110,u),.6);return [[MR.s,MR.cam]];},
 // 2: los 5 países que Rusia protege — vista amplia
 t=>{MR.go();MR.hideAll();const e=k=>clamp((t-.3-k*.55)/.4,0,1);MR.lay({ru:.55,kz:.45*e(1),ge:.5*e(0),abso:.9*e(0),tj:.6*e(2.4),bord:.9});
  const u=ease(clamp(t/3.4,0,1));MR.view(lerp(44,42,u),lerp(44,68,u),130,.5);return [[MR.s,MR.cam]];},
 // 3: Nº5 Kazajistán — 2022, el país ardía
 t=>{MR.go();MR.hideAll();MR.lay({ru:.35,kz:.45*clamp(t/.6,0,1),bord:.9});MR.fire(43.25,76.92,t+1,clamp((t-.6)/.6,0,1));MR.fire(43.25,76.92,t,clamp((t-.6)/.6,0,1));
  const u=ease(clamp(t/3,0,1));MR.view(lerp(47,44.5,u),lerp(67,74,u),lerp(110,70,u),.62);return [[MR.s,MR.cam]];},
 // 4: en pocas horas, aviones rusos con paracaidistas
 t=>{MR.go();MR.hideAll();MR.lay({ru:.4,kz:.15,bord:.9});MR.fire(43.25,76.92,t+4,1);const u=clamp(t/3.8,0,1);
  planeOn(MR.PL[0],'vdv',.25+u*.72,t);planeOn(MR.PL[1],'vdv2',.18+u*.7,t+1,.6);planeOn(MR.PL[2],'vdv',.12+u*.72,t+2,-1.2);
  const a=MR.PL[0].position;const T=a.clone();const back=V3(-1,0,.55).normalize();MR.cam.position.copy(T).addScaledVector(back,14).add(V3(0,10,0));MR.cam.lookAt(T.clone().add(V3(4,-1.5,-2)));MR.cam.updateProjectionMatrix();return [[MR.s,MR.cam]];},
 // 5: para salvar al gobierno — soldados en Almaty, el fuego se apaga
 t=>{MR.go();MR.hideAll();MR.lay({kz:.4,ru:.3,bord:.9});MR.fire(43.25,76.92,t+8,1-clamp((t-1.2)/1.2,0,1));MR.troops(MR.xy(43.0,76.9,0),t,.1,24,.55,6);MR.pulse(0,43.25,76.92,t,0x46e0ff,1.4);
  MR.view(42.2,76.9,lerp(24,21,t/3),.8);return [[MR.s,MR.cam]];},
 // 6: Nº4 Abjasia y Osetia del Sur — guerra con Georgia, 2008
 t=>{MR.go();MR.hideAll();MR.lay({ru:.4,ge:.55,abso:.95*clamp((t-.5)/.5,0,1),am:.4,az:.4,bord:.9});const u=ease(clamp(t/2.6,0,1));
  MR.view(lerp(44.5,41.6,u),lerp(46,43.2,u),lerp(80,44,u),.6);return [[MR.s,MR.cam]];},
 // 7: hoy tiene miles de soldados allí
 t=>{MR.go();MR.hideAll();MR.lay({ru:.4,ge:.5,abso:.95,am:.4,az:.4,bord:.9});const sc=.42;
  const A=MR.xy(43.0,41.1,0),B=MR.xy(42.33,43.98,0);MR.troops(A,t,.2,18,sc,6);
  for(let k=18;k<36;k++){}// segundo grupo
  const S2=MR.s.children.filter(o=>o.userData&&o.userData.LEG);
  S2.slice(18,36).forEach((so,k)=>{const i=k%6,j=Math.floor(k/6);const a=clamp((t-.5-k*.03)/.45,0,1);so.visible=a>0;if(!a)return;so.position.copy(B).add(V3((i-2.5)*.72,lerp(-1.2,0,eo(a)),(j-1)*.72));so.scale.setScalar(sc*(.3+.7*eo(a)));const w=Math.sin(t*6+so.userData.ph)*(a>=1?1:0);so.userData.LEG.forEach(([L,K],q)=>{const v=q?-w:w;L.rotation.x=v*.35;K.rotation.x=-Math.max(0,-v)*.5;});});
  MR.pulse(0,43.05,41.05,t);MR.pulse(1,42.33,43.98,t+.4);MR.view(41.8,42.6,lerp(30,27,t/4),.75);return [[MR.s,MR.cam]];},
];
const TOPS={0:['9 AÑOS','RUSIA PROTEGIÓ A SIRIA',.2],1:['11 DÍAS','Y LO PERDIÓ TODO',.2],2:['LOS 5 PAÍSES','QUE RUSIA PROTEGE MÁS',.4],3:['KAZAJISTÁN','2022: EL PAÍS ARDÍA',.3],4:['EN POCAS HORAS','LLEGAN PARACAIDISTAS RUSOS',.2],5:['GOBIERNO SALVADO','LAS TROPAS RUSAS CALMAN EL PAÍS',.3],6:['ABJASIA Y OSETIA DEL SUR','GUERRA CONTRA GEORGIA · 2008',.3],7:['MILES DE SOLDADOS RUSOS','SIGUEN ALLÍ HOY',.3]};
const RANK={3:5,4:5,5:5,6:4,7:4};
function mt(lat,lon,txt,sz,e,col,dy){if(e<=0)return '';const [x,y,z]=proj(MR.xy(lat,lon,0),MR.cam);if(z>1||x<40||x>1040||y<600||y>1700)return '';return `<text x="${x}" y="${y+(dy||0)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz}" fill="${col||'#fff'}" opacity="${clamp(e/.3,0,1)}" filter="url(#sh)" letter-spacing="2">${txt}</text>`;}
function dot(lat,lon,e,col){if(e<=0)return '';const [x,y]=proj(MR.xy(lat,lon,0),MR.cam);return `<circle cx="${x}" cy="${y}" r="11" fill="${col||'#fff'}" stroke="#000" stroke-width="3" opacity="${clamp(e/.2,0,1)}"/>`;}
function rankB(n,e){if(e<=0)return '';const k=1+.3*(1-eo(clamp(e/.35,0,1)));return `<g transform="translate(540,540) scale(${k})" opacity="${clamp(e/.2,0,1)}"><circle r="92" fill="#ffd21a" stroke="#000" stroke-width="6"/><text y="10" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#000">Nº</text><text y="-8" x="0" dy="62" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="1" fill="#000"></text><text y="58" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="0"></text></g>`
 .replace('<text y="10" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#000">Nº</text>',`<text y="-30" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="#000">Nº</text><text y="56" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="110" fill="#000">${n}</text>`);}
function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);const c=MR.cam;
 if(RANK[i])o+=rankB(RANK[i],i==3||i==6?lt-.1:1);
 if(i==0||i==1){o+=mt(35.0,38.6,'SIRIA',72,lt-.3);o+=mt(38.6,35.5,'TURQUÍA',48,lt-.5);o+=mt(33.3,43.5,'IRAK',48,lt-.5);o+=mt(33.85,35.85,'LÍBANO',30,lt-.6);
  if(i==0){const [x,y]=proj(MR.xy(35.40,35.95,0),c);o+=tag(x,y,'BASE AÉREA RUSA',lt-.9,60,-220,'#ff6a5a');const [x2,y2]=proj(MR.xy(34.89,35.87,0),c);o+=tag(x2,y2,'BASE NAVAL RUSA',lt-1.4,60,260,'#ff6a5a');}
  if(i==1){o+=arrowSVG('rebel',clamp(lt/1.6,0,1),'#ff3a2a',12,c);o+=dot(33.51,36.29,lt-.2);o+=mt(33.51,36.29,'DAMASCO',36,lt-.2,'#fff',50);
   const n=Math.min(11,1+Math.floor(clamp(lt/1.6,0,1)*10));o+=`<g transform="translate(540,560)"><rect x="-170" y="-80" width="340" height="140" rx="16" fill="rgba(0,0,0,.75)" stroke="#ff4a3a" stroke-width="5"/><text text-anchor="middle" y="40" font-family="Oswald" font-weight="700" font-size="104" fill="#ff4a3a">DÍA ${n}</text></g>`;
   const e2=lt-1.9;if(e2>0){o+=arrowSVG('asad',clamp(e2/1.4,0,1),'#ffd21a',8,c,0);o+=dot(55.75,37.62,e2-.8,'#ffd21a');o+=mt(55.75,37.62,'MOSCÚ',44,e2-.8,'#ffd21a',-30);o+=chip(540,1300,'ASAD HUYE A MOSCÚ',e2-1.0,'#ffd21a');}}}
 if(i==2){o+=mt(52.5,45,'RUSIA',100,lt-.2);const P=[[45.6,63.5,'KAZAJISTÁN',1],[43.2,42.6,'ABJASIA Y OSETIA',0],[39,71.5,'TAYIKISTÁN',2.4]];
  P.forEach(([a,b,n,k])=>{o+=mt(a,b,n,44,lt-.3-k*.55,'#ffd21a');});const e=lt-2.2;if(e>0){const [x,y]=[930,1400];o+=chip(540,1560,'+ BIELORRUSIA Y COREA DEL NORTE',e,'#ffd21a');}}
 if(i>=3&&i<=5){o+=mt(48.5,68,'KAZAJISTÁN',i==3?70:50,lt-.2);o+=mt(55.5,70,'RUSIA',60,lt-.3);o+=mt(42.5,84,'CHINA',50,lt-.4);o+=mt(41.6,74.5,'KIRGUISTÁN',30,lt-.5);o+=mt(41.0,64,'UZBEKISTÁN',36,lt-.5);
  if(i!=4){o+=dot(43.25,76.92,lt-.4);o+=mt(43.25,76.92,'ALMATY',i==5?52:36,lt-.4,'#fff',i==5?-80:50);}
  if(i==4){o+=arrowSVG('vdv',1,'#ff3a2a',5,c);o+=arrowSVG('vdv2',1,'#ff3a2a',5,c);const [x,y]=proj(MR.PL[0].position,c);o+=tag(x,y,'AVIÓN IL-76',lt-.5,-120,280,'#ffd21a');}
  if(i==5){const e=lt-1.8;if(e>0)o+=chip(540,1520,'ENERO 2022 · ~2.000 SOLDADOS',e,'#46e0ff');}}
 if(i==6||i==7){o+=mt(42.0,43.9,'GEORGIA',i==6?64:52,lt-.2);o+=mt(44.6,44.0,'RUSIA',60,lt-.3);o+=mt(40.25,45.0,'ARMENIA',36,lt-.4);o+=mt(40.4,47.6,'AZERBAIYÁN',36,lt-.4);o+=mt(42.6,38.6,'MAR NEGRO',34,lt-.4,'#bfe6ff');
  o+=mt(43.12,41.0,'ABJASIA',40,lt-.7,'#ffd21a',-70);o+=mt(42.4,44.0,'OSETIA DEL SUR',40,lt-.8,'#ffd21a',-70);
  if(i==6){o+=arrowSVG('so',clamp((lt-1.1)/1.4,0,1),'#ff3a2a',11,c);o+=arrowSVG('ab',clamp((lt-1.5)/1.4,0,1),'#ff3a2a',11,c);const e=lt-2.6;if(e>0)o+=chip(540,1520,'AGOSTO 2008 · 5 DÍAS DE GUERRA',e,'#ff4a3a');}
  if(i==7){const e=lt-1.6;if(e>0)o+=chip(540,1520,'BASES RUSAS PERMANENTES',e,'#ff4a3a');}}
 return o;}
