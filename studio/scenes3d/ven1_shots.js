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
[CV,LHD,...DD].forEach(o=>o.traverse(m=>{if(m.isMesh&&m.material&&m.material.fog!==undefined)m.material.fog=false;}));
HELI.forEach(h=>h.visible=false);SUB.visible=ARR.visible=false;
//@CITY
const CUTS=[0,1.5,2.8,4.4,6.15];
const SHOTS=[t=>fleetA(t,1.5),t=>deckB(t,1.3),t=>cityA(t,1.6),t=>cityB(t,1.75)]; // flota, despegue, cruce del Avila, sobre los edificios
function shotAt(t){let i=0;while(i<CUTS.length-2&&t>=CUTS[i+1])i++;return [i,t-CUTS[i]];}
const ov=document.getElementById('ov');
function labels(i,lt,t){let o='';
 if(i==0){const a=proj(CV.position.clone().add(V3(0,.5,0))),b=proj(LHD.position.clone().add(V3(0,.4,0)));
  o+=flagC(a[0],a[1]-85,38,'us',lt-.2)+lab(a[0],a[1]-145,'PORTAAVIONES',lt-.25,34)+flagC(b[0],b[1]-85,38,'us',lt-.4)+lab(b[0],b[1]-145,'USS IWO JIMA',lt-.45,34);}
 if(i==1)o+=lab(540,1560,'HELICÓPTEROS MH-60',lt-.2,56,'#ffd21a');
 if(i==2){const q=proj(V3(6,10,-12));o+=lab(clamp(q[0],250,830),clamp(q[1],700,1500),'CARACAS',lt-.35,76);}
 return o;}
function render(t){const [i,lt]=shotAt(t);SHOTS[i](lt);AX.clearRect(0,0,W,H);AX.drawImage(R.domElement,0,0,W,H);ov.innerHTML=labels(i,lt,t);}
(function wait(){if(pend>0||!document.fonts){setTimeout(wait,60);return;}document.fonts.load('700 64px Oswald').then(()=>document.fonts.ready).then(()=>{render(0);window.READY=true;});})();
