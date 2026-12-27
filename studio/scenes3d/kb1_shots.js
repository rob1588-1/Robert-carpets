//CUTS=[0,3.4,7.0,10.4,14.4,18.4,22.0,26.0,30.0]
// ===== El hombre que caminó de Chile a Inglaterra · PARTE 1: Punta Arenas → Darién → Panamá =====
const LAYS={am:['cl','co','pa','dar','bord']};
for(const r in LAYS){ld(r+'_day','kb_'+r+'_day.jpg');ld(r+'_night','kb_'+r+'_night.jpg');LAYS[r].forEach(k=>ld(r+'_'+k,'kb_'+r+'_'+k+'.png'));}
function flatMap(key,L0,L1,A0,A1,Wm,imgW,imgH,keys){const s=new THREE.Scene();s.background=new THREE.Color(0x02040a);lights(s);
 const Hm=Wm*imgH/imgW;const my=l=>Math.log(Math.tan((90+l)*Math.PI/360));const m0=my(A1),m1=my(A0);
 const xy=(lat,lon,h)=>V3((lon-L0)/(L1-L0)*Wm-Wm/2,h||0,-((my(lat)-m0)/(m1-m0)*Hm-Hm/2));
 const mk=(k,y)=>{const mt=new THREE.MeshBasicMaterial({transparent:k!='day',opacity:k=='day'?1:0,depthWrite:false,depthTest:k=='day',toneMapped:false});const p=new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),mt);p.rotation.x=-Math.PI/2;p.position.y=y;p.userData.y0=y;p.renderOrder=Math.round(y*1000);s.add(p);return {k,mt,p};};
 const base=mk('day',0);base.mt=new THREE.ShaderMaterial({uniforms:{d:{value:null},n:{value:null},dm:{value:1},dy:{value:0}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D d,n;uniform float dm,dy;varying vec2 vU;void main(){vec3 a=texture2D(d,vU).rgb;vec3 b=texture2D(n,vU).rgb;float L=dot(b,vec3(.3,.59,.11));vec3 c=a*.13+b*.45+vec3(1.,.72,.38)*smoothstep(.05,.4,L)*.85;float e=smoothstep(0.,.04,vU.x)*smoothstep(1.,.96,vU.x)*smoothstep(0.,.04,vU.y)*smoothstep(1.,.96,vU.y);vec3 g=pow(a,vec3(.85))*1.12;float q=dot(g,vec3(.3,.59,.11));g=mix(vec3(q),g,1.25);float w=smoothstep(.13,.03,q)*step(a.r,a.b+.02);g=mix(g,vec3(.05,.2,.38)+a*.6,w*.85);c=mix(c*dm,g*mix(.75,1.,clamp(dm,0.,1.)),dy);gl_FragColor=vec4(mix(vec3(.02,.07,.15)*dy,c,e),1.);}'});base.p.material=base.mt;const LY={};keys.forEach((k,i)=>LY[k]=mk(k,.01+i*.004));
 const cam=new THREE.PerspectiveCamera(38,W/H,5,2000);
 return {s,cam,xy,LY,base,lay(o,dim){base.mt.uniforms.dm.value=(dim??.86)/.86;base.mt.uniforms.dy.value=window.CURD||0;s.background.setRGB(.008,.016*(1+2*(window.CURD||0)),.04*(1+1.6*(window.CURD||0)));Object.values(LY).forEach(l=>{l.mt.opacity=0;l.p.position.set(0,l.p.userData.y0,0);});for(const k in o)LY[k].mt.opacity=o[k]*(k=='bord'?1:.9);},
  move(k,dx,dy,dz){LY[k].p.position.set(dx,LY[k].p.userData.y0+dy,dz);},
  viewW(T,h,back){cam.position.copy(T).add(V3(0,h,h*back));cam.up.set(0,1,0);cam.lookAt(T);cam.updateProjectionMatrix();},
  view(lat,lon,h,back){const T=xy(lat,lon,0);cam.position.copy(T).add(V3(0,h,h*back));cam.up.set(0,1,0);cam.lookAt(T);cam.updateProjectionMatrix();},
  go(){if(!base.mt.uniforms.d.value&&TX[key+'_day']&&TX[key+'_night']){base.mt.uniforms.d.value=TX[key+'_day'];base.mt.uniforms.n.value=TX[key+'_night'];for(const k in LY){LY[k].mt.map=TX[key+'_'+k];LY[k].mt.needsUpdate=true;}}}};}
const AM=flatMap('am',-95,-30,16,-57,120,4096,5414,LAYS.am);
const lr=(a,b,u)=>a+(b-a)*clamp(u,0,1);
const RW=[[-53.16,-70.91],[-51.7,-72.4],[-48.5,-72.6],[-45.6,-72.1],[-41.5,-72.9],[-37.5,-72.4],[-33.45,-70.67],[-29.9,-71.25],[-23.65,-70.4],[-18.48,-70.3],[-16.4,-71.5],[-12.05,-77.04],[-8.1,-79.03],[-4.6,-80.3],[-0.18,-78.47],[2.4,-76.6],[4.6,-75.7],[6.25,-75.56],[8.09,-76.73],[8.16,-77.69],[8.6,-78.4],[8.98,-79.52]];
const RC=new THREE.CatmullRomCurve3(RW.map(([a,b])=>AM.xy(a,b,.3)),false,'centripetal');
// progreso de la ruta en cada punto clave
const PR={sant:.30,lima:.58,col:.80,darA:.86,pan:1};
function route(S,prog,col){if(prog<=0)return '';const P=[];const N=Math.max(2,Math.round(300*prog));for(let i=0;i<=N;i++){const q=proj(RC.getPoint(i/N*prog),S.cam);if(q[2]<1&&q[1]>-400&&q[1]<2400)P.push(q);}if(P.length<2)return '';
 const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');const h=P[P.length-1];const pl=.5+.5*Math.sin(performance.now?0:0);
 return `<path d="${d}" fill="none" stroke="${col}" stroke-width="30" stroke-opacity=".18" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="12" stroke-opacity=".45" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fffbe0" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;}
function head(S,prog,t){const [x,y]=proj(RC.getPoint(clamp(prog,0,1)),S.cam);const ph=(t*1.2)%1;
 return `<circle cx="${x}" cy="${y}" r="${18+60*ph}" fill="none" stroke="#ffd21a" stroke-width="5" opacity="${1-ph}"/><circle cx="${x}" cy="${y}" r="30" fill="#ffd21a" opacity=".3"/><circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="#ffd21a" stroke-width="6"/>`;}
function pulseLL(S,lat,lon,t,col,r){const [x,y]=proj(S.xy(lat,lon,0),S.cam);let o='';for(let j=0;j<3;j++){const ph=(t*.8+j/3)%1;o+=`<circle cx="${x}" cy="${y}" r="${(r||70)*(.2+ph)}" fill="none" stroke="${col}" stroke-width="5" opacity="${(1-ph)*.9}"/>`;}return o;}
const headW=p=>RC.getPoint(clamp(p,0,1)).setY(0);
const SHOTS=[
 // 0: Sudamérica entera, salida en Punta Arenas
 t=>{AM.go();AM.lay({bord:.9});const u=ease(clamp(t/3.4,0,1));AM.view(lr(-30,-33,u),-61,lr(235,215,u),.42);return [[AM.s,AM.cam]];},
 // 1: la promesa: sin motor
 t=>{AM.go();AM.lay({bord:.8},.55);AM.view(-31,-61,lr(215,208,t/3.6),.42);return [[AM.s,AM.cam]];},
 // 2: Punta Arenas de cerca, Chile
 t=>{AM.go();AM.lay({cl:clamp((t-.2)/.8,0,1),bord:.9});const u=ease(clamp(t/3.4,0,1));AM.view(lr(-46,-50.5,u),lr(-69,-70.5,u),lr(150,85,u),.45);return [[AM.s,AM.cam]];},
 // 3: camina hacia el norte (Patagonia → Santiago → Atacama)
 t=>{AM.go();AM.lay({cl:.55,bord:.9});const p=lr(0,.42,(t-.2)/3.6);const T=headW(p);AM.viewW(T.add(V3(0,0,-8)),125,.45);return [[AM.s,AM.cam]];},
 // 4: Perú y Ecuador
 t=>{AM.go();AM.lay({cl:.4,bord:.9});const p=lr(.42,.78,t/3.8);const T=headW(p);AM.viewW(T.add(V3(0,0,-8)),130,.45);return [[AM.s,AM.cam]];},
 // 5: Colombia
 t=>{AM.go();AM.lay({co:clamp((t-.2)/.7,0,1),bord:.9});const p=lr(.78,.86,t/3.4);const u=ease(clamp(t/3.6,0,1));AM.view(lr(2,5.5,u),lr(-75,-76,u),lr(125,105,u),.45);return [[AM.s,AM.cam]];},
 // 6: el Tapón del Darién
 t=>{AM.go();const f=.65+.35*Math.sin(t*5);AM.lay({co:.5,dar:clamp((t-.2)/.6,0,1)*f,bord:.9});const u=ease(clamp(t/4,0,1));AM.view(lr(6.0,7.9,u),lr(-77,-77.8,u),lr(85,34,u),.5);return [[AM.s,AM.cam]];},
 // 7: lo cruza a pie hasta Panamá
 t=>{AM.go();AM.lay({co:.35,dar:.5,pa:clamp((t-1.8)/.8,0,1),bord:.9});const u=ease(clamp(t/4,0,1));AM.view(lr(7.9,8.0,u),lr(-77.8,-78.8,u),lr(34,44,u),.5);return [[AM.s,AM.cam]];},
];
window.FASTS={};
const TOPS={0:['1998','SALIÓ A PIE DESDE EL SUR DE CHILE',.2],1:['LA PROMESA','VOLVER A SU CASA EN INGLATERRA',.2],2:['KARL BUSHBY','EXPARACAIDISTA BRITÁNICO · 29 AÑOS',.2],3:['PASO A PASO','HACIA EL NORTE',.2],
 4:['TODA SUDAMÉRICA','CHILE · PERÚ · ECUADOR',.2],5:['COLOMBIA','LA PRUEBA MÁS PELIGROSA',.2],6:['TAPÓN DEL DARIÉN','SELVA SIN CARRETERAS · PANTANOS',.2],7:['SALIÓ VIVO','Y EN PANAMÁ… A LA CÁRCEL',.2]};
function mtx(S,lat,lon,txt,sz,e,col,dy){if(e<=0)return '';const [x,y,z]=proj(S.xy(lat,lon,0),S.cam);if(z>1||x<40||x>1040||y<560||y>1720)return '';return `<text x="${x}" y="${y+(dy||0)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz}" fill="${YEL(col||'#fff')}" opacity="${clamp(e/.3,0,1)}" filter="url(#sh)" letter-spacing="2">${txt}</text>`;}
function dot(S,lat,lon,e,col){if(e<=0)return '';const [x,y]=proj(S.xy(lat,lon,0),S.cam);return `<circle cx="${x}" cy="${y}" r="11" fill="${col||'#fff'}" stroke="#000" stroke-width="3" opacity="${clamp(e/.2,0,1)}"/>`;}
function pathSVG(S,pts,prog,col,wd,dash){if(prog<=0)return '';const C=new THREE.CatmullRomCurve3(pts.map(([a,b])=>S.xy(a,b,.3)));const P=[];for(let i=0;i<=60*prog;i++)P.push(proj(C.getPoint(i/60),S.cam));if(P.length<2)return '';
 const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');const a=P[P.length-1],b=P[Math.max(0,P.length-4)];const g=Math.atan2(a[1]-b[1],a[0]-b[0]),hs=wd*2.6;
 return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd*2.4}" stroke-opacity=".25" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:''}/>`+(dash?'':`<path d="M${a[0]+Math.cos(g)*hs*.6} ${a[1]+Math.sin(g)*hs*.6} L${a[0]+Math.cos(g+2.5)*hs} ${a[1]+Math.sin(g+2.5)*hs} L${a[0]+Math.cos(g-2.5)*hs} ${a[1]+Math.sin(g-2.5)*hs} Z" fill="${col}" stroke="#000" stroke-width="2"/>`);}
function stamp(txt,e,col,y){if(e<=0)return '';const k=1+.35*(1-eo(clamp(e/.3,0,1)));const w=txt.length*46+80;return `<g transform="translate(540,${y||1450}) scale(${k})" opacity="${clamp(e/.15,0,1)}"><rect x="${-w/2}" y="-70" width="${w}" height="130" rx="14" fill="rgba(0,0,0,.6)" stroke="${col}" stroke-width="8"/><text y="32" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="${col}" letter-spacing="4">${txt}</text></g>`;}

function icon(k,x,y,e){if(e<=0)return '';const s=clamp(e/.3,0,1),k2=1+.3*(1-eo(s));let g='';
 if(k=='car')g=`<path d="M-62,10 L-50,-14 Q-44,-26 -30,-26 L30,-26 Q44,-26 50,-14 L62,10 L62,26 L-62,26Z" fill="#fff"/><path d="M-38,-18 L-28,-2 L28,-2 L38,-18Z" fill="#1b2430"/><circle cx="-36" cy="28" r="13" fill="#1b2430" stroke="#fff" stroke-width="5"/><circle cx="36" cy="28" r="13" fill="#1b2430" stroke="#fff" stroke-width="5"/>`;
 if(k=='plane')g=`<path d="M0,-62 Q8,-62 8,-46 L8,-14 L62,14 L62,26 L8,10 L8,40 L24,52 L24,60 L0,54 L-24,60 L-24,52 L-8,40 L-8,10 L-62,26 L-62,14 L-8,-14 L-8,-46 Q-8,-62 0,-62Z" fill="#fff"/>`;
 if(k=='ship')g=`<path d="M-66,6 L66,6 L48,38 L-52,38Z" fill="#fff"/><rect x="-36" y="-22" width="58" height="28" fill="#fff"/><rect x="-24" y="-16" width="10" height="10" fill="#1b2430"/><rect x="-6" y="-16" width="10" height="10" fill="#1b2430"/><rect x="6" y="-46" width="14" height="24" fill="#fff"/><path d="M-70,50 Q-52,40 -35,50 T0,50 T35,50 T70,50" fill="none" stroke="#7fd0ff" stroke-width="5"/>`;
 return `<g transform="translate(${x},${y}) scale(${k2})" opacity="${s}"><circle r="105" fill="rgba(8,12,20,.85)" stroke="#fff" stroke-width="5"/>${g}<line x1="-74" y1="-74" x2="74" y2="74" stroke="#ff2a1a" stroke-width="16" stroke-linecap="round" opacity="${clamp((e-.35)/.2,0,1)}"/></g>`;}
function lock(x,y,e){if(e<=0)return '';const s=clamp(e/.3,0,1),k=1+.4*(1-eo(s));return `<g transform="translate(${x},${y}) scale(${k})" opacity="${s}"><circle r="70" fill="rgba(200,20,20,.9)" stroke="#fff" stroke-width="5"/><path d="M-20,-8 V-24 A20,20 0 0 1 20,-24 V-8" fill="none" stroke="#fff" stroke-width="9"/><rect x="-30" y="-10" width="60" height="44" rx="7" fill="#fff"/><circle cy="8" r="7" fill="#c81414"/></g>`;}
function yearChip(y,e){return chip(540,1600,String(y),e,'#ffd21a');}
function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);const S=AM;const m=(a,b,t,sz,e,c,dy)=>o+=mtx(S,a,b,t,sz,e,c,dy);
 const cn=(e)=>{m(-35,-71.5,'CHILE',30,e,'#cfd8e0');m(-36,-65,'ARGENTINA',34,e,'#cfd8e0');m(-10,-55,'BRASIL',40,e,'#cfd8e0');m(-17,-64.5,'BOLIVIA',30,e,'#cfd8e0');m(-9.5,-75,'PERÚ',34,e,'#cfd8e0');m(-1.4,-78.2,'ECUADOR',28,e,'#cfd8e0');m(3.8,-73,'COLOMBIA',32,e,'#cfd8e0');m(7.0,-66,'VENEZUELA',30,e,'#cfd8e0');};
 if(i==0){cn(lt-.6);o+=pulseLL(S,-53.16,-70.91,lt,'#ffd21a',90);o+=dot(S,-53.16,-70.91,lt-.2,'#ffd21a');m(-53.16,-70.91,'PUNTA ARENAS',34,lt-.8,'#ffd21a',-40);o+=chip(540,500,'1 DE NOVIEMBRE DE 1998',lt-1.4,'#ffd21a');}
 if(i==1){cn(1);o+=dot(S,-53.16,-70.91,1,'#ffd21a');['car','plane','ship'].forEach((k,j)=>o+=icon(k,250+j*290,1000,lt-.4-j*.45));o+=chip(540,1240,'NINGÚN VEHÍCULO CON MOTOR',lt-1.9,'#ff8a7a');o+=chip(540,1320,'NO VOLVER A CASA HASTA LLEGAR',lt-2.4,'#ffd21a');}
 if(i==2){o+=pulseLL(S,-53.16,-70.91,lt,'#ffd21a',80);o+=dot(S,-53.16,-70.91,1,'#ffd21a');m(-53.16,-70.91,'PUNTA ARENAS',40,lt-.3,'#ffd21a',-44);m(-47,-71.8,'CHILE',44,lt-.6,'#fff');m(-48,-68,'ARGENTINA',38,lt-.6,'#cfd8e0');m(-56.2,-68,'CABO DE HORNOS',26,lt-1,'#cfd8e0');
  o+=chip(540,1520,'EL FIN DEL MUNDO',lt-1.2,'#fff');}
 if(i>=3&&i<=7){const P=[0,0,0,lr(0,.42,(lt-.2)/3.6),lr(.42,.78,lt/3.8),lr(.78,.86,lt/3.4),.86,lr(.86,1,(lt-.3)/2.6)][i];o+=route(S,P,'#ffc21a');
  if(i==3||i==4){cn(1);o+=yearChip(i==3?(lt<2?1998:1999):(lt<2?1999:2000),i==3?lt-.4:1);m(-33.45,-70.67,'SANTIAGO',28,P>.3?1:0,'#fff',-28);m(-12.05,-77.04,'LIMA',28,P>.58?1:0,'#fff',-28);m(-0.18,-78.47,'QUITO',28,P>.74?1:0,'#fff',-28);}
  if(i==5){m(4.6,-74.08,'BOGOTÁ',28,lt-.6,'#fff',-26);m(9.0,-79.5,'PANAMÁ',34,lt-.8,'#cfd8e0');m(4.0,-75.6,'COLOMBIA',46,lt-.4,'#fff',60);}
  if(i==6){o+=pulseLL(S,8.0,-77.6,lt,'#ff3a2a',70);m(7.9,-77.75,'DARIÉN',40,lt-.6,'#ffd0c8',90);o+=chip(540,1600,'GRUPOS ARMADOS Y CONTRABANDISTAS',lt-2.2,'#ff8a7a');m(8.4,-78.9,'PANAMÁ',36,lt-.4,'#fff');m(6.6,-76.6,'COLOMBIA',36,lt-.4,'#fff');o+=chip(540,1520,'LA CARRETERA PANAMERICANA SE CORTA AQUÍ',lt-1.4,'#ff8a7a');}
  if(i==7){m(8.98,-79.52,'CIUDAD DE PANAMÁ',30,lt-1.6,'#fff',-30);m(6.6,-76.6,'COLOMBIA',34,1,'#fff');{const [x,y]=proj(S.xy(8.98,-79.52,0),S.cam);o+=lock(x,y-150,lt-2.0);}o+=stamp('18 DÍAS PRESO',lt-2.3,'#ff3a2a',1380);o+=chip(540,1600,'POR ENTRAR SIN VISADO',lt-2.8,'#ff8a7a');}
  o+=head(S,P,lt);}
 return o;}

