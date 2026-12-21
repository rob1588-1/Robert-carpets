// CHINA f1: ficha del DF-41 (estilo del Short de los 5 misiles) (9 s)
const D=9;
fichaScene({K:[[0,104,36,.52],[9,106,36,.56]],flag:'cn',country:'CHINA',name:'DF-41',
 fill:(t,z)=>traceS(CNS,'#ffd60a',ease(clamp(t/1.2,0,1)),1,.32),
 ms:{h:820,col:'#7d8a4e',dark:'#2f3820',label:'DF-41',labelCol:'#e8e2c8',flag:'cn',noseCol:1,stages:[.33,.62]},
 rows:[['SE MUEVE EN','CAMIONES',2.2],['SE ESCONDE EN','CARRETERAS Y TÚNELES',3.0],['ALCANCE','HASTA 15.000 KM',3.8],['OJIVAS','VARIAS POR MISIL',4.6]],
 big:['15.000 KM','DE ALCANCE',6.2]});
whenReady(['assets/world_day.jpg','assets/cn_day.jpg']);
