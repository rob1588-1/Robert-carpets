// ---------- buque de asalto anfibio tipo Wasp (USS Iwo Jima, 257 m): cubierta corrida, isla a estribor ----------
const lhdDeckT=tex(2048,512,(g,w,h)=>{g.fillStyle='#3a3e43';g.fillRect(0,0,w,h);const r=rng(7);for(let i=0;i<16000;i++){g.fillStyle=r()<.5?`rgba(0,0,0,${r()*.12})`:`rgba(255,255,255,${r()*.05})`;g.fillRect(r()*w,r()*h,1+r()*3,1+r()*2);}
 g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=4;g.setLineDash([30,22]);g.beginPath();g.moveTo(40,h*.42);g.lineTo(w-60,h*.42);g.stroke();g.setLineDash([]);
 g.strokeStyle='rgba(255,214,10,.85)';g.lineWidth=5;for(let i=0;i<7;i++){const x=180+i*250;g.beginPath();g.arc(x,h*.3,46,0,7);g.stroke();g.font='bold 40px sans-serif';g.fillStyle='rgba(255,255,255,.8)';g.fillText(String(i+1),x-12,h*.3+14);}
 g.font='bold 150px sans-serif';g.fillStyle='rgba(255,255,255,.75)';g.fillText('7',w-220,h*.75);});
function mkLHD(){const G=new THREE.Group();
 G.add(loft([[-125,15,16,16,-3],[-90,16,16.5,16.5,-2],[-20,16.5,16.5,17,0],[60,16,16.5,17,0],[100,11,15,17,2],[120,5,12,17,5],[130,1,7,17,8],[133,0,2,17,9]],-2,MAT.hull));
 const dk=new THREE.Mesh(new THREE.BoxGeometry(258,2.2,34),[MAT.hull,MAT.hull,new THREE.MeshStandardMaterial({map:lhdDeckT,roughness:.9}),MAT.hull,MAT.hull,MAT.hull]);dk.position.set(4,18,0);G.add(dk);
 const isl=new THREE.Group();isl.position.set(-15,19,13);isl.add(box(40,9,8,MAT.sup,0,4.5,0));isl.add(box(30,6,7,MAT.sup,-2,12,0));isl.add(box(20,2.4,7.6,MAT.glass,0,15.6,0));isl.add(box(41,.6,8.4,MAT.dark,0,8.6,0));isl.add(box(31,.6,7.4,MAT.dark,-2,14.6,0));for(let k=0;k<6;k++)isl.add(box(.5,6,.5,MAT.spy,-12+k*5,12,4.1));isl.add(cyl(2.2,2.2,.8,MAT.wht,8,17.4,0,16));isl.add(box(6,.6,1.2,MAT.spy,8,19,0));isl.add(cyl(.4,.6,9,MAT.sup,10,21,0,8));isl.add(cyl(.6,.8,12,MAT.sup,-4,22,0,8));isl.add(box(.4,.4,9,MAT.sup,-4,25,0));
 const fl=mkFlag(5);fl.position.set(-4.4,26,0);fl.rotation.y=Math.PI;isl.add(fl);G.userData.flag=fl;G.add(isl);
 for(const s of [1,-1]){const d=numDecal('7',14,8);d.position.set(112,11,s*16.6);d.lookAt(112,11,s*60);G.add(d);}
 // luces de cubierta (noche)
 for(let i=0;i<9;i++){const l=glowS(i%2?0xffd27a:0xffffff,3.2);l.position.set(-110+i*27,19.6,-16);G.add(l);}
 return G;}
