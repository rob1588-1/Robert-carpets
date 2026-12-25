// SHORT s3: los cuatro misiles de pie, comparados por tamaño (8 s)
const D=8;
const K=[[0,60,45,.2],[8,64,45,.205]];
const PXM=30,GY=1520;
const MS=[['SARMAT','ru',35.3,'35 M',{col:'#e4e6e2',dark:'#6d7177',label:'SARMAT',noseCol:1,wr:.1}],
 ['HWASONG-19','kp',28,'28 M',{col:'#5b6343',dark:'#22261a',label:'HWASONG-19',labelCol:'#e8e4cc',noseCol:1}],
 ['DF-41','cn',21,'21 M',{col:'#7d8a4e',dark:'#343b1e',label:'DF-41',labelCol:'#f0ecd6',noseCol:1}],
 ['MINUTEMAN III','us',18.2,'18 M',{col:'#f2f2f0',dark:'#7b7f86',label:'USAF',noseCol:1}]];
setScene(t=>{const c=camX(K,t);const z=c.z;
 let g=`<rect width="1080" height="1920" fill="#02060d"/><g transform="${camTXv(c)}">${worldX(z,[0])}</g><rect width="1080" height="1920" fill="#000" opacity=".55"/>`;
 MS.forEach(([n,f,h,lab,o],i)=>{const e=t-.3-i*.4;if(e<=0)return;const k=ease(clamp(e/.9,0,1));const x=165+i*250;const H=h*PXM;
  g+=`<g transform="translate(0,${(1-k)*(H+300)})">${missileSide(x,GY,H,Object.assign({flag:f},o))}</g>`;
  const a=clamp((e-.6)/.3,0,1);
  g+=`<g opacity="${a}"><text x="${x}" y="${GY-H-34}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="48" fill="#ffd60a" stroke="#000" stroke-width="8" paint-order="stroke">${lab}</text><text x="${x}" y="${GY+70}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${n.length>10?24:30}" fill="#fff" stroke="#000" stroke-width="5" paint-order="stroke">${n}</text></g>`+flagCirc(x,GY+130,30,f,e-.6);});
 g+=`<line x1="40" x2="1040" y1="${GY}" y2="${GY}" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`;
 g+=bigTxt(230,'A LA MISMA ESCALA',80,'#fff',clamp((t-.1)/.3,0,1));
 g+=stickerV(540,1790,'NINGUNA SE HA USADO EN UNA GUERRA',t-3.0,36,0);
 g+=vignette();g+=`<rect width="1080" height="1920" fill="#000" opacity="${1-clamp(t/.35,0,1)}"/>`;return g;});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
