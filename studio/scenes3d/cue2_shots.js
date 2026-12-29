// ===== Espías en Cuba · PARTE 2: Lourdes (la base espía soviética) — tomas cronometradas a voces/cuba_esp/v2 =====
const CUTS=[0,2.0,7.5,10.3,13.7,17.9,23.4];
P.lou=[22.985,-82.47];
// ---------- base de Lourdes (radomos, antenas parabólicas, mástiles, edificios) ----------
const whiteM=new THREE.MeshStandardMaterial({color:0xeeeeea,roughness:.45,metalness:.1});
const greyM=new THREE.MeshStandardMaterial({color:0x5b5e60,roughness:.9});
const bldM=new THREE.MeshStandardMaterial({color:0xcfc8b8,roughness:.85});
function mkLourdes(){const G=new THREE.Group(),up=new THREE.Group();G.add(up);const tips=[],dishes=[];
 const pad=new THREE.Mesh(new THREE.BoxGeometry(3.4,.02,2.4),greyM);pad.position.y=.01;G.add(pad);
 const r=rng(21);
 for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.25+r()*.35,.1+r()*.12,.18+r()*.2),bldM);b.position.set(-1.3+(i%3)*.45,.08,-.9+Math.floor(i/3)*.32);up.add(b);}
 for(const [x,z,rr] of [[.3,-.6,.24],[.85,-.7,.2],[1.3,-.3,.26],[.6,.1,.18]]){const c=new THREE.Mesh(new THREE.CylinderGeometry(rr*.9,rr*.95,.16,20),whiteM);c.position.set(x,.08,z);up.add(c);const d=new THREE.Mesh(new THREE.SphereGeometry(rr,24,16),whiteM);d.position.set(x,.18+rr*.6,z);up.add(d);dishes.push(c,d);}
 for(const [x,z,s,ry] of [[-.7,.6,.42,.6],[0,.75,.36,.2],[.9,.75,.5,-.4]]){const ped=new THREE.Mesh(new THREE.CylinderGeometry(.05,.08,.3,10),greyM);ped.position.set(x,.15,z);up.add(ped);
  const dg=new THREE.Mesh(new THREE.SphereGeometry(s,28,10,0,Math.PI*2,0,Math.PI/5),new THREE.MeshStandardMaterial({color:0xf2f2ee,roughness:.35,metalness:.2,side:THREE.DoubleSide}));
  dg.rotation.x=-2.2;dg.rotation.y=ry;dg.position.set(x,.32+s*.05,z);up.add(dg);dishes.push(dg);}
 for(const [x,z] of [[-1.5,.2],[-1.5,.9],[1.6,.4],[1.6,-1.0],[-.2,-1.05]]){const m=new THREE.Mesh(new THREE.CylinderGeometry(.012,.025,.9,6),mastM);m.position.set(x,.45,z);up.add(m);const tp=glowS(0xff3030,.12);tp.position.set(x,.92,z);up.add(tp);tips.push(tp);}
 G.userData={up,tips,dishes};return G;}
const LOU=mkLourdes();S.add(LOU);
const _hide=hideAll;hideAll=function(){_hide();LOU.visible=false;};
function showLou(t,rise,dead){LOU.visible=true;LOU.position.copy(xy(P.lou[0],P.lou[1],.014));LOU.scale.setScalar(.075);LOU.userData.up.scale.y=Math.max(.001,rise);
 LOU.userData.tips.forEach((s,i)=>s.material.opacity=dead?0:(Math.sin(t*5+i*2)>0?1:.25));
 LOU.userData.dishes.forEach(d=>{d.material.color.setHex(dead?0x6d6f72:0xf0f0ec);});}
const SHOTS=[
 // 0: «Y Rusia llegó mucho antes»
 t=>{setLay(.9,.3,.2,0);const u=ease(clamp(t/2,0,1));look(lr(23.9,23.5,u),lr(-81.9,-82.1,u),lr(70,55,u),lr(52,56,u),lr(-6,0,u));},
 // 1: bajamos a Lourdes, al sur de La Habana: la base se levanta
 t=>{setLay(.9*(1-E(t,.6,1)),.3*(1-E(t,.6,1)),.2,E(t,.5,1.1));showLou(t,eo(E(t,1.6,1.4)),0);
  const u=ease(clamp(t/3.2,0,1));look(lr(23.3,P.lou[0],u),lr(-82.3,P.lou[1],u),lr(40,1.2,Math.pow(u,.6)),lr(60,46,u),lr(0,lr(0,30,E(t,3.2,2.3)),u));},
 // 2: escuchaba las comunicaciones de EE. UU.
 t=>{setLay(.9,.3,.25,0);const u=ease(clamp(t/2.8,0,1));look(lr(24.0,24.3,u),lr(-81.9,-81.6,u),lr(70,80,u),lr(55,58,u),0);},
 // 3: pagaba 200 millones al año
 t=>{setLay(0,0,0,1);showLou(t,1,0);look(P.lou[0],P.lou[1],lr(1.1,.95,t/3.4),lr(46,42,t/3.4),lr(30,70,t/3.4));},
 // 4: cerró en 2002… en 2014 se habló de reabrirla
 t=>{setLay(0,0,0,1);showLou(t,1,t<1.6);look(P.lou[0],P.lou[1],lr(1.0,1.8,t/4.2),lr(46,54,t/4.2),lr(70,90,t/4.2));},
 // 5: el mismo año, Putin perdonó más de 32.000 millones de deuda
 t=>{setLay(.9,.3+.25*(.5+.5*Math.sin(t*4)),.2,0);const u=ease(clamp(t/5.5,0,1));look(lr(22.6,22.4,u),lr(-80.0,-79.4,u),lr(200,225,u),lr(64,68,u),lr(-6,-10,u));}];
