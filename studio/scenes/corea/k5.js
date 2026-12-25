// COREA k5: alcance de los Hwasong hasta Estados Unidos, vista centrada en el Pacifico (10 s)
const D=10;
// proyeccion "desenrollada": longitudes negativas se dibujan a la derecha (+360)
const PU=ll=>{const p=P(ll);return ll[0]<0?[p[0]+TWW,p[1]]:p;};
const PL=([lon,lat])=>PU([lon>180?lon-360:lon,lat]);
function camU(K,t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];const u=ease(clamp((t-a[0])/((b[0]-a[0])||1),0,1));
 const pa=PL([a[1],a[2]]),pb=PL([b[1],b[2]]);return {f:[lerp(pa[0],pb[0],u),lerp(pa[1],pb[1],u)],z:Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),u))};}
const K=[[0,127,39.5,.9],[2.4,180,48,.17],[10,182,48,.166]];
const A=[125.75,39.02];
const TG=[['WASHINGTON',[-77,38.9]],['CHICAGO',[-87.6,41.9]],['LOS ÁNGELES',[-118.2,34]],['SEATTLE',[-122.3,47.6]],['HOUSTON',[-95.4,29.8]]];
// arco geodesico desenrollado (continuo a traves del antimeridiano)
function arcU(a,b,n=140){const f=d3.geoInterpolate(a,b);const r=[];let prev=null;for(let i=0;i<=n;i++){let [lo,la]=f(i/n);if(lo<0)lo+=360;if(prev!==null&&Math.abs(lo-prev)>180)lo+=(lo<prev?360:-360);prev=lo;r.push(PL([lo,Math.min(la,80.5)]));}return r;}
const LP=[[14,30,'start'],[14,-14,'start'],[-14,-4,'end'],[-14,-12,'end'],[14,34,'start']];
const ARCS=TG.map(([n,b])=>arcU(A,b));
const sh2=`translate(${TWW},0)`;
setScene(t=>{const c=camU(K,t);const z=c.z;const S=ll=>{const p=PL(ll);return [960+(p[0]-c.f[0])*z,540+(p[1]-c.f[1])*z];};
 const T=`translate(960,540) scale(${z}) translate(${-c.f[0]},${-c.f[1]})`;
 let g=`<rect width="1920" height="1080" fill="#02060d"/><g transform="${T}">${baseMap(z)}<g transform="${sh2}">${mapImg('world')}</g>${bordersW(z)}<g transform="${sh2}">${bordersW(z)}${usHL(ease(clamp((t-2.6)/1.2,0,1)),1,.08)}</g>${kpHL(1,1,.3)}</g>`;
 g+=countryNames(S,[['COREA DEL NORTE',[114.5,41.2],t<2.4?30:22],['CHINA',[103,33],26],['RUSIA',[100,62],30],['ESTADOS UNIDOS',[-101,40.3],22],['CANADÁ',[-105,58],26],['OCÉANO PACÍFICO',[-165,25],26],['JAPÓN',[139,36],20]],1);
 const q0=S(A);g+=flagCirc(q0[0],q0[1]-70,30,'kp',t-.3);
 // arcos de los misiles
 ARCS.forEach((pts0,i)=>{const pts=pts0.map(p=>[960+(p[0]-c.f[0])*z,540+(p[1]-c.f[1])*z]);const t0=3.4+i*.35;const u=ease(clamp((t-t0)/2.2,0,1));if(u<=0)return;
  g+=trailV(pts,u,'#ffd60a',4,'',1);if(u<1){const [p,ang]=headOf(pts,u);g+=`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#fff"/><circle cx="${p[0]}" cy="${p[1]}" r="20" fill="#ffd60a" opacity=".45" filter="url(#bl6)"/>`;}
  else{const q=S(TG[i][1]);g+=burstV(q[0],q[1],clamp((t-t0-2.2)/.8,0,1),'#ff4d4d',50)+`<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="#ff4d4d" stroke="#fff" stroke-width="2"/>`+sh(q[0]+LP[i][0],q[1]+LP[i][1],TG[i][0],22,clamp((t-t0-2.2)/.3,0,1),LP[i][2],800,'#fff',2);}});
 g+=secTitle(['HWASONG-17 · HWASONG-19','ALCANCE ESTIMADO: MÁS DE 13.000 KM'],t-2.8);
 g+=stickerV(960,990,'TODO ESTADOS UNIDOS AL ALCANCE',t-6.8,46,0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/kr_day.jpg','assets/na_day.jpg']);
