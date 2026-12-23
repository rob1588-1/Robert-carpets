// ---------- tomas (Corea del Norte -> EE. UU., 67 s) ----------
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const LBL=[];// etiquetas 2D proyectadas de la toma actual
function proj(p,cam){const v=p.clone().project(cam);return [(v.x+1)/2*W,(1-v.y)/2*H,v.z<1];}
function cloudShot(t,side){CL.go(t);const p=CL.pos(t);CAM.fov=side?30:52;
 if(side){CAM.position.copy(p).add(V3(lerp(-30,-22,t/1.6),lerp(9,7,t/1.6),lerp(92,86,t/1.6))).add(V3(Math.sin(t*31)*.08,Math.sin(t*37)*.08,0));CAM.lookAt(p.clone().add(V3(-1,0,0)));}
 else{const u=t/1.8;CAM.position.copy(p).add(V3(lerp(-8,-5,u),-3.6,5.6)).add(V3(Math.sin(t*41)*.05,Math.sin(t*33)*.05,0));CAM.lookAt(p.clone().add(V3(lerp(7,9,u),.8,-1.3)));}
 CAM.up.set(0,1,0);CAM.updateProjectionMatrix();return [[CL.s,CAM]];}
function smokeTrail(SM,m,t,n,spread){const d=V3(0,1,0).applyQuaternion(m.quaternion);const tail=m.position.clone().addScaledVector(d,-m.userData.L/2-1);
 SM.forEach((sp,i)=>{if(i>=n){sp.visible=false;return;}const age=i/n*2.4;sp.visible=true;sp.position.copy(tail).addScaledVector(d,-age*spread*14).add(V3(Math.sin(i*2.3)*age*2.5,Math.cos(i*1.7)*age*1.5,Math.sin(i*.9)*age*2));const sz=2.6+age*6;sp.scale.set(sz,sz,1);sp.material.opacity=.9*(1-age/2.6);sp.material.rotation=i+t*.2;});}
function msShot(t,o){const u=t/o.d;MS.m.userData.noseMat.opacity=1;MS.m.userData.noseMat.depthWrite=true;MS.m.userData.WH.visible=false;EV1.set(o.lat+u*.1,o.lon+u*.12,lerp(o.a0,o.a1,u),o.hd,lerp(o.p0,o.p1,u),34);const m=MS.m;
 m.quaternion.setFromUnitVectors(V3(0,1,0),o.dir.clone().normalize());m.rotateY(t*.5+o.r);placeTip(m,V3(lerp(o.x0,o.x1,u),lerp(o.y0,o.y1,u),o.z));animStreams(MS.st,t);animPlume(MS.pl,t);MS.pl.visible=o.fire;
 smokeTrail(MS.SM,m,t,o.fire?60:0,1);MS.cam.fov=o.fov||34;MS.cam.position.set(Math.sin(t*29)*.05,Math.sin(t*23)*.05,0);MS.cam.up.set(0,1,0);MS.cam.lookAt(0,0,o.z);MS.cam.updateProjectionMatrix();return [[EV1.s,EV1.cam],[MS.s,MS.cam]];}