function curve(a,b,f,col,lift){if(f<=0)return '';const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-(lift||200);let d='';const N=40;for(let i=0;i<=N*f;i++){const u=i/N;d+=(i?'L':'M')+((1-u)*(1-u)*a[0]+2*u*(1-u)*mx+u*u*b[0]).toFixed(1)+','+((1-u)*(1-u)*a[1]+2*u*(1-u)*my+u*u*b[1]).toFixed(1);}
 return `<path d="${d}" fill="none" stroke="${col}" stroke-width="14" stroke-opacity=".18" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="5" stroke-dasharray="16 10" stroke-linecap="round"/>`;}
function qpt(a,b,u,lift){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-(lift||200);return [(1-u)*(1-u)*a[0]+2*u*(1-u)*mx+u*u*b[0],(1-u)*(1-u)*a[1]+2*u*(1-u)*my+u*u*b[1]];}
function num(v){return Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function labels(i,lt,t){let o='';
 if(i==0){o+=topL('RUSIA LLEGÓ ANTES','MUCHO ANTES QUE CHINA',lt-.2,'#ff6a5a');const h=PL('hab');o+=flagC(h[0],h[1]-110,52,'su',lt-.5)+lab(h[0],h[1]+50,'LA HABANA',lt-.7,42);const c=proj(xy(21.8,-79.8,0));o+=lab(c[0],c[1],'CUBA',lt-.3,56);}
 if(i==1){const q=PL('lou');o+=reticle(q[0],q[1],lt-.3,'#ff4a4a');o+=topL('LOURDES','AL SUR DE LA HABANA',lt-.2,'#ffd21a');
  if(lt>2.0){const b=proj(LOU.position.clone().add(V3(0,.12,0)));const fy=Math.max(700,b[1]-200);o+=flagC(b[0],fy,54,'su',lt-2.0)+lab(b[0],fy-75,'UNIÓN SOVIÉTICA',lt-2.1,40);}
  o+=chip(1460,'LA MAYOR BASE ESPÍA SOVIÉTICA',lt-3.0,'#ff6a5a');o+=chip(1550,'FUERA DE SU PAÍS',lt-3.6,'#ff6a5a');}
 if(i==2){o+=topL('ESCUCHABA A EE. UU.','TELÉFONOS · RADIO · SATÉLITES',lt-.1);const l=PL('lou');o+=rings(l[0],l[1],lt,'#ff4a4a',3,110);
  const T=[[PL('kw'),.2],[PL('mia'),.5],[[700,330],.8],[[380,320],1.0]];T.forEach(([b,t0])=>{o+=curve(b,l,E(lt,t0,.8),'#7fe0ff',160);if(lt>t0+.8)for(let k=0;k<2;k++){const p=qpt(b,l,((lt*.8+k/2)%1),160);o+=`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#fff"/>`;}});
  const m=PL('mia');o+=lab(m[0],m[1]-26,'MIAMI',lt-.6,36);o+=lab(700,318,'↑ WASHINGTON',lt-1.0,36);o+=lab(l[0],l[1]+60,'LOURDES',lt-.2,40,'#ffd21a');}
 if(i==3){const v=200*eo(E(lt,.4,1.6));o+=topL(num(v)+' MILLONES $','CADA AÑO · DE MOSCÚ PARA CUBA',lt-.2,'#ffd21a');o+=flagC(330,1500,60,'su',lt-.8)+flagC(750,1500,60,'cu',lt-1.0);
  o+=`<g opacity="${E(lt,1.0,.3)}"><line x1="400" y1="1500" x2="670" y2="1500" stroke="#ffd21a" stroke-width="6" stroke-dasharray="16 10"/><path d="M665,1484 L690,1500 L665,1516Z" fill="#ffd21a"/></g>`;}
 if(i==4){o+=topL(lt<1.6?'2002':'2014',lt<1.6?'LA BASE CIERRA':'¿VOLVER A ABRIRLA?',lt<1.6?lt-.1:lt-1.6,lt<1.6?'#ff6a5a':'#ffd21a');
  o+=chip(1480,lt<1.6?'CERRADA':'RUSIA PIENSA EN VOLVER',lt<1.6?lt-.3:lt-1.8,lt<1.6?'#ff4a4a':'#ffd21a');}
 if(i==5){const h=PL('hab');const v=32000*eo(E(lt,1.2,2.4));o+=topL(num(v)+' MILLONES $','DEUDA QUE PUTIN LE PERDONÓ A CUBA',lt-1.1,'#ffd21a');
  const R0=[1120,820];o+=curve(R0,h,E(lt,.1,1.0),'#ff6a5a',220);o+=flagC(980,700,50,'ru',lt-.2)+lab(980,790,'RUSIA',lt-.3,36);o+=flagC(h[0],h[1]-100,46,'cu',lt-.9)+lab(h[0],h[1]+50,'LA HABANA',lt-.9,36);
  o+=chip(1500,'2014 · EL 90 % DE LA DEUDA',lt-2.6,'#fff');}
 return o;}
