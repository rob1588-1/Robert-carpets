//CUTS=[0,10.4,20.2,26.6,35.4]
//PARTS=cerco_comun,cerco_comun3,iran_modelos,iran_comun,iran_telefono
// ===== Irán, quién miente · entrada: 0 el líder: Israel cree que murió, Irán dice que vive y no enseña nada · 1 el general que sí habló · 2 la voz sin cara · 3 tres teléfonos: los tres esconden algo =====
ld('vah','irn_vahidi.jpg');ld('moj','irn_mojtaba.jpg');
const GM=mkMap('G',56,-5,18,80,2.5,3.4,620);
const gmGo=(t,n)=>{GM.go(t);const u=GM.u;u.n.value=TX.Gnight;u.pa.value=.62;u.night.value=n;u.lite.value=1.9;u.off.value=0;u.f0.value=36;u.f1.value=104;GM.out.visible=false;GM.sky.visible=false;if(!GM.s.background)GM.s.background=new THREE.Color().setRGB(.046,.076,.15);};
const gx=(a,b,h)=>GM.xy(a,b,h||0);
// escena de los teléfonos (se dibuja encima del mapa)
const TF=(()=>{const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xbfd2ff,0x3a1c10,1.1));const k=new THREE.DirectionalLight(0xffe0bd,3.2);k.position.set(-5,7,9);s.add(k);const k2=new THREE.DirectionalLight(0xff6a30,3.4);k2.position.set(7,-4,2);s.add(k2);const cam=new THREE.PerspectiveCamera(22,W/H,.1,400);
 const sh=new THREE.Mesh(new THREE.PlaneGeometry(13,17),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false,map:tex(256,256,(g,w)=>{const q=g.createRadialGradient(128,128,20,128,128,128);q.addColorStop(0,'rgba(0,0,0,.72)');q.addColorStop(.55,'rgba(0,0,0,.42)');q.addColorStop(1,'rgba(0,0,0,0)');g.clearRect(0,0,w,w);g.fillStyle=q;g.fillRect(0,0,w,w);})}));sh.position.z=-3;sh.renderOrder=-5;s.add(sh);
 const P=mkPhone(),Q=[0,1,2].map(()=>mkPhone());s.add(P.G);Q.forEach(q=>s.add(q.G));return {s,cam,P,Q,sh};})();
// pantalla 0: el líder. Noticia con su foto; después, lo que Irán dice y las tres pruebas que faltan
function foto(g,im,x,y,w,h,nom,cargo){g.save();g.beginPath();g.roundRect(x,y,w,h,30);g.clip();let q;if(im){const I=im.image,k=Math.max(w/I.width,h/I.height);g.drawImage(I,x+(w-I.width*k)/2,y+(h-I.height*k)*.25,I.width*k,I.height*k);}else{q=g.createRadialGradient(x+w/2,y+h*.4,20,x+w/2,y+h*.4,w*.7);q.addColorStop(0,'#35507c');q.addColorStop(1,'#0c1322');g.fillStyle=q;g.fillRect(x,y,w,h);ui(g,'FOTO DEL LÍDER',x+w/2,y+h*.42,64,'#c9d6ea',800,'center');}
 q=g.createLinearGradient(0,y+h*.55,0,y+h);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.6,'rgba(0,0,0,.82)');q.addColorStop(1,'rgba(0,0,0,.94)');g.fillStyle=q;g.fillRect(x,y+h*.55,w,h*.45+2);ui(g,nom,x+w/2,y+h-92,64,'#fff',800,'center');ui(g,cargo,x+w/2,y+h-34,42,'#ffd21a',700,'center');g.restore();}
