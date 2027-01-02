//CUTS=[0,7.2,14.4,26.4]
//PARTS=cerco_comun,cerco_comun3,iran_modelos,iran_comun
// ===== MOAB · mapas: 0 otra vez en guerra · 1 la respuesta de Irán · 2 cierre: la bomba y el misil =====
const GM=mkMap('G',56,-5,18,80,2.5,2.0,460);
const gmGo=(t,n)=>{GM.go(t);const u=GM.u;u.n.value=TX.Gnight;u.pa.value=1;u.night.value=n;u.lite.value=1.15;u.off.value=900;u.f0.value=600;u.f1.value=1400;GM.out.material.color.setRGB(.01,.05,.12);};
const gx=(a,b,h)=>GM.xy(a,b,h||0);
const CIU={TEH:[35.69,51.39],QOM:[34.64,50.88],ISF:[32.65,51.67],MAS:[36.3,59.6]};
const HI=[['TEH',.0],['ISF',.55],['QOM',1.1],['MAS',1.7],['TEH',2.5],['ISF',3.6],['MAS',4.4]].map(([c,t],i)=>{const p=CIU[c];return [gx(p[0]+(i>3?.35:0),p[1]+(i>3?-.5:0),.35),t,mkHit(GM.s,i+3)];});
// misiles de Irán
const R0=rng(77);const SIL=[[34.3,47.1],[33.5,48.3],[35.3,47.0],[38.0,46.3],[32.4,48.6],[33.8,49.6]];
const MI=Array.from({length:30},(_,i)=>{const a=SIL[i%6],A=gx(a[0]+(R0()-.5)*.9,a[1]+(R0()-.5)*.9,.3),B=gx(31.3+R0()*1.7,34.7+R0()*.5,2.2+R0()*1.2);return [mkShot(GM.s,arcC(A,B,5+R0()*3),.075,0xff5a2a),.35+i*.062,B,mkFl()];});
const MK=Array.from({length:4},(_,i)=>{const B=gx(29.2+R0()*.3,47.6+R0()*.3,1.6);return [mkShot(GM.s,arcC(gx(30.5+R0(),49.6+R0()),B,5),.075,0xff5a2a),3.5+i*.16,B,mkFl()];});
const MS5=Array.from({length:5},(_,i)=>{const B=gx(24.15+(i-2)*.16,47.3+(i%2)*.3,2);return [mkShot(GM.s,arcC(gx(29.5+i*.35,51.2+i*.2),B,5),.085,0xff5a2a),4.5+i*.16,B,mkFl()];});
function mkFl(){const g=glowQ(0xffe2b0,1);g.visible=false;GM.s.add(g);return g;}
const FLY=(L,t,d)=>L.forEach(([f,t0,B,g])=>{const p=(t-t0)/d;f(clamp(p,0,1.01),.34,1.5);const e=t-t0-d;g.visible=e>0&&e<.7;if(g.visible){g.position.copy(B);g.scale.setScalar(3.6*Math.exp(-e*3)+.3);g.material.opacity=1-e/.7;}});
// cierre: bomba y misil frente a frente, encima del mapa
const CL=(()=>{const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xdfeaff,0x3a2a1c,1.5));const k=new THREE.DirectionalLight(0xffe6c4,3.6);k.position.set(-6,8,10);s.add(k);const k2=new THREE.DirectionalLight(0xff7a3a,2.2);k2.position.set(8,-9,3);s.add(k2);const A=new THREE.Group(),B=new THREE.Group();const b=mkMOAB();b.rotation.z=-Math.PI/2;A.add(b);const m=mkMisil();m.rotation.z=Math.PI/2;B.add(m);s.add(A,B);
 const F=puffs(s,26,1),S=puffs(s,40);const cam=new THREE.PerspectiveCamera(20,W/H,.1,900);
 return {s,cam,go(t){const a=eo(clamp((t-.5)/2.0,0,1)),c=eo(clamp((t-3.5)/1.2,0,1));A.position.set(-2.55,lerp(15,3.3,a)+Math.sin(t*.9)*.08,0);A.rotation.y=t*.28+.5;A.scale.setScalar(1.2);B.visible=t>3.5;B.position.set(2.55,lerp(-17,2.5,c)+Math.sin(t*1.1+1)*.08,0);B.rotation.y=-t*.25+.3;B.scale.setScalar(.66);
  const y0=B.position.y-5.7;F.forEach((p,i)=>{const q=((t*1.9+i/26)%1);p.visible=B.visible;p.position.set(2.55+Math.sin(i*7.1)*.10*q,y0-q*3.6,0);p.scale.setScalar(lerp(.95,1.5,q));p.material.color.setRGB(1.,lerp(.85,.32,q),lerp(.55,.06,q));p.material.opacity=(1-q)*.75;});S.forEach((p,i)=>{const q=((t*.55+i/40)%1);p.visible=B.visible;p.position.set(2.55+Math.sin(i*3.7)*1.1*q,y0-2.4-q*9,-1);p.scale.setScalar(1.2+q*3.8);p.material.color.setRGB(lerp(.95,.45,q),lerp(.72,.43,q),lerp(.52,.44,q));p.material.opacity=.42*(1-q)*clamp(q*5,0,1);});
  look(cam,V3(0,.4,42),V3(0,.4,0),20);}};})();
