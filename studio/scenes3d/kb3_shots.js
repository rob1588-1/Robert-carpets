//CUTS=[0,4,8,11.8,16,19.6,23.6,27.4,31.4,35.6,39.4,43.4]
// ===== Karl Bushby · TRAMO 3: Siberia → Asia Central → Caspio → Canal de la Mancha → Hull → el mundo =====
const LAYS={rus:['ru','rug','mn','cn','kz','irg','bord'],eu:['gb','bord'],wld:['bord']};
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
const RU=flatMap('rus',20,180,78,25,120,4096,2643,LAYS.rus),EU=flatMap('eu',-12,62,62,34,120,4096,2402,LAYS.eu),WL=flatMap('wld',-180,180,75,-60,120,4096,2180,LAYS.wld);
const lr=(a,b,u)=>a+(b-a)*clamp(u,0,1);
const mkC=(S,W)=>new THREE.CatmullRomCurve3(W.map(([a,b])=>S.xy(a,b,.3)),false,'centripetal');
const R_SIB=mkC(RU,[[65.5,178],[67.5,166],[65.5,150],[62.03,129.73],[56.6,124.7],[52.03,113.5],[47.92,106.92]]);
const R_CA=mkC(RU,[[47.92,106.92],[44.5,103],[42.2,96],[42.95,89.2],[43.8,87.6],[44.2,80.4],[43.24,76.9],[43.3,68.3],[42.6,62.5],[43.65,51.2]]);
const R_SW=mkC(RU,[[43.65,51.2],[42.8,50.4],[41.9,50.3],[40.95,50.15],[40.4,49.87]]);
const R_EU=mkC(EU,[[40.4,49.87],[41.72,44.78],[40.9,38.5],[40.6,33.0],[41.0,28.98],[42.7,23.3],[44.8,20.46],[47.5,19.04],[48.2,16.37],[48.14,11.58],[48.57,7.75],[49.9,4.2],[50.95,1.86]]);
const R_TU=mkC(EU,[[50.93,1.81],[51.0,1.5],[51.08,1.17]]);
const R_CH=mkC(EU,[[50.96,1.86],[51.0,1.62],[51.07,1.45],[51.12,1.3]]);
const R_GB=mkC(EU,[[51.12,1.3],[51.28,0.52],[51.5,-0.12],[52.2,0.12],[52.9,-0.4],[53.74,-0.33]]);
const WA=[[-53.16,-70.91],[-41.5,-72.9],[-33.45,-70.67],[-18.48,-70.3],[-12.05,-77.04],[-0.18,-78.47],[6.25,-75.56],[8.98,-79.52],[14.6,-90.5],[19.43,-99.13],[31.76,-106.49],[40.76,-111.89],[51.05,-114.07],[60.72,-135.06],[64.84,-147.72],[65.6,-168.1],[66.16,-169.81],[66.3,-179.9]];
const WB=[[66.3,179.9],[67.5,166],[62.03,129.73],[52.03,113.5],[47.92,106.92],[43.8,87.6],[43.24,76.9],[43.65,51.2],[40.4,49.87],[41.0,28.98],[44.8,20.46],[48.2,16.37],[48.57,7.75],[50.95,1.86],[51.12,1.3],[51.5,-0.12],[53.74,-0.33]];
const R_WA=mkC(WL,WA),R_WB=mkC(WL,WB);
function route(S,C,prog,col,dash){if(prog<=0)return '';const P=[];const N=Math.max(2,Math.round(300*prog));for(let i=0;i<=N;i++){const q=proj(C.getPoint(i/N*prog),S.cam);if(q[2]<1&&q[1]>-400&&q[1]<2400)P.push(q);}if(P.length<2)return '';
 const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');
 if(dash)return `<path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-dasharray="18 14" stroke-linecap="round"/>`;
 return `<path d="${d}" fill="none" stroke="${col}" stroke-width="30" stroke-opacity=".18" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="12" stroke-opacity=".45" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fffbe0" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;}
function head(S,C,prog,t,col){const [x,y]=proj(C.getPoint(clamp(prog,0,1)),S.cam);const ph=(t*1.2)%1;col=col||'#ffd21a';
 return `<circle cx="${x}" cy="${y}" r="${18+60*ph}" fill="none" stroke="${col}" stroke-width="5" opacity="${1-ph}"/><circle cx="${x}" cy="${y}" r="30" fill="${col}" opacity=".3"/><circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="${col}" stroke-width="6"/>`;}
const hW=(C,p)=>C.getPoint(clamp(p,0,1)).setY(0);
function lock(x,y,e){if(e<=0)return '';const s=clamp(e/.3,0,1),k=1+.4*(1-eo(s));return `<g transform="translate(${x},${y}) scale(${k})" opacity="${s}"><circle r="70" fill="rgba(200,20,20,.9)" stroke="#fff" stroke-width="5"/><path d="M-20,-8 V-24 A20,20 0 0 1 20,-24 V-8" fill="none" stroke="#fff" stroke-width="9"/><rect x="-30" y="-10" width="60" height="44" rx="7" fill="#fff"/><circle cy="8" r="7" fill="#c81414"/></g>`;}
function nogo(x,y,e){if(e<=0)return '';const s=clamp(e/.3,0,1),k=1+.4*(1-eo(s));return `<g transform="translate(${x},${y}) scale(${k})" opacity="${s}"><circle r="80" fill="rgba(0,0,0,.5)" stroke="#ff2a1a" stroke-width="18"/><line x1="-56" y1="-56" x2="56" y2="56" stroke="#ff2a1a" stroke-width="18"/></g>`;}
function check(x,y,e){if(e<=0)return '';const s=clamp(e/.3,0,1),k=1+.4*(1-eo(s));return `<g transform="translate(${x},${y}) scale(${k})" opacity="${s}"><circle r="72" fill="#1fa84a" stroke="#fff" stroke-width="5"/><path d="M-32,2 L-8,26 L34,-22" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
const SHOTS=[
 // 0: Siberia
 t=>{RU.go();RU.lay({ru:.7,bord:.9});const p=lr(0,1,(t-.2)/3.6);const T=hW(R_SIB,p);RU.viewW(T.add(V3(0,0,-6)),lr(100,110,t/4),.45);return [[RU.s,RU.cam]];},
 // 1: Mongolia, China, Kazajistán
 t=>{RU.go();const p=lr(0,1,(t-.1)/3.7);RU.lay({ru:.4,mn:clamp((t-.1)/.6,0,1),cn:clamp((t-1.1)/.6,0,1),kz:clamp((t-2.3)/.6,0,1),bord:.9});const T=hW(R_CA,p);RU.viewW(T.add(V3(0,0,-4)),lr(110,105,t/4),.45);return [[RU.s,RU.cam]];},
 // 2: los visados lo frenan
 t=>{RU.go();const e=clamp((t-.4)/.6,0,1);RU.lay({ru:.6*(1-e),rug:e,irg:clamp((t-1.2)/.6,0,1),kz:.6,bord:.9});const u=ease(clamp(t/3.8,0,1));RU.view(lr(44,42,u),lr(62,58,u),lr(105,95,u),.45);return [[RU.s,RU.cam]];},
 // 3: cruza el Caspio nadando
 t=>{RU.go();RU.lay({rug:.5,irg:.5,kz:.6,bord:.9});const p=lr(0,1,(t-.3)/3.6);const u=ease(clamp(t/4.2,0,1));RU.view(lr(42.5,42.0,u),lr(51.5,50.6,u),lr(44,32,u),.5);return [[RU.s,RU.cam]];},
 // 4: 288 km
 t=>{RU.go();RU.lay({rug:.5,irg:.5,kz:.6,bord:.9});RU.view(42.0,50.6,lr(32,35,t/3.6),.5);return [[RU.s,RU.cam]];},
 // 5: Europa y el Eurotúnel prohibido
 t=>{EU.go();EU.lay({bord:.9});const p=lr(0,1,(t-.1)/2.6);const u=ease(clamp(t/4,0,1));const T=hW(R_EU,p);const B=EU.xy(50.6,1.5,0);EU.viewW(T.lerp(B,u*u),lr(60,22,u),.5);return [[EU.s,EU.cam]];},
 // 6: lo cruza a nado
 t=>{EU.go();EU.lay({bord:.9});const u=ease(clamp(t/3.8,0,1));EU.view(lr(50.75,50.85,u),lr(1.55,1.55,u),lr(16,10,u),.5);return [[EU.s,EU.cam]];},
 // 7: hasta Hull
 t=>{EU.go();EU.lay({gb:clamp((t-.2)/.7,0,1),bord:.9});const p=lr(0,1,(t-.3)/2.6);const u=ease(clamp(t/4,0,1));EU.view(lr(51.0,51.9,u),lr(1.0,0.2,u),lr(24,30,u),.5);return [[EU.s,EU.cam]];},
 // 8: la ruta completa
 t=>{WL.go();WL.lay({bord:.7});const u=ease(clamp(t/4.2,0,1));WL.view(lr(2,32,u),lr(-95,40,u),lr(110,120,u),.42);return [[WL.s,WL.cam]];},
 // 9: más que una vuelta a la Tierra
 t=>{WL.go();WL.lay({bord:.7});const u=ease(clamp(t/3.8,0,1));WL.view(lr(-10,-14,u),lr(-20,-30,u),lr(120,130,u),.42);return [[WL.s,WL.cam]];},
 // 10: pregunta
 t=>{WL.go();WL.lay({bord:.5},.5);WL.view(20,lr(-30,-36,t/4),lr(125,130,t/4),.42);return [[WL.s,WL.cam]];},
];
window.FASTS={};
const TOPS={0:['SIBERIA','A 40 GRADOS BAJO CERO',.2],1:['MONGOLIA · CHINA','KAZAJISTÁN',.2],2:['OTRA VEZ PARADO','LOS VISADOS LO FRENARON',.2],3:['MAR CASPIO','LO CRUZÓ NADANDO',.2],4:['288 KM','EN CASI UN MES',.2],
 5:['EUROTÚNEL','NO LO DEJARON CRUZAR A PIE',.2],6:['CANAL DE LA MANCHA','LO CRUZÓ A NADO',.2],7:['HULL','LA CASA DE SU MADRE',.2],8:['28 AÑOS','UNOS 50.000 KM',.2],9:['MÁS QUE UNA VUELTA','ENTERA A LA TIERRA',.2],10:['¿TÚ SERÍAS CAPAZ?','ESCRÍBELO EN LOS COMENTARIOS',.3]};
function mtx(S,lat,lon,txt,sz,e,col,dy){if(e<=0)return '';const [x,y,z]=proj(S.xy(lat,lon,0),S.cam);if(z>1||x<40||x>1040||y<560||y>1720)return '';return `<text x="${x}" y="${y+(dy||0)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz}" fill="${YEL(col||'#fff')}" opacity="${clamp(e/.3,0,1)}" filter="url(#sh)" letter-spacing="2">${txt}</text>`;}
function dot(S,lat,lon,e,col){if(e<=0)return '';const [x,y]=proj(S.xy(lat,lon,0),S.cam);return `<circle cx="${x}" cy="${y}" r="11" fill="${col||'#fff'}" stroke="#000" stroke-width="3" opacity="${clamp(e/.2,0,1)}"/>`;}
function pathSVG(S,pts,prog,col,wd,dash){if(prog<=0)return '';const C=new THREE.CatmullRomCurve3(pts.map(([a,b])=>S.xy(a,b,.3)));const P=[];for(let i=0;i<=60*prog;i++)P.push(proj(C.getPoint(i/60),S.cam));if(P.length<2)return '';
 const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');const a=P[P.length-1],b=P[Math.max(0,P.length-4)];const g=Math.atan2(a[1]-b[1],a[0]-b[0]),hs=wd*2.6;
 return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd*2.4}" stroke-opacity=".25" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:''}/>`+(dash?'':`<path d="M${a[0]+Math.cos(g)*hs*.6} ${a[1]+Math.sin(g)*hs*.6} L${a[0]+Math.cos(g+2.5)*hs} ${a[1]+Math.sin(g+2.5)*hs} L${a[0]+Math.cos(g-2.5)*hs} ${a[1]+Math.sin(g-2.5)*hs} Z" fill="${col}" stroke="#000" stroke-width="2"/>`);}
function stamp(txt,e,col,y){if(e<=0)return '';const k=1+.35*(1-eo(clamp(e/.3,0,1)));const w=txt.length*46+80;return `<g transform="translate(540,${y||1450}) scale(${k})" opacity="${clamp(e/.15,0,1)}"><rect x="${-w/2}" y="-70" width="${w}" height="130" rx="14" fill="rgba(0,0,0,.6)" stroke="${col}" stroke-width="8"/><text y="32" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="${col}" letter-spacing="4">${txt}</text></g>`;}



function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);const S=[RU,RU,RU,RU,RU,EU,EU,EU,WL,WL,WL][i];const m=(a,b,t,sz,e,c,dy)=>o+=mtx(S,a,b,t,sz,e,c,dy);
 if(i==0){const p=lr(0,1,(lt-.2)/3.6);o+=route(S,R_SIB,p,'#ffc21a');o+=head(S,R_SIB,p,lt);m(64,140,'RUSIA',60,lt-.4,'#fff');m(62.03,129.73,'YAKUTSK',28,p>.45?1:0,'#fff',-30);o+=chip(540,1600,'−40 °C',lt-1.2,'#9fd0ff');}
 if(i==1){const p=lr(0,1,(lt-.1)/3.7);o+=route(S,R_SIB,1,'#ffc21a');o+=route(S,R_CA,p,'#ffc21a');o+=head(S,R_CA,p,lt);m(46.5,103,'MONGOLIA',40,lt-.3,'#fff');m(37,95,'CHINA',46,lt-1.2,'#fff');m(48,68,'KAZAJISTÁN',40,lt-2.4,'#fff');}
 if(i==2){o+=route(S,R_CA,1,'#ffc21a');o+=head(S,R_CA,1,lt);const a=proj(S.xy(52,60,0),S.cam),b=proj(S.xy(32.5,54,0),S.cam);o+=nogo(a[0],a[1],lt-.9);o+=nogo(b[0],b[1],lt-1.6);
  m(54.5,60,'RUSIA',44,lt-.4,'#fff',-110);m(32.5,54,'IRÁN',44,lt-1.3,'#fff',130);m(48,68,'KAZAJISTÁN',34,lt-.3,'#fff');o+=chip(540,1600,'RUSIA: CASI IMPOSIBLE · IRÁN: NEGADO',lt-2.2,'#ff8a7a');}
 if(i==3||i==4){const p=i==3?lr(0,1,(lt-.3)/3.6):1;o+=route(S,R_SW,p,'#4fc3ff',true);o+=head(S,R_SW,p,lt,'#4fc3ff');m(45.2,53.5,'KAZAJISTÁN',36,lt-.3,'#fff');m(40.2,47.6,'AZERBAIYÁN',34,lt-.5,'#fff');m(41.8,51.3,'MAR CASPIO',34,lt-.6,'#9fd0ff');m(38.5,57.5,'TURKMENISTÁN',28,lt-.8,'#cfd8e0');
  if(i==3)o+=chip(540,1600,'2024 · KARL TIENE 55 AÑOS',lt-1.2,'#ffd21a');else o+=chip(540,1600,'CON LA ESTADOUNIDENSE ANGELA MAXWELL',lt-.6,'#fff');}
 if(i==5){const p=lr(0,1,(lt-.1)/2.6);o+=route(S,R_EU,p,'#ffc21a');o+=head(S,R_EU,p,lt);m(51.5,-0.12,'INGLATERRA',36,lt-2.0,'#fff',-60);m(50.0,2.5,'FRANCIA',36,lt-2.0,'#fff',60);
  o+=route(S,R_TU,clamp((lt-2.6)/.6,0,1),'#cfd8e0',true);const c=proj(R_TU.getPoint(.5),S.cam);o+=nogo(c[0],c[1]-140,lt-3.0);}
 if(i==6){o+=route(S,R_TU,1,'#777',true);const p=lr(0,1,(lt-.3)/3);o+=route(S,R_CH,p,'#4fc3ff',true);o+=head(S,R_CH,p,lt,'#4fc3ff');m(50.95,1.86,'CALAIS',32,lt-.3,'#fff',50);m(51.12,1.3,'DOVER',32,lt-.5,'#fff',-30);o+=chip(540,1600,'5 DE OCTUBRE DE 2026',lt-1.6,'#ffd21a');}
 if(i==7){const p=lr(0,1,(lt-.3)/2.6);o+=route(S,R_GB,p,'#ffc21a');o+=head(S,R_GB,p,lt);o+=dot(S,53.74,-0.33,lt-2.6,'#ffd21a');m(53.74,-0.33,'HULL',44,lt-2.6,'#ffd21a',-36);m(51.5,-0.12,'LONDRES',28,lt-1.2,'#fff',40);o+=chip(540,1600,'2 DE NOVIEMBRE DE 2026',lt-2.9,'#ffd21a');}
 if(i>=8){const p=i==8?lr(0,1,(lt-.1)/3.8):1;const pa=clamp(p*2,0,1),pb=clamp(p*2-1,0,1);o+=route(S,R_WA,pa,'#ffc21a');o+=route(S,R_WB,pb,'#ffc21a');
  if(i==8){o+=pb>0?head(S,R_WB,pb,lt):head(S,R_WA,pa,lt);}
  if(i==9){const pts=[];for(let k=0;k<=60;k++){const q=proj(S.xy(0,-180+k*6,.2),S.cam);if(q[2]<1)pts.push(q);}const e=clamp((lt-.4)/1.6,0,1);const n=Math.round(pts.length*e);if(n>1){const d='M'+pts.slice(0,n).map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L');o+=`<path d="${d}" fill="none" stroke="#4fc3ff" stroke-width="22" stroke-opacity=".25"/><path d="${d}" fill="none" stroke="#bfe9ff" stroke-width="6"/>`;}
   o+=chip(540,1480,'VUELTA A LA TIERRA ≈ 40.000 KM',lt-1.2,'#9fd0ff');o+=chip(540,1560,'SU VIAJE ≈ 50.000 KM',lt-2.2,'#ffd21a');}}
 return o;}

