// Base común estilo "pantalla de inteligencia" para el Ártico (vertical 1080x1920, mapa polar 4096x4096 EPSG:3413).
const W=1080,H=1920,X=document.getElementById('c').getContext('2d'),ov=document.getElementById('ov');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,lr=(a,b,u)=>a+(b-a)*clamp(u,0,1);
const E=(t,a,d)=>clamp((t-a)/d,0,1);
let G,IM={};const load=(k,s)=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r()};i.src=s;});
function rnd(s){s=Math.sin(s*12.9898)*43758.5453;return s-Math.floor(s);}
function scramble(txt,e,dur){if(e<0)return '';const n=txt.length,k=Math.floor(clamp(e/dur,0,1)*n);const A='ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&';
 let o='';for(let i=0;i<n;i++)o+=i<k||' .,–-%'.includes(txt[i])?txt[i]:A[Math.floor(rnd(i*7.1+Math.floor(e*24))*A.length)];return o;}
const P=(lo,la)=>PJ(lo,la);
// cámara: claves [t, x, y, escala] en píxeles del mapa
function camAt(K,t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],u=ease(clamp((t-a[0])/(b[0]-a[0]),0,1));return [lr(a[1],b[1],u),lr(a[2],b[2],u),lr(a[3],b[3],u)];}
const toS=(c,p)=>[(p[0]-c[0])*c[2]+W/2,(p[1]-c[1])*c[2]+H/2];
const S=(c,lo,la)=>toS(c,P(lo,la));
function path(c,rings){X.beginPath();for(const r of rings){r.forEach((p,i)=>{const [x,y]=toS(c,p);i?X.lineTo(x,y):X.moveTo(x,y);});X.closePath();}}
function lines(c,ls){X.beginPath();for(const l of ls){l.forEach((p,i)=>{const [x,y]=toS(c,p);i?X.lineTo(x,y):X.moveTo(x,y);});}}
const PAT={};function mkGrid(k,col){const g=document.createElement('canvas');g.width=g.height=36;const q=g.getContext('2d');q.strokeStyle=col;q.lineWidth=1;q.strokeRect(.5,.5,36,36);q.fillStyle=col;q.fillRect(17,17,2,2);PAT[k]=X.createPattern(g,'repeat');}
const COL={ru:['rgba(225,30,120,.70)','rgba(255,140,200,.95)','m'],us:['rgba(40,110,255,.62)','rgba(140,190,255,.95)','b'],gl:['rgba(240,40,60,.55)','rgba(255,150,160,.95)','r'],ca:['rgba(255,140,30,.55)','rgba(255,200,130,.95)','o'],no:['rgba(30,200,170,.55)','rgba(140,255,230,.95)','g']};
// país relleno con cuadrícula; barrido opcional (sw: 0..1 de izquierda a derecha en pantalla)
function fillC(c,k,f,sw){if(f<=0)return;X.save();if(sw!==undefined&&sw<1){X.beginPath();X.rect(0,0,W*sw,H);X.clip();}X.globalAlpha=f;
 path(c,G[k]);X.fillStyle=COL[k][0];X.fill('evenodd');X.fillStyle=PAT[COL[k][2]];X.fill('evenodd');X.lineWidth=4;X.strokeStyle=COL[k][1];X.stroke();X.restore();}
function base(c,t){X.setTransform(1,0,0,1,0,0);X.fillStyle='#05071a';X.fillRect(0,0,W,H);
 X.drawImage(IM.map,W/2-(c[0]+1024)*c[2],H/2-(c[1]+1024)*c[2],6144*c[2],6144*c[2]);}
function borders(c){lines(c,G.bord);X.lineWidth=1.8;X.strokeStyle='rgba(220,245,255,.6)';X.stroke();}
function vignette(){let gr=X.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.72);gr.addColorStop(0,'rgba(20,10,60,0)');gr.addColorStop(1,'rgba(40,20,110,.85)');X.fillStyle=gr;X.fillRect(0,0,W,H);X.fillStyle='rgba(60,40,160,.14)';X.fillRect(0,0,W,H);}
// línea punteada geográfica (lista lon/lat), dibujada hasta la fracción f
function geoLine(c,pts,f,col,w,dash){if(f<=0)return;const s=pts.map(([lo,la])=>S(c,lo,la));let L=0;const d=[0];for(let i=1;i<s.length;i++){L+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);d.push(L);}
 const lim=L*f;X.save();X.beginPath();X.moveTo(...s[0]);let hd=s[0];for(let i=1;i<s.length;i++){if(d[i]<=lim){X.lineTo(...s[i]);hd=s[i];}else{const u=(lim-d[i-1])/(d[i]-d[i-1]);hd=[lr(s[i-1][0],s[i][0],u),lr(s[i-1][1],s[i][1],u)];X.lineTo(...hd);break;}}
 X.setLineDash(dash||[]);X.lineCap='round';X.strokeStyle=col;X.lineWidth=w;X.shadowColor=col;X.shadowBlur=14;X.stroke();X.restore();return hd;}