const SHOTS=[
 t=>cloudShot(t,true),                                           // 0 nubes, de lado
 t=>cloudShot(t+3,false),                                        // 1 contrapicado pegado al casco
 t=>msShot(t,{d:2.6,lat:-25,lon:-5.5,a0:22,a1:20,hd:78,p0:-15,p1:-13,dir:V3(1,.4,.1),r:2,x0:-1,x1:3,y0:7,y1:5.5,z:-60,fire:true}), // 2 sobre las nubes
 t=>{PD.go(t);return [[PD.s,PD.cam]];},                          // 3 desfile
 t=>{ST.go(t);return [[ST.s,ST.cam]];},                          // 4 título
 t=>msShot(t,{d:2,lat:-22,lon:-4,a0:60,a1:56,hd:20,p0:-25,p1:-23,dir:V3(-.75,-.55,.35),r:1,x0:-1,x1:-4,y0:3,y1:0,z:-62,fire:true}), // 5 combustible sólido
 t=>{EL.go(t);return [[EL.s,EL.cam]];},                          // 6 sale de su escondite: levanta el misil
 t=>{const u=t/2.6;EV1.set(-20.8+u*.1,-2.5-u*.15,92,60,-30,34);const m=MS.m;const op=1-ease(clamp((t-.35)/.8,0,1))*.82;m.userData.noseMat.opacity=op;m.userData.noseMat.depthWrite=op>.6;m.userData.WH.visible=t>.3;MS.pl.visible=false;smokeTrail(MS.SM,m,t,0,1);
  m.quaternion.setFromUnitVectors(V3(0,1,0),V3(-.72,-.3,.62).normalize());m.rotateY(t*.35);placeTip(m,V3(lerp(-1.6,-2.2,u),lerp(-.4,-1,u),-20));animStreams(MS.st,t);MS.cam.fov=38;MS.cam.position.set(0,0,0);MS.cam.up.set(0,1,0);MS.cam.lookAt(0,0,-20);MS.cam.updateProjectionMatrix();return [[EV1.s,EV1.cam],[MS.s,MS.cam]];}, // 7 punta transparente: ojivas
 t=>{MV.go(t);EVS.set(-23+t*.04,-3,420,60,-14,34);return [[EVS.s,EVS.cam],[MV.s,MV.cam]];}, // 8 las ojivas se separan
 t=>{GK.go(t,0);return [[GK.s,GK.cam]];},                        // 7 alcance 15.000 km
 t=>{GK.go(t,1);return [[GK.s,GK.cam]];},                        // 8 ruta por Alaska
 t=>{NM.go(t,'llega');return [[NM.s,NM.cam]];},                  // 9 sobre Washington
 t=>{BL.go(t);return [[BL.s,BL.cam]];},                          // 10 explosión
 t=>{DCS.go(t);return [[DCS.s,DCS.cam]];},                       // 11 Washington, 5 km
 t=>{IC.go(t);EV1.set(-24,-5,18,60,lerp(-8,-6,t/2.8),34);return [[EV1.s,EV1.cam],[IC.s,IC.cam]];},   // 12 interceptor despega
 t=>{SA.go(t);EVS.set(-22+t*.05,-2,700,20,-38,34);return [[EVS.s,EVS.cam],[SA.s,SA.cam]];},           // 13 satélite infrarrojo
 t=>{NM.go(t,'radar');return [[NM.s,NM.cam]];},                  // 14 radares Alaska
 t=>{NM.go(t,'bases');return [[NM.s,NM.cam]];},                  // 15 bases
 t=>{KV.go(t,'ap');EVS.set(-23+t*.04,-3,420,60,-10,34);return [[EVS.s,EVS.cam],[KV.s,KV.cam]];},        // 16 vehículo de impacto
 t=>{KV.go(t,'choque');EVS.set(-23.2,-3.1,420,70,-12,34);return [[EVS.s,EVS.cam],[KV.s,KV.cam]];},     // 17 choque
 t=>{NM.go(t,'muchos');return [[NM.s,NM.cam]];},                 // 18 muchos a la vez
 t=>{PD.go(3.1+t*.8);return [[PD.s,PD.cam]];},                   // 19 y Kim lo sabe
 t=>{PD.go(1.6+t*.55);return [[PD.s,PD.cam]];},   // fabrica más misiles
 t=>msShot(t,{d:4.4,lat:-22,lon:-4,a0:60,a1:55,hd:20,p0:-25,p1:-22,dir:V3(-.75,-.55,.35),r:1,x0:0,x1:-4,y0:4,y1:0,z:-66,fire:true}), // pregunta final                                     // 20 vuelta al inicio
];
// ---------- textos ----------
const CAPS=[[0,'EN OCTUBRE DE 2025'],[1.6,'KIM JONG UN SACÓ A DESFILAR|EN PIONYANG'],[3.4,'EL ARMA MÁS PODEROSA|DE COREA DEL NORTE'],
 [6.0,'SOBRE UN CAMIÓN DE ONCE EJES'],[7.6,'FRENTE A MILES DE SOLDADOS'],[9.1,'PASÓ UN MISIL GIGANTE'],
 [10.6,'ERA EL HWASONG-20'],[12.05,'UN MISIL BALÍSTICO|INTERCONTINENTAL'],[14.4,'DE COMBUSTIBLE SÓLIDO'],[16.4,'SALE DE SU ESCONDITE|EN MINUTOS'],
 [18.6,'EN LA PUNTA PODRÍA LLEVAR|VARIAS OJIVAS NUCLEARES'],[21.2,'Y CADA UNA PUEDE CAER|SOBRE UNA CIUDAD DISTINTA'],
 [23.8,'Y PODRÍA VOLAR MÁS DE|15.000 KILÓMETROS'],[26.2,'TODO ESTADOS UNIDOS|QUEDA A SU ALCANCE'],
 [28.2,'DESDE COREA, EL CAMINO MÁS CORTO'],[30.2,'NO CRUZA EL PACÍFICO DE FRENTE'],[32.2,'SUBE HACIA EL NORTE|Y PASA CERCA DE ALASKA'],[34.2,'Y BAJA SOBRE CANADÁ'],
 [35.8,'EN UNOS 30 MINUTOS|ESTARÍA SOBRE WASHINGTON'],
 [38.1,'LA BOMBA MÁS FUERTE|QUE COREA HA PROBADO'],[40.2,'EQUIVALE A UNAS DIEZ VECES|LA DE HIROSHIMA'],
 [43.2,'SOBRE UNA CIUDAD,|ARRASARÍA CASI TODO'],[45,'EN CINCO KILÓMETROS|A LA REDONDA'],
 [47,'PARA FRENARLA, ESTADOS UNIDOS|TIENE SU ESCUDO'],[48.6,'JUSTO EN ESE CAMINO'],
 [49.8,'SATÉLITES INFRARROJOS|DETECTAN EL CALOR DEL DESPEGUE'],[52.2,'RADARES EN ALASKA SIGUEN|LA OJIVA POR EL ESPACIO'],
 [55,'ENTONCES DESPEGAN|LOS INTERCEPTORES'],[56.5,'DESDE ALASKA O CALIFORNIA'],
 [58,'CON VEHÍCULOS DE IMPACTO'],[60.6,'QUE CHOCAN DE FRENTE|CONTRA LA OJIVA'],[61.7,'A UNA VELOCIDAD ENORME'],
 [62.8,'CONTRA UN SOLO MISIL, EL ESCUDO|TIENE BUENAS OPCIONES'],[65.5,'CONTRA MUCHOS A LA VEZ,|NO LE ALCANZARÍAN'],
 [68.2,'Y KIM LO SABE'],[70,'POR ESO CADA AÑO|FABRICA MÁS MISILES'],[72.6,'¿CREES QUE EL ESCUDO DE|ESTADOS UNIDOS AGUANTARÍA?'],[75.0,'TE LEO EN LOS COMENTARIOS']];