// ---- menos amarillo (pedido del usuario): títulos y textos en blanco
function YEL(c){return (c=='#ffd21a'||c=='#ffc21a')?'#ffffff':c;}
function topL(a,b,e,y){if(e<=0)return '';const o=clamp(e/.2,0,1),k=1+.1*(1-eo(clamp(e/.3,0,1)));return `<g opacity="${o}" transform="translate(540,${y||330}) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="#fff" stroke="#000" stroke-width="2" filter="url(#sh)">${a}</text>`+(b?`<text y="70" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#e6ebf0" filter="url(#sh)">${b}</text>`:'')+'</g>';}
function chip(x,y,txt,e,col){if(e<=0)return '';col=YEL(col||'#fff');const o=clamp(e/.25,0,1);const w=txt.length*24+36;return `<g opacity="${o}"><rect x="${x-w/2}" y="${y-30}" width="${w}" height="56" rx="10" fill="rgba(0,0,0,.75)" stroke="${col=='#ffffff'?'rgba(255,255,255,.7)':col}" stroke-width="3"/><text x="${x}" y="${y+10}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="38" fill="${col}">${txt}</text></g>`;}

// escenas de día (pedido del usuario: no todo oscuro)
const DAYS=[0, 1, 3, 4, 6, 8, 9];SHOTS.forEach((f,i)=>{SHOTS[i]=t=>{window.CURD=DAYS.includes(i)?1:0;return f(t);};});
