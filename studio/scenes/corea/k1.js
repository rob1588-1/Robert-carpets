// COREA k1: el pais y sus 6 pruebas nucleares en Punggye-ri (2006-2017) (12 s)
const D=12;
const K=[[0,112,40,.36],[3.2,131.6,39.5,1.55],[12,131.9,39.6,1.62]];
const PY=[125.75,39.02],PG=[129.08,41.28];
// pruebas: año, kilotones (estimacion central aprox.), rotulo
const TESTS=[['2006',.7,'< 1'],['2009',4,'≈ 4'],['2013',10,'≈ 10'],['2016',8,'≈ 8'],['2016',15,'≈ 15'],['2017',150,'≈ 150']];
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${kpHL(ease(clamp((t-1.0)/1.6,0,1)))}</g>`;
 g+=zapV(KPS,'#ff4d4d',t,clamp((t-2.0)/.2,0,1)*(1-clamp((t-3.1)/.3,0,1)),6,.035,.05,0,1);
 const oA=clamp((t-.4)/.5,0,1)*(1-clamp((t-2.6)/.4,0,1));
 if(oA>0)g+=countryNames(S,[['CHINA',[105,36],40],['RUSIA',[110,55],36],['MONGOLIA',[103,46.5],26],['JAPÓN',[138,37],28]],oA);
 const oB=clamp((t-3.0)/.5,0,1);
 if(oB>0){const q=S([127.0,40.2]);g+=`<g opacity="${oB}">`+sh(q[0],q[1],'COREA DEL NORTE',40,1,'middle',900,'#fff',4)+flagCirc(q[0],q[1]-72,30,'kp',t-3.1)+`</g>`;
  g+=countryNames(S,[['COREA DEL SUR',[128.1,36.3],26],['CHINA',[123.3,42.6],26],['RUSIA',[132.3,44.2],24],['MAR DE JAPÓN',[133.5,40],22],['JAPÓN',[133.6,35.0],26]],oB);
  const p=S(PY);g+=`<g opacity="${oB}"><circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#fff" stroke="#000" stroke-width="3"/>`+sh(p[0]-16,p[1]+8,'PIONYANG',24,1,'end',800,'#fff',2)+`</g>`;}
 // sitio de pruebas: ondas sismicas (una por prueba)
 const pg=S(PG);const oP=clamp((t-4.0)/.4,0,1);
 if(oP>0){TESTS.forEach((T,i)=>{const e=t-4.4-i*.9;if(e<=0||e>1.6)return;const k=e/1.6;const big=i==5;g+=`<circle cx="${pg[0]}" cy="${pg[1]}" r="${(big?160:60+T[1]*3)*ease(k)}" fill="none" stroke="#ff4d4d" stroke-width="${big?6:4}" opacity="${1-k}"/>`;});
  g+=`<circle cx="${pg[0]}" cy="${pg[1]}" r="10" fill="#ff4d4d" stroke="#fff" stroke-width="3" opacity="${oP}"/>`+card(pg[0],pg[1],'PUNGGYE-RI','CENTRO DE PRUEBAS NUCLEARES',t-4.2,-40,-150);}
 // grafico: potencia de cada prueba
 const ob=clamp((t-4.4)/.4,0,1);
 if(ob>0){const X=1330,Y=270,W=550,H=600;g+=`<g opacity="${ob}"><rect x="${X+6}" y="${Y+8}" width="${W}" height="${H}" fill="#000" opacity=".45" filter="url(#bl6)"/><rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#0b0f16" fill-opacity=".88" stroke="#ffd60a" stroke-width="3"/><rect x="${X}" y="${Y}" width="${W}" height="64" fill="#ffd60a"/><text x="${X+22}" y="${Y+44}" ${FF} font-size="29" fill="#000">6 PRUEBAS NUCLEARES</text>`;
  const by=Y+H-80,hy=by-15/150*380;
  g+=`<line x1="${X+20}" y1="${hy}" x2="${X+W-20}" y2="${hy}" stroke="#3de0ff" stroke-width="3" stroke-dasharray="10 7" opacity="${clamp((t-6)/.4,0,1)}"/><text x="${X+24}" y="${hy-12}" text-anchor="start" font-family="Montserrat" font-weight="800" font-size="18" fill="#3de0ff" opacity="${clamp((t-6)/.4,0,1)}">HIROSHIMA (15)</text>`;
  TESTS.forEach(([yr,v,lab],i)=>{const e=clamp((t-4.6-i*.9)/.5,0,1);if(e<=0)return;const bw=58,bx=X+40+i*82,bh=Math.max(3,v/150*380)*ease(e);const big=i==5;
   g+=`<rect x="${bx}" y="${by-bh}" width="${bw}" height="${bh}" fill="${big?'#ff4d4d':'#ff8a8a'}"/><text x="${bx+bw/2}" y="${by-bh-12}" text-anchor="middle" ${FF} font-size="${big?28:22}" fill="#fff" opacity="${e}">${lab}</text><text x="${bx+bw/2}" y="${by+34}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="21" fill="#9fb3c8">${yr}</text>`;});
  g+=`<text x="${X+W/2}" y="${Y+H-12}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="17" letter-spacing="2" fill="#fff">KILOTONES (ESTIMADO)</text></g>`;}
 g+=secTitle(['LA BOMBA DE KIM','DE 2006 A 2017'],t-3.4);
 g+=stickerV(960,995,'LA ÚLTIMA: UNAS DIEZ VECES HIROSHIMA',t-9.6,44,0);
 g+=vignette();g+=`<rect width="1920" height="1080" fill="#000" opacity="${1-clamp(t/.4,0,1)}"/>`;return g;});
whenReady(['assets/world_day.jpg','assets/kr_day.jpg']);