const off=()=>{HI.forEach(h=>h[2](h[0],-1,1));[MI,MK,MS5].forEach(L=>FLY(L,-9,1));};
const SHOTS=[
 t=>{off();gmGo(t,.52);const k=tz(t/7.2,.2);GM.at(V3(gx(24,49.5).x,lerp(136,122,k),gx(24,49.5).z+lerp(44,38,k)),gx(29.6,48.4),24);HI.forEach(([p,t0,f])=>f(p,t-t0+.25,1.9));return [[GM.s,GM.cam]];},
 t=>{off();gmGo(t,.28);const k=tz(t/7.2,.2);GM.at(V3(gx(24,45).x,lerp(108,100,k),gx(24,45).z+lerp(40,36,k)),gx(28.6,44.8),24);FLY(MI,t,1.7);FLY(MK,t,1.0);FLY(MS5,t,1.3);return [[GM.s,GM.cam]];},
 t=>{off();gmGo(t,.82);const k=t/12;GM.at(V3(gx(24,49).x,lerp(130,121,k),gx(24,49).z+lerp(42,39,k)),gx(29.6,49),24);CL.go(t);return [[GM.s,GM.cam],[CL.s,CL.cam]];},
 t=>{off();gmGo(t,.30);const k=tz(t/6,.2);GM.at(V3(gx(25,53.6).x,lerp(50,46,k),gx(25,53.6).z+lerp(18,16.5,k)),gx(27.7,53.6),24);return [[GM.s,GM.cam]];}];
