// ===== Espías en Cuba · PARTE 3: lo que pierden si cae el gobierno — tomas cronometradas a voces/cuba_esp/v3 (+1,6 s de cola) =====
const CUTS=[0,3.2,5.6,9.8,14.8,19.2,23.4,27.95];
// eje de Cuba para repartir los parques solares
const AX3=[[21.9,-84.3],[22.45,-83.3],[22.75,-82.2],[22.85,-81.0],[22.55,-79.9],[22.0,-78.8],[21.45,-77.7],[20.85,-76.6],[20.25,-75.3]];
const SOL=(()=>{const r=rng(77),o=[];for(let i=0;i<49;i++){const u=r()*(AX3.length-1),k=Math.floor(u),f=u-k;const a=AX3[k],b=AX3[k+1];o.push([a[0]+(b[0]-a[0])*f+(r()-.5)*.45,a[1]+(b[1]-a[1])*f+(r()-.5)*.5,r()]);}return o.sort((p,q)=>p[1]-q[1]);})();
const WIDE=u=>look(lr(22.5,22.3,u),lr(-79.6,-79.3,u),lr(235,250,u),lr(66,68,u),lr(-8,-11,u));
const SHOTS=[
 // 0: Por eso Cuba vale tanto. Si su gobierno cae…
 t=>{setLay(.9,.35+.25*(.5+.5*Math.sin(t*3)),.2,0);WIDE(ease(clamp(t/3.2,0,1)));},
 // 1: China pierde sus oídos (las antenas de Bejucal se apagan)
 t=>{setLay(0,0,0,1);ARR.visible=true;ARR.position.copy(xy(P.bej[0],P.bej[1],.014));ARR.scale.setScalar(.07);ARR.userData.masts.scale.y=1;
  ARR.userData.tips.forEach((s,i)=>s.material.opacity=(i/32>E(t,.5,1.4))?(Math.sin(t*5+i)>0?1:.3):0);ARR.rotation.y=t*.05;look(P.bej[0],P.bej[1],lr(.75,.95,t/2.4),lr(40,44,t/2.4),lr(20,40,t/2.4));},
 // 2: y casi cincuenta parques solares en un año
 t=>{setLay(.9,.3,.2,0);WIDE(ease(clamp(t/4.2,0,1))*.6+.4);},
 // 3: Rusia pierde a su aliado más cercano a Washington… y la deuda
 t=>{setLay(.9,.3,.3,0);const u=ease(clamp(t/5,0,1));look(lr(24.6,25.0,u),lr(-81.6,-81.4,u),lr(110,125,u),lr(56,60,u),0);},
 // 4: EE. UU. se quitaría de encima a los espías
 t=>{setLay(.85,.3,.2,0);fog(t,.8);const lead=lerpLL([23.62,-81.75],[23.52,-82.15],t/4.4);placeHelis(t,lead,.42,1.5,Math.PI+.18);const e=ease(clamp(t/4.4,0,1));
  look(lead[0]+.01,lead[1]+lr(-.06,.06,e),lr(3.6,9,e),lr(10,24,e),lr(-35,-5,e),lr(1.45,.8,e));},
 // 5: no es solo por Cuba: es por quién escucha a quién
 t=>{setLay(.9,.3,.3,0);const u=ease(clamp(t/4.2,0,1));look(lr(24.2,24.4,u),lr(-81.5,-81.3,u),lr(95,85,u),lr(56,52,u),0);},
 // 6: pregunta final
 t=>{setLay(.9,.35+.25*(.5+.5*Math.sin(t*3)),.2,0);WIDE(1-ease(clamp(t/4.5,0,1))*.3);}];
function curve(a,b,f,col,lift){if(f<=0)return '';const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-(lift||200);let d='';const N=40;for(let i=0;i<=N*f;i++){const u=i/N;d+=(i?'L':'M')+((1-u)*(1-u)*a[0]+2*u*(1-u)*mx+u*u*b[0]).toFixed(1)+','+((1-u)*(1-u)*a[1]+2*u*(1-u)*my+u*u*b[1]).toFixed(1);}
 return `<path d="${d}" fill="none" stroke="${col}" stroke-width="14" stroke-opacity=".18" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="5" stroke-dasharray="16 10" stroke-linecap="round"/>`;}
