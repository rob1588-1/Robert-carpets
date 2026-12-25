// PORTADA IRAN - texto en la zona central segura
regMap('men','assets/mideast_night.jpg',[28,44],[68,8]);
const K=[[0,51.4,27.0,1.75],[1,51.4,27.0,1.75]];
setScene(t=>{const c=cam(K,1);const S=ll=>scr(c,ll);let M=mapImg('men',1)+gulfBorders(5,0,1);
 let g=`<g transform="${camT(c)}">${M}</g>`+vignette()+`<rect y="540" width="${Wd}" height="820" fill="#000" opacity=".5" filter="url(#bl14)"/>`;
 // persecucion arriba
 const A=[1000,200],B=[560,420],C0=[120,470];
 g+=trailV(bez(A,[800,260],B,40),1,'#ff5a5a',5,'14 10')+trailV(bez(C0,[300,380],[470,420],40),1,'#3de0ff',6)+shahedTop(600,410,230,195,0,{color:'#e8e8e8'})+stingTop(450,425,140,-5,0.3);
 g+=`<circle cx="530" cy="410" r="60" fill="#ffb347" opacity=".35" filter="url(#bl14)"/>`;
 g+=stickerV(540,660,'EE. UU. PIDIÓ AYUDA',5,54,-3,'#ffd60a','#000');
 g+=bigT(540,850,['UCRANIA CAZA','LOS DRONES DE IRÁN'],5,[104,80],['#fff','#ffd60a']);
 g+=flagCirc(260,1180,84,'ua',5)+flagCirc(820,1180,84,'ir',5)+tagV(540,1200,['EN EL GOLFO'],5,52,'#3de0ff');
 // dron a reaccion abajo
 g+=trailV(bez([80,1700],[300,1560],[560,1560],40),1,'#ffb347',6)+hadidTop(640,1560,260,-5,0.2);
 return g;});
whenReady(['assets/mideast_night.jpg']);
