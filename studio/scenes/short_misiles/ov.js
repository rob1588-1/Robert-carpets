// Rotulos transparentes para poner encima de los clips reales del Short del Sarmat (render(1..5) = rotulo N)
const D=1;
const shade=(top)=>`<defs><linearGradient id="g1" x1="0" y1="${top?0:1}" x2="0" y2="${top?1:0}"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect y="${top?0:1420}" width="1080" height="500" fill="url(#g1)"/>`;
setScene(n=>{n=Math.round(n);
 if(n==1)return shade(1)+bigTxt(300,'+200',230,'#ffd60a')+bigTxt(400,'TONELADAS',100,'#fff');
 if(n==2)return shade(1)+flagCirc(540,170,64,'ru',2)+bigTxt(360,'SARMAT',150,'#fff')+stickerV(540,450,'EL MISIL MÁS PESADO DEL MUNDO',2,44,0);
 if(n==3)return shade(1)+bigTxt(330,'SOLO 1 DE 3',130,'#ffd60a')+bigTxt(410,'FORMAS DE RESPONDER',52,'#fff');
 if(n==4)return shade(0)+stickerV(540,1640,'CAMIONES EN EL BOSQUE',2,54,0);
 if(n==5)return shade(0)+stickerV(540,1640,'SUBMARINOS BAJO EL HIELO',2,54,0);
 return '';});
whenReady([]);