function qpt(a,b,u,lift){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-(lift||200);return [(1-u)*(1-u)*a[0]+2*u*(1-u)*mx+u*u*b[0],(1-u)*(1-u)*a[1]+2*u*(1-u)*my+u*u*b[1]];}
function solar(x,y,e){if(e<=0)return '';const k=.4+.6*eo(clamp(e/.25,0,1))+.25*Math.sin(Math.PI*clamp(e/.25,0,1));return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-15" y="-10" width="30" height="20" fill="#14305a" stroke="#ffd21a" stroke-width="3"/><path d="M-5,-10V10M5,-10V10M-15,0H15" stroke="#7fa8e0" stroke-width="1.5"/></g>`;}
function labels(i,lt,t){let o='';const h=PL('hab'),c=proj(xy(21.4,-78.6,0));
 if(i==0){o+=topL('CUBA VALE MUCHO','PARA TRES POTENCIAS',lt-.1,'#ffd21a');o+=lab(c[0],c[1]+70,'CUBA',lt-.2,58);
  [['cn',250,1250,.5],['ru',830,1250,.8],['us',540,680,1.1]].forEach(([k,x,y,t0])=>{o+=`<line x1="${x}" y1="${y}" x2="${h[0]}" y2="${h[1]}" stroke="#fff" stroke-width="3" stroke-dasharray="10 8" opacity="${.7*E(lt,t0,.4)}"/>`+flagC(x,y,62,k,lt-t0);});
  o+=chip(1560,'¿Y SI SU GOBIERNO CAE?',lt-2.0,'#ff6a5a');}
 if(i==1){o+=topL('CHINA PIERDE','SUS OÍDOS FRENTE A EE. UU.',lt-.1,'#ff6a5a');const b=PL('bej');o+=flagC(b[0],Math.max(720,b[1]-260),54,'cn',lt-.3);o+=lab(b[0],b[1]+210,'BEJUCAL',lt-.4,44,'#ffd21a');}
 if(i==2){let n=0;SOL.forEach(([la,lo],k)=>{const e=lt-.3-k*.055;if(e>0)n++;const q=proj(xy(la,lo,0));o+=solar(q[0],q[1],e);});
  o+=topL(n+' PARQUES SOLARES','LEVANTADOS CON CHINA · EN UN SOLO AÑO',lt-.1,'#ffd21a');o+=flagC(540,1560,56,'cn',lt-.6);}
 if(i==3){o+=topL('RUSIA PIERDE','SU ALIADO MÁS CERCANO A WASHINGTON',lt-.1,'#ff6a5a');o+=flagC(h[0],h[1]-110,50,'ru',lt-.3)+lab(h[0],h[1]+55,'LA HABANA',lt-.3,40);
  o+=curve(h,[820,-80],E(lt,.6,1.2),'#ff6a5a',60);o+=lab(820,700,'↑ HACIA WASHINGTON',lt-1.6,40);o+=chip(1520,'Y LOS MILLONES QUE CUBA LE DEBE',lt-2.8,'#ffd21a');}
 if(i==4){o+=topL('EE. UU.','SE QUITARÍA A LOS ESPÍAS DE ENCIMA',lt-.1,'#7fd0ff');const q=proj(HELI[0].position.clone().add(V3(0,.5,0)));o+=flagC(q[0],Math.max(640,q[1]-120),44,'us',lt-.5);o+=chip(1560,'A LA VUELTA DE LA ESQUINA',lt-3.4,'#fff');}
 if(i==5){const f=PL('mia'),k=PL('kw'),l=PL('bej');o+=topL(lt<2.0?'NO ES SOLO CUBA':'¿QUIÉN ESCUCHA A QUIÉN?','',lt<2.0?lt-.1:lt-2.0,lt<2.0?'#fff':'#ffd21a');
  o+=curve(l,f,E(lt,.3,.9),'#ff4a4a',140)+curve(k,l,E(lt,.9,.9),'#7fe0ff',-140);
  if(lt>1.2)for(let j=0;j<3;j++){const p=qpt(l,f,((lt*.7+j/3)%1),140),p2=qpt(k,l,((lt*.7+j/3)%1),-140);o+=`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#ff8a7a"/><circle cx="${p2[0]}" cy="${p2[1]}" r="9" fill="#bff0ff"/>`;}
  o+=flagC(f[0]+70,f[1]-40,40,'us',lt-.3)+flagC(l[0]-60,l[1]+60,40,'cn',lt-.3)+flagC(l[0]+40,l[1]+90,40,'ru',lt-.5);}
 if(i==6){o+=lab(c[0],c[1]+70,'CUBA',lt-.1,58);o+=flagC(h[0],h[1]-100,48,'cu',lt-.2);
  [['cn',220,1320],['ru',860,1320]].forEach(([k,x,y],j)=>{o+=`<line x1="${x}" y1="${y}" x2="${h[0]}" y2="${h[1]}" stroke="#ff6a5a" stroke-width="4" stroke-dasharray="12 8" opacity="${.8*E(lt,.6+j*.3,.4)}"/>`+flagC(x,y,80,k,lt-.4-j*.3);});
  o+=`<g opacity="${E(lt,.8,.4)}"><text x="540" y="420" text-anchor="middle" ${OSW} font-size="96" fill="#fff" stroke="rgba(0,0,0,.85)" stroke-width="10" paint-order="stroke">¿CHINA Y RUSIA</text><text x="540" y="530" text-anchor="middle" ${OSW} font-size="96" fill="#ffd21a" stroke="rgba(0,0,0,.85)" stroke-width="10" paint-order="stroke">DEFENDERÁN A CUBA?</text></g>`;
  o+=chip(1600,'DÉJALO EN LOS COMENTARIOS',lt-2.2,'#fff');}
 return o;}
