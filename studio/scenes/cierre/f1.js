// CIERRE f1: los misiles comparados por tamaño, de pie sobre el mapa oscurecido (8 s)
const D=8;
const K=[[0,40,45,.16],[8,42,45,.165]];
const PXM=22; // px por metro
const MS=[['SARMAT','ru',35.3,'≈ 35 M',{col:'#e4e6e2',dark:'#6d7177',label:'SARMAT',noseCol:1,wr:.1}],
 ['HWASONG-19','kp',28,'≈ 28 M',{col:'#5b6343',dark:'#22261a',label:'HWASONG-19',labelCol:'#e8e4cc',noseCol:1}],
 ['DF-41','cn',21,'≈ 21 M',{col:'#7d8a4e',dark:'#343b1e',label:'DF-41',labelCol:'#f0ecd6',noseCol:1}],
 ['MINUTEMAN III','us',18.2,'≈ 18 M',{col:'#f2f2f0',dark:'#7b7f86',label:'USAF',noseCol:1}]];
setScene(t=>{const c=cam(K,t);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}</g><rect width="1920" height="1080" fill="#000" opacity=".55"/>`;
 const GY=900;
 // regla de metros a la izquierda
 const er=clamp((t-.2)/.5,0,1);
 if(er>0){g+=`<g opacity="${er*.8}">`;for(let m=0;m<=35;m+=5){const y=GY-m*PXM;g+=`<line x1="250" x2="1760" y1="${y}" y2="${y}" stroke="#fff" stroke-opacity="${m?0.12:.5}" stroke-width="${m?1:2}"/><text x="236" y="${y+8}" text-anchor="end" font-family="Montserrat" font-weight="800" font-size="22" fill="#c8d2de">${m} M</text>`;}g+=`</g>`;}
 MS.forEach(([n,f,h,lab,o],i)=>{const e=t-.5-i*.45;if(e<=0)return;const k=ease(clamp(e/.9,0,1));const x=520+i*360;const H=h*PXM;
  g+=`<g transform="translate(0,${(1-k)*(H+200)})">${missileSide(x,GY,H,Object.assign({flag:f},o))}</g>`;
  const a=clamp((e-.6)/.3,0,1);
  g+=`<g opacity="${a}">`+`<text x="${x}" y="${GY-H-28}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="34" fill="#ffd60a" stroke="#000" stroke-width="6" paint-order="stroke">${lab}</text>`+`<text x="${x}" y="${GY+62}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="28" letter-spacing="2" fill="#fff" stroke="#000" stroke-width="5" paint-order="stroke">${n}</text></g>`+flagCirc(x,GY+112,22,f,e-.6);});
 g+=stickerV(1180,150,'NINGUNA SE HA USADO EN UNA GUERRA',t-3.2,40,0);
 g+=vignette();g+=`<rect width="1920" height="1080" fill="#000" opacity="${1-clamp(t/.35,0,1)}"/>`;return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
