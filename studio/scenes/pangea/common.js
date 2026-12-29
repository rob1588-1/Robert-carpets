// Ayudas de escena del Short de Pangea
// Con window.VC (cortes según la voz) cada toma se estira o encoge para caer en su palabra
function shotAt(t){const C=window.VC||CUTS;let i=0;while(i<C.length-2&&t>=C[i+1])i++;const k=window.VC?(CUTS[i+1]-CUTS[i])/(C[i+1]-C[i]):1;return [i,(t-C[i])*k];}
function camL(a,b,u){return [lr(a[0],b[0],u),lr(a[1],b[1],u),lr(a[2],b[2],u)];}
const fmtMa=v=>Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
function maChip(ma,e,fut){if(e<=0)return '';return chip(1650,ma<.5?'HOY':(fut?'DENTRO DE ':'HACE ')+fmtMa(ma)+' MILLONES DE AÑOS',e,'#ffd21a');}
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