// interpolación suave de una ruta lon/lat
function smooth(pts,n){const o=[];for(let i=0;i<pts.length-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)];
 for(let k=0;k<n;k++){const u=k/n,u2=u*u,u3=u2*u;o.push([0,1].map(j=>.5*(2*p1[j]+(-p0[j]+p2[j])*u+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*u2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*u3)));}}o.push(pts[pts.length-1]);return o;}
function lab(x,y,txt,e,size,col,dur){if(e<0)return '';return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${size}" fill="${col||'#fff'}" letter-spacing="3" opacity="${clamp(e/.15,0,1)}" stroke="rgba(5,5,25,.8)" stroke-width="6" paint-order="stroke">${scramble(txt,e,dur||.7)}</text>`;}
function pulse(x,y,t,col,r){const pl=(t*1.2)%1;return `<circle cx="${x}" cy="${y}" r="${r+r*3*pl}" fill="none" stroke="${col}" stroke-width="3" opacity="${1-pl}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;}
function reticle(x,y,e,col){if(e<0)return '';const s=lr(130,46,ease(clamp((e-.3)/.5,0,1)));return `<g opacity="${clamp(e/.2,0,1)}"><rect x="${x-s}" y="${y-s}" width="${2*s}" height="${2*s}" fill="none" stroke="${col}" stroke-width="3"/><path d="M${x-s-24},${y}H${x-s+10}M${x+s-10},${y}H${x+s+24}M${x},${y-s-24}V${y-s+10}M${x},${y+s-10}V${y+s+24}" stroke="${col}" stroke-width="3"/></g>`;}
// dato grande arriba (blanco) con subtítulo
function topBig(big,sub,e,col){if(e<0)return '';const a=clamp(e/.25,0,1),y=lr(470,430,ease(a));return `<g opacity="${a}"><text x="540" y="${y}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${Math.min(120,1750/big.length)}" fill="${col||'#fff'}" stroke="rgba(5,5,25,.85)" stroke-width="10" paint-order="stroke">${scramble(big,e,.5)}</text>${sub?`<text x="540" y="${y+64}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#e8f2ff" letter-spacing="2" stroke="rgba(5,5,25,.85)" stroke-width="7" paint-order="stroke">${scramble(sub,e-.2,.7)}</text>`:''}</g>`;}
function chip(x,y,txt,e,col){if(e<0)return '';const w=txt.length*22+60;return `<g opacity="${clamp(e/.25,0,1)}"><rect x="${x-w/2}" y="${y-44}" width="${w}" height="64" fill="rgba(10,6,30,.82)" stroke="${col||'#ff4a8a'}" stroke-width="2"/><text x="${x}" y="${y}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#fff" letter-spacing="2">${scramble(txt,e,.7)}</text></g>`;}
// ventana satelital de cerca que nace de un punto
function satWin(c,t,t0,from,img,iw0,ih0,name,col){const we=E(t,t0,.6);if(we<=0)return {o:'',we:0};const [px,py]=from;const ew=ease(we);
 const bx=lr(px,80,ew),by=lr(py,560,ew),bw=lr(10,920,ew),bh=lr(10,690,ew);const z=1+.12*E(t,t0,6),iw=bw*z,ih=iw*ih0/iw0;
 X.save();X.beginPath();X.rect(bx,by,bw,bh);X.clip();X.drawImage(img,bx+bw/2-iw/2,by+bh/2-ih/2,iw,ih);X.restore();
 let o=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="none" stroke="${col||'#ff2a4a'}" stroke-width="4"/>`;
 if(we>=1)o+=`<text x="${bx+20}" y="${by-18}" font-family="Oswald" font-weight="700" font-size="54" fill="${col||'#ff3a50'}" letter-spacing="3">${scramble(name,t-t0-.6,.8)}</text>`;
 return {o,we,bx,by,bw,bh,z,iw,ih};}
// marco HUD con coordenadas, REC, columnas de números y línea de escaneo
function frame(t,c,lat,lon){const fx=60,fy=300,fw=960,fh=1320;let o=`<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="none" stroke="rgba(200,230,255,.7)" stroke-width="2"/>`;
 [[fx,fy,1,1],[fx+fw,fy,-1,1],[fx,fy+fh,1,-1],[fx+fw,fy+fh,-1,-1]].forEach(([x,y,a,b])=>o+=`<path d="M${x},${y+b*50} V${y} H${x+a*50}" fill="none" stroke="#e6f4ff" stroke-width="6"/>`);
 o+=`<text x="${fx+10}" y="${fy-16}" font-family="monospace" font-size="22" fill="rgba(210,235,255,.8)">SAT-7 // ${(lat+Math.sin(t)*.0005).toFixed(4)}N ${lon.toFixed(4)}E // ZOOM ${(c[2]*10).toFixed(1)}x</text>`;
 o+=`<text x="${fx+fw-10}" y="${fy-16}" text-anchor="end" font-family="monospace" font-size="22" fill="rgba(255,120,170,.9)">● REC ${String(Math.floor(t*30)).padStart(5,'0')}</text>`;
 for(let col=0;col<2;col++)for(let r=0;r<26;r++){const v=Math.floor(rnd(r*13+col*101+Math.floor(t*8))*99999);o+=`<text x="${fx+fw-150+col*75}" y="${fy+60+r*34}" font-family="monospace" font-size="18" fill="rgba(200,230,255,${.18+.3*rnd(r+col*7)})">${String(v).padStart(5,'0')}</text>`;}
 for(let r=0;r<8;r++)o+=`<rect x="${fx+16}" y="${fy+fh-40-r*22}" width="${20+90*rnd(r+Math.floor(t*4))}" height="8" fill="rgba(200,230,255,.35)"/>`;
 const sy=fy+((t*260)%fh);o+=`<rect x="${fx}" y="${sy}" width="${fw}" height="2" fill="rgba(180,220,255,.25)"/>`;return o;}
async function boot(extra){G=window.GEO;await load('map','../../assets/arc_pol_nat_ext.jpg');for(const [k,s] of extra||[])await load(k,s);await document.fonts.load('700 40px Oswald');
 mkGrid('m','rgba(255,210,235,.35)');mkGrid('b','rgba(200,225,255,.35)');mkGrid('r','rgba(255,215,220,.35)');mkGrid('o','rgba(255,230,200,.35)');mkGrid('g','rgba(210,255,245,.35)');render(0);window.READY=1;}
// ===== Estilo de siempre (pedido del usuario): satélite natural, bandera transparente sobre el país, borde neón que se dibuja,
// banderas en círculo, textos blancos limpios. De la "pantalla de inteligencia" solo quedan la mira y la ventana de cerca.
scramble=(txt,e)=>e<0?'':txt;
const FLC={};
function mkFlag(k,draw){const g=document.createElement('canvas');g.width=300;g.height=200;draw(g.getContext('2d'));FLC[k]=g;FLC[k+'_u']=g.toDataURL();}
function nordic(q,bg,cr,inner){q.fillStyle=bg;q.fillRect(0,0,300,200);q.fillStyle=cr;q.fillRect(80,0,50,200);q.fillRect(0,75,300,50);if(inner){q.fillStyle=inner;q.fillRect(92,0,26,200);q.fillRect(0,87,300,26);}}
function mkFlags(){
 mkFlag('ru',q=>{[['#fff',0],['#0039a6',1],['#d52b1e',2]].forEach(([c,i])=>{q.fillStyle=c;q.fillRect(0,i*66.7,300,67.5);});});
 mkFlag('us',q=>{for(let i=0;i<13;i++){q.fillStyle=i%2?'#fff':'#b22234';q.fillRect(0,i*200/13,300,200/13+.5);}q.fillStyle='#3c3b6e';q.fillRect(0,0,120,107.7);q.fillStyle='#fff';for(let r=0;r<9;r++)for(let k=0;k<(r%2?5:6);k++){q.beginPath();q.arc(10+k*20+(r%2?10:0),7+r*11.2,3.2,0,7);q.fill();}});
 mkFlag('dk',q=>nordic(q,'#c8102e','#fff'));
 mkFlag('no',q=>nordic(q,'#ba0c2f','#fff','#00205b'));
 mkFlag('fi',q=>nordic(q,'#fff','#002f6c'));
 mkFlag('ca',q=>{q.fillStyle='#d52b1e';q.fillRect(0,0,300,200);q.fillStyle='#fff';q.fillRect(75,0,150,200);q.fillStyle='#d52b1e';q.save();q.translate(150,104);q.scale(1.9,1.9);q.beginPath();
  const L=[[0,-38],[7,-25],[14,-28],[11,-6],[25,-20],[28,-13],[40,-15],[35,-3],[40,0],[20,15],[23,23],[3,20],[3,38],[-3,38],[-3,20],[-23,23],[-20,15],[-40,0],[-35,-3],[-40,-15],[-28,-13],[-25,-20],[-11,-6],[-14,-28],[-7,-25]];
  L.forEach(([x,y],i)=>i?q.lineTo(x,y*.95):q.moveTo(x,y*.95));q.closePath();q.fill();q.restore();});
}
const FCODE={ru:'ru',us:'us',gl:'dk',ca:'ca',no:'no'};
const NEON={ru:'#ff5a7a',us:'#5ab4ff',gl:'#ff6a78',ca:'#ffa24a',no:'#5affd8'};
const _bb={};function bbox(c,k){const b=_bb[k]||(_bb[k]=(()=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const r of G[k])for(const [x,y] of r){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}return [x0,y0,x1,y1];})());
 const [a,b2]=toS(c,[b[0],b[1]]),[d,e]=toS(c,[b[2],b[3]]);return [a,b2,d-a,e-b2];}
