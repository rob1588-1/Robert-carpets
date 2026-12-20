// PORTADA NORMANDIA - texto en la zona central segura
regMap('chan','assets/chan_day.jpg',[-6,53.6],[4.5,47.3]);
regMap('norm','assets/normw_day.jpg',[-3.6,51.0],[1.6,47.5]);
const FRP=CP('France'),UKP=CP('United Kingdom');
const K=[[0,-0.80,50.10,11],[1,-0.80,50.10,11]];
const sh=(x,y,txt,fs,o,an='middle',w=800)=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#000" opacity="${.6*o}" filter="url(#bl2)" transform="translate(2,3)">${txt}</text><text x="${x}" y="${y}" text-anchor="${an}" font-family="Montserrat" font-weight="${w}" font-size="${fs}" fill="#fff" opacity="${o}">${txt}</text>`;
const BEA=[[-1.17,49.42],[-0.86,49.38],[-0.56,49.35],[-0.41,49.34],[-0.29,49.31]];
setScene(t0=>{const t=5;const c=cam(K,1),z=c.z;const S=ll=>scr(c,ll);let M='',g='';
 M+=`<rect x="-99999" y="-99999" width="199999" height="199999" fill="#2a55a8"/>`;
 const sty='style="filter:saturate(1.15) contrast(1.12) brightness(1.08)"';M+=mapImg('chan',1,sty)+mapImg('norm',1,sty);
 const m=MAPS.chan;if(!m.land)m.land=landPath(...m.ll);
 M+=`<defs><clipPath id="seaC"><path clip-rule="evenodd" d="M${m.x} ${m.y} h${m.w} v${m.h} h${-m.w}Z ${m.land}"/></clipPath></defs><rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" fill="#2f5fb8" opacity=".7" style="mix-blend-mode:screen" clip-path="url(#seaC)"/>`;
 const BD=`${FRP} ${UKP}`;M+=`<path d="${BD}" fill="none" stroke="#000" stroke-width="${3.2/z}" opacity=".35"/><path d="${BD}" fill="none" stroke="#f4f4f4" stroke-width="${1.6/z}" opacity=".85"/>`;
 g+=`<g transform="${camT(c)}">${M}</g>`;
 // flechas desde Inglaterra
 [[-1.40,50.78],[-1.09,50.76],[-0.6,50.76]].forEach((a,i)=>{const A=S(a),B=S(BEA[i*2]);g+=trailV(bez(A,[(A[0]+B[0])/2+(i-1)*30,(A[1]+B[1])/2],B,30),1,'#ffd60a',6,'18 12',1);});
 // barcos llegando
 const R=rng(12);for(let i=0;i<18;i++){const ll=i<9?[-1.55+i*.17+R()*.05,50.52+(i%2)*.09+R()*.03]:[-1.45+(i-9)*.15+R()*.04,49.47+(i%2)*.06+R()*.02];const q=S(ll);g+=warship45Top(q[0],q[1],108,85+R()*15,t,{flag:i%3==0?'gb':(i%3==1?'us':'ca'),moving:1,seed:i});}
 // fuego en la costa
 BEA.forEach((b,i)=>{const q=S(b);for(let j=0;j<4;j++){g+=fireballV(q[0]+(j-1.5)*34,q[1]+20+(j%2)*18,.35+.12*j,48,i*9+j);}});
 // bombarderos
 [[200,250],[880,220],[230,1760],[860,1790]].forEach(([x,y],i)=>{[[0,0],[-70,-80],[70,-80]].forEach(([ox,oy],k)=>{g+=propPlaneTop(x+ox,y+oy,96,95,t,{type:'bomber',mark:i%2?'gb':'us',stripes:1,shx:70,shy:110});});});
 {const f=S([-0.55,49.17]);g+=sh(f[0],f[1],'Francia',50,1);const e=S([-0.75,50.86]);g+=sh(e[0],e[1],'Inglaterra',46,1);}
 // banda central
 g+=`<rect y="560" width="1080" height="800" fill="#000" opacity=".45" filter="url(#bl14)"/>`;
 g+=stickerV(540,650,'6 DE JUNIO DE 1944',5,52,0,'#ffd60a','#000');
 g+=bigT(540,900,['EL DÍA D','NORMANDÍA'],5,[170,96],['#fff','#ffd60a']);
 ['us','gb','ca'].forEach((f,i)=>{g+=flagCirc(340+i*200,1165,72,f,5);});
 g+=tagV(540,1310,['LA MAYOR INVASIÓN POR MAR'],5,46,'#3de0ff');
 return g;});
whenReady(['assets/chan_day.jpg','assets/normw_day.jpg']);