// ---- menos amarillo (pedido del usuario): títulos y textos en blanco
function YEL(c){return (c=='#ffd21a'||c=='#ffc21a')?'#ffffff':c;}
function topL(a,b,e,y){if(e<=0)return '';const o=clamp(e/.2,0,1),k=1+.1*(1-eo(clamp(e/.3,0,1)));return `<g opacity="${o}" transform="translate(540,${y||330}) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="#fff" stroke="#000" stroke-width="2" filter="url(#sh)">${a}</text>`+(b?`<text y="70" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#e6ebf0" filter="url(#sh)">${b}</text>`:'')+'</g>';}
function chip(x,y,txt,e,col){if(e<=0)return '';col=YEL(col||'#fff');const o=clamp(e/.25,0,1);const w=txt.length*24+36;return `<g opacity="${o}"><rect x="${x-w/2}" y="${y-30}" width="${w}" height="56" rx="10" fill="rgba(0,0,0,.75)" stroke="${col=='#ffffff'?'rgba(255,255,255,.7)':col}" stroke-width="3"/><text x="${x}" y="${y+10}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="38" fill="${col}">${txt}</text></g>`;}

// escenas de día (pedido del usuario: no todo oscuro)
const DAYS=[2, 3, 6];SHOTS.forEach((f,i)=>{SHOTS[i]=t=>{window.CURD=DAYS.includes(i)?1:0;return f(t);};});
