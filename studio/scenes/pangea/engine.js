// Motor del Short de Pangea: continentes con textura satelital (BlueMarble) movidos placa por placa con el modelo
// Müller et al. 2019 (EarthByte, CC BY 4.0). Mapa plano (equirectangular), estilo del video del Ártico.
const W=1080,H=1920;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x,0,1);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},eo=x=>{x=clamp(x,0,1);return 1-Math.pow(1-x,3)},lr=(a,b,u)=>a+(b-a)*clamp(u,0,1),E=(t,a,d)=>clamp((t-a)/d,0,1);
const D2R=Math.PI/180;
// ---------- cuaterniones [w,x,y,z] ----------
const qmul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const qconj=a=>[a[0],-a[1],-a[2],-a[3]];
function slerp(a,b,u){let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3];if(d<0){b=b.map(x=>-x);d=-d;}if(d>.9995){const r=a.map((x,i)=>x+(b[i]-x)*u);const n=Math.hypot(...r);return r.map(x=>x/n);}const th=Math.acos(d),s=Math.sin(th);const p=Math.sin((1-u)*th)/s,q=Math.sin(u*th)/s;return a.map((x,i)=>x*p+b[i]*q);}
function qaxis(lat,lon,ang){const la=lat*D2R,lo=lon*D2R,s=Math.sin(ang*D2R/2);return [Math.cos(ang*D2R/2),Math.cos(la)*Math.cos(lo)*s,Math.cos(la)*Math.sin(lo)*s,Math.sin(la)*s];}
function qmat(q){const [w,x,y,z]=q;return [1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y),2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x),2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)];}
const v3=(lon,lat)=>[Math.cos(lat*D2R)*Math.cos(lon*D2R),Math.cos(lat*D2R)*Math.sin(lon*D2R),Math.sin(lat*D2R)];
function mv(m,v){return [m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]];}
const merc=la=>Math.log(Math.tan(Math.PI/4+clamp(la,-85,85)*D2R/2))/D2R;
const ll=v=>[Math.atan2(v[1],v[0])/D2R,Math.asin(clamp(v[2],-1,1))/D2R];
// ---------- rotación de una placa en el tiempo t (Ma) ----------
function qAt(pid,t){const A=PG.Q[pid];if(!A)return [1,0,0,0];const f=clamp(t,0,250)/2,i=Math.min(A.length-2,Math.floor(f));return slerp(A[i],A[i+1],f-i);}
// ---------- grupos (continentes) ----------
const GRP={};
function grpOf(pid,c){if(pid==501)return 'IN';if(pid==503)return 'AR';if(pid==702)return 'MG';if(pid==801)return 'AU';if(pid==102)return 'GL';
 const [lo,la]=c;if(la<-58)return 'AQ';if(lo>105&&lo<160&&la<-8&&la>-46)return 'AU';if(lo>-85&&lo<-33&&la<13&&la>-57)return 'SA';if(lo<-50&&la>=13)return 'NA';
 if(lo>-20&&lo<52&&la<37&&la>-36&&!(lo>34&&la>12))return 'AF';if(lo>34&&lo<60&&la>12&&la<32)return 'AR';if(lo>66&&lo<93&&la>5&&la<30)return 'IN';return 'EA';}
