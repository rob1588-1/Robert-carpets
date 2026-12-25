// CHINA c4: la triada nuclear completa - tierra, mar y aire (11 s)
const D=11;
const K=[[0,110,29,.5],[11,112,28.5,.53]];
// icono bombardero (ala en flecha, vista desde arriba)
const _icon1=icon;icon=function(kind,x,y,e,s=1,rot=0){if(kind==='bomber'){if(e<=0)return '';const k=back(clamp(e/.35,0,1))*s;return `<g transform="translate(${x},${y}) scale(${k})" opacity="${clamp(e/.15,0,1)}"><circle r="34" fill="#000" opacity=".35" filter="url(#bl6)" transform="translate(3,5)"/><circle r="30" fill="#ffd60a" stroke="#000" stroke-width="4"/><g transform="rotate(${rot})"><path d="M20 0 L14 -2 L2 -2 L-6 -20 L-10 -20 L-5 -2 L-14 -2 L-19 -9 L-22 -9 L-19 0 L-22 9 L-19 9 L-14 2 L-5 2 L-10 20 L-6 20 L2 2 L14 2Z" fill="#111"/></g></g>`;}
 return _icon1(kind,x,y,e,s);};
const ROAD=[[111.6,40.8],[111.1,39.3],[111.9,37.9],[112.6,36.6]]; // camion: de Mongolia Interior a Henan
const SUB=[[109.6,18.2],[111.5,16.5],[114,15],[117,15.5]];                   // submarino: base de Yulin (Hainan) al mar de China Meridional
const AIR=[[111.9,33.0],[116,32],[121,30.5],[126,29.5]];                     // bombardero: Neixiang (Henan) al mar de China Oriental
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${cnHL(1,1,.10)}</g>`;
 g+=countryNames(S,[['CHINA',[92,35.5],54],['MONGOLIA',[103,46.5],24],['INDIA',[80,24],24],['TAIWÁN',[121,23.6],18],['JAPÓN',[136,35.5],20],['HAINAN',[109.6,19.6],16]],1);
 g+=flagCirc(...S([92,35.5]).map((v,i)=>i?v-90:v),34,'cn',t-.2);
 const items=[[ROAD,'truck','TIERRA','DF-41 · DF-31AG EN CAMIONES',1.0,90,-90],[SUB,'sub','MAR','SUBMARINOS · MISIL JL-3',3.4,90,-120],[AIR,'bomber','AIRE','BOMBARDERO H-6N · MISIL JL-1',5.8,-60,-130]];
 items.forEach(([R,k,a,b,t0,dx,dy],i)=>{const pts=routeS(S,R,14);const u=ease(clamp((t-t0)/3.0,0,1));if(u<=0)return;
  g+=trailV(pts,u,i==0?'#ffd60a':(i==1?'#3de0ff':'#ffffff'),5,'12 10',1);const [p,ang]=headOf(pts,u);
  const q=S(R[0]);g+=`<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#fff" stroke="#000" stroke-width="3"/>`;
  g+=icon(k,p[0],p[1],t-t0,.85,ang);g+=card(p[0],p[1],a,b,t-t0-.6,dx,dy);});
 g+=secTitle(['TRÍADA NUCLEAR','TIERRA · MAR · AIRE'],t-.4);
 g+=stickerV(960,995,'CHINA YA TIENE LAS TRES',t-8.4,48,0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
