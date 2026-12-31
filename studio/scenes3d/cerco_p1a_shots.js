//CUTS=[0,7.1,10.6,15.2,18.4,23.8,29.8]
//PARTS=cerco_comun,cerco_modelos,cerco_f35,cerco_cazajp,cerco_fondo
// ===== 1. SALIR POR LA FUERZA · tomas de mapa: 0 la fila de islas · 1 amigas de EE. UU. · 2 los huecos · 3 en paz pasa · 4 le falta una puerta · 5 la del medio =====
const I=(a,b)=>MW.idx(xy(a,b));const gM=I(25.45,126.4),gB=I(20.1,121.2),gO=I(29.8,130.2),gT=I(23.6,121.3);
const GAPS=[[gO-1,gO+1],[gM-2,gM+3],[gB-1,gB+3]];const gc=k=>MW.BP[Math.round((GAPS[k][0]+GAPS[k][1])/2)].clone();
const lineC=new THREE.CatmullRomCurve3(MW.BP.map(p=>p.clone().setY(.35)));const LN=mkBeam(MW.s,lineC,.13,0x3fb4ff,320);
const P3=mkJP();P3.scale.setScalar(.085);P3.visible=false;MW.s.add(P3);
// lazos de luz EE. UU. -> aliados
const USP=xy(25,146,1);const AL=[xy(35.6,138.5,.6),xy(23.8,121,.6),xy(14.5,121.3,.6)];const LK=AL.map(p=>{const m=p.clone().lerp(USP,.5).setY(13);return mkBeam(MW.s,new THREE.QuadraticBezierCurve3(USP,m,p),.10,0x3fa0ff,90);});
// flechas de paso por los huecos
function mkArrow(c,n){const L=9.5,sh=new THREE.Shape();[[0,-.55],[L-2.6,-.42],[L-2.6,-1.35],[L,0],[L-2.6,1.35],[L-2.6,.42],[0,.55]].forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const g=new THREE.ShapeGeometry(sh);g.rotateX(-Math.PI/2);
 const u={k:{value:0},t:{value:0}};const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:'varying float x;void main(){x=position.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying float x;uniform float k,t;void main(){float a=smoothstep(0.,2.6,x)*step(x,k*${L.toFixed(1)}+.01);float b=smoothstep(.75,1.,fract(x*.22-t*1.1));gl_FragColor=vec4(mix(vec3(1.,.16,.07),vec3(1.,.85,.6),b*.7),a*.95);}`}));
 m.position.copy(c).addScaledVector(n,-L*.95).setY(.22);m.rotation.y=Math.atan2(-n.z,n.x);m.visible=false;MW.s.add(m);return (a,q)=>{m.visible=q>0;u.k.value=q;u.t.value=O.t.value;};}
