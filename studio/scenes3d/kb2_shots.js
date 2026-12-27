//CUTS=[0,3.8,7.6,11.2,15.0,18.6,22.2,26.0,29.6,33.6,37.2]
// ===== Karl Bushby · TRAMO 2: Centroamérica → Alaska → Bering → Rusia =====
const LAYS={rus:['ru','rug','bord'],nam:['cam','mx','us','ca','bord'],ber:['ice','us','ru','rug','bord']};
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
const NA=flatMap('nam',-170,-50,72,5,120,4096,3433,LAYS.nam),BE=flatMap('ber',-180,-155,71,60,120,4096,4419,LAYS.ber),RU=flatMap('rus',20,180,78,25,120,4096,2643,LAYS.rus);
const lr=(a,b,u)=>a+(b-a)*clamp(u,0,1);
const mkC=(S,W)=>new THREE.CatmullRomCurve3(W.map(([a,b])=>S.xy(a,b,.3)),false,'centripetal');
const R_NA=mkC(NA,[[8.98,-79.52],[9.93,-84.08],[12.13,-86.25],[14.08,-87.2],[14.6,-90.5],[16.75,-93.1],[19.43,-99.13],[24.0,-104.7],[28.6,-106.1],[31.76,-106.49],[33.45,-112.07],[36.17,-115.14],[40.76,-111.89],[46.6,-112.0],[51.05,-114.07],[56.2,-120.8],[60.72,-135.06],[64.84,-147.72],[64.5,-165.4],[65.6,-168.1]]);
const R_DC=mkC(NA,[[34.05,-118.24],[35.1,-106.6],[35.47,-97.5],[36.16,-86.78],[38.03,-84.5],[38.9,-77.04]]);
const R_ZZ=mkC(BE,[[65.62,-168.1],[65.85,-168.5],[66.3,-168.25],[66.55,-168.75],[66.35,-169.2],[66.72,-169.45],[66.45,-169.95],[66.16,-169.81]]);
const R_ST=mkC(BE,[[65.62,-168.1],[65.89,-168.95],[66.16,-169.81]]);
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
 // 0: Centroamérica y México
 t=>{NA.go();const p=lr(0,.36,(t-.2)/3.6);NA.lay({cam:clamp((t-.2)/.8,0,1),mx:clamp((t-1.4)/.8,0,1),bord:.9});const T=hW(R_NA,p);NA.viewW(T.add(V3(0,0,-6)),lr(80,95,t/3.8),.45);return [[NA.s,NA.cam]];},
 // 1: EE. UU. y Canadá hasta Alaska
 t=>{NA.go();const p=lr(.36,1,(t)/3.6);NA.lay({cam:.4,mx:.4,us:clamp((t-.1)/.7,0,1),ca:clamp((t-1.3)/.7,0,1),bord:.9});const u=ease(clamp(t/3.8,0,1));NA.view(lr(40,50,u),lr(-108,-125,u),lr(190,215,u),.42);return [[NA.s,NA.cam]];},
 // 2: el mar se congela
 t=>{BE.go();BE.lay({ice:clamp((t-.6)/2.2,0,1),us:.6,bord:.9});const u=ease(clamp(t/3.6,0,1));BE.view(lr(64.6,64.9,u),lr(-167,-168.8,u),lr(125,105,u),.45);return [[BE.s,BE.cam]];},
 // 3: cruza el estrecho a pie (zigzag)
 t=>{BE.go();BE.lay({ice:1,us:.5,bord:.9});const p=lr(0,1,(t-.2)/3.4);const T=hW(R_ZZ,p);BE.viewW(T.add(V3(0,0,-4)),lr(85,75,t/3.8),.5);return [[BE.s,BE.cam]];},
 // 4: 240 km para avanzar 90
 t=>{BE.go();BE.lay({ice:1,us:.5,bord:.9});BE.view(lr(65.2,65.3,t/3.6),-168.95,lr(90,100,t/3.6),.5);return [[BE.s,BE.cam]];},
 // 5: detenidos en Rusia
 t=>{BE.go();BE.lay({ice:1,ru:clamp((t-.2)/.7,0,1),us:.4,bord:.9});const u=ease(clamp(t/3.6,0,1));BE.view(lr(64.6,64.4,u),lr(-169.3,-171,u),lr(100,120,u),.5);return [[BE.s,BE.cam]];},
 // 6: visado de 90 días
 t=>{RU.go();RU.lay({ru:.8,bord:.9});RU.view(56,lr(150,145,t/3.8),lr(115,125,t/3.8),.45);return [[RU.s,RU.cam]];},
 // 7: 2013, prohibida la entrada
 t=>{RU.go();const e=clamp((t-.4)/.6,0,1);RU.lay({ru:.8*(1-e),rug:e,bord:.9});RU.view(54,lr(130,120,t/3.6),lr(150,165,t/3.6),.45);return [[RU.s,RU.cam]];},
 // 8: protesta a pie hasta Washington
 t=>{NA.go();NA.lay({us:.55,bord:.9},.8);const u=ease(clamp(t/4,0,1));NA.view(lr(29,30,u),lr(-100,-97,u),lr(150,135,u),.42);return [[NA.s,NA.cam]];},
 // 9: 2014, le levantan la prohibición
 t=>{RU.go();const e=clamp((t-.8)/.8,0,1);RU.lay({ru:.8*e,rug:1-e,bord:.9});RU.view(54,lr(120,128,t/3.6),lr(165,150,t/3.6),.45);return [[RU.s,RU.cam]];},
];
window.FASTS={};
const TOPS={0:['CENTROAMÉRICA','Y MÉXICO',.2],1:['EE. UU. Y CANADÁ','HASTA ALASKA',.2],2:['ALASKA','ESPERÓ A QUE EL MAR SE CONGELARA',.2],3:['A PIE SOBRE EL MAR','ESTRECHO DE BERING',.2],4:['240 KM','PARA AVANZAR SOLO 90',.2],5:['RUSIA','LOS DETUVIERON AL LLEGAR',.2],
 7:['2013','PROHIBIDA LA ENTRADA · 5 AÑOS',.2],8:['PROTESTA A PIE','CASI 5.000 KM HASTA WASHINGTON',.2],9:['UN AÑO DESPUÉS','LE LEVANTAN LA PROHIBICIÓN',.2]};