function cap(txt,e){if(e<=0)return '';const o=clamp(e/.1,0,1),k=1+.06*(1-eo(clamp(e/.18,0,1)));const L=txt.split('|');return `<g transform="translate(540,1480) scale(${k})" opacity="${o}">`+L.map((l,i)=>`<text y="${i*74}" text-anchor="middle" font-family="Oswald" font-weight="600" font-size="64" fill="#fff" filter="url(#sh)">${l}</text>`).join('')+'</g>';}
// etiqueta naranja con alfiler (estilo mapa del video de referencia)
function siteTag(x,y,txt,e,dx,dy,col){if(e<=0)return '';col=col||'#7fe8ff';const o=clamp(e/.25,0,1),k=eo(clamp(e/.5,0,1));const tx=x+dx*k,ty=y+dy*k;
 return `<g opacity="${o}"><line x1="${x}" y1="${y}" x2="${tx}" y2="${ty+14}" stroke="${col}" stroke-width="3"/><circle cx="${tx}" cy="${ty+14}" r="6" fill="${col}"/><text x="${tx+(dx<0?-14:14)}" y="${ty}" font-family="Oswald" font-weight="700" font-size="46" fill="#ffffff" stroke="${col}" stroke-width="1" text-anchor="${dx<0?'end':'start'}" filter="url(#sh)">${txt.split('|').map((l,i)=>`<tspan x="${tx+(dx<0?-14:14)}" dy="${i?50:0}">${l}</tspan>`).join('')}</text></g>`;}