function lider(t,sc){const {g,T}=TF.P;g.fillStyle='#0c0f14';g.fillRect(0,0,900,1950);g.save();g.translate(0,-sc);let y=190;
 rr(g,44,y,812,1620,44,'#171c24');rr(g,84,y+44,330,62,31,'#d3121c');ui(g,'ÚLTIMA HORA',249,y+88,36,'#fff',800,'center');uiW(g,'Israel cree que mató al líder supremo de Irán',84,y+196,72,'#fff',800,740,86);foto(g,TX.moj,84,y+410,732,1060,'Mojtaba Jamenei','Líder supremo de Irán');ui(g,'Según funcionarios israelíes (Axios)',84,y+1550,40,'#c9d1dc',600);
 y+=1670;rr(g,44,y,812,1560,44,'#171c24');g.save();g.beginPath();g.arc(140,y+110,60,0,7);g.clip();g.fillStyle='#1f8a3a';g.fillRect(80,y+50,120,40);g.fillStyle='#fff';g.fillRect(80,y+90,120,40);g.fillStyle='#c4161c';g.fillRect(80,y+130,120,41);if(IRE.complete&&IRE.naturalWidth)g.drawImage(IRE,72,72,96,96,122,y+92,36,36);g.restore();ui(g,'Irán responde',228,y+126,50,'#c9d1dc',600);ui(g,'«Está vivo»',84,y+290,118,'#fff',800);
 ui(g,'¿Y las pruebas?',84,y+440,58,'#9fb4d0',600);['Un video','Una foto','Su voz'].forEach((n,i)=>{const Y=y+500+i*330,k=eo(clamp((t-[6.1,7.1,7.9][i])/.3,0,1));rr(g,84,Y,732,290,34,'#222a36');g.strokeStyle='#8ea4c4';g.lineWidth=12;g.lineJoin='round';
  if(i==0){g.beginPath();g.roundRect(132,Y+92,112,106,16);g.stroke();g.beginPath();g.moveTo(250,Y+145);g.lineTo(302,Y+105);g.lineTo(302,Y+185);g.closePath();g.stroke();}
  if(i==1){g.beginPath();g.roundRect(132,Y+88,166,118,18);g.stroke();g.beginPath();g.arc(215,Y+147,32,0,7);g.stroke();}
  if(i==2)for(let j=0;j<7;j++){const a=[22,46,66,38,70,44,20][j];rr(g,132+j*25,Y+145-a,12,a*2,6,'#8ea4c4');}
  ui(g,n,334,Y+169,66,'#fff',800);if(k>0){g.save();g.translate(738,Y+145);g.scale(1.25-.25*k,1.25-.25*k);g.globalAlpha=k;g.fillStyle='#d3121c';g.beginPath();g.arc(0,0,62,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=17;g.lineCap='round';g.beginPath();g.moveTo(-25,-25);g.lineTo(25,25);g.moveTo(25,-25);g.lineTo(-25,25);g.stroke();g.restore();}});
 g.restore();g.fillStyle='rgba(12,15,20,.94)';g.fillRect(0,0,900,168);uiBar(g);T.needsUpdate=true;}
// pantalla 1: dos noticias que pasan hacia arriba
function feed(t,sc){const {g,T}=TF.P;g.fillStyle='#0c0f14';g.fillRect(0,0,900,1950);g.save();g.translate(0,-sc);
 let y=190; // noticia A
 rr(g,44,y,812,1290,44,'#171c24');rr(g,84,y+44,330,62,31,'#d3121c');ui(g,'ÚLTIMA HORA',249,y+88,36,'#fff',800,'center');
 uiW(g,'También daban por muerto al general de los misiles',84,y+196,66,'#fff',800,740,82);
 foto(g,TX.vah,84,y+390,732,730,'Ahmad Vahidi','Jefe de la Guardia Revolucionaria');
 ui(g,'Según fuentes israelíes',84,y+1176,40,'#c9d1dc',600);ui(g,'Irán lo niega',84,y+1232,36,'#8a94a3',400);
 y+=1340; // noticia B: titular real de TASS, traducido
 rr(g,44,y,812,1500,44,'#171c24');g.fillStyle='#1f5fbf';g.beginPath();g.arc(128,y+92,44,0,7);g.fill();ui(g,'T',128,y+110,50,'#fff',800,'center');ui(g,'TASS',192,y+88,42,'#fff',700);ui(g,'Traducido del inglés',192,y+130,32,'#5aa2ff',400);
 uiW(g,'El comandante de la Guardia Revolucionaria sale al aire por teléfono',84,y+226,60,'#fff',800,740,74);player(g,84,y+500,732,760,t);ui(g,'…tras los informes de atentados contra su vida',84,y+1340,34,'#c9d1dc',400);
 rr(g,44,y+1540,812,900,44,'#171c24');
 g.restore();g.fillStyle='rgba(12,15,20,.94)';g.fillRect(0,0,900,168);uiBar(g);T.needsUpdate=true;}
// reproductor: llamada en directo, solo voz
function player(g,x,y,w,h,t){g.save();g.beginPath();g.roundRect(x,y,w,h,30);g.clip();let q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#0e1a30');q.addColorStop(1,'#05080f');g.fillStyle=q;g.fillRect(x,y,w,h);banIR(g,x,y,w,14);const c=x+w/2;
 rr(g,x+36,y+50,200,58,12,'#d3121c');if(t%1<.62){g.fillStyle='#fff';g.beginPath();g.arc(x+66,y+79,9,0,7);g.fill();}ui(g,'EN VIVO',x+88,y+92,34,'#fff',800);
 g.fillStyle='#16253f';g.beginPath();g.arc(c,y+h*.40,128,0,7);g.fill();for(let i=0;i<3;i++){const e=(t*.55+i/3)%1;g.strokeStyle=`rgba(120,180,255,${.5*(1-e)})`;g.lineWidth=5;g.beginPath();g.arc(c,y+h*.40,128+e*90,0,7);g.stroke();}
 g.save();g.translate(c,y+h*.40);g.rotate(-.62);g.fillStyle='#fff';g.beginPath();g.roundRect(-76,-24,152,40,20);g.fill();g.beginPath();g.roundRect(-82,-10,54,62,14);g.fill();g.beginPath();g.roundRect(28,-10,54,62,14);g.fill();g.restore();
 const n=41;for(let i=0;i<n;i++){const a=onda(t,i,n)*h*.20;rr(g,x+54+i*(w-108)/n,y+h*.76-a,(w-108)/n*.56,a*2,5,i/n<.5?'#7fc0ff':'#a9d5ff');}
 g.restore();}
// pantalla 2: la llamada a pantalla completa
function call(t){const {g,T}=TF.P;let q=g.createLinearGradient(0,0,0,1950);q.addColorStop(0,'#0e1a30');q.addColorStop(.6,'#0a1120');q.addColorStop(1,'#04070d');g.fillStyle=q;g.fillRect(0,0,900,1950);rr(g,326,190,248,70,16,'#d3121c');if(t%1<.62){g.fillStyle='#fff';g.beginPath();g.arc(364,225,11,0,7);g.fill();}ui(g,'EN VIVO',386,240,42,'#fff',800);
 ui(g,'Televisión de Irán',450,344,52,'#fff',700,'center');ui(g,'Solo voz',450,402,38,'#8ea0b8',400,'center');
 g.save();g.beginPath();g.arc(450,760,272,0,7);g.clip();q=g.createRadialGradient(450,700,20,450,760,290);q.addColorStop(0,'#c9763a');q.addColorStop(1,'#2a1a1c');g.fillStyle=q;g.fillRect(170,480,560,560);silueta(g,450,790,.94);g.restore();g.strokeStyle='#dfe8f5';g.lineWidth=9;g.beginPath();g.arc(450,760,272,0,7);g.stroke();
 const k=eo(clamp((t-1.0)/.5,0,1));if(k>0){g.globalAlpha=k;ui(g,'?',450,845,300*(1.3-.3*k),'#fff',800,'center');g.globalAlpha=1;}
 const n=47;for(let i=0;i<n;i++){const a=onda(t,i,n)*210;rr(g,60+i*16.6,1330-a,9.6,a*2,5,'#8cc8ff');}
 rr(g,60,1626,780,8,4,'#2a3a52');rr(g,60,1626,780*clamp(.2+t*.03,0,1),8,4,'#8cc8ff');g.fillStyle='#fff';g.beginPath();g.arc(60+780*clamp(.2+t*.03,0,1),1630,16,0,7);g.fill();uiBar(g);T.needsUpdate=true;}
// pantalla 3: bandera y renglones tapados
function tapado(q,id,nom,e){const {g,T}=q;g.fillStyle='#0c0f14';g.fillRect(0,0,900,1950);g.save();g.beginPath();g.arc(450,560,250,0,7);g.clip();if(id=='ir'){g.fillStyle='#1f8a3a';g.fillRect(200,310,500,167);g.fillStyle='#fff';g.fillRect(200,477,500,167);g.fillStyle='#c4161c';g.fillRect(200,643,500,170);const E=IRE;if(E.complete&&E.naturalWidth)g.drawImage(E,72,72,96,96,390,500,120,120);}
 if(id=='il'){g.fillStyle='#fff';g.fillRect(200,310,500,500);g.fillStyle='#0038b8';g.fillRect(200,365,500,62);g.fillRect(200,693,500,62);g.strokeStyle='#0038b8';g.lineWidth=17;for(const s of [1,-1]){g.beginPath();for(let i=0;i<3;i++){const a=-Math.PI/2*s+i*Math.PI*2/3;g[i?'lineTo':'moveTo'](450+108*Math.cos(a),560+108*Math.sin(a));}g.closePath();g.stroke();}}
 if(id=='us'){for(let i=0;i<13;i++){g.fillStyle=i%2?'#fff':'#b22234';g.fillRect(200,310+i*38.5,500,39);}g.fillStyle='#3c3b6e';g.fillRect(200,310,290,270);g.fillStyle='#fff';for(let j=0;j<6;j++)for(let i=0;i<6;i++){g.save();g.translate(228+i*46,336+j*44);g.beginPath();for(let a=0;a<10;a++){const r=a%2?5.4:14,w=-Math.PI/2+a*Math.PI/5;g.lineTo(r*Math.cos(w),r*Math.sin(w));}g.fill();g.restore();}}
 g.restore();g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.arc(450,560,250,0,7);g.stroke();ui(g,nom,450,980,nom.length>8?76:104,'#fff',800,'center');rr(g,70,1050,760,760,24,'#e6e2d8');ui(g,'INFORME',450,1122,44,'#2b2f36',800,'center');const L=[640,560,640,500,600,420];L.forEach((w,i)=>{const y=1172+i*102;rr(g,126,y,w,20,6,'#8b8d90');rr(g,126,y+36,w*.86,20,6,'#a7a8aa');const k=eo(clamp((e-.55-i*.13)/.3,0,1));if(k>0&&i!=3)rr(g,112,y-14,(w+28)*k,84,4,'#08090b');});uiBar(g);T.needsUpdate=true;}
const IRE=new Image();IRE.src=(DEFI.match(/href="(data:image\/png;base64,[^"]+)"/)||[])[1]||'';
const R0=rng(77),SIL=[[34.3,47.1],[33.5,48.3],[35.3,47.0],[38.0,46.3],[32.4,48.6],[33.8,49.6]];function mkFl(){const g=glowQ(0xffe2b0,1);g.visible=false;GM.s.add(g);return g;}
const MI=Array.from({length:26},(_,i)=>{const a=SIL[i%6],A=gx(a[0]+(R0()-.5)*.9,a[1]+(R0()-.5)*.9,.3),B=gx(31.3+R0()*1.7,34.7+R0()*.5,1.6+R0());return [mkShot(GM.s,arcC(A,B,5+R0()*3),.085,0xff5a2a),-.6+i*.13,B,mkFl()];});
const FLY=(t,d)=>MI.forEach(([f,t0,B,g])=>{const p=(t-t0)/d;f(clamp(p,0,1.01),.34,1.5);const e=t-t0-d;g.visible=e>0&&e<.7;if(g.visible){g.position.copy(B);g.scale.setScalar(3.2*Math.exp(-e*3)+.3);g.material.opacity=1-e/.7;}});
const SHOTS=[
 t=>{gmGo(t,.86);FLY(-9,1);const k=tz(t/10.2,.2);GM.at(V3(gx(24,50).x,lerp(37,34,k),gx(24,50).z+lerp(26,24,k)),gx(32.0,lerp(51.2,53,k)),30);
  const a=eo(clamp((t+.55)/1.5,0,1)),m=sm((t-3.5)/1.1);lider(t,m*1670);const P=TF.P.G;TF.Q.forEach(q=>q.G.visible=false);P.visible=TF.sh.visible=true;P.position.set(lerp(1.4,0,a),lerp(-12,-.62,a)+Math.sin(t*.9)*.05,0);P.rotation.set(lerp(-.9,-.16,a)+Math.sin(t*.7)*.02,lerp(1.5,.30,a)-k*.52,lerp(.5,.06,a)-k*.10);P.scale.setScalar(1);TF.sh.position.set(P.position.x+.5,P.position.y-.6,-3);TF.sh.scale.setScalar(1);look(TF.cam,V3(0,0,16.6-k*1.2),V3(0,0,0),22);return [[GM.s,GM.cam],[TF.s,TF.cam]];},
 t=>{gmGo(t,.86);FLY(-9,1);const k=tz(t/9.8,.2);GM.at(V3(gx(24,50).x,lerp(37,34,k),gx(24,50).z+lerp(26,24,k)),gx(32.0,lerp(51.2,53,k)),30);
  const a=1,m=sm((t-5.0)/1.1);feed(t,m*1340);const P=TF.P.G;TF.Q.forEach(q=>q.G.visible=false);P.visible=TF.sh.visible=true;P.position.set(lerp(1.4,0,a),lerp(-12,-.62,a)+Math.sin(t*.9)*.05,0);P.rotation.set(lerp(-.9,-.16,a)+Math.sin(t*.7)*.02,-.26+k*.50,-.05+k*.08);P.scale.setScalar(1);TF.sh.position.set(P.position.x+.5,P.position.y-.6,-3);TF.sh.scale.setScalar(1);look(TF.cam,V3(0,0,16.6-k*1.2),V3(0,0,0),22);return [[GM.s,GM.cam],[TF.s,TF.cam]];},
 t=>{gmGo(t,.9);FLY(-9,1);const k=tz(t/6.4,.2);GM.at(V3(gx(24,51).x,lerp(31,29,k),gx(24,51).z+lerp(22,20.5,k)),gx(32.6,lerp(53,52,k)),30);call(t);const P=TF.P.G;TF.Q.forEach(q=>q.G.visible=false);P.visible=TF.sh.visible=true;P.position.set(0,-.62+Math.sin(t*.9)*.045,0);P.rotation.set(-.10+Math.sin(t*.7)*.015,lerp(-.26,.20,k),lerp(-.05,.03,k));P.scale.setScalar(1);TF.sh.position.set(.5,-1,-3);TF.sh.scale.setScalar(1);look(TF.cam,V3(0,0,lerp(15.4,13.9,k)),V3(0,0,0),22);return [[GM.s,GM.cam],[TF.s,TF.cam]];},
 t=>{gmGo(t,.74);FLY(t,1.7);const k=tz(t/8.8,.2);GM.at(V3(gx(24,44.6).x,lerp(80,76,k),gx(24,44.6).z+lerp(41,39,k)),gx(29.4,44.6),30);GM.u.f0.value=80;GM.u.f1.value=190;TF.P.G.visible=false;TF.sh.visible=false;
  [['ir','IRÁN',4.9],['us','EE. UU.',5.25],['il','ISRAEL',5.6]].forEach(([id,n,t0],i)=>{const q=TF.Q[i],e=t-t0,a=eo(clamp(e/.9,0,1));q.G.visible=e>0;if(e<=0)return;tapado(q,id,n,e);q.G.scale.setScalar(.70);q.G.position.set((i-1)*2.56,lerp(-12,-.7,a)+Math.sin(t*1.0+i*1.7)*.06,i==1?.7:0);q.G.rotation.set(-.06,lerp(Math.PI*1.1,(1-i)*.17,a),0);});look(TF.cam,V3(0,0,16.2),V3(0,0,0),22);return [[GM.s,GM.cam],[TF.s,TF.cam]];}];
function labels(i,t){let o=DEFI;const c=GM.cam;
 if(i==0)o+=T1('¿MATARON AL|LÍDER DE IRÁN?',290,t+.2,112,'#fff',3.6)+T1('IRÁN DICE|QUE ESTÁ VIVO',290,t-3.6,112,'#fff',1.35)+T1('PERO NO|ENSEÑA PRUEBAS',290,t-5.1,112,'#ffd21a');
 if(i==1)o+=T1('EL QUE HABLÓ|FUE OTRO',290,t-.1,112,'#fff',1.9)+T1('EL GENERAL|DE LOS MISILES',290,t-2.2,112,'#fff',2.7)+T1('LLAMÓ A LA TELEVISIÓN',310,t-5.2,100,'#fff',2.0)+T1('«EL ENEMIGO DICE|MUCHAS FALSEDADES»',280,t-7.4,98);
 if(i==2)o+=T1('NADIE LE VIO LA CARA',300,t-.1,104,'#fff',3.3)+T1('¿QUIÉN MIENTE?',310,t-3.6,140,'#ffd21a');
 if(i==3){if(t<5)o+='<g opacity="'+clamp((5-t)/.35,0,1)+'">'+paises(['IRAK','ARABIA SAUDITA','TURQUÍA','SIRIA','KUWAIT','YEMEN','EGIPTO','OMÁN'],t+1,{cam:c,xy:GM.xy,y1:1500})+T3('IRÁN',gx(30.6,55.6),c,t+1,52,'#fff',0,10)+(()=>{const f=proj(gx(31.9,33.9),c);return flag('il',f[0]+6,f[1]-104,t+.6,1.05);})()+'</g>';o+=T1('UNA BATALLA CON MISILES',300,t-.1,92,'#fff',2.1)+T1('Y OTRA POR LO QUE|TÚ VAS A CREER',300,t-2.3,98,'#fff',2.5)+T1('LOS TRES|ESCONDEN ALGO',300,t-5.0,120,'#ffd21a');}
 return o;}