function mtx(S,lat,lon,txt,sz,e,col,dy){if(e<=0)return '';const [x,y,z]=proj(S.xy(lat,lon,0),S.cam);if(z>1||x<40||x>1040||y<560||y>1720)return '';return `<text x="${x}" y="${y+(dy||0)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz}" fill="${YEL(col||'#fff')}" opacity="${clamp(e/.3,0,1)}" filter="url(#sh)" letter-spacing="2">${txt}</text>`;}
function dot(S,lat,lon,e,col){if(e<=0)return '';const [x,y]=proj(S.xy(lat,lon,0),S.cam);return `<circle cx="${x}" cy="${y}" r="11" fill="${col||'#fff'}" stroke="#000" stroke-width="3" opacity="${clamp(e/.2,0,1)}"/>`;}
function pathSVG(S,pts,prog,col,wd,dash){if(prog<=0)return '';const C=new THREE.CatmullRomCurve3(pts.map(([a,b])=>S.xy(a,b,.3)));const P=[];for(let i=0;i<=60*prog;i++)P.push(proj(C.getPoint(i/60),S.cam));if(P.length<2)return '';
 const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');const a=P[P.length-1],b=P[Math.max(0,P.length-4)];const g=Math.atan2(a[1]-b[1],a[0]-b[0]),hs=wd*2.6;
 return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd*2.4}" stroke-opacity=".25" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:''}/>`+(dash?'':`<path d="M${a[0]+Math.cos(g)*hs*.6} ${a[1]+Math.sin(g)*hs*.6} L${a[0]+Math.cos(g+2.5)*hs} ${a[1]+Math.sin(g+2.5)*hs} L${a[0]+Math.cos(g-2.5)*hs} ${a[1]+Math.sin(g-2.5)*hs} Z" fill="${col}" stroke="#000" stroke-width="2"/>`);}