// ---------- render WebGL de la tierra ----------
const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(W,H);R.setPixelRatio(1);R.setClearColor(0x000000,0);
const S=new THREE.Scene(),CAM=new THREE.OrthographicCamera(-1,1,1,-1,-10,10);
const TL=new THREE.TextureLoader();let pend=2;const TX={};
function ldT(k,f,lin){TL.load(f,t=>{t.flipY=false;if(lin){t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;}else{t.anisotropy=8;}TX[k]=t;pend--;});}
ldT('bm','../../assets/pg_bm.jpg');ldT('id','../../assets/pg_id.png',true);
const MESH=[];
function buildMeshes(){
 for(const pid of PG.pids){const idx=PG.idx[pid],cells=PG.cells[idx];if(!cells)continue;
  const N=cells.length*6,V=new Float32Array(N*3),P0=new Float32Array(N*3),UV=new Float32Array(N*2),POS=new Float32Array(N*3);let k=0,sx=0,sy=0;
  for(const c of cells){const cy=Math.floor(c/360),cx=c%360;const lo0=-180+cx,la0=90-cy;sx+=lo0+.5;sy+=la0-.5;
   for(const [a,b] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const lo=lo0+a,la=la0-b;const v=v3(lo,la);V.set(v,k*3);UV[k*2]=(lo+180)/360;UV[k*2+1]=(90-la)/180;k++;}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(POS,3));g.setAttribute('uv',new THREE.BufferAttribute(UV,2));P0.set(V);g.setAttribute('p0',new THREE.BufferAttribute(P0,3));
  const m=new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,depthTest:false,uniforms:{bm:{value:TX.bm},idt:{value:TX.id},uI:{value:idx},uIce:{value:0},uTint:{value:new THREE.Vector4(0,0,0,0)},uDim:{value:1},uA:{value:1}},
   vertexShader:'attribute vec3 p0;varying vec3 vP;varying vec2 vU;void main(){vU=uv;vP=p0;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform sampler2D bm,idt;uniform float uI,uIce,uDim,uA;uniform vec4 uTint;varying vec2 vU;varying vec3 vP;float h3(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.);}float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}float fbm(vec3 p){return .5*vn(p)+.25*vn(p*2.1)+.125*vn(p*4.3)+.125*vn(p*9.1);}void main(){vec4 q=texture2D(idt,vU);float i=floor(q.r*255.+.5)+floor(q.g*255.+.5)*256.;if(abs(i-uI)>.5)discard;
    vec3 c=texture2D(bm,vU).rgb;float L=dot(c,vec3(.3,.59,.11));float sat=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));float ice=smoothstep(.55,.8,L)*(1.-smoothstep(.06,.2,sat));
    float n1=fbm(vP*160.),n2=fbm(vP*14.+3.);vec3 earth=mix(vec3(.34,.38,.22),vec3(.58,.50,.34),n2*.7+n1*.3)*(.8+.45*(L-.7));c=mix(c,earth,ice*(1.-uIce));
    c=mix(c,uTint.rgb,uTint.a);gl_FragColor=vec4(c*uDim,uA);}`});
  const meshes=[-360,0,360].map(o=>{const me=new THREE.Mesh(g,m);me.position.x=o;me.frustumCulled=false;S.add(me);return me;});
  const cen=[sx/cells.length,sy/cells.length];const gr=grpOf(pid,cen);GRP[pid]=gr;
  MESH.push({pid,V,POS,g,m,meshes,gr,N});}}
// ---------- estado del cuadro ----------
let FQ={},CAMS=[0,0,100];
function frameQ(t,o){FQ={};for(const pid of PG.pids){const tt=o.tg?(o.tg(GRP[pid],pid)??t):t;let q=qAt(pid,tt);if(o.frame=='af')q=qmul(qconj(qAt(701,tt)),q);if(o.ov){const x=o.ov(pid,GRP[pid]);if(x)q=qmul(x,q);}FQ[pid]=q;}}
function placeLand(){for(const M of MESH){const m=qmat(FQ[M.pid]||[1,0,0,0]);const V=M.V,P=M.POS;
  for(let i=0;i<M.N;i+=3){let l0;for(let j=0;j<3;j++){const k=(i+j)*3;const r=mv(m,[V[k],V[k+1],V[k+2]]);let [lo,la]=ll(r);if(j==0)l0=lo;else{lo-=360*Math.round((lo-l0)/360);}P[k]=lo;P[k+1]=merc(la);P[k+2]=0;}
   // centrar el triángulo cerca de la cámara
   const sh=360*Math.round((P[i*3]-CAMS[0])/360);if(sh){for(let j=0;j<3;j++)P[(i+j)*3]-=sh;}}
  M.g.attributes.position.needsUpdate=true;}}
// punto actual de un lugar de hoy (lon,lat) que va con la placa pid -> pantalla
function P(lon,lat,pid){const q=FQ[pid]||[1,0,0,0];const [lo,la]=ll(mv(qmat(q),v3(lon,lat)));return toS(lo,la);}
function toS(lo,la){const k=W/CAMS[2];let d=lo-CAMS[0];d-=360*Math.round(d/360);return [W/2+d*k,H/2-(merc(la)-CAMS[3])*k];}
function GP(lon,lat,pid,t){return ll(mv(qmat(qAt(pid,t)),v3(lon,lat)));}
function LL(name){const a=PG.lab[name];return P(a[0],a[1],a[2]);}
// ---------- 2D ----------
const C=document.createElement('canvas');C.width=W;C.height=H;document.body.insertBefore(C,document.getElementById('ov'));const X=C.getContext('2d');
const OFF=document.createElement('canvas');OFF.width=W/2;OFF.height=H/2;const OX=OFF.getContext('2d');
const SEA=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const gr=g.createRadialGradient(W/2,H*.45,100,W/2,H/2,H*.75);gr.addColorStop(0,'#2f78c4');gr.addColorStop(1,'#16508f');g.fillStyle=gr;g.fillRect(0,0,W,H);
 let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};for(let i=0;i<2600;i++){g.fillStyle=`rgba(255,255,255,${r()*.035})`;const x=r()*W,y=r()*H;g.fillRect(x,y,2+r()*30,1+r()*2);}return c;})();
function glowLayer(blur,col,alpha,mask){if(alpha<=0)return;OX.clearRect(0,0,W/2,H/2);OX.filter=`blur(${blur/2}px)`;OX.drawImage(R.domElement,0,0,W/2,H/2);OX.filter='none';OX.globalCompositeOperation='source-in';OX.fillStyle=col;OX.fillRect(0,0,W/2,H/2);
 if(mask){OX.globalCompositeOperation='destination-in';const g=OX.createRadialGradient(mask[0]/2,mask[1]/2,0,mask[0]/2,mask[1]/2,mask[2]/2);g.addColorStop(0,'#fff');g.addColorStop(.6,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');OX.fillStyle=g;OX.fillRect(0,0,W/2,H/2);}OX.globalCompositeOperation='source-over';
 X.globalAlpha=alpha;X.drawImage(OFF,0,0,W,H);X.globalAlpha=1;}
// banderas
function star(g,cx,cy,r){g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.38:r;g[i?'lineTo':'moveTo'](cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}g.closePath();g.fill();}
const FLAG={};function mkFlag(c,fn){const cv=document.createElement('canvas');cv.width=300;cv.height=200;fn(cv.getContext('2d'),300,200);FLAG[c]=cv;}
mkFlag('us',(g,w,h)=>{for(let i=0;i<13;i++){g.fillStyle=i%2?'#fff':'#b22234';g.fillRect(0,i*h/13,w,h/13+1);}g.fillStyle='#3c3b6e';g.fillRect(0,0,w*.4,h*7/13);g.fillStyle='#fff';for(let r=0;r<5;r++)for(let k=0;k<6;k++){g.beginPath();g.arc(w*(.035+k*.065),h*(.06+r*.1),h*.018,0,7);g.fill();}});
mkFlag('cn',(g,w,h)=>{g.fillStyle='#de2910';g.fillRect(0,0,w,h);g.fillStyle='#ffde00';star(g,w*.17,h*.25,h*.15);[[.33,.1],[.4,.2],[.4,.35],[.33,.45]].forEach(([a,b])=>star(g,w*a,h*b,h*.05));});
mkFlag('br',(g,w,h)=>{g.fillStyle='#009c3b';g.fillRect(0,0,w,h);g.fillStyle='#ffdf00';g.beginPath();g.moveTo(w*.08,h/2);g.lineTo(w/2,h*.1);g.lineTo(w*.92,h/2);g.lineTo(w/2,h*.9);g.fill();g.fillStyle='#002776';g.beginPath();g.arc(w/2,h/2,h*.22,0,7);g.fill();});
mkFlag('ao',(g,w,h)=>{g.fillStyle='#cc092f';g.fillRect(0,0,w,h/2);g.fillStyle='#111';g.fillRect(0,h/2,w,h/2);g.fillStyle='#ffcb00';star(g,w/2,h/2,h*.12);});
mkFlag('in',(g,w,h)=>{['#ff9933','#fff','#138808'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*h/3,w,h/3+1);});g.strokeStyle='#000080';g.lineWidth=4;g.beginPath();g.arc(w/2,h/2,h*.12,0,7);g.stroke();});
mkFlag('au',(g,w,h)=>{g.fillStyle='#012169';g.fillRect(0,0,w,h);g.fillStyle='#fff';[[.75,.2],[.65,.45],[.85,.42],[.75,.78],[.25,.72]].forEach(([a,b])=>star(g,w*a,h*b,h*.07));g.fillStyle='#c8102e';g.fillRect(0,h*.2,w*.5,h*.08);g.fillRect(w*.21,0,w*.08,h*.5);});
mkFlag('ru',(g,w,h)=>{['#fff','#0039a6','#d52b1e'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*h/3,w,h/3+1);});});
mkFlag('aq',(g,w,h)=>{g.fillStyle='#3a7dce';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.beginPath();g.ellipse(w/2,h/2,w*.28,h*.25,0,0,7);g.fill();});
const FLU={};for(const k in FLAG)FLU[k]=FLAG[k].toDataURL();
function ringPath(r){X.beginPath();let first=true,l0=null;for(const [lo,la,pid] of r){const q=FQ[pid]||[1,0,0,0];let [x,y]=ll(mv(qmat(q),v3(lo,la)));const s=toS(x,y);if(first){X.moveTo(s[0],s[1]);first=false;}else X.lineTo(s[0],s[1]);}X.closePath();}
function flagFill(code,ctr,a){if(a<=0)return;const rings=PG.ct[ctr];if(!rings)return;X.save();X.beginPath();for(const r of rings){let first=true;for(const [lo,la,pid] of r){const q=FQ[pid]||[1,0,0,0];const [x,y]=ll(mv(qmat(q),v3(lo,la)));const s=toS(x,y);if(first){X.moveTo(s[0],s[1]);first=false;}else X.lineTo(s[0],s[1]);}X.closePath();}
 X.clip();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const r of rings)for(const [lo,la,pid] of r){const q=FQ[pid]||[1,0,0,0];const [x,y]=ll(mv(qmat(q),v3(lo,la)));const s=toS(x,y);x0=Math.min(x0,s[0]);x1=Math.max(x1,s[0]);y0=Math.min(y0,s[1]);y1=Math.max(y1,s[1]);}
 X.globalAlpha=a;X.drawImage(FLAG[code],x0,y0,x1-x0,y1-y0);X.globalAlpha=1;X.restore();
 X.save();X.strokeStyle='#fff';X.lineWidth=3;X.globalAlpha=Math.min(1,a*1.8);X.shadowColor='#fff';X.shadowBlur=10;X.beginPath();for(const r of rings){let first=true;for(const [lo,la,pid] of r){const q=FQ[pid]||[1,0,0,0];const [x,y]=ll(mv(qmat(q),v3(lo,la)));const s=toS(x,y);if(first){X.moveTo(s[0],s[1]);first=false;}else X.lineTo(s[0],s[1]);}X.closePath();}X.stroke();X.restore();}
const NEONC={NA:'#7fd0ff',SA:'#7dff8f',AF:'#ffd21a',EA:'#ff9a5a',IN:'#ff6ad5',AU:'#ffb03a',AQ:'#e8f6ff',GL:'#7fd0ff',AR:'#ffd21a',MG:'#ffd21a'};
function neon(groups,a,col){if(a<=0)return;X.save();X.lineJoin='round';X.globalAlpha=a;
 for(const [pid,pts] of PG.coast){const g=GRP[pid];if(!groups.includes(g))continue;const q=qmat(FQ[pid]||[1,0,0,0]);X.beginPath();let prev=null;
  for(let i=0;i<pts.length;i++){const [x,y]=ll(mv(q,v3(pts[i][0],pts[i][1])));const s=toS(x,y);if(prev&&Math.abs(s[0]-prev[0])>W*.6)X.moveTo(s[0],s[1]);else if(i==0)X.moveTo(s[0],s[1]);else X.lineTo(s[0],s[1]);prev=s;}
  X.strokeStyle=col||NEONC[g]||'#fff';X.shadowColor=X.strokeStyle;X.shadowBlur=14;X.lineWidth=3.2;X.stroke();}
 X.restore();}
function borders(a){if(a<=0)return;X.save();X.globalAlpha=a;X.strokeStyle='#fff';X.lineWidth=1.6;X.beginPath();
 for(const [pid,pts] of PG.bord){const q=qmat(FQ[pid]||[1,0,0,0]);let prev=null;for(let i=0;i<pts.length;i++){const [x,y]=ll(mv(q,v3(pts[i][0],pts[i][1])));const s=toS(x,y);if(i==0||(prev&&Math.abs(s[0]-prev[0])>200))X.moveTo(s[0],s[1]);else X.lineTo(s[0],s[1]);prev=s;}}X.stroke();X.restore();}
// ---------- SVG ----------
const OSW=`font-family="Oswald" font-weight="700"`;
function topL(big,sub,e,col,y0){if(e<=0)return '';const a=clamp(e/.25,0,1),y=lr((y0||440)+40,(y0||440),eo(a));const fs=Math.min(124,1750/big.length);return `<g opacity="${a}"><text x="540" y="${y}" text-anchor="middle" ${OSW} font-size="${fs}" fill="${col||'#fff'}" stroke="rgba(0,0,0,.8)" stroke-width="10" paint-order="stroke">${big}</text>${sub?`<text x="540" y="${y+66}" text-anchor="middle" ${OSW} font-size="44" fill="#fff" letter-spacing="2" stroke="rgba(0,0,0,.8)" stroke-width="7" paint-order="stroke" opacity="${clamp((e-.2)/.25,0,1)}">${sub}</text>`:''}</g>`;}
function lab(x,y,txt,e,sz,col){if(e<=0||!(x>-80&&x<W+80&&y>280&&y<1760))return '';{const hw=txt.length*(sz||40)*.27+10;x=clamp(x,hw+8,W-hw-8);}return `<text x="${x}" y="${y}" text-anchor="middle" ${OSW} font-size="${sz||40}" fill="${col||'#fff'}" letter-spacing="2" opacity="${clamp(e/.2,0,1)}" stroke="rgba(0,0,0,.8)" stroke-width="7" paint-order="stroke">${txt}</text>`;}
function chip(y,txt,e,col){if(e<=0)return '';const w=txt.length*23+70,k=1+.25*(1-eo(clamp(e/.3,0,1)));return `<g transform="translate(540,${y}) scale(${k})" opacity="${clamp(e/.2,0,1)}"><rect x="${-w/2}" y="-46" width="${w}" height="70" rx="10" fill="rgba(6,16,32,.82)" stroke="${col||'#fff'}" stroke-width="3"/><text x="0" y="2" text-anchor="middle" ${OSW} font-size="42" fill="#fff" letter-spacing="2">${txt}</text></g>`;}
function flagC(x,y,r,c,e){if(e<=0)return '';const s=clamp(e/.3,0,1),rr=r*(1+.25*Math.sin(Math.PI*s)*(1-s));const id='f'+c+Math.round(x)+'_'+Math.round(y);return `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${rr}"/></clipPath></defs><g opacity="${s}"><image href="${FLU[c]}" x="${x-rr*1.55}" y="${y-rr*1.05}" width="${rr*3.1}" height="${rr*2.1}" preserveAspectRatio="none" clip-path="url(#${id})"/><circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="#fff" stroke-width="5"/></g>`;}
function yearBadge(ma,e){if(e<=0)return '';const t=ma<0.5?'HOY':(ma<0?'':'HACE '+Math.round(ma)+' MILLONES DE AÑOS');return chip(1640,t,e,'#ffd21a');}
// ---------- cuadro ----------
const ov=()=>document.getElementById('ov');
function prep(o){if(o._p)return;o._p=1;CAMS=o.cam.slice();CAMS[2]=Math.min(CAMS[2]*(o.zf||1.3),196);{const hl=CAMS[2]*H/W/2;CAMS[3]=clamp(merc(CAMS[1]),-178+hl,178-hl);}frameQ(o.t,o);}
function draw(o){prep(o);placeLand();
 const k=W/CAMS[2];CAM.left=CAMS[0]-CAMS[2]/2;CAM.right=CAMS[0]+CAMS[2]/2;CAM.top=CAMS[3]+H/k/2;CAM.bottom=CAMS[3]-H/k/2;CAM.updateProjectionMatrix();
 const iceF=o.ice||((g)=>g=='AQ'?1-E(o.t,30,8):g=='GL'?1-E(o.t,2,3):1-E(o.t,1,2));
 X.drawImage(SEA,0,0);
 // borde de color (neón) de los continentes elegidos
 if(!o.neon)o.neon=[Object.keys(NEONC),.32];
 if(o.neon&&o.neon[1]>0){for(const M of MESH){const on=o.neon[0].includes(M.gr);const col=new THREE.Color(o.neon[2]||NEONC[M.gr]||'#fff');M.m.uniforms.uTint.value.set(col.r,col.g,col.b,1);M.m.uniforms.uDim.value=1;M.m.uniforms.uA.value=on?1:0;}
  R.render(S,CAM);OX.clearRect(0,0,W/2,H/2);OX.filter='blur(5px)';OX.drawImage(R.domElement,0,0,W/2,H/2);OX.drawImage(R.domElement,0,0,W/2,H/2);OX.filter='none';}
 for(const M of MESH){M.m.uniforms.uIce.value=iceF(M.gr,M.pid);const tn=o.tint?o.tint(M.gr,M.pid):null;M.m.uniforms.uTint.value.set(...(tn||[0,0,0,0]));M.m.uniforms.uDim.value=o.dim?o.dim(M.gr,M.pid):1;M.m.uniforms.uA.value=1;}
 const neonCv=(o.neon&&o.neon[1]>0)?(()=>{const c=document.createElement('canvas');c.width=W/2;c.height=H/2;c.getContext('2d').drawImage(OFF,0,0);return c;})():null;
 R.render(S,CAM);
 glowLayer(26,'#9be8ee',.55);           // plataforma: agua poco profunda alrededor de las costas
 if(neonCv){X.globalAlpha=o.neon[1];X.drawImage(neonCv,0,0,W,H);X.drawImage(neonCv,0,0,W,H);X.globalAlpha=1;}
 if(o.lava)glowLayer(o.lavaBlur||16,'#ff5a1a',o.lava,o.lavaMask);
 X.drawImage(R.domElement,0,0);
 if(o.lava){X.save();X.globalCompositeOperation='lighter';glowLayer(8,'#ff9a2a',o.lava*.5,o.lavaMask);X.restore();}
 borders(o.borders??.35);
 if(o.flags)for(const [code,ctr,a] of o.flags)flagFill(code,ctr,a);
 if(o.cracks)for(const c of o.cracks)crack(...c);
 if(o.post)o.post(X);
 ov().innerHTML=o.svg||'';}
// cada país se mueve con una sola placa (la mayoría de sus puntos), para que su silueta no se estire
function fixCt(){for(const k in PG.ct){const cnt={};for(const r of PG.ct[k])for(const p of r)cnt[p[2]]=(cnt[p[2]]||0)+1;let best=null,bn=-1;for(const q in cnt)if(cnt[q]>bn){bn=cnt[q];best=+q;}for(const r of PG.ct[k])for(const p of r)p[2]=best;}}
function boot(fn){(function w(){if(pend>0||!document.fonts){setTimeout(w,60);return;}document.fonts.load('700 64px Oswald').then(()=>document.fonts.ready).then(()=>{fixCt();buildMeshes();Promise.resolve(fn()).then(()=>{window.READY=true;});});})();}

// grieta de lava sobre tramos de costa actuales: crack(grupo,[lo0,lo1,la0,la1],alfa,ancho)
function crack(grs,box,a,wd,t){if(a<=0)return;X.save();X.lineJoin=X.lineCap='round';
 const segs=[];for(const [pid,pts] of PG.coast){if(!grs.includes(GRP[pid]))continue;const q=qmat(FQ[pid]||[1,0,0,0]);let cur=[];
  for(const p of pts){const inb=p[0]>=box[0]&&p[0]<=box[1]&&p[1]>=box[2]&&p[1]<=box[3];if(inb){const [x,y]=ll(mv(q,v3(p[0],p[1])));cur.push(toS(x,y));}else if(cur.length){segs.push(cur);cur=[];}}if(cur.length)segs.push(cur);}
 for(const [w,col,bl,al] of [[wd*3.2,'#ff3a00',30,.55],[wd*1.6,'#ff8a1a',14,.9],[wd*.6,'#fff2b0',4,1]]){X.globalAlpha=a*al;X.strokeStyle=col;X.lineWidth=w;X.shadowColor=col;X.shadowBlur=bl;
  for(const sg of segs){if(sg.length<2)continue;X.beginPath();sg.forEach((p,i)=>{if(i&&Math.abs(p[0]-sg[i-1][0])>300)X.moveTo(p[0],p[1]);else i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]);});X.stroke();}}
 X.restore();}