function pinTag(x,y,txt,e,dx,dy,col){if(e<=0)return '';col=col||'#ffb02e';const o=clamp(e/.25,0,1),k=eo(clamp(e/.4,0,1));const tx=x+dx*k,ty=y+dy*k;
 return `<g opacity="${o}"><ellipse cx="${x}" cy="${y}" rx="${26*k}" ry="${10*k}" fill="none" stroke="${col}" stroke-width="4"/><path d="M${x} ${y} l-18 -34 a20 20 0 1 1 36 0 z" fill="${col}" transform="translate(0,${-6*(1-k)})"/><circle cx="${x}" cy="${y-46}" r="8" fill="#5a3000"/>`+
 `<line x1="${x}" y1="${y-60}" x2="${tx}" y2="${ty+16}" stroke="${col}" stroke-width="3"/><text x="${tx}" y="${ty}" font-family="Oswald" font-weight="700" font-size="46" fill="${col}" text-anchor="${dx<0?'end':'start'}" filter="url(#sh)">${txt}</text></g>`;}
function chip(x,y,txt,e,col){if(e<=0)return '';const o=clamp(e/.2,0,1);return `<g opacity="${o}"><text x="${x}" y="${y}" font-family="Oswald" font-weight="700" font-size="50" fill="${col||'#fff'}" text-anchor="middle" filter="url(#sh)">${txt}</text></g>`;}
function topL(a,b,e){if(e<=0)return '';const o=clamp(e/.2,0,1),k=1+.1*(1-eo(clamp(e/.3,0,1)));return `<g opacity="${o}" transform="translate(540,330) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="#ffd21a" stroke="#000" stroke-width="2" filter="url(#sh)">${a}</text>`+(b?`<text y="70" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#fff" filter="url(#sh)">${b}</text>`:'')+'</g>';}
const TOPS={9:['+15.000 KM','ALCANCE ESTIMADO',.3],10:['RUTA POLAR','COREA → ALASKA → EE. UU.',.3],11:['≈30 MINUTOS','',.2],16:['RADARES','MIRANDO AL PACÍFICO',.3],17:['ALASKA · CALIFORNIA','',.3],20:['44 INTERCEPTORES','¿Y SI LLEGAN MUCHOS?',2.7]};
function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);
 if(i==11){const [x,y]=proj(NM.P.DCp.clone().setZ(.5),NM.cam);o+=pinTag(x,y,'WASHINGTON',lt-1.7,60,-120);}
 if(i==12&&lt<1.7){const [x,y]=proj(BL.hbPos(),BL.cam);o+=`<g opacity="${clamp(lt/.3,0,1)*(1-clamp((lt-1.4)/.3,0,1))}"><text x="${x+90}" y="${y-10}" font-family="Oswald" font-weight="700" font-size="58" fill="#ffd9a0" filter="url(#sh)">HIROSHIMA</text><text x="${x+90}" y="${y+52}" font-family="Oswald" font-weight="600" font-size="48" fill="#ffd9a0" filter="url(#sh)">≈15 KILOTONES</text></g>`;}
 if(i==12&&lt>2.3){const e=lt-2.3,op=clamp(e/.3,0,1),k=1+.08*(1-eo(clamp(e/.3,0,1)));o+=`<g opacity="${op}" transform="translate(540,1250) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="110" fill="#ffc878" filter="url(#sh)">≈150 KILOTONES</text><text y="80" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="62" fill="#ffc878" filter="url(#sh)">≈10× HIROSHIMA</text></g>`;}
 if(i==13){const C=DCS.C0;const [x,y]=proj(C.clone().add(V3(0,5,0)),DCS.cam);const [x2,y2]=proj(C.clone(),DCS.cam);o+=chip(x,y-18,'5 KM',lt-1.4,'#ff5a48');o+=chip(x2,y2+120,'WASHINGTON',lt-.3,'#ffffff');}
 if(i==16){const [x,y]=proj(NM.P.CLR.clone().setZ(.4),NM.cam);o+=siteTag(x,y+30,'CLEAR,|ALASKA',lt-.8,50,120);}
 if(i==17){let [x,y]=proj(NM.P.FG.clone().setZ(.4),NM.cam);o+=siteTag(x,y+20,'FORT GREELY,|ALASKA',lt-.9,70,110);[x,y]=proj(NM.P.VB.clone().setZ(.4),NM.cam);o+=siteTag(x,y-80,'VANDENBERG,|CALIFORNIA',lt-1.9,90,-60);}
 if(i==15&&lt>.6)o+=chip(540,560,'ALERTA: LANZAMIENTO',(lt-.6)*(Math.floor(lt*4)%2?1:.6),'#ff5a40');
 return o;}