function stamp(txt,e,col,y){if(e<=0)return '';const k=1+.35*(1-eo(clamp(e/.3,0,1)));const w=txt.length*46+80;return `<g transform="translate(540,${y||1450}) scale(${k})" opacity="${clamp(e/.15,0,1)}"><rect x="${-w/2}" y="-70" width="${w}" height="130" rx="14" fill="rgba(0,0,0,.6)" stroke="${col}" stroke-width="8"/><text y="32" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="${col}" letter-spacing="4">${txt}</text></g>`;}


function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);const S=[NA,NA,BE,BE,BE,BE,RU,RU,NA,RU][i];const m=(a,b,t,sz,e,c,dy)=>o+=mtx(S,a,b,t,sz,e,c,dy);
 if(i==0){const p=lr(0,.36,(lt-.2)/3.6);o+=route(S,R_NA,p,'#ffc21a');m(8.6,-80.3,'PANAMÁ',30,1,'#fff',40);m(12.8,-85.3,'NICARAGUA',28,lt-.8,'#fff');m(15.4,-90.2,'GUATEMALA',28,lt-1.1,'#fff');m(23.5,-102.5,'MÉXICO',46,lt-1.4,'#fff');o+=head(S,R_NA,p,lt);}
 if(i==1){const p=lr(.36,1,lt/3.6);o+=route(S,R_NA,p,'#ffc21a');m(39,-98,'EE. UU.',56,lt-.3,'#fff');m(58,-105,'CANADÁ',56,lt-1.3,'#fff');m(65,-152,'ALASKA',44,lt-2.4,'#ffd21a');o+=head(S,R_NA,p,lt);}
 if(i>=6&&i!=8){m(62,105,'RUSIA',70,lt-.3,'#fff');m(47.5,104,'MONGOLIA',34,lt-.5,'#cfd8e0');m(40,110,'CHINA',40,lt-.5,'#cfd8e0');}
 if(i>=2&&i<=5){m(65.1,-163.5,'ALASKA',i==2?50:40,lt-.3,'#fff');m(66.2,-175.5,i>=5?'RUSIA':'RUSIA',i==2?50:40,lt-.3,'#fff');}
 if(i==2){m(65.0,-168.8,'ESTRECHO DE BERING',30,lt-.8,'#9fd0ff',0);o+=chip(540,1600,'EL MAR SE VUELVE HIELO',lt-1.8,'#9fd0ff');o+=head(S,R_ZZ,0,lt);}
 if(i==3){const p=lr(0,1,(lt-.2)/3.4);o+=route(S,R_ZZ,p,'#ffc21a');o+=head(S,R_ZZ,p,lt);o+=chip(540,1520,'MARZO DE 2006',lt-.6,'#ffd21a');o+=chip(540,1600,'CON EL FRANCÉS DIMITRI KIEFFER',lt-1.4,'#fff');}
 if(i==4){o+=route(S,R_ZZ,1,'#ffc21a');o+=route(S,R_ST,clamp((lt-.4)/1,0,1),'#7fd0ff',true);const z=proj(R_ZZ.getPoint(.55),S.cam),st=proj(R_ST.getPoint(.5),S.cam);
  if(lt>1.4)o+=`<text x="${st[0]-30}" y="${st[1]+70}" text-anchor="end" font-family="Oswald" font-weight="700" font-size="44" fill="#7fd0ff" filter="url(#sh)" opacity="${clamp((lt-1.4)/.3,0,1)}">LÍNEA RECTA ≈ 90 KM</text>`;
  if(lt>.4)o+=`<text x="${z[0]+40}" y="${z[1]-40}" font-family="Oswald" font-weight="700" font-size="44" fill="#ffd21a" filter="url(#sh)" opacity="${clamp((lt-.4)/.3,0,1)}">ZIGZAG ≈ 240 KM</text>`;
  o+=chip(540,1600,'EL VIENTO MOVÍA EL HIELO',lt-2.2,'#9fd0ff');}
 if(i==5){o+=route(S,R_ZZ,1,'#ffc21a');const [x,y]=proj(S.xy(66.16,-169.81,0),S.cam);o+=lock(x,y-120,lt-.9);m(66.16,-169.81,'UELEN',30,lt-.5,'#fff',50);o+=chip(540,1600,'POR ENTRAR SIN PASAR POR UN PUESTO OFICIAL',lt-1.6,'#ff8a7a');}
 if(i==6){const n=Math.round(90*clamp((lt-.4)/2,0,1));o+=topL(n+' DÍAS','EL VISADO RUSO DURABA 90',1);const [x,y]=proj(S.xy(66.0,172,0),S.cam);
  const e=clamp((lt-1.2)/1.6,0,1);const ang=e*Math.PI*2;const r=170;const cx=x-r,cy=y;let d='';for(let k=0;k<=40*e;k++){const a=k/40*Math.PI*2;d+=(k?'L':'M')+(cx+Math.cos(a)*r).toFixed(1)+','+(cy+Math.sin(a)*r*.7).toFixed(1);}
  o+=`<path d="${d}" fill="none" stroke="#ffd21a" stroke-width="8" stroke-dasharray="20 12"/>`;o+=`<circle cx="${x}" cy="${y}" r="16" fill="#fff" stroke="#ffd21a" stroke-width="6"/>`;
  o+=chip(540,1520,'SALIR DEL PAÍS…',lt-1.4,'#fff');o+=chip(540,1600,'…Y VOLVER AL MISMO PUNTO',lt-2.6,'#ffd21a');}
 if(i==7||i==9){const x=540,y=1000;if(i==7)o+=nogo(x,y,lt-.9);else{o+=nogo(x,y,.3-(lt-.6));o+=check(x,y,lt-1.2);}
  if(i==7)o+=chip(540,1600,'LE NEGARON OTRO VISADO',lt-1.6,'#ff8a7a');else o+=chip(540,1600,'OCTUBRE DE 2014',lt-1.6,'#1fd860');}
 if(i==8){const p=clamp((lt-.3)/3,0,1);o+=route(S,R_DC,p,'#ff6a3a');o+=head(S,R_DC,p,lt,'#ff6a3a');o+=dot(S,34.05,-118.24,1,'#fff');m(34.05,-118.24,'LOS ÁNGELES',30,lt-.3,'#fff',-30);
  o+=dot(S,38.9,-77.04,lt-2.6,'#ffd21a');m(38.9,-77.04,'WASHINGTON',32,lt-2.6,'#ffd21a',-34);o+=chip(540,1600,'HASTA LA EMBAJADA RUSA',lt-2.8,'#ffd21a');}
 return o;}