function labels(i,t){let o=DEFI;const c=GM.cam;
 if(i==0){o+=nom(t+1,{y1:1020});for(const [k,n,a,dx,dy] of [['TEH','TEHERÁN',.1,0,-74],['ISF','ISFAHÁN',.7,0,86],['QOM','QOM',1.2,-120,20],['MAS','MASHHAD',1.8,0,-74]])o+=T3(n,gx(...CIU[k]),c,t-a,31,'#ffd9b0',dx,dy);
  o+=T1('ESTADOS UNIDOS E IRÁN|OTRA VEZ EN GUERRA',300,t+.3,84);
  const k=t+.4;o+=flag('us',VX(262),VY(1420),k,1.5)+flag('il',VX(420),VY(1420),k-.15,1.5)+flag('ir',VX(818),VY(1420),k-.3,1.5)+txt('CONTRA',VX(622),VY(1436),46,'#fff',fade(k-.3));}
 if(i==1){o+=nom(t+1);o+=T1('¿CÓMO RESPONDIÓ IRÁN?',320,t+.3,90,'#fff',1.7)+T1('DECENAS DE MISILES|CONTRA ISRAEL',300,t-1.5,98,'#fff',2.3)+T1('Y OTROS HACIA KUWAIT|Y ARABIA SAUDITA',300,t-3.9,92);
  const f=proj(gx(31.9,33.6),c);o+=flag('il',f[0]-20,f[1]-96,t-1.3,.95);}
 if(i==2){o+=flag('us',VX(300),VY(400),t-2.2,1.35)+flag('ir',VX(780),VY(400),t-3.9,1.35)+T1('ESTO NO HA TERMINADO',330,t-.1,92,'#fff',1.9)+T1('LA BOMBA MÁS GRANDE',1330,t-2.4,68,'#fff',1.9)+T1('SOLO NECESITA|QUE PASE UN MISIL',1310,t-4.5,80,'#fff',2.0)+T1('¿QUIÉN VA A CEDER|PRIMERO?',1310,t-6.6,104,'#ffd21a');}
 if(i==3){o+=paises(['IRÁN','ARABIA SAUDITA','KUWAIT','OMÁN','EMIRATOS'],t+1,{cam:c,xy:GM.xy,pos:{IRÁN:[30.6,54.6],'ARABIA SAUDITA':[24.6,49.3],OMÁN:[22.6,57.6]},y1:1500});o+=T3('CATAR',gx(25.3,51.2),c,t+1,28,'#fff',0,10);o+=ruta(c,t);o+=T1('EL EJÉRCITO LO CONFIRMÓ',330,t+.1,88,'#fff',1.6)+T1('SOBRE UNA ISLA DE LA|GUARDIA REVOLUCIONARIA',300,t-1.7,90);o+=T3('ESTRECHO DE ORMUZ',gx(26.55,56.45),c,t-2.6,38,'#fff',60,-54);}
 return o;}
const BARCO=[[29.3,49.1],[28.2,50.3],[27.0,51.6],[26.2,53.2],[25.9,54.7],[26.3,55.9],[26.55,56.45],[26.0,56.9],[25.2,57.6],[24.4,59.0]];
function ruta(c,t){const P=BARCO.map(p=>proj(gx(p[0],p[1]),c));const n=P.length-1;const at=u=>{const q=clamp(u,0,.9999)*n,i=Math.floor(q),f=q-i,g=k=>P[clamp(k,0,n)];const h=j=>{const a=g(i-1)[j],b=g(i)[j],d=g(i+1)[j],e=g(i+2)[j];return .5*(2*b+(d-a)*f+(2*a-5*b+4*d-e)*f*f+(3*b-a-3*d+e)*f*f*f);};return [h(0),h(1)];};let D='';const U=clamp(t/2.4,0,1);for(let k=0;k<=80*U;k++){const q=at(k/80);D+=(k?'L':'M')+q[0].toFixed(1)+','+q[1].toFixed(1);}let o=`<path d="${D}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 15" stroke-linecap="round" opacity=".9"/>`;for(let b=0;b<5;b++){const u=.02+b*.19+t*.022;if(u>U||u>.98)continue;const a=at(u),q=at(u+.01),an=Math.atan2(q[1]-a[1],q[0]-a[0])*180/Math.PI;o+=`<g transform="translate(${a[0]},${a[1]}) rotate(${an})" filter="url(#sh)"><path d="M-34,-7.5H20L36,0L20,7.5H-34L-37,0Z" fill="#8c2f26" stroke="#e9e2d6" stroke-width="2.4"/><path d="M-20,0H22" stroke="#d8d2c4" stroke-width="2.6"/><rect x="-33" y="-5.6" width="9" height="11.2" fill="#f4f1ea"/></g>`;}return o;}
