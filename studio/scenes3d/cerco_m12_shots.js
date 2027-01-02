//CUTS=[0,9,14.6,21.4]
//PARTS=cerco_comun,cerco_comun3,iran_modelos,iran_comun,iran_banderas
// ===== Irán 6 · hoy: 0 «destruimos sus bases», sin pruebas · 1 Catar · 2 Kuwait y Egipto =====
const GM=mkMap('G',56,-5,18,80,2.5,3.4,620),gx=(a,b,h)=>GM.xy(a,b,h||0);
Object.assign(PAISES,{CATAR:[24.55,51.3,30],BARÉIN:[26.5,50.1,28]});
const gmGo=(t,n)=>{GM.go(t);const u=GM.u;u.n.value=TX.Gnight;u.pa.value=.72;u.night.value=n;u.lite.value=1.2;u.off.value=0;u.fog.value.setRGB(.78,.72,.68);u.f0.value=75;u.f1.value=210;GM.out.visible=false;GM.sky.visible=false;if(!GM.s.background)GM.s.background=new THREE.Color().setRGB(.30,.36,.46);};
const R0=rng(70),SIL=[[30.2,51.6],[28.9,52.6],[31.6,49.8],[33.6,48.6],[27.8,54.4]],BA=[[29.35,47.52],[26.21,50.61],[25.12,51.32],[24.06,47.58],[24.25,54.55]];
const MI=Array.from({length:20},(_,i)=>{const a=SIL[i%5],b=BA[(i*3)%5],A=gx(a[0]+(R0()-.5)*.8,a[1]+(R0()-.5)*.8,.3),B=gx(b[0]+(R0()-.5)*.25,b[1]+(R0()-.5)*.25,.4);const f=glowQ(0xffd9a0,1);GM.s.add(f);return [mkShot(GM.s,arcC(A,B,5+R0()*3),.11,0xff4a1a),2.2+i*.13,B,f];});
const FLY=(t,d)=>MI.forEach(([f,t0,B,g])=>{const p=(t-t0)/d;f(clamp(p,0,1.01),.36,1.7);const e=t-t0-d;g.visible=e>0&&e<.8;if(g.visible){g.position.copy(B);g.scale.setScalar(4*Math.exp(-e*3)+.3);g.material.opacity=1-e/.8;}});
// anillo que late en el lugar confirmado
const AN=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.9,1,64),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,depthTest:false,toneMapped:false,fog:false}));m.rotation.x=-Math.PI/2;m.renderOrder=6;GM.s.add(m);return m;});
const late=(p,t,z)=>AN.forEach((m,k)=>{const q=(t*.4+k/3)%1;m.visible=t>0;if(p)m.position.copy(p).setY(.45);m.scale.setScalar(.2+q*z);m.material.opacity=.95*(1-q);});
const EK=mkBeam(GM.s,arcC(gx(30.0,31.2,.4),gx(29.3,47.9,.4),9),.10,0xffd21a,200);
const SHOTS=[
 t=>{gmGo(t,.28);FLY(t,1.5);late(0,-1,1);EK(0,0);const k=tz(t/9,.2);GM.at(V3(gx(24,49.5).x,lerp(56,52,k),gx(24,49.5).z+lerp(32,30,k)),gx(28.0,49.5),30);return [[GM.s,GM.cam]];},
 t=>{gmGo(t,.28);FLY(-9,1);late(gx(25.29,51.53),t-3.2,3.2);EK(0,0);const k=tz(t/5.6,.2);GM.at(V3(gx(23.5,51.4).x,lerp(27,24.5,k),gx(23.5,51.4).z+lerp(15,13.6,k)),gx(26.9,51.4),30);return [[GM.s,GM.cam]];},
 t=>{gmGo(t,.28);FLY(-9,1);late(gx(29.3,47.9),t-.3,3.6);const e=sm((t-2.7)/1.4);EK(0,e,e>0?1:0);const k=tz(t/6.8,.2);GM.at(V3(gx(24,40.2).x,lerp(66,63,k),gx(24,40.2).z+lerp(37,35.5,k)),gx(29.6,40.2),30);return [[GM.s,GM.cam]];}];
const PN=['IRAK','ARABIA SAUDITA','KUWAIT','EMIRATOS','JORDANIA','SIRIA','CATAR','BARÉIN','OMÁN','YEMEN','EGIPTO','TURQUÍA','SUDÁN'];
function labels(i,t){let o=DEFI+DEFG;const c=GM.cam,N=L=>paises(L,t+1,{cam:c,xy:GM.xy,y1:1560});
 if(i==0){o+=N(t<5.3?PN:PN.filter(n=>n!='CATAR'&&n!='BARÉIN'))+T3('IRÁN',gx(31.8,54.6),c,t+1,60)+T1('LA GUERRA VOLVIÓ',300,t-.1,112,'#fff',1.9)+(t>2&&t<5.2?flag('ir',960,VY(215),t-2.1,1.7):'')+T1('IRÁN DICE:|«DESTRUIMOS SUS BASES»',400,t-2.2,96,'#fff',3.0)+T1('¿ES VERDAD?',300,t-5.3,136,'#ffd21a',1.1)+T1('NADIE LO|HA PROBADO',270,t-6.5,128);if(t>5.3)BA.forEach(([a,b],k)=>{const q=proj(gx(a,b,.4),c),e=t-5.4-k*.12;if(e>0){const z=.5+.5*back1(clamp(e/.35,0,1));o+=`<g transform="translate(${q[0]},${q[1]}) scale(${z})"><circle r="44" fill="#0b1420" stroke="#ffd21a" stroke-width="7"/>${txt('?',0,24,66,'#ffd21a')}</g>`;}});}
 if(i==1){const q=proj(gx(25.29,51.53,.4),c);o+=N(['ARABIA SAUDITA','EMIRATOS','BARÉIN','KUWAIT','IRAK'])+T3('IRÁN',gx(28.6,53.4),c,t+1,60)+T1('LO QUE SÍ SE SABE',300,t+.1,108,'#fff',3.3)+T1('CATAR: DAÑOS EN LA|EMBAJADA DE EE. UU.',260,t-3.4,98)+flag('qa',q[0],q[1]-130,t-3.3,1.5);}
 if(i==2){const q=proj(gx(29.3,47.9,.4),c),w=proj(gx(27.6,31.0,.4),c);o+=N(['IRAK','ARABIA SAUDITA','SIRIA','TURQUÍA','SUDÁN','YEMEN','JORDANIA'])+T3('IRÁN',gx(33.4,51.0),c,t+1,48)+T1('KUWAIT: TRES|EGIPCIOS MUERTOS',260,t-.5,108,'#fff',2.6)+T1('EN UNA GUERRA|QUE NO ERA SUYA',260,t-3.2,112)+flag('kw',q[0],q[1]-100,t-.3,1.25)+flag('eg',w[0],w[1],t-2.5,1.35);}
 return o;}