// relleno = bandera transparente; el borde neón se dibuja con 'dr' (0..1)
fillC=function(c,k,f,dr){if(f<=0)return;const d=dr===undefined?1:dr;X.save();X.globalAlpha=f*.5*clamp(d*1.4-.2,0,1);path(c,G[k]);X.clip('evenodd');
 const [x,y,w,h]=bbox(c,k),s=Math.max(w/300,h/200);X.drawImage(FLC[FCODE[k]],x+w/2-150*s,y+h/2-100*s,300*s,200*s);X.restore();
 X.save();X.globalAlpha=f;X.strokeStyle=NEON[k];X.shadowColor=NEON[k];X.shadowBlur=16;X.lineWidth=3.5;X.lineJoin='round';
 for(const r of G[k]){if(r.length<4)continue;const s=r.map(p=>toS(c,p));let L=0;for(let i=1;i<s.length;i++)L+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);if(L<3)continue;
  X.setLineDash([L*d,L+10]);X.beginPath();s.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.closePath();X.stroke();}X.restore();}
borders=function(c){lines(c,G.bord);X.lineWidth=1.6;X.strokeStyle='rgba(255,255,255,.55)';X.stroke();};
vignette=function(){let gr=X.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.75);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');X.fillStyle=gr;X.fillRect(0,0,W,H);};
frame=()=>'';
// nombre de país con bandera en círculo encima
const NAMEFL={'RUSIA':'ru','ALASKA':'us','ALASKA (EE. UU.)':'us','CANADÁ':'ca','GROENLANDIA':'dk','NORUEGA':'no','FINLANDIA':'fi'};
function flagCircle(x,y,r,code,e){if(e<=0)return '';const s=clamp(e/.3,0,1),k=1+.25*Math.sin(Math.PI*s)*(1-s),id='fc'+code+Math.round(x)+Math.round(y);const rr=r*k;
 return `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${rr}"/></clipPath></defs><g opacity="${s}"><image href="${FLC[code+'_u']}" x="${x-rr*1.55}" y="${y-rr*1.05}" width="${rr*3.1}" height="${rr*2.1}" preserveAspectRatio="none" clip-path="url(#${id})"/><circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="#fff" stroke-width="4"/></g>`;}
const _lab0=lab;lab=function(x,y,txt,e,size,col,dur){let o=_lab0(x,y,txt,e,size,'#ffffff',dur);const fc=NAMEFL[txt];if(fc&&e>0&&size>=34)o=flagCircle(x,y-size*.8-Math.max(26,size*.5)-10,Math.max(26,size*.5),fc,e)+o;return o;};
const _boot0=boot;boot=async function(extra){mkFlags();IM.dummy=1;await _boot0(extra);};
