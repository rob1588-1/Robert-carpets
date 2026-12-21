// EE. UU. u2: pruebas desde Vandenberg hacia las Islas Marshall (6 s)
const D=6;
const VB=[-120.57,34.74],KW=[167.73,8.72];
const K=[[0,-105.5,45.6,.97],[2.0,-128,33,.62],[6,-130,32.5,.6]];
const ARCL=(()=>{const f=d3.geoInterpolate(VB,KW);const r=[];for(let i=0;i<=200;i++){const p=f(i/200);if(p[0]>0)break;r.push(p);}return r;})();
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${stateLines(z)}${usHL(1,1,.06)}</g>`;
 g+=countryNames(S,[['CALIFORNIA',[-119.5,37.4],26],['NEVADA',[-116.8,39.3],22],['OREGÓN',[-120.5,43.9],22],['MÉXICO',[-108,27],30],['OCÉANO PACÍFICO',[-135,27],30]],clamp((t-1.4)/.5,0,1));
 const pts=ARCL.map(S);const u=ease(clamp((t-2.4)/2.8,0,1));g+=trailV(pts,u,'#ff4d4d',6);
 if(u>0&&u<1){const [p]=headOf(pts,u);g+=`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#fff"/><circle cx="${p[0]}" cy="${p[1]}" r="20" fill="#ff4d4d" opacity=".5" filter="url(#bl6)"/>`;}
 {const q=S(VB);g+=icon('silo',q[0],q[1],t-1.8,.9)+card(q[0],q[1],'VANDENBERG','BASE ESPACIAL · CALIFORNIA',t-2.0,60,90);}
 g+=tagV(470,870,['HACIA LAS ISLAS MARSHALL','6.700 KM SOBRE EL PACÍFICO'],t-4.2,34,'#ffd60a');
 g+=secTitle(['PRUEBAS DE LANZAMIENTO','VARIAS VECES AL AÑO'],t-2.6);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/na_day.jpg']);
