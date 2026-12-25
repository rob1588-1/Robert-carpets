// COREA k6: pacto de defensa con Rusia (jun-2024), soldados a Kursk (fin 2024) y China al lado (13 s)
const D=13;
const K=[[0,104,46,.34],[13,82,50,.30]];
const PY=[125.75,39.02],KU=[36.19,51.73];
const ROUTE=[PY,[131.9,43.1],[127.5,50.3],[104.3,52.3],[73.4,55.0],[60.6,56.8],[37.6,55.75],KU];
// icono soldados
const _icon2=icon;icon=function(kind,x,y,e,s=1){if(kind==='troops'){if(e<=0)return '';const k=back(clamp(e/.35,0,1))*s;const h=(dx)=>`<path d="M${dx-7} 2 Q${dx-7} -9 ${dx} -9 Q${dx+7} -9 ${dx+7} 2Z" fill="#111"/><rect x="${dx-5}" y="3" width="10" height="11" rx="2" fill="#111"/>`;return `<g transform="translate(${x},${y}) scale(${k})" opacity="${clamp(e/.15,0,1)}"><circle r="34" fill="#000" opacity=".35" filter="url(#bl6)" transform="translate(3,5)"/><circle r="30" fill="#ffd60a" stroke="#000" stroke-width="4"/>${h(-12)}${h(12)}<g transform="translate(0,-4)">${h(0)}</g></g>`;}return _icon2(kind,x,y,e,s);};
const UAS=path(simpFeat(byName['Ukraine'],.1,.3));
setScene(t=>{const c=cam(K,t);const S=ll=>scr(c,ll);const z=c.z;
 const uR=ease(clamp((t-1.0)/1.6,0,1)),uC=ease(clamp((t-9.4)/1.2,0,1));
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${traceS(UAS,'#ffd60a',1,.7,.06)}${traceS(RUS,'#ff4d4d',uR,1,.10)}${kpHL(1,1,.35)}${uC>0?cnHL(uC,1,.10):''}</g>`;
 g+=countryNames(S,[['RUSIA',[92,60],44],['UCRANIA',[31,49],22],['CHINA',[103,34],t>9.6?40:28]],1);
 const pk=S(PY),pr=S([92,60]);
 g+=flagCirc(pk[0]+40,pk[1]+10,24,'kp',t-.4)+flagCirc(pr[0],pr[1]-76,32,'ru',t-1.4);
 if(t>9.8)g+=flagCirc(...S([103,34]).map((v,i)=>i?v-72:v),30,'cn',t-9.8);
 g+=`<g opacity="${clamp((t-2.0)/.2,0,1)*(1-clamp((t-5.2)/.4,0,1))}">${stampV(960,300,'JUNIO 2024',t-2.0,'#ff3b4a',0,64)}</g>`;
 // soldados hacia Kursk
 const pts=routeS(S,ROUTE,14);const u=ease(clamp((t-4.2)/3.6,0,1));
 if(u>0){g+=trailV(pts,u,'#ffd60a',5,'12 10',1);const [p]=headOf(pts,u);g+=icon('troops',p[0],p[1],t-4.2,.9);}
 const kq=S(KU);if(t>7.6){g+=`<circle cx="${kq[0]}" cy="${kq[1]}" r="9" fill="#ff4d4d" stroke="#fff" stroke-width="3"/>`+card(kq[0],kq[1],'KURSK','≈ 11.000 SOLDADOS NORCOREANOS',t-7.8,40,-120);}
 g+=secTitle(['PACTO DE DEFENSA MUTUA','RUSIA Y COREA DEL NORTE'],t-1.6);
 g+=stickerV(960,995,'PIONYANG YA NO ESTÁ SOLA',t-10.6,50,0);
 g+=vignette();return g;});
whenReady(['assets/world_day.jpg','assets/kr_day.jpg']);