const DEFS=`<defs><filter id="sh" x="-20%" y="-50%" width="140%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity=".9"/></filter></defs>`;
const ov=document.getElementById('ov');
function shotAt(t){const i=Math.min(SHOTS.length-1,CUTS.filter(c=>t>=c).length-1);return [i,t-CUTS[i]];}
function glitch(str){const r=rng(Math.floor(str*997)+5);const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(ACC,0,0);
 for(let k=0;k<14;k++){const y=380+r()*700,h=10+r()*70,dx=(r()-.5)*160;AX.drawImage(c,0,y,W,h,dx,y,W,h);}
 AX.globalCompositeOperation='lighter';AX.globalAlpha=.55;AX.filter='sepia(1) hue-rotate(150deg) saturate(6)';AX.drawImage(c,-14,0);AX.filter='sepia(1) hue-rotate(-50deg) saturate(6)';AX.drawImage(c,14,0);AX.filter='none';AX.globalAlpha=1;AX.globalCompositeOperation='source-over';}
function render(t){const [i,lt]=shotAt(t);const NS=3;
 for(let k=0;k<NS;k++){const tt=Math.max(0,lt-k*(1/60)/NS);const passes=SHOTS[i](tt);R.setClearColor(0x000000,1);R.clear();passes.forEach((p,j)=>{if(j>0)R.clearDepth();R.render(p[0],p[1]);});AX.globalAlpha=1/(k+1);AX.drawImage(R.domElement,0,0);}
 AX.globalAlpha=1;if(i==4&&lt>1.25&&lt<1.65)glitch(lt);if(i==19&&lt>.2&&lt<.5)glitch(lt+9);
 let o=DEFS;o+=labels(i,lt);const cc=CAPS.filter(c=>t>=c[0]).pop();o+=cap(cc[1],t-cc[0]);
 [4,11,12,13,15].forEach(j=>{const d=t-CUTS[j];if(d>=0&&d<.18)o+=`<rect width="1080" height="1920" fill="#fff" opacity="${.45*(1-d/.18)}"/>`;});
 if(i==12){const d=lt-1.6;if(d>=0&&d<.5)o+=`<rect width="1080" height="1920" fill="#fff6e0" opacity="${.9*(1-d/.5)}"/>`;}
 ov.innerHTML=o;}
window.render=render;
(function wait(){if(pend>0||!document.fonts){setTimeout(wait,50);return;}document.fonts.load('600 64px Oswald').then(()=>document.fonts.ready).then(()=>{render(0);window.READY=true;});})();