// ---- menos amarillo (pedido del usuario): títulos y textos en blanco
function YEL(c){return (c=='#ffd21a'||c=='#ffc21a')?'#ffffff':c;}
function topL(a,b,e,y){if(e<=0)return '';const o=clamp(e/.2,0,1),k=1+.1*(1-eo(clamp(e/.3,0,1)));return `<g opacity="${o}" transform="translate(540,${y||330}) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="#fff" stroke="#000" stroke-width="2" filter="url(#sh)">${a}</text>`+(b?`<text y="70" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#e6ebf0" filter="url(#sh)">${b}</text>`:'')+'</g>';}
function chip(x,y,txt,e,col){if(e<=0)return '';col=YEL(col||'#fff');const o=clamp(e/.25,0,1);const w=txt.length*24+36;return `<g opacity="${o}"><rect x="${x-w/2}" y="${y-30}" width="${w}" height="56" rx="10" fill="rgba(0,0,0,.75)" stroke="${col=='#ffffff'?'rgba(255,255,255,.7)':col}" stroke-width="3"/><text x="${x}" y="${y+10}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="38" fill="${col}">${txt}</text></g>`;}

// escenas de día (pedido del usuario: no todo oscuro)
const DAYS=[1, 2, 3, 4, 5];SHOTS.forEach((f,i)=>{SHOTS[i]=t=>{window.CURD=DAYS.includes(i)?1:0;return f(t);};});