// ---------- escena ----------
const SC=.03;
const CV=mkCV();S.add(CV);const LHD=mkLHD();S.add(LHD);const DD=[mkDDG('68'),mkDDG('109')];DD.forEach(d=>S.add(d));
const WK=[mkWake(260,40),mkWake(200,34),mkWake(120,22),mkWake(120,22)];WK.forEach(w=>S.add(w));
[CV,LHD,...DD].forEach(o=>{o.scale.setScalar(SC);o.traverse(m=>{if(m.isMesh&&m.material&&m.material.fog!==undefined)m.material.fog=true;});});
WK.forEach(w=>w.scale.setScalar(SC));
// luna
const moon2=new THREE.DirectionalLight(0x9fb4ff,1.6);moon2.position.set(-30,40,-60);S.add(moon2);moon.color.set(0xb0c0e8);moon.intensity=2.6;key.intensity=1.4;S.background=new THREE.Color(0x0b1424);
const P={ccs:[10.49,-66.90],lhd:[11.65,-66.95],cv:[11.97,-67.14],d1:[11.6,-66.84],d2:[11.84,-67.26]};
const SHP=[[CV,'cv',0],[LHD,'lhd',1],[DD[0],'d1',2],[DD[1],'d2',3]];
function placeShips(t){SHP.forEach(([o,k,i])=>{o.visible=true;const [la,lo]=P[k];const p=xy(la-.003*t*(i==1?0:1),lo,0);o.position.copy(p);o.rotation.set(0,-Math.PI/2+.35,0);// proa al sur
 if(o.userData.flag)waveFlag(o.userData.flag,t);const w=WK[i];w.visible=true;w.position.copy(xy(la-.003*t*(i==1?0:1),lo,.006));w.rotation.set(0,-Math.PI/2+.35,0);w.material.opacity=.6;});}
// los helicopteros: escala pequena junto a los barcos
const HS=.11,DECK=xy(0,0,19*SC).y+.02;
function heliAt(h,i,p,head,t,bank){h.visible=true;h.position.copy(p);h.scale.setScalar(HS);h.rotation.set(0,head,0);h.rotateX(bank||0);h.rotateZ(-.1);heliTick(h,t,i*1.7);}
// ruta de los helicopteros: despegan del Iwo Jima, vuelan al sur, sobre Caracas
const OFF=[[0,0],[.006,.009],[.007,-.009]];
function heliLL(i,u){const a=P.lhd,b=P.ccs;return [lr(a[0],b[0],u)+OFF[i][0]*(u>0?1:0),lr(a[1],b[1],u)+OFF[i][1]*(u>0?1:0)];}
const CUTS=[0,3.4,6.6,8.8,11];
function setLay(b,cu){LY.bord.material.opacity=b;LY.cu.material.opacity=cu*.25;LY.us.material.opacity=0;habM.opacity=0;}
function hideAll(){HELI.forEach(h=>h.visible=false);SUB.visible=false;ARR.visible=false;[CV,LHD,...DD].forEach(o=>o.visible=false);WK.forEach(w=>w.visible=false);}
const SHOTS=[
 // 0: la flota de EE. UU. mar adentro, la costa de Venezuela iluminada al fondo
 t=>{setLay(.7,.5);placeShips(t);const u=ease(clamp(t/3.4,0,1));look(lr(11.95,11.88,u),lr(-67.12,-67.06,u),lr(30,25,u),lr(24,21,u),lr(196,188,u));},
 // 1: despegan de la cubierta del USS Iwo Jima
 t=>{setLay(.7,.5);placeShips(t);const lp=LHD.position;const th=LHD.rotation.y,dir=V3(Math.cos(th),0,-Math.sin(th)),sd=V3(Math.sin(th),0,Math.cos(th));
  HELI.forEach((h,i)=>{const lift=eo(E(t,.5+i*.25,1.4));const fw=Math.pow(E(t,1.3+i*.2,1.9),1.6);const p0=lp.clone().add(dir.clone().multiplyScalar([-2.9,-1.7,1.5][i])).add(sd.clone().multiplyScalar(-.15));
   const tg=xy(P.lhd[0]-.03,P.lhd[1]+OFF[i][1],0);const p=p0.clone().lerp(tg,fw);p.y=DECK+lift*.7+fw*.3;heliAt(h,i,p,th+Math.PI*(1-fw)*0+lr(0,0,fw),t,fw*.1);});
  const u=ease(clamp(t/3.2,0,1));look(P.lhd[0]-.01*u,P.lhd[1],lr(7.5,8.5,u),lr(26,20,u),lr(140,165,u),.3);},
 // 2: vuelan bajo sobre el mar, de noche, hacia las luces de Caracas
 t=>{setLay(.3,.2);const u=lr(.25,.8,t/2.2);HELI.forEach((h,i)=>{const [la,lo]=heliLL(i,u);heliAt(h,i,xy(la,lo,.55+Math.sin(t*1.4+i)*.03),-Math.PI/2,t,.12);});
  const [la,lo]=heliLL(0,u);look(la,lo,lr(3.6,3.2,t/2.2),lr(11,9,t/2.2),lr(205,190,t/2.2),.5);},
 // 3: sobre Caracas: giran sobre el objetivo y viran de vuelta al norte
 t=>{setLay(.25,.15);const c=P.ccs;const u=clamp(t/2.2,0,1);HELI.forEach((h,i)=>{const la=c[0]+.36-u*.1+[0,.006,.007][i],lo=c[1]+[0,.012,-.012][i];heliAt(h,i,xy(la,lo,.55+[0,.08,.04][i]),-Math.PI/2,t,.14);});
  look(c[0]+.37-u*.1,c[1]+.004,lr(2.4,2.1,u),lr(7,9,u),lr(170,178,u),.55);}];