const PASS=[0,1,2].map(k=>{const c=gc(k),i=Math.round((GAPS[k][0]+GAPS[k][1])/2);const tg=MW.BP[i+1].clone().sub(MW.BP[i-1]).normalize();let n=V3(-tg.z,0,tg.x);if(n.x<0)n.negate();if(k==2)n=V3(1,0,.12).normalize();return {c,n,b:mkArrow(c,n)};});
const fleet=(o,d,t,n)=>{const sd=V3(-d.z,0,d.x);for(let i=0;i<n;i++){const r=Math.ceil((Math.sqrt(8*i+9)-3)/2),st=i-r*(r+1)/2-r/2;MW.put(MW.CN[i],o.clone().addScaledVector(d,-r*2.7).addScaledVector(sd,st*2.5),d,t+i);}};
const res=t=>{FONDO();MW.reset(t);LN(0,0);LK.forEach(f=>f(0,0));PASS.forEach(p=>p.b(0,0));P3.visible=false;};
const SHOTS=[
 // 0 · la flota sale… la cámara sube: una fila de islas, como una cerca
 t=>{res(t+100);O.cn.value=1;O.f0.value=80;O.f1.value=170;O.pa.value=1;O.bd.value=.7;const d=V3(.86,0,.5).normalize();fleet(xy(28.4,126.0).addScaledVector(d,Math.min(t,3.2)*1.5),d,t,9);
  LN(0,ease(clamp((t-3.1)/1.7,0,1)));if(t>4.75)MW.cage(t-4.75,{sp:.012,rise:1});
  const u=ease(clamp((t-1.1)/3.2,0,1));MW.at(mix(xy(28.4,126.0,4.2).addScaledVector(d,-14.5+t*1.4),xy(7.5+t*.1,128.5,72),u),mix(xy(27.6,128.2,1),xy(23.8,126.2,0),u),lerp(50,42,u));return [[MW.s,MW.cam]];},
 // 1 · Japón, Taiwán, Filipinas: todas amigas de Estados Unidos
 t=>{res(t+120);O.cn.value=1;O.pa.value=1;O.bd.value=.8;O.f0.value=95;O.f1.value=190;MW.cage(99);LK.forEach((f,k)=>f(0,ease(clamp((t-2.0-k*.12)/.7,0,1))));
  const u=t/3.5;MW.at(xy(lerp(3,4.5,u),lerp(131.5,130.5,u),lerp(64,60,u)),xy(24.0,129.5,0),46);return [[MW.s,MW.cam]];},
 // 2 · los huecos: vuelo bajo a lo largo de la cerca, de norte a sur
 t=>{res(t+140);O.cn.value=.9;O.pa.value=1;O.bd.value=.7;O.f0.value=60;O.f1.value=150;MW.cage(99,{gaps:GAPS});
  PASS.forEach((p,k)=>{const e=t-.3-k*.5;const q=clamp(e/.8,0,1);p.b(0,ease(q));});
  const u=ease(t/4.8);MW.at(mix(xy(33.5,120.6,19),xy(22.6,113.4,20),u),mix(xy(27.4,128.4,1),xy(21.8,122.6,1),u),46);return [[MW.s,MW.cam]];},
 // 3 · en paz China pasa por Miyako y un avión japonés la mira desde arriba
 t=>{res(t+160);O.cn.value=1;O.pa.value=1;O.bd.value=.6;MW.cage(99,{gaps:GAPS});const c=gc(1),d=PASS[1].n;const sd=V3(-d.z,0,d.x);
  [[0,0],[-3.0,.9],[-3.2,-.9]].forEach(([a,b],i)=>MW.put(MW.CN[i],c.clone().addScaledVector(d,a-3.2+t*1.9).addScaledVector(sd,b),d,t));
  const u=t/3.2;P3.visible=true;MW.CN.forEach(g=>g.userData.d.userData.big&&g.userData.d.userData.big.scale.setScalar(.6));const dir=sd.clone().multiplyScalar(-1).addScaledVector(d,.35).normalize();P3.position.copy(c).addScaledVector(d,-1.2+t*1.9).addScaledVector(sd,lerp(3.0,-2.0,u)).setY(5.2);P3.rotation.set(0,Math.atan2(-dir.z,dir.x),0);P3.rotateX(.22);
  MW.at(c.clone().addScaledVector(d,lerp(7.6,9.6,u)).addScaledVector(sd,lerp(-3.4,-2.2,u)).setY(lerp(7.2,6.7,u)),c.clone().addScaledVector(d,lerp(-2.2,2.4,u)).setY(3.0),48);return [[MW.s,MW.cam]];},
 // 4 · no le faltan barcos, le falta una puerta: la flota parada detrás de la cerca al atardecer
 t=>{res(t*.6+180);MW.sunrise();O.cn.value=1;O.pa.value=.8;O.bd.value=.5;O.f0.value=60;O.f1.value=135;MW.cage(99);const c=gc(1),d=PASS[1].n,sd=V3(-d.z,0,d.x);
  for(let i=0;i<9;i++){const r=Math.floor(i/3),k=i%3-1;MW.put(MW.CN[i],c.clone().addScaledVector(d,-2.6-r*2.9+Math.min(.5,t*.25)).addScaledVector(sd,k*2.7+(r%2)*.9),d,t*.6+i);}
  const u=ease(t/5.6);MW.at(c.clone().addScaledVector(d,lerp(-14.5,-22,u)).addScaledVector(sd,lerp(3.8,1,u)).setY(lerp(2.6,10.5,u)),c.clone().addScaledVector(d,lerp(1,-1,u)).setY(lerp(3.0,1.4,u)),46);return [[MW.s,MW.cam]];},
 // 5 · ¿por qué no quitarle una a la cerca? Justo la del medio
 t=>{res(t+200);O.cn.value=1;O.pa.value=1;O.bd.value=.7;O.f0.value=75;O.f1.value=150;const h=clamp((t-2.9)/.8,0,1);MW.cage(99,{hot:[gT-5,gT+5,h],sink:[gT-5,gT+5,clamp((t-4.2)/1.0,0,1.25)]});
  const u=ease(clamp(t/3.4,0,1)),v=ease(clamp((t-3.2)/2.8,0,1));const p=mix(xy(14,137,30),xy(17.2,128.5,14),u),q=mix(xy(25.5,125,1),xy(23.6,121,1.6),u);MW.at(p.add(V3(-v*2.2,-v*2.0,-v*2.4)),q,42);return [[MW.s,MW.cam]];},
];
function labels(i,t){let o='';
 if(i==0){o+=name(xy(33,109,.5),'CHINA',t-2.7,84);o+=paises(['JAPÓN','TAIWÁN','FILIPINAS',...['COREA DEL SUR','COREA DEL NORTE','VIETNAM','MONGOLIA','LAOS','CAMBOYA','MALASIA']],t-3.0,{tw:1,k:.95,pos:{JAPÓN:[36.4,137.8],TAIWÁN:[21.6,122.4],FILIPINAS:[14.2,116.2],'COREA DEL SUR':[35.9,127.8]}});o+=big('UNA FILA DE ISLAS',1400,960,t<5.0?t-3.5:0,84);o+=big('COMO UNA CERCA',1400,960,t-5.0,96);}
 if(i==1){o+=paises(['CHINA',...['COREA DEL SUR','COREA DEL NORTE','VIETNAM','MONGOLIA','LAOS','CAMBOYA','MALASIA']],t-.1,{k:.95,pos:{CHINA:[33,108],'COREA DEL SUR':[35.4,127.0]}});[['jp','JAPÓN',xy(36.4,137.5,.6),0],['tw','TAIWÁN',xy(23.6,121,.6),.85],['ph','FILIPINAS',xy(14.5,121.3,.6),1.55]].forEach(([f,n,p,a],k)=>{const [x,y]=proj(p,MW.cam);o+=flag(f,x+(k?-96:0),y,t-a-.05,1.05);if(t>a+.1)o+=txt(n,x+(k?-170:0),y+(k?16:112),52,'#fff',fade(t-a-.1),k?'end':'middle');});const [x,y]=proj(USP,MW.cam);o+=flag('us',x,y,t-2.0,1.5);if(t>2.1)o+=txt('ESTADOS UNIDOS',x,y+150,56,'#fff',fade(t-2.1));}
 if(i==2){o+=paises(['CHINA','TAIWÁN','COREA DEL SUR','FILIPINAS'],t-.2,{tw:1,pos:{CHINA:[28.5,115.5],TAIWÁN:[23.4,120.2],'COREA DEL SUR':[35.9,127.6],FILIPINAS:[17,121.6]}});[['OSUMI',.35],['MIYAKO',.95],['BASHI',2.0]].forEach(([n,a],k)=>{const p=gc(k);o+=name(p.setY(8.2),n,t-a,54);});o+=big('POR AHÍ TIENE QUE PASAR TODO',960,985,t-2.7,84);}
 if(i==3){o+=name(P3.position.clone().add(V3(0,.62,0)),'AVIÓN JAPONÉS',t-.7,56);}
 if(i==4){o+=big('NO LE FALTAN BARCOS',960,970,t<3.7?t-1.9:0,92);o+=big('LE FALTA UNA PUERTA',960,970,t-3.7,108);}
 if(i==5){o+=paises(['CHINA','JAPÓN','FILIPINAS','COREA DEL SUR','VIETNAM'],t-.1,{pos:{CHINA:[32.5,111],JAPÓN:[36,137.5],'COREA DEL SUR':[36,127.8],FILIPINAS:[16,121.4]}});o+=name(xy(21.9,122.6,.3),'TAIWÁN',t-2.9,72);if(t>3.2&&t<4.6){const [x,y]=proj(xy(23.6,121,1.6),MW.cam);o+=target(x,y,190,t-3.2);}o+=big('¿Y SI LE QUITA UNA?',960,970,t<4.4?t-1.6:0,96);o+=big('LA DEL MEDIO',960,970,t-4.4,120);}
 return o;}
