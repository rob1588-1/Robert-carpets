// Ayudas de escena del Short de Pangea
// Con window.VC (cortes según la voz) cada toma se estira o encoge para caer en su palabra
function shotAt(t){const C=window.VC||CUTS;let i=0;while(i<C.length-2&&t>=C[i+1])i++;const k=window.VC?(CUTS[i+1]-CUTS[i])/(C[i+1]-C[i]):1;return [i,(t-C[i])*k];}
function camL(a,b,u){return [lr(a[0],b[0],u),lr(a[1],b[1],u),lr(a[2],b[2],u)];}
const fmtMa=v=>Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
// línea del tiempo con las eras (pasado a la izquierda, futuro a la derecha)
const ERAS=[[252,201,'TRIÁSICO','#b07cd8'],[201,145,'JURÁSICO','#2fc6a8'],[145,66,'CRETÁCICO','#8fd14f'],[66,0,'CENOZOICO','#f2c12e'],[0,-250,'FUTURO','#7fb2ea']];
function maChip(ma,e,fut){if(e<=0)return '';const m=fut?-ma:ma,x0=110,x1=970,y=1690,X=v=>x0+(v>=0?(252-v)/252*.76:.76+(-v)/250*.24)*(x1-x0);let s=`<g opacity="${clamp(e/.2,0,1)}">`;
 s+=`<rect x="${x0-14}" y="${y-92}" width="${x1-x0+28}" height="136" rx="16" fill="rgba(6,16,32,.72)" stroke="rgba(255,255,255,.35)" stroke-width="2"/>`;
 for(const [a,b,n,c] of ERAS){const on=Math.abs(m)<.5?n=='CENOZOICO':(m<=a&&m>b);s+=`<rect x="${X(a)+2}" y="${y}" width="${X(b)-X(a)-4}" height="14" rx="7" fill="${c}" opacity="${on?1:.45}"/><text x="${(X(a)+X(b))/2}" y="${y+38}" text-anchor="middle" ${OSW} font-size="${on?24:20}" fill="${on?'#fff':'rgba(255,255,255,.6)'}" letter-spacing="1">${n}</text>`;}
 s+=`<text x="${(X(252)+X(66))/2}" y="${y-12}" text-anchor="middle" ${OSW} font-size="18" fill="rgba(255,255,255,.55)" letter-spacing="2">— ÉPOCA DE LOS DINOSAURIOS —</text>`;
 const xm=X(clamp(m,-250,252));const t=Math.abs(m)<.5?'HOY':(m<0?'DENTRO DE ':'HACE ')+(Math.round(Math.abs(m))==1?'1 MILLÓN DE AÑOS':fmtMa(Math.abs(m))+' MILLONES DE AÑOS');
 s+=`<path d="M${xm-11},${y-6} L${xm+11},${y-6} L${xm},${y+8}Z" fill="#fff"/><circle cx="${xm}" cy="${y+7}" r="11" fill="none" stroke="#fff" stroke-width="3"/>`;
 const tw=t.length*19+40,tx=clamp(xm,x0+tw/2,x1-tw/2);s+=`<text x="${tx}" y="${y-44}" text-anchor="middle" ${OSW} font-size="38" fill="#ffd21a" letter-spacing="1">${t}</text></g>`;return s;}
// huellas que caminan de a hacia b
function steps(a,b,f,e){if(e<=0)return '';let o='';const n=12,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),g=Math.atan2(dy,dx)*180/Math.PI+90;
 for(let i=0;i<n;i++){const u=(i+.5)/n;if(u>f)break;const s=(i%2?1:-1)*14;const x=a[0]+dx*u-dy/L*s,y=a[1]+dy*u+dx/L*s;
  o+=`<g transform="translate(${x},${y}) rotate(${g})" opacity="${clamp(e/.2,0,1)}"><ellipse cx="0" cy="-6" rx="9" ry="14" fill="#fff"/><ellipse cx="0" cy="13" rx="6" ry="6" fill="#fff"/></g>`;}
 return o;}
// punto de un lugar de hoy: [lon,lat,pid]
const PT=(lon,lat,pid)=>P(lon,lat,pid);
function arrow(a,b,e,col,w){if(e<=0)return '';const q=[a[0]+(b[0]-a[0])*eo(e),a[1]+(b[1]-a[1])*eo(e)];const g=Math.atan2(q[1]-a[1],q[0]-a[0]);const h=(w||8)*3;
 return `<g opacity="${clamp(e/.2,0,1)}"><line x1="${a[0]}" y1="${a[1]}" x2="${q[0]-Math.cos(g)*h*.6}" y2="${q[1]-Math.sin(g)*h*.6}" stroke="${col}" stroke-width="${w||8}" stroke-linecap="round"/><path d="M${q[0]},${q[1]} L${q[0]-Math.cos(g-.5)*h},${q[1]-Math.sin(g-.5)*h} L${q[0]-Math.cos(g+.5)*h},${q[1]-Math.sin(g+.5)*h}Z" fill="${col}"/></g>`;}
function pulse(x,y,t,col,R0){let o='';for(let j=0;j<3;j++){const ph=(t*.9+j/3)%1;o+=`<circle cx="${x}" cy="${y}" r="${(R0||100)*ph}" fill="none" stroke="${col}" stroke-width="5" opacity="${(1-ph)*.9}"/>`;}return o;}

// océanos de la época: puntos virtuales que viajan con una placa
function oceans(e){if(e<=0)return '';let s='';const t=P(58,44,503),p=P(-128,12,101);p[0]=Math.max(p[0],120);
 s+=lab(t[0],t[1],'MAR DE TETIS',e,38,'#bfe9ff');return s;}

// gancho grande en el centro: líneas [texto,tamaño,color]
function hookT(lines,e,y0){if(e<=0)return '';const a=clamp(e/.25,0,1),k=1+.18*(1-eo(a));let y=y0||560,o=`<g opacity="${a}" transform="translate(540,${y}) scale(${k}) translate(-540,${-y})">`;
 for(const [t,sz,col] of lines){y+=sz*.92;o+=`<text x="540" y="${y}" text-anchor="middle" ${OSW} font-size="${sz}" fill="${col}" stroke="rgba(0,0,0,.85)" stroke-width="${sz*.09}" paint-order="stroke">${t}</text>`;y+=sz*.12;}return o+'</g>';}
