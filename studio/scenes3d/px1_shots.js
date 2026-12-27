//CUTS=[0,3.4,7.0,10.4,13.8,17.4,20.8,24.2,27.6,31.4,34.8,38.6,42.6,46.2]
// ===== Países que ya no existen · PARTE 1: Gran Colombia, Prusia, Vietnam del Sur, Yugoslavia, Checoslovaquia =====
const LAYS={sa:['co','ve','ec','pa','ng','gc','bord'],ce:['pru','kal','yu','y_si','y_hr','y_ba','y_rs','y_me','y_mk','y_xk','cs','cz','sk','bord'],sea:['nvn','svn','vn','bord']};
for(const r in LAYS){ld(r+'_day','px_'+r+'_day.jpg');ld(r+'_night','px_'+r+'_night.jpg');LAYS[r].forEach(k=>ld(r+'_'+k,'px_'+r+'_'+k+'.png'));}
function flatMap(key,L0,L1,A0,A1,Wm,imgW,imgH,keys){const s=new THREE.Scene();s.background=new THREE.Color(0x02040a);lights(s);
 const Hm=Wm*imgH/imgW;const my=l=>Math.log(Math.tan((90+l)*Math.PI/360));const m0=my(A1),m1=my(A0);
 const xy=(lat,lon,h)=>V3((lon-L0)/(L1-L0)*Wm-Wm/2,h||0,-((my(lat)-m0)/(m1-m0)*Hm-Hm/2));
 const mk=(k,y)=>{const mt=new THREE.MeshBasicMaterial({transparent:k!='day',opacity:k=='day'?1:0,depthWrite:false,depthTest:k=='day',toneMapped:false});const p=new THREE.Mesh(new THREE.PlaneGeometry(Wm,Hm),mt);p.rotation.x=-Math.PI/2;p.position.y=y;p.userData.y0=y;p.renderOrder=Math.round(y*1000);s.add(p);return {k,mt,p};};
 const base=mk('day',0);base.mt=new THREE.ShaderMaterial({uniforms:{d:{value:null},n:{value:null},dm:{value:1}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D d,n;uniform float dm;varying vec2 vU;void main(){vec3 a=texture2D(d,vU).rgb;vec3 b=texture2D(n,vU).rgb;float L=dot(b,vec3(.3,.59,.11));vec3 c=a*.13+b*.45+vec3(1.,.72,.38)*smoothstep(.05,.4,L)*.85;float e=smoothstep(0.,.04,vU.x)*smoothstep(1.,.96,vU.x)*smoothstep(0.,.04,vU.y)*smoothstep(1.,.96,vU.y);gl_FragColor=vec4(c*e*dm,1.);}'});base.p.material=base.mt;const LY={};keys.forEach((k,i)=>LY[k]=mk(k,.01+i*.004));
 const cam=new THREE.PerspectiveCamera(38,W/H,5,2000);
 return {s,cam,xy,LY,base,lay(o,dim){base.mt.uniforms.dm.value=(dim??.86)/.86;Object.values(LY).forEach(l=>{l.mt.opacity=0;l.p.position.set(0,l.p.userData.y0,0);});for(const k in o)LY[k].mt.opacity=o[k]*(k=='bord'?1:.9);},
  move(k,dx,dy,dz){LY[k].p.position.set(dx,LY[k].p.userData.y0+dy,dz);},
  view(lat,lon,h,back){const T=xy(lat,lon,0);cam.position.copy(T).add(V3(0,h,h*back));cam.up.set(0,1,0);cam.lookAt(T);cam.updateProjectionMatrix();},
  go(){if(!base.mt.uniforms.d.value&&TX[key+'_day']&&TX[key+'_night']){base.mt.uniforms.d.value=TX[key+'_day'];base.mt.uniforms.n.value=TX[key+'_night'];for(const k in LY){LY[k].mt.map=TX[key+'_'+k];LY[k].mt.needsUpdate=true;}}}};}
const SA=flatMap('sa',-86,-56,16,-8,120,4096,3309,LAYS.sa),CE=flatMap('ce',2,30,57,39,120,4096,3993,LAYS.ce),SE=flatMap('sea',98,116,24,6,120,4096,4261,LAYS.sea);
const lr=(a,b,u)=>a+(b-a)*clamp(u,0,1);
// pieza que se separa: mueve la capa en dirección (lat,lon) desde un centro
function drift(M,k,lat,lon,c,amt,lift){const a=M.xy(lat,lon,0),b=M.xy(c[0],c[1],0);const d=a.sub(b).setY(0);M.move(k,d.x*amt,lift*amt,d.z*amt);}
const SHOTS=[
 // 0: intro — países fantasma en Europa
 t=>{CE.go();const f=.35+.25*Math.sin(t*3);CE.lay({pru:f,yu:.35+.25*Math.sin(t*3+2),cs:.35+.25*Math.sin(t*3+4),bord:.9},.6);const u=ease(clamp(t/3.4,0,1));CE.view(lr(49.5,48.5,u),lr(14,15,u),lr(180,160,u),.5);return [[CE.s,CE.cam]];},
 // 1: los cuatro países de hoy
 t=>{SA.go();const e=k=>clamp((t-.3-k*.45)/.4,0,1);SA.lay({co:e(0),ve:e(1),ec:e(2),pa:e(3),bord:.9});const u=ease(clamp(t/3.6,0,1));SA.view(lr(4,6,u),lr(-72,-72,u),lr(160,140,u),.45);return [[SA.s,SA.cam]];},
 // 2: la Gran Colombia los une
 t=>{SA.go();const e=clamp((t-.3)/.9,0,1);SA.lay({co:1-e,ve:1-e,ec:1-e,pa:1-e,gc:e,bord:.9});SA.view(6,-72,lr(140,132,t/3.4),.45);return [[SA.s,SA.cam]];},
 // 3: 1831, se deshace en tres
 t=>{SA.go();const e=clamp((t-.3)/.7,0,1);SA.lay({gc:1-e,ng:e,ve:e,ec:e,bord:.9});const s=eo(clamp((t-.8)/1.6,0,1));const C=[4,-72];
  drift(SA,'ng',5,-75.5,C,s*.35,2);drift(SA,'ve',7,-66,C,s*.35,2);drift(SA,'ec',-1.5,-78.5,C,s*.35,2);SA.view(6,-72,lr(134,145,t/3.4),.45);return [[SA.s,SA.cam]];},
 // 4: Prusia, la que creó Alemania
 t=>{CE.go();CE.lay({pru:clamp((t-.3)/1.4,0,1),bord:.9});const u=ease(clamp(t/3.6,0,1));CE.view(lr(52,53.2,u),lr(13,14.5,u),lr(130,115,u),.45);return [[CE.s,CE.cam]];},
 // 5: borrada por decreto en 1947
 t=>{CE.go();CE.lay({pru:1-clamp((t-1.2)/1.6,0,1)*.85,bord:.9});CE.view(53.2,14.5,lr(115,120,t/3.4),.45);return [[CE.s,CE.cam]];},
 // 6: Königsberg hoy es Kaliningrado
 t=>{CE.go();const e=clamp((t-1.0)/.8,0,1);CE.lay({pru:.15*(1-e),kal:e,bord:.9});const u=ease(clamp(t/2.4,0,1));CE.view(lr(53.6,55.0,u),lr(17,20.6,u),lr(100,48,u),.5);return [[CE.s,CE.cam]];},
 // 7: Vietnam del Sur, aliado de EE. UU.
 t=>{SE.go();SE.lay({nvn:clamp((t-.3)/.6,0,1),svn:clamp((t-.6)/.6,0,1),bord:.9});const u=ease(clamp(t/3.4,0,1));SE.view(lr(17,16,u),lr(106,106.5,u),lr(135,125,u),.4);return [[SE.s,SE.cam]];},
 // 8: 30 de abril de 1975, cae Saigón
 t=>{SE.go();const e=clamp((t-2.6)/.8,0,1);SE.lay({nvn:1-e,svn:1-e,vn:e,bord:.9});SE.view(lr(16,15.2,t/3.8),lr(106.5,106.5,t/3.8),lr(125,118,t/3.8),.4);return [[SE.s,SE.cam]];},
 // 9: Yugoslavia, seis repúblicas bajo Tito
 t=>{CE.go();CE.lay({yu:clamp((t-.3)/.8,0,1),bord:.9});const u=ease(clamp(t/3.4,0,1));CE.view(lr(47,45.4,u),lr(18,19,u),lr(130,105,u),.45);return [[CE.s,CE.cam]];},
 // 10: se parte en siete países
 t=>{CE.go();const e=clamp((t-.2)/.5,0,1);const o={yu:1-e,bord:.9};const P={y_si:[46.1,14.8],y_hr:[45.3,16.0],y_ba:[44.2,17.8],y_rs:[44.2,20.8],y_me:[42.8,19.2],y_mk:[41.6,21.7],y_xk:[42.6,20.9]};
  for(const k in P)o[k]=e;CE.lay(o);const s=eo(clamp((t-.7)/1.8,0,1));for(const k in P)drift(CE,k,P[k][0],P[k][1],[43.9,18.9],s*.5,1.5);CE.view(45.4,19,lr(105,118,t/3.8),.45);return [[CE.s,CE.cam]];},
 // 11: Checoslovaquia, divorcio de terciopelo
 t=>{CE.go();const e=clamp((t-2.0)/.5,0,1);CE.lay({cs:1-e,cz:e,sk:e,bord:.9});const s=eo(clamp((t-2.2)/1.4,0,1));CE.move('cz',-1.4*s,s,0);CE.move('sk',1.4*s,s,0);
  const u=ease(clamp(t/4,0,1));CE.view(lr(50.4,50.1,u),lr(17,17.5,u),lr(95,85,u),.45);return [[CE.s,CE.cam]];},
 // 12: cierre
 t=>{CE.go();CE.lay({bord:.6},.35);CE.view(48,15,lr(110,118,t/3.6),.5);return [[CE.s,CE.cam]];},
];
window.FASTS={};
const TOPS={0:['YA NO EXISTEN','PAÍSES BORRADOS DEL MAPA · PARTE 1',.2],1:['LA GRAN COLOMBIA','EL SUEÑO DE SIMÓN BOLÍVAR',.2],2:['UNIÓ 4 PAÍSES','COLOMBIA · VENEZUELA · ECUADOR · PANAMÁ',.2],3:['1831: SE DESHACE','DURÓ APENAS UNOS 12 AÑOS',.2],
 4:['PRUSIA','EL REINO QUE CREÓ ALEMANIA',.2],5:['BORRADA POR DECRETO','LOS ALIADOS · 1947',.2],6:['KÖNIGSBERG','HOY ES KALININGRADO, RUSIA',.2],7:['VIETNAM DEL SUR','ALIADO DE EE. UU.',.2],8:['30 DE ABRIL DE 1975','LOS TANQUES DEL NORTE ENTRAN EN SAIGÓN',.2],
 9:['YUGOSLAVIA','SEIS REPÚBLICAS BAJO TITO',.2],10:['SE PARTIÓ EN 7','GUERRAS DE LOS AÑOS NOVENTA',.2],11:['CHECOSLOVAQUIA','SE DIVIDIÓ SIN UN SOLO DISPARO',.2],12:['5 PAÍSES','BORRADOS DEL MAPA',.2]};
const SC=[null,SA,SA,SA,CE,CE,CE,SE,SE,CE,CE,CE,CE];SC[0]=CE;
function mtx(S,lat,lon,txt,sz,e,col,dy){if(e<=0)return '';const [x,y,z]=proj(S.xy(lat,lon,0),S.cam);if(z>1||x<40||x>1040||y<560||y>1720)return '';return `<text x="${x}" y="${y+(dy||0)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz}" fill="${col||'#fff'}" opacity="${clamp(e/.3,0,1)}" filter="url(#sh)" letter-spacing="2">${txt}</text>`;}
function dot(S,lat,lon,e,col){if(e<=0)return '';const [x,y]=proj(S.xy(lat,lon,0),S.cam);return `<circle cx="${x}" cy="${y}" r="11" fill="${col||'#fff'}" stroke="#000" stroke-width="3" opacity="${clamp(e/.2,0,1)}"/>`;}
function pathSVG(S,pts,prog,col,wd,dash){if(prog<=0)return '';const C=new THREE.CatmullRomCurve3(pts.map(([a,b])=>S.xy(a,b,.3)));const P=[];for(let i=0;i<=60*prog;i++)P.push(proj(C.getPoint(i/60),S.cam));if(P.length<2)return '';
 const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');const a=P[P.length-1],b=P[Math.max(0,P.length-4)];const g=Math.atan2(a[1]-b[1],a[0]-b[0]),hs=wd*2.6;
 return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd*2.4}" stroke-opacity=".25" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:''}/>`+(dash?'':`<path d="M${a[0]+Math.cos(g)*hs*.6} ${a[1]+Math.sin(g)*hs*.6} L${a[0]+Math.cos(g+2.5)*hs} ${a[1]+Math.sin(g+2.5)*hs} L${a[0]+Math.cos(g-2.5)*hs} ${a[1]+Math.sin(g-2.5)*hs} Z" fill="${col}" stroke="#000" stroke-width="2"/>`);}
function stamp(txt,e,col,y){if(e<=0)return '';const k=1+.35*(1-eo(clamp(e/.3,0,1)));const w=txt.length*46+80;return `<g transform="translate(540,${y||1450}) scale(${k})" opacity="${clamp(e/.15,0,1)}"><rect x="${-w/2}" y="-70" width="${w}" height="130" rx="14" fill="rgba(0,0,0,.6)" stroke="${col}" stroke-width="8"/><text y="32" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="${col}" letter-spacing="4">${txt}</text></g>`;}
function mini(k,x,y,r){const id='mf'+k;let b='';const R2=2*r,X=x-r,Y=y-r;
 if(k=='gc')b=`<rect x="${X}" y="${Y}" width="${R2}" height="${r}" fill="#fcd116"/><rect x="${X}" y="${y}" width="${R2}" height="${r/2}" fill="#003893"/><rect x="${X}" y="${y+r/2}" width="${R2}" height="${r/2}" fill="#ce1126"/>`;
 if(k=='pru')b=`<rect x="${X}" y="${Y}" width="${R2}" height="${r}" fill="#111"/><rect x="${X}" y="${y}" width="${R2}" height="${r}" fill="#fff"/>`;
 if(k=='svn')b=`<rect x="${X}" y="${Y}" width="${R2}" height="${R2}" fill="#ffde00"/>`+[0,1,2].map(i=>`<rect x="${X}" y="${y-r*.32+i*r*.26}" width="${R2}" height="${r*.13}" fill="#da251d"/>`).join('');
 if(k=='yu')b=`<rect x="${X}" y="${Y}" width="${R2}" height="${R2/3}" fill="#003893"/><rect x="${X}" y="${Y+R2/3}" width="${R2}" height="${R2/3}" fill="#fff"/><rect x="${X}" y="${Y+2*R2/3}" width="${R2}" height="${R2/3}" fill="#de0000"/><circle cx="${x}" cy="${y}" r="${r*.3}" fill="#de0000" stroke="#fcd116" stroke-width="4"/>`;
 if(k=='cs')b=`<rect x="${X}" y="${Y}" width="${R2}" height="${r}" fill="#fff"/><rect x="${X}" y="${y}" width="${R2}" height="${r}" fill="#d7141a"/><path d="M${X},${Y} L${x},${y} L${X},${y+r}Z" fill="#11457e"/>`;
 return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${b}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="5"/>`;}
function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);const S=SC[i];const m=(a,b,t,sz,e,c,dy)=>o+=mtx(S,a,b,t,sz,e,c,dy);
 if(i==0){m(51.5,10.5,'PRUSIA',44,lt-.5,'#ffd21a');m(49.6,15.5,'CHECOSLOVAQUIA',36,lt-.8,'#ffd21a');m(44,19,'YUGOSLAVIA',40,lt-1.1,'#ffd21a');}
 if(i>=1&&i<=3){const L=[[4.5,-73.5,'COLOMBIA',0],[7.5,-66,'VENEZUELA',1],[-1.4,-78.4,'ECUADOR',2],[8.6,-80.3,'PANAMÁ',3]];
  if(i==1)L.forEach(([a,b,n,k])=>m(a,b,n,44,lt-.4-k*.45));if(i==2){m(5,-71,'GRAN COLOMBIA',64,lt-.8,'#fff');o+=chip(540,1560,'1819 – 1831',lt-1.2,'#ffd21a');}
  if(i==3){m(5,-75.5,'NUEVA GRANADA',38,lt-1.0);m(7.5,-65.5,'VENEZUELA',38,lt-1.0);m(-1.5,-78.5,'ECUADOR',38,lt-1.0);}
  m(-5,-62,'BRASIL',38,lt-.6,'#cfd8e0');m(-5.5,-76,'PERÚ',34,lt-.6,'#cfd8e0');}
 if(i>=4&&i<=6){if(i<6){m(53.4,16.5,'PRUSIA',i==4?70:56,lt-.6,'#ffd21a');m(52.52,13.4,'',1,0);o+=dot(S,52.52,13.4,lt-.4);m(52.52,13.4,'BERLÍN',32,lt-.4,'#fff',46);m(50.0,19.8,'POLONIA HOY',32,lt-1,'#cfd8e0');m(48.2,11.0,'BAVIERA',32,lt-1,'#cfd8e0');}
  if(i==5){o+=stamp('BORRADA · 1947',lt-1.0,'#ff3a2a',1450);o+=chip(540,1600,'LEY Nº 46 DEL CONSEJO DE CONTROL ALIADO',lt-1.8,'#ff8a7a');}
  if(i==6){o+=dot(S,54.71,20.51,lt-.2,'#ffd21a');const e=lt-1.2;m(54.71,20.51,e>0?'KALININGRADO':'KÖNIGSBERG',44,lt-.2,e>0?'#9fd0ff':'#ffd21a',-34);m(53.5,23.5,'LITUANIA · POLONIA',30,lt-.5,'#cfd8e0',300);o+=chip(540,1560,'TERRITORIO RUSO DESDE 1945',e-.3,'#9fd0ff');}}
 if(i==7||i==8){m(21.03,105.85,'HANOI',36,lt-.4,'#fff',-26);o+=dot(S,21.03,105.85,lt-.4);m(10.82,106.63,'SAIGÓN',40,lt-.4,'#fff',50);o+=dot(S,10.82,106.63,lt-.4,'#ffd21a');m(13.5,104.5,'CAMBOYA',36,lt-.6,'#cfd8e0');m(16.5,103.5,'LAOS',36,lt-.6,'#cfd8e0');
  if(i==7){o+=pathSVG(S,[[17.0,105.8],[17.0,107.3]],clamp((lt-.8)/.8,0,1),'#fff',6,'14 10');m(17.0,108.6,'PARALELO 17',30,lt-1.4,'#fff',10);m(19.5,105.4,'NORTE',44,lt-.8,'#ffd21a');m(12.5,108.2,'SUR',44,lt-.8,'#ffde00');}
  if(i==8){o+=pathSVG(S,[[17.2,106.9],[16.05,108.2],[13.8,109.1],[12.2,109.1],[10.82,106.63]],clamp((lt-.3)/2,0,1),'#ff3a2a',12);o+=pathSVG(S,[[16.8,106.3],[14.4,107.9],[12.67,108.04],[11.6,107.2],[10.82,106.63]],clamp((lt-.5)/2,0,1),'#ff3a2a',12);
   o+=stamp('CAE SAIGÓN',lt-2.6,'#ff3a2a',1520);}}
 if(i==9||i==10){const N=[[46.1,14.8,'ESLOVENIA'],[45.6,16.2,'CROACIA'],[44.1,17.8,'BOSNIA'],[44.3,20.8,'SERBIA'],[42.75,19.25,'MONTENEGRO'],[41.6,21.7,'MACEDONIA'],[42.6,20.9,'KOSOVO']];
  if(i==9){m(44.2,18.6,'YUGOSLAVIA',64,lt-.6,'#fff');o+=chip(540,1560,'1945 – 1992',lt-1.4,'#ffd21a');}
  if(i==10){N.forEach(([a,b,n],k)=>{const c=[43.9,18.9];const s=eo(clamp((lt-.7)/1.8,0,1))*.5;m(a+(a-c[0])*s,b+(b-c[1])*s,n,30,lt-1.0-k*.15,'#fff');});o+=chip(540,1600,'6 REPÚBLICAS + KOSOVO',lt-2.4,'#ffd21a');}
  m(42.0,13.0,'ITALIA',36,lt-.5,'#cfd8e0');m(47.2,19.5,'HUNGRÍA',34,lt-.5,'#cfd8e0');}
 if(i==11){const e=lt-2.2;if(e<=0)m(49.2,17.4,'CHECOSLOVAQUIA',50,lt-.4,'#fff');else{m(49.8,15.0,'CHEQUIA',46,e,'#fff');m(48.7,19.6,'ESLOVAQUIA',46,e,'#fff');}
  o+=pathSVG(S,[[48.6,16.95],[48.8,17.2],[49.0,17.6],[49.4,18.1],[49.55,18.85]],clamp((lt-1.0)/1.0,0,1),'#ffd21a',8,'16 10');o+=chip(540,1520,'1 DE ENERO DE 1993',lt-.8,'#ffd21a');o+=chip(540,1600,'«EL DIVORCIO DE TERCIOPELO»',lt-2.6,'#fff');
  m(51.8,19,'POLONIA',36,lt-.5,'#cfd8e0');m(47.4,14,'AUSTRIA',36,lt-.5,'#cfd8e0');m(47.3,19.5,'HUNGRÍA',36,lt-.5,'#cfd8e0');}
 if(i==12){['gc','pru','svn','yu','cs'].forEach((k,j)=>{const e=lt-.5-j*.2;if(e<=0)return;o+=`<g opacity="${clamp(e/.3,0,1)}">${mini(k,140+j*200,1000,78)}<line x1="${80+j*200}" y1="${940}" x2="${200+j*200}" y2="${1060}" stroke="#ff3a2a" stroke-width="10" stroke-linecap="round"/></g>`;});
  o+=chip(540,1260,'EN LA PARTE 2, OTROS CINCO',lt-1.8,'#ffd21a');}
 return o;}
