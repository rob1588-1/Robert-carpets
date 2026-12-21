// PORTADA de YouTube (imagen fija 1920x1080 -> 1280x720): misiles de pie sobre el mapa con arcos + titulo grande
const D=1;
const K=[[0,62,48,.16],[1,62,48,.16]];
const AR=[[[40.6,62.9],[-77,38.9],'#ff4d4d'],[[38,56],[-74,40.7],'#ff4d4d'],[[-111,47.5],[37.6,55.7],'#3de0ff'],[[97,40.3],[-118.2+360,34],'#ffd60a'],[[125.7,39],[-122.3+360,47.6],'#ffd60a'],[[110,40],[-95.4+360,29.8],'#ffd60a']];
const ARC=AR.map(([a,b])=>arcX(a,b));
const MS=[['ru',35.3,{col:'#e4e6e2',dark:'#6d7177',label:'SARMAT',noseCol:1,wr:.1}],['kp',28,{col:'#5b6343',dark:'#22261a',label:'HWASONG-19',labelCol:'#e8e4cc',noseCol:1}],
 ['cn',21,{col:'#7d8a4e',dark:'#343b1e',label:'DF-41',labelCol:'#f0ecd6',noseCol:1}],['us',18.2,{col:'#f2f2f0',dark:'#7b7f86',label:'USAF',noseCol:1}]];
setScene(t=>{const c=camX(K,t);const z=c.z;const S=ll=>scrX(c,ll);
 let g=`<rect width="1920" height="1080" fill="#02060d"/><g><g transform="${camTX(c)}">${worldX(z,[-1,0,1])}${traceS(RUS,'#ff4d4d',1,1,.25)}${traceS(CNS,'#ffd60a',1,1,.25)}${usHL(1,1,.2)}<g transform="translate(${TWW},0)">${usHL(1,1,.2)}</g></g>`;
 ARC.forEach((a,i)=>{g+=trailV(a.map(S),1,AR[i][2],6,'',1);});g+=`</g>`;
 g+=`<rect width="1920" height="1080" fill="url(#gpd)"/><defs><linearGradient id="gpd" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".45" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient></defs>`;
 // misiles grandes a la izquierda
 MS.forEach(([f,h,o],i)=>{g+=missileSide(150+i*150,1040,h*27,Object.assign({flag:f},o));});
 // titulo
 const T=(y,txt,fs,col)=>`<text x="1290" y="${y}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${fs}" fill="${col}" stroke="#000" stroke-width="${fs/7}" paint-order="stroke">${txt}</text>`;
 g+=T(330,'LOS MISILES',130,'#fff')+T(480,'MÁS PODEROSOS',130,'#ffd60a')+T(600,'DEL MUNDO',96,'#fff');
 ['ru','us','cn','kp'].forEach((f,i)=>{g+=flagCirc(1050+i*160,730,52,f,5);});
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