function shotAt(t){let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1])i++;return [i,t-CUTS[i]];}
const ov=document.getElementById('ov');
function labels(i,lt,t){let o='';
 if(i==0){const a=proj(CV.position.clone().add(V3(0,.6,0))),b=proj(LHD.position.clone().add(V3(0,.6,0)));const c=PL('ccs');
  o+=flagC(a[0],a[1]-80,38,'us',lt-.4)+lab(a[0],a[1]-140,'PORTAAVIONES',lt-.5,34);
  o+=flagC(b[0],b[1]-80,38,'us',lt-.8)+lab(b[0],b[1]-140,'USS IWO JIMA',lt-.9,34);
  o+=dashLine(b,c,E(lt,2.0,1.0),'#ffd21a')+lab(c[0],c[1]+60,'CARACAS',lt-2.4,40);
}
 if(i==1){const q=proj(HELI[0].position.clone().add(V3(0,.25,0)));o+=lab(clamp(q[0],200,880),q[1]-60,'HELICÓPTEROS MH-60',lt-.8,34,'#ffd21a');}
 if(i==2){const c=PL('ccs');o+=lab(c[0],c[1]-40,'CARACAS',lt-.4,46);}
 if(i==3){const c=PL('ccs');if(c[2]<1&&c[1]>200)o+=reticle(c[0],c[1],lt-.2,'#ff4a4a')+lab(c[0],c[1]-120,'CARACAS',lt-.4,44);}
 return o;}
function render(t){const [i,lt]=shotAt(t);hideAll();if(!baseM.uniforms.d.value&&TX.day){baseM.uniforms.d.value=TX.day;baseM.uniforms.n.value=TX.night;LY.bord.material.map=TX.bord;LY.cu.material.map=TX.cu;LY.us.material.map=TX.us;habM.map=TX.hab;for(const k in LY)LY[k].material.needsUpdate=true;habM.needsUpdate=true;}
 SHOTS[i](lt);S.fog.density=Math.min(.004,.1/cam.position.y);cam.near=Math.max(.005,cam.position.y*.005);cam.updateProjectionMatrix();R.render(S,cam);AX.clearRect(0,0,W,H);AX.drawImage(R.domElement,0,0,W,H);
 ov.innerHTML=labels(i,lt,t);}
(function wait(){if(pend>0||!document.fonts){setTimeout(wait,60);return;}document.fonts.load('700 64px Oswald').then(()=>document.fonts.ready).then(()=>{render(0);window.READY=true;});})();
