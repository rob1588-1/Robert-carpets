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
// ---------- escenas 3D para el video largo CRINK (16:9) ----------
const SHOTS=[
 t=>{EL.go(t*.85);return [[EL.s,EL.cam]];},                       // 0 Hwasong se levanta en su lanzador
 t=>msShot(t,{d:3.2,lat:-22,lon:-4,a0:60,a1:55,hd:20,p0:-25,p1:-22,dir:V3(-.75,-.55,.35),r:1,x0:0,x1:-4,y0:2,y1:-.5,z:-66,fire:true}), // 1 despega
 t=>{const u=t/3;EV1.set(-20.8+u*.1,-2.5-u*.15,92,60,-30,34);const m=MS.m;const op=1-ease(clamp((t-.4)/1.0,0,1))*.82;m.userData.noseMat.opacity=op;m.userData.noseMat.depthWrite=op>.6;m.userData.WH.visible=t>.3;MS.pl.visible=false;smokeTrail(MS.SM,m,t,0,1);
  m.quaternion.setFromUnitVectors(V3(0,1,0),V3(-.72,-.3,.62).normalize());m.rotateY(t*.3);placeTip(m,V3(lerp(-1.6,-2.2,u),lerp(-.4,-1,u),-24));animStreams(MS.st,t);MS.cam.fov=34;MS.cam.position.set(0,0,0);MS.cam.up.set(0,1,0);MS.cam.lookAt(0,0,-24);MS.cam.updateProjectionMatrix();return [[EV1.s,EV1.cam],[MS.s,MS.cam]];}, // 2 punta transparente: ojivas
 t=>{MV.go(t*.85);EVS.set(-23+t*.04,-3,420,60,-14,34);return [[EVS.s,EVS.cam],[MV.s,MV.cam]];}, // 3 las ojivas se separan
 t=>{NM.go(t*.9,'radar');return [[NM.s,NM.cam]];},                // 4 radares de EE. UU. (Alaska)
 t=>{IC.go(t*.9);EV1.set(-24,-5,18,60,lerp(-8,-6,t/3.2),34);return [[EV1.s,EV1.cam],[IC.s,IC.cam]];}, // 5 interceptor despega
 t=>{PD.go(t*.75);return [[PD.s,PD.cam]];},                       // 6 desfile nocturno
];
const SEG={hwasong:[0,6.4],ojivas:[6.4,13.0],radar:[13.0,19.6],desfile:[19.6,24.0]};
function topL(a,b,e,y){if(e<=0)return '';y=y||150;const o=clamp(e/.2,0,1),k=1+.1*(1-eo(clamp(e/.3,0,1)));return `<g opacity="${o}" transform="translate(960,${y}) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="#ffd21a" stroke="#000" stroke-width="2" filter="url(#sh)" letter-spacing="2">${a}</text>`+(b?`<text y="66" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="48" fill="#fff" filter="url(#sh)" letter-spacing="3">${b}</text>`:'')+'</g>';}
const TOPS={0:['HWASONG','EL MISIL MÁS GRANDE DE COREA DEL NORTE',.4],2:['+6.000 OJIVAS','MÁS QUE ESTADOS UNIDOS',.4],3:['VARIAS OJIVAS','EN UN SOLO MISIL',.5],4:['RADARES DE EE. UU.','DETECTAN LOS MISILES QUE LLEGAN',.4],5:['INTERCEPTORES','PARA DERRIBARLOS EN EL AIRE',.4],6:['+5.000.000','SOLDADOS EN ACTIVO',.6]};
function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);return o;}
const DEFS=`<defs><filter id="sh" x="-20%" y="-50%" width="140%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity=".9"/></filter></defs>`;
const ov=document.getElementById('ov');
function shotAt(t){const i=Math.min(SHOTS.length-1,CUTS.filter(c=>t>=c).length-1);return [i,t-CUTS[i]];}
function render(t){const [i,lt]=shotAt(t);const NS=3;
 for(let k=0;k<NS;k++){const tt=Math.max(0,lt-k*(1/60)/NS);const passes=SHOTS[i](tt);R.setClearColor(0x000000,1);R.clear();passes.forEach((p,j)=>{if(j>0)R.clearDepth();R.render(p[0],p[1]);});AX.globalAlpha=1/(k+1);AX.drawImage(R.domElement,0,0);}
 AX.globalAlpha=1;ov.innerHTML=DEFS+labels(i,lt);}
window.render=render;
(function wait(){if(pend>0||!document.fonts){setTimeout(wait,50);return;}document.fonts.load('700 96px Oswald').then(()=>document.fonts.ready).then(()=>{render(0);window.READY=true;});})();
